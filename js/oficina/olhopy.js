// O programa do Raspberry no exemplo da câmera. Roda igual no simulador e num Raspberry de verdade com picamera2, OpenCV e pyserial.
export const OLHO_PY = String.raw`# Olho do robô: o Arduino pergunta e o Raspberry responde.
import math
import cv2
import numpy as np
import serial
from picamera2 import Picamera2

LARGURA, ALTURA = 320, 240
FOCO = 265          # a lente v2 vê 62 graus: 160 / tan(31)
CAM_ALTURA = 65     # lente até o chão, em mm
CAM_FRENTE = 93     # do eixo das rodas até a lente
CAM_LADO = -48      # negativo: a câmera fica à esquerda
INCLINA = math.radians(15)
RAIO = 22           # a vítima é uma bola de 4,4 cm

camera = Picamera2()
camera.configure(camera.create_preview_configuration(main={"size": (LARGURA, ALTURA), "format": "RGB888"}))
camera.start()
arduino = serial.Serial("/dev/ttyACM0", 9600)


def onde(x, y, r):
    """Do ponto na imagem para o chão: distância em mm e ângulo em graus, contados do meio do robô."""
    z = FOCO * RAIO / r                                       # quanto maior a bola, mais perto
    desce = INCLINA + math.atan((y - ALTURA / 2) / FOCO)      # ângulo do olhar para baixo
    if desce < 0.02:
        return None
    chao = (CAM_ALTURA - RAIO) / math.tan(desce)              # onde esse olhar encontra a bola
    if not 0.55 < chao / z < 1.8:
        return None                                           # os dois jeitos discordam: não é uma bola
    lado = CAM_LADO + (x - LARGURA / 2) * z / FOCO
    frente = CAM_FRENTE + (chao + z) / 2
    return math.hypot(frente, lado), math.degrees(math.atan2(lado, frente))


def redonda(bordas, x, y, r):
    """Anda em volta do círculo e vê se há mesmo uma borda ali."""
    pontos = 0
    for g in range(0, 360, 15):
        px = int(x + r * math.cos(math.radians(g)))
        py = int(y + r * math.sin(math.radians(g)))
        if 0 <= px < LARGURA and 0 <= py < ALTURA and bordas[py, px]:
            pontos += 1
    return pontos >= 16


def procura_vitima():
    foto = camera.capture_array()
    cinza = cv2.cvtColor(foto, cv2.COLOR_BGR2GRAY)
    achadas = []
    # a morta é preta: mancha escura e redonda
    _, escuro = cv2.threshold(cinza, 62, 255, cv2.THRESH_BINARY_INV)
    contornos, _ = cv2.findContours(escuro, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    for c in contornos:
        (x, y), r = cv2.minEnclosingCircle(c)
        if r > 4 and cv2.contourArea(c) > 0.62 * math.pi * r * r:
            lugar = onde(x, y, r)
            if lugar:
                achadas.append((lugar[0], lugar[1], 2, x, y, r))
    # a viva é prateada e quase some no chão branco: procura círculos
    suave = cv2.GaussianBlur(cinza, (5, 5), 0)
    bordas = cv2.dilate(cv2.Canny(suave, 25, 60), np.ones((3, 3), np.uint8))
    circulos = cv2.HoughCircles(suave, cv2.HOUGH_GRADIENT, 1, 20, param1=70, param2=13, minRadius=5, maxRadius=70)
    if circulos is not None:
        for x, y, r in circulos[0]:
            x, y, r = float(x), float(y), float(r)
            lugar = onde(x, y, r)
            if lugar and all(math.hypot(x - a[3], y - a[4]) > r + a[5] - 4 for a in achadas):
                # o miolo da prateada mistura claro e escuro, porque ela espelha a sala; o do chão é todo claro
                miolo = cinza[max(0, int(y - r / 2)):int(y + r / 2) + 1, max(0, int(x - r / 2)):int(x + r / 2) + 1]
                if redonda(bordas, x, y, r):
                    if 110 < miolo.mean() < 200 and miolo.std() > 15:
                        achadas.append((lugar[0], lugar[1], 1, x, y, r))
                    elif miolo.mean() < 60:
                        achadas.append((lugar[0], lugar[1], 2, x, y, r))
    for d, a, tipo, x, y, r in achadas:
        cor = (0, 160, 0) if tipo == 1 else (0, 0, 220)
        cv2.circle(foto, (int(x), int(y)), int(r), cor, 2)
        cv2.putText(foto, f"{d / 10:.0f} cm", (int(x - r), int(y - r) - 4), cv2.FONT_HERSHEY_SIMPLEX, 0.4, cor, 1)
    cv2.imshow("camera", foto)
    return min(achadas) if achadas else None


while True:
    pergunta = arduino.read(1)
    if pergunta == b"V":
        v = procura_vitima()
        if v:
            print(f"vitima tipo {v[2]} a {v[0] / 10:.1f} cm, {v[1]:.1f} graus")
            arduino.write(bytes([v[2], int(v[1] + 90.5), min(255, int(v[0] / 5))]))   # distância de 5 em 5 mm
        else:
            arduino.write(bytes([0, 90, 0]))
`;

