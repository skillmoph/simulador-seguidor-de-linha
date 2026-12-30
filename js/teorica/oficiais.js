// Provas da Modalidade Teórica publicadas pela OBR. Os PDFs ficam no site da OBR; aqui só o gabarito final e os pontos.
// Resposta: letra(s) aceitas; X = anulada (todos ganham); 'n:v' = questão de ligar ou pintar, n itens de v pontos ('-' = erro desconta); 'C:texto' = conferir uma resposta única.
const A = 'https://obr.robocup.org.br/wp-content/uploads/';
export const PAGINA_OBR = 'https://obr.robocup.org.br/documentos-e-manuais/';
const p25 = (n, f, g) => ({ id: `2025-n${n}-f${f}`, ano: 2025, nivel: n, fase: f, prova: `${A}2026/09/OBR-2025-MT-N${n}-F${f}.pdf`, gab: `${A}2026/09/OBR-2025-MT-N${n}-F${f}-Gabarito.pdf`, g });
const p24 = (n, gab, g) => ({ id: `2024-n${n}-f1`, ano: 2024, nivel: n, fase: 1, prova: `${A}2025/04/2024-N${n}-Fase-1.pdf`, gab: `${A}2025/04/${gab}`, g });
export const OFICIAIS = [
  p25(0, 1, 'C12 4:3 B10 D12 C9 3:3 B7 E11 B8 C10'),
  p24(0, 'OBR2024_MT_N0_F1_Gararito_Final.pdf', '5:2- 5:2- 6:2- C8 D10 B11 B7 1:13 E8 A11'),
  p25(1, 1, 'D9 C8 B7 A12 D11 E10 D11 C9 D13 B10'),
  p25(1, 2, 'A8 D8 X9 B10 E10 D7 C9 D13 C12 C14'),
  p24(1, 'OBR2024_MT_N1_F1_Gabarito_Final.pdf', '6:2- B6 B11 B12 5:2- C7 D8 E12 C13 X9'),
  p25(2, 2, 'E5 D5 D5 A6 B6 D7 B8 X7 C7 D4 E4 A9 D8 E9 E10'),
  p24(2, 'OBR2024_MT_N2_F1_Gabarito_Final.pdf', 'B4 C7 E5 D6 D9 E5 A5 AB9 D5 X6 C7 E10 D11 A4 C7'),
  p25(3, 1, 'D5 D5 C5 A4 B6 C5 A6 C7 B7 D7 D5 C10 D9 E9 D10'),
  p25(3, 2, 'C5 B4 A5 C4 D7 D6 B7 C8 D7 C4 B4 B9 C10 A11 C9'),
  p24(3, 'OBR2024_MT_N3_F1_Gabarito_Final.pdf', 'A4 D5 E6 D7 B6 B4 A5 B7 C8 D6 A5 AC8 A8 A11 E10'),
  p25(4, 1, 'B5 C5 B5 A4 B6 B5 C6 E7 C7 B5 B7 C10 D9 A10 A9'),
  p25(4, 2, 'E5 X4 B5 B4 A6 E5 C8 D7 B7 B4 B4 A9 C10 D11 A11'),
  p24(4, 'OBR2024_MT_N4_F1_Gabarito_Final.pdf', 'A6 B4 D5 C4 B8 B6 E7 D8 B6 E7 E9 A5 A6 E8 D11'),
  p25(5, 1, 'C3 A3 D4 C4 A3 B4 C6 C7 B6 A7 A3 D6 E4 B5 A4 E7 B5 C5 E6 A8'),
  p25(5, 2, 'D4 C4 C4 B3 E3 C3 B5 C4 B5 E7 D5 B6 D6 C3 D3 D6 A6 D8 C7 D8'),
  p24(5, 'OBR2024_MT_N5_F1_Gabarito_Final.pdf', 'D3 X4 E2 C3 A2 D6 C5 D7 B4 B3 B5 E4 C7 E5 A3 E7 D8 A9 A7 B6'),
].map(p => ({ ...p, q: p.g.split(' ').map(t => { const m = /^(\d+):(\d+)(-?)$/.exec(t); if (m) return { itens: +m[1], v: +m[2], desconta: !!m[3], pts: m[1] * m[2] }; const l = /^([A-EX]+)(\d+)$/.exec(t); return { r: l[1], pts: +l[2] }; }) }));