// SPIKE com Raspberry: a câmera acha a linha e o hub só obedece.
export const LINHA_PY = String.raw`# Olho do robô: acha a linha na imagem e diz ao hub quanto ela está para o lado.
import cv2
import serial
from picamera2 import Picamera2

camera = Picamera2()
camera.configure(camera.create_preview_configuration(main={"size": (320, 240), "format": "RGB888"}))
camera.start()
hub = serial.Serial("/dev/ttyACM0", 115200)

while True:
    foto = camera.capture_array()

    # a faixa vermelha da chegada: o vermelho fica nas duas pontas do H
    hsv = cv2.cvtColor(foto, cv2.COLOR_BGR2HSV)
    vermelho = cv2.inRange(hsv, (0, 90, 60), (8, 255, 255)) | cv2.inRange(hsv, (172, 90, 60), (180, 255, 255))
    if cv2.countNonZero(vermelho[120:240, :]) > 3000:
        hub.write(b"fim 1\n")

    # a linha: o maior pedaço escuro no meio da imagem
    cinza = cv2.cvtColor(foto, cv2.COLOR_BGR2GRAY)
    _, escuro = cv2.threshold(cinza, 80, 255, cv2.THRESH_BINARY_INV)
    faixa = escuro[110:190, :]
    contornos, _ = cv2.findContours(faixa, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    maior = max(contornos, key=cv2.contourArea, default=None)
    if maior is not None and cv2.contourArea(maior) > 300:
        x, y, w, h = cv2.boundingRect(maior)
        meio = x + w // 2
        erro = (meio - 160) * 100 // 160          # -100: toda à esquerda, 100: toda à direita
        hub.write(f"erro {erro}\n".encode())
        cv2.circle(foto, (meio, 150), 10, (0, 90, 255), 3)

    cv2.imshow("camera", foto)
`;

// SPIKE com Raspberry Pi 5: a câmera 0 olha a linha e a câmera 1 olha para a frente, no lugar do sensor de distância.
export const DUAS_PY = String.raw`# Dois olhos: a câmera 0 acha a linha, a câmera 1 mede a distância até o obstáculo.
import math
import cv2
import serial
from picamera2 import Picamera2

FOCO = 265                    # a lente v2 vê 62 graus: 160 / tan(31)
ALTURA = 116                  # da câmera 1 até o chão, em mm
INCLINA = math.radians(30)    # quanto a câmera 1 olha para baixo


def abre(numero):
    camera = Picamera2(numero)
    camera.configure(camera.create_preview_configuration(main={"size": (320, 240), "format": "RGB888"}))
    camera.start()
    return camera


linha = abre(0)
frente = abre(1)
hub = serial.Serial("/dev/ttyACM0", 115200)


def maior_mancha(mascara, area):
    contornos, _ = cv2.findContours(mascara, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    maior = max(contornos, key=cv2.contourArea, default=None)
    if maior is None or cv2.contourArea(maior) < area:
        return None
    return cv2.boundingRect(maior)


def obstaculo():
    """Distância em cm da câmera 1 até a caixa, ou 99 se o caminho está livre."""
    foto = frente.capture_array()
    hsv = cv2.cvtColor(foto, cv2.COLOR_BGR2HSV)
    caixa = maior_mancha(cv2.inRange(hsv, (8, 80, 50), (24, 255, 255)), 400)
    cm = 99
    if caixa:
        x, y, w, h = caixa
        if x < 200 and x + w > 120:                             # está no caminho
            pe = y + h                                          # onde a caixa encosta no chão
            desce = INCLINA + math.atan((pe - 120) / FOCO)      # ângulo do olhar até ali
            cm = round(ALTURA / math.tan(desce) / 10)
        cv2.rectangle(foto, (x, y), (x + w, y + h), (0, 90, 255), 2)
        cv2.putText(foto, f"{cm} cm", (x + 4, y + 20), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 90, 255), 2)
    cv2.imshow("obstaculo", foto)
    return cm


while True:
    hub.write(f"caixa {obstaculo()}\n".encode())

    foto = linha.capture_array()
    # a faixa vermelha da chegada: o vermelho fica nas duas pontas do H
    hsv = cv2.cvtColor(foto, cv2.COLOR_BGR2HSV)
    vermelho = cv2.inRange(hsv, (0, 90, 60), (8, 255, 255)) | cv2.inRange(hsv, (172, 90, 60), (180, 255, 255))
    if cv2.countNonZero(vermelho[120:240, :]) > 3000:
        hub.write(b"fim 1\n")

    # a linha: o maior pedaço escuro no meio da imagem
    cinza = cv2.cvtColor(foto, cv2.COLOR_BGR2GRAY)
    _, escuro = cv2.threshold(cinza, 80, 255, cv2.THRESH_BINARY_INV)
    pedaco = maior_mancha(escuro[110:190, :], 300)
    if pedaco:
        meio = pedaco[0] + pedaco[2] // 2
        erro = (meio - 160) * 100 // 160          # -100: toda à esquerda, 100: toda à direita
        hub.write(f"erro {erro}\n".encode())
        cv2.circle(foto, (meio, 150), 10, (0, 90, 255), 3)
    cv2.imshow("linha", foto)
`;
