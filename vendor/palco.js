/* three.js (licença MIT) + palco do Roboline */
var Pd=0,vh=1,Dd=2;var xr=1,Ld=2,lo=3,Zs=0,Hn=1,ps=2,vr=0,uo=1,_h=2,yh=3,Mh=4,Nd=5;var _r=100,Ud=101,Fd=102,Od=103,Bd=104,zd=200,kd=201,Vd=202,Gd=203,bh=204,Sh=205,Hd=206,Wd=207,Xd=208,$d=209,Yd=210,Zd=211,qd=212,Jd=213,Kd=214,Pc=0,Dc=1,Lc=2,Zr=3,Nc=4,Uc=5,Fc=6,Oc=7,ul=0,jd=1,Qd=2,Oi=0,wh=1,Ah=2,Th=3,Eh=4,Ch=5,Rh=6,Ih=7;var Ph=300,Ps=301,qs=302,ma=303,ga=304,qr=1e3,ls=1001,Bc=1002,yn=1003,hl=1004;var Dh=1005;var Qn=1006,tp=1007;var yr=1008;var li=1009,Lh=1010,Nh=1011,ho=1012,fl=1013,Ji=1014,gi=1015,Ci=1016,dl=1017,pl=1018,Mr=1020,Uh=35902,Fh=35899,Oh=1021,Bh=1022,Ki=1023,hs=1026,ms=1027,ml=1028,gl=1029,Js=1030,xl=1031;var vl=1033,xa=33776,va=33777,_a=33778,ya=33779,_l=35840,yl=35841,Ml=35842,bl=35843,Sl=36196,wl=37492,Al=37496,Tl=37488,El=37489,Ma=37490,Cl=37491,Rl=37808,Il=37809,Pl=37810,Dl=37811,Ll=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Vl=37820,Gl=37821,Hl=36492,Wl=36494,Xl=36495,$l=36283,Yl=36284,ba=36285,Zl=36286;var Vo=2300,zc=2301,Rc=2302,oh=2303,ah=2400,ch=2401,lh=2402;var ep=3200;var Sa=0,np=1,Ds="",Fn="srgb",hr="srgb-linear",Go="linear",gn="srgb";var Ic=7680;var ip=519,sp=512,rp=513,op=514,zh=515,ap=516,cp=517,kh=518,Vh=519,lp=35044,Gh=35048;var Hh="300 es",Ni=2e3,Jr=2001;function Im(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Pm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pm.Float16Array=Float16Array);function Dm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function up(){let n=Ho("canvas");return n.style.display="block",n}var qf={},Kr=null;function Wh(...n){let t="THREE."+n.shift();Kr?Kr("log",t,...n):console.log(t,...n)}function hp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=hp(n);let t="THREE."+n.shift();if(Kr)Kr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ue(...n){n=hp(n);let t="THREE."+n.shift();if(Kr)Kr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function us(...n){let t=n.join(" ");t in qf||(qf[t]=!0,ze(...n))}function fp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var dp={[Pc]:Pc,[Lc]:Fc,[Nc]:Nc,[Zr]:Uc,[Dc]:Dc,[Fc]:Lc,[Oc]:Oc,[Uc]:Zr},fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lu=Math.PI/180,kc=180/Math.PI;function fo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function tn(n,t,e){return Math.max(t,Math.min(e,n))}function Lm(n,t){return(n%t+t)%t}function Nu(n,t,e){return(1-e)*n+e*t}function ql(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Xh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Um(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=tn(this.x,t.x,e.x),this.y=tn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=tn(this.x,t,e),this.y=tn(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],M=r[o+3];if(h!==M||c!==f||l!==d||u!==m){let g=c*f+l*d+u*m+h*M;g<0&&(f=-f,d=-d,m=-m,M=-M,g=-g);let p=1-a;if(g<.9995){let A=Math.acos(g),B=Math.sin(A);p=Math.sin(p*A)/B,a=Math.sin(a*A)/B,c=c*p+f*a,l=l*p+d*a,u=u*p+m*a,h=h*p+M*a}else{c=c*p+f*a,l=l*p+d*a,u=u*p+m*a,h=h*p+M*a;let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+c*d-l*f,t[e+1]=c*m+u*f+l*h-a*d,t[e+2]=l*m+u*d+a*f-c*h,t[e+3]=u*m-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=tn(this.x,t.x,e.x),this.y=tn(this.y,t.y,e.y),this.z=tn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=tn(this.x,t,e),this.y=tn(this.y,t,e),this.z=tn(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uu.copy(this).projectOnVector(t),this.sub(Uu)}reflect(t){return this.sub(Uu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uu=new Q,Jf=new di,He=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],M=s[0],g=s[3],p=s[6],A=s[1],B=s[4],C=s[7],D=s[2],T=s[5],_=s[8];return r[0]=o*M+a*A+c*D,r[3]=o*g+a*B+c*T,r[6]=o*p+a*C+c*_,r[1]=l*M+u*A+h*D,r[4]=l*g+u*B+h*T,r[7]=l*p+u*C+h*_,r[2]=f*M+d*A+m*D,r[5]=f*g+d*B+m*T,r[8]=f*p+d*C+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=e*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=h*M,t[1]=(s*l-u*i)*M,t[2]=(a*i-s*o)*M,t[3]=f*M,t[4]=(u*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(i*c-l*e)*M,t[8]=(o*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fu.makeScale(t,e)),this}rotate(t){return us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fu.makeRotation(-t)),this}translate(t,e){return us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fu=new He,Kf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let n={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gn&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gn&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?Go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hr]:{primaries:t,whitePoint:i,transfer:Go,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:i,transfer:gn,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),n}var rn=Fm();function Es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lr,Vc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Lr===void 0&&(Lr=Ho("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Lr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ho("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Es(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Es(e[i]/255)*255):e[i]=Es(e[i]);return{data:e,width:t.width,height:t.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Om=0,jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=fo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ou(s[o].image)):r.push(Ou(s[o]))}else r=Ou(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ou(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Bm=0,Bu=new Q,pi=class n extends fs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ls,s=ls,r=Qn,o=yr,a=Ki,c=li,l=n.DEFAULT_ANISOTROPY,u=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=fo(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bu).x}get height(){return this.source.getSize(Bu).y}get depth(){return this.source.getSize(Bu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ze(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ze(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qr:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qr:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Ph;pi.DEFAULT_ANISOTROPY=1;var Sn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=tn(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],M=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let B=(l+1)/2,C=(d+1)/2,D=(p+1)/2,T=(u+f)/4,_=(h+M)/4,R=(m+g)/4;return B>C&&B>D?B<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(B),s=T/i,r=_/i):C>D?C<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),i=T/s,r=R/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=_/r,s=R/r),this.set(i,s,r,e),this}let A=Math.sqrt((g-m)*(g-m)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(h-M)/A,this.z=(f-u)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=tn(this.x,t.x,e.x),this.y=tn(this.y,t.y,e.y),this.z=tn(this.z,t.z,e.z),this.w=tn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=tn(this.x,t,e),this.y=tn(this.y,t,e),this.z=tn(this.z,t,e),this.w=tn(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Sn(0,0,t,e),this.scissorTest=!1,this.viewport=new Sn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Gc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wo=class extends pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,u,h,f,d,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,h,f,d,m,M,g)}set(t,e,i,s,r,o,a,c,l,u,h,f,d,m,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),o=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,m=a*u,M=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=f-M*l,e[9]=-a*c,e[2]=M-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,m=l*u,M=l*h;e[0]=f+M*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=M+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,m=l*u,M=l*h;e[0]=f-M*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=M-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,m=a*u,M=a*h;e[0]=c*u,e[4]=m*l-d,e[8]=f*l+M,e[1]=c*h,e[5]=M*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,M=a*l;e[0]=c*u,e[4]=M-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+m,e[10]=f-M*h}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,M=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+M,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=M*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zm,t,km)}lookAt(t,e,i){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Os.crossVectors(i,bi),Os.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Os.crossVectors(i,bi)),Os.normalize(),ec.crossVectors(bi,Os),s[0]=Os.x,s[4]=ec.x,s[8]=bi.x,s[1]=Os.y,s[5]=ec.y,s[9]=bi.y,s[2]=Os.z,s[6]=ec.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],M=i[6],g=i[10],p=i[14],A=i[3],B=i[7],C=i[11],D=i[15],T=s[0],_=s[4],R=s[8],V=s[12],L=s[1],Z=s[5],et=s[9],J=s[13],ht=s[2],W=s[6],nt=s[10],ot=s[14],Mt=s[3],dt=s[7],At=s[11],Nt=s[15];return r[0]=o*T+a*L+c*ht+l*Mt,r[4]=o*_+a*Z+c*W+l*dt,r[8]=o*R+a*et+c*nt+l*At,r[12]=o*V+a*J+c*ot+l*Nt,r[1]=u*T+h*L+f*ht+d*Mt,r[5]=u*_+h*Z+f*W+d*dt,r[9]=u*R+h*et+f*nt+d*At,r[13]=u*V+h*J+f*ot+d*Nt,r[2]=m*T+M*L+g*ht+p*Mt,r[6]=m*_+M*Z+g*W+p*dt,r[10]=m*R+M*et+g*nt+p*At,r[14]=m*V+M*J+g*ot+p*Nt,r[3]=A*T+B*L+C*ht+D*Mt,r[7]=A*_+B*Z+C*W+D*dt,r[11]=A*R+B*et+C*nt+D*At,r[15]=A*V+B*J+C*ot+D*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],M=t[7],g=t[11],p=t[15],A=c*d-l*f,B=a*d-l*h,C=a*f-c*h,D=o*d-l*u,T=o*f-c*u,_=o*h-a*u;return e*(M*A-g*B+p*C)-i*(m*A-g*D+p*T)+s*(m*B-M*D+p*_)-r*(m*C-M*T+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-i*(r*u-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],M=t[13],g=t[14],p=t[15],A=e*a-i*o,B=e*c-s*o,C=e*l-r*o,D=i*c-s*a,T=i*l-r*a,_=s*l-r*c,R=u*M-h*m,V=u*g-f*m,L=u*p-d*m,Z=h*g-f*M,et=h*p-d*M,J=f*p-d*g,ht=A*J-B*et+C*Z+D*L-T*V+_*R;if(ht===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/ht;return t[0]=(a*J-c*et+l*Z)*W,t[1]=(s*et-i*J-r*Z)*W,t[2]=(M*_-g*T+p*D)*W,t[3]=(f*T-h*_-d*D)*W,t[4]=(c*L-o*J-l*V)*W,t[5]=(e*J-s*L+r*V)*W,t[6]=(g*C-m*_-p*B)*W,t[7]=(u*_-f*C+d*B)*W,t[8]=(o*et-a*L+l*R)*W,t[9]=(i*L-e*et-r*R)*W,t[10]=(m*T-M*C+p*A)*W,t[11]=(h*C-u*T-d*A)*W,t[12]=(a*V-o*Z-c*R)*W,t[13]=(e*Z-i*V+s*R)*W,t[14]=(M*B-m*D-g*A)*W,t[15]=(u*D-h*B+f*A)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,M=o*u,g=o*h,p=a*h,A=c*l,B=c*u,C=c*h,D=i.x,T=i.y,_=i.z;return s[0]=(1-(M+p))*D,s[1]=(d+C)*D,s[2]=(m-B)*D,s[3]=0,s[4]=(d-C)*T,s[5]=(1-(f+p))*T,s[6]=(g+A)*T,s[7]=0,s[8]=(m+B)*_,s[9]=(g-A)*_,s[10]=(1-(f+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Nr.set(s[0],s[1],s[2]).length(),a=Nr.set(s[4],s[5],s[6]).length(),c=Nr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xi.copy(this);let l=1/o,u=1/a,h=1/c;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=h,Xi.elements[9]*=h,Xi.elements[10]*=h,e.setFromRotationMatrix(Xi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Ni,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,M;if(c)m=r/(o-r),M=o*r/(o-r);else if(a===Ni)m=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Jr)m=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ni,c=!1){let l=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,M;if(c)m=1/(o-r),M=o/(o-r);else if(a===Ni)m=-2/(o-r),M=-(o+r)/(o-r);else if(a===Jr)m=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Nr=new Q,Xi=new Fe,zm=new Q(0,0,0),km=new Q(1,1,1),Os=new Q,ec=new Q,bi=new Q,Qf=new Fe,td=new di,Mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vm=0,ed=new Q,Ur=new di,bs=new Fe,nc=new Q,Do=new Q,Gm=new Q,Hm=new di,nd=new Q(1,0,0),id=new Q(0,1,0),sd=new Q(0,0,1),rd={type:"added"},Wm={type:"removed"},Fr={type:"childadded",child:null},zu={type:"childremoved",child:null},ku=!0,Vu=!0,ci=class n extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Q,e=new Mi,i=new di,s=new Q(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new He}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=ku,this.matrixWorldAutoUpdate=Vu,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(nd,t)}rotateY(t){return this.rotateOnAxis(id,t)}rotateZ(t){return this.rotateOnAxis(sd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nd,t)}translateY(t){return this.translateOnAxis(id,t)}translateZ(t){return this.translateOnAxis(sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?nc.copy(t):nc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Do,nc,this.up):bs.lookAt(nc,Do,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(bs),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rd),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wm),zu.child=t,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rd),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,t,Gm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,Hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return us('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ku}static set DEFAULT_MATRIX_AUTO_UPDATE(t){us('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ku=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return us('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){us('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vu=t}};ci.DEFAULT_UP=new Q(0,1,0);var Ye=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,i),p=this._getHandJoint(l,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Gu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ke=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,rn.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=rn.workingColorSpace){return this.r=t,this.g=e,this.b=i,rn.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=rn.workingColorSpace){if(t=Lm(t,1),e=tn(e,0,1),i=tn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Gu(o,r,t+1/3),this.g=Gu(o,r,t),this.b=Gu(o,r,t-1/3)}return rn.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ze("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ze("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let i=pp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ze("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return rn.workingToColorSpace(ri.copy(this),t),Math.round(tn(ri.r*255,0,255))*65536+Math.round(tn(ri.g*255,0,255))*256+Math.round(tn(ri.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=rn.workingColorSpace){rn.workingToColorSpace(ri.copy(this),e);let i=ri.r,s=ri.g,r=ri.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=rn.workingColorSpace){return rn.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=Fn){rn.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,s=ri.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(rr),$i.s===0&&($i.h=rr.h),rr.s===0&&(rr.h=$i.h);let i=Nu($i.h,rr.h,e),s=Nu($i.s,rr.s,e),r=Nu($i.l,rr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new ke;ke.NAMES=pp;var fr=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new Q,Ss=new Q,Hu=new Q,ws=new Q,Or=new Q,Br=new Q,od=new Q,Wu=new Q,Xu=new Q,$u=new Q,Yu=new Sn,Zu=new Sn,qu=new Sn,Xo=class n{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yi.subVectors(t,e),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Yi.subVectors(s,e),Ss.subVectors(i,e),Hu.subVectors(t,e);let o=Yi.dot(Yi),a=Yi.dot(Ss),c=Yi.dot(Hu),l=Ss.dot(Ss),u=Ss.dot(Hu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ws.x),c.addScaledVector(o,ws.y),c.addScaledVector(a,ws.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Yu.setScalar(0),Zu.setScalar(0),qu.setScalar(0),Yu.fromBufferAttribute(t,e),Zu.fromBufferAttribute(t,i),qu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yu,r.x),o.addScaledVector(Zu,r.y),o.addScaledVector(qu,r.z),o}static isFrontFacing(t,e,i,s){return Yi.subVectors(i,e),Ss.subVectors(t,e),Yi.cross(Ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Yi.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,i),Br.subVectors(r,i),Wu.subVectors(t,i);let c=Or.dot(Wu),l=Br.dot(Wu);if(c<=0&&l<=0)return e.copy(i);Xu.subVectors(t,s);let u=Or.dot(Xu),h=Br.dot(Xu);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(i).addScaledVector(Or,o);$u.subVectors(t,r);let d=Or.dot($u),m=Br.dot($u);if(m>=0&&d<=m)return e.copy(r);let M=d*l-c*m;if(M<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Br,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return od.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(od,a);let p=1/(g+M+f);return o=M*p,a=f*p,e.copy(i).addScaledVector(Or,o).addScaledVector(Br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ds=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(r,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ic.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ic.copy(i.boundingBox)),ic.applyMatrix4(t.matrixWorld),this.union(ic)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lo),sc.subVectors(this.max,Lo),zr.subVectors(t.a,Lo),kr.subVectors(t.b,Lo),Vr.subVectors(t.c,Lo),!Ju($m,zr,kr,Vr,sc)))return!1;Bs.subVectors(kr,zr),zs.subVectors(Vr,kr),or.subVectors(zr,Vr);let e=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-or.z,or.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,or.z,0,-or.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-or.y,or.x,0];return Ju(e,zr,kr,Vr,sc)?(rc.crossVectors(Bs,zs),e=[rc.x,rc.y,rc.z],Ju(e,zr,kr,Vr,sc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Zi=new Q,ic=new ds,zr=new Q,kr=new Q,Vr=new Q,Bs=new Q,zs=new Q,or=new Q,Lo=new Q,sc=new Q,rc=new Q,ar=new Q,$m=[1,0,0,0,1,0,0,0,1];function Ju(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ar.fromArray(n,r);let a=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),c=t.dot(ar),l=e.dot(ar),u=i.dot(ar);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Gn=new Q,oc=new Yt,Ym=0,Pn=class extends fs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lp,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?Xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)oc.fromBufferAttribute(this,e),oc.applyMatrix3(t),this.setXY(e,oc.x,oc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix3(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Um(t,this.array)}};var eo=class extends Pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var no=class extends Pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var on=class extends Pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zm=new ds,No=new Q,Ku=new Q,Gs=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(No,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ku.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(Ku)),this.expandByPoint(No.copy(t.center).sub(Ku))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qm=0,Li=new Fe,ju=new ci,Gr=new Q,Si=new ds,Uo=new ds,as=new Q,ac=new Q,cc=new Q,wn=class n extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Im(t)?no:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return ju.lookAt(t),ju.updateMatrix(),this.applyMatrix4(ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new on(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(ac.addVectors(this.boundingBox.min,Si.min),cc.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(ac),this.boundingBox.expandByPoint(cc)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(ac.addVectors(Si.min,Uo.min),cc.addVectors(Si.max,Uo.max),Si.expandByPoint(ac),Si.expandByPoint(cc)):(Si.expandByPoint(Uo.min),Si.expandByPoint(Uo.max))}Si.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)as.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(as));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)as.fromBufferAttribute(a,l),c&&(Gr.fromBufferAttribute(t,l),as.add(Gr)),s=Math.max(s,i.distanceToSquared(as))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let V=0;V<i.count;V++)a[V]=new Q,c[V]=new Q;let u=new Q,h=new Q,f=new Q,d=new Yt,m=new Yt,M=new Yt,g=new Q,p=new Q;function A(V,L,Z){l[V]=l[L]=l[Z]=1,u.fromBufferAttribute(i,V),h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,Z),d.fromBufferAttribute(r,V),m.fromBufferAttribute(r,L),M.fromBufferAttribute(r,Z),h.sub(u),f.sub(u),m.sub(d),M.sub(d);let et=1/(m.x*M.y-M.x*m.y);isFinite(et)&&(g.copy(h).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(et),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(et),a[V].add(g),a[L].add(g),a[Z].add(g),c[V].add(p),c[L].add(p),c[Z].add(p))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let V=0,L=B.length;V<L;++V){let Z=B[V],et=Z.start,J=Z.count;for(let ht=et,W=Math.min(t.count,et+J);ht<W;ht+=3)A(t.getX(ht+0),t.getX(ht+1),t.getX(ht+2))}let C=new Q,D=new Q,T=new Q,_=new Q;function R(V){T.fromBufferAttribute(s,V),_.copy(T);let L=a[V];C.copy(L),C.sub(T.multiplyScalar(T.dot(L))).normalize(),C.lengthSq()===0&&(Math.abs(_.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(_,C).normalize()),D.crossVectors(_,L);let et=D.dot(c[V])<0?-1:1;o.setXYZW(V,C.x,C.y,C.z,et)}for(let V=0,L=i.count;V<L;++V)l[V]&&R(V);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,c=new Q,l=new Q,u=new Q,h=new Q;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,M),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)as.fromBufferAttribute(t,e),as.normalize(),t.setXYZ(e,as.x,as.y,as.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let M=0,g=c.length;M<g;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Pn(f,u,h)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qu=new Q,Jm=new Q,Km=new He,wi=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Qu.subVectors(i,e).cross(Jm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Qu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Km.getNormalMatrix(t),s=this.coplanarPoint(Qu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jm=0,Cs=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=uo,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=Sh,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ic,this.stencilZFail=Ic,this.stencilZPass=Ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ze(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ze(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ts=new Q,th=new Q,lc=new Q,uc=new Q,$o=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ts.copy(this.origin).addScaledVector(this.direction,e),Ts.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){th.copy(t).add(e).multiplyScalar(.5),lc.copy(e).sub(t).normalize(),uc.copy(this.origin).sub(th);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lc),a=uc.dot(this.direction),c=-uc.dot(lc),l=uc.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let M=1/u;h*=M,f*=M,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(th).addScaledVector(lc,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ts.subVectors(t.center,this.origin);let i=Ts.dot(this.direction),s=Ts.dot(Ts)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ts)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,M=e.y-o.y,g=e.z-o.z,p=i.x-o.x,A=i.y-o.y,B=i.z-o.z,C=Math.abs(c),D=Math.abs(l),T=Math.abs(u),_,R,V,L,Z,et,J,ht,W,nt,ot,Mt;if(C>=D&&C>=T?(V=c,et=h,W=m,Mt=p,c>=0?(_=l,R=u,L=f,Z=d,J=M,ht=g,nt=A,ot=B):(_=u,R=l,L=d,Z=f,J=g,ht=M,nt=B,ot=A)):D>=T?(V=l,et=f,W=M,Mt=A,l>=0?(_=u,R=c,L=d,Z=h,J=g,ht=m,nt=B,ot=p):(_=c,R=u,L=h,Z=d,J=m,ht=g,nt=p,ot=B)):(V=u,et=d,W=g,Mt=B,u>=0?(_=c,R=l,L=h,Z=f,J=m,ht=M,nt=p,ot=A):(_=l,R=c,L=f,Z=h,J=M,ht=m,nt=A,ot=p)),V===0)return null;let dt=_/V,At=R/V,Nt=1/V,ft=L-dt*et,E=Z-At*et,G=J-dt*W,j=ht-At*W,pt=nt-dt*Mt,Ct=ot-At*Mt,Lt=pt*j-Ct*G,Wt=ft*Ct-E*pt,we=G*E-j*ft;if(s){if(Lt<0||Wt<0||we<0)return null}else if((Lt<0||Wt<0||we<0)&&(Lt>0||Wt>0||we>0))return null;let te=Lt+Wt+we;if(te===0)return null;let Zt=Nt*(Lt*et+Wt*W+we*Mt);return(te>0?Zt<0:Zt>0)?null:this.at(Zt/te,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jn=class extends Cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ad=new Fe,cr=new $o,hc=new Gs,cd=new Q,fc=new Q,dc=new Q,pc=new Q,ld=new Q,ud=new Q,hd=new Q,mc=new Yt,gc=new Yt,xc=new Yt,eh=new Sn,vc=new Sn,fd=new Q,_c=new Q,Se=class extends ci{constructor(t=new wn,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){vc.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(eh.fromBufferAttribute(o[l],e),a?vc.addScaledVector(eh,h):vc.addScaledVector(eh.sub(i),h))}i.add(vc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(hc.containsPoint(cr.origin)===!1&&(cr.intersectSphere(hc,cd)===null||cr.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ad.copy(r).invert(),cr.copy(t.ray).applyMatrix4(ad),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){let g=f[m],p=o[g.materialIndex],A=Math.max(g.start,d.start),B=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let C=A,D=B;C<D;C+=3){let T=a.getX(C),_=a.getX(C+1),R=a.getX(C+2);s=yc(this,p,t,i,l,u,h,T,_,R),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let g=m,p=M;g<p;g+=3){let A=a.getX(g),B=a.getX(g+1),C=a.getX(g+2);s=yc(this,o,t,i,l,u,h,A,B,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){let g=f[m],p=o[g.materialIndex],A=Math.max(g.start,d.start),B=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let C=A,D=B;C<D;C+=3){let T=C,_=C+1,R=C+2;s=yc(this,p,t,i,l,u,h,T,_,R),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let g=m,p=M;g<p;g+=3){let A=g,B=g+1,C=g+2;s=yc(this,o,t,i,l,u,h,A,B,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Qm(n,t,e,i,s,r,o,a){let c;if(t.side===Hn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Zs,a),c===null)return null;_c.copy(a),_c.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(_c);return l<e.near||l>e.far?null:{distance:l,point:_c.clone(),object:n}}function yc(n,t,e,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,fc),n.getVertexAttribute("position",c,dc),n.getVertexAttribute("position",l,pc);let u=Qm(n,t,e,i,fc,dc,pc,fd);if(u){let h=new Q;Xo.getBarycoord(fd,fc,dc,pc,h),s&&(n.getVertexAttribute("uv",a,mc),n.getVertexAttribute("uv",c,gc),n.getVertexAttribute("uv",l,xc),u.uv=new Yt().addScaledVector(mc,h.x).addScaledVector(gc,h.y).addScaledVector(xc,h.z)),r&&(n.getVertexAttribute("uv1",a,mc),n.getVertexAttribute("uv1",c,gc),n.getVertexAttribute("uv1",l,xc),u.uv1=new Yt().addScaledVector(mc,h.x).addScaledVector(gc,h.y).addScaledVector(xc,h.z)),o&&(n.getVertexAttribute("normal",a,ld),n.getVertexAttribute("normal",c,ud),n.getVertexAttribute("normal",l,hd),u.normal=new Q().addScaledVector(ld,h.x).addScaledVector(ud,h.y).addScaledVector(hd,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Q,materialIndex:0};Xo.getNormal(fc,dc,pc,f.normal),u.face=f,u.barycoord=h}return u}var Yo=class extends pi{constructor(t=null,e=1,i=1,s,r,o,a,c,l=yn,u=yn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=class extends Pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hr=new Fe,dd=new Fe,Mc=[],pd=new ds,t1=new Fe,Fo=new Se,Oo=new Gs,Hs=class extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,t1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hr),pd.copy(t.boundingBox).applyMatrix4(Hr),this.boundingBox.union(pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hr),Oo.copy(t.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(i),t.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),dd.multiplyMatrices(i,Hr),Fo.matrixWorld=dd,Fo.raycast(t,Mc);for(let o=0,a=Mc.length;o<a;o++){let c=Mc[o];c.instanceId=r,c.object=this,e.push(c)}Mc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yo(new Float32Array(s*this.count),s,this.count,ml,gi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lr=new Gs,e1=new Yt(.5,.5),bc=new Q,Ws=class{constructor(t=new wi,e=new wi,i=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],M=r[9],g=r[10],p=r[11],A=r[12],B=r[13],C=r[14],D=r[15];if(s[0].setComponents(l-o,d-u,p-m,D-A).normalize(),s[1].setComponents(l+o,d+u,p+m,D+A).normalize(),s[2].setComponents(l+a,d+h,p+M,D+B).normalize(),s[3].setComponents(l-a,d-h,p-M,D-B).normalize(),i)s[4].setComponents(c,f,g,C).normalize(),s[5].setComponents(l-c,d-f,p-g,D-C).normalize();else if(s[4].setComponents(l-c,d-f,p-g,D-C).normalize(),e===Ni)s[5].setComponents(l+c,d+f,p+g,D+C).normalize();else if(e===Jr)s[5].setComponents(c,f,g,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let e=e1.distanceTo(t.center);return lr.radius=.7071067811865476+e,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(bc.x=s.normal.x>0?t.max.x:t.min.x,bc.y=s.normal.y>0?t.max.y:t.min.y,bc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new Fe,Wc=class n{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ws),i[s].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ws),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Zo=class extends pi{constructor(t=[],e=Ps,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends pi{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rs=class extends pi{constructor(t,e,i=Ji,s,r,o,a=yn,c=yn,l,u=hs,h=1){if(u!==hs&&u!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends Rs{constructor(t,e=Ji,i=Ps,s,r,o=yn,a=yn,c,l=hs){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jo=class extends pi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kt=class n extends wn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new on(l,3)),this.setAttribute("normal",new on(u,3)),this.setAttribute("uv",new on(h,2));function m(M,g,p,A,B,C,D,T,_,R,V){let L=C/_,Z=D/R,et=C/2,J=D/2,ht=T/2,W=_+1,nt=R+1,ot=0,Mt=0,dt=new Q;for(let At=0;At<nt;At++){let Nt=At*Z-J;for(let ft=0;ft<W;ft++){let E=ft*L-et;dt[M]=E*A,dt[g]=Nt*B,dt[p]=ht,l.push(dt.x,dt.y,dt.z),dt[M]=0,dt[g]=0,dt[p]=T>0?1:-1,u.push(dt.x,dt.y,dt.z),h.push(ft/_),h.push(1-At/R),ot+=1}}for(let At=0;At<R;At++)for(let Nt=0;Nt<_;Nt++){let ft=f+Nt+W*At,E=f+Nt+W*(At+1),G=f+(Nt+1)+W*(At+1),j=f+(Nt+1)+W*At;c.push(ft,E,j),c.push(E,G,j),Mt+=6}a.addGroup(d,Mt,V),d+=Mt,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ko=class n extends wn{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,m=i*2+r,M=s+1,g=new Q,p=new Q;for(let A=0;A<=m;A++){let B=0,C=0,D=0,T=0;if(A<=i){let V=A/i,L=V*Math.PI/2;C=-u-t*Math.cos(L),D=t*Math.sin(L),T=-t*Math.cos(L),B=V*h}else if(A<=i+r){let V=(A-i)/r;C=-u+V*e,D=t,T=0,B=h+V*f}else{let V=(A-i-r)/i,L=V*Math.PI/2;C=u+t*Math.sin(L),D=t*Math.cos(L),T=t*Math.sin(L),B=h+f+V*h}let _=Math.max(0,Math.min(1,B/d)),R=0;A===0?R=-.5/s:A===m&&(R=.5/s);for(let V=0;V<=s;V++){let L=V/s,Z=L*Math.PI*2,et=Math.sin(Z),J=Math.cos(Z);p.x=-D*J,p.y=C,p.z=D*et,a.push(p.x,p.y,p.z),g.set(-D*J,T,D*et),g.normalize(),c.push(g.x,g.y,g.z),l.push(L+R,_)}if(A>0){let V=(A-1)*M;for(let L=0;L<s;L++){let Z=V+L,et=V+L+1,J=A*M+L,ht=A*M+L+1;o.push(Z,et,J),o.push(et,ht,J)}}}this.setIndex(o),this.setAttribute("position",new on(a,3)),this.setAttribute("normal",new on(c,3)),this.setAttribute("uv",new on(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},jo=class n extends wn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Q,u=new Yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=i+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new on(o,3)),this.setAttribute("normal",new on(a,3)),this.setAttribute("uv",new on(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mi=class n extends wn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,M=[],g=i/2,p=0;A(),o===!1&&(t>0&&B(!0),e>0&&B(!1)),this.setIndex(u),this.setAttribute("position",new on(h,3)),this.setAttribute("normal",new on(f,3)),this.setAttribute("uv",new on(d,2));function A(){let C=new Q,D=new Q,T=0,_=(e-t)/i;for(let R=0;R<=r;R++){let V=[],L=R/r,Z=L*(e-t)+t;for(let et=0;et<=s;et++){let J=et/s,ht=J*c+a,W=Math.sin(ht),nt=Math.cos(ht);D.x=Z*W,D.y=-L*i+g,D.z=Z*nt,h.push(D.x,D.y,D.z),C.set(W,_,nt).normalize(),f.push(C.x,C.y,C.z),d.push(J,1-L),V.push(m++)}M.push(V)}for(let R=0;R<s;R++)for(let V=0;V<r;V++){let L=M[V][R],Z=M[V+1][R],et=M[V+1][R+1],J=M[V][R+1];(t>0||V!==0)&&(u.push(L,Z,J),T+=3),(e>0||V!==r-1)&&(u.push(Z,et,J),T+=3)}l.addGroup(p,T,0),p+=T}function B(C){let D=m,T=new Yt,_=new Q,R=0,V=C===!0?t:e,L=C===!0?1:-1;for(let et=1;et<=s;et++)h.push(0,g*L,0),f.push(0,L,0),d.push(.5,.5),m++;let Z=m;for(let et=0;et<=s;et++){let ht=et/s*c+a,W=Math.cos(ht),nt=Math.sin(ht);_.x=V*nt,_.y=g*L,_.z=V*W,h.push(_.x,_.y,_.z),f.push(0,L,0),T.x=W*.5+.5,T.y=nt*.5*L+.5,d.push(T.x,T.y),m++}for(let et=0;et<s;et++){let J=D+et,ht=Z+et;C===!0?u.push(ht,ht+1,J):u.push(ht+1,ht,J),R+=3}l.addGroup(p,R,C===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Yt:new Q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new Q,s=[],r=[],o=[],a=new Q,c=new Fe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new Q)}r[0]=new Q,o[0]=new Q;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(tn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(tn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},so=class extends Ai{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xc=class extends so{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var gd=new Q,xd=new Q,nh=new $h,ih=new $h,sh=new $h,dr=class extends Ai{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new Q){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(xd.subVectors(s[0],s[1]).add(s[0]),l=xd);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(gd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),nh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,M,g),ih.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,M,g),sh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,M,g)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ih.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),sh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(nh.calc(c),ih.calc(c),sh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function n1(n,t){let e=1-n;return e*e*t}function i1(n,t){return 2*(1-n)*n*t}function s1(n,t){return n*n*t}function zo(n,t,e,i){return n1(n,t)+i1(n,e)+s1(n,i)}function r1(n,t){let e=1-n;return e*e*e*t}function o1(n,t){let e=1-n;return 3*e*e*n*t}function a1(n,t){return 3*(1-n)*n*n*t}function c1(n,t){return n*n*n*t}function ko(n,t,e,i,s){return r1(n,t)+o1(n,e)+a1(n,i)+c1(n,s)}var Qo=class extends Ai{constructor(t=new Yt,e=new Yt,i=new Yt,s=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Yt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ko(t,s.x,r.x,o.x,a.x),ko(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$c=class extends Ai{constructor(t=new Q,e=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Q){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ko(t,s.x,r.x,o.x,a.x),ko(t,s.y,r.y,o.y,a.y),ko(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends Ai{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends Ai{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Ai{constructor(t=new Yt,e=new Yt,i=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Yt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(zo(t,s.x,r.x,o.x),zo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Ai{constructor(t=new Q,e=new Q,i=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Q){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(zo(t,s.x,r.x,o.x),zo(t,s.y,r.y,o.y),zo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(vd(a,c.x,l.x,u.x,h.x),vd(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Yt().fromArray(s))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:dr,CubicBezierCurve:Qo,CubicBezierCurve3:$c,EllipseCurve:so,LineCurve:ta,LineCurve3:Yc,QuadraticBezierCurve:ea,QuadraticBezierCurve3:na,SplineCurve:ia}),qc=class extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Zc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fi=class extends qc{constructor(t){super(),this.type="Path",this.currentPoint=new Yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ta(this.currentPoint.clone(),new Yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ea(this.currentPoint.clone(),new Yt(t,e),new Yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Qo(this.currentPoint.clone(),new Yt(t,e),new Yt(i,s),new Yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ia(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new so(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mn=class extends Fi{constructor(t){super(t),this.uuid=fo(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fi().fromJSON(s))}return this}};function l1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=mp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=p1(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let u=a,h=c;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return sa(r,o,e,a,c,l,0),o}function mp(n,t,e,i,s){let r;if(s===A1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=_d(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=_d(o/i|0,n[o],n[o+1],r);return r&&ro(r,r.next)&&(oa(r),r=r.next),r}function pr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ro(e,e.next)||On(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function sa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&_1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?h1(n,i,s,r):u1(n)){t.push(c.i,n.i,l.i),oa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=f1(pr(n),t),sa(n,t,e,i,s,r,2)):o===2&&d1(n,t,e,i,s,r):sa(pr(n),t,e,i,s,r,1);break}}}function u1(n){let t=n.prev,e=n,i=n.next;if(On(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Bo(s,a,r,c,o,l,m.x,m.y)&&On(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function h1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(On(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),M=Math.max(a,c,l),g=Math.max(u,h,f),p=uh(d,m,t,e,i),A=uh(M,g,t,e,i),B=n.prevZ,C=n.nextZ;for(;B&&B.z>=p&&C&&C.z<=A;){if(B.x>=d&&B.x<=M&&B.y>=m&&B.y<=g&&B!==s&&B!==o&&Bo(a,u,c,h,l,f,B.x,B.y)&&On(B.prev,B,B.next)>=0||(B=B.prevZ,C.x>=d&&C.x<=M&&C.y>=m&&C.y<=g&&C!==s&&C!==o&&Bo(a,u,c,h,l,f,C.x,C.y)&&On(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;B&&B.z>=p;){if(B.x>=d&&B.x<=M&&B.y>=m&&B.y<=g&&B!==s&&B!==o&&Bo(a,u,c,h,l,f,B.x,B.y)&&On(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;C&&C.z<=A;){if(C.x>=d&&C.x<=M&&C.y>=m&&C.y<=g&&C!==s&&C!==o&&Bo(a,u,c,h,l,f,C.x,C.y)&&On(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function f1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ro(i,s)&&xp(i,e,e.next,s)&&ra(i,s)&&ra(s,i)&&(t.push(i.i,e.i,s.i),oa(e),oa(e.next),e=n=s),e=e.next}while(e!==n);return pr(e)}function d1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b1(o,a)){let c=vp(o,a);o=pr(o,o.next),c=pr(c,c.next),sa(o,t,e,i,s,r,0),sa(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function p1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=mp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(M1(l))}s.sort(m1);for(let r=0;r<s.length;r++)e=g1(s[r],e);return e}function m1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function g1(n,t){let e=x1(n,t);if(!e)return t;let i=vp(e,n);return pr(i,i.next),pr(e,e.next)}function x1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ro(n,e))return e;do{if(ro(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&gp(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);ra(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&v1(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function v1(n,t){return On(n.prev,n,t.prev)<0&&On(t.next,n,n.next)<0}function _1(n,t,e,i){let s=n;do s.z===0&&(s.z=uh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,y1(s)}function y1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function uh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function M1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function gp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Bo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&gp(n,t,e,i,s,r,o,a)}function b1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!S1(n,t)&&(ra(n,t)&&ra(t,n)&&w1(n,t)&&(On(n.prev,n,t.prev)||On(n,t.prev,t))||ro(n,t)&&On(n.prev,n,n.next)>0&&On(t.prev,t,t.next)>0)}function On(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ro(n,t){return n.x===t.x&&n.y===t.y}function xp(n,t,e,i){let s=wc(On(n,t,e)),r=wc(On(n,t,i)),o=wc(On(e,i,n)),a=wc(On(e,i,t));return!!(s!==r&&o!==a||s===0&&Sc(n,e,t)||r===0&&Sc(n,i,t)||o===0&&Sc(e,n,i)||a===0&&Sc(e,t,i))}function Sc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function wc(n){return n>0?1:n<0?-1:0}function S1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&xp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ra(n,t){return On(n.prev,n,n.next)<0?On(n,t,n.next)>=0&&On(n,n.prev,t)>=0:On(n,t,n.prev)<0||On(n,n.next,t)<0}function w1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function vp(n,t){let e=hh(n.i,n.x,n.y),i=hh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function _d(n,t,e,i){let s=hh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var fh=class{static triangulate(t,e,i=2){return l1(t,e,i)}},ur=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];yd(t),Md(i,t);let o=t.length;e.forEach(yd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Md(i,e[c]);let a=fh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function yd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Md(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var qi=class n extends wn{constructor(t=new Mn([new Yt(.5,.5),new Yt(-.5,.5),new Yt(-.5,-.5),new Yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new on(s,3)),this.setAttribute("uv",new on(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:T1,B,C=!1,D,T,_,R;if(p){B=p.getSpacedPoints(u),C=!0,f=!1;let Pt=p.isCatmullRomCurve3?p.closed:!1;D=p.computeFrenetFrames(u,Pt),T=new Q,_=new Q,R=new Q}f||(g=0,d=0,m=0,M=0);let V=a.extractPoints(l),L=V.shape,Z=V.holes;!ur.isClockWise(L)&&(L=L.reverse());for(let Pt=0,Ht=Z.length;Pt<Ht;Pt++){let Ut=Z[Pt];ur.isClockWise(Ut)&&(Z[Pt]=Ut.reverse())}function J(Pt){let Ut=10000000000000001e-36,zt=Pt[0];for(let Bt=1;Bt<=Pt.length;Bt++){let ae=Bt%Pt.length,ee=Pt[ae],le=ee.x-zt.x,de=ee.y-zt.y,Le=le*le+de*de,rt=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(zt.x),Math.abs(zt.y)),We=Ut*rt*rt;if(Le<=We){Pt.splice(ae,1),Bt--;continue}zt=ee}}J(L),Z.forEach(J);let ht=Z.length,W=L;for(let Pt=0;Pt<ht;Pt++){let Ht=Z[Pt];L=L.concat(Ht)}function nt(Pt,Ht,Ut){return Ht||Ue("ExtrudeGeometry: vec does not exist"),Pt.clone().addScaledVector(Ht,Ut)}let ot=L.length;function Mt(Pt,Ht,Ut){let zt,Bt,ae,ee=Pt.x-Ht.x,le=Pt.y-Ht.y,de=Ut.x-Pt.x,Le=Ut.y-Pt.y,rt=ee*ee+le*le,We=ee*Le-le*de;if(Math.abs(We)>Number.EPSILON){let Ge=Math.sqrt(rt),ge=Math.sqrt(de*de+Le*Le),$t=Ht.x-le/Ge,nn=Ht.y+ee/Ge,pe=Ut.x-Le/ge,xe=Ut.y+de/ge,H=((pe-$t)*Le-(xe-nn)*de)/(ee*Le-le*de);zt=$t+ee*H-Pt.x,Bt=nn+le*H-Pt.y;let P=zt*zt+Bt*Bt;if(P<=2)return new Yt(zt,Bt);ae=Math.sqrt(P/2)}else{let Ge=!1;ee>Number.EPSILON?de>Number.EPSILON&&(Ge=!0):ee<-Number.EPSILON?de<-Number.EPSILON&&(Ge=!0):Math.sign(le)===Math.sign(Le)&&(Ge=!0),Ge?(zt=-le,Bt=ee,ae=Math.sqrt(rt)):(zt=ee,Bt=le,ae=Math.sqrt(rt/2))}return new Yt(zt/ae,Bt/ae)}let dt=[];for(let Pt=0,Ht=W.length,Ut=Ht-1,zt=Pt+1;Pt<Ht;Pt++,Ut++,zt++)Ut===Ht&&(Ut=0),zt===Ht&&(zt=0),dt[Pt]=Mt(W[Pt],W[Ut],W[zt]);let At=[],Nt,ft=dt.concat();for(let Pt=0,Ht=ht;Pt<Ht;Pt++){let Ut=Z[Pt];Nt=[];for(let zt=0,Bt=Ut.length,ae=Bt-1,ee=zt+1;zt<Bt;zt++,ae++,ee++)ae===Bt&&(ae=0),ee===Bt&&(ee=0),Nt[zt]=Mt(Ut[zt],Ut[ae],Ut[ee]);At.push(Nt),ft=ft.concat(Nt)}let E;if(g===0)E=ur.triangulateShape(W,Z);else{let Pt=[],Ht=[];for(let Ut=0;Ut<g;Ut++){let zt=Ut/g,Bt=d*Math.cos(zt*Math.PI/2),ae=m*Math.sin(zt*Math.PI/2)+M;for(let ee=0,le=W.length;ee<le;ee++){let de=nt(W[ee],dt[ee],ae);Wt(de.x,de.y,-Bt),zt===0&&Pt.push(de)}for(let ee=0,le=ht;ee<le;ee++){let de=Z[ee];Nt=At[ee];let Le=[];for(let rt=0,We=de.length;rt<We;rt++){let Ge=nt(de[rt],Nt[rt],ae);Wt(Ge.x,Ge.y,-Bt),zt===0&&Le.push(Ge)}zt===0&&Ht.push(Le)}}E=ur.triangulateShape(Pt,Ht)}let G=E.length,j=m+M;for(let Pt=0;Pt<ot;Pt++){let Ht=f?nt(L[Pt],ft[Pt],j):L[Pt];C?(_.copy(D.normals[0]).multiplyScalar(Ht.x),T.copy(D.binormals[0]).multiplyScalar(Ht.y),R.copy(B[0]).add(_).add(T),Wt(R.x,R.y,R.z)):Wt(Ht.x,Ht.y,0)}for(let Pt=1;Pt<=u;Pt++)for(let Ht=0;Ht<ot;Ht++){let Ut=f?nt(L[Ht],ft[Ht],j):L[Ht];C?(_.copy(D.normals[Pt]).multiplyScalar(Ut.x),T.copy(D.binormals[Pt]).multiplyScalar(Ut.y),R.copy(B[Pt]).add(_).add(T),Wt(R.x,R.y,R.z)):Wt(Ut.x,Ut.y,h/u*Pt)}for(let Pt=g-1;Pt>=0;Pt--){let Ht=Pt/g,Ut=d*Math.cos(Ht*Math.PI/2),zt=m*Math.sin(Ht*Math.PI/2)+M;for(let Bt=0,ae=W.length;Bt<ae;Bt++){let ee=nt(W[Bt],dt[Bt],zt);Wt(ee.x,ee.y,h+Ut)}for(let Bt=0,ae=Z.length;Bt<ae;Bt++){let ee=Z[Bt];Nt=At[Bt];for(let le=0,de=ee.length;le<de;le++){let Le=nt(ee[le],Nt[le],zt);C?Wt(Le.x,Le.y+B[u-1].y,B[u-1].x+Ut):Wt(Le.x,Le.y,h+Ut)}}}pt(),Ct();function pt(){let Pt=s.length/3;if(f){let Ht=0,Ut=ot*Ht;for(let zt=0;zt<G;zt++){let Bt=E[zt];we(Bt[2]+Ut,Bt[1]+Ut,Bt[0]+Ut)}Ht=u+g*2,Ut=ot*Ht;for(let zt=0;zt<G;zt++){let Bt=E[zt];we(Bt[0]+Ut,Bt[1]+Ut,Bt[2]+Ut)}}else{for(let Ht=0;Ht<G;Ht++){let Ut=E[Ht];we(Ut[2],Ut[1],Ut[0])}for(let Ht=0;Ht<G;Ht++){let Ut=E[Ht];we(Ut[0]+ot*u,Ut[1]+ot*u,Ut[2]+ot*u)}}i.addGroup(Pt,s.length/3-Pt,0)}function Ct(){let Pt=s.length/3,Ht=0;Lt(W,Ht),Ht+=W.length;for(let Ut=0,zt=Z.length;Ut<zt;Ut++){let Bt=Z[Ut];Lt(Bt,Ht),Ht+=Bt.length}i.addGroup(Pt,s.length/3-Pt,1)}function Lt(Pt,Ht){let Ut=Pt.length;for(;--Ut>=0;){let zt=Ut,Bt=Ut-1;Bt<0&&(Bt=Pt.length-1);for(let ae=0,ee=u+g*2;ae<ee;ae++){let le=ot*ae,de=ot*(ae+1),Le=Ht+zt+le,rt=Ht+Bt+le,We=Ht+Bt+de,Ge=Ht+zt+de;te(Le,rt,We,Ge)}}}function Wt(Pt,Ht,Ut){c.push(Pt),c.push(Ht),c.push(Ut)}function we(Pt,Ht,Ut){Zt(Pt),Zt(Ht),Zt(Ut);let zt=s.length/3,Bt=A.generateTopUV(i,s,zt-3,zt-2,zt-1);ye(Bt[0]),ye(Bt[1]),ye(Bt[2])}function te(Pt,Ht,Ut,zt){Zt(Pt),Zt(Ht),Zt(zt),Zt(Ht),Zt(Ut),Zt(zt);let Bt=s.length/3,ae=A.generateSideWallUV(i,s,Bt-6,Bt-3,Bt-2,Bt-1);ye(ae[0]),ye(ae[1]),ye(ae[3]),ye(ae[1]),ye(ae[2]),ye(ae[3])}function Zt(Pt){s.push(c[Pt*3+0]),s.push(c[Pt*3+1]),s.push(c[Pt*3+2])}function ye(Pt){r.push(Pt.x),r.push(Pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return E1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zc[s.type]().fromJSON(s)),new n(i,t.options)}},T1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new Yt(r,o),new Yt(a,c),new Yt(l,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],M=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Yt(o,1-c),new Yt(l,1-h),new Yt(f,1-m),new Yt(M,1-p)]:[new Yt(a,1-c),new Yt(u,1-h),new Yt(d,1-m),new Yt(g,1-p)]}};function E1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mr=class n extends wn{constructor(t=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=tn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,h=new Q,f=new Yt,d=new Q,m=new Q,M=new Q,g=0,p=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:g=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,d.x=p*1,d.y=-g,d.z=p*0,M.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:g=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),c.push(d.x,d.y,d.z),M.copy(m)}for(let A=0;A<=e;A++){let B=i+A*u*s,C=Math.sin(B),D=Math.cos(B);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*C,h.y=t[T].y,h.z=t[T].x*D,o.push(h.x,h.y,h.z),f.x=A/e,f.y=T/(t.length-1),a.push(f.x,f.y);let _=c[3*T+0]*C,R=c[3*T+1],V=c[3*T+0]*D;l.push(_,R,V)}}for(let A=0;A<e;A++)for(let B=0;B<t.length-1;B++){let C=B+A*t.length,D=C,T=C+t.length,_=C+t.length+1,R=C+1;r.push(D,T,R),r.push(_,R,T)}this.setIndex(r),this.setAttribute("position",new on(o,3)),this.setAttribute("uv",new on(a,2)),this.setAttribute("normal",new on(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Xn=class n extends wn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],m=[],M=[],g=[];for(let p=0;p<u;p++){let A=p*f-o;for(let B=0;B<l;B++){let C=B*h-r;m.push(C,-A,0),M.push(0,0,1),g.push(B/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let B=A+l*p,C=A+l*(p+1),D=A+1+l*(p+1),T=A+1+l*p;d.push(B,C,T),d.push(C,D,T)}this.setIndex(d),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(M,3)),this.setAttribute("uv",new on(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var $n=class n extends wn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new Q,f=new Q,d=[],m=[],M=[],g=[];for(let p=0;p<=i;p++){let A=[],B=p/i,C=o+B*a,D=t*Math.cos(C),T=Math.sqrt(t*t-D*D),_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let V=R/e,L=s+V*r;h.x=-T*Math.cos(L),h.y=D,h.z=T*Math.sin(L),m.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),g.push(V+_,1-B),A.push(l++)}u.push(A)}for(let p=0;p<i;p++)for(let A=0;A<e;A++){let B=u[p][A+1],C=u[p][A],D=u[p+1][A],T=u[p+1][A+1];(p!==0||o>0)&&d.push(B,C,T),(p!==i-1||c<Math.PI)&&d.push(C,D,T)}this.setIndex(d),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(M,3)),this.setAttribute("uv",new on(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Is=class n extends wn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new Q,d=new Q,m=new Q;for(let M=0;M<=i;M++){let g=o+M/i*a;for(let p=0;p<=s;p++){let A=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(A),d.y=(t+e*Math.cos(g))*Math.sin(A),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),f.x=t*Math.cos(A),f.y=t*Math.sin(A),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(p/s),h.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=s;g++){let p=(s+1)*M+g-1,A=(s+1)*(M-1)+g-1,B=(s+1)*(M-1)+g,C=(s+1)*M+g;c.push(p,A,C),c.push(A,B,C)}this.setIndex(c),this.setAttribute("position",new on(l,3)),this.setAttribute("normal",new on(u,3)),this.setAttribute("uv",new on(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var aa=class n extends wn{constructor(t=new na(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Q,c=new Q,l=new Yt,u=new Q,h=[],f=[],d=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new on(h,3)),this.setAttribute("normal",new on(f,3)),this.setAttribute("uv",new on(d,2));function M(){for(let B=0;B<e;B++)g(B);g(r===!1?e:0),A(),p()}function g(B){u=t.getPointAt(B/e,u);let C=o.normals[B],D=o.binormals[B];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,R=Math.sin(_),V=-Math.cos(_);c.x=V*C.x+R*D.x,c.y=V*C.y+R*D.y,c.z=V*C.z+R*D.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let B=1;B<=e;B++)for(let C=1;C<=s;C++){let D=(s+1)*(B-1)+(C-1),T=(s+1)*B+(C-1),_=(s+1)*B+C,R=(s+1)*(B-1)+C;m.push(D,T,R),m.push(T,_,R)}}function A(){for(let B=0;B<=e;B++)for(let C=0;C<=s;C++)l.x=B/e,l.y=C/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Zc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function br(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(bd(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(bd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ui(n){let t={};for(let e=0;e<n.length;e++){let i=br(n[e]);for(let s in i)t[s]=i[s]}return t}function bd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function C1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rn.workingColorSpace}var _p={clone:br,merge:ui},R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends Cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=I1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=C1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Sn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jc=class extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ti=class extends Cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ca=class extends Cs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Kc=class extends Cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jc=class extends Cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ac(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:r=t,a=2*e-i;break;case lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ch:o=t,c=2*i-e;break;case lh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),M=m*m,g=M*m,p=-f*g+2*f*M-f*m,A=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*m+1,B=(-1-d)*g+(1.5+d)*M+.5*m,C=d*g-d*M;for(let D=0;D!==a;++D)r[D]=p*o[u+D]+A*o[l+D]+B*o[c+D]+C*o[h+D];return r}},tl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},el=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends Xs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-e)/(s-e),M=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*M+o[c+g]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let M=o[l+m],g=o[c+m],p=d*f+m*2,A=h[p],B=h[p+1],C=t*f+m*2,D=u[C],T=u[C+1],_=D1(i,e,A,D,s);r[m]=yp(_,M,B,T,g)}return r}};function yp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function P1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function D1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=yp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=P1(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ei=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ac(t.settings)&&(i.settings={inTangents:Wr(t.settings.inTangents,Array),outTangents:Wr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case zc:e=this.InterpolantFactoryMethodLinear;break;case Rc:e=this.InterpolantFactoryMethodSmooth;break;case oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return zc;case this.InterpolantFactoryMethodSmooth:return Rc;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ac(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ac(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ue("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ue("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Dm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ue("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let M=e[h+m];if(M!==e[f+m]||M!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ac(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function wd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=zc;var $s=class extends Ei{constructor(t,e,i){super(t,e,i)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Vo;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}};il.prototype.ValueTypeName="color";var sl=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}};sl.prototype.ValueTypeName="number";var rl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)di.slerpFlat(r,0,o,l-a,o,l,c);return r}},la=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends Ei{constructor(t,e,i){super(t,e,i)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Vo;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}};ol.prototype.ValueTypeName="vector";var al=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mp=new al,cl=class{constructor(t){this.manager=t!==void 0?t:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends ci{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ua=class extends oo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},rh=new Fe,Ad=new Q,Td=new Q,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),Td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Td),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(rh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Jr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tc=new Q,Ec=new di,cs=new Q,fa=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tc,Ec,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ec,cs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Tc,Ec,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ec,cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ks=new Q,Ed=new Yt,Cd=new Yt,oi=class extends fa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kc*2*Math.atan(Math.tan(Lu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,Ed,Cd),e.subVectors(Cd,Ed)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dh=class extends ha{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0}},da=class extends oo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new dh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},gr=class extends fa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ph=class extends ha{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xr=-90,$r=1,co=class extends ci{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new oi(Xr,$r,t,e);s.layers=this.layers,this.add(s);let r=new oi(Xr,$r,t,e);r.layers=this.layers,this.add(r);let o=new oi(Xr,$r,t,e);o.layers=this.layers,this.add(o);let a=new oi(Xr,$r,t,e);a.layers=this.layers,this.add(a);let c=new oi(Xr,$r,t,e);c.layers=this.layers,this.add(c);let l=new oi(Xr,$r,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ll=class extends oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zh="\\[\\]\\.:\\/",L1=new RegExp("["+Zh+"]","g"),qh="[^"+Zh+"]",N1="[^"+Zh.replace("\\.","")+"]",U1=/((?:WC+[\/:])*)/.source.replace("WC",qh),F1=/(WCOD+)?/.source.replace("WCOD",N1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),B1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),z1=new RegExp("^"+U1+F1+O1+B1+"$"),k1=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],mh=class{constructor(t,e,i){let s=i||In.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},In=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L1,"")}static parseTrackName(t){let e=z1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);k1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(i)||Cc.includes(e.objectIndex)||Cc.includes(s)||Cc.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ue("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};In.Composite=mh;In.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};In.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};In.prototype.GetterByBindingType=[In.prototype._getValue_direct,In.prototype._getValue_array,In.prototype._getValue_arrayElement,In.prototype._getValue_toArray];In.prototype.SetterByBindingTypeAndVersioning=[[In.prototype._setValue_direct,In.prototype._setValue_direct_setNeedsUpdate,In.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[In.prototype._setValue_array,In.prototype._setValue_array_setNeedsUpdate,In.prototype._setValue_array_setMatrixWorldNeedsUpdate],[In.prototype._setValue_arrayElement,In.prototype._setValue_arrayElement_setNeedsUpdate,In.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[In.prototype._setValue_fromArray,In.prototype._setValue_fromArray_setNeedsUpdate,In.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var Rd=new Fe,pa=class{constructor(t,e,i=0,s=1/0){this.ray=new $o(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rd),this}intersectObject(t,e=!0,i=[]){return gh(t,this,i,e),i.sort(Id),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)gh(t[s],this,i,e);return i.sort(Id),i}};function Id(n,t){return n.distance-t.distance}function gh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)gh(r[o],t,e,!0)}}var xh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Jh(n,t,e,i){let s=V1(i);switch(e){case Oh:return n*t;case ml:return n*t/s.components*s.byteLength;case gl:return n*t/s.components*s.byteLength;case Js:return n*t*2/s.components*s.byteLength;case xl:return n*t*2/s.components*s.byteLength;case Bh:return n*t*3/s.components*s.byteLength;case Ki:return n*t*4/s.components*s.byteLength;case vl:return n*t*4/s.components*s.byteLength;case xa:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _a:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:case bl:return Math.max(n,16)*Math.max(t,8)/4;case _l:case Ml:return Math.max(n,8)*Math.max(t,8)/2;case Sl:case wl:case Tl:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Al:case Ma:case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $l:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ba:case Zl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V1(n){switch(n){case li:case Lh:return{byteLength:1,components:1};case ho:case Nh:case Ci:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case Ji:case fl:case gi:return{byteLength:4,components:1};case Uh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function q1(n){let t=new WeakMap;function e(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),c.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let M=f[d],g=f[m];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,M=f.length;m<M;m++){let g=f[m];n.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var J1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,j1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,lg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ug=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Zg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,n2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,s2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,u2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,p2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,g2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,y2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,w2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,C2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:J1,alphahash_pars_fragment:K1,alphamap_fragment:j1,alphamap_pars_fragment:Q1,alphatest_fragment:tg,alphatest_pars_fragment:eg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:og,beginnormal_vertex:ag,bsdfs:cg,iridescence_fragment:lg,bumpmap_pars_fragment:ug,clipping_planes_fragment:hg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:vg,common:_g,defaultnormal_vertex:yg,displacementmap_pars_vertex:Mg,displacementmap_vertex:bg,emissivemap_fragment:Sg,emissivemap_pars_fragment:wg,colorspace_fragment:Ag,colorspace_pars_fragment:Tg,envmap_fragment:Eg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Rg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Vg,envmap_vertex:Pg,fog_vertex:Dg,fog_pars_vertex:Lg,fog_fragment:Ng,fog_pars_fragment:Ug,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:Og,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:zg,lights_pars_begin:kg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Wg,lights_phong_pars_fragment:Xg,lights_physical_fragment:$g,lights_physical_pars_fragment:Yg,lights_fragment_begin:Zg,lights_fragment_maps:qg,lights_fragment_end:Jg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:ex,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:ax,morphinstance_vertex:cx,morphcolor_vertex:lx,morphnormal_vertex:ux,morphtarget_pars_vertex:hx,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:bx,opaque_fragment:Sx,packing:wx,premultiplied_alpha_fragment:Ax,project_vertex:Tx,dithering_fragment:Ex,dithering_pars_fragment:Cx,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Dx,shadowmap_vertex:Lx,shadowmask_pars_fragment:Nx,skinbase_vertex:Ux,skinning_pars_vertex:Fx,skinning_vertex:Ox,skinnormal_vertex:Bx,specularmap_fragment:zx,specularmap_pars_fragment:kx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Gx,transmission_fragment:Hx,transmission_pars_fragment:Wx,uv_pars_fragment:Xx,uv_pars_vertex:$x,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:qx,background_frag:Jx,backgroundCube_vert:Kx,backgroundCube_frag:jx,cube_vert:Qx,cube_frag:t2,depth_vert:e2,depth_frag:n2,distance_vert:i2,distance_frag:s2,equirect_vert:r2,equirect_frag:o2,linedashed_vert:a2,linedashed_frag:c2,meshbasic_vert:l2,meshbasic_frag:u2,meshlambert_vert:h2,meshlambert_frag:f2,meshmatcap_vert:d2,meshmatcap_frag:p2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:x2,meshphong_frag:v2,meshphysical_vert:_2,meshphysical_frag:y2,meshtoon_vert:M2,meshtoon_frag:b2,points_vert:S2,points_frag:w2,shadow_vert:A2,shadow_frag:T2,sprite_vert:E2,sprite_frag:C2},Ta=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Kt(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:vr});r.uniforms.tEquirect.value=e;let o=new Se(s,r),a=e.minFilter;return e.minFilter===yr&&(e.minFilter=Qn),new co(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new co(1,10,null),this._boxMesh=new Se(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ps||t.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(n,t,e){return new Ta(n,{minFilter:yr,generateMipmaps:t,type:Ci,colorSpace:hr,depthBuffer:e})}function go(n,t,e){return new Ti({name:n,uniforms:t,vertexShader:je.cube_vert,fragmentShader:e,side:Hn,blending:vr,depthTest:!1,depthWrite:!1})}function bp(n){return go(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sp(n){return go(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R2=256,wp=256,I2=512,Qh=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ql(6/r),16),R2),a=Math.min(2*o,wp),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ql(o,!1,!1),i.texture.minFilter=Qn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=P2());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ps||t.mapping===qs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ql(s),wp),I2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function P2(){return go("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var oe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},xs={basic:{uniforms:ui([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:ui([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:ui([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:ui([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:ui([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:ui([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:ui([oe.points,oe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:ui([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:ui([oe.common,oe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:ui([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:ui([oe.sprite,oe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:ui([oe.common,oe.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:ui([oe.lights,oe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};xs.physical={uniforms:ui([xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Jl={r:0,b:0,g:0},D2=new Fe,Wp=new He;Wp.set(-1,0,0,0,1,0,0,0,1);function L2(n,t,e,i,s,r){let o=new ke(0),a=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,m=null;function M(D){let T=D.isScene===!0?D.background:null;if(T&&T.isTexture){let _=T.mapping;(_===Ps||_===qs||_===ma||_===ga)&&D.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(D):T=t.get(T)}return T}function g(D){let T=D.background,_=d.get(D);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(D,_));let R=D.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==R){let V=T.image;if(!(V&&(T.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;m===null&&(m=new Qh(n)),_.renderTarget=m.fromTexture(T,R,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=R}return _.renderTarget.texture}function p(D){let T=!1,_=M(D);_===null?B(o,a):_&&_.isColor&&(B(_,1),T=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function A(D,T){let _=M(T);_&&_.isCubeTexture?(l===void 0&&(l=new Se(new Kt(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:br(xs.backgroundCube.uniforms),vertexShader:xs.backgroundCube.vertexShader,fragmentShader:xs.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,V,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(D2.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wp),l.material.toneMapped=rn.getTransfer(_.colorSpace)!==gn,(u!==_||h!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=n.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Se(new Xn(2,2),new Ti({name:"BackgroundMaterial",uniforms:br(xs.background.uniforms),vertexShader:xs.background.vertexShader,fragmentShader:xs.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=rn.getTransfer(_.colorSpace)!==gn,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=n.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null))}function B(D,T){D.getRGB(Jl,Yh(n)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,T,r)}function C(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(D,T=1){o.set(D),a=T,B(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,B(o,a)},render:p,addToRenderList:A,dispose:C}}function N2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(Z,et,J,ht,W){let nt=!1,ot=h(Z,ht,J,et);r!==ot&&(r=ot,l(r.object)),nt=d(Z,ht,J,W),nt&&m(Z,ht,J,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,C(Z,et,J,ht),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(Z){return n.bindVertexArray(Z)}function u(Z){return n.deleteVertexArray(Z)}function h(Z,et,J,ht){let W=ht.wireframe===!0,nt=i[et.id];nt===void 0&&(nt={},i[et.id]=nt);let ot=Z.isInstancedMesh===!0?Z.id:0,Mt=nt[ot];Mt===void 0&&(Mt={},nt[ot]=Mt);let dt=Mt[J.id];dt===void 0&&(dt={},Mt[J.id]=dt);let At=dt[W];return At===void 0&&(At=f(c()),dt[W]=At),At}function f(Z){let et=[],J=[],ht=[];for(let W=0;W<e;W++)et[W]=0,J[W]=0,ht[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:J,attributeDivisors:ht,object:Z,attributes:{},index:null}}function d(Z,et,J,ht){let W=r.attributes,nt=et.attributes,ot=0,Mt=J.getAttributes();for(let dt in Mt)if(Mt[dt].location>=0){let Nt=W[dt],ft=nt[dt];if(ft===void 0&&(dt==="instanceMatrix"&&Z.instanceMatrix&&(ft=Z.instanceMatrix),dt==="instanceColor"&&Z.instanceColor&&(ft=Z.instanceColor)),Nt===void 0||Nt.attribute!==ft||ft&&Nt.data!==ft.data)return!0;ot++}return r.attributesNum!==ot||r.index!==ht}function m(Z,et,J,ht){let W={},nt=et.attributes,ot=0,Mt=J.getAttributes();for(let dt in Mt)if(Mt[dt].location>=0){let Nt=nt[dt];Nt===void 0&&(dt==="instanceMatrix"&&Z.instanceMatrix&&(Nt=Z.instanceMatrix),dt==="instanceColor"&&Z.instanceColor&&(Nt=Z.instanceColor));let ft={};ft.attribute=Nt,Nt&&Nt.data&&(ft.data=Nt.data),W[dt]=ft,ot++}r.attributes=W,r.attributesNum=ot,r.index=ht}function M(){let Z=r.newAttributes;for(let et=0,J=Z.length;et<J;et++)Z[et]=0}function g(Z){p(Z,0)}function p(Z,et){let J=r.newAttributes,ht=r.enabledAttributes,W=r.attributeDivisors;J[Z]=1,ht[Z]===0&&(n.enableVertexAttribArray(Z),ht[Z]=1),W[Z]!==et&&(n.vertexAttribDivisor(Z,et),W[Z]=et)}function A(){let Z=r.newAttributes,et=r.enabledAttributes;for(let J=0,ht=et.length;J<ht;J++)et[J]!==Z[J]&&(n.disableVertexAttribArray(J),et[J]=0)}function B(Z,et,J,ht,W,nt,ot){ot===!0?n.vertexAttribIPointer(Z,et,J,W,nt):n.vertexAttribPointer(Z,et,J,ht,W,nt)}function C(Z,et,J,ht){M();let W=ht.attributes,nt=J.getAttributes(),ot=et.defaultAttributeValues;for(let Mt in nt){let dt=nt[Mt];if(dt.location>=0){let At=W[Mt];if(At===void 0&&(Mt==="instanceMatrix"&&Z.instanceMatrix&&(At=Z.instanceMatrix),Mt==="instanceColor"&&Z.instanceColor&&(At=Z.instanceColor)),At!==void 0){let Nt=At.normalized,ft=At.itemSize,E=t.get(At);if(E===void 0)continue;let G=E.buffer,j=E.type,pt=E.bytesPerElement,Ct=j===n.INT||j===n.UNSIGNED_INT||At.gpuType===fl;if(At.isInterleavedBufferAttribute){let Lt=At.data,Wt=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,we=At.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let te=0;te<dt.locationSize;te++)p(dt.location+te,Lt.meshPerAttribute);Z.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let te=0;te<dt.locationSize;te++)g(dt.location+te);n.bindBuffer(n.ARRAY_BUFFER,G);for(let te=0;te<dt.locationSize;te++)B(dt.location+te,ft/dt.locationSize,j,Nt,Wt*pt,(we+ft/dt.locationSize*te)*pt,Ct)}else{if(At.isInstancedBufferAttribute){for(let Lt=0;Lt<dt.locationSize;Lt++)p(dt.location+Lt,At.meshPerAttribute);Z.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Lt=0;Lt<dt.locationSize;Lt++)g(dt.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Lt=0;Lt<dt.locationSize;Lt++)B(dt.location+Lt,ft/dt.locationSize,j,Nt,ft*pt,ft/dt.locationSize*Lt*pt,Ct)}}else if(ot!==void 0){let Nt=ot[Mt];if(Nt!==void 0)switch(Nt.length){case 2:n.vertexAttrib2fv(dt.location,Nt);break;case 3:n.vertexAttrib3fv(dt.location,Nt);break;case 4:n.vertexAttrib4fv(dt.location,Nt);break;default:n.vertexAttrib1fv(dt.location,Nt)}}}}A()}function D(){V();for(let Z in i){let et=i[Z];for(let J in et){let ht=et[J];for(let W in ht){let nt=ht[W];for(let ot in nt)u(nt[ot].object),delete nt[ot];delete ht[W]}}delete i[Z]}}function T(Z){if(i[Z.id]===void 0)return;let et=i[Z.id];for(let J in et){let ht=et[J];for(let W in ht){let nt=ht[W];for(let ot in nt)u(nt[ot].object),delete nt[ot];delete ht[W]}}delete i[Z.id]}function _(Z){for(let et in i){let J=i[et];for(let ht in J){let W=J[ht];if(W[Z.id]===void 0)continue;let nt=W[Z.id];for(let ot in nt)u(nt[ot].object),delete nt[ot];delete W[Z.id]}}}function R(Z){for(let et in i){let J=i[et],ht=Z.isInstancedMesh===!0?Z.id:0,W=J[ht];if(W!==void 0){for(let nt in W){let ot=W[nt];for(let Mt in ot)u(ot[Mt].object),delete ot[Mt];delete W[nt]}delete J[ht],Object.keys(J).length===0&&delete i[et]}}}function V(){L(),o=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:V,resetDefaultState:L,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfObject:R,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:A}}function U2(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),e.update(l,i,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function F2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ki&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let R=_===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==li&&_!==gi&&!R&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),B=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:B,maxFragmentUniforms:C,maxSamples:D,samples:T}}function O2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new wi,a=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,M=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let A=r?0:i,B=A*4,C=p.clippingState||null;c.value=C,C=u(m,f,B,d);for(let D=0;D!==B;++D)C[D]=e[D];p.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,m){let M=h!==null?h.length:0,g=null;if(M!==0){if(g=c.value,m!==!0||g===null){let p=d+M*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let B=0,C=d;B!==M;++B,C+=4)o.copy(h[B]).applyMatrix4(A,a),o.normal.toArray(g,C),g[C+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Ap=256,B2=3,z2=20,Xp=256,$p=16,k2=3,V2=new Q,G2=new ke,mo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=V2}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(G2));let g=new co(i,s,u);return g.position.copy(a),g.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ap,ql(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===qs?this._setSize(t.image.length===0?Ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ql(t,!1,!1),i=Math.log2(t)-B2;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=H2(),this._integrationMaterial=W2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$p);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-k2)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Xp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function H2(){return go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function W2(){return go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$p}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function X2(){return go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ma||d===ga)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let M=new Ta(m.height);return M.fromEquirectangularTexture(n,f),t.set(f,M),f.addEventListener("dispose",l),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===ma||d===ga,M=d===Ps||d===qs;if(m||M){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new mo(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let A=f.image;return m&&A&&A.height>0||M&&A&&c(A)?(i===null&&(i=new mo(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===ma?f.mapping=Ps:d===ga&&(f.mapping=qs),f}function c(f){let d=0,m=6;for(let M=0;M<m;M++)f[M]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Y2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&us("WebGLRenderer: "+i+" extension not supported."),s}}}function Z2(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function u(m){let M=m.attributes;for(let g in M)t.update(M[g],n.ARRAY_BUFFER)}function h(m){let M=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let A=M!==null?M.count:g.count-1,B=g.count>=65535?no:eo,C=new B(Math.ceil(A/3)*6,1),D=C.array;if(M!==null){let _=M.array;p=M.version;for(let R=0,V=0;R<A;R+=3){let L=_[R+0],Z=_[R+1],et=_[R+2];D[V++]=L,D[V++]=Z,D[V++]=Z,D[V++]=et,D[V++]=et,D[V++]=L}}else{p=g.version;for(let _=0,R=0;_<A;_+=3){let V=_+0,L=_+1,Z=_+2;D[R++]=V,D[R++]=L,D[R++]=L,D[R++]=Z,D[R++]=Z,D[R++]=V}}C.version=p;let T=r.get(m);T&&t.remove(T),r.set(m,C)}function f(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let M=s[m].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function q2(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*o),e.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*o,d),e.update(f,i,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let M=0;for(let g=0;g<d;g++)M+=f[g];e.update(M,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function J2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function K2(n,t,e){let i=new WeakMap,s=new Sn;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let V=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",V)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],B=0;d===!0&&(B=1),m===!0&&(B=2),M===!0&&(B=3);let C=a.attributes.position.count*B,D=1;C>t.maxTextureSize&&(D=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let T=new Float32Array(C*D*4*h),_=new Wo(T,C,D,h);_.type=gi,_.needsUpdate=!0;let R=B*4;for(let L=0;L<h;L++){let Z=g[L],et=p[L],J=A[L],ht=C*D*4*L;for(let W=0;W<Z.count;W++){let nt=W*R;d===!0&&(s.fromBufferAttribute(Z,W),T[ht+nt+0]=s.x,T[ht+nt+1]=s.y,T[ht+nt+2]=s.z,T[ht+nt+3]=0),m===!0&&(s.fromBufferAttribute(et,W),T[ht+nt+4]=s.x,T[ht+nt+5]=s.y,T[ht+nt+6]=s.z,T[ht+nt+7]=0),M===!0&&(s.fromBufferAttribute(J,W),T[ht+nt+8]=s.x,T[ht+nt+9]=s.y,T[ht+nt+10]=s.z,T[ht+nt+11]=J.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new Yt(C,D)},i.set(a,f),a.addEventListener("dispose",V)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function j2(n,t,e,i,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Q2={[wh]:"LINEAR_TONE_MAPPING",[Ah]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ih]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function tv(n,t,e,i,s,r){let o=new ai(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new wn;u.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new on([0,2,0,0,2,0],2));let h=new Jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Se(u,h),d=new gr(-1,1,1,-1,0,1),m=null,M=null,g=!1,p,A=null,B=[],C=!1,D=performance.now();this.setSize=function(T,_){o.setSize(T,_),a!==null&&a.setSize(T,_),c!==null&&c.setSize(T,_);for(let R=0;R<B.length;R++){let V=B[R];V.setSize&&V.setSize(T,_)}},this.setEffects=function(T){B=T,C=B.length>0&&B[0].isRenderPass===!0;let _=o.width,R=o.height;B.length>0&&a===null&&(a=new ai(_,R,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),c=new ai(_,R,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let V=s===!0&&B.some(L=>L.needsDepthTexture===!0);V!==(o.depthTexture!==null)&&(V===!0&&l===null&&(l=new Rs(_,R),r===!0&&(l.format=ms,l.type=Mr)),o.dispose(),o.depthTexture=V?l:null,o.resolveDepthBuffer=V,o.storeMultisampledDepthBuffer=V);for(let L=0;L<B.length;L++){let Z=B[L];Z.setSize&&Z.setSize(_,R),V&&Z.needsDepthTexture===!0&&Z.setDepthTexture&&Z.setDepthTexture(l)}},this.begin=function(T,_){if(g||T.toneMapping===Oi&&B.length===0)return!1;if(A=_,_!==null){let R=_.width,V=_.height;(o.width!==R||o.height!==V)&&this.setSize(R,V)}return C===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=Oi,!0},this.hasRenderPass=function(){return C},this.end=function(T){T.toneMapping=p,g=!0;let _=performance.now(),R=(_-D)/1e3;D=_;let V=o,L=a;for(let Z=0;Z<B.length;Z++){let et=B[Z];et.enabled!==!1&&(et.render(T,L,V,R),et.needsSwap!==!1&&(V=L,L=L===a?c:a))}if(m!==T.outputColorSpace||M!==T.toneMapping){m=T.outputColorSpace,M=T.toneMapping,h.defines={},rn.getTransfer(m)===gn&&(h.defines.SRGB_TRANSFER="");let Z=Q2[M];Z&&(h.defines[Z]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=V.texture,T.setRenderTarget(A),T.render(f,d),A=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Yp=new pi,Zp=new Rs(1,1),qp=new qo(1),Jp=new Wo,Kp=new Hc,jp=new Zo,Tp=[],Ep=[],Cp=new Float32Array(16),Rp=new Float32Array(9),Ip=new Float32Array(4);function xo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Zn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eu(n,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;n.uniform2fv(this.addr,t),Zn(e,t)}}function iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Yn(e,t))return;n.uniform3fv(this.addr,t),Zn(e,t)}}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;n.uniform4fv(this.addr,t),Zn(e,t)}}function rv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Zn(e,t)}else{if(Yn(e,i))return;Ip.set(i),n.uniformMatrix2fv(this.addr,!1,Ip),Zn(e,i)}}function ov(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Zn(e,t)}else{if(Yn(e,i))return;Rp.set(i),n.uniformMatrix3fv(this.addr,!1,Rp),Zn(e,i)}}function av(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Zn(e,t)}else{if(Yn(e,i))return;Cp.set(i),n.uniformMatrix4fv(this.addr,!1,Cp),Zn(e,i)}}function cv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;n.uniform2iv(this.addr,t),Zn(e,t)}}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Yn(e,t))return;n.uniform3iv(this.addr,t),Zn(e,t)}}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;n.uniform4iv(this.addr,t),Zn(e,t)}}function fv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;n.uniform2uiv(this.addr,t),Zn(e,t)}}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Yn(e,t))return;n.uniform3uiv(this.addr,t),Zn(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;n.uniform4uiv(this.addr,t),Zn(e,t)}}function nu(n){return n.version===0&&(n.compareFunction=Vh,n.needsUpdate=!0),n}function gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nu(Zp):r=Yp,e.setTexture2D(t||r,s)}function xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Kp,s)}function vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nu(qp):r=jp,e.setTextureCube(t||r,s)}function _v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jp,s)}function yv(n){switch(n){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return cv;case 35667:case 35671:return lv;case 35668:case 35672:return uv;case 35669:case 35673:return hv;case 5125:return fv;case 36294:return dv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return _v}}function Mv(n,t){n.uniform1fv(this.addr,t)}function bv(n,t){let e=xo(t,this.size,2);n.uniform2fv(this.addr,e)}function Sv(n,t){let e=xo(t,this.size,3);n.uniform3fv(this.addr,e)}function wv(n,t){let e=xo(t,this.size,4);n.uniform4fv(this.addr,e)}function Av(n,t){let e=xo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tv(n,t){let e=xo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ev(n,t){let e=xo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cv(n,t){n.uniform1iv(this.addr,t)}function Rv(n,t){n.uniform2iv(this.addr,t)}function Iv(n,t){n.uniform3iv(this.addr,t)}function Pv(n,t){n.uniform4iv(this.addr,t)}function Dv(n,t){n.uniform1uiv(this.addr,t)}function Lv(n,t){n.uniform2uiv(this.addr,t)}function Nv(n,t){n.uniform3uiv(this.addr,t)}function Uv(n,t){n.uniform4uiv(this.addr,t)}function Fv(n,t,e){let i=this.cache,s=t.length,r=eu(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Zn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=nu(Zp):o=Yp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ov(n,t,e){let i=this.cache,s=t.length,r=eu(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Zn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kp,r[o])}function Bv(n,t,e){let i=this.cache,s=t.length,r=eu(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Zn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nu(qp):o=jp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function zv(n,t,e){let i=this.cache,s=t.length,r=eu(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Zn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jp,r[o])}function kv(n){switch(n){case 5126:return Mv;case 35664:return bv;case 35665:return Sv;case 35666:return wv;case 35674:return Av;case 35675:return Tv;case 35676:return Ev;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Dv;case 36294:return Lv;case 36295:return Nv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}var tf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yv(e.type)}},ef=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kv(e.type)}},nf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Pp(n,t){n.seq.push(t),n.map[t.id]=t}function Vv(n,t,e){let i=n.name,s=i.length;for(Kh.lastIndex=0;;){let r=Kh.exec(i),o=Kh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pp(e,l===void 0?new tf(a,n,t):new ef(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new nf(a),Pp(e,h)),e=h}}}var po=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Vv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Dp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gv=37297,Hv=0;function Wv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Lp=new He;function Xv(n){rn._getMatrix(Lp,rn.workingColorSpace,n);let t=`mat3( ${Lp.elements.map(e=>e.toFixed(4))} )`;switch(rn.getTransfer(n)){case Go:return[t,"LinearTransferOETF"];case gn:return[t,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Np(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wv(n.getShaderSource(t),a)}else return r}function $v(n,t){let e=Xv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yv={[wh]:"Linear",[Ah]:"Reinhard",[Th]:"Cineon",[Eh]:"ACESFilmic",[Rh]:"AgX",[Ih]:"Neutral",[Ch]:"Custom"};function Zv(n,t){let e=Yv[t];return e===void 0?(ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new Q;function qv(){rn.getLuminanceCoefficients(Kl);let n=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Kv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Aa(n){return n!==""}function Up(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(n){return n.replace(Qv,t_)}function t_(n,t){let e=je[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sf(e)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(n){return n.replace(e_,n_)}function n_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var i_={[xr]:"SHADOWMAP_TYPE_PCF",[lo]:"SHADOWMAP_TYPE_VSM"};function s_(n){return i_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r_={[qs]:"ENVMAP_MODE_REFRACTION"};function o_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":r_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a_={[ul]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function c_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":a_[n.combine]||"ENVMAP_BLENDING_NONE"}function l_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=s_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=o_(e),h=c_(e),f=Jv(e),d=Kv(r),m=s.createProgram(),M,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Aa).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Aa).join(`
`),g.length>0&&(g+=`
`)):(M=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),g=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?je.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Zv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,$v("linearToOutputTexel",e.outputColorSpace),qv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=sf(o),o=Up(o,e),o=Fp(o,e),a=sf(a),a=Up(a,e),a=Fp(a,e),o=Op(o),a=Op(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=p+M+o,B=p+g+a,C=Dp(s,s.VERTEX_SHADER,A),D=Dp(s,s.FRAGMENT_SHADER,B);s.attachShader(m,C),s.attachShader(m,D),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(L){if(n.debug.checkShaderErrors){let Z=s.getProgramInfoLog(m)||"",et=s.getShaderInfoLog(C)||"",J=s.getShaderInfoLog(D)||"",ht=Z.trim(),W=et.trim(),nt=J.trim(),ot=!0,Mt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(ot=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,C,D);else{let dt=Np(s,C,"vertex"),At=Np(s,D,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+ht+`
`+dt+`
`+At)}else ht!==""?ze("WebGLProgram: Program Info Log:",ht):(W===""||nt==="")&&(Mt=!1);Mt&&(L.diagnostics={runnable:ot,programLog:ht,vertexShader:{log:W,prefix:M},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(C),s.deleteShader(D),_=new po(s,m),R=jv(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let R;this.getAttributes=function(){return R===void 0&&T(this),R};let V=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(m,Gv)),V},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=D,this}var u_=0,rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new of(t),e.set(t,i)),i}},of=class{constructor(t){this.id=u_++,this.code=t,this.usedTimes=0}};function h_(n){return n===Js||n===Ma||n===ba}function f_(n,t,e,i,s,r){let o=new Qr,a=new rf,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,R,V,L,Z,et){let J=L.fog,ht=Z.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ot=t.get(_.envMap||W,nt),Mt=f[_.type],dt=i.precision;_.precision!==null&&(dt=i.getMaxPrecision(_.precision),dt!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",dt,"instead."));let At=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Nt=At!==void 0?At.length:0,ft=0;ht.morphAttributes.position!==void 0&&(ft=1),ht.morphAttributes.normal!==void 0&&(ft=2),ht.morphAttributes.color!==void 0&&(ft=3);let E,G,j,pt;if(Mt){let Et=xs[Mt];E=Et.vertexShader,G=Et.fragmentShader}else{E=_.vertexShader,G=_.fragmentShader;let Et=a.getVertexShaderStage(_),Gt=a.getFragmentShaderStage(_);a.update(_,Et,Gt),j=Et.id,pt=Gt.id}let Ct=n.getRenderTarget(),Lt=n.state.buffers.depth.getReversed(),Wt=Z.isInstancedMesh===!0,we=Z.isBatchedMesh===!0,te=!!_.map,Zt=!!_.matcap,ye=!!ot,Pt=ye&&ot.isPMREMTexture===!0,Ht=!!_.aoMap,Ut=!!_.lightMap,zt=!!_.bumpMap&&_.wireframe===!1,Bt=!!_.normalMap,ae=!!_.displacementMap,ee=!!_.emissiveMap,le=!!_.metalnessMap,de=!!_.roughnessMap,Le=_.anisotropy>0,rt=_.clearcoat>0,We=_.diffuseRoughness>0,Ge=_.dispersion>0,ge=_.retroreflectivity>0,$t=_.iridescence>0,nn=_.sheen>0,pe=_.transmission>0,xe=Le&&!!_.anisotropyMap,H=rt&&!!_.clearcoatMap,P=rt&&!!_.clearcoatNormalMap,xt=rt&&!!_.clearcoatRoughnessMap,Ot=We&&!!_.diffuseRoughnessMap,Tt=$t&&!!_.iridescenceMap,x=$t&&!!_.iridescenceThicknessMap,y=nn&&!!_.sheenColorMap,v=nn&&!!_.sheenRoughnessMap,w=!!_.specularMap,I=!!_.specularColorMap,$=!!_.specularIntensityMap,b=pe&&!!_.transmissionMap,U=pe&&!!_.thicknessMap,z=!!_.gradientMap,K=!!_.alphaMap,q=_.alphaTest>0,tt=!!_.alphaHash,gt=!!_.extensions,it=Oi;_.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(it=n.toneMapping);let It=Pt?ot.isCompressedCubeTexture?ot.image[0].mipmaps:ot.mipmaps:null,wt={shaderID:Mt,shaderType:_.type,shaderName:_.name,vertexShader:E,fragmentShader:G,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:dt,batching:we,batchingColor:we&&Z._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&Z.instanceColor!==null,instancingMorph:Wt&&Z.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:rn.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:Zt,envMap:ye,envMapMode:ye&&ot.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?It.length-1:null,envMapSize:Pt?It[0].width:null,aoMap:Ht,lightMap:Ut,bumpMap:zt,normalMap:Bt,displacementMap:ae,emissiveMap:ee,normalMapObjectSpace:Bt&&_.normalMapType===np,normalMapTangentSpace:Bt&&_.normalMapType===Sa,packedNormalMap:Bt&&_.normalMapType===Sa&&h_(_.normalMap.format),metalnessMap:le,roughnessMap:de,anisotropy:Le,anisotropyMap:xe,clearcoat:rt,clearcoatMap:H,clearcoatNormalMap:P,clearcoatRoughnessMap:xt,diffuseRoughness:We,diffuseRoughnessMap:Ot,dispersion:Ge,retroreflection:ge,iridescence:$t,iridescenceMap:Tt,iridescenceThicknessMap:x,sheen:nn,sheenColorMap:y,sheenRoughnessMap:v,specularMap:w,specularColorMap:I,specularIntensityMap:$,transmission:pe,transmissionMap:b,thicknessMap:U,gradientMap:z,opaque:_.transparent===!1&&_.blending===uo&&_.alphaToCoverage===!1,alphaMap:K,alphaTest:q,alphaHash:tt,combine:_.combine,mapUv:te&&d(_.map.channel),aoMapUv:Ht&&d(_.aoMap.channel),lightMapUv:Ut&&d(_.lightMap.channel),bumpMapUv:zt&&d(_.bumpMap.channel),normalMapUv:Bt&&d(_.normalMap.channel),displacementMapUv:ae&&d(_.displacementMap.channel),emissiveMapUv:ee&&d(_.emissiveMap.channel),metalnessMapUv:le&&d(_.metalnessMap.channel),roughnessMapUv:de&&d(_.roughnessMap.channel),anisotropyMapUv:xe&&d(_.anisotropyMap.channel),clearcoatMapUv:H&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ot&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Tt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:x&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:y&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:v&&d(_.sheenRoughnessMap.channel),specularMapUv:w&&d(_.specularMap.channel),specularColorMapUv:I&&d(_.specularColorMap.channel),specularIntensityMapUv:$&&d(_.specularIntensityMap.channel),transmissionMapUv:b&&d(_.transmissionMap.channel),thicknessMapUv:U&&d(_.thicknessMap.channel),alphaMapUv:K&&d(_.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(Bt||Le),vertexNormals:!!ht.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!ht.attributes.uv&&(te||K),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||ht.attributes.normal===void 0&&Bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Lt,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:ht.attributes.position!==void 0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:ft,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:et.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&rn.getTransfer(_.map.colorSpace)===gn,decodeVideoTextureEmissive:ee&&_.emissiveMap.isVideoTexture===!0&&rn.getTransfer(_.emissiveMap.colorSpace)===gn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ps,flipSided:_.side===Hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:gt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&_.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function M(_){let R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(let V in _.defines)R.push(V),R.push(_.defines[V]);return _.isRawShaderMaterial===!1&&(g(R,_),p(R,_)),R.push(_.customProgramCacheKey),R.join()}function g(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapPMREM),_.push(R.envMapMaxLod),_.push(R.envMapSize),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.diffuseRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbeGrids),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function p(_,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function A(_){let R=f[_.type],V;if(R){let L=xs[R];V=_p.clone(L.uniforms)}else V=_.uniforms;return V}function B(_,R){let V=u.get(R);return V!==void 0?++V.usedTimes:(V=new l_(n,R,_,s),l.push(V),u.set(R,V)),V}function C(_){if(--_.usedTimes===0){let R=l.indexOf(_);l[R]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function D(_){a.remove(_)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:A,acquireProgram:B,releaseProgram:C,releaseShaderCache:D,programs:l,dispose:T}}function d_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function p_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function zp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,M,g,p){let A=n[t];return A===void 0?(A={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:p},n[t]=A):(A.id=f.id,A.object=f,A.geometry=d,A.material=m,A.materialVariant=o(f),A.groupOrder=M,A.renderOrder=f.renderOrder,A.z=g,A.group=p),t++,A}function c(f,d,m,M,g,p,A){A.reversedDepth===!0&&(g=-g);let B=a(f,d,m,M,g,p);m.transmission>0?i.push(B):m.transparent===!0?s.push(B):e.push(B)}function l(f,d,m,M,g,p){let A=a(f,d,m,M,g,p);m.transmission>0?i.unshift(A):m.transparent===!0?s.unshift(A):e.unshift(A)}function u(f,d){e.length>1&&e.sort(f||p_),i.length>1&&i.sort(d||zp),s.length>1&&s.sort(d||zp)}function h(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function m_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new kp,n.set(i,[o])):s>=r.length?(o=new kp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function g_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new ke};break;case"SpotLight":e={position:new Q,direction:new Q,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new ke,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":e={color:new ke,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function x_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var v_=0;function __(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function y_(n){let t=new g_,e=x_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Q,r=new Fe,o=new Fe;function a(l){let u=0,h=0,f=0,d=0,m=0,M=0,g=0,p=0,A=0,B=0,C=0,D=0,T=0,_=0,R=0,V=0;l.sort(__);for(let Z=0,et=l.length;Z<et;Z++){let J=l[Z],ht=J.color,W=J.intensity,nt=J.distance,ot=null;if(J.shadow&&J.shadow.map&&(J.shadow.map.texture.format===Js?ot=J.shadow.map.texture:ot=J.shadow.map.depthTexture||J.shadow.map.texture),J.isAmbientLight)u+=ht.r*W,h+=ht.g*W,f+=ht.b*W;else if(J.isSunLight){let Mt=t.get(J);if(Mt.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let dt=J.shadow,At=e.get(J);At.shadowIntensity=dt.intensity,At.shadowBias=dt.bias,At.shadowNormalBias=dt.normalBias,At.shadowRadius=dt.radius,At.shadowMapSize.copy(dt.mapSize).multiply(dt.getFrameExtents()),i.sunShadow[m]=At,i.sunShadowMap[m]=ot;let Nt=dt.getViewportCount();for(let ft=0;ft<Nt;ft++)i.sunShadowMatrix[M+ft]=dt.getMatrix(ft),i.sunShadowCascade[M+ft]=dt._cascadeData[ft];M+=Nt,m++}i.sun[d]=Mt,d++}else if(J.isDirectionalLight){let Mt=t.get(J);if(Mt.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let dt=J.shadow,At=e.get(J);At.shadowIntensity=dt.intensity,At.shadowBias=dt.bias,At.shadowNormalBias=dt.normalBias,At.shadowRadius=dt.radius,At.shadowMapSize=dt.mapSize,i.directionalShadow[g]=At,i.directionalShadowMap[g]=ot,i.directionalShadowMatrix[g]=J.shadow.matrix,D++}i.directional[g]=Mt,g++}else if(J.isSpotLight){let Mt=t.get(J);Mt.position.setFromMatrixPosition(J.matrixWorld),Mt.color.copy(ht).multiplyScalar(W),Mt.distance=nt,Mt.coneCos=Math.cos(J.angle),Mt.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),Mt.decay=J.decay,i.spot[A]=Mt;let dt=J.shadow;if(J.map&&(i.spotLightMap[R]=J.map,R++,dt.updateMatrices(J),J.castShadow&&V++),i.spotLightMatrix[A]=dt.matrix,J.castShadow){let At=e.get(J);At.shadowIntensity=dt.intensity,At.shadowBias=dt.bias,At.shadowNormalBias=dt.normalBias,At.shadowRadius=dt.radius,At.shadowMapSize=dt.mapSize,i.spotShadow[A]=At,i.spotShadowMap[A]=ot,_++}A++}else if(J.isRectAreaLight){let Mt=t.get(J);Mt.color.copy(ht).multiplyScalar(W),Mt.halfWidth.set(J.width*.5,0,0),Mt.halfHeight.set(0,J.height*.5,0),i.rectArea[B]=Mt,B++}else if(J.isPointLight){let Mt=t.get(J);if(Mt.color.copy(J.color).multiplyScalar(J.intensity),Mt.distance=J.distance,Mt.decay=J.decay,J.castShadow){let dt=J.shadow,At=e.get(J);At.shadowIntensity=dt.intensity,At.shadowBias=dt.bias,At.shadowNormalBias=dt.normalBias,At.shadowRadius=dt.radius,At.shadowMapSize=dt.mapSize,At.shadowCameraNear=dt.camera.near,At.shadowCameraFar=dt.camera.far,i.pointShadow[p]=At,i.pointShadowMap[p]=ot,i.pointShadowMatrix[p]=J.shadow.matrix,T++}i.point[p]=Mt,p++}else if(J.isHemisphereLight){let Mt=t.get(J);Mt.skyColor.copy(J.color).multiplyScalar(W),Mt.groundColor.copy(J.groundColor).multiplyScalar(W),i.hemi[C]=Mt,C++}}B>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let L=i.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==A||L.rectAreaLength!==B||L.hemiLength!==C||L.numSunShadows!==m||L.numDirectionalShadows!==D||L.numPointShadows!==T||L.numSpotShadows!==_||L.numSpotMaps!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=A,i.rectArea.length=B,i.point.length=p,i.hemi.length=C,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+R-V,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=V,L.sunLength=d,L.directionalLength=g,L.pointLength=p,L.spotLength=A,L.rectAreaLength=B,L.hemiLength=C,L.numSunShadows=m,L.numDirectionalShadows=D,L.numPointShadows=T,L.numSpotShadows=_,L.numSpotMaps=R,i.version=v_++)}function c(l,u){let h=0,f=0,d=0,m=0,M=0,g=0,p=u.matrixWorldInverse;for(let A=0,B=l.length;A<B;A++){let C=l[A];if(C.isSunLight){let D=i.sun[h];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(p),h++}else if(C.isDirectionalLight){let D=i.directional[f];D.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(p),f++}else if(C.isSpotLight){let D=i.spot[m];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(p),D.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(p),m++}else if(C.isRectAreaLight){let D=i.rectArea[M];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(p),o.identity(),r.copy(C.matrixWorld),r.premultiply(p),o.extractRotation(r),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),M++}else if(C.isPointLight){let D=i.point[d];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(p),d++}else if(C.isHemisphereLight){let D=i.hemi[g];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function Vp(n){let t=new y_(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function c(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function M_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vp(n),t.set(s,[a])):r>=o.length?(a=new Vp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,w_=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],A_=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Gp=new Fe,wa=new Q,jh=new Q;function T_(n,t,e){let i=new Ws,s=new Yt,r=new Yt,o=new Sn,a=new Kc,c=new jc,l={},u=e.maxTextureSize,h={[Zs]:Hn,[Hn]:Zs,[ps]:ps},f=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:b_,fragmentShader:S_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new wn;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Se(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let p=this.type;this.render=function(T,_,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Ld&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let V=n.getRenderTarget(),L=n.getActiveCubeFace(),Z=n.getActiveMipmapLevel(),et=n.state;et.setBlending(vr),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let J=p!==this.type;J&&_.traverse(function(ht){ht.material&&(Array.isArray(ht.material)?ht.material.forEach(W=>W.needsUpdate=!0):ht.material.needsUpdate=!0)});for(let ht=0,W=T.length;ht<W;ht++){let nt=T[ht],ot=nt.shadow;if(ot===void 0){ze("WebGLShadowMap:",nt,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let Mt=ot.getFrameExtents();s.multiply(Mt),r.copy(ot.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Mt.x),s.x=r.x*Mt.x,ot.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Mt.y),s.y=r.y*Mt.y,ot.mapSize.y=r.y));let dt=n.state.buffers.depth.getReversed();if(ot.camera._reversedDepth=dt,ot.map===null||J===!0){if(ot.map!==null&&(ot.map.depthTexture!==null&&(ot.map.depthTexture.dispose(),ot.map.depthTexture=null),ot.map.dispose()),this.type===lo){if(nt.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ot.map=new ai(s.x,s.y,{format:Js,type:Ci,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),ot.map.texture.name=nt.name+".shadowMap",ot.map.depthTexture=new Rs(s.x,s.y,gi),ot.map.depthTexture.name=nt.name+".shadowMapDepth",ot.map.depthTexture.format=hs,ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=yn,ot.map.depthTexture.magFilter=yn}else nt.isPointLight?(ot.map=new Ta(s.x),ot.map.depthTexture=new qo(s.x,Ji)):(ot.map=new ai(s.x,s.y),ot.map.depthTexture=new Rs(s.x,s.y,Ji)),ot.map.depthTexture.name=nt.name+".shadowMap",ot.map.depthTexture.format=hs,this.type===xr?(ot.map.depthTexture.compareFunction=dt?kh:zh,ot.map.depthTexture.minFilter=Qn,ot.map.depthTexture.magFilter=Qn):(ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=yn,ot.map.depthTexture.magFilter=yn);ot.camera.updateProjectionMatrix()}ot.map.isWebGLCubeRenderTarget!==!0&&(ot.map.width!==s.x||ot.map.height!==s.y)&&ot.map.setSize(s.x,s.y);let At=ot.map.isWebGLCubeRenderTarget?6:ot.getViewportCount();nt.isPointLight!==!0&&ot.updateMatrices(nt,R);let Nt=(ot.camera.layers.mask&4294967294)!==0?ot.camera.layers:R.layers;for(let ft=0;ft<At;ft++){let E=ot.getCamera(ft);if(nt.isPointLight){let G=ot.camera,j=ot.matrix,pt=nt.distance||G.far;pt!==G.far&&(G.far=pt,G.updateProjectionMatrix()),wa.setFromMatrixPosition(nt.matrixWorld),G.position.copy(wa),jh.copy(G.position),jh.add(w_[ft]),G.up.copy(A_[ft]),G.lookAt(jh),G.updateMatrixWorld(),j.makeTranslation(-wa.x,-wa.y,-wa.z),Gp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ot._frustum.setFromProjectionMatrix(Gp,G.coordinateSystem,G.reversedDepth)}if(ot.map.isWebGLCubeRenderTarget)n.setRenderTarget(ot.map,ft),n.clear();else{ft===0&&(n.setRenderTarget(ot.map),n.clear());let G=ot.getViewport(ft);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),et.viewport(o)}i=ot.getFrustum(ft),C(_,R,E,nt,Nt,this.type)}ot.isPointLightShadow!==!0&&this.type===lo&&A(ot,R),ot.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(V,L,Z)};function A(T,_){let R=t.update(M);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new ai(s.x,s.y,{format:Js,type:Ci}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,R,f,M,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,R,d,M,null)}function B(T,_,R,V){let L=null,Z=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(Z!==void 0)L=Z;else if(L=R.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let et=L.uuid,J=_.uuid,ht=l[et];ht===void 0&&(ht={},l[et]=ht);let W=ht[J];W===void 0&&(W=L.clone(),ht[J]=W,_.addEventListener("dispose",D)),L=W}if(L.visible=_.visible,L.wireframe=_.wireframe,V===lo?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:h[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,R.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let et=n.properties.get(L);et.light=R}return L}function C(T,_,R,V,L,Z){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&Z===lo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let ht=t.update(T),W=T.material;if(Array.isArray(W)){let nt=ht.groups;for(let ot=0,Mt=nt.length;ot<Mt;ot++){let dt=nt[ot],At=W[dt.materialIndex];if(At&&At.visible){let Nt=B(T,At,V,Z);T.onBeforeShadow(n,T,_,R,ht,Nt,dt),n.renderBufferDirect(R,null,ht,Nt,T,dt),T.onAfterShadow(n,T,_,R,ht,Nt,dt)}}}else if(W.visible){let nt=B(T,W,V,Z);T.onBeforeShadow(n,T,_,R,ht,nt,null),n.renderBufferDirect(R,null,ht,nt,T,null),T.onAfterShadow(n,T,_,R,ht,nt,null)}}let J=T.children;for(let ht=0,W=J.length;ht<W;ht++)C(J[ht],_,R,V,L,Z)}function D(T){T.target.removeEventListener("dispose",D);for(let R in l){let V=l[R],L=T.target.uuid;L in V&&(V[L].dispose(),delete V[L])}}}function E_(n,t){function e(){let b=!1,U=new Sn,z=null,K=new Sn(0,0,0,0);return{setMask:function(q){z!==q&&!b&&(n.colorMask(q,q,q,q),z=q)},setLocked:function(q){b=q},setClear:function(q,tt,gt,it,It){It===!0&&(q*=it,tt*=it,gt*=it),U.set(q,tt,gt,it),K.equals(U)===!1&&(n.clearColor(q,tt,gt,it),K.copy(U))},reset:function(){b=!1,z=null,K.set(-1,0,0,0)}}}function i(){let b=!1,U=!1,z=null,K=null,q=null;return{setReversed:function(tt){if(U!==tt){let gt=t.get("EXT_clip_control");tt?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),U=tt;let it=q;q=null,this.setClear(it)}},getReversed:function(){return U},setTest:function(tt){tt?Lt(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(tt){z!==tt&&!b&&(n.depthMask(tt),z=tt)},setFunc:function(tt){if(U&&(tt=dp[tt]),K!==tt){switch(tt){case Pc:n.depthFunc(n.NEVER);break;case Dc:n.depthFunc(n.ALWAYS);break;case Lc:n.depthFunc(n.LESS);break;case Zr:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case Uc:n.depthFunc(n.GEQUAL);break;case Fc:n.depthFunc(n.GREATER);break;case Oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=tt}},setLocked:function(tt){b=tt},setClear:function(tt){q!==tt&&(q=tt,U&&(tt=1-tt),n.clearDepth(tt))},reset:function(){b=!1,z=null,K=null,q=null,U=!1}}}function s(){let b=!1,U=null,z=null,K=null,q=null,tt=null,gt=null,it=null,It=null;return{setTest:function(wt){b||(wt?Lt(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(wt){U!==wt&&!b&&(n.stencilMask(wt),U=wt)},setFunc:function(wt,Et,Gt){(z!==wt||K!==Et||q!==Gt)&&(n.stencilFunc(wt,Et,Gt),z=wt,K=Et,q=Gt)},setOp:function(wt,Et,Gt){(tt!==wt||gt!==Et||it!==Gt)&&(n.stencilOp(wt,Et,Gt),tt=wt,gt=Et,it=Gt)},setLocked:function(wt){b=wt},setClear:function(wt){It!==wt&&(n.clearStencil(wt),It=wt)},reset:function(){b=!1,U=null,z=null,K=null,q=null,tt=null,gt=null,it=null,It=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],M=null,g=!1,p=null,A=null,B=null,C=null,D=null,T=null,_=null,R=new ke(0,0,0),V=0,L=!1,Z=null,et=null,J=null,ht=null,W=null,nt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,Mt=0,dt=n.getParameter(n.VERSION);dt.indexOf("WebGL")!==-1?(Mt=parseFloat(/^WebGL (\d)/.exec(dt)[1]),ot=Mt>=1):dt.indexOf("OpenGL ES")!==-1&&(Mt=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),ot=Mt>=2);let At=null,Nt={},ft=n.getParameter(n.SCISSOR_BOX),E=n.getParameter(n.VIEWPORT),G=new Sn().fromArray(ft),j=new Sn().fromArray(E);function pt(b,U,z,K){let q=new Uint8Array(4),tt=n.createTexture();n.bindTexture(b,tt),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<z;gt++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D(U,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,q):n.texImage2D(U+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,q);return tt}let Ct={};Ct[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Lt(n.DEPTH_TEST),o.setFunc(Zr),Bt(!1),ae(vh),Lt(n.CULL_FACE),Ut(vr);function Lt(b){u[b]!==!0&&(n.enable(b),u[b]=!0)}function Wt(b){u[b]!==!1&&(n.disable(b),u[b]=!1)}function we(b,U){return b===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===U&&f[n.READ_FRAMEBUFFER]===U?!1:(n.bindFramebuffer(n.FRAMEBUFFER,U),f[n.DRAW_FRAMEBUFFER]=U,f[n.READ_FRAMEBUFFER]=U,!0):f[b]===U?!1:(n.bindFramebuffer(b,U),f[b]=U,!0)}function te(b){return b===n.FRAMEBUFFER&&(b=n.DRAW_FRAMEBUFFER),f[b]||null}function Zt(b,U){let z=m,K=!1;if(b){z=d.get(U),z===void 0&&(z=[],d.set(U,z));let q=b.textures;if(z.length!==q.length||z[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,gt=q.length;tt<gt;tt++)z[tt]=n.COLOR_ATTACHMENT0+tt;z.length=q.length,K=!0}}else z[0]!==n.BACK&&(z[0]=n.BACK,K=!0);K&&n.drawBuffers(z)}function ye(b){return M!==b?(n.useProgram(b),M=b,!0):!1}let Pt={[_r]:n.FUNC_ADD,[Ud]:n.FUNC_SUBTRACT,[Fd]:n.FUNC_REVERSE_SUBTRACT};Pt[Od]=n.MIN,Pt[Bd]=n.MAX;let Ht={[zd]:n.ZERO,[kd]:n.ONE,[Vd]:n.SRC_COLOR,[bh]:n.SRC_ALPHA,[Yd]:n.SRC_ALPHA_SATURATE,[Xd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[Gd]:n.ONE_MINUS_SRC_COLOR,[Sh]:n.ONE_MINUS_SRC_ALPHA,[$d]:n.ONE_MINUS_DST_COLOR,[Wd]:n.ONE_MINUS_DST_ALPHA,[Zd]:n.CONSTANT_COLOR,[qd]:n.ONE_MINUS_CONSTANT_COLOR,[Jd]:n.CONSTANT_ALPHA,[Kd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ut(b,U,z,K,q,tt,gt,it,It,wt){if(b===vr){g===!0&&(Wt(n.BLEND),g=!1);return}if(g===!1&&(Lt(n.BLEND),g=!0),b!==Nd){if(b!==p||wt!==L){if((A!==_r||D!==_r)&&(n.blendEquation(n.FUNC_ADD),A=_r,D=_r),wt)switch(b){case uo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _h:n.blendFunc(n.ONE,n.ONE);break;case yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",b);break}else switch(b){case uo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _h:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yh:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",b);break}B=null,C=null,T=null,_=null,R.set(0,0,0),V=0,p=b,L=wt}return}q=q||U,tt=tt||z,gt=gt||K,(U!==A||q!==D)&&(n.blendEquationSeparate(Pt[U],Pt[q]),A=U,D=q),(z!==B||K!==C||tt!==T||gt!==_)&&(n.blendFuncSeparate(Ht[z],Ht[K],Ht[tt],Ht[gt]),B=z,C=K,T=tt,_=gt),(it.equals(R)===!1||It!==V)&&(n.blendColor(it.r,it.g,it.b,It),R.copy(it),V=It),p=b,L=!1}function zt(b,U){b.side===ps?Wt(n.CULL_FACE):Lt(n.CULL_FACE);let z=b.side===Hn;U&&(z=!z),Bt(z),b.blending===uo&&b.transparent===!1?Ut(vr):Ut(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),r.setMask(b.colorWrite);let K=b.stencilWrite;a.setTest(K),K&&(a.setMask(b.stencilWriteMask),a.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),a.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),le(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?Lt(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(b){Z!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),Z=b)}function ae(b){b!==Pd?(Lt(n.CULL_FACE),b!==et&&(b===vh?n.cullFace(n.BACK):b===Dd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),et=b}function ee(b){b!==J&&(ot&&n.lineWidth(b),J=b)}function le(b,U,z){b?(Lt(n.POLYGON_OFFSET_FILL),(ht!==U||W!==z)&&(ht=U,W=z,o.getReversed()&&(U=-U,z=-z),n.polygonOffset(U,z))):Wt(n.POLYGON_OFFSET_FILL)}function de(b){b?Lt(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function Le(b){b===void 0&&(b=n.TEXTURE0+nt-1),At!==b&&(n.activeTexture(b),At=b)}function rt(b,U,z){z===void 0&&(At===null?z=n.TEXTURE0+nt-1:z=At);let K=Nt[z];K===void 0&&(K={type:void 0,texture:void 0},Nt[z]=K),(K.type!==b||K.texture!==U)&&(At!==z&&(n.activeTexture(z),At=z),n.bindTexture(b,U||Ct[b]),K.type=b,K.texture=U)}function We(){let b=Nt[At];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function Ge(){try{n.compressedTexImage2D(...arguments)}catch(b){Ue("WebGLState:",b)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(b){Ue("WebGLState:",b)}}function $t(){try{n.texSubImage2D(...arguments)}catch(b){Ue("WebGLState:",b)}}function nn(){try{n.texSubImage3D(...arguments)}catch(b){Ue("WebGLState:",b)}}function pe(){try{n.compressedTexSubImage2D(...arguments)}catch(b){Ue("WebGLState:",b)}}function xe(){try{n.compressedTexSubImage3D(...arguments)}catch(b){Ue("WebGLState:",b)}}function H(){try{n.texStorage2D(...arguments)}catch(b){Ue("WebGLState:",b)}}function P(){try{n.texStorage3D(...arguments)}catch(b){Ue("WebGLState:",b)}}function xt(){try{n.texImage2D(...arguments)}catch(b){Ue("WebGLState:",b)}}function Ot(){try{n.texImage3D(...arguments)}catch(b){Ue("WebGLState:",b)}}function Tt(b){return h[b]!==void 0?h[b]:n.getParameter(b)}function x(b,U){h[b]!==U&&(n.pixelStorei(b,U),h[b]=U)}function y(b){G.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),G.copy(b))}function v(b){j.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),j.copy(b))}function w(b,U){let z=l.get(U);z===void 0&&(z=new WeakMap,l.set(U,z));let K=z.get(b);K===void 0&&(K=n.getUniformBlockIndex(U,b.name),n.uniformBlockBinding(U,K,K),z.set(b,K))}function I(b,U,z){let q=l.get(U).get(b);c[q]!==z&&(n.bindBufferBase(n.UNIFORM_BUFFER,q,z),c[q]=z)}function $(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},At=null,Nt={},f={},c={},d=new WeakMap,m=[],M=null,g=!1,p=null,A=null,B=null,C=null,D=null,T=null,_=null,R=new ke(0,0,0),V=0,L=!1,Z=null,et=null,J=null,ht=null,W=null,G.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Lt,disable:Wt,bindFramebuffer:we,getBoundFramebuffer:te,drawBuffers:Zt,useProgram:ye,setBlending:Ut,setMaterial:zt,setFlipSided:Bt,setCullFace:ae,setLineWidth:ee,setPolygonOffset:le,setScissorTest:de,activeTexture:Le,bindTexture:rt,unbindTexture:We,compressedTexImage2D:Ge,compressedTexImage3D:ge,texImage2D:xt,texImage3D:Ot,pixelStorei:x,getParameter:Tt,updateUBOMapping:w,uniformBlockBinding:I,texStorage2D:H,texStorage3D:P,texSubImage2D:$t,texSubImage3D:nn,compressedTexSubImage2D:pe,compressedTexSubImage3D:xe,scissor:y,viewport:v,reset:$}}function C_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,M=new FinalizationRegistry(H=>m.delete(H)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(H,P){return g?new OffscreenCanvas(H,P):Ho("canvas")}function A(H,P,xt){let Ot=1,Tt=xe(H);if((Tt.width>xt||Tt.height>xt)&&(Ot=xt/Math.max(Tt.width,Tt.height)),Ot<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let x=Math.floor(Ot*Tt.width),y=Math.floor(Ot*Tt.height);f===void 0&&(f=p(x,y));let v=P?p(x,y):f;return v.width=x,v.height=y,v.getContext("2d").drawImage(H,0,0,x,y),ze("WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+x+"x"+y+")."),v}else return"data"in H&&ze("WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),H;return H}function B(H){return H.type===gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function C(H){n.generateMipmap(H)}function D(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(H,P,xt,Ot,Tt,x=!1){if(H!==null){if(n[H]!==void 0)return n[H];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let y;Ot&&(y=t.get("EXT_texture_norm16"),y||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let v=P;if(P===n.RED&&(xt===n.FLOAT&&(v=n.R32F),xt===n.HALF_FLOAT&&(v=n.R16F),xt===n.UNSIGNED_BYTE&&(v=n.R8),xt===n.UNSIGNED_SHORT&&y&&(v=y.R16_EXT),xt===n.SHORT&&y&&(v=y.R16_SNORM_EXT)),P===n.RED_INTEGER&&(xt===n.UNSIGNED_BYTE&&(v=n.R8UI),xt===n.UNSIGNED_SHORT&&(v=n.R16UI),xt===n.UNSIGNED_INT&&(v=n.R32UI),xt===n.BYTE&&(v=n.R8I),xt===n.SHORT&&(v=n.R16I),xt===n.INT&&(v=n.R32I)),P===n.RG&&(xt===n.FLOAT&&(v=n.RG32F),xt===n.HALF_FLOAT&&(v=n.RG16F),xt===n.UNSIGNED_BYTE&&(v=n.RG8),xt===n.UNSIGNED_SHORT&&y&&(v=y.RG16_EXT),xt===n.SHORT&&y&&(v=y.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(xt===n.UNSIGNED_BYTE&&(v=n.RG8UI),xt===n.UNSIGNED_SHORT&&(v=n.RG16UI),xt===n.UNSIGNED_INT&&(v=n.RG32UI),xt===n.BYTE&&(v=n.RG8I),xt===n.SHORT&&(v=n.RG16I),xt===n.INT&&(v=n.RG32I)),P===n.RGB_INTEGER&&(xt===n.UNSIGNED_BYTE&&(v=n.RGB8UI),xt===n.UNSIGNED_SHORT&&(v=n.RGB16UI),xt===n.UNSIGNED_INT&&(v=n.RGB32UI),xt===n.BYTE&&(v=n.RGB8I),xt===n.SHORT&&(v=n.RGB16I),xt===n.INT&&(v=n.RGB32I)),P===n.RGBA_INTEGER&&(xt===n.UNSIGNED_BYTE&&(v=n.RGBA8UI),xt===n.UNSIGNED_SHORT&&(v=n.RGBA16UI),xt===n.UNSIGNED_INT&&(v=n.RGBA32UI),xt===n.BYTE&&(v=n.RGBA8I),xt===n.SHORT&&(v=n.RGBA16I),xt===n.INT&&(v=n.RGBA32I)),P===n.RGB&&(xt===n.UNSIGNED_SHORT&&y&&(v=y.RGB16_EXT),xt===n.SHORT&&y&&(v=y.RGB16_SNORM_EXT),xt===n.UNSIGNED_INT_5_9_9_9_REV&&(v=n.RGB9_E5),xt===n.UNSIGNED_INT_10F_11F_11F_REV&&(v=n.R11F_G11F_B10F)),P===n.RGBA){let w=x?Go:rn.getTransfer(Tt);xt===n.FLOAT&&(v=n.RGBA32F),xt===n.HALF_FLOAT&&(v=n.RGBA16F),xt===n.UNSIGNED_BYTE&&(v=w===gn?n.SRGB8_ALPHA8:n.RGBA8),xt===n.UNSIGNED_SHORT&&y&&(v=y.RGBA16_EXT),xt===n.SHORT&&y&&(v=y.RGBA16_SNORM_EXT),xt===n.UNSIGNED_SHORT_4_4_4_4&&(v=n.RGBA4),xt===n.UNSIGNED_SHORT_5_5_5_1&&(v=n.RGB5_A1)}return(v===n.R16F||v===n.R32F||v===n.RG16F||v===n.RG32F||v===n.RGBA16F||v===n.RGBA32F)&&t.get("EXT_color_buffer_float"),v}function _(H,P){let xt;return H?P===null||P===Ji||P===Mr?xt=n.DEPTH24_STENCIL8:P===gi?xt=n.DEPTH32F_STENCIL8:P===ho&&(xt=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ji||P===Mr?xt=n.DEPTH_COMPONENT24:P===gi?xt=n.DEPTH_COMPONENT32F:P===ho&&(xt=n.DEPTH_COMPONENT16),xt}function R(H,P){return B(H)===!0||H.isFramebufferTexture&&H.minFilter!==yn&&H.minFilter!==Qn?Math.log2(Math.max(P.width,P.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?P.mipmaps.length:1}function V(H){let P=new WeakRef(H);i.get(H).__ref=P,m.add(P),M.register(H,P,P)}function L(H){let P=i.get(H).__ref;P!==void 0&&(m.delete(P),M.unregister(P))}function Z(H){J(H.target)}function et(H){ht(H.target)}function J(H){H.removeEventListener("dispose",Z),L(H),nt(H),H.isVideoTexture&&u.delete(H),H.isHTMLTexture&&h.delete(H)}function ht(H){H.removeEventListener("dispose",et),L(H),Mt(H)}function W(){for(let H of m){let P=H.deref();P!==void 0&&(P.isRenderTarget===!0?ht(P):J(P))}m.clear(),h.clear()}function nt(H){let P=i.get(H);if(P.__webglInit===void 0)return;let xt=H.source,Ot=d.get(xt);if(Ot){let Tt=Ot[P.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&ot(H),Object.keys(Ot).length===0&&d.delete(xt)}i.remove(H)}function ot(H){let P=i.get(H);n.deleteTexture(P.__webglTexture);let xt=H.source,Ot=d.get(xt);delete Ot[P.__cacheKey],o.memory.textures--}function Mt(H){let P=i.get(H);P.__depthDisposeCallback&&P.__depthDisposeCallback();let xt=H.depthTexture;if(xt&&xt.renderTarget===H&&J(xt),H.isWebGLCubeRenderTarget)for(let Tt=0;Tt<6;Tt++){if(Array.isArray(P.__webglFramebuffer[Tt]))for(let x=0;x<P.__webglFramebuffer[Tt].length;x++)n.deleteFramebuffer(P.__webglFramebuffer[Tt][x]);else n.deleteFramebuffer(P.__webglFramebuffer[Tt]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[Tt])}else{if(Array.isArray(P.__webglFramebuffer))for(let Tt=0;Tt<P.__webglFramebuffer.length;Tt++)n.deleteFramebuffer(P.__webglFramebuffer[Tt]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Tt=0;Tt<P.__webglColorRenderbuffer.length;Tt++)P.__webglColorRenderbuffer[Tt]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[Tt]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Ot=H.textures;for(let Tt=0,x=Ot.length;Tt<x;Tt++){let y=i.get(Ot[Tt]);y.__webglTexture&&(n.deleteTexture(y.__webglTexture),o.memory.textures--),i.remove(Ot[Tt])}i.remove(H)}let dt=0;function At(){dt=0}function Nt(){return dt}function ft(H){dt=H}function E(){let H=dt;return H>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),dt+=1,H}function G(H){let P=[];return P.push(H.wrapS),P.push(H.wrapT),P.push(H.wrapR||0),P.push(H.magFilter),P.push(H.minFilter),P.push(H.anisotropy),P.push(H.internalFormat),P.push(H.format),P.push(H.type),P.push(H.generateMipmaps),P.push(H.mipmapsAutoUpdate),P.push(H.premultiplyAlpha),P.push(H.flipY),P.push(H.unpackAlignment),P.push(H.colorSpace),P.join()}function j(H,P){let xt=i.get(H);if(H.isVideoTexture&&nn(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&xt.__version!==H.version){let Ot=H.image;if(Ot===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Ot.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(xt,H,P);return}}else H.isExternalTexture&&(xt.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,xt.__webglTexture,n.TEXTURE0+P)}function pt(H,P){let xt=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&xt.__version!==H.version){Ut(xt,H,P);return}else H.isExternalTexture&&(xt.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,xt.__webglTexture,n.TEXTURE0+P)}function Ct(H,P){let xt=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&xt.__version!==H.version){Ut(xt,H,P);return}e.bindTexture(n.TEXTURE_3D,xt.__webglTexture,n.TEXTURE0+P)}function Lt(H,P){let xt=i.get(H);if(H.version>0&&xt.__version!==H.version){zt(xt,H,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,xt.__webglTexture,n.TEXTURE0+P)}let Wt={[qr]:n.REPEAT,[ls]:n.CLAMP_TO_EDGE,[Bc]:n.MIRRORED_REPEAT},we={[yn]:n.NEAREST,[hl]:n.NEAREST_MIPMAP_NEAREST,[Dh]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[tp]:n.LINEAR_MIPMAP_NEAREST,[yr]:n.LINEAR_MIPMAP_LINEAR},te={[sp]:n.NEVER,[Vh]:n.ALWAYS,[rp]:n.LESS,[zh]:n.LEQUAL,[op]:n.EQUAL,[kh]:n.GEQUAL,[ap]:n.GREATER,[cp]:n.NOTEQUAL};function Zt(H,P){let xt=P.magFilter,Ot=P.minFilter;if(P.type===gi&&P.format!==hs&&P.format!==ms&&t.has("OES_texture_float_linear")===!1&&((xt!==yn||Ot!==yn&&Ot!==hl)&&us("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),xt=yn,Ot=Ot!==yn&&Ot!==Qn&&P.mipmaps.length>0?hl:yn),n.texParameteri(H,n.TEXTURE_WRAP_S,Wt[P.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,Wt[P.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,Wt[P.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,we[xt]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,we[Ot]),P.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,te[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===yn||P.minFilter!==Dh&&P.minFilter!==yr||P.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let Tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,Tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function ye(H,P){let xt=!1;H.__webglInit===void 0&&(H.__webglInit=!0,P.addEventListener("dispose",Z),V(P));let Ot=P.source,Tt=d.get(Ot);Tt===void 0&&(Tt={},d.set(Ot,Tt));let x=G(P);if(x!==H.__cacheKey){Tt[x]===void 0&&(Tt[x]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,xt=!0),Tt[x].usedTimes++;let y=Tt[H.__cacheKey];y!==void 0&&(Tt[H.__cacheKey].usedTimes--,y.usedTimes===0&&ot(P)),H.__cacheKey=x,H.__webglTexture=Tt[x].texture}return xt}function Pt(H,P,xt){return Math.floor(Math.floor(H/xt)/P)}function Ht(H,P,xt,Ot){let x=H.updateRanges;if(x.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,xt,Ot,P.data);else{x.sort(($,b)=>$.start-b.start);let y=0;for(let $=1;$<x.length;$++){let b=x[y],U=x[$],z=b.start+b.count,K=Pt(U.start,P.width,4),q=Pt(b.start,P.width,4);U.start<=z+1&&K===q&&Pt(U.start+U.count-1,P.width,4)===K?b.count=Math.max(b.count,U.start+U.count-b.start):(++y,x[y]=U)}x.length=y+1;let v=e.getParameter(n.UNPACK_ROW_LENGTH),w=e.getParameter(n.UNPACK_SKIP_PIXELS),I=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let $=0,b=x.length;$<b;$++){let U=x[$],z=Math.floor(U.start/4),K=Math.ceil(U.count/4),q=z%P.width,tt=Math.floor(z/P.width),gt=K,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,q),e.pixelStorei(n.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(n.TEXTURE_2D,0,q,tt,gt,it,xt,Ot,P.data)}H.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,v),e.pixelStorei(n.UNPACK_SKIP_PIXELS,w),e.pixelStorei(n.UNPACK_SKIP_ROWS,I)}}function Ut(H,P,xt){let Ot=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Ot=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Ot=n.TEXTURE_3D);let Tt=ye(H,P),x=P.source;e.bindTexture(Ot,H.__webglTexture,n.TEXTURE0+xt);let y=i.get(x);if(x.version!==y.__version||Tt===!0){if(e.activeTexture(n.TEXTURE0+xt),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let it=rn.getPrimaries(rn.workingColorSpace),It=P.colorSpace===Ds?null:rn.getPrimaries(P.colorSpace),wt=P.colorSpace===Ds||it===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let w=A(P.image,!1,s.maxTextureSize);w=pe(P,w);let I=r.convert(P.format,P.colorSpace),$=r.convert(P.type),b=T(P.internalFormat,I,$,P.normalized,P.colorSpace,P.isVideoTexture);Zt(Ot,P);let U,z=P.mipmaps,K=P.isVideoTexture!==!0,q=y.__version===void 0||Tt===!0,tt=x.dataReady,gt=R(P,w);if(P.isDepthTexture)b=_(P.format===ms,P.type),q&&(K?e.texStorage2D(n.TEXTURE_2D,1,b,w.width,w.height):e.texImage2D(n.TEXTURE_2D,0,b,w.width,w.height,0,I,$,null));else if(P.isDataTexture)if(z.length>0){K&&q&&e.texStorage2D(n.TEXTURE_2D,gt,b,z[0].width,z[0].height);for(let it=0,It=z.length;it<It;it++)U=z[it],K?tt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,U.width,U.height,I,$,U.data):e.texImage2D(n.TEXTURE_2D,it,b,U.width,U.height,0,I,$,U.data);P.generateMipmaps=!1}else K?(q&&e.texStorage2D(n.TEXTURE_2D,gt,b,w.width,w.height),tt&&Ht(P,w,I,$)):e.texImage2D(n.TEXTURE_2D,0,b,w.width,w.height,0,I,$,w.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){K&&q&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,b,z[0].width,z[0].height,w.depth);for(let it=0,It=z.length;it<It;it++)if(U=z[it],P.format!==Ki)if(I!==null)if(K){if(tt)if(P.layerUpdates.size>0){let wt=Jh(U.width,U.height,P.format,P.type);for(let Et of P.layerUpdates){let Gt=U.data.subarray(Et*wt/U.data.BYTES_PER_ELEMENT,(Et+1)*wt/U.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,Et,U.width,U.height,1,I,Gt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,U.width,U.height,w.depth,I,U.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,b,U.width,U.height,w.depth,0,U.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,U.width,U.height,w.depth,I,$,U.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,b,U.width,U.height,w.depth,0,I,$,U.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{K&&q&&e.texStorage2D(n.TEXTURE_2D,gt,b,z[0].width,z[0].height);for(let it=0,It=z.length;it<It;it++)U=z[it],P.format!==Ki?I!==null?K?tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,U.width,U.height,I,U.data):e.compressedTexImage2D(n.TEXTURE_2D,it,b,U.width,U.height,0,U.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?tt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,U.width,U.height,I,$,U.data):e.texImage2D(n.TEXTURE_2D,it,b,U.width,U.height,0,I,$,U.data)}else if(P.isDataArrayTexture)if(K){if(q&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,b,w.width,w.height,w.depth),tt)if(P.layerUpdates.size>0){let it=Jh(w.width,w.height,P.format,P.type);for(let It of P.layerUpdates){let wt=w.data.subarray(It*it/w.data.BYTES_PER_ELEMENT,(It+1)*it/w.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,It,w.width,w.height,1,I,$,wt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,I,$,w.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,b,w.width,w.height,w.depth,0,I,$,w.data);else if(P.isData3DTexture)K?(q&&e.texStorage3D(n.TEXTURE_3D,gt,b,w.width,w.height,w.depth),tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,I,$,w.data)):e.texImage3D(n.TEXTURE_3D,0,b,w.width,w.height,w.depth,0,I,$,w.data);else if(P.isFramebufferTexture){if(q)if(K)e.texStorage2D(n.TEXTURE_2D,gt,b,w.width,w.height);else{let it=w.width,It=w.height;for(let wt=0;wt<gt;wt++)e.texImage2D(n.TEXTURE_2D,wt,b,it,It,0,I,$,null),it>>=1,It>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let it=n.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),w.hasAttribute("drawable")||w.setAttribute("drawable",""),w.parentNode!==it){it.appendChild(w),h.add(P),it.onpaint=Gt=>{let ue=Gt.changedElements;for(let Xe of h)ue.includes(Xe.image)&&(Xe.needsUpdate=!0)},it.requestPaint();return}let It;try{It=it.getElementImageDefaultSize(w)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;it.requestPaint();return}let wt=Math.ceil(It.width),Et=Math.ceil(It.height);if(wt===0||Et===0)return;(q||H.__width!==wt||H.__height!==Et)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,wt,Et,0,n.RGBA,n.UNSIGNED_BYTE,null),H.__width=wt,H.__height=Et),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,w,{width:wt,height:Et}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(z.length>0){if(K&&q){let it=xe(z[0]);e.texStorage2D(n.TEXTURE_2D,gt,b,it.width,it.height)}for(let it=0,It=z.length;it<It;it++)U=z[it],K?tt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,I,$,U):e.texImage2D(n.TEXTURE_2D,it,b,I,$,U);P.generateMipmaps=!1}else if(K){if(q){let it=xe(w);e.texStorage2D(n.TEXTURE_2D,gt,b,it.width,it.height)}tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,I,$,w)}else e.texImage2D(n.TEXTURE_2D,0,b,I,$,w);B(P)&&P.mipmapsAutoUpdate===!0&&C(Ot),y.__version=x.version,P.onUpdate&&P.onUpdate(P)}H.__version=P.version}function zt(H,P,xt){if(P.image.length!==6)return;let Ot=ye(H,P),Tt=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+xt);let x=i.get(Tt);if(Tt.version!==x.__version||Ot===!0){e.activeTexture(n.TEXTURE0+xt);let y=rn.getPrimaries(rn.workingColorSpace),v=P.colorSpace===Ds?null:rn.getPrimaries(P.colorSpace),w=P.colorSpace===Ds||y===v?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let I=P.isCompressedTexture||P.image[0].isCompressedTexture,$=P.image[0]&&P.image[0].isDataTexture,b=[];for(let Et=0;Et<6;Et++)!I&&!$?b[Et]=A(P.image[Et],!0,s.maxCubemapSize):b[Et]=$?P.image[Et].image:P.image[Et],b[Et]=pe(P,b[Et]);let U=b[0],z=r.convert(P.format,P.colorSpace),K=r.convert(P.type),q=T(P.internalFormat,z,K,P.normalized,P.colorSpace),tt=P.isVideoTexture!==!0,gt=x.__version===void 0||Ot===!0,it=Tt.dataReady,It=R(P,U);Zt(n.TEXTURE_CUBE_MAP,P);let wt;if(P.isDepthTexture){if(q=_(P.format===ms,P.type),gt)if(tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,q,U.width,U.height);else for(let Et=0;Et<6;Et++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,q,U.width,U.height,0,z,K,null)}else if(I){tt&&gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,q,U.width,U.height);for(let Et=0;Et<6;Et++){wt=b[Et].mipmaps;for(let Gt=0;Gt<wt.length;Gt++){let ue=wt[Gt];P.format!==Ki?z!==null?tt?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Gt,0,0,ue.width,ue.height,z,ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Gt,q,ue.width,ue.height,0,ue.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Gt,0,0,ue.width,ue.height,z,K,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Gt,q,ue.width,ue.height,0,z,K,ue.data)}}}else{if(wt=P.mipmaps,tt&&gt){wt.length>0&&It++;let Et=xe(b[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,q,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if($){tt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,b[Et].width,b[Et].height,z,K,b[Et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,q,b[Et].width,b[Et].height,0,z,K,b[Et].data);for(let Gt=0;Gt<wt.length;Gt++){let Xe=wt[Gt].image[Et].image;tt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Gt+1,0,0,Xe.width,Xe.height,z,K,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Gt+1,q,Xe.width,Xe.height,0,z,K,Xe.data)}}else{tt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,z,K,b[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,q,z,K,b[Et]);for(let Gt=0;Gt<wt.length;Gt++){let ue=wt[Gt];tt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Gt+1,0,0,z,K,ue.image[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Gt+1,q,z,K,ue.image[Et])}}}B(P)&&P.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),x.__version=Tt.version,P.onUpdate&&P.onUpdate(P)}H.__version=P.version}function Bt(H,P,xt,Ot,Tt,x){let y=r.convert(xt.format,xt.colorSpace),v=r.convert(xt.type),w=T(xt.internalFormat,y,v,xt.normalized,xt.colorSpace),I=i.get(P),$=i.get(xt);if($.__renderTarget=P,!I.__hasExternalTextures){let b=Math.max(1,P.width>>x),U=Math.max(1,P.height>>x);Tt===n.TEXTURE_3D||Tt===n.TEXTURE_2D_ARRAY?e.texImage3D(Tt,x,w,b,U,P.depth,0,y,v,null):e.texImage2D(Tt,x,w,b,U,0,y,v,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),$t(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ot,Tt,$.__webglTexture,0,ge(P)):(Tt===n.TEXTURE_2D||Tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ot,Tt,$.__webglTexture,x),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(H,P,xt){if(n.bindRenderbuffer(n.RENDERBUFFER,H),P.depthBuffer){let Ot=P.depthTexture,Tt=Ot&&Ot.isDepthTexture?Ot.type:null,x=_(P.stencilBuffer,Tt),y=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$t(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(P),x,P.width,P.height):xt?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(P),x,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,x,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,y,n.RENDERBUFFER,H)}else{let Ot=P.textures;for(let Tt=0;Tt<Ot.length;Tt++){let x=Ot[Tt],y=r.convert(x.format,x.colorSpace),v=r.convert(x.type),w=T(x.internalFormat,y,v,x.normalized,x.colorSpace);$t(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(P),w,P.width,P.height):xt?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(P),w,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,w,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ee(H,P,xt){let Ot=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Tt=i.get(P.depthTexture);Tt.__renderTarget=P;let x=Ot?P.depthTexture.image[0]:P.depthTexture.image;(!Tt.__webglTexture||x.width!==P.width||x.height!==P.height)&&(x.width=P.width,x.height=P.height,P.depthTexture.needsUpdate=!0),Ot?Lt(P.depthTexture,0):j(P.depthTexture,0);let y=Tt.__webglTexture,v=ge(P),w=Ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+xt:n.TEXTURE_2D,I=P.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===hs)$t(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,I,w,y,0,v):n.framebufferTexture2D(n.FRAMEBUFFER,I,w,y,0);else if(P.depthTexture.format===ms)$t(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,I,w,y,0,v):n.framebufferTexture2D(n.FRAMEBUFFER,I,w,y,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(H){let P=i.get(H),xt=H.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==H.depthTexture){let Ot=H.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Ot){let Tt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Ot.removeEventListener("dispose",Tt)};Ot.addEventListener("dispose",Tt),P.__depthDisposeCallback=Tt}P.__boundDepthTexture=Ot}if(H.depthTexture&&!P.__autoAllocateDepthBuffer)if(xt)for(let Ot=0;Ot<6;Ot++)ee(P.__webglFramebuffer[Ot],H,Ot);else H.texture.mipmaps.length>0?ee(P.__webglFramebuffer[0],H,0):ee(P.__webglFramebuffer,H,0);else if(xt){P.__webglDepthbuffer=[];for(let Ot=0;Ot<6;Ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[Ot]),P.__webglDepthbuffer[Ot]===void 0)P.__webglDepthbuffer[Ot]=n.createRenderbuffer(),ae(P.__webglDepthbuffer[Ot],H,!1);else{let Tt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,x=P.__webglDepthbuffer[Ot];n.bindRenderbuffer(n.RENDERBUFFER,x),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,x)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ae(P.__webglDepthbuffer,H,!1);else{let Tt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,x=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,x),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,x)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(H,P,xt){let Ot=i.get(H);P!==void 0&&Bt(Ot.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),xt!==void 0&&le(H)}function Le(H){let P=H.texture,xt=i.get(H),Ot=i.get(P);H.addEventListener("dispose",et),V(H);let Tt=H.textures,x=H.isWebGLCubeRenderTarget===!0,y=Tt.length>1;if(y||(Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture()),Ot.__version=P.version,o.memory.textures++),x){xt.__webglFramebuffer=[];for(let v=0;v<6;v++)if(P.mipmaps.length>0){xt.__webglFramebuffer[v]=[];for(let w=0;w<P.mipmaps.length;w++)xt.__webglFramebuffer[v][w]=n.createFramebuffer()}else xt.__webglFramebuffer[v]=n.createFramebuffer()}else{if(P.mipmaps.length>0){xt.__webglFramebuffer=[];for(let v=0;v<P.mipmaps.length;v++)xt.__webglFramebuffer[v]=n.createFramebuffer()}else xt.__webglFramebuffer=n.createFramebuffer();if(y)for(let v=0,w=Tt.length;v<w;v++){let I=i.get(Tt[v]);I.__webglTexture===void 0&&(I.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&$t(H)===!1){xt.__webglMultisampledFramebuffer=n.createFramebuffer(),xt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer);for(let v=0;v<Tt.length;v++){let w=Tt[v];xt.__webglColorRenderbuffer[v]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,xt.__webglColorRenderbuffer[v]);let I=r.convert(w.format,w.colorSpace),$=r.convert(w.type),b=T(w.internalFormat,I,$,w.normalized,w.colorSpace,H.isXRRenderTarget===!0),U=ge(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,U,b,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+v,n.RENDERBUFFER,xt.__webglColorRenderbuffer[v])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(xt.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(xt.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(x){e.bindTexture(n.TEXTURE_CUBE_MAP,Ot.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,P);for(let v=0;v<6;v++)if(P.mipmaps.length>0)for(let w=0;w<P.mipmaps.length;w++)Bt(xt.__webglFramebuffer[v][w],H,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+v,w);else Bt(xt.__webglFramebuffer[v],H,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0);B(P)?C(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(y){for(let v=0,w=Tt.length;v<w;v++){let I=Tt[v],$=i.get(I),b=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(b=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(b,$.__webglTexture),Zt(b,I),Bt(xt.__webglFramebuffer,H,I,n.COLOR_ATTACHMENT0+v,b,0),B(I)&&C(b)}e.unbindTexture()}else{let v=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(v=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(v,Ot.__webglTexture),Zt(v,P),P.mipmaps.length>0)for(let w=0;w<P.mipmaps.length;w++)Bt(xt.__webglFramebuffer[w],H,P,n.COLOR_ATTACHMENT0,v,w);else Bt(xt.__webglFramebuffer,H,P,n.COLOR_ATTACHMENT0,v,0);B(P)?C(v):P.mipmaps.length>0&&n.texParameteri(v,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&le(H)}function rt(H){let P=H.textures;for(let xt=0,Ot=P.length;xt<Ot;xt++){let Tt=P[xt];if(B(Tt)&&Tt.mipmapsAutoUpdate===!0){let x=D(H),y=i.get(Tt).__webglTexture;e.bindTexture(x,y),C(x),e.unbindTexture()}}}let We=[];function Ge(H){if(H.samples>0){if($t(H)===!1){let P=H.textures,xt=H.width,Ot=H.height,Tt=n.COLOR_BUFFER_BIT,x=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,y=i.get(H),v=P.length>1;if(v)for(let I=0;I<P.length;I++)e.bindFramebuffer(n.FRAMEBUFFER,y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,y.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,y.__webglFramebuffer);for(let I=0;I<P.length;I++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Tt|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Tt|=n.STENCIL_BUFFER_BIT)),v){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,y.__webglColorRenderbuffer[I]);let $=i.get(P[I]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$,0)}n.blitFramebuffer(0,0,xt,Ot,0,0,xt,Ot,Tt,n.NEAREST),c===!0&&(We.length=0,We.push(n.COLOR_ATTACHMENT0+I),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&We.push(x),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),v)for(let I=0;I<P.length;I++){e.bindFramebuffer(n.FRAMEBUFFER,y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,y.__webglColorRenderbuffer[I]);let $=i.get(P[I]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,$,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,y.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let P=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function ge(H){return Math.min(s.maxSamples,H.samples)}function $t(H){let P=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function nn(H){let P=o.render.frame;u.get(H)!==P&&(u.set(H,P),H.update())}function pe(H,P){let xt=H.colorSpace,Ot=H.format,Tt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||xt!==hr&&xt!==Ds&&(rn.getTransfer(xt)===gn?(Ot!==Ki||Tt!==li)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",xt)),P}function xe(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=At,this.getTextureUnits=Nt,this.setTextureUnits=ft,this.setTexture2D=j,this.setTexture2DArray=pt,this.setTexture3D=Ct,this.setTextureCube=Lt,this.rebindTextures=de,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=$t,this.dispose=W}function R_(n,t){function e(i,s=Ds){let r,o=rn.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return n.BYTE;if(i===Nh)return n.SHORT;if(i===ho)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Ci)return n.HALF_FLOAT;if(i===Oh)return n.ALPHA;if(i===Bh)return n.RGB;if(i===Ki)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===ml)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===Js)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===xa||i===va||i===_a||i===ya)if(o===gn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===yl||i===Ml||i===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sl||i===wl||i===Al||i===Tl||i===El||i===Ma||i===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sl||i===wl)return o===gn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Al)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tl)return r.COMPRESSED_R11_EAC;if(i===El)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return r.COMPRESSED_RG11_EAC;if(i===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rl||i===Il||i===Pl||i===Dl||i===Ll||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Vl||i===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rl)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fl)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kl)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vl)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gl)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===Wl||i===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hl)return o===gn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===Yl||i===ba||i===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ti({vertexShader:I_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cf=class extends fs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,M=typeof XRWebGLBinding<"u",g=new af,p={},A=e.getContextAttributes(),B=null,C=null,D=[],T=[],_=new Yt,R=null,V=null,L=new oi;L.viewport=new Sn;let Z=new oi;Z.viewport=new Sn;let et=[L,Z],J=new ll,ht=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let j=D[G];return j===void 0&&(j=new to,D[G]=j),j.getTargetRaySpace()},this.getControllerGrip=function(G){let j=D[G];return j===void 0&&(j=new to,D[G]=j),j.getGripSpace()},this.getHand=function(G){let j=D[G];return j===void 0&&(j=new to,D[G]=j),j.getHandSpace()};function nt(G){let j=T.indexOf(G.inputSource);if(j===-1)return;let pt=D[j];pt!==void 0&&(pt.update(G.inputSource,G.frame,l||o),pt.dispatchEvent({type:G.type,data:G.inputSource}))}function ot(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",Mt);for(let G=0;G<D.length;G++){let j=T[G];j!==null&&(T[G]=null,D[G].disconnect(j))}ht=null,W=null,g.reset();for(let G in p)delete p[G];if(t.setRenderTarget(B),d=null,f=null,h=null,s=null,C=null,E.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(_.width,_.height,!1),V!==null){let G=V.camera;G.fov=V.fov,G.zoom=V.zoom,G.updateProjectionMatrix(),V=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(B=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",Mt),A.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Ct=null,Lt=null;A.depth&&(Lt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=A.stencil?ms:hs,Ct=A.stencil?Mr:Ji);let Wt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new ai(f.textureWidth,f.textureHeight,{format:Ki,type:li,depthTexture:new Rs(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new ai(d.framebufferWidth,d.framebufferHeight,{format:Ki,type:li,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),E.setContext(s),E.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Mt(G){for(let j=0;j<G.removed.length;j++){let pt=G.removed[j],Ct=T.indexOf(pt);Ct>=0&&(T[Ct]=null,D[Ct].disconnect(pt))}for(let j=0;j<G.added.length;j++){let pt=G.added[j],Ct=T.indexOf(pt);if(Ct===-1){for(let Wt=0;Wt<D.length;Wt++)if(Wt>=T.length){T.push(pt),Ct=Wt;break}else if(T[Wt]===null){T[Wt]=pt,Ct=Wt;break}if(Ct===-1)break}let Lt=D[Ct];Lt&&Lt.connect(pt)}}function dt(G,j){j===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(j.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let j=G.near,pt=G.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),J.near=Z.near=L.near=j,J.far=Z.far=L.far=pt,(ht!==J.near||W!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),ht=J.near,W=J.far),J.layers.mask=G.layers.mask|6,L.layers.mask=J.layers.mask&-5,Z.layers.mask=J.layers.mask&-3;let Ct=G.parent,Lt=J.cameras;dt(J,Ct);for(let Wt=0;Wt<Lt.length;Wt++)dt(Lt[Wt],Ct);J.projectionMatrix.copy(L.projectionMatrix),J.projectionMatrixInverse.copy(L.projectionMatrixInverse),V===null&&G.isPerspectiveCamera&&(V={camera:G,fov:G.fov,zoom:G.zoom}),At(G,J,Ct)};function At(G,j,pt){pt===null?G.matrix.copy(j.matrixWorld):(G.matrix.copy(pt.matrixWorld),G.matrix.invert(),G.matrix.multiply(j.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=kc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(J)},this.getCameraTexture=function(G){return p[G]};let Nt=null;function ft(G,j){if(u=j.getViewerPose(l||o),m=j,u!==null){let pt=u.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let Ct=!1;pt.length!==J.cameras.length&&(J.cameras.length=0,Ct=!0);for(let te=0;te<pt.length;te++){let Zt=pt[te],ye=null;if(d!==null)ye=d.getViewport(Zt);else{let Ht=h.getViewSubImage(f,Zt);ye=Ht.viewport,te===0&&(t.setRenderTargetTextures(C,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(C))}let Pt=et[te];Pt===void 0&&(Pt=new oi,Pt.layers.enable(te),Pt.viewport=new Sn,et[te]=Pt),Pt.matrix.fromArray(Zt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Zt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(ye.x,ye.y,ye.width,ye.height),te===0&&(J.matrix.copy(Pt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ct===!0&&J.cameras.push(Pt)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=i.getBinding();let te=h.getDepthInformation(pt[0]);te&&te.isValid&&te.texture&&g.init(te,s.renderState)}if(Lt&&Lt.includes("camera-access")&&M){t.state.unbindTexture(),h=i.getBinding();for(let te=0;te<pt.length;te++){let Zt=pt[te].camera;if(Zt){let ye=p[Zt];ye||(ye=new Jo,p[Zt]=ye);let Pt=h.getCameraImage(Zt);ye.sourceTexture=Pt}}}}for(let pt=0;pt<D.length;pt++){let Ct=T[pt],Lt=D[pt];Ct!==null&&Lt!==void 0&&Lt.update(Ct,j,l||o)}Nt&&Nt(G,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}let E=new Hp;E.setAnimationLoop(ft),this.setAnimationLoop=function(G){Nt=G},this.dispose=function(){}}},D_=new Fe,Qp=new He;Qp.set(-1,0,0,0,1,0,0,0,1);function L_(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Yh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,B,C){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,C)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,A,B):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=t.get(p),B=A.envMap,C=A.envMapRotation;B&&(g.envMap.value=B,g.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(C)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qp),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,A,B){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=B*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,A){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let A=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N_(n,t,e,i){let s={},r={};function o(A,B){let C=B.program;i.uniformBlockBinding(A,C,s[A.id])}function a(A,B){let C=s[A.id];C===void 0&&(m(A),C=c(A),s[A.id]=C,A.addEventListener("dispose",g));let D=B.program;i.updateUBOMapping(A,D);let T=t.render.frame;r[A.id]!==T&&(l(A),r[A.id]=T)}function c(A){let B=n.createBuffer(),C=A.__size,D=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,B),n.bufferData(n.UNIFORM_BUFFER,C,D),n.bindBuffer(n.UNIFORM_BUFFER,null),B}function l(A){let B=s[A.id],C=A.uniforms,D=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,B);for(let T=0,_=C.length;T<_;T++){let R=C[T];if(Array.isArray(R))for(let V=0,L=R.length;V<L;V++)u(R[V],T,V,D);else u(R,T,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(A,B,C,D){if(f(A,B,C,D)===!0){let T=A.__offset,_=A.value;if(Array.isArray(_)){let R=0;for(let V=0;V<_.length;V++){let L=_[V],Z=M(L,!0);h(L,A.__data,R),R+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,A.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,A.__data)}}function h(A,B,C){typeof A=="number"||typeof A=="boolean"?B[C]=A:A.isMatrix3?(B[C]=A.elements[0],B[C+1]=A.elements[1],B[C+2]=A.elements[2],B[C+3]=0,B[C+4]=A.elements[3],B[C+5]=A.elements[4],B[C+6]=A.elements[5],B[C+7]=0,B[C+8]=A.elements[6],B[C+9]=A.elements[7],B[C+10]=A.elements[8],B[C+11]=0):ArrayBuffer.isView(A)?B.set(A.subarray(0,B.length-C),C):A.toArray(B,C)}function f(A,B,C,D){let T=A.value,_=B+"_"+C;if(Array.isArray(T)){D[_]===void 0&&(D[_]=[]);let R=D[_],V=!1;for(let L=0;L<T.length;L++)d(T[L],R,L)===!0&&(V=!0);return V}return d(T,D,_)}function d(A,B,C){if(B[C]===void 0)return typeof A=="number"||typeof A=="boolean"?B[C]=A:ArrayBuffer.isView(A)?B[C]=A.slice():B[C]=A.clone(),!0;{let D=B[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return B[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(D.equals(A)===!1)return D.copy(A),!0}}return!1}function m(A){let B=A.uniforms,C=0,D=16;for(let _=0,R=B.length;_<R;_++){let V=Array.isArray(B[_])?B[_]:[B[_]];for(let L=0,Z=V.length;L<Z;L++){let et=V[L],J=Array.isArray(et.value)?et.value:[et.value],ht=Array.isArray(B[_])||Array.isArray(et.value),W=C;for(let ot=0,Mt=J.length;ot<Mt;ot++){let dt=J[ot],At=M(dt,ht),Nt=C%D,ft=Nt%At.boundary,E=Nt+ft;C+=ft,E!==0&&D-E<At.storage&&(C+=D-E),ot===0&&(W=C),C+=At.storage}let nt=et.type==="int"?Int32Array:et.type==="uint"?Uint32Array:Float32Array;et.__data=new nt((C-W)/Float32Array.BYTES_PER_ELEMENT),et.__offset=W}}let T=C%D;return T>0&&(C+=D-T),A.__size=C,A.__cache={},this}function M(A,B){let C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=16,C.storage=48):A.isMatrix4?(C.boundary=16,C.storage=64):A.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(C.boundary=16,C.storage=A.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",A),B===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function g(A){let B=A.target;B.removeEventListener("dispose",g),n.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function p(){for(let A in s)n.deleteBuffer(s[A]);s={},r={}}return{bind:o,update:a,dispose:p}}var U_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gs=null;function F_(){return gs===null&&(gs=new Yo(U_,16,16,Js,Ci),gs.name="DFG_LUT",gs.minFilter=Qn,gs.magFilter=Qn,gs.wrapS=ls,gs.wrapT=ls,gs.generateMipmaps=!1,gs.needsUpdate=!0),gs}var tu=class{constructor(t={}){let{canvas:e=up(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=li}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let M=d,g=new Set([vl,xl,gl]),p=new Set([li,Ji,ho,Mr,dl,pl]),A=new Uint32Array(4),B=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,T=null,_=[],R=[],V=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,Z=!1,et=null,J=null,ht=null,W=null;this._outputColorSpace=Fn;let nt=0,ot=0,Mt=null,dt=-1,At=null,Nt=new Sn,ft=new Sn,E=null,G=new ke(0),j=0,pt=e.width,Ct=e.height,Lt=1,Wt=null,we=null,te=new Sn(0,0,pt,Ct),Zt=new Sn(0,0,pt,Ct),ye=!1,Pt=new Ws,Ht=new Wc,Ut=!1,zt=!1,Bt=new Fe,ae=new Q,ee=new Sn,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Le(){return Mt===null?Lt:1}let rt=i;function We(N,lt){return e.getContext(N,lt)}let Ge,ge,$t,nn,pe,xe,H,P,xt,Ot,Tt,x,y,v,w,I,$,b,U,z,K,q,tt;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),rt===null){let lt="webgl2";if(rt=We(lt,N),rt===null)throw We(lt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(N){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Ue("WebGLRenderer: "+N.message),N}function gt(){Ge=new Y2(rt),Ge.init(),K=new R_(rt,Ge),ge=new F2(rt,Ge,t,K),$t=new E_(rt,Ge),ge.reversedDepthBuffer&&f&&$t.buffers.depth.setReversed(!0),J=rt.createFramebuffer(),ht=rt.createFramebuffer(),W=rt.createFramebuffer(),nn=new J2(rt),pe=new d_,xe=new C_(rt,Ge,$t,pe,ge,K,nn),H=new $2(L),P=new q1(rt),q=new N2(rt,P),xt=new Z2(rt,P,nn,q),Ot=new j2(rt,xt,P,q,nn),b=new K2(rt,ge,xe),w=new O2(pe),Tt=new f_(L,H,Ge,ge,q,w),x=new L_(L,pe),y=new m_,v=new M_(Ge),$=new L2(L,H,$t,Ot,m,c),I=new T_(L,Ot,ge),tt=new N_(rt,nn,ge,$t),U=new U2(rt,Ge,nn),z=new q2(rt,Ge,nn),nn.programs=Tt.programs,L.capabilities=ge,L.extensions=Ge,L.properties=pe,L.renderLists=y,L.shadowMap=I,L.state=$t,L.info=nn}M!==li&&(V=new tv(M,e.width,e.height,a,s,r));let it=new cf(L,rt);this.xr=it,this.getContext=function(){return rt},this.getContextAttributes=function(){return rt.getContextAttributes()},this.forceContextLoss=function(){let N=Ge.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Ge.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(N){N===void 0||N===Lt||(Lt=N,this.setSize(pt,Ct,!1))},this.getSize=function(N){return N.set(pt,Ct)},this.setSize=function(N,lt,St=!0){if(it.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=N,Ct=lt,e.width=Math.floor(N*Lt),e.height=Math.floor(lt*Lt),St===!0&&(e.style.width=N+"px",e.style.height=lt+"px"),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,N,lt)},this.getDrawingBufferSize=function(N){return N.set(pt*Lt,Ct*Lt).floor()},this.setDrawingBufferSize=function(N,lt,St){pt=N,Ct=lt,Lt=St,e.width=Math.floor(N*St),e.height=Math.floor(lt*St),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,N,lt)},this.setEffects=function(N){if(M===li){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let lt=0;lt<N.length;lt++)if(N[lt].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(Nt)},this.getViewport=function(N){return N.copy(te)},this.setViewport=function(N,lt,St,_t){N.isVector4?te.set(N.x,N.y,N.z,N.w):te.set(N,lt,St,_t),$t.viewport(Nt.copy(te).multiplyScalar(Le()).round())},this.getScissor=function(N){return N.copy(Zt)},this.setScissor=function(N,lt,St,_t){N.isVector4?Zt.set(N.x,N.y,N.z,N.w):Zt.set(N,lt,St,_t),$t.scissor(ft.copy(Zt).multiplyScalar(Le()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(N){$t.setScissorTest(ye=N)},this.setOpaqueSort=function(N){Wt=N},this.setTransparentSort=function(N){we=N},this.getClearColor=function(N){return N.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(N=!0,lt=!0,St=!0){let _t=0;if(N){let yt=!1;if(Mt!==null){let kt=Mt.texture.format;yt=g.has(kt)}if(yt){let kt=Mt.texture.type,he=p.has(kt),Qt=$.getClearColor(),re=$.getClearAlpha(),Ce=Qt.r,Re=Qt.g,qe=Qt.b;he?(A[0]=Ce,A[1]=Re,A[2]=qe,A[3]=re,rt.clearBufferuiv(rt.COLOR,0,A)):(B[0]=Ce,B[1]=Re,B[2]=qe,B[3]=re,rt.clearBufferiv(rt.COLOR,0,B))}else _t|=rt.COLOR_BUFFER_BIT}lt&&(_t|=rt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),St&&(_t|=rt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_t!==0&&rt.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),et=N},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),V!==null&&V.dispose(),$.dispose(),y.dispose(),v.dispose(),xe.dispose(),pe.dispose(),H.dispose(),Ot.dispose(),xt.dispose(),q.dispose(),tt.dispose(),Tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",vt),it.removeEventListener("sessionend",Xt),ve.stop()};function It(N){N.preventDefault(),Wh("WebGLRenderer: Context Lost."),Z=!0}function wt(){Wh("WebGLRenderer: Context Restored."),Z=!1;let N=nn.autoReset,lt=I.enabled,St=I.autoUpdate,_t=I.needsUpdate,yt=I.type;gt(),nn.autoReset=N,I.enabled=lt,I.autoUpdate=St,I.needsUpdate=_t,I.type=yt}function Et(N){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Gt(N){let lt=N.target;lt.removeEventListener("dispose",Gt),ue(lt)}function ue(N){Xe(N),pe.remove(N)}function Xe(N){let lt=pe.get(N).programs;lt!==void 0&&(lt.forEach(function(St){Tt.releaseProgram(St)}),(N.isShaderMaterial||N.isNodeMaterial)&&Tt.releaseShaderCache(N))}this.renderBufferDirect=function(N,lt,St,_t,yt,kt){lt===null&&(lt=le);let he=yt.isMesh&&yt.matrixWorld.determinantAffine()<0,Qt=ni(N,lt,St,_t,yt);$t.setMaterial(_t,he);let re=St.index,Ce=1;if(_t.wireframe===!0){if(re=xt.getWireframeAttribute(St),re===void 0)return;Ce=2}let Re=St.drawRange,qe=St.attributes.position,_e=Re.start*Ce,Je=(Re.start+Re.count)*Ce;kt!==null&&(_e=Math.max(_e,kt.start*Ce),Je=Math.min(Je,(kt.start+kt.count)*Ce)),re!==null?(_e=Math.max(_e,0),Je=Math.min(Je,re.count)):qe!=null&&(_e=Math.max(_e,0),Je=Math.min(Je,qe.count));let En=Je-_e;if(En<0||En===1/0)return;q.setup(yt,_t,Qt,St,re);let xn,fn=U;if(re!==null&&(xn=P.get(re),fn=z,fn.setIndex(xn)),yt.isMesh)_t.wireframe===!0?($t.setLineWidth(_t.wireframeLinewidth*Le()),fn.setMode(rt.LINES)):fn.setMode(rt.TRIANGLES);else if(yt.isLine){let Dn=_t.linewidth;Dn===void 0&&(Dn=1),$t.setLineWidth(Dn*Le()),yt.isLineSegments?fn.setMode(rt.LINES):yt.isLineLoop?fn.setMode(rt.LINE_LOOP):fn.setMode(rt.LINE_STRIP)}else yt.isPoints?fn.setMode(rt.POINTS):yt.isSprite&&fn.setMode(rt.TRIANGLES);if(yt.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))fn.renderMultiDraw(yt._multiDrawStarts,yt._multiDrawCounts,yt._multiDrawCount);else{let Dn=yt._multiDrawStarts,ne=yt._multiDrawCounts,Cn=yt._multiDrawCount,Qe=re?P.get(re).bytesPerElement:1,Vn=pe.get(_t).currentProgram.getUniforms();for(let Rn=0;Rn<Cn;Rn++)Vn.setValue(rt,"_gl_DrawID",Rn),fn.render(Dn[Rn]/Qe,ne[Rn])}else if(yt.isInstancedMesh)fn.renderInstances(_e,En,yt.count);else if(St.isInstancedBufferGeometry){let Dn=St._maxInstanceCount!==void 0?St._maxInstanceCount:1/0,ne=Math.min(St.instanceCount,Dn);fn.renderInstances(_e,En,ne)}else fn.render(_e,En)};function O(N,lt,St,_t){et!==null&&N.isNodeMaterial&&et.setObject(_t,N),Ut===!0&&w.setState(N,St,!1),N.transparent===!0&&N.side===ps&&N.forceSinglePass===!1?(N.side=Hn,N.needsUpdate=!0,Ee(N,lt,_t),N.side=Zs,N.needsUpdate=!0,Ee(N,lt,_t),N.side=ps):Ee(N,lt,_t)}this.compile=function(N,lt,St=null){St===null&&(St=N),et!==null&&et.renderStart(N,lt,St),T=v.get(St),T.init(lt),R.push(T),St.traverseVisible(function(yt){yt.isLight&&yt.layers.test(lt.layers)&&(T.pushLight(yt),yt.castShadow&&T.pushShadow(yt))}),N!==St&&N.traverseVisible(function(yt){yt.isLight&&yt.layers.test(lt.layers)&&(T.pushLight(yt),yt.castShadow&&T.pushShadow(yt))}),T.setupLights(),et!==null&&et.updateLights(T.state.lightsArray),zt=this.localClippingEnabled,Ut=w.init(this.clippingPlanes,zt),Ut===!0&&w.setGlobalState(this.clippingPlanes,lt),et!==null&&I.render(T.state.shadowsArray,St,lt);let _t=new Set;return N.traverse(function(yt){if(!(yt.isMesh||yt.isPoints||yt.isLine||yt.isSprite))return;let kt=yt.material;if(kt)if(Array.isArray(kt))for(let he=0;he<kt.length;he++){let Qt=kt[he];O(Qt,St,lt,yt),_t.add(Qt)}else O(kt,St,lt,yt),_t.add(kt)}),T=R.pop(),et!==null&&et.renderEnd(),_t},this.compileAsync=function(N,lt,St=null){let _t=this.compile(N,lt,St);return new Promise(yt=>{function kt(){if(_t.forEach(function(he){let re=pe.get(he).currentProgram;(re===void 0||re.isReady())&&_t.delete(he)}),_t.size===0){yt(N);return}setTimeout(kt,10)}Ge.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let ct=null;function bt(N){ct&&ct(N)}function vt(){ve.stop()}function Xt(){ve.start()}let ve=new Hp;ve.setAnimationLoop(bt),typeof self<"u"&&ve.setContext(self),this.setAnimationLoop=function(N){ct=N,it.setAnimationLoop(N),N===null?ve.stop():ve.start()},it.addEventListener("sessionstart",vt),it.addEventListener("sessionend",Xt),this.render=function(N,lt){if(lt!==void 0&&lt.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;et!==null&&et.renderStart(N,lt);let St=it.enabled===!0&&it.isPresenting===!0,_t=V!==null&&(Mt===null||St)&&V.begin(L,Mt);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),lt.parent===null&&lt.matrixWorldAutoUpdate===!0&&lt.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(lt),lt=it.getCamera()),N.isScene===!0&&N.onBeforeRender(L,N,lt,Mt),T=v.get(N,R.length),T.init(lt),T.state.textureUnits=xe.getTextureUnits(),R.push(T),Bt.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),lt.isArrayCamera?Ht.setFromArrayCamera(lt):Pt.setFromProjectionMatrix(Bt,Ni,lt.reversedDepth),zt=this.localClippingEnabled,Ut=w.init(this.clippingPlanes,zt),D=y.get(N,_.length),D.init(),_.push(D),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let he=L.xr.getDepthSensingMesh();he!==null&&Pe(he,lt,-1/0,L.sortObjects)}Pe(N,lt,0,L.sortObjects),D.finish(),et!==null&&et.updateLights(T.state.lightsArray),L.sortObjects===!0&&D.sort(Wt,we),de=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,de&&$.addToRenderList(D,N),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&w.beginShadows();let yt=T.state.shadowsArray;if(I.render(yt,N,lt),Ut===!0&&w.endShadows(),(_t&&V.hasRenderPass())===!1){let he=D.opaque,Qt=D.transmissive;if(T.setupLights(),lt.isArrayCamera){let re=lt.cameras;if(Qt.length>0)for(let Ce=0,Re=re.length;Ce<Re;Ce++){let qe=re[Ce];jt(he,Qt,N,qe)}de&&$.render(N);for(let Ce=0,Re=re.length;Ce<Re;Ce++){let qe=re[Ce];Me(D,N,qe,qe.viewport)}}else Qt.length>0&&jt(he,Qt,N,lt),de&&$.render(N),Me(D,N,lt)}Mt!==null&&ot===0&&(xe.updateMultisampleRenderTarget(Mt),xe.updateRenderTargetMipmap(Mt)),_t&&V.end(L),N.isScene===!0&&N.onAfterRender(L,N,lt),q.resetDefaultState(),dt=-1,At=null,R.pop(),R.length>0?(T=R[R.length-1],xe.setTextureUnits(T.state.textureUnits),Ut===!0&&w.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?D=_[_.length-1]:D=null,et!==null&&et.renderEnd()};function Pe(N,lt,St,_t){if(N.visible===!1)return;if(N.layers.test(lt.layers)){if(N.isGroup)St=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(lt);else if(N.isLight)T.pushLight(N),N.castShadow&&T.pushShadow(N);else if(N.isSprite){let he=lt.isArrayCamera?Ht:Pt;if(!N.frustumCulled||N.intersectsFrustum(he)){_t&&ee.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Bt);let Qt=Ot.update(N),re=N.material;re.visible&&D.push(N,Qt,re,St,ee.z,null,lt)}}else if(N.isMesh||N.isLine||N.isPoints){let he=lt.isArrayCamera?Ht:Pt;if(!N.frustumCulled||N.intersectsFrustum(he)){let Qt=Ot.update(N),re=N.material;if(_t&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ee.copy(N.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),ee.copy(Qt.boundingSphere.center)),ee.applyMatrix4(N.matrixWorld).applyMatrix4(Bt)),Array.isArray(re)){let Ce=Qt.groups;for(let Re=0,qe=Ce.length;Re<qe;Re++){let _e=Ce[Re],Je=re[_e.materialIndex];Je&&Je.visible&&D.push(N,Qt,Je,St,ee.z,_e,lt)}}else re.visible&&D.push(N,Qt,re,St,ee.z,null,lt)}}}let kt=N.children;for(let he=0,Qt=kt.length;he<Qt;he++)Pe(kt[he],lt,St,_t)}function Me(N,lt,St,_t){let{opaque:yt,transmissive:kt,transparent:he}=N;T.setupLightsView(St),Ut===!0&&w.setGlobalState(L.clippingPlanes,St),_t&&$t.viewport(Nt.copy(_t)),yt.length>0&&sn(yt,lt,St),kt.length>0&&sn(kt,lt,St),he.length>0&&sn(he,lt,St),$t.buffers.depth.setTest(!0),$t.buffers.depth.setMask(!0),$t.buffers.color.setMask(!0),$t.setPolygonOffset(!1)}function jt(N,lt,St,_t){if((St.isScene===!0?St.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[_t.id]===void 0){let _e=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[_t.id]=new ai(1,1,{generateMipmaps:!0,type:_e?Ci:li,minFilter:yr,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rn.workingColorSpace})}let kt=T.state.transmissionRenderTarget[_t.id],he=_t.viewport||Nt;kt.setSize(he.z*L.transmissionResolutionScale,he.w*L.transmissionResolutionScale);let Qt=L.getRenderTarget(),re=L.getActiveCubeFace(),Ce=L.getActiveMipmapLevel();L.setRenderTarget(kt),L.getClearColor(G),j=L.getClearAlpha(),j<1&&L.setClearColor(16777215,.5),L.clear(),de&&$.render(St);let Re=L.toneMapping;L.toneMapping=Oi;let qe=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),T.setupLightsView(_t),Ut===!0&&w.setGlobalState(L.clippingPlanes,_t),sn(N,St,_t),xe.updateMultisampleRenderTarget(kt),xe.updateRenderTargetMipmap(kt),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Je=0,En=lt.length;Je<En;Je++){let xn=lt[Je],{object:fn,geometry:Dn,material:ne,group:Cn}=xn;if(ne.side===ps&&fn.layers.test(_t.layers)){let Qe=ne.side;ne.side=Hn,ne.needsUpdate=!0,Oe(fn,St,_t,Dn,ne,Cn),ne.side=Qe,ne.needsUpdate=!0,_e=!0}}_e===!0&&(xe.updateMultisampleRenderTarget(kt),xe.updateRenderTargetMipmap(kt))}L.setRenderTarget(Qt,re,Ce),L.setClearColor(G,j),qe!==void 0&&(_t.viewport=qe),L.toneMapping=Re}function sn(N,lt,St){let _t=lt.isScene===!0?lt.overrideMaterial:null;for(let yt=0,kt=N.length;yt<kt;yt++){let he=N[yt],{object:Qt,geometry:re,group:Ce}=he,Re=he.material;Re.allowOverride===!0&&_t!==null&&(Re=_t),Qt.layers.test(St.layers)&&Oe(Qt,lt,St,re,Re,Ce)}}function Oe(N,lt,St,_t,yt,kt){et!==null&&yt.isNodeMaterial&&et.setObject(N,yt),N.onBeforeRender(L,lt,St,_t,yt,kt),N.modelViewMatrix.multiplyMatrices(St.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),yt.onBeforeRender(L,lt,St,_t,N,kt),yt.transparent===!0&&yt.side===ps&&yt.forceSinglePass===!1?(yt.side=Hn,yt.needsUpdate=!0,L.renderBufferDirect(St,lt,_t,yt,N,kt),yt.side=Zs,yt.needsUpdate=!0,L.renderBufferDirect(St,lt,_t,yt,N,kt),yt.side=ps):L.renderBufferDirect(St,lt,_t,yt,N,kt),N.onAfterRender(L,lt,St,_t,yt,kt)}function an(N){let lt=0;for(let St of N)St.texture!==null&&lt++;return lt}function Ee(N,lt,St){lt.isScene!==!0&&(lt=le);let _t=pe.get(N),yt=T.state.lights,kt=T.state.shadowsArray,he=yt.state.version,Qt=Tt.getParameters(N,yt.state,kt,lt,St,T.state.lightProbeGridArray),re=Tt.getProgramCacheKey(Qt),Ce=_t.programs;_t.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?lt.environment:null,_t.fog=lt.fog;let Re=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;_t.envMap=H.get(N.envMap||_t.environment,Re),_t.envMapRotation=_t.environment!==null&&N.envMap===null?lt.environmentRotation:N.envMapRotation,Ce===void 0&&(N.addEventListener("dispose",Gt),Ce=new Map,_t.programs=Ce,_t.programVariants=new Map);let qe=Ce.get(re);if(qe!==void 0){if(_t.currentProgram===qe&&_t.lightsStateVersion===he)return pn(N,Qt),qe}else Qt.uniforms=Tt.getUniforms(N),et!==null&&N.isNodeMaterial&&et.build(N,St,Qt),N.onBeforeCompile(Qt,L),qe=Tt.acquireProgram(Qt,re),Ce.set(re,qe),_t.uniforms=Qt.uniforms;let _e=_t.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(_e.clippingPlanes=w.uniform),pn(N,Qt),_t.needsLights=ns(N),_t.lightsStateVersion=he,_t.needsLights&&(_e.ambientLightColor.value=yt.state.ambient,_e.sunLights.value=yt.state.sun,_e.sunLightShadows.value=yt.state.sunShadow,_e.directionalLights.value=yt.state.directional,_e.directionalLightShadows.value=yt.state.directionalShadow,_e.spotLights.value=yt.state.spot,_e.spotLightShadows.value=yt.state.spotShadow,_e.rectAreaLights.value=yt.state.rectArea,_e.ltc_1.value=yt.state.rectAreaLTC1,_e.ltc_2.value=yt.state.rectAreaLTC2,_e.pointLights.value=yt.state.point,_e.pointLightShadows.value=yt.state.pointShadow,_e.hemisphereLights.value=yt.state.hemi,_e.sunShadowMatrix.value=yt.state.sunShadowMatrix,_e.sunShadowCascade.value=yt.state.sunShadowCascade,_e.directionalShadowMatrix.value=yt.state.directionalShadowMatrix,_e.spotLightMatrix.value=yt.state.spotLightMatrix,_e.spotLightMap.value=yt.state.spotLightMap,_e.pointShadowMatrix.value=yt.state.pointShadowMatrix),_t.numLightProbeGrids=an(T.state.lightProbeGridArray),_t.currentProgram=qe,_t.uniformsList=null,qe}function Ln(N,lt,St,_t,yt){let kt=pe.get(N),he=kt.currentProgram.id+","+_t+","+yt,Qt=kt.programVariants.get(he);return Qt===void 0?(Qt=Ee(N,lt,St),kt.programVariants.set(he,Qt)):(kt.currentProgram=Qt,kt.uniformsList=null,kt.outputColorSpace=_t,kt.toneMapping=yt),Qt}function ce(N){if(N.uniformsList===null){let lt=N.currentProgram.getUniforms();N.uniformsList=po.seqWithValue(lt.seq,N.uniforms)}return N.uniformsList}function pn(N,lt){let St=pe.get(N);St.outputColorSpace=lt.outputColorSpace,St.batching=lt.batching,St.batchingColor=lt.batchingColor,St.instancing=lt.instancing,St.instancingColor=lt.instancingColor,St.instancingMorph=lt.instancingMorph,St.skinning=lt.skinning,St.morphTargets=lt.morphTargets,St.morphNormals=lt.morphNormals,St.morphColors=lt.morphColors,St.morphTargetsCount=lt.morphTargetsCount,St.numClippingPlanes=lt.numClippingPlanes,St.numIntersection=lt.numClipIntersection,St.vertexAlphas=lt.vertexAlphas,St.vertexTangents=lt.vertexTangents,St.toneMapping=lt.toneMapping}function ni(N,lt,St,_t,yt){lt.isScene!==!0&&(lt=le),xe.resetTextureUnits();let kt=lt.fog,he=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial?lt.environment:null,Qt=Mt===null?L.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:rn.workingColorSpace,re=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial&&!_t.envMap||_t.isMeshPhongMaterial&&!_t.envMap,Ce=H.get(_t.envMap||he,re),Re=_t.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,qe=!!St.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),_e=!!St.morphAttributes.position,Je=!!St.morphAttributes.normal,En=!!St.morphAttributes.color,xn=Oi;_t.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(xn=L.toneMapping);let fn=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,Dn=fn!==void 0?fn.length:0,ne=pe.get(_t),Cn=T.state.lights;if(Ut===!0&&(zt===!0||N!==At)){let dn=N===At&&_t.id===dt;w.setState(_t,N,dn)}let Qe=!1,Vn=!1;_t.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==Cn.state.version||yt.isBatchedMesh&&ne.batching===!1||!yt.isBatchedMesh&&ne.batching===!0||yt.isBatchedMesh&&ne.batchingColor===!0&&yt._colorsTexture===null||yt.isBatchedMesh&&ne.batchingColor===!1&&yt._colorsTexture!==null||yt.isInstancedMesh&&ne.instancing===!1||!yt.isInstancedMesh&&ne.instancing===!0||yt.isSkinnedMesh&&ne.skinning===!1||!yt.isSkinnedMesh&&ne.skinning===!0||yt.isInstancedMesh&&ne.instancingColor===!0&&yt.instanceColor===null||yt.isInstancedMesh&&ne.instancingColor===!1&&yt.instanceColor!==null||yt.isInstancedMesh&&ne.instancingMorph===!0&&yt.morphTexture===null||yt.isInstancedMesh&&ne.instancingMorph===!1&&yt.morphTexture!==null||ne.envMap!==Ce||_t.fog===!0&&ne.fog!==kt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==w.numPlanes||ne.numIntersection!==w.numIntersection)||ne.vertexAlphas!==Re||ne.vertexTangents!==qe||ne.morphTargets!==_e||ne.morphNormals!==Je||ne.morphColors!==En||ne.morphTargetsCount!==Dn||ne.numLightProbeGrids!==an(T.state.lightProbeGridArray)?Qe=!0:(ne.outputColorSpace!==Qt||ne.toneMapping!==xn)&&(Vn=!0):(Qe=!0,ne.__version=_t.version);let Rn=ne.currentProgram;(Qe===!0||Vn===!0)&&(Rn=Vn===!0?Ln(_t,lt,yt,Qt,xn):Ee(_t,lt,yt),et&&_t.isNodeMaterial&&et.onUpdateProgram(_t,Rn,ne));let ys=!1,zn=!1,Nn=!1,Ve=Rn.getUniforms(),Un=ne.uniforms;if($t.useProgram(Rn.program)&&(ys=!0,zn=!0,Nn=!0),_t.id!==dt&&(dt=_t.id,zn=!0),ys||At!==N){$t.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ve.setValue(rt,"projectionMatrix",N.projectionMatrix),Ve.setValue(rt,"viewMatrix",N.matrixWorldInverse);let Bn=Ve.map.cameraPosition;Bn!==void 0&&Bn.setValue(rt,ae.setFromMatrixPosition(N.matrixWorld)),ge.logarithmicDepthBuffer&&Ve.setValue(rt,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Ve.setValue(rt,"isOrthographic",N.isOrthographicCamera===!0),At!==N&&(At=N,zn=!0,Nn=!0)}if(ne.needsLights&&(Cn.state.sunShadowMap.length>0&&Ve.setValue(rt,"sunShadowMap",Cn.state.sunShadowMap,xe),Cn.state.directionalShadowMap.length>0&&Ve.setValue(rt,"directionalShadowMap",Cn.state.directionalShadowMap,xe),Cn.state.spotShadowMap.length>0&&Ve.setValue(rt,"spotShadowMap",Cn.state.spotShadowMap,xe),Cn.state.pointShadowMap.length>0&&Ve.setValue(rt,"pointShadowMap",Cn.state.pointShadowMap,xe)),yt.isSkinnedMesh){Ve.setOptional(rt,yt,"bindMatrix"),Ve.setOptional(rt,yt,"bindMatrixInverse");let dn=yt.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ve.setValue(rt,"boneTexture",dn.boneTexture,xe))}yt.isBatchedMesh&&(Ve.setOptional(rt,yt,"batchingTexture"),Ve.setValue(rt,"batchingTexture",yt._matricesTexture,xe),Ve.setOptional(rt,yt,"batchingIdTexture"),Ve.setValue(rt,"batchingIdTexture",yt._indirectTexture,xe),Ve.setOptional(rt,yt,"batchingColorTexture"),yt._colorsTexture!==null&&Ve.setValue(rt,"batchingColorTexture",yt._colorsTexture,xe));let _i=St.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&b.update(yt,St,Rn),(zn||ne.receiveShadow!==yt.receiveShadow)&&(ne.receiveShadow=yt.receiveShadow,Ve.setValue(rt,"receiveShadow",yt.receiveShadow)),(_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial)&&_t.envMap===null&&lt.environment!==null&&(Un.envMapIntensity.value=lt.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=F_()),zn){if(Ve.setValue(rt,"toneMappingExposure",L.toneMappingExposure),ne.needsLights&&Gi(Un,Nn),kt&&_t.fog===!0&&x.refreshFogUniforms(Un,kt),x.refreshMaterialUniforms(Un,_t,Lt,Ct,T.state.transmissionRenderTarget[N.id]),ne.needsLights&&ne.numLightProbeGrids>0){let dn=C,Bn=0;for(let ii of T.state.lightProbeGridArray)ii.texture!==null&&(dn.textures[Bn]=ii.texture,dn.min[Bn]=ii.boundingBox.min,dn.max[Bn]=ii.boundingBox.max,dn.resolution[Bn]=ii.resolution,dn.intensity[Bn]=ii.intensity,Bn++);for(let ii in dn)dn[ii].length=Bn;Un.probesSH.value=dn.textures,Un.probesMin.value=dn.min,Un.probesMax.value=dn.max,Un.probesResolution.value=dn.resolution,Un.probesIntensity.value=dn.intensity}po.upload(rt,ce(ne),Un,xe)}if(_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(po.upload(rt,ce(ne),Un,xe),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Ve.setValue(rt,"center",yt.center),Ve.setValue(rt,"modelViewMatrix",yt.modelViewMatrix),Ve.setValue(rt,"normalMatrix",yt.normalMatrix),Ve.setValue(rt,"modelMatrix",yt.matrixWorld),_t.uniformsGroups!==void 0){let dn=_t.uniformsGroups;for(let Bn=0,ii=dn.length;Bn<ii;Bn++){let Qs=dn[Bn];tt.update(Qs,Rn),tt.bind(Qs,Rn)}}return Rn}function Gi(N,lt){N.ambientLightColor.needsUpdate=lt,N.sunLights.needsUpdate=lt,N.sunLightShadows.needsUpdate=lt,N.directionalLights.needsUpdate=lt,N.directionalLightShadows.needsUpdate=lt,N.pointLights.needsUpdate=lt,N.pointLightShadows.needsUpdate=lt,N.spotLights.needsUpdate=lt,N.spotLightShadows.needsUpdate=lt,N.rectAreaLights.needsUpdate=lt,N.hemisphereLights.needsUpdate=lt}function ns(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return ot},this.getRenderTarget=function(){return Mt},this.setRenderTargetTextures=function(N,lt,St){let _t=pe.get(N);_t.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),pe.get(N.texture).__webglTexture=lt,pe.get(N.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:St,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,lt){let St=pe.get(N);St.__webglFramebuffer=lt,St.__useDefaultFramebuffer=lt===void 0},this.setRenderTarget=function(N,lt=0,St=0){Mt=N,nt=lt,ot=St;let _t=null,yt=!1,kt=!1;if(N){let Qt=pe.get(N);if(Qt.__useDefaultFramebuffer!==void 0){$t.bindFramebuffer(rt.FRAMEBUFFER,Qt.__webglFramebuffer),Nt.copy(N.viewport),ft.copy(N.scissor),E=N.scissorTest,$t.viewport(Nt),$t.scissor(ft),$t.setScissorTest(E),dt=-1;return}else if(Qt.__webglFramebuffer===void 0)xe.setupRenderTarget(N);else if(Qt.__hasExternalTextures)xe.rebindTextures(N,pe.get(N.texture).__webglTexture,pe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Re=N.depthTexture;if(Qt.__boundDepthTexture!==Re){if(Re!==null&&pe.has(Re)&&(N.width!==Re.image.width||N.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(N)}}let re=N.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(kt=!0);let Ce=pe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ce[lt])?_t=Ce[lt][St]:_t=Ce[lt],yt=!0):N.samples>0&&xe.useMultisampledRTT(N)===!1?_t=pe.get(N).__webglMultisampledFramebuffer:Array.isArray(Ce)?_t=Ce[St]:_t=Ce,Nt.copy(N.viewport),ft.copy(N.scissor),E=N.scissorTest}else Nt.copy(te).multiplyScalar(Lt).round(),ft.copy(Zt).multiplyScalar(Lt).round(),E=ye;if(St!==0&&(_t=J),$t.bindFramebuffer(rt.FRAMEBUFFER,_t)&&$t.drawBuffers(N,_t),$t.viewport(Nt),$t.scissor(ft),$t.setScissorTest(E),yt){let Qt=pe.get(N.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Qt.__webglTexture,St)}else if(kt){let Qt=lt;for(let re=0;re<N.textures.length;re++){let Ce=pe.get(N.textures[re]);rt.framebufferTextureLayer(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0+re,Ce.__webglTexture,St,Qt)}}else if(N!==null&&St!==0){let Qt=pe.get(N.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,Qt.__webglTexture,St)}dt=-1};function kn(N){let lt=pe.get(N);return(lt.__readFormat!==N.format||lt.__readType!==N.type)&&(lt.__readFormat=N.format,lt.__readType=N.type,lt.__formatReadable=ge.textureFormatReadable(N.format),lt.__typeReadable=ge.textureTypeReadable(N.type)),lt}this.readRenderTargetPixels=function(N,lt,St,_t,yt,kt,he,Qt=0){if(!(N&&N.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=pe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&he!==void 0&&(re=re[he]),Array.isArray(re)&&(re=re[0]),re){let Ce=$t.getBoundFramebuffer(rt.READ_FRAMEBUFFER);$t.bindFramebuffer(rt.READ_FRAMEBUFFER,re);try{let Re=N.textures[Qt],qe=Re.format,_e=Re.type;N.textures.length>1&&rt.readBuffer(rt.COLOR_ATTACHMENT0+Qt);let Je=kn(Re);if(Je.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}lt>=0&&lt<=N.width-_t&&St>=0&&St<=N.height-yt&&rt.readPixels(lt,St,_t,yt,K.convert(qe),K.convert(_e),kt)}finally{$t.bindFramebuffer(rt.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(N,lt,St,_t,yt,kt,he,Qt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=pe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&he!==void 0&&(re=re[he]),Array.isArray(re)&&(re=re[0]),re)if(lt>=0&&lt<=N.width-_t&&St>=0&&St<=N.height-yt){let Ce=$t.getBoundFramebuffer(rt.READ_FRAMEBUFFER);$t.bindFramebuffer(rt.READ_FRAMEBUFFER,re);let Re=N.textures[Qt],qe=Re.format,_e=Re.type;N.textures.length>1&&rt.readBuffer(rt.COLOR_ATTACHMENT0+Qt);let Je=kn(Re);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let En=rt.createBuffer();rt.bindBuffer(rt.PIXEL_PACK_BUFFER,En),rt.bufferData(rt.PIXEL_PACK_BUFFER,kt.byteLength,rt.STREAM_READ),rt.readPixels(lt,St,_t,yt,K.convert(qe),K.convert(_e),0),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,null),$t.bindFramebuffer(rt.READ_FRAMEBUFFER,Ce);let xn=rt.fenceSync(rt.SYNC_GPU_COMMANDS_COMPLETE,0);return rt.flush(),await fp(rt,xn,4),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,En),rt.getBufferSubData(rt.PIXEL_PACK_BUFFER,0,kt),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,null),rt.deleteBuffer(En),rt.deleteSync(xn),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,lt=null,St=0){let _t=Math.pow(2,-St),yt=Math.floor(N.image.width*_t),kt=Math.floor(N.image.height*_t),he=lt!==null?lt.x:0,Qt=lt!==null?lt.y:0;xe.setTexture2D(N,0),$t.activeTexture(rt.TEXTURE0),rt.copyTexSubImage2D(rt.TEXTURE_2D,St,0,0,he,Qt,yt,kt),$t.unbindTexture()},this.copyTextureToTexture=function(N,lt,St=null,_t=null,yt=0,kt=0){let he,Qt,re,Ce,Re,qe,_e,Je,En,xn=N.isCompressedTexture?N.mipmaps[kt]:N.image;if(St!==null)he=St.max.x-St.min.x,Qt=St.max.y-St.min.y,re=St.isBox3?St.max.z-St.min.z:1,Ce=St.min.x,Re=St.min.y,qe=St.isBox3?St.min.z:0;else{let Ve=Math.pow(2,-yt);he=Math.floor(N.width*Ve),Qt=Math.floor(N.height*Ve),N.isDataArrayTexture?re=xn.depth:N.isData3DTexture?re=Math.floor(xn.depth*Ve):re=1,Ce=0,Re=0,qe=0}_t!==null?(_e=_t.x,Je=_t.y,En=_t.z):(_e=0,Je=0,En=0);let fn=K.convert(lt.format),Dn=K.convert(lt.type),ne;lt.isData3DTexture?(xe.setTexture3D(lt,0),ne=rt.TEXTURE_3D):lt.isDataArrayTexture||lt.isCompressedArrayTexture?(xe.setTexture2DArray(lt,0),ne=rt.TEXTURE_2D_ARRAY):(xe.setTexture2D(lt,0),ne=rt.TEXTURE_2D),$t.activeTexture(rt.TEXTURE0),$t.pixelStorei(rt.UNPACK_FLIP_Y_WEBGL,lt.flipY),$t.pixelStorei(rt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),$t.pixelStorei(rt.UNPACK_ALIGNMENT,lt.unpackAlignment);let Cn=$t.getParameter(rt.UNPACK_ROW_LENGTH),Qe=$t.getParameter(rt.UNPACK_IMAGE_HEIGHT),Vn=$t.getParameter(rt.UNPACK_SKIP_PIXELS),Rn=$t.getParameter(rt.UNPACK_SKIP_ROWS),ys=$t.getParameter(rt.UNPACK_SKIP_IMAGES);$t.pixelStorei(rt.UNPACK_ROW_LENGTH,xn.width),$t.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,xn.height),$t.pixelStorei(rt.UNPACK_SKIP_PIXELS,Ce),$t.pixelStorei(rt.UNPACK_SKIP_ROWS,Re),$t.pixelStorei(rt.UNPACK_SKIP_IMAGES,qe);let zn=N.isDataArrayTexture||N.isData3DTexture,Nn=lt.isDataArrayTexture||lt.isData3DTexture;if(N.isDepthTexture){let Ve=pe.get(N),Un=pe.get(lt),_i=pe.get(Ve.__renderTarget),dn=pe.get(Un.__renderTarget);$t.bindFramebuffer(rt.READ_FRAMEBUFFER,_i.__webglFramebuffer),$t.bindFramebuffer(rt.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let Bn=0;Bn<re;Bn++)zn&&(rt.framebufferTextureLayer(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,pe.get(N).__webglTexture,yt,qe+Bn),rt.framebufferTextureLayer(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,pe.get(lt).__webglTexture,kt,En+Bn)),rt.blitFramebuffer(Ce,Re,Ce+he,Re+Qt,_e,Je,_e+he,Je+Qt,rt.DEPTH_BUFFER_BIT,rt.NEAREST);$t.bindFramebuffer(rt.READ_FRAMEBUFFER,null),$t.bindFramebuffer(rt.DRAW_FRAMEBUFFER,null)}else if(yt!==0||N.isRenderTargetTexture||pe.has(N)){let Ve=pe.get(N),Un=pe.get(lt);$t.bindFramebuffer(rt.READ_FRAMEBUFFER,ht),$t.bindFramebuffer(rt.DRAW_FRAMEBUFFER,W);for(let _i=0;_i<re;_i++)zn?rt.framebufferTextureLayer(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,Ve.__webglTexture,yt,qe+_i):rt.framebufferTexture2D(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,Ve.__webglTexture,yt),Nn?rt.framebufferTextureLayer(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,Un.__webglTexture,kt,En+_i):rt.framebufferTexture2D(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,Un.__webglTexture,kt),yt!==0?rt.blitFramebuffer(Ce,Re,Ce+he,Re+Qt,_e,Je,_e+he,Je+Qt,rt.COLOR_BUFFER_BIT,rt.NEAREST):Nn?rt.copyTexSubImage3D(ne,kt,_e,Je,En+_i,Ce,Re,he,Qt):rt.copyTexSubImage2D(ne,kt,_e,Je,Ce,Re,he,Qt);$t.bindFramebuffer(rt.READ_FRAMEBUFFER,null),$t.bindFramebuffer(rt.DRAW_FRAMEBUFFER,null)}else Nn?N.isDataTexture||N.isData3DTexture?rt.texSubImage3D(ne,kt,_e,Je,En,he,Qt,re,fn,Dn,xn.data):lt.isCompressedArrayTexture?rt.compressedTexSubImage3D(ne,kt,_e,Je,En,xn.width,xn.height,re,fn,xn.data):rt.texSubImage3D(ne,kt,_e,Je,En,he,Qt,re,fn,Dn,xn):N.isDataTexture?rt.texSubImage2D(rt.TEXTURE_2D,kt,_e,Je,he,Qt,fn,Dn,xn.data):N.isCompressedTexture?rt.compressedTexSubImage2D(rt.TEXTURE_2D,kt,_e,Je,xn.width,xn.height,fn,xn.data):rt.texSubImage2D(rt.TEXTURE_2D,kt,_e,Je,he,Qt,fn,Dn,xn);$t.pixelStorei(rt.UNPACK_ROW_LENGTH,Cn),$t.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,Qe),$t.pixelStorei(rt.UNPACK_SKIP_PIXELS,Vn),$t.pixelStorei(rt.UNPACK_SKIP_ROWS,Rn),$t.pixelStorei(rt.UNPACK_SKIP_IMAGES,ys),kt===0&&lt.generateMipmaps===!0&&lt.mipmapsAutoUpdate===!0&&rt.generateMipmap(ne),$t.unbindTexture()},this.initRenderTarget=function(N){pe.get(N).__webglFramebuffer===void 0&&xe.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?xe.setTextureCube(N,0):N.isData3DTexture?xe.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?xe.setTexture2DArray(N,0):xe.setTexture2D(N,0),$t.unbindTexture()},this.resetState=function(){nt=0,ot=0,Mt=null,$t.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=rn._getDrawingBufferColorSpace(t),e.unpackColorSpace=rn._getUnpackColorSpace()}};var Ea=new Q;function Bi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ea.copy(t),Ea[i]=0,Ea.normalize();let l=.5*o/(o+a),u=1-Ea.angleTo(n)/c;return Math.sign(Ea[e])===1?u*l:a/(o+a)+l+l*(1-u)}var Ls=class n extends Kt{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new Q,l=new Q,u=new Q(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,M=new Q,g=.5/o;for(let p=0,A=0;p<h.length;p+=3,A+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:M.set(1,0,0),d[A+0]=Bi(M,l,"z","y",r,i),d[A+1]=1-Bi(M,l,"y","z",r,e);break;case 1:M.set(-1,0,0),d[A+0]=1-Bi(M,l,"z","y",r,i),d[A+1]=1-Bi(M,l,"y","z",r,e);break;case 2:M.set(0,1,0),d[A+0]=1-Bi(M,l,"x","z",r,t),d[A+1]=Bi(M,l,"z","x",r,i);break;case 3:M.set(0,-1,0),d[A+0]=1-Bi(M,l,"x","z",r,t),d[A+1]=1-Bi(M,l,"z","x",r,i);break;case 4:M.set(0,0,1),d[A+0]=1-Bi(M,l,"x","y",r,t),d[A+1]=1-Bi(M,l,"y","x",r,e);break;case 5:M.set(0,0,-1),d[A+0]=Bi(M,l,"x","y",r,t),d[A+1]=1-Bi(M,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var iu=class extends Vs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Kt;t.deleteAttribute("uv");let e=new ti({side:Hn}),i=new ti,s=new da(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Se(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Hs(t,i,6),a=new ci;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Se(t,vo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Se(t,vo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Se(t,vo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Se(t,vo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Se(t,vo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Se(t,vo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function vo(n){return new ca({color:0,emissive:16777215,emissiveIntensity:n})}function su(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new wn;c.morphTargetsRelative=a;let l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(e){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=t0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let M=0;M<o[u].length;++M)d.push(o[u][M][f]);let m=t0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function t0(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?gi:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Pn(o,e,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<e;m++){let M=u.getComponent(f,m);a.setComponent(f+h,m,M)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var O_=new Float64Array(1),h3=new Int32Array(O_.buffer);var Ri=Uint8Array,_o=Uint16Array,B_=Int32Array,e0=new Ri([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),n0=new Ri([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),z_=new Ri([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),i0=function(n,t){for(var e=new _o(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new B_(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},s0=i0(e0,2),r0=s0.b,k_=s0.r;r0[28]=258,k_[258]=28;var o0=i0(n0,0),V_=o0.b,d3=o0.r,hf=new _o(32768);for(mn=0;mn<32768;++mn)Ns=(mn&43690)>>1|(mn&21845)<<1,Ns=(Ns&52428)>>2|(Ns&13107)<<2,Ns=(Ns&61680)>>4|(Ns&3855)<<4,hf[mn]=((Ns&65280)>>8|(Ns&255)<<8)>>1;var Ns,mn,Ca=(function(n,t,e){for(var i=n.length,s=0,r=new _o(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new _o(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new _o(1<<t);var c=15-t;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=t-n[s],h=o[n[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[hf[h]>>c]=l}else for(a=new _o(i),s=0;s<i;++s)n[s]&&(a[s]=hf[o[n[s]-1]++]>>15-n[s]);return a}),Ra=new Ri(288);for(mn=0;mn<144;++mn)Ra[mn]=8;var mn;for(mn=144;mn<256;++mn)Ra[mn]=9;var mn;for(mn=256;mn<280;++mn)Ra[mn]=7;var mn;for(mn=280;mn<288;++mn)Ra[mn]=8;var mn,a0=new Ri(32);for(mn=0;mn<32;++mn)a0[mn]=5;var mn;var G_=Ca(Ra,9,1);var H_=Ca(a0,5,1),lf=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},ji=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},uf=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},W_=function(n){return(n+7)/8|0},X_=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Ri(n.subarray(t,e))};var $_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Qi=function(n,t,e){var i=new Error(t||$_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Qi),!e)throw i;return i},Y_=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,c=t.i,l=a||c!=2,u=t.f||0,h=t.p||0,f=t.b||0,d=t.l,m=t.d,M=t.m,g=t.n;if(!s||u&&!d)return a?new Ri(0):e.subarray(0,t.b||0);a&&(e=new Ri(s*3));var p=function(te){var Zt=e.length;if(te>Zt){var ye=new Ri(Math.max(Zt*2,te));ye.set(e),e=ye}};do{if(!d){u=ji(n,h,1);var A=ji(n,h+1,3);if(h+=3,A)if(A==1)d=G_,m=H_,M=9,g=5;else if(A==2){var T=ji(n,h,31)+257,_=ji(n,h+10,15)+4,R=T+ji(n,h+5,31)+1;h+=14;for(var V=new Ri(R),L=new Ri(19),Z=0;Z<_;++Z)L[z_[Z]]=ji(n,h+Z*3,7);h+=_*3;for(var et=lf(L),J=(1<<et)-1,ht=Ca(L,et,1),Z=0;Z<R;){var W=ht[ji(n,h,J)];h+=W&15;var B=W>>4;if(B<16)V[Z++]=B;else{var nt=0,ot=0;for(B==16?(ot=3+ji(n,h,3),h+=2,nt=V[Z-1]):B==17?(ot=3+ji(n,h,7),h+=3):B==18&&(ot=11+ji(n,h,127),h+=7);ot--;)V[Z++]=nt}}var Mt=V.subarray(0,T),dt=V.subarray(T);M=lf(Mt),g=lf(dt),d=Ca(Mt,M,1),m=Ca(dt,g,1)}else Qi(1);else{var B=W_(h)+4,C=n[B-4]|n[B-3]<<8,D=B+C;if(D>s){c&&Qi(0);break}l&&p(f+C),e.set(n.subarray(B,Math.min(D,B+e.length-f)),f),t.b=f+=C,t.p=h=D*8,t.f=u;continue}if(h>o){c&&Qi(0);break}}l&&p(f+131072);for(var At=(1<<M)-1,Nt=(1<<g)-1,ft=h;;ft=h){var nt=d[uf(n,h)&At],E=nt>>4;if(h+=nt&15,h>o){c&&Qi(0);break}if(nt||Qi(2),E<256)e[f++]=E;else if(E==256){ft=h,d=null;break}else{var G=E-254;if(E>264){var Z=E-257,j=e0[Z];G=ji(n,h,(1<<j)-1)+r0[Z],h+=j}var pt=m[uf(n,h)&Nt],Ct=pt>>4;pt||Qi(3),h+=pt&15;var dt=V_[Ct];if(Ct>3){var j=n0[Ct];dt+=uf(n,h)&(1<<j)-1,h+=j}if(h>o){c&&Qi(0);break}l&&p(f+131072);var Lt=f+G;if(f<dt){var Wt=r-dt,we=Math.min(dt,Lt);for(Wt+f<0&&Qi(3);f<we;++f)e[f]=i[Wt+f]}for(;f<Lt;++f)e[f]=e[f-dt]}}t.l=d,t.p=ft,t.b=f,t.f=u,d&&(u=1,t.m=M,t.d=m,t.n=g)}while(!u&&(l||f<e.length));return f!=e.length&&a?X_(e,0,f):e.subarray(0,f)};var Z_=new Ri(0);var q_=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Qi(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},J_=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function c0(n,t){var e=q_(n),i=n.length-e-8,s=J_(n);return(i<0||s>i*1032)&&Qi(6,"invalid gzip data"),Y_(n.subarray(e,-8),{i:2},t&&t.out||new Ri(s),t&&t.dictionary)}var K_=typeof TextDecoder<"u"&&new TextDecoder,j_=0;try{K_.decode(Z_,{stream:!0}),j_=1}catch{}var l0={l35:["0,4,0,0,0,0 0,0,0,0,1,2","4,0,0,23 3,0,0,23 2,0,0,23 0,0,2,23 1,0,0,23 0,0,0,23 0,0,1,23"],l24:["0,3,0,0,0,0 0,0,0,0,1,1","2,0,0,23 0,0,0,23 1,0,0,23 0,0,1,23","3,0,0,1"],q75:["-3,3,0,0,-2,-2 -3,-3,0,0,-1,2 3,3,0,0,-1,2 -2,2,0,0,2,2","-3,0,-2,23 -1,0,-2,23 -3,0,-1,1 -2,0,-2,5 -3,0,2,23 -1,0,2,23 -3,0,1,1 -2,0,2,4 3,0,-2,23 1,0,-2,23 3,0,-1,0 2,0,-2,5 3,0,2,23 1,0,2,23 3,0,1,0 2,0,2,4 -3,0,0,1 0,0,-2,5 3,0,0,0 0,0,2,4"],q117:["-5,5,0,0,-3,-3 -5,-5,0,0,-2,3 5,5,0,0,-2,3 -4,4,0,0,3,3","-1,0,-3,23 -2,0,-3,5 -3,0,-3,23 -4,0,-3,5 1,0,-3,23 2,0,-3,5 3,0,-3,23 4,0,-3,5 0,0,-3,5 5,0,-1,23 5,0,-2,0 5,0,1,23 5,0,2,0 5,0,0,0 1,0,3,23 2,0,3,4 3,0,3,23 4,0,3,4 -1,0,3,23 -2,0,3,4 -3,0,3,23 -4,0,3,4 0,0,3,4 -5,0,1,23 -5,0,2,1 -5,0,-1,23 -5,0,-2,1 -5,0,0,1 -5,0,-3,23 5,0,-3,23 -5,0,3,23 5,0,3,23"],q115:["-5,5,0,0,-2,-2 -3,-3,0,0,-1,2 3,3,0,0,-1,2 -5,-4,0,0,2,2 -2,2,0,0,2,2 4,5,0,0,2,2","-3,0,-2,23 -1,0,-2,23 -5,0,-2,5 -4,0,-2,5 -2,0,-2,5 -3,0,-1,1 -3,0,2,23 -1,0,2,23 -5,0,2,4 -4,0,2,4 -2,0,2,4 -3,0,1,1 3,0,-2,23 1,0,-2,23 5,0,-2,5 4,0,-2,5 2,0,-2,5 3,0,-1,0 3,0,2,23 1,0,2,23 5,0,2,4 4,0,2,4 2,0,2,4 3,0,1,0 -3,0,0,1 3,0,0,0 0,0,-2,5 0,0,2,4"],b33:["-1,1,0,0,-1,1","0,0,0,23 1,0,0,23 0,0,-1,23 0,0,1,23 -1,0,0,23 1,0,-1,0 -1,0,-1,1 1,0,1,0 -1,0,1,1"],h35:["-1,1,0,0,-2,-2 0,0,0,0,-1,2 -1,-1,0,0,2,2 1,1,0,0,2,2","0,0,2,23 1,0,2,23 -1,0,2,23 0,0,-2,23 1,0,-2,23 -1,0,-2,23 0,0,0,01 0,0,-1,01 0,0,1,01"],c22:["0,1,0,0,0,0 0,0,0,0,1,1","0,0,1,1 1,0,0,5 0,0,0,23"],t1:["0,0,0,0,0,0","0,0,0,23"],t2:["0,0,0,1,0,0","0,1,0,2 0,0,0,3"],hub:["-5,5,0,3,-3,3","-5,3,-3,2 5,3,-3,2 -5,3,3,2 5,3,3,2 5,0,3,3 4,0,3,4 4,1,3,4 4,2,3,4 2,0,3,4 3,0,3,3 5,0,2,0 5,1,2,0 5,2,2,0 5,0,1,3 -5,0,3,3 -4,0,3,4 -4,1,3,4 -4,2,3,4 -2,0,3,4 -3,0,3,3 -5,0,2,1 -5,1,2,1 -5,2,2,1 -5,0,1,3 5,0,-3,3 4,0,-3,5 4,1,-3,5 4,2,-3,5 2,0,-3,5 3,0,-3,3 5,0,-2,0 5,1,-2,0 5,2,-2,0 5,0,-1,3 -5,0,-3,3 -4,0,-3,5 -4,1,-3,5 -4,2,-3,5 -2,0,-3,5 -3,0,-3,3 -5,0,-2,1 -5,1,-2,1 -5,2,-2,1 -5,0,-1,3"],mm:["-7,1,-1,1,-1,1 -1,1,-1,1,2,2","1,1,1,2 -1,1,1,2 1,-1,1,3 -1,-1,1,3 1,1,-1,2 0,1,-1,5 -1,1,-1,2 1,-1,-1,3 0,-1,-1,5 -1,-1,-1,3 1,0,-1,5 -7,1,-1,2 -7,1,1,2 -7,1,0,1 -7,-1,-1,3 -7,-1,1,3 -7,-1,0,1 -7,0,-1,5 0,0,2,4e 0,0,-1,5e"],mg:["-7,1,-2,2,-1,1 -1,1,-1,1,2,2","1,2,1,2 -1,2,1,2 1,2,0,0 0,2,1,4 1,-2,1,3 -1,-2,1,3 1,-2,0,0 0,-2,1,4 1,2,-1,2 0,2,-1,5 -1,2,-1,2 1,-2,-1,3 0,-2,-1,5 -1,-2,-1,3 -7,2,0,1 -7,2,1,2 -5,2,1,2 -6,2,1,4 -4,2,1,4 -7,2,-1,2 -5,2,-1,2 -6,2,-1,5 -4,2,-1,5 -7,-2,0,1 -7,-2,1,3 -5,-2,1,3 -6,-2,1,4 -4,-2,1,4 -7,-2,-1,3 -5,-2,-1,3 -6,-2,-1,5 -4,-2,-1,5 0,0,2,4e 0,0,-1,5e"],cs:["-1,1,0,2,-1,1","-1,2,-1,5 1,2,-1,5 0,2,-1,2 1,2,1,4 -1,2,1,4 0,2,1,2"],ds:["-3,0,-1,1,-3,3","-3,-1,-3,5 -3,1,-3,5 -3,0,-3,1 -3,-1,3,4 -3,1,3,4 -3,0,3,1"],fs:["-5,-1,-1,1,-1,1 0,0,0,0,0,0","-1,1,-1,5 -1,-1,-1,5 -2,-1,-1,3 -1,1,1,4 -1,-1,1,4 -2,-1,1,3 -5,-1,-1,5 -5,1,-1,5 -5,0,-1,1 -4,-1,-1,3 -5,-1,1,4 -5,1,1,4 -5,0,1,1 -4,-1,1,3"],bola:["0,0,0,3,-1,1 -1,-1,0,1,0,0 1,1,0,1,0,0 -1,-1,1,1,-1,-1 1,1,1,1,-1,-1 -1,-1,1,1,1,1 1,1,1,1,1,1 0,0,2,4,-2,-2 0,0,2,4,2,2","0,3,0,01 0,3,2,01 0,4,2,01 0,3,1,2 0,2,2,01 0,3,-2,01 0,4,-2,01 0,3,-1,2 0,2,-2,01"],ev3:["-6,6,0,4,-4,4 -7,-7,1,4,-4,4 7,7,1,4,-4,4 -6,-1,5,5,-4,4","2,4,-4,5 3,4,-4,5 4,4,-4,5 4,2,-4,5 4,3,-4,5 -2,4,-4,5 -3,4,-4,5 -4,4,-4,5 -4,2,-4,5 -4,3,-4,5 2,4,4,4 3,4,4,4 4,4,4,4 4,2,4,4 4,3,4,4 -2,4,4,4 -3,4,4,4 -4,4,4,4 -4,2,4,4 -4,3,4,4 6,0,-1,3 6,0,-2,3 6,0,-3,3 6,0,1,3 6,0,2,3 6,0,3,3 -6,0,-1,3 -6,0,-2,3 -6,0,-3,3 -6,0,1,3 -6,0,2,3 -6,0,3,3"],ml:["-1,1,-1,1,-1,1 -9,-7,0,5,-1,-1 -5,-2,0,2,-1,1 -9,-7,0,5,1,1 -10,-6,1,4,-2,-2 -10,-10,1,5,-1,2 -6,-6,1,4,-1,2 -9,-7,1,5,0,0 -9,-7,1,4,2,2 -12,-11,2,2,-1,1 -1,0,2,2,-1,1 -12,-11,3,4,-1,-1 -4,-2,3,3,0,0 -12,-11,3,4,1,1 -12,-11,4,4,0,0 -10,-8,5,5,-2,-2 -9,-8,5,5,2,2","-9,0,1,45 -7,0,1,45 -4,3,0,45 -2,3,0,45 -9,0,-1,45 -7,0,-1,45 -10,1,0,1 -10,1,1,1 -10,5,0,1 -10,5,1,1 -10,1,-1,1 -10,5,-1,1 0,0,1,4e 0,0,-1,5e"],mme:["-1,-1,-2,1,-3,-1 1,1,-2,1,-3,-1 -1,1,-1,-1,-8,-4 0,0,-1,1,-3,0 -1,-1,-1,1,0,0 1,1,-1,1,0,0 -1,-1,0,1,-8,-4 1,1,0,1,-8,-4 0,0,0,1,-7,-4 0,0,1,1,-8,-8","-1,0,0,4 0,1,0,4 -1,1,0,1 0,-1,0,4 -1,-1,0,1 -1,-2,-1,1 -1,-2,-3,1 1,0,0,4 1,1,0,0 1,-1,0,0 1,-2,-1,0 1,-2,-3,0 0,0,0,4e"],ce:["-1,1,0,4,-1,1 -2,-2,2,4,0,0","-2,2,0,45 -2,4,0,45"],de:["-5,-3,0,3,0,0 -2,0,1,1,-3,3 -5,-3,1,3,-1,-1 -5,-3,1,3,1,1 -2,0,2,3,-3,-3 -3,-1,2,2,-2,-2 -2,0,2,3,-1,1 -3,-1,2,2,2,2 -2,0,2,3,3,3 -2,0,3,3,-2,-2 -2,0,3,3,2,2","-3,2,-2,1 -3,2,2,1 -3,0,0,45 -5,0,0,45"],ge:["-2,0,0,3,0,0 -2,2,1,3,-1,-1 1,2,1,3,0,1 -2,0,1,3,1,1","0,0,0,45 -2,0,0,45"],te:["-5,-3,0,3,0,0 -5,-1,1,3,-1,-1 -2,-1,1,3,0,1 -5,-3,1,3,1,1 0,0,2,2,0,0","-3,0,0,45 -5,0,0,45"],bolae:["0,0,0,3,0,0 -1,1,1,1,-1,-1 -1,-1,1,1,0,1 1,1,1,1,0,1 0,0,1,3,1,1 0,0,2,3,-1,-1 -1,-1,2,2,0,0 1,1,2,2,0,0","0,3,1,01 0,3,-1,01 0,3,0,2"],vx2:["0,1,0,0,0,0","0,0,0,23","1,0,0,1"],v2:["0,1,0,0,0,0","0,0,0,23 1,0,0,23"],vt3:["-1,-1,0,0,-1,1 0,1,0,0,0,0","1,0,0,23 0,0,0,23 -1,0,1,23 -1,0,0,23 -1,0,-1,23"],d37:["-1,2,0,0,-4,-4 -2,0,0,0,-3,-3 -2,-1,0,0,-2,-2 -2,-2,0,0,-1,4","-2,0,-2,23 1,0,-4,23 -2,0,-1,23 -2,0,0,23 -2,0,1,23 -2,0,2,23 -2,0,3,23 0,0,-4,23","-2,0,4,1 2,0,-4,1","-2,0,-3 -1,0,-4 -1,0,-3 -1,0,-2 0,0,-3"],d44:["0,3,0,0,0,0 -1,0,0,0,1,1 -2,-1,0,0,2,2 -2,-2,0,0,3,3","2,0,0,23 1,0,0,23 0,0,0,23","3,0,0,1","-2,0,2 -2,0,3 -1,0,2 0,0,1"],d73:["0,6,0,0,0,0 -1,0,0,0,1,1 -1,-1,0,0,2,2","5,0,0,23 4,0,0,23 3,0,0,23 2,0,0,23 1,0,0,23 0,0,0,23","6,0,0,1","-1,0,2 0,0,1"],d64:["0,5,0,0,0,0 -1,0,0,0,1,1 -2,-1,0,0,2,2 -2,-2,0,0,3,3","4,0,0,23 3,0,0,23 2,0,0,23 1,0,0,23 0,0,0,23","5,0,0,1","-2,0,2 -2,0,3 -1,0,2 0,0,1"],q1115:["-7,7,0,0,-5,-5 -7,-7,0,0,-4,5 7,7,0,0,-4,5 -6,6,0,0,5,5","-3,0,-5,23 -4,0,-5,5 -5,0,-5,23 -6,0,-5,5 0,0,-5,5 -7,0,-3,23 -7,0,-4,1 -7,0,0,1 -7,0,-5,23 -7,0,-1,23 -7,0,-2,1 -1,0,-5,23 -2,0,-5,5 3,0,-5,23 4,0,-5,5 5,0,-5,23 6,0,-5,5 7,0,-3,23 7,0,-4,0 7,0,-5,23 7,0,-1,23 7,0,-2,0 1,0,-5,23 2,0,-5,5 -3,0,5,23 -4,0,5,4 -5,0,5,23 -6,0,5,4 0,0,5,4 -7,0,3,23 -7,0,4,1 -7,0,5,23 -7,0,1,23 -7,0,2,1 -1,0,5,23 -2,0,5,4 3,0,5,23 4,0,5,4 5,0,5,23 6,0,5,4 7,0,3,23 7,0,4,0 7,0,5,23 7,0,1,23 7,0,2,0 1,0,5,23 2,0,5,4 7,0,0,0"],k3:["0,0,-1,1,0,0","0,0,0,45","0,1,0,0 0,-1,0,0"],k3p:["0,0,-1,1,0,0","0,0,0,45 0,-1,0,45","0,1,0,0"],k2:["0,0,-1,0,0,0","0,-1,0,45","0,0,0,0"],kx:["0,0,0,0,0,1","","0,0,1,0 0,0,0,2"],a1:["0,0,0,0,0,1","0,0,0,01","0,0,1,2"],a2:["0,0,0,0,-1,1","0,0,0,01","0,0,1,2 0,0,-1,2"],a6:["0,0,0,0,0,1 0,0,1,1,0,0","0,0,0,01","0,0,1,2 0,1,0,1"],p311:["-5,5,0,0,-1,1","4,0,-1,23 -4,0,-1,23 5,0,-1,0 -5,0,-1,1 -3,0,-1,5 -2,0,-1,5 -1,0,-1,5 0,0,-1,5 1,0,-1,5 2,0,-1,5 3,0,-1,5 4,0,1,23 -4,0,1,23 5,0,1,0 -5,0,1,1 -3,0,1,4 -2,0,1,4 -1,0,1,4 0,0,1,4 1,0,1,4 2,0,1,4 3,0,1,4 5,0,0,0 -5,0,0,1"],pc311:["-5,5,0,1,0,0 -5,-5,2,2,0,1 -1,1,2,2,0,1 5,5,2,2,0,1 -4,-2,2,2,1,1 2,4,2,2,1,1","1,0,0,45 3,0,0,45 2,2,1,45 3,2,1,45 4,2,1,45 5,2,1,0 5,0,0,0 4,0,0,3 2,0,0,3 -1,0,0,45 -3,0,0,45 -2,2,1,45 -3,2,1,45 -4,2,1,45 -5,2,1,1 -5,0,0,1 -4,0,0,3 -2,0,0,3 0,0,0,3"],pc73:["-3,3,0,1,0,0 -3,-3,2,2,0,1 3,3,2,2,0,1 -2,2,2,2,1,1","-2,2,1,45 -3,2,1,1 -3,0,0,1 -2,0,0,3 -1,0,0,3 0,0,0,3 2,2,1,45 3,2,1,0 3,0,0,0 2,0,0,3 1,0,0,3"],pl5e:["-5,-5,0,3,-1,0 -4,4,0,1,0,0 -4,3,2,2,0,0 -4,2,3,3,0,0 -5,-4,4,4,-1,-1","-5,0,0,1 -5,0,-1,1 -5,1,-1,1 -5,2,-1,1 -5,3,-1,1 -5,4,-1,1 -4,4,-1,45 -3,0,0,3 -2,0,0,3 -1,0,0,3"],pl5d:["-5,4,0,1,0,0 -5,-5,0,4,1,1 -5,3,2,2,0,0 -5,2,3,3,0,0 -4,-4,4,4,1,1","-5,0,0,1 -5,0,1,1 -5,1,1,1 -5,2,1,1 -5,3,1,1 -5,4,1,1 -4,4,1,45 -3,0,0,3 -2,0,0,3 -1,0,0,3"],pl3e:["-2,-2,0,1,-1,0 -1,1,0,1,0,0 -2,-1,2,2,-1,-1","-2,0,0,1 -2,0,-1,1 -2,1,-1,1 -2,2,-1,1 -1,2,-1,45 0,0,0,3 1,0,0,3"],pl3d:["-2,1,0,1,0,0 -2,-2,0,2,1,1 -1,-1,2,2,1,1","-2,0,0,1 -2,0,1,1 -2,1,1,1 -2,2,1,1 -1,2,1,45 0,0,0,3 1,0,0,3"],n3:["0,0,-1,1,0,0","0,-1,0,0145 0,1,0,0145 0,0,0,45"],n33:["0,0,0,0,-2,0 0,0,1,2,0,0","0,0,0,0134 0,2,0,014 0,1,0,4 0,0,-2,013 0,0,-1,3"],kd:["0,1,-1,0,0,0","1,-1,0,45 0,-1,0,45","0,0,0,0 1,0,0,0"],kf:["0,1,0,0,0,1","0,0,1,23 1,0,1,23","0,0,0,0 1,0,0,0"],kt:["-1,1,-1,-1,0,0 0,0,0,0,0,0","0,-1,0,45 -1,-1,0,45 1,-1,0,45","0,0,0,0"],bor:["0,1,0,0,0,0","","0,0,0,2 1,0,0,2"],pa:["2,3,-2,-2,-2,2 1,1,-2,1,-1,-1 4,4,-2,-1,-1,1 1,1,-2,1,1,1 1,4,-1,1,-2,-2 0,2,-1,-1,0,0 1,4,-1,1,2,2 5,5,0,1,-1,1 0,1,0,0,0,0 5,5,1,1,-2,-2 0,0,1,1,0,0 5,5,1,1,2,2 6,6,2,2,-1,1","0,0,0,45 0,1,0,45 0,-1,0,45"],dgl:["0,0,-1,1,0,0 1,1,1,2,0,0 5,5,1,1,0,0 2,3,2,2,-1,1 4,4,2,2,0,0","0,0,0,45 0,1,0,45 0,-1,0,45"],bgt:["-1,1,-4,-2,0,0 -3,-2,-3,3,0,0 2,3,-3,3,0,0 -4,-4,-1,1,0,0 -1,-1,-1,-1,0,0 1,1,-1,-1,0,0 4,4,-1,1,0,0 -2,-2,-1,1,1,1 2,2,-1,1,1,1 -1,-1,1,4,0,0 1,1,1,4,0,0 0,0,2,4,0,0","2,0,1,0 -2,0,1,1 2,1,1,0 -2,1,1,1 2,-1,1,0 -2,-1,1,1"],bgb:["-2,-2,-1,1,-1,-1 2,2,-1,1,-1,-1","2,0,-1,0 -2,0,-1,1 2,1,-1,0 -2,1,-1,1 2,-1,-1,0 -2,-1,-1,1"],gui:["-7,7,0,0,0,0 -6,6,1,2,-1,-1 6,7,1,2,0,0 -6,6,1,2,1,1","-6,0,0,45 -7,0,0,45 7,0,0,45 6,0,0,45 7,1,0,45 7,2,0,45"],cre:["-6,7,0,1,0,0","0,0,0,45 1,0,0,45 -1,0,0,45 2,0,0,45 6,0,0,45 -5,0,0,45 -6,1,0,45"],atu:["0,8,-1,1,0,0 0,8,0,0,-1,-1 0,8,0,0,1,1","0,-1,0,45","1,-1,0,2"],atuh:["0,1,0,0,0,0","1,0,0,45","0,0,0,2"],irev:["-5,-3,0,3,0,0 -2,0,1,3,-3,3 -5,-3,1,3,-1,-1 -5,-3,1,3,1,1 -3,-3,2,2,-2,-2 -3,-3,2,2,2,2","-3,2,-2,1 -3,2,2,1 -3,0,0,45 -5,0,0,45","-4,0,0,2"],va11:["-5,5,0,0,0,0","-5,0,0,23 -4,0,0,45 -3,0,0,23 -2,0,0,45 -1,0,0,23 0,0,0,45 2,0,0,45 1,0,0,23 4,0,0,45 3,0,0,23 5,0,0,23"],va7:["-3,3,0,0,0,0","-3,0,0,23 -2,0,0,45 -1,0,0,23 0,0,0,45 2,0,0,45 1,0,0,23 3,0,0,23"],la35:["0,4,0,0,0,0 0,0,0,0,1,2","4,0,0,23 3,0,0,45 2,0,0,23 1,0,0,45 0,0,0,23 0,0,1,01 0,0,2,23"],n3p:["0,0,-1,1,0,0","0,0,0,01 0,-1,0,014 0,1,0,014"],c15:["0,0,-1,1,0,0","0,0,0,01 0,1,0,0 0,-1,0,0"],p32:["0,0,0,1,0,0","0,0,0,01 0,1,0,01"],a3:["0,0,0,0,-1,1 0,0,1,1,-1,-1","0,0,0,01","0,0,1,2"],a4:["0,0,0,0,0,1 0,0,1,1,-1,-1","0,0,0,01","0,0,1,2"],a5:["0,0,0,0,0,1 0,0,1,1,-1,0","0,0,0,01","0,0,1,2"],f2:["0,1,0,0,0,0","","0,0,0,1 1,0,0,1","0,0,0 1,0,0"],f3:["-1,1,0,0,0,0","0,0,0,23","-1,0,0,1 1,0,0,1","-1,0,0 0,0,0 1,0,0"],f4:["-1,2,0,0,0,0","1,0,0,23 0,0,0,23","-1,0,0,1 2,0,0,1","-1,0,0 0,0,0 1,0,0 2,0,0"],f5:["-2,2,0,0,0,0","-2,0,0,23 -1,0,0,23 0,0,0,23 1,0,0,23 2,0,0,23","","-2,0,0 -1,0,0 0,0,0 1,0,0 2,0,0"],f5x:["-2,2,0,0,0,0","1,0,0,23 0,0,0,23 -1,0,0,23","-2,0,0,1 2,0,0,1","-2,0,0 -1,0,0 0,0,0 1,0,0 2,0,0"],f7:["-3,3,0,0,0,0","-3,0,0,23 -2,0,0,23 -1,0,0,23 0,0,0,23 1,0,0,23 2,0,0,23 3,0,0,23","","-3,0,0 -2,0,0 -1,0,0 0,0,0 1,0,0 2,0,0 3,0,0"],fl3:["0,2,0,0,0,0 2,2,0,0,1,2","1,0,0,23 2,0,1,23","0,0,0,1 2,0,0,1 2,0,2,1","0,0,0 1,0,0 2,0,0 2,0,1 2,0,2"],ft5:["2,2,0,0,-2,2 0,1,0,0,0,0","0,0,0,23 2,0,1,23 2,0,0,23 2,0,-1,23 1,0,0,23","2,0,2,1 2,0,-2,1","0,0,0 1,0,0 2,0,-2 2,0,-1 2,0,0 2,0,1 2,0,2"],clip:["0,0,0,1,0,0","","0,0,0,2"],q25:["-2,2,0,0,0,0 -1,2,0,0,1,1","2,0,1,23 1,0,0,23 -2,0,0,23 0,0,0,23 -1,0,0,23","2,0,0,1"],j87:["0,0,0,0,-1,1 0,0,1,2,-1,-1 0,0,1,2,1,1","0,0,0,23 0,1,-1,5 0,2,-1,5 0,1,1,4 0,2,1,4","0,0,1,1 0,0,-1,1"],j57:["0,0,0,0,-1,0","","0,0,0,1"],dte:["-2,0,0,0,0,0","","0,0,0,1"],pl11e:["-5,-5,0,1,-1,0 -4,-1,0,1,0,0 0,1,1,1,0,0 -5,-4,2,2,-1,-1","-5,0,0,1 -5,0,-1,1 -5,1,-1,1 -5,2,-1,1 -4,2,-1,45 -3,0,0,3 -1,0,0,3 -2,0,0,3"],pl11d:["-5,-1,0,1,0,0 -5,-5,0,2,1,1 0,1,1,1,0,0 -4,-4,2,2,1,1","-5,0,0,1 -5,0,1,1 -5,1,1,1 -5,2,1,1 -4,2,1,45 -3,0,0,3 -1,0,0,3 -2,0,0,3"],pl7e:["-3,-3,0,1,-1,0 -2,1,0,1,0,0 2,2,1,1,0,0 -3,-2,2,2,-1,-1","-3,0,0,1 -3,0,-1,1 -3,1,-1,1 -3,2,-1,1 -2,2,-1,45 -1,0,0,3 1,0,0,3 0,0,0,3"],pl7d:["-3,1,0,1,0,0 -3,-3,0,2,1,1 2,2,1,1,0,0 -2,-2,2,2,1,1","-3,0,0,1 -3,0,1,1 -3,1,1,1 -3,2,1,1 -2,2,1,45 -1,0,0,3 1,0,0,3 0,0,0,3"],pv3e:["-3,-3,-2,-1,-2,-1 -3,-3,-1,-1,0,0 -2,-2,0,0,-3,0 -1,1,0,1,0,0 -1,2,1,1,-2,-1","0,0,0,45 1,0,0,45 -1,0,0,45"],pv3d:["-3,-3,-2,-1,1,2 -3,-3,-1,-1,0,0 -2,1,0,0,0,0 -2,-2,0,0,1,3 -1,1,1,1,0,2 2,2,1,1,1,2","0,0,0,45 1,0,0,45 -1,0,0,45"],cre7:["-3,3,0,0,0,0","3,0,0,23 -3,0,0,23","2,0,0,2 -2,0,0,2"],kg:["-1,1,-1,-1,0,1 0,0,0,0,0,0","0,0,0,45","1,-1,0,0 1,-1,1,0 -1,-1,0,0 -1,-1,1,0"],r11f:["0,0,0,0,0,0",""],mgt:["-1,1,-1,-1,0,0 -1,-1,0,0,0,1 1,1,0,0,0,1 -1,1,1,1,0,0","1,0,1,3 -1,0,1,3"],mgb:["-1,-1,0,0,-1,-1 1,1,0,0,-1,-1","1,0,-1,23 -1,0,-1,23"],r56f:["-1,1,-3,-3,-2,2 -2,-2,-3,3,-1,1 2,2,-3,3,-1,1 -2,-2,-2,-2,-2,-2 2,2,-2,-2,-2,-2 -3,-3,-2,2,-1,1 -1,1,-2,-2,-1,1 3,3,-2,2,-1,1 -2,-2,-2,-2,2,2 2,2,-2,-2,2,2 -3,-3,-1,1,-2,-2 3,3,-1,1,-2,-2 -1,1,-1,3,0,0 -3,-3,-1,1,2,2 3,3,-1,1,2,2 0,0,0,0,-1,-1 0,0,0,0,1,1 -2,-2,2,2,-2,-2 2,2,2,2,-2,-2 -1,1,2,3,-1,-1 -1,1,2,3,1,1 -2,-2,2,2,2,2 2,2,2,2,2,2 -1,1,3,3,-2,-2 -1,1,3,3,2,2","","","-3,-2,-1 -3,-2,0 -3,-2,1 -3,-1,-2 -3,-1,2 -3,0,-2 -3,0,2 -3,1,-2 -3,1,2 -3,2,-1 -3,2,0 -3,2,1 -2,-3,-1 -2,-3,0 -2,-3,1 -2,-2,-2 -2,-2,2 -2,-1,-1 -2,0,-1 -2,0,1 -2,1,-1 -2,2,-2 -2,2,2 -2,3,-1 -2,3,0 -2,3,1 -1,-3,-2 -1,-3,2 -1,-2,-1 -1,-1,0 -1,1,0 -1,2,-1 -1,3,-2 -1,3,2 0,-3,-2 0,-3,2 0,-2,-1 0,-2,1 0,0,-1 0,0,1 0,2,-1 0,2,1 0,3,-2 0,3,2 1,-3,-2 1,-3,2 1,-2,-1 1,-1,0 1,1,0 1,2,-1 1,3,-2 1,3,2 2,-3,-1 2,-3,0 2,-3,1 2,-2,-2 2,-2,2 2,-1,-1 2,0,-1 2,0,1 2,1,-1 2,2,-2 2,2,2 2,3,-1 2,3,0 2,3,1 3,-2,-1 3,-2,0 3,-2,1 3,-1,-2 3,-1,2 3,0,-2 3,0,2 3,1,-2 3,1,2 3,2,-1 3,2,0 3,2,1"],r43f:["-2,2,-2,-2,-1,1 -2,-1,-1,-1,-1,1 1,2,-1,-1,-1,1 0,0,-1,2,0,1 -2,-2,0,2,-1,1 2,2,0,2,-1,1 -1,-1,0,2,0,0 1,1,0,2,0,0 -1,-1,1,2,-1,-1 1,1,1,2,-1,-1 -1,-1,1,2,1,1 1,1,1,2,1,1 0,0,2,2,-1,-1","","","-2,-2,-1 -2,-2,0 -2,-2,1 -2,2,-1 -2,2,0 -2,2,1 -1,-1,-1 -1,-1,1 -1,1,-1 -1,1,1 0,-1,1 0,0,1 0,1,1 1,-1,-1 1,-1,1 1,1,-1 1,1,1 2,-2,-1 2,-2,0 2,-2,1 2,2,-1 2,2,0 2,2,1"],r30f:["0,0,-2,-2,-1,-1 0,0,-2,2,1,1 -1,-1,-1,-1,-1,1 1,1,-1,-1,-1,1 0,0,-1,1,0,0 -2,-2,0,0,-1,-1 2,2,0,0,-1,-1 -1,-1,0,1,0,0 1,1,0,1,0,0 -2,-2,0,0,1,1 2,2,0,0,1,1 -1,-1,1,1,-1,-1 1,1,1,1,-1,-1 -1,-1,1,1,1,1 1,1,1,1,1,1 0,0,2,2,-1,-1","","","-2,0,-1 -2,0,1 -1,-1,-1 -1,-1,0 -1,-1,1 -1,1,-1 -1,1,0 -1,1,1 0,-2,-1 0,-2,1 0,-1,1 0,0,1 0,1,1 0,2,-1 0,2,1 1,-1,-1 1,-1,0 1,-1,1 1,1,-1 1,1,0 1,1,1 2,0,-1 2,0,1"],r43a:["-1,1,-2,-2,-1,1 -2,-2,-1,1,-1,1 2,2,-1,1,-1,1 -1,1,-1,2,0,0 0,0,0,0,-1,-1 0,0,0,0,1,1 -1,1,2,2,-1,-1 -1,1,2,2,1,1","","","-2,-1,-1 -2,-1,0 -2,-1,1 -2,0,-1 -2,0,0 -2,0,1 -2,1,-1 -2,1,0 -2,1,1 -1,-2,-1 -1,-2,0 -1,-2,1 -1,-1,0 -1,1,0 -1,2,-1 -1,2,0 -1,2,1 0,-2,-1 0,-2,0 0,-2,1 0,0,-1 0,0,1 0,2,-1 0,2,0 0,2,1 1,-2,-1 1,-2,0 1,-2,1 1,-1,0 1,1,0 1,2,-1 1,2,0 1,2,1 2,-1,-1 2,-1,0 2,-1,1 2,0,-1 2,0,0 2,0,1 2,1,-1 2,1,0 2,1,1"],r62f:["-1,1,-4,-2,0,1 -2,2,-3,-3,-1,-1 -2,-2,-3,3,0,1 2,2,-3,3,0,1 -1,1,-3,-3,2,2 -3,-2,-2,-2,-1,-1 2,3,-2,-2,-1,-1 -3,-3,-2,2,0,1 3,3,-2,2,0,1 -2,-2,-2,-2,2,2 2,2,-2,-2,2,2 -3,-3,-1,2,-1,-1 3,3,-1,2,-1,-1 -4,-4,-1,1,0,1 -1,1,-1,4,0,0 4,4,-1,1,0,1 -1,-1,-1,-1,1,1 1,1,-1,-1,1,1 -3,-3,-1,1,2,2 3,3,-1,1,2,2 -1,-1,1,4,1,1 1,1,1,4,1,1 -2,-2,2,3,-1,-1 2,2,2,3,-1,-1 0,0,2,4,1,1 -2,-2,2,2,2,2 2,2,2,2,2,2 -1,1,3,3,-1,-1 -1,1,3,3,2,2","","","-4,-1,0 -4,-1,1 -4,0,0 -4,0,1 -4,1,0 -4,1,1 -3,-2,-1 -3,-1,-1 -3,-1,2 -3,0,-1 -3,0,2 -3,1,-1 -3,1,2 -3,2,-1 -2,-3,-1 -2,-2,-1 -2,-2,2 -2,2,-1 -2,2,2 -2,3,-1 -1,-4,0 -1,-4,1 -1,-3,-1 -1,-3,2 -1,-1,1 -1,1,1 -1,3,-1 -1,3,2 -1,4,0 -1,4,1 0,-4,0 0,-4,1 0,-3,-1 0,-3,2 0,3,-1 0,3,2 0,4,0 0,4,1 1,-4,0 1,-4,1 1,-3,-1 1,-3,2 1,-1,1 1,1,1 1,3,-1 1,3,2 1,4,0 1,4,1 2,-3,-1 2,-2,-1 2,-2,2 2,2,-1 2,2,2 2,3,-1 3,-2,-1 3,-1,-1 3,-1,2 3,0,-1 3,0,2 3,1,-1 3,1,2 3,2,-1 4,-1,0 4,-1,1 4,0,0 4,0,1 4,1,0 4,1,1"],r43g:["-1,1,-2,-2,-1,1 -2,-2,-2,2,0,0 2,2,-2,2,0,0 -2,-2,-1,1,-1,-1 2,2,-1,1,-1,-1 -1,1,-1,-1,0,1 -2,-2,-1,1,1,1 2,2,-1,1,1,1 -1,1,0,2,0,0 0,0,0,2,1,1 -1,-1,1,2,1,1 1,1,1,2,1,1 -1,1,2,2,-1,-1","","","-2,-2,0 -2,-1,-1 -2,-1,1 -2,0,-1 -2,0,1 -2,1,-1 -2,1,1 -2,2,0 -1,-2,-1 -1,-2,1 -1,-1,1 -1,1,1 -1,2,-1 -1,2,1 0,-2,-1 0,-2,1 0,-1,1 0,0,1 0,1,1 0,2,-1 0,2,1 1,-2,-1 1,-2,1 1,-1,1 1,1,1 1,2,-1 1,2,1 2,-2,0 2,-1,-1 2,-1,1 2,0,-1 2,0,1 2,1,-1 2,1,1 2,2,0"]};var ie=8,xi=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],be=(n,t,e,i,s,r)=>{let o=[];for(let a=n;a<=t;a++)for(let c=e;c<=i;c++)for(let l=s;l<=r;l++)o.push([a,c,l]);return o},u0=(n,t,e)=>be(-6,6,-6,6,t,e).filter(([i,s])=>Math.hypot(i,s)<=n/ie-.35),Ze=(n,t,e=()=>!0)=>{let i=new Set(n.map(String)),s=[];for(let r of n)for(let o of t){let a=xi[o];!i.has(String([r[0]+a[0],r[1]+a[1],r[2]+a[2]]))&&e(r,o)&&s.push([...r,o,"p"])}return s},ei={},Te=(n,t,e,i,s,r,o={})=>{ei[n]={id:n,n:t,kit:[].concat(e),cat:i,cel:s,enc:r,tomba:[0],sim:"z",g:s.length*.55,meio:0,...o}},De=["spike","ev3"],Be=(n,t,e,i,s={})=>{let[r,o,a,c]=l0[n],l=u=>u.split(" ").map(h=>h.split(",").map(Number));a&&(s.x=l(a)),c&&(s.fina=l(c)),Te(n,t,e,i,r.split(" ").flatMap(u=>be(...u.split(",").map(Number))),o.split(" ").filter(Boolean).flatMap(u=>{let[h,f,d,m]=u.split(",");return[...m.replace("e","")].map(M=>[+h,+f,+d,+M,m.endsWith("e")?"e":"p"])}),s)};for(let n of[3,5,7,9,11,13,15]){let t=(n-1)/2,e=be(-t,t,0,0,0,0);Te("v"+n,`Viga de ${n} furos`,De,"estrutura",e,Ze(e,[2,3]),{tomba:[0,1,4],cor:1,tipo:"viga",n1:n})}Be("l35","Viga em L 3\xD75",De,"estrutura",{tomba:[0,1,3,4,5],cor:1,tipo:"viga",sim:"y"});Be("l24","Viga em L 2\xD74",De,"estrutura",{tomba:[0,1,3,4,5],cor:1,tipo:"viga",sim:"y"});Be("q75","Moldura 5\xD77",De,"estrutura",{tomba:[0,1,4],cor:1,tipo:"moldura"});Be("q115","Moldura 5\xD711","ev3","estrutura",{tomba:[0,1,4],cor:1,tipo:"moldura"});Be("q117","Moldura 7\xD711","spike","estrutura",{tomba:[0,1,4],cor:1,tipo:"moldura"});Be("b33","Bloco de furos 3\xD73","spike","estrutura",{tomba:[0,1,4],cor:1,tipo:"bloco",g:4});Be("h35","Viga em H 3\xD75",De,"estrutura",{tomba:[0,1,4],cor:1,tipo:"moldura"});Be("c22","Conector de canto 2\xD72",De,"estrutura",{tomba:[0,1,3,4,5],cor:1,tipo:"canto",sim:"y",g:1.4});Be("t1","Espa\xE7ador de 8 mm",De,"estrutura",{tomba:[0,1,4],tipo:"tubo",g:.4});Be("t2","Espa\xE7ador de 16 mm",De,"estrutura",{tomba:[0,1,4],tipo:"tubo",g:.6,passa:[[0,0,0,1],[0,1,0,1]]});var yo=[0,1,3,4,5];Be("v2","Viga de 2 furos","ev3","estrutura",{tomba:[0,1,4],cor:1,tipo:"viga",g:1});Be("vx2","Viga de 2 furos com furo em cruz",De,"estrutura",{tomba:[0,1,4],cor:1,tipo:"viga",sim:"y",g:1});Be("vt3","Viga em T 3\xD73",De,"estrutura",{tomba:yo,cor:1,tipo:"viga",sim:"y"});Be("d44","Viga dobrada 4\xD74","spike","estrutura",{tomba:yo,cor:1,tipo:"viga",sim:"y"});Be("d73","Viga dobrada 7\xD73","spike","estrutura",{tomba:yo,cor:1,tipo:"viga",sim:"y"});Be("d64","Viga dobrada 6\xD74","ev3","estrutura",{tomba:yo,cor:1,tipo:"viga",sim:"y"});Be("d37","Viga dobrada dupla 3\xD77",De,"estrutura",{tomba:yo,cor:1,tipo:"viga",sim:"y"});Be("q1115","Moldura 11\xD715","spike","estrutura",{tomba:[0,1,4],cor:1,tipo:"moldura"});var vi=[0,1,2,3,4,5];Be("k2","Bloco cruzado 1\xD72",De,"estrutura",{tomba:vi,ck:[7,6],tipo:"bloco",g:1});Be("k3","Bloco cruzado 1\xD73, dois eixos",De,"estrutura",{tomba:vi,ck:[5,7],tipo:"bloco",g:1.5});Be("k3p","Bloco cruzado 1\xD73, dois pinos",De,"estrutura",{tomba:vi,ck:[4,6],tipo:"bloco",g:1.5});Be("kx","Conector de dois eixos",De,"estrutura",{tomba:vi,tipo:"bloco",sim:"x",g:1});Be("a1","Conector de eixo e pino n\xBA 1",De,"estrutura",{tomba:vi,ck:[6,7],tipo:"bloco",sim:"x",g:1});Be("a2","Conector de eixo e pino n\xBA 2, 180\xB0",De,"estrutura",{tomba:vi,tipo:"bloco",g:1.4});Be("a6","Conector de eixo e pino n\xBA 6, 90\xB0",De,"estrutura",{tomba:vi,ck:[0,7],tipo:"bloco",sim:"x",g:1.4});var Sr=(n,t,e,i,s)=>Be(n,t,e,"estrutura",{tomba:yo,cor:1,tipo:"painel",sim:"x",g:i,...s});Sr("p311","Painel 3\xD711","spike",7.5);Sr("pc311","Painel curvo 3\xD711",De,8.5);Sr("pc73","Painel curvo 3\xD77","spike",4.4);Sr("pl5e","Painel lateral 5\xD711, esquerdo","ev3",6.5,{sim:"z",outro:"pl5d"});Sr("pl5d","Painel lateral 5\xD711, direito","ev3",6.5,{sim:"z",outro:"pl5e"});Sr("pl3e","Painel lateral 3\xD75, esquerdo","ev3",2.6,{sim:"z",outro:"pl3d"});Sr("pl3d","Painel lateral 3\xD75, direito","ev3",2.6,{sim:"z",outro:"pl3e"});{let n=be(-9,9,0,0,-5,5),t=(e,i)=>Math.abs(i)===5?e%2:Math.abs(e)===9?i%2:1;Te("p1119","Placa 11\xD719","spike","estrutura",n,[...Ze(n,[2,3],([e,,i])=>!!t(e,i)),...Ze(n,[0,1,4,5],([e,,i],s)=>(s<2?i:e)%2===0&&!(Math.abs(e)===9&&Math.abs(i)===5))],{tomba:[0,1,4],cor:1,tipo:"placa",des:1,g:62})}Be("n3","Conector de 3 furos com 4 pinos",De,"estrutura",{tomba:vi,tipo:"bloco",sim:"z",g:1.6});Be("n33","Conector em L 3\xD73 com 4 pinos",De,"estrutura",{tomba:vi,tipo:"bloco",sim:"x",g:2.4});Be("kd","Bloco cruzado 2\xD72",De,"estrutura",{tomba:vi,ck:[4,6],tipo:"bloco",g:1});Be("kf","Bloco cruzado 2\xD72 com v\xE3o",De,"estrutura",{tomba:vi,ck:[6,7],tipo:"bloco",sim:"y",g:1.1});Be("kt","Bloco cruzado de 3 furos",De,"estrutura",{tomba:vi,ck:[7,6],tipo:"bloco",g:1.4});Be("bor","Conector de borracha",De,"estrutura",{tomba:vi,tipo:"bloco",sim:"y",g:.8});for(let n of[1,2,3,4,6]){let t=be(0,0,0,n-1,0,0);Te("e"+n,`Espa\xE7ador de ${n*ie} mm`,"ard","estrutura",t,[[0,n-1,0,2,"p"],[0,0,0,3,"p"]],{tomba:[0,1,4],tipo:"espaco",n1:n,g:n,passa:Array.from({length:n},(e,i)=>[0,i,0,1])})}for(let[n,t,e,i]of[["ch","Chassi grande",19,11],["ch2","Chassi curto",13,11],["ch3","Placa pequena",9,5],["ch4","Placa quadrada",9,9],["ch5","Placa comprida",15,5]]){let s=(e-1)/2,r=(i-1)/2,o=be(-s,s,0,0,-r,r);Te(n,t,"ard","estrutura",o,Ze(o,[2,3]),{cor:1,tipo:"chassi",g:e*i*.28})}var Ia=[0,1,3,2,4,5];Be("hub","Hub do SPIKE Prime","spike","central",{tipo:"hub",cerebro:1,giro:1,g:165,unico:2,tomba:Ia});Be("ev3","Bloco EV3","ev3","central",{tipo:"ev3",cerebro:1,g:275,unico:2,tomba:Ia});{let n=be(-4,4,0,1,-3,3);Te("uno","Arduino Uno","ard","central",n,Ze(n,[3]),{tipo:"uno",cerebro:1,g:25,unico:1,tomba:Ia})}{let n=be(-6,6,0,1,-3,3);Te("mega","Arduino Mega","ard","central",n,Ze(n,[3]),{tipo:"uno",mega:1,cerebro:1,g:37,unico:1,tomba:Ia})}{let n=be(-2,2,0,2,-2,2);Te("l298","Ponte H L298N","ard","central",n,Ze(n,[3]),{tipo:"l298",g:26,unico:1,tomba:[0,2]})}for(let[n,t,e]of[["tb","Driver TB6612FNG",3],["drv","Driver DRV8833",3],["mx","Mini ponte H MX1508",5]]){let i=be(-1,1,0,1,-1,1);Te(n,t,"ard","central",i,Ze(i,[3]),{tipo:n,ponte:1,g:e,unico:1})}ei.l298.ponte=1;{let n=be(-4,4,0,2,-2,2);Te("pilha","Suporte com 2 pilhas 18650","ard","central",n,Ze(n,[2,3]),{tipo:"pilha",g:105,unico:1,tomba:[0,2]})}{let n=be(-3,3,0,0,-2,2);Te("proto","Protoboard mini","ard","central",n,Ze(n,[3]),{tipo:"proto",g:14,unico:1})}{let n=be(-2,2,0,1,-1,1);Te("tca","Multiplexador I2C TCA9548A","ard","central",n,Ze(n,[3]),{tipo:"tca",g:4,unico:1})}{let n=be(-4,4,0,1,-1,1);Te("pca","Placa para 16 servos PCA9685","ard","central",n,Ze(n,[3]),{tipo:"pca",g:9,unico:1})}{let n=be(-5,5,0,1,-2,2);Te("lcd","Tela LCD 16\xD72 I2C","ard","central",n,Ze(n,[3]),{tipo:"lcd",g:35,unico:1})}Te("led","LED com resistor","ard","central",be(0,0,0,1,0,0),[[0,0,0,3,"p"]],{tipo:"led",cor:1,cs:[4,3,0,1,5,8],g:.6,sai:1});{let n=be(-1,1,0,1,0,0);Te("rgb","LED RGB","ard","central",n,Ze(n,[3]),{tipo:"rgb",g:2,sai:1})}{let n=be(-1,1,0,1,-1,1);Te("bz","Buzzer","ard","central",n,Ze(n,[3]),{tipo:"bz",g:3,unico:1,sai:1})}{let n=be(-5,5,0,1,-3,3);for(let[t,e,i]of[["rpi","Raspberry Pi 4",1],["rpi5","Raspberry Pi 5",2]])Te(t,e,["ard","spike"],"central",n,Ze(n,[3]),{tipo:t,pi:i,camera:1,g:46,unico:1,tomba:Ia})}{let n=be(-6,6,0,1,-3,3);Te("pb","Power bank",["ard","spike"],"central",n,Ze(n,[2,3]),{tipo:"powerbank",camera:1,g:130,unico:1})}var Ii=[0,2,1,3,4,5];Be("mm","Motor m\xE9dio","spike","motores",{tipo:"motor",porta:"m",sim:"y",g:50,tomba:Ii,rpm:185,T:18,x:[[0,0,-1,2],[0,0,0,2],[0,0,1,2],[0,0,2,2]]});Be("mg","Motor grande","spike","motores",{tipo:"motor",porta:"m",sim:"y",g:73,tomba:Ii,rpm:175,T:25,x:[[0,0,-1,2],[0,0,0,2],[0,0,1,2],[0,0,2,2]]});Be("ml","Motor grande EV3","ev3","motores",{tipo:"motorev3",porta:"m",g:82,tomba:Ii,rpm:170,T:40,x:[[0,0,-1,2],[0,0,0,2],[0,0,1,2]]});Be("mme","Motor m\xE9dio EV3","ev3","motores",{tipo:"motorev3",porta:"m",sim:"x",g:39,tomba:Ii,rpm:250,T:12,x:[[0,0,-1,2],[0,0,0,2]]});{let n=be(-7,1,-1,1,-1,1);Te("tt","Motor TT amarelo","ard","motores",n,[...Ze(n,[2,3],([t])=>t<-1),[0,0,1,4,"e"],[0,0,-1,5,"e"]],{tipo:"motortt",porta:"m",g:30,tomba:Ii,rpm:190,T:8})}{let n=be(-2,1,0,1,-3,0);Te("sv","Micro servo SG90","ard","motores",n,[...Ze(n,[2]),[0,0,0,4,"e"]],{tipo:"servo",sim:"x",porta:"s",g:14,tomba:Ii,rpm:70,T:17})}{let n=[...be(0,13,0,0,0,0),...be(13,13,0,0,-11,-1),...be(6,13,0,0,-12,-12)];Te("ga","Garra para servo","ard","motores",n,[[0,0,0,5,"e"]],{tipo:"gaiola",sim:"y",eixo:1,cor:1,g:16,tomba:[4,0,5,2]})}var Kn=(n,t,e,i,s,r,o,a,c,l)=>{let u=u0(a*ie+2.8,-o,o),h=[];if(c)for(let f of[-o-1,o+1])h.push(...u0(a*ie+2.8,f,f).filter(([d,m])=>Math.hypot(d,m)>c));u.push(...h),l.length<2&&u.push([0,0,-o-1]),Te(n,t,e,"motores",u,l,{tipo:"roda",roda:i,larg:s,sim:"x",g:r,mat:"borracha",...h.length?{fina:h}:{},...l.length>1&&e!=="ard"?{x:[[0,0,0,2]]}:{}})},Pi=n=>[[0,0,n,4,"e"],[0,0,-n,5,"e"]],ou=[[0,0,-2,5,"e"]];Kn("r56","Roda de 56 mm","spike",56,14,12,0,3.2,2.6,Pi(0));Kn("r88","Roda de 88 mm","spike",88,14,26,0,5.4,4.6,Pi(0));Kn("r30","Roda de 30 mm",De,30.4,4,4,0,1.6,0,Pi(0));Kn("r24","Roda de 24 mm","spike",23.7,7,2.6,0,1.3,0,Pi(0));Kn("r56e","Roda de 56 mm com eixo","ev3",56,28,24,1,3.2,2.6,ou);Kn("r43","Roda de 43 mm com eixo","ev3",43.2,26,16,1,2.9,0,ou);Kn("r68","Roda de 68 mm com eixo","ev3",68.8,36,38,2,4,0,[[0,0,-3,5,"e"]]);Kn("r65","Roda de 65 mm","ard",65,26,30,1,3.7125,0,Pi(1));Kn("rd","Roda dentada da esteira","ev3",44,40,9,2,2.7,0,Pi(2));Object.assign(ei.rd,{dente:1,mat:"plastico",eng:{z:10,r:2.75,tp:"est"},x:[-2,-1,0,1,2].map(n=>[0,0,n,2])});Kn("rsi","Roda de 56 mm com silicone",De,56,16,20,0,3.2,2.6,Pi(0));Kn("rpl","Roda de 56 mm de pl\xE1stico liso",De,56,14,11,0,3.2,2.6,Pi(0));Kn("rse","Roda de 56 mm com silicone e eixo",De,56,24,30,1,3.2,2.6,ou);Kn("rpe","Roda de 56 mm de pl\xE1stico com eixo",De,56,20,18,1,3.2,2.6,ou);Kn("rsa","Roda de 65 mm com silicone","ard",65,26,38,1,3.7125,0,Pi(1));Kn("rpa","Roda de 65 mm de pl\xE1stico liso","ard",65,20,22,1,3.7125,0,Pi(1));for(let[n,t,e]of[["rsi","silicone","rsil"],["rpl","plastico","rplas"],["rse","silicone","rsil"],["rpe","plastico","rplas"],["rsa","silicone","rsil"],["rpa","plastico","rplas"]])Object.assign(ei[n],{mat:t,mod:e,des:1,equipe:1,x:[[0,0,0,2]]});for(let n of["rsa","rpa","rse","rpe"])delete ei[n].x;Be("bola","Apoio com bola","spike","motores",{tipo:"bola",apoio:1,g:9});Be("bolae","Apoio com bola","ev3","motores",{tipo:"bola",apoio:1,g:26});{let n=be(-1,1,0,4,-1,1);Te("boba","Roda boba","ard","motores",n,Ze(n,[2]),{tipo:"boba",apoio:1,g:18,n1:5})}var zi=[0,1,4];for(let[n,t,...e]of[[2,De,4,4],[3,De,0,6],[4,De,7,7],[5,De,6,6],[6,De,4,7],[7,De,0,6],[8,De,7,7],[9,De,6,6],[10,"ev3",7,7],[11,"spike",0,0],[12,De,4,7]]){let i=-Math.ceil(n/2)+1;Te("x"+n,`Eixo de ${n} furos`,t,"mecanica",be(0,0,0,0,i,i+n-1),[],{tomba:zi,sim:"x",tipo:"eixo",fio:1,n1:n,g:n*.18,ck:e})}for(let[n,...t]of[[4,7,7],[5,6,6],[8,7,7]]){let e=-Math.ceil(n/2)+1;Te(`x${n}b`,`Eixo de ${n} furos com batente`,De,"mecanica",be(0,0,0,0,e,e+n-1),[],{tomba:[...zi,5],sim:"x",tipo:"eixo",fio:1,n1:n,g:n*.18+.1,ck:t})}Te("bu","Bucha",De,"mecanica",[[0,0,0]],[],{tomba:zi,sim:"x",tipo:"bucha",g:.3,x:[[0,0,0,2]]});Te("lu","Luva que une dois eixos",De,"mecanica",be(0,0,0,0,0,1),[],{tomba:zi,sim:"x",tipo:"bucha",g:.6,ck:[5,4],x:[[0,0,0,2],[0,0,1,2]]});var Q_=n=>n/16,Pa=(...n)=>[[0,0,0],...n].map(([t,e])=>[t,e,0,2]),Di=(n,t,e,i,s={})=>{let r=s.r||Q_(i),o=Math.ceil(r),a=be(-o,o,-o,o,0,s.w||0).filter(([c,l])=>!c&&!l||!s.w&&Math.hypot(Math.max(0,Math.abs(c)-.5),Math.max(0,Math.abs(l)-.5))<r-.2);Te(n,t,e,"mecanica",a,s.enc||[],{tomba:zi,sim:"x",tipo:"eng",g:i*.12,x:Pa(),...s,eng:{z:i,r,tp:s.tp||"reta"}})},au="dupla",ty=[[1,0],[-1,0],[0,1],[0,-1]];Di("g8","Engrenagem de 8 dentes","ev3",8);Di("g12","Engrenagem de 12 dentes",De,12,{tp:au});Di("g12c","Engrenagem c\xF4nica de 12 dentes",De,12,{tp:"conica",tomba:[...zi,5],sim:"x"});Di("g16","Engrenagem de 16 dentes","ev3",16);Di("g20","Engrenagem de 20 dentes",De,20,{tp:au,ck:[9,7]});Di("g24","Engrenagem de 24 dentes","ev3",24);Di("g28","Engrenagem de 28 dentes","spike",28,{tp:au,des:1,ck:[6,6]});Di("g36","Engrenagem de 36 dentes",De,36,{tp:au,x:Pa([0,1],[0,-1]),enc:[1,-1].flatMap(n=>[[n,0,0,4,"p"],[n,0,0,5,"p"]])});Di("g40","Engrenagem de 40 dentes","ev3",40,{x:Pa(...ty)});Di("gn","Engrenagem de 4 pontas","ev3",4,{tp:"no",r:1});Di("gs","Rosca sem fim","ev3",1,{tp:"fim",r:.5,w:1,x:[[0,0,0,2],[0,0,1,2]],g:1.2});for(let n of[5,7,9,13,17]){let t=(n-1)/2,e=be(-t,t,0,0,0,0);Te("br"+n,`Barra furada de ${n*ie} mm`,"ard","estrutura",e,Ze(e,[2,3]),{tomba:[0,1,4],cor:1,tipo:"barra",n1:n,g:n*.8})}{let n=[...be(0,2,0,0,-1,1),...be(0,0,1,2,-1,1)];Te("esq","Cantoneira de 90\xB0","ard","estrutura",n,[...Ze(n,[2,3],([t,e])=>!e&&t>0),...Ze(n,[0,1],([,t])=>t>0)],{tomba:[0,1,2,3,4,5],tipo:"cantoneira",g:7})}{let n=[...be(0,2,0,0,-2,2),...be(0,0,1,2,-2,2)];Te("esl","Cantoneira larga de 90\xB0","ard","estrutura",n,[...Ze(n,[2,3],([t,e])=>!e&&t>0),...Ze(n,[0,1],([,t])=>t>0)],{tomba:[0,1,2,3,4,5],tipo:"cantoneira",g:12})}{let n=be(-4,1,-1,1,-5,0);Te("svg","Servo grande MG996R","ard","motores",n,[...Ze(n,[2]),[0,0,0,4,"e"]],{tipo:"servog",sim:"x",porta:"s",g:55,tomba:Ii,rpm:59,T:92})}{let n=be(-2,1,0,1,-3,0);Te("svm","Micro servo de metal MG90S","ard","motores",n,[...Ze(n,[2]),[0,0,0,4,"e"]],{tipo:"servo",metal:1,sim:"x",porta:"s",g:19,tomba:Ii,rpm:95,T:18})}{let n=be(-4,1,-1,1,-5,0);Te("svc","Servo de giro cont\xEDnuo","ard","motores",n,[...Ze(n,[2]),[0,0,0,4,"e"]],{tipo:"servog",gira:1,cont:1,sim:"x",porta:"s",g:52,tomba:Ii,rpm:55,T:29})}{let n=(t,e,i,s)=>Te(t,e,"ard","garra",i,[[0,0,0,5,"e"],...i.filter(r=>r[0]||r[1]).flatMap(([r,o])=>[[r,o,0,4,"p"],[r,o,0,5,"p"]])],{tipo:"horn",sim:"y",eixo:1,g:s,tomba:[4,0,5,2,1,3]});n("bs1","Bra\xE7o simples para servo",be(0,2,0,0,0,0),1),n("bs2","Bra\xE7o duplo para servo",be(-2,2,0,0,0,0),1.2),n("bs4","Bra\xE7o em cruz para servo",[...be(-2,2,0,0,0,0),[0,1,0],[0,2,0],[0,-1,0],[0,-2,0]],1.6)}{let n=be(-1,1,0,0,-3,0);Te("n20","Motor N20 com suporte","ard","motores",n,[...Ze(n,[2,3],([t])=>t),[0,0,0,4,"e"]],{tipo:"motorn20",sim:"y",porta:"m",g:14,tomba:Ii,rpm:200,T:9})}{let n=be(-1,1,-1,1,-6,0);Te("jga","Motor JGA25 com redu\xE7\xE3o de metal","ard","motores",n,[...Ze(n,[2,3],([t])=>t),[0,0,0,4,"e"]],{tipo:"motorjga",sim:"y",porta:"m",g:99,tomba:Ii,rpm:190,T:39})}{let n=be(-1,1,-1,1,-7,0);Te("jgae","Motor JGA25 com encoder","ard","motores",n,[...Ze(n,[2,3],([t,,e])=>t&&e>-7),[0,0,0,4,"e"]],{tipo:"motorjga",sim:"y",porta:"m",enc_:1,g:105,tomba:Ii,rpm:190,T:39})}{let n=be(-1,1,0,0,-4,0);Te("n20e","Motor N20 com encoder","ard","motores",n,[...Ze(n,[2,3],([t,,e])=>t&&e>-4),[0,0,0,4,"e"]],{tipo:"motorn20",sim:"y",porta:"m",enc_:1,g:17,tomba:Ii,rpm:200,T:9})}Kn("r32a","Roda de 32 mm para N20","ard",32,7,4,0,1.75,0,Pi(0));Kn("r80","Roda de 80 mm","ard",80,10,20,0,4.7,0,Pi(0));Kn("r43a","Roda de 43 mm para N20","ard",43,19,11,1,2.35,0,Pi(1));{let n=be(-1,1,0,2,-1,1);Te("esf","Esfera de apoio","ard","motores",n,Ze(n,[2]),{tipo:"esfera",apoio:1,g:14})}for(let n of[2,3,4,5,6,8]){let t=-Math.ceil(n/2)+1,e=t+n-1;Te("y"+n,`Eixo de metal de ${n*ie} mm`,"ard","mecanica",be(0,0,0,0,t,e),[[0,0,e,4,"e"],[0,0,t,5,"e"]],{tomba:zi,sim:"x",tipo:"eixo",fio:1,n1:n,g:n*1.2})}Te("yb","Anel com parafuso","ard","mecanica",[[0,0,0]],[],{tomba:zi,sim:"x",tipo:"bucha",g:2,x:Pa()});for(let n of[8,12,16,20,24,32,40])Di("h"+n,`Engrenagem impressa de ${n} dentes`,"ard",n,{enc:[[0,0,0,4,"e"],[0,0,0,5,"e"]],eixo:1,cor:1,tipo:"engi"});{let n=[...be(1,6,0,0,0,0),[6,1,0],[7,1,0],[7,2,0]],t=[[0,0,0,4,"e"],[0,0,0,5,"e"],...[2,4].flatMap(r=>[[r,0,0,4,"p"],[r,0,0,5,"p"]])],e={eixo:1,cor:1,dedo:1,sim:"z",tomba:[0,1,2,3,4,5],x:Pa(),g:9},i=be(-1,1,-1,1,0,0),s=new Set(i.map(String));Te("dg","Dedo de garra com 16 dentes","ard","mecanica",[...i,...n.filter(r=>!s.has(String(r)))],t,{...e,tipo:"dedo",eng:{z:16,r:1,tp:"reta"}}),Te("dd","Dedo de garra liso","ard","mecanica",[[0,0,0],...n],t,{...e,tipo:"dedo"})}{let n=(i,s,r,o)=>{Be(i,s,De,"garra",{tomba:vi,equipe:1,arq:"mais",g:r,...o})},t=(i,...s)=>ei[i].enc.push(...s),e=(i,s,r)=>Array.from({length:s-i+1},(o,a)=>[i+a,0,0,r,"d"]);n("dgl","Dedo de garra",3,{cor:1,tipo:"dedo",sim:"z"}),n("pa","P\xE1",9,{cor:1,tipo:"pa",sim:"z",cs:[0]}),n("bgb","Base que gira: parte de baixo",8,{tipo:"base",sim:"y"}),n("bgt","Base que gira: parte de cima, 60 dentes",11,{tipo:"base",sim:"y",eng:{z:60,r:3.75,tp:"dupla",o:[0,0,0]}}),t("bgb",[0,0,-1,4,"g"]),t("bgt",[0,0,0,5,"g"]),n("gui","Guia da cremalheira",13,{tipo:"guia",sim:"z"}),n("cre","Cremalheira",10,{tipo:"cremalheira",sim:"z",eng:{z:32,r:0,tp:"crem",o:[0,1.25,0],i:-5.5,f:6.5}}),t("gui",...e(-6,5,2)),t("cre",...e(-6,7,3)),n("atu","Atuador linear",14,{tipo:"atuador",sim:"z",passa:[[0,0,0,0]],fuso:{o:[0,0,0],p:40/26.8,curso:40}}),n("atuh","Haste do atuador",4,{tipo:"atuador",sim:"z"}),t("atu",[8,0,0,0,"d"]),t("atuh",[0,0,0,1,"d"])}{let n=(r,o,a,c,l={})=>{Be(r,o,De,a,{tomba:vi,equipe:1,ext:1,arq:"studio",g:c,...l});let u=ei[r],h=(d,m)=>d.map(M=>M.map((g,p)=>p===m?-g+0:g).join()).sort().join("|"),f=(d,m)=>d.map(M=>[...M.slice(0,3).map((g,p)=>p===m?-g+0:g),m>=0&&M[3]>>1===m?M[3]^1:M[3],M[4]].join()).sort().join("|");l.sim||(u.sim="zyx".split("").find(d=>{let m="xyz".indexOf(d);return h(u.cel,m)===h(u.cel,-1)&&f(u.enc,m)===f(u.enc,-1)&&h((u.x||[]).map(M=>M.slice(0,3)),m)===h((u.x||[]).map(M=>M.slice(0,3)),-1)}))},t="estrutura",e={cor:1};n("va11","Viga de 11 furos alternados",t,2.8,e),n("va7","Viga de 7 furos alternados",t,1.8,e),n("la35","Viga em L 3\xD75 de furos alternados",t,1.8,e),n("n3p","Conector de 3 furos com 2 pinos",t,1.3),n("c15","Conector de 1 furo com 2 pinos",t,1.2),n("p32","Pino duplo com furo em cruz",t,1.1),n("a3","Conector de eixo e pino n\xBA 3, 157,5\xB0",t,1.4,{ck:[0,7]}),n("a4","Conector de eixo e pino n\xBA 4, 135\xB0",t,1.4,{ck:[0,7]}),n("a5","Conector de eixo e pino n\xBA 5, 112,5\xB0",t,1.4,{ck:[0,7]});for(let r of[2,3,4,5,7])n("f"+r,`Viga fina de ${r} furos`,t,r*.22,e);n("f5x","Viga fina de 5 furos com pontas em cruz",t,1.1,e),n("fl3","Viga fina em L 3\xD73",t,1,e),n("ft5","Viga fina em tri\xE2ngulo 5\xD73",t,1.3,e),n("clip","Presilha de cabo",t,.5,e),n("q25","Viga em quarto de elipse 2\xD75",t,2.4,e),n("j87","Junta dupla com furos em cruz",t,1.9),n("j57","Cubo com tr\xEAs eixos",t,.8),n("kg","Garfo com furo e dois eixos",t,1.4,e),n("dte","Dente 1\xD73",t,.7,e);for(let[r,o]of[["e","esquerdo"],["d","direito"]]){let a={...e,sim:"z"},c=r==="e"?"d":"e";n("pl11"+r,`Painel lateral 3\xD711, ${o}`,t,5,{...a,outro:"pl11"+c}),n("pl7"+r,`Painel lateral 3\xD77, ${o}`,t,3.4,{...a,outro:"pl7"+c}),n("pv3"+r,`Viga de 3 furos com painel, lado ${o}`,t,4,{...a,outro:"pv3"+c})}n("cre7","Cremalheira 1\xD77","mecanica",2.6,{eng:{z:17,r:0,tp:"crem",o:[0,.5,0],i:-3.5,f:3.5}}),n("mgb","Mesa girat\xF3ria pequena: parte de baixo","mecanica",2.4),n("mgt","Mesa girat\xF3ria pequena: parte de cima, 28 dentes","mecanica",2.6,{eng:{z:28,r:1.75,tp:"dupla",o:[0,0,0]}}),ei.mgb.enc.push([-1,0,-1,4,"g"],[1,0,-1,4,"g"]),ei.mgt.enc.push([-1,0,0,5,"g"],[1,0,0,5,"g"]);for(let[r,o,a,c,l]of[["r56f","Roda de 56 mm aberta",56,28,23],["r43f","Roda de 43 mm aberta",43.2,22,14],["r30f","Aro 30 da esteira de borracha",30.4,20,8],["r43a","Aro 43 da esteira de borracha",43.2,26,11],["r62f","Roda de 62 mm",62.4,20,25],["r43g","Roda de 43 mm estreita",43.2,14,11]]){n(r,o,"motores",l,{tomba:[0],tipo:"roda",roda:a,larg:c,mat:"borracha",sim:"x"});let u=ei[r].cel.filter(d=>!d[0]&&!d[1]).map(d=>d[2]),h=Math.min(...u),f=Math.max(...u);ei[r].x=u.sort((d,m)=>d-m).map(d=>[0,0,d,2]),ei[r].enc.push([0,0,f,4,"e"],[0,0,h,5,"e"])}for(let r of["r30f","r43a"])Object.assign(ei[r],{mat:"plastico",aro:ei[r].roda});n("r11f","Roda de 11 mm","motores",.5,{tomba:[0],tipo:"roda",roda:11.2,larg:8,mat:"plastico",sim:"x",passa:[[0,0,0,2]]});let i={kit:De,equipe:1,ext:1,arq:"studio"},s=(r,o)=>Object.assign(ei[r],i,o);Te("mb","Meia bucha",De,"mecanica",[[0,0,0]],[],{tomba:zi,sim:"x",tipo:"bucha",g:.15,x:[[0,0,0,2]],fina:[[0,0,0]]}),s("mb"),Te("x55","Eixo de 5,5 furos com batente",De,"mecanica",be(0,0,0,0,-2,2),[],{tomba:[...zi,5],sim:"x",tipo:"eixo",fio:1,n1:5,g:1.1,ck:[6,6]}),s("x55"),Te("lu3","Luva de 3 furos que une dois eixos",De,"mecanica",be(0,0,0,0,-1,1),[],{tomba:zi,sim:"x",tipo:"bucha",g:.9,cor:1,x:[-1,0,1].map(r=>[0,0,r,2])}),s("lu3"),Di("g20c","Engrenagem c\xF4nica de 20 dentes",De,20,{tp:"conica",tomba:[...zi,5]}),s("g20c")}var h0=[0,4,5,1,3];Be("cs","Sensor de cor","spike","sensores",{tipo:"cor",olho:[0,0,0,3],porta:"c",g:10,tomba:h0});Be("ce","Sensor de cor EV3","ev3","sensores",{tipo:"corev3",olho:[0,0,0,3],porta:"c",g:12,tomba:h0});{let n=be(-1,1,0,1,-1,1);Te("tcrt","Sensor de linha TCRT5000","ard","sensores",n,Ze(n,[2]),{tipo:"tcrt",olho:[0,0,0,3],porta:"c",g:4,tomba:[0,4,5]}),Te("tcs","Sensor de cor TCS230","ard","sensores",n,Ze(n,[2]),{tipo:"tcs",olho:[0,0,0,3],porta:"c",g:4,colorido:1,tomba:[0,4,5]}),Te("tcs3","Sensor de cor TCS34725","ard","sensores",n,Ze(n,[2]),{tipo:"tcs3",olho:[0,0,0,3],porta:"c",g:3,colorido:1,tomba:[0,4,5]})}var Da=[0,1,2,3,4,5];Be("ds","Sensor de dist\xE2ncia","spike","sensores",{tipo:"dist",olho:[0,0,0,0],porta:"d",g:15,tomba:Da});Be("de","Sensor ultrass\xF4nico EV3","ev3","sensores",{tipo:"distev3",olho:[0,2,0,0],porta:"d",g:20,tomba:Da});Be("irev","Sensor infravermelho EV3","ev3","sensores",{tipo:"infra",olho:[0,2,0,0],porta:"d",infra:1,g:14,tomba:Da});{let n=be(-1,0,0,2,-2,2);Te("hc","Sensor ultrass\xF4nico HC-SR04","ard","sensores",n,Ze(n,[1,3],([t,e],i)=>i===1?e===0:t===-1),{tipo:"hc",olho:[0,1,0,0],porta:"d",g:9,tomba:[0,4,5]})}{let n=be(-1,0,0,1,-1,1);Te("vl","Sensor laser VL53L0X","ard","sensores",n,Ze(n,[1,3],([t,e],i)=>i===1?e===0:t===-1),{tipo:"vl",olho:[0,1,0,0],porta:"d",g:2,tomba:[0,4,5]})}Be("fs","Sensor de for\xE7a","spike","sensores",{tipo:"forca",olho:[0,0,0,0],porta:"t",g:12,tomba:Da});Be("te","Sensor de toque EV3","ev3","sensores",{tipo:"toque",olho:[0,2,0,0],porta:"t",g:12,tomba:Da});{let n=be(-1,0,0,0,-1,1);Te("fc","Chave de toque","ard","sensores",n,Ze(n,[2,3],([t])=>t===-1),{tipo:"chave",olho:[0,0,0,0],porta:"t",g:3,tomba:[0,4,5]})}{let n=be(-3,0,0,0,-1,1);Te("ir","Sensor de obst\xE1culo infravermelho","ard","sensores",n,Ze(n,[2,3],([t])=>t===-2||t===-1),{tipo:"ir",olho:[0,0,0,0],porta:"t",ve:80,g:4,tomba:[0,4,5]})}Be("ge","Girosc\xF3pio EV3","ev3","sensores",{tipo:"giroev3",porta:"g",giro:1,g:11,tomba:[0,2]});{let n=be(-1,1,0,0,-1,1),t=[...n,...be(-1,0,1,3,-1,1)];Te("picam","C\xE2mera do Raspberry",["ard","spike"],"sensores",t,[...Ze(n,[3]),...Ze(t,[1],([,e])=>e>0)],{tipo:"picam",camera:1,olho:[0,2,0,0],inc:[0,15,30,45,60],g:9,unico:2,tomba:[0,4,5]})}{let n=be(-1,1,0,0,-1,1);Te("mpu","Girosc\xF3pio MPU-6050","ard","sensores",n,Ze(n,[2,3]),{tipo:"mpu",porta:"g",giro:1,g:3})}for(let n of Object.values(ei))n.kit.length===1&&n.kit[0]!=="ard"&&!n.porta&&!n.cerebro&&(n.de=n.kit[0],n.kit=De);var Vt=globalThis.LINE_PECAS||=ei,cu=[["amarelo","#ffc400"],["azul","#0a9bdc"],["magenta","#d8267e"],["verde","#00a651"],["vermelho","#d11f2d"],["branco","#eef0f0"],["cinza","#9aa2a9"],["preto","#1d2024"],["laranja","#ff5b14"],["areia","#d8bf8c"]],ru=[..."ABCDEF"],ff={spike:{id:"spike",n:"SPIKE Prime",cor:0,app:"Blocos como no app SPIKE",portas:{m:ru,c:ru,d:ru,t:ru}},ev3:{id:"ev3",n:"EV3",cor:7,app:"Blocos como no EV3 Classroom",portas:{m:[..."ABCD"],c:[..."1234"],d:[..."1234"],t:[..."1234"],g:[..."1234"]}},ard:{id:"ard",n:"Arduino",cor:8,app:"Blocos como no Tinkercad",portas:{m:["5 e 6","9 e 10","3 e 11"],c:["A0","A1","A2","A3"],d:["7 e 8","12 e 13"],t:["2","4"],g:["I2C"],s:["10","9","4","2","12","13",...Array.from({length:16},(n,t)=>"S"+t)]}}};var df=n=>String(n||"").match(/A?\d+/g)||[],ey=["3","5","6","9","10","11"],ny=["2","3","4","5","6","7","8","9","10","11","12","13","44","45","46"],f0=n=>(Array.isArray(n)?n.some(t=>t.t==="mega"):n?.mega)?ny:ey;var wr={l298:{v:"12V",g:"GND",out:["OUT1","OUT2","OUT3","OUT4"],ent:[["IN1","IN2"],["IN3","IN4"]],reg:"5V",vd:1},tb:{v:"VM",g:"GND",log:"VCC",out:["AO1","AO2","BO1","BO2"],ent:[["AIN1","AIN2","PWMA"],["BIN1","BIN2","PWMB"]],stby:"STBY",vd:1.28},drv:{v:"VCC",g:"GND",out:["OUT1","OUT2","OUT3","OUT4"],ent:[["IN1","IN2"],["IN3","IN4"]],vd:1.28},mx:{v:"+",g:"-",out:["OUT1","OUT2","OUT3","OUT4"],ent:[["IN1","IN2"],["IN3","IN4"]],vd:1.25}},Ar={mpu:104,vl:41,tcs3:41,tca:112,pca:64,lcd:39},d0={jgae:374,n20e:700};var lu=[[1,0,0],[0,1,0],[0,0,1]],Mo=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],g0=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],La=.04,iy=(n,t)=>{let e=vs[n];return[0,1,2].map(i=>e[i][0]*t[0]+e[i][1]*t[1]+e[i][2]*t[2])},uu=(n,t)=>[0,1,2].map(e=>vs[n][e][t]);function ki(n){let t=Vt[n.t],e=An(n.t,n.r);return t.eng?{c:(t.eng.o?iy(n.r,t.eng.o):t.dedo?[0,0,0]:[0,1,2].map(r=>(e.lim[r][0]+e.lim[r][1])/2)).map((r,o)=>r+n.p[o]+(n.ex?.[o]||0)),a:e.eixo,f:e.dirZ&1?-1:1,...t.eng}:null}function hu(n,t){let e=ki(n),i=ki(t);if(!e||!i||e.tp==="est"||i.tp==="est")return null;if(e.tp==="crem"||i.tp==="crem")return sy(n,t,e,i);let s=[0,1,2].map(d=>i.c[d]-e.c[d]),r=(e.tp==="no")+(i.tp==="no"),o=(e.tp==="fim")+(i.tp==="fim");if(r===1||o===2||r&&o)return null;let a=d=>d.tp==="conica";if(e.a===i.a)return a(e)||a(i)||o||Math.abs(s[e.a])>.1?null:Math.abs(Math.hypot(...s)-e.r-i.r)<=La?{k:-e.z/i.z,tp:"par"}:null;if(o){let[d,m]=e.tp==="fim"?[e,i]:[i,e],M=[0,1,2].map(B=>d.c[B]-m.c[B]),g=[...M];if(g[d.a]=0,Math.abs(M[m.a])>.1||Math.abs(M[d.a])>1.1||Math.abs(Math.hypot(...g)-m.r-.5)>La)return null;let p=Math.hypot(...g),A=-Mo(g0(lu[m.a],g.map(B=>B/p)),lu[d.a])/m.z;return{k:d===e?A:1/A,tp:"fim",trava:d===e?1:2}}let c=d=>d.tp==="dupla"||a(d);if(!(r===2||c(e)&&c(i)))return null;let l=3-e.a-i.a;if(Math.abs(s[l])>.1||a(e)&&s[e.a]*e.f<0||a(i)&&-s[i.a]*i.f<0)return null;let u=-s[e.a],h=s[i.a];return(r===2?Math.abs(Math.abs(u)-1)<.1&&Math.abs(Math.abs(h)-1)<.1:Math.abs(Math.abs(u)-i.r-.25)<=La&&Math.abs(Math.abs(h)-e.r-.25)<=La)?{k:-e.z/i.z*Math.sign(u)*Math.sign(h),tp:"cone"}:null}function sy(n,t,e,i){if(e.tp===i.tp)return null;let s=e.tp==="crem",[r,o,a]=s?[e,i,n]:[i,e,t];if(!["reta","dupla"].includes(o.tp)||o.a!==r.a)return null;let c=uu(a.r,0),l=uu(a.r,1),u=[0,1,2].map(d=>o.c[d]-r.c[d]),h=Mo(u,c);if(Math.abs(u[r.a])>.1||Math.abs(Mo(u,l)-o.r)>La||h<r.i||h>r.f)return null;let f=Mo(g0(lu[o.a],l.map(d=>-d*o.r)),c.map(Math.abs))*ie*Math.PI/180;return{k:s?1/f:f,tp:"crem"}}function x0(n,t){let e=ki(n),i=ki(t);if(!e||!i||e.tp==="crem"||i.tp==="crem"||e.tp==="est"||i.tp==="est"||e.a!==i.a||e.tp==="conica"||i.tp==="conica"||e.tp==="fim"||i.tp==="fim"||e.tp==="no"!=(i.tp==="no"))return null;let s=[0,1,2].map(r=>i.c[r]-e.c[r]);return Math.abs(s[e.a])>.1?null:Math.hypot(...s)-e.r-i.r}function v0(n,t){let e=[];return n.forEach((i,s)=>{let r=An(i.t,i.r);if(!r.fio)return;let o=new Map;for(let a of Ks(i))for(let c of t.get(bn(...a))||[]){if(c===s)continue;let l=An(n[c].t,n[c].r).furo(a[0]-n[c].p[0],a[1]-n[c].p[1],a[2]-n[c].p[2],r.eixo);if(!l||!pu(i,n[c],r.eixo))continue;let u=o.get(c);u?u.x||=l.x:o.set(c,{e:s,j:c,a:r.eixo,o:a,x:l.x})}e.push(...o.values())}),e}var Na=(n,t,e,i)=>{let s=ki(n);if(s.tp==="crem")return Math.abs(Mo([t-n.p[0],e-n.p[1],i-n.p[2]],uu(n.r,1))-1)<.1;if(s.o&&Math.abs([t,e,i][s.a]-s.c[s.a])>.5)return!1;let r=[t,e,i].map((o,a)=>a===s.a?0:o-s.c[a]);return Math.max(...r.map(Math.abs))<s.r+.3},p0=n=>{let t=Vt[n.t];return!t.dedo&&!!(t.fio||t.eng||t.tipo==="bucha"||t.tipo==="roda")};function _0(n,{passa:t,pinos:e,eixos:i,cer:s,giro:r,juntas:o=[],cola:a=[]}){let c=n.length,l=Array.from({length:2*c},(E,G)=>G),u=E=>{for(;l[E]!==E;)E=l[E]=l[l[E]];return E},h=(E,G)=>{E=u(E),G=u(G),E!==G&&(l[Math.max(E,G)]=Math.min(E,G))},f=E=>{let G=Vt[n[E].t].porta;return G==="m"||G==="s"},d=E=>c+E,m=new Set,M=E=>{let G=xi[E.d],j=[0,1,2].map(pt=>Math.round(E.p[pt]-G[pt]/2));return m.has(bn(...j)*3+(E.d>>1))||m.has(bn(j[0]+G[0],j[1]+G[1],j[2]+G[2])*3+(E.d>>1))};for(let E of t)for(let G of Ks(n[E.e]))m.add(bn(...G)*3+E.a);let g=[],p=new Set,A=[],B=[];for(let E of a)E.rot?(h(d(E.j),E.i),p.add(E.j)):h(E.i,E.j);for(let E of t)E.x?f(E.j)?(h(d(E.j),E.e),p.add(E.j)):h(E.e,E.j):A.push([E.e,E.j]);i.forEach((E,G)=>{if(f(G))for(let j of E)j.a==="e"&&(j.b==="e"?(!An(n[j.i].t,n[j.i].r).fio||Vt[n[j.i].t].kit.includes("ard"))&&(h(d(G),j.i),p.add(G)):M(j)||B.push([G,j.i]))}),n.forEach((E,G)=>{f(G)&&A.push([d(G),G])});for(let E of o)A.push([E.i,E.j]);let C=new Map,D=new Map;for(let E of t)(D.get(E.e)||D.set(E.e,[]).get(E.e)).push(E);let T=new Set;for(let E of D.values())for(let G of E)for(let j of E)G.x&&!j.x&&!f(G.j)&&(T.add(G.j*1e4+j.j),T.add(j.j*1e4+G.j));for(let[E,G]of B)T.add(E*1e4+G),T.add(G*1e4+E);for(let E of e){if(M(E)||T.has(E.i*1e4+E.de))continue;let G=E.i*1e4+E.de;(C.get(G)||C.set(G,[]).get(G)).push(E)}let _=(E,G)=>(E=u(E),G=u(G),E===G||!A.some(([j,pt])=>(j=u(j),pt=u(pt),j===E&&pt===G||j===G&&pt===E))),R=[],V=[...C.values()].map(E=>({a:E[0].i,b:E[0].de,n:E.length,v:E}));for(let[E,G]of B)V.push({a:d(E),b:G,n:1,m:E});V.sort((E,G)=>G.n-E.n);for(let E of V){if(!_(E.a,E.b)){E.v?g.push([E.a,E.b]):E.nao=1;continue}h(E.a,E.b),E.v?R.push(...E.v):p.add(E.m)}let L=n.map((E,G)=>u(G)),Z=new Map;L.forEach((E,G)=>(Z.get(E)||Z.set(E,[]).get(E)).push(G));for(let E=0;E<c;E++)if(p.has(E)){let G=u(d(E));Z.has(G)||p.delete(E)}let et=s>=0?L[s]:-1;if(et<0)for(let[E,G]of Z)G.some(f)&&(et<0||G.length>Z.get(et).length)&&(et=E);if(et<0)return{de:L,base:et,corpos:new Map,motores:[],pinos:R,solto:g,malhas:[],dono:L};let J=[];for(let E of t)!E.x&&L[E.e]!==L[E.j]&&J.push({A:L[E.e],B:L[E.j],a:E.a,o:E.o});for(let E of p){let G=u(d(E)),j=L[E],pt=n[E].p;G!==j&&J.push({A:G,B:j,a:An(n[E].t,n[E].r).dirZ>>1,o:pt,m:E})}for(let E of o)L[E.i]!==L[E.j]&&J.push({A:L[E.i],B:L[E.j],a:E.a,o:E.o,...E.lin?{lin:1,cur:E.cur,x:E.i}:{}});let ht=(E,G)=>E.a===G.a&&!E.lin==!G.lin&&(!!E.lin||[0,1,2].every(j=>j===E.a||E.o[j]===G.o[j])),W=new Map([[et,{pai:null}]]),nt=[et];for(;nt.length;){let E=nt.shift();for(let G of J){let j=G.A===E?G.B:G.B===E?G.A:null;j==null||W.has(j)||(W.set(j,{pai:E,a:G.a,o:G.o,...G.lin?{lin:1,cur:G.A===j?G.cur:[-G.cur[1],-G.cur[0]]}:{}}),nt.push(j))}}for(let E of J){let G=W.get(E.A),j=W.get(E.B);if(!(!G||!j)&&!(G.pai===E.B&&ht(G,E)||j.pai===E.A&&ht(j,E)||G.pai!=null&&G.pai===j.pai&&ht(G,E)&&ht(j,E)))for(let pt of[G,j])pt.pai!=null&&(pt.duro=1)}let ot=n.map((E,G)=>G).filter(E=>Vt[n[E].t].eng),Mt=[];for(let E=0;E<ot.length;E++)for(let G=0;G<E;G++){let j=ot[G],pt=ot[E],Ct=L[j]!==L[pt]&&hu(n[j],n[pt]);Ct&&Mt.push({a:j,b:pt,...Ct})}for(let E of Fa(n))if(E.ok)for(let G=1;G<E.is.length;G++)L[E.is[G]]!==L[E.is[0]]&&Mt.push({a:E.is[0],b:E.is[G],k:Vi(n[E.is[0]].t)/Vi(n[E.is[G]].t),tp:"est"});for(let E of t){let G=Vt[n[E.j].t].fuso,j=G&&o.find(Ct=>Ct.lin&&(Ct.i===E.j||Ct.j===E.j));if(!j||E.a!==j.a)continue;let pt=j.i===E.j?j.j:j.i;L[E.e]!==L[pt]&&L[E.e]!==L[E.j]&&Mt.push({a:E.e,b:pt,k:G.p/360,tp:"fuso",trava:1})}let dt=E=>{let G=W.get(L[E]);if(!G||G.pai==null)return!1;let j=ki(n[E]);return j?j.tp==="crem"?!!G.lin:G.lin?!1:j.a===G.a&&[0,1,2].every(pt=>pt===j.a||Math.abs(j.c[pt]-(n[E].ex?.[pt]||0)-G.o[pt])<.1):!0},At=[];for(let E of p){let G=u(d(E)),j=L[E],pt=new Map,Ct={m:E,K:pt,malhas:[],ef:new Map,via:new Map};if(At.push(Ct),G===j){Ct.trava="preso";continue}let Lt=xi[An(n[E].t,n[E].r).dirZ],Wt=r(E)*(Lt[0]+Lt[1]+Lt[2]),we=W.get(G),te=W.get(j);if(!we||!te){Ct.trava="solto";continue}let Zt=we.pai===j?G:te.pai===G?j:null;if(Zt==null){Ct.trava="eixos";continue}pt.set(Zt,Zt===G?Wt:-Wt),Ct.ef.set(Zt,1),Ct.via.set(Zt,[]);let ye=(Ut,zt,Bt,ae,ee)=>{Ct.ef.set(zt,(Ct.ef.get(Ut)??1)*(Bt.tp==="fim"||Bt.tp==="fuso"?.35:.9)),Ct.via.set(zt,[...Ct.via.get(Ut)||[],[ae,ee,Bt.tp]])},Pt=(Ut,zt)=>Ut===zt?0:W.get(Ut)?.pai===zt?pt.get(Ut):W.get(zt)?.pai===Ut&&pt.has(zt)?-pt.get(zt):void 0,Ht=(Ut,zt,Bt)=>Ut===zt?(Math.abs(Bt)>1e-9&&(Ct.trava="dentes"),!1):W.get(Ut).pai!==zt?!1:pt.has(Ut)?(Math.abs(pt.get(Ut)-Bt)>1e-9&&(Ct.trava="dentes"),!1):(pt.set(Ut,Bt),!0);for(let Ut=!0;Ut&&!Ct.trava;){Ut=!1;for(let zt of Mt){let Bt=L[zt.a],ae=L[zt.b],ee=W.get(Bt),le=W.get(ae);if(!ee||!le)continue;let de=ee.pai===ae?ae:le.pai===Bt?Bt:ee.pai===le.pai?ee.pai:W.get(le.pai)?.pai===Bt?le.pai:W.get(ee.pai)?.pai===ae?ee.pai:null;if(de==null){(pt.has(Bt)||pt.has(ae))&&(Ct.trava="dentes");continue}let Le=Pt(Bt,de),rt=Pt(ae,de);if(!(Le===void 0&&rt===void 0)){if(Bt!==de&&ee.pai===de&&!dt(zt.a)||ae!==de&&le.pai===de&&!dt(zt.b)){(Le||rt)&&(Ct.trava="dentes");continue}Le!==void 0?((rt===void 0||Math.abs(rt-Le*zt.k)>1e-9)&&Ht(ae,de,Le*zt.k)&&(Ut=!0,ye(Bt,ae,zt,zt.a,zt.b)),rt!==void 0&&Math.abs(rt-Le*zt.k)>1e-9&&(Ct.trava="dentes")):Ht(Bt,de,rt/zt.k)&&(Ut=!0,ye(ae,Bt,zt,zt.b,zt.a)),zt.trava===2&&Le!==void 0&&rt===void 0&&Le&&(Ct.trava="fim"),zt.trava===1&&Le===void 0&&rt&&(Ct.trava="fim"),Ct.malhas.includes(zt)||Ct.malhas.push(zt)}}}!Ct.trava&&[...pt.keys()].some(Ut=>W.get(Ut).duro)&&(Ct.trava="eixos")}let Nt=new Map;for(let E of At)if(!E.trava){for(let G of E.K.keys())Nt.has(G)&&(E.trava="dois",E.com=Nt.get(G).m);if(!E.trava)for(let G of E.K.keys())Nt.set(G,E)}let ft=L.map(E=>{let G=60;for(;G--&&W.has(E)&&!Nt.has(E)&&W.get(E).pai!=null;){let j=W.get(E),pt=W.get(j.pai);E=j.pai,Nt.has(E)&&pt.pai!=null&&ht(j,pt)&&(E=pt.pai)}return E});return{de:L,base:et,corpos:W,motores:At,pinos:R,solto:g,malhas:Mt,dono:ft,dir:Nt}}function fu(n,t,e){return[...e.K].map(([i,s])=>{let r=t.corpos.get(i),o=n.map((a,c)=>c).filter(a=>t.dono[a]===i);return{b:i,k:s,ef:e.ef.get(i),via:e.via.get(i),a:r.a,o:r.o,pai:r.pai,is:o,...r.lin?{lin:1,cur:r.cur}:{},fixo:r.lin?[]:o.filter(a=>p0(n[a])&&ry(n[a],r)),dedo:o.some(a=>!p0(n[a]))}})}var ry=(n,t)=>{let e=An(n.t,n.r);return(e.eixo??-1)!==t.a?!1:[0,1,2].every(i=>i===t.a||Math.abs((e.lim[i][0]+e.lim[i][1])/2+n.p[i]-t.o[i])<.1)},oy=(n,t,e)=>{if(n.lin)return e.map((s,r)=>s+n.u[r]*t);let i=M0(n.u,t,[e[0]-n.o[0],e[1]-n.o[1],e[2]-n.o[2]]);return[i[0]+n.o[0],i[1]+n.o[1],i[2]+n.o[2]]},m0=n=>Math.abs(n.k)*(n.lin?1.5:1);function y0(n,t,e,i,s,{chao:r,sv:o}){let a=s.map(T=>({c:T,u:lu[T.a],cel:[]})),c=new Map(s.map((T,_)=>[T.b,_])),l=T=>{let _=[];for(let R=0;T!=null&&R<60;R++)c.has(T)&&_.push(c.get(T)),T=e.corpos.get(T)?.pai;return _},u=new Set,h=s.some(T=>T.lin)?s.filter(T=>T.lin||T.is.some(_=>!T.fixo.includes(_))):s,f=Math.max(...h.map(m0)),d=Math.min(...h.map(m0)),m=s.filter(T=>T.lin).map(T=>{let[_,R]=T.cur;for(let V of e.malhas){if(V.tp!=="crem")continue;let L=[V.a,V.b].find(Mt=>Vt[n[Mt].t].eng.tp==="crem"),Z=L===V.a?V.b:V.a;if(!T.is.includes(L))continue;let et=ki(n[L]),J=ki(n[Z]),ht=uu(n[L].r,0),W=Mo([0,1,2].map(Mt=>J.c[Mt]-et.c[Mt]),ht),nt=ht[T.a],ot=[(W-et.f)*ie*nt,(W-et.i)*ie*nt].sort((Mt,dt)=>Mt-dt);_=Math.max(_,ot[0]),R=Math.min(R,ot[1])}return[T,_-1e-6,R+1e-6]});n.forEach((T,_)=>{let R=l(e.dono[_]);if(!R.length)return;u.add(_);let V=a[R[0]].c,L=V.b===e.dono[_]&&V.fixo.includes(_),Z=L?R.slice(1):R;if(!Z.length)return;let et=T.ex?[]:Vt[T.t].dedo&&Vt[T.t].eng?Ks(T).filter(J=>!Na(T,...J)):Ks(T);(a[R[0]].cad||=new Map).set(Z.join(),[...a[R[0]].cad.get(Z.join())||[],...et])});let M=[];for(let T of a)for(let[_,R]of T.cad||[])M.push({ch:_.split(",").map(Number),cel:R});if(!M.length)return[-1e6,1e6];let g=(T,_,R)=>{for(let V of T){let{c:L,u:Z}=a[V];R=oy({u:Z,o:L.o,lin:L.lin},L.k*_/(L.lin?ie:1),R)}return R},p=T=>{if(m.some(([R,V,L])=>R.k*T<V||R.k*T>L))return!1;let _=M.map(({ch:R,cel:V})=>V.map(L=>g(R,T,L)));for(let R of _)for(let[V,L,Z]of R)if((L+.5)*ie-r<3.5||t.get(bn(Math.round(V),Math.round(L),Math.round(Z)))?.some(et=>!u.has(et)&&!n[et].ex))return!1;for(let R=0;R<_.length;R++)for(let V=0;V<R;V++)for(let L of _[R])for(let Z of _[V]){let et=L[0]-Z[0],J=L[1]-Z[1],ht=L[2]-Z[2];if(et>-.8&&et<.8&&J>-.8&&J<.8&&et*et+J*J+ht*ht<.64)return!1}return!0},A=3/f,B=o?90:Math.min(360/d,A*1500),C=s.length>1||f!==1,D=T=>{for(let _=A;_<=B+1e-9;_+=A)if(!p(_*T)){let R=_-A;if(C)for(let V=A/2;V>A/16;V/=2)p((R+V)*T)&&(R+=V);return R*T}return o?90*T:1e6*T};return[D(-1),D(1)]}var b3=ie/2;function du(n){let t=new Map,e=n.map((c,l)=>l).filter(c=>Vt[n[c].t].eng&&!Vt[n[c].t].dente&&Vt[n[c].t].eng.tp!=="crem");for(let c of Fa(n))if(c.ok&&!c.tira){let l=Oa(c);for(let u of c.is){let h=n[u].p,f=l.map(d=>[d[0]-h[0],d[1]-h[1]]).find(d=>Math.abs(Math.hypot(...d)-Ua)<.06);if(f){let d=vs[n[u].r],m=Math.atan2(d[0][1]*f[0]+d[1][1]*f[1],d[0][0]*f[0]+d[1][0]*f[1]),M=Math.PI/5;t.set(u,(m%M+M)%M||1e-6)}}}let i=c=>{let l=Vt[n[c].t].eng;return Vt[n[c].t].cria?(l.fa||0)*2*Math.PI/l.z:null};if(e.length<2)return t;let s=new Map(e.map(c=>[c,[]]));for(let c of e)for(let l of e)c!==l&&ki(n[c]).a===ki(n[l]).a&&hu(n[c],n[l])&&s.get(c).push(l);let r=(c,l)=>{let u=vs[c.r],h=u[0][0]*l[0]+u[1][0]*l[1]+u[2][0]*l[2],f=u[0][1]*l[0]+u[1][1]*l[1]+u[2][1]*l[2];return Math.atan2(f,h)},o=c=>c-Math.floor(c),a=c=>{let l=vs[c.r];return l[0][2]+l[1][2]+l[2][2]};for(let c of[...e].sort((l,u)=>(Vt[n[u].t].dedo||0)-(Vt[n[l].t].dedo||0))){if(t.has(c)||!s.get(c).length)continue;t.set(c,i(c)??0);let l=[c];for(;l.length;){let u=l.shift();for(let h of s.get(u)){if(t.has(h))continue;let f=ki(n[u]),d=ki(n[h]),m=d.c.map((D,T)=>D-f.c[T]),M=2*Math.PI/f.z,g=2*Math.PI/d.z,p=o((r(n[u],m)-t.get(u))/M),A=r(n[h],m.map(D=>-D)),B=o(a(n[h])*(.5-p*a(n[u]))),C=A-g*B;C-=Math.round(C/g)*g,t.set(h,i(h)??(Math.abs(C)<1e-6?0:C)),l.push(h)}}}return t}var bo=n=>typeof n=="string"&&n.length===2&&n[0]==="2",mu=(n,t)=>n?t||bo(n)?`${n.at(-1)} do bloco ${bo(n)?2:1}`:n:"";var ay=[[0,1,0],[1,0,0],[1,0,0]],cy=[[0,0,1],[0,0,-1],[0,1,0]],ly=[[1,0,0],[0,1,0],[0,0,1]],pf=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Ba=Math.PI/180;function b0(n){let t=Math.cos((n.a||0)*Ba),e=Math.sin((n.a||0)*Ba),i=ay[n.e],s=cy[n.e],r=[{p:[...n.p],U:i.map((o,a)=>t*o+e*s[a]),V:s.map((o,a)=>t*o-e*i[a]),W:[...ly[n.e]]}];for(let o of n.rp||[])r=r.flatMap(a=>Array.from({length:o[0]},(c,l)=>{if(o[1]!=="g")return{...a,p:a.p.map((p,A)=>p+o[A+1]*l)};let u=o[2]*l*Ba,h=Math.cos(u),f=Math.sin(u),d=([p,A,B])=>[p*h+B*f,A,B*h-p*f],[m,M,g]=d([a.p[0]-o[3],a.p[1],a.p[2]-o[4]]);return{p:[m+o[3],M,g+o[4]],U:d(a.U),V:d(a.V),W:d(a.W)}}));return n.m&&(r=r.flatMap(o=>Math.abs(o.p[2])<.01&&n.k==="furo"?[o]:[o,A0(o)])),r}var A0=n=>({p:[n.p[0],n.p[1],-n.p[2]+0],U:[n.U[0],n.U[1],-n.U[2]+0],V:[n.V[0],n.V[1],-n.V[2]+0],W:[n.W[0],n.W[1],-n.W[2]+0],esp:n.esp?0:1}),gu=(n,t)=>n.z?b0(t).map(A0):b0(t),uy=(n,t,e)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[c,l]=n[r];a>e!=l>e&&t<(c-o)*(e-a)/(l-a)+o&&(i=!i)}return i},hy={caixa:n=>{let t=n.L/2,e=n.W/2,i=Math.min(n.q||0,t,e);return(s,r)=>{if(s=Math.abs(s),r=Math.abs(r),s>t||r>e)return!1;let o=s-t+i,a=r-e+i;return o<=0||a<=0||o*o+a*a<=i*i}},cil:n=>{let t=n.D*n.D/4;return(e,i)=>e*e+i*i<=t},tubo:n=>{let t=n.D*n.D/4,e=Math.max(0,n.D/2-n.E)**2;return(i,s)=>{let r=i*i+s*s;return r<=t&&r>=e}},arco:n=>{let t=n.D*n.D/4,e=Math.max(0,n.D/2-n.E)**2,i=n.A/2*Ba;return(s,r)=>{let o=s*s+r*r;return o<=t&&o>=e&&Math.abs(Math.atan2(r,s))<=i}},cunha:n=>(t,e)=>{let i=t/n.L+.5,s=e/n.W+.5;return i>=0&&s>=0&&i+s<=1},eng:n=>{let t=(n.Z/2)**2;return(e,i)=>e*e+i*i<=t},des:n=>(t,e)=>uy(n.pt,t,e)},fy=n=>n.k==="caixa"||n.k==="cunha"?[n.L/2,n.W/2]:n.k==="eng"?[n.Z/2+1,n.Z/2+1]:n.k==="des"?[Math.max(...n.pt.map(t=>Math.abs(t[0]))),Math.max(...n.pt.map(t=>Math.abs(t[1])))]:n.k==="furo"?[2.5,2.5]:[n.D/2,n.D/2];function dy(n,t){let[e,i]=fy(n),s=n.k==="furo"?0:n.H;return[0,1,2].map(r=>{let o=t.W[r]*s,a=-Math.abs(t.U[r])*e-Math.abs(t.V[r])*i,c=-a;if(n.k==="des"){let l=n.pt.map(u=>u[0]*t.U[r]+u[1]*t.V[r]);a=Math.min(...l),c=Math.max(...l)}else if(n.k==="arco"){let l=Array.from({length:33},(u,h)=>{let f=(h/32-.5)*n.A*Ba;return[n.D/2,n.D/2-n.E].map(d=>d*(Math.cos(f)*t.U[r]+Math.sin(f)*t.V[r]))}).flat();a=Math.min(...l)-.2,c=Math.max(...l)+.2}return[t.p[r]+a+Math.min(0,o),t.p[r]+c+Math.max(0,o)]})}var S0=(n,t)=>t.flatMap(e=>gu(n,e).map(i=>({f:e,t:hy[e.k](e),H:e.H,bb:dy(e,i),pu:pf(i.p,i.U),pv:pf(i.p,i.V),pw:pf(i.p,i.W),...i}))),w0=(n,t,e,i)=>{let s=n.bb;if(t<s[0][0]||t>s[0][1]||e<s[1][0]||e>s[1][1]||i<s[2][0]||i>s[2][1])return!1;let r=t*n.W[0]+e*n.W[1]+i*n.W[2]-n.pw;return r>=0&&r<=n.H&&n.t(t*n.U[0]+e*n.U[1]+i*n.U[2]-n.pu,t*n.V[0]+e*n.V[1]+i*n.V[2]-n.pv)};function T0(n){let t=S0(n,n.f.filter(c=>!c.o&&c.k!=="furo")),e=S0(n,n.f.filter(c=>c.o)),i=[0,1,2].map(c=>[Math.min(...t.map(l=>l.bb[c][0])),Math.max(...t.map(l=>l.bb[c][1]))]),s=(c,l,u)=>t.some(h=>w0(h,c,l,u)),r=(c,l,u)=>s(c,l,u)&&!e.some(h=>w0(h,c,l,u)),o=[],a=new Set;n.f.forEach((c,l)=>{if(c.k==="furo")for(let u of gu(n,c)){let h=c.e,f=[h,...u.p.map((C,D)=>D===h?"":C)].join(),d=[...u.p],m=null,M=null;for(let C=Math.floor(i[h][0])-.5;C<=i[h][1]+1.5;C++){d[h]=C;let D=r(...d);if(D&&M==null&&(M=C-.5),!D&&M!=null){let T=u.p[h]<M?M-u.p[h]:u.p[h]>C-.5?u.p[h]-C+.5:0;(!m||T<m.l)&&(m={a:M,b:C-.5,l:T}),M=null}}if(!m||m.l>12){o.push({i:l,e:h,t:c.t,p:u.p,fora:1});continue}let g=f+"|"+m.a;if(a.has(g))continue;a.add(g);let p=h===1?0:-4,A=Math.floor((m.a+1.5-p)/8),B=Math.max(A,Math.ceil((m.b-1.5-p)/8)-1);o.push({i:l,e:h,t:c.t,p:u.p,a:c.a||0,U:u.U,V:u.V,de:m.a,ate:m.b,c0:A,c1:B,...u.esp?{esp:1}:{}})}});for(let c of o)if(!c.fora){let l=c.e===1?0:-4,u=l+c.c0*8,h=l+(c.c1+1)*8;c.z0=u,c.z1=h,n.kit==="lego"&&(c.de>u+.6||c.ate<h-.6)&&(c.ref=1)}return{so:t,fu:e,kit:o,bb:i,cheio:r}}var py={0:([n,t,e])=>[t,e,n],1:([n,t,e])=>[n,-e+0,t],2:n=>n},my=n=>(n.f.find(t=>t.k==="furo"&&t.t==="gira")||n.f.find(t=>t.k==="eng"&&!t.o))?.e??2,E0=(n,[t,e,i])=>py[my(n)]([t/8,e/8-.5,i/8]);var gy=n=>({...n,n:`${n.n} (espelho)`.slice(0,34),z:n.z?0:1});var xy=n=>n.endsWith("m")&&Vt[n]?.esp?n.slice(0,-1):n,C0=n=>{let t=Vt[n];return t?.ds?t.esp?gy(t.ds):t.ds:null};var R0=n=>[...new Set(n.filter(t=>t.t[0]==="$").map(t=>xy(t.t)))].map(t=>Vt[t]?.ds).filter(Boolean);var yu=n=>n/8,xu=n=>yu(n-34.3),vu=n=>-yu(n-26.7),en=(n,t,e,i,s,r,o)=>Object.fromEntries(n.map((a,c)=>[a,[t+s*c,e,i+r*c,...o]])),Tn=[0,1,0],_s=2.54/8,bu={uno:{...en(["SCL","SDA","AREF","GND3","13","12","11","10","9","8"],xu(18.8),1.22,vu(50.8),_s,0,Tn),...en(["7","6","5","4","3","2","1","0"],xu(44.7),1.22,vu(50.8),_s,0,Tn),...en(["IOREF","RESET","3V3","5V","GND","GND2","VIN"],xu(30.44),1.22,vu(2.54),_s,0,Tn),...en(["A0","A1","A2","A3","A4","A5"],xu(50.8),1.22,vu(2.54),_s,0,Tn)},mega:(()=>{let n=i=>yu(i-50.8),t=i=>-yu(i-26.7),e={...en(["SCL","SDA","AREF","GND3","13","12","11","10","9","8"],n(18.8),1.22,t(50.8),_s,0,Tn),...en(["7","6","5","4","3","2","1","0"],n(44.7),1.22,t(50.8),_s,0,Tn),...en(["14","15","16","17","18","19","20","21"],n(67.56),1.22,t(50.8),_s,0,Tn),...en(["IOREF","RESET","3V3","5V","GND","GND2","VIN"],n(30.44),1.22,t(2.54),_s,0,Tn),...en(["A0","A1","A2","A3","A4","A5","A6","A7"],n(50.8),1.22,t(2.54),_s,0,Tn),...en(["A8","A9","A10","A11","A12","A13","A14","A15"],n(73.66),1.22,t(2.54),_s,0,Tn)};for(let i=22;i<54;i++)e[i]=[n(i%2?96.5:93.98),1.22,t(45.72-(i-22>>1)*2.54),...Tn];return e})(),pca:{...en(["GND","OE","SCL","SDA","VCC","V+"],-3.72,.75,-.8,0,.318,Tn),...Object.fromEntries(Array.from({length:16},(n,t)=>[["S",.52],["V",.84],["G",1.16]].map(([e,i])=>[e+t,[-2.9+t*.33+(t>>2)*.22,.75,i,...Tn]])).flat())},lcd:en(["GND","VCC","SDA","SCL"],-5.3,.1,-.48,0,.318,[-1,0,0]),l298:{...en(["OUT1","OUT2"],-.7175,.42,-2.66,.635,0,[0,0,-1]),...en(["OUT3","OUT4"],-.7175,.42,2.66,.635,0,[0,0,1]),...en(["12V","GND","5V"],-2.66,.42,-1.535,0,.635,[-1,0,0]),...en(["ENA","IN1","IN2","IN3","IN4","ENB"],-2.35,.95,.75,0,.318,Tn)},pilha:{"+":[-4.5,.55,-1.2,-1,0,0],"-":[-4.5,.55,1.2,-1,0,0]},tt:{"M+":[-6.35,.5,0,-1,0,0],"M-":[-6.35,-.5,0,-1,0,0]},tcs:{...en(["VCC","GND","S0","S1"],-.48,1.3,-1.2,.318,0,Tn),...en(["OUT","S2","S3","LED"],-.48,1.3,1.2,.318,0,Tn)},tcrt:en(["VCC","GND","A0"],-1.95,.45,-.55,0,.318,[-1,0,0]),hc:en(["VCC","TRIG","ECHO","GND"],-1.65,-.02,-.48,0,.318,[-1,0,0]),fc:{C:[-1.85,0,-.95,-1,0,0],NA:[-1.85,0,.95,-1,0,0]},sv:en(["GND","VCC","SINAL"],-2.5,.1,-2.7,0,.22,[-1,0,0]),svm:en(["GND","VCC","SINAL"],-2.5,.1,-2.7,0,.22,[-1,0,0]),svc:en(["GND","VCC","SINAL"],-4.05,-.3,-4.6,0,.25,[-1,0,0]),svg:en(["GND","VCC","SINAL"],-4.05,-.3,-4.6,0,.25,[-1,0,0]),n20:{"M+":[0,.45,-3.45,0,0,-1],"M-":[0,-.45,-3.45,0,0,-1]},jga:{"M+":[0,.75,-6.5,0,0,-1],"M-":[0,-.75,-6.5,0,0,-1]},ir:en(["VCC","GND","OUT"],-3.55,.1,-.32,0,.318,[-1,0,0]),jgae:{"M+":[-.8,1.1,-7.55,0,0,-1],...en(["VCC","C1","C2","GND"],-.48,1.1,-7.55,.32,0,[0,0,-1]),"M-":[.8,1.1,-7.55,0,0,-1]},n20e:{"M+":[-.8,.3,-4.5,0,0,-1],...en(["VCC","C1","C2","GND"],-.48,.3,-4.5,.32,0,[0,0,-1]),"M-":[.8,.3,-4.5,0,0,-1]},tb:{...en(["PWMA","AIN2","AIN1","STBY","BIN1","BIN2","PWMB","GND"],-1.11,.75,-1.12,.318,0,Tn),...en(["VM","VCC","GND2","AO1","AO2","BO2","BO1","GND3"],-1.11,.75,1.12,.318,0,Tn)},drv:{...en(["EEP","OUT1","OUT2","OUT3","OUT4","ULT"],-.8,.75,1.05,.318,0,Tn),...en(["IN1","IN2","GND","VCC","IN4","IN3"],-.8,.75,-1.05,.318,0,Tn)},mx:{...en(["+","-","IN1","IN2","IN3","IN4"],-1.2,.72,-.8,0,.318,[-.5,.85,0]),...en(["OUT1","OUT2","OUT3","OUT4"],1.2,.72,-.85,0,.56,[.5,.85,0])},tca:{...en(["VCC","GND","SDA","SCL","RST","A0","A1","A2"],-2.1,.75,-1.12,.318,0,Tn),...Object.fromEntries([0,1,2,3,4,5,6,7].flatMap(n=>[["SD"+n,[-2.4+n*.635,.75,1.12,...Tn]],["SC"+n,[-2.08+n*.635,.75,1.12,...Tn]]]))},led:{"+":[.16,.3,.42,0,0,1],"-":[-.16,.3,.42,0,0,1]},rgb:en(["-","R","G","B"],-.48,.3,.45,.318,0,[0,0,1]),bz:en(["S","+","-"],-.32,.3,1.42,.318,0,[0,0,1]),vl:en(["VCC","GND","SCL","SDA","GPIO","XSHUT"],-1.2,.1,-.8,0,.318,[-1,0,0]),tcs3:{...en(["LED","INT","SDA","SCL","3V3","GND","VCC"],-.95,1.3,-1.2,.318,0,Tn)},mpu:en(["VCC","GND","SCL","SDA","XDA","XCL","AD0","INT"],-1.11,.95,.78,.318,0,Tn),proto:Object.fromEntries([..."abcdefghij"].flatMap((n,t)=>Array.from({length:17},(e,i)=>[n+(i+1),[-2.54+i*.3175,.57,(t<5?-1.75:.48)+t%5*.3175,...Tn]])))};var vy=new Set(["tt","n20","jga","jgae","n20e"]),za=n=>vy.has(n),_u=n=>n==="jgae"||n==="n20e";var I0=[["vermelho","#d11f2d"],["preto","#16191c"],["amarelo","#ffc400"],["verde","#1f9d4d"],["azul","#1f6fd0"],["laranja","#ff7a1f"],["branco","#e9ebec"],["roxo","#8a4fd0"],["cinza","#8b949c"],["marrom","#8a5a33"]];var _y=n=>n==="mega"?"uno":n,ka=n=>n==="uno"||n==="mega",xf=n=>n.some(t=>t.w),Us=(n,t)=>n.findIndex(e=>_y(e.t)===t),yy=n=>(n[0]<="e"?"e":"f")+n.slice(1),mf=(n,t,e)=>{let i=n[t].t;return ka(i)?"uno."+({GND2:"GND",GND3:"GND",IOREF:"5V"}[e]||e):i==="proto"?`proto${t}.${yy(e)}`:`${t}.${i==="tb"?e.replace(/^GND\d$/,"GND"):i==="pca"?e.replace(/^G\d+$/,"GND").replace(/^V\d+$/,"V+"):e}`};function vf(n){let t=xf(n)?n:_f(n),e=[];return t.forEach((i,s)=>{for(let r in i.w||{}){let[o,a,c]=i.w[r],l=Us(t,o);l>=0&&(l!==s||o==="proto")&&e.push({i:s,p:r,j:l,q:a,c})}}),e}var Mu=new Set(["sv","svg","svm","svc"]),My=new Set(["vl","tcs3"]),gf={led:[["+"],"-","O LED"],rgb:[["R","G","B"],"-","O LED RGB"],bz:[["S"],"-","O buzzer"]},P0=new Set(["pca","lcd","tb","drv","mx","jgae","n20e","vl","tcs3","tca","led","rgb","bz"]),D0=n=>n.findIndex(t=>wr[t.t]);function L0(n){let t=new Map,e=ft=>{for(;t.has(ft)&&t.get(ft)!==ft;)ft=t.get(ft);return ft},i=(ft,E)=>{ft=e(ft),E=e(E),ft!==E&&t.set(ft,E)},s=vf(n),r=n.some(ft=>ft.t==="mega"),o=r?"20":"A4",a=r?"21":"A5",c=bu[r?"mega":"uno"],l=f0(n);i("uno.SDA","uno."+o),i("uno.SCL","uno."+a);for(let ft of s)i(mf(n,ft.i,ft.p),mf(n,ft.j,ft.q));let u=Us(n,"uno"),h=D0(n),f=h>=0?wr[n[h].t]:null,d=Us(n,"pilha"),m=(ft,E)=>e(ft)===e(E),M=(ft,E)=>mf(n,ft,E),g="uno.GND",p="uno.5V",A=[],B=n.map(()=>null),C=n.map(()=>1),D=(ft,E,G=!0)=>A.push({msg:ft,i:E,grave:G}),T=n.map(()=>null),_=[],R=[],V=(ft,E)=>Object.keys(c).find(G=>(!E||E(G))&&m("uno."+G,ft)),L=ft=>/^\d+$/.test(ft)||/^A\d+$/.test(ft);if(u<0)return{pt:B,sinal:C,erros:A,curto:!1,enc:T,i2c:_,sai:R};let Z=!1,et=(ft,E)=>{Z=!0,D(ft,E)};(m(p,g)||m("uno.3V3",g))&&et("Curto-circuito: o 5V est\xE1 ligado direto no GND",u),d>=0&&m(M(d,"+"),M(d,"-"))&&et("Curto-circuito: o + e o \u2212 das pilhas est\xE3o ligados um no outro",d),d>=0&&(m(M(d,"+"),p)||m(M(d,"+"),"uno.3V3"))&&et("As pilhas (7,4 V) est\xE3o no pino 5V: isso queima a placa. Use o VIN",d),d>=0&&m(M(d,"+"),g)&&!Z&&et("O + das pilhas est\xE1 no GND",d);let J=h>=0&&d>=0&&m(M(h,f.v),M(d,"+"))&&m(M(h,f.g),M(d,"-")),ht=d>=0&&m(g,M(d,"-")),W=d>=0&&ht&&(m("uno.VIN",M(d,"+"))||J&&f.reg&&m(p,M(h,f.reg)));h>=0&&d>=0&&!Z&&(J||D(`A ponte H est\xE1 sem energia: ${m(M(h,f.v),M(d,"+"))?`ligue o \u2212 das pilhas no ${f.g==="-"?"\u2212":f.g}`:`ligue o + das pilhas no ${f.v}`}`,h),ht?W||D("A placa est\xE1 sem energia: ligue o + das pilhas no VIN"+(f.reg?", ou o 5V da ponte H no 5V":""),u):D("O GND da placa e o GND das pilhas precisam estar juntos",u));let nt=null;f?.log&&!m(M(h,f.log),p)&&!m(M(h,f.log),"uno.3V3")&&D(`Falta ligar o ${f.log} do driver no 5V: \xE9 a energia da l\xF3gica dele`,h),f?.stby&&!m(M(h,f.stby),p)&&!m(M(h,f.stby),"uno.3V3")&&(nt=V(M(h,f.stby),L)||null,nt||D("O driver est\xE1 em espera: ligue o STBY no 5V, ou num pino que o programa deixe em HIGH",h)),n.forEach((ft,E)=>{if(!za(ft.t)||h<0)return;let G=Zt=>f.out.findIndex(ye=>m(M(h,ye),M(E,Zt))),j=G("M+"),pt=G("M-"),Ct=ft.p[2]<0?"esquerdo":"direito";if(j<0||pt<0)return D(`O motor ${Ct} est\xE1 sem ${j<0&&pt<0?"os dois fios":"um dos fios"}`,E);if(j===pt)return D(`Os dois fios do motor ${Ct} est\xE3o na mesma sa\xEDda`,E);if(j>>1!==pt>>1)return D(`Os fios do motor ${Ct} est\xE3o em sa\xEDdas de motores diferentes`,E);let Lt=j>>1,Wt=f.ent[Lt],we=Wt.map(Zt=>V(M(h,Zt),L)),te=Wt.filter((Zt,ye)=>!we[ye]);if(te.length)return D(`Falta ligar ${te.length>1?te.slice(0,-1).join(", ")+" e "+te.at(-1):te[0]} ${f.reg?"da ponte H":"do driver"} na placa`,h);if(new Set(we).size<we.length)return D(`${Wt.slice(0,-1).join(", ")} e ${Wt.at(-1)} n\xE3o podem ficar no mesmo pino`,h);we[2]&&!l.includes(we[2])&&D(`O ${Wt[2]} precisa de um pino com ~: no pino ${we[2]}, o motor s\xF3 anda com for\xE7a total`,h,!1),B[E]=we[2]?`${we[2]} com ${we[0]} e ${we[1]}`:we.join(" e "),C[E]=(j%2?-1:1)*(ft.p[2]<0?1:-1)}),n.forEach((ft,E)=>{if(!_u(ft.t))return;let G=ft.p[2]<0?"esquerdo":"direito",j=[];!m(M(E,"VCC"),p)&&!m(M(E,"VCC"),"uno.3V3")&&j.push("VCC"),m(M(E,"GND"),g)||j.push("GND");let pt=V(M(E,"C1"),L),Ct=V(M(E,"C2"),L);if(pt||j.push("C1"),j.length)return D(`O encoder do motor ${G} est\xE1 sem ${j.length>1?j.slice(0,-1).join(", ")+" e "+j.at(-1):j[0]}`,E,!1);T[E]={a:pt,b:Ct||null},(r?["2","3","18","19","20","21"]:["2","3"]).includes(pt)||D(`O C1 do encoder ${G} est\xE1 no pino ${pt}: ${r?"no Mega, s\xF3 os pinos 2, 3 e 18 a 21":"no Uno, s\xF3 os pinos 2 e 3"} t\xEAm interrup\xE7\xE3o externa`,E,!1)});{let ft=(j,pt,Ct)=>m(M(j,"SDA"),pt)&&m(M(j,"SCL"),Ct),E=n.findIndex((j,pt)=>j.t==="tca"&&ft(pt,"uno.SDA","uno.SCL"));n.forEach((j,pt)=>{if(!(j.t in Ar))return;let Ct=m(M(pt,"VCC"),p)||m(M(pt,"VCC"),"uno.3V3"),Lt=m(M(pt,"GND"),g),Wt=ft(pt,"uno.SDA","uno.SCL")?null:void 0;if(Wt===void 0&&E>=0&&j.t!=="tca")for(let ye=0;ye<8;ye++)ft(pt,M(E,"SD"+ye),M(E,"SC"+ye))&&(Wt=ye);let we=j.t==="vl"&&V(M(pt,"XSHUT"),L)||null;if(Wt!==void 0&&Ct&&Lt&&_.push({i:pt,t:j.t,a:Ar[j.t],ch:Wt,...we?{xs:we}:{}}),j.t==="mpu")return;let te=j.n?`\u201C${j.n}\u201D`:j.t==="pca"?"A placa de servos":j.t==="lcd"?"A tela LCD":"O multiplexador",Zt=[...Ct?[]:["VCC"],...Lt?[]:["GND"]];if(Zt.length)return D(`${te} est\xE1 sem ${Zt.join(" e ")}`,pt,!1);if(Wt===void 0)return D(m(M(pt,"SDA"),"uno.SCL")||m(M(pt,"SCL"),"uno.SDA")?`${te} est\xE1 com o SDA e o SCL trocados`:`${te} est\xE1 sem o I2C: SDA vai no SDA (ou ${o}) e SCL vai no SCL (ou ${a})${["tca","pca","lcd"].includes(j.t)?"":", ou num canal do multiplexador"}`,pt,!1);My.has(j.t)&&(B[pt]=Wt==null?"I2C":`I2C ${Wt}`),j.t==="pca"&&!m(M(pt,"V+"),p)&&D("A placa de servos est\xE1 sem for\xE7a nos servos: ligue o V+ no 5V",pt,!1)});let G=new Set;for(let j of _)for(let pt of _)if(j.i<pt.i&&j.a===pt.a&&(j.ch==null||pt.ch==null||j.ch===pt.ch)&&!G.has(pt.i)){G.add(pt.i);let Ct=Wt=>n[Wt.i].n?`\u201C${n[Wt.i].n}\u201D`:"m\xF3dulo",Lt=Ct(j);D(`${Lt[0].toUpperCase()+Lt.slice(1)} e ${Ct(pt)} t\xEAm o mesmo endere\xE7o I2C (0x${j.a.toString(16)}). ${j.t==="vl"&&pt.t==="vl"?j.xs||pt.xs?`Comece com um deles desligado pelo pino ${j.xs||pt.xs} (XSHUT) e mude o endere\xE7o do outro`:"Ligue o XSHUT de um deles num pino para mudar o endere\xE7o, ou use o multiplexador":"Ponha cada um em um canal do multiplexador TCA9548A"}`,pt.i,!1)}}n.forEach((ft,E)=>{if(!gf[ft.t])return;let[G,j,pt]=gf[ft.t],Ct=G.map(Wt=>V(M(E,Wt),L)||null),Lt=Ct.every(Wt=>!Wt)?[G.length>1?"R, G e B":G[0]]:[];if(m(M(E,j),g)||Lt.push("\u2212"),Lt.length)return D(`${pt} est\xE1 sem ${Lt.join(" e ")}`,E,!1);R.push({i:E,t:ft.t,p:Ct})});let ot={tcs:"VCC",tcrt:"VCC",hc:"VCC",mpu:"VCC",sv:"VCC",svg:"VCC",svm:"VCC",svc:"VCC",ir:"VCC"},Mt=n.findIndex(ft=>ft.t==="pca"),dt=ft=>{if(Mt<0)return null;for(let E=0;E<16;E++)if(m(ft,M(Mt,"S"+E)))return _.some(G=>G.t==="pca")?"S"+E:null;return null};n.forEach((ft,E)=>{if(!ot[ft.t]&&ft.t!=="fc")return;let G=ft.n?`\u201C${ft.n}\u201D`:Mu.has(ft.t)?"o servo":"o girosc\xF3pio",j=[];ft.t!=="fc"?(!m(M(E,"VCC"),p)&&!m(M(E,"VCC"),"uno.3V3")&&j.push("VCC"),m(M(E,"GND"),g)||j.push("GND")):m(M(E,"C"),g)||j.push("C no GND");let pt={tcs:["OUT"],tcrt:["A0"],hc:["TRIG","ECHO"],fc:["NA"],sv:["SINAL"],svg:["SINAL"],svm:["SINAL"],svc:["SINAL"],ir:["OUT"],mpu:["SDA","SCL"]}[ft.t],Ct=pt.map(Lt=>V(M(E,Lt),L)||(Mu.has(ft.t)?dt(M(E,Lt)):null)||(ft.t==="mpu"&&m(M(E,Lt),"uno."+Lt)?Lt:null));if(pt.forEach((Lt,Wt)=>{Ct[Wt]||j.push(Lt)}),j.length)return D(`${G[0].toUpperCase()+G.slice(1)} est\xE1 sem ${j.join(" e ")}`.replace("sem C no GND","sem o fio do GND"),E,!1);if(ft.t==="mpu")return(Ct[0]==="SDA"||Ct[0]===o)&&(Ct[1]==="SCL"||Ct[1]===a)?B[E]="I2C":D(`No girosc\xF3pio, SDA vai no SDA (ou ${o}) e SCL vai no SCL (ou ${a})`,E,!1);if(ft.t==="hc"){if(Ct[0]===Ct[1])return D(`${G} est\xE1 com TRIG e ECHO no mesmo pino`,E,!1);B[E]=Ct.join(" e ");return}B[E]=Ct[0]});let At=new Map,Nt=(ft,E)=>{At.has(ft)&&At.get(ft)!==E&&D(`O pino ${ft} tem dois m\xF3dulos ao mesmo tempo`,E,!1),At.set(ft,E)};B.forEach((ft,E)=>{if(!(!ft||za(n[E].t)||ft.startsWith("I2C")))for(let G of ft.split(" e "))Nt(G,E)}),T.forEach((ft,E)=>{if(ft)for(let G of[ft.a,ft.b])G&&Nt(G,E)});for(let ft of R)for(let E of ft.p)E&&Nt(E,ft.i);return(T.some(Boolean)||R.length||!f?.reg)&&B.forEach((ft,E)=>{if(ft&&za(n[E].t))for(let G of df(ft))Nt(G,E)}),{pt:B,sinal:C,erros:A,curto:Z,placa:W,ponte:J,enc:T,i2c:_,sai:R,stby:nt}}var by={m:["5 e 6","9 e 10","3 e 11"],c:["A0","A1","A2","A3"],d:["7 e 8","12 e 13"],t:["2","4"],s:["10","9","4","2"]},Sy={tt:"m",n20:"m",jga:"m",jgae:"m",n20e:"m",sv:"s",svg:"s",svm:"s",svc:"s",ir:"t",tcs:"c",tcrt:"c",hc:"d",fc:"t"},wy=new Set(["pca","lcd","svm","svc","tcs","tcrt","hc","mpu","fc","sv","svg","ir","vl","tcs3","tca","jgae","n20e","led","rgb","bz"]),Ay={tcs:"OUT",tcrt:"A0",fc:"NA",sv:"SINAL",svg:"SINAL",svm:"SINAL",svc:"SINAL",ir:"OUT"};function _f(n,t=null){let e=n.map(W=>({...W,...bu[W.t]&&!ka(W.t)?{w:{...W.w||{}}}:{}})),i=Us(e,"uno"),s=D0(e),r=s>=0?wr[e[s].t]:null,o=s>=0?e[s].t:"",a=Us(e,"pilha"),c=Us(e,"proto"),l=Us(e,"tca"),u=Us(e,"pca"),h=e.some(W=>W.t==="mega"),f=["SDA",h?"20":"A4"],d=["SCL",h?"21":"A5"];if(i<0)return n.map(W=>W);let m=new Set;e.forEach((W,nt)=>{for(let ot in W.w||{})m.add(`${W.w[ot][0]}.${W.w[ot][1]}`)});let M=(W,nt)=>nt.find(ot=>!m.has(`${W}.${ot}`))||nt[0],g=W=>W.find(nt=>!m.has("uno."+nt)&&!A.has(nt)),p=(W,nt,ot,Mt,dt)=>{!Mt||t!=null&&t!==W||e[W].w[nt]||Us(e,ot)<0||(e[W].w[nt]=[ot,Mt,dt],m.add(`${ot}.${Mt}`))},A=new Set(e.flatMap(W=>W.pt&&!String(W.pt).startsWith("I2C")&&!(W.t in Ar)&&!(za(W.t)&&r?.stby)?[W.pt,...df(W.pt)]:[])),B=W=>{let nt=by[Sy[W.t]];if(W.pt&&nt.includes(W.pt))return W.pt;let ot=nt.find(Mt=>!A.has(Mt)&&Mt.split(" e ").every(dt=>!m.has("uno."+dt)));return ot&&A.add(ot),ot},C=(W,nt)=>[...nt].map(ot=>ot+W),D=W=>m.has("proto."+W),T=W=>W==="V"?[...C(1,"abcde"),...C(2,"fghij"),...D("a4")?C(4,"bcde"):[],...D("f5")?C(5,"ghij"):[]]:[...C(17,"abcde"),...C(16,"fghij"),...D("a14")?C(14,"bcde"):[],...D("f13")?C(13,"ghij"):[]],_=(W,nt,ot)=>{let Mt=ot==="V"?0:1;if(c<0)return p(W,nt,"uno",ot==="V"?"5V":M("uno",["GND","GND2","GND3"]),Mt);let dt=T(ot).find(At=>!D(At)&&!e[c].w[At]);dt&&p(W,nt,"proto",dt,Mt)},R=e.map((W,nt)=>nt).filter(W=>wy.has(e[W].t)),V=R.length+(r?.log?2:0);if(c>=0&&V){let W=t;t=null,e[c].w.a1||p(c,"a1","uno","5V",0),e[c].w.a17||p(c,"a17","uno",M("uno",["GND","GND2"]),1),V>3&&(D("f2")||p(c,"e1","proto","f2",0),D("f16")||p(c,"e17","proto","f16",1)),V>7&&(D("a4")||p(c,"j2","proto","a4",0),D("a14")||p(c,"j16","proto","a14",1)),V>10&&(D("f5")||p(c,"e4","proto","f5",0),D("f13")||p(c,"e14","proto","f13",1)),t=W}s>=0&&(p(s,r.v,"pilha","+",0),p(s,r.g,"pilha","-",1),r.reg&&(p(s,r.reg,"uno","VIN",0),e[s].w[r.reg]?.[1]==="VIN"&&(e[s].w[r.reg]=null)),r.log&&_(s,r.log,"V"),r.stby&&_(s,r.stby,"V")),r?.reg&&e[s].w[r.reg]===null&&delete e[s].w[r.reg],a>=0&&(p(a,"+","uno","VIN",0),p(a,"-","uno",M("uno",["GND2","GND","GND3"]),1)),e.map((W,nt)=>nt).filter(W=>za(e[W].t)).sort((W,nt)=>e[W].p[2]-e[nt].p[2]).slice(0,2).forEach((W,nt)=>{let ot=e[W],Mt=ot.p[2]<0,dt=r?.stby?null:B(ot);if(s<0)return;let[At,Nt]=r.out.slice(nt*2,nt*2+2);p(W,"M+",o,Mt?At:Nt,0),p(W,"M-",o,Mt?Nt:At,1);let ft=t,E=r.ent[nt];if(t===W&&(t=s),dt)dt.split(" e ").forEach((G,j)=>p(s,E[j],"uno",G,[[3,4],[5,2]][nt][j]));else if(r.stby){p(s,E[2],"uno",g(["5","6","9","10","11","3"]),6);for(let G of[0,1])p(s,E[G],"uno",g(["7","8","4","9","12","13","A3","A2"]),[[3,4],[5,2]][nt][G])}t=ft});let Z=R.filter(W=>e[W].t in Ar&&(l<0||["mpu","tca","pca","lcd"].includes(e[W].t))),et=W=>R.filter(nt=>e[nt].t in Ar&&!Z.includes(nt)).indexOf(W),J=Z.filter(W=>e[W].t==="vl");if(c>=0&&Z.length>1){let W=t;t=null,!e[c].w.a8&&!Z.some(nt=>e[nt].w.SDA)&&(p(c,"a8","uno","SDA",8),p(c,"a10","uno","SCL",7)),t=W}let ht=W=>{let nt=et(W);if(nt>=0){nt<8&&(p(W,"SDA","tca","SD"+nt,8),p(W,"SCL","tca","SC"+nt,7));return}c>=0&&e[c].w.a8?.[1]==="SDA"?(p(W,"SCL","proto",C(10,"bcde").find(ot=>!D(ot)),7),p(W,"SDA","proto",C(8,"bcde").find(ot=>!D(ot)),8)):(p(W,"SCL","uno",d.find(ot=>!m.has("uno."+ot)),7),p(W,"SDA","uno",f.find(ot=>!m.has("uno."+ot)),8))};for(let W of R){let nt=e[W],ot=nt.t in gf;if(u>=0&&Mu.has(nt.t)&&!nt.w.SINAL){let dt=Array.from({length:16},(At,Nt)=>Nt).find(At=>!m.has("pca.S"+At));if(dt!=null){p(W,"GND","pca","G"+dt,9),p(W,"VCC","pca","V"+dt,0),p(W,"SINAL","pca","S"+dt,5);continue}}if(nt.t==="pca"&&_(W,"V+","V"),ot?_(W,"-","G"):(nt.t!=="fc"&&_(W,"VCC","V"),nt.t==="fc"?_(W,"C","G"):_(W,"GND","G")),ot||_u(nt.t))continue;if(nt.t in Ar){ht(W),J.length>1&&J.indexOf(W)>0&&p(W,"XSHUT","uno",g(["4","8","7","12","13","A3"]),6);continue}let Mt=B(nt);if(Mt)if(nt.t==="hc"){let[dt,At]=Mt.split(" e ");p(W,"TRIG","uno",dt,6),p(W,"ECHO","uno",At,9)}else p(W,Ay[nt.t],"uno",Mt,Mu.has(nt.t)?5:2+W%4)}for(let W of R.filter(nt=>_u(e[nt].t)))p(W,"C1","uno",g(["2","3"])||g(["4","8","12","13"]),3);for(let W of R.filter(nt=>_u(e[nt].t)))p(W,"C2","uno",g(["4","8","11","7","12","13","A3","A2"]),4);for(let W of R){let nt=e[W].t;nt==="rgb"?["R","G","B"].forEach((ot,Mt)=>p(W,ot,"uno",g(["11","10","9","6","5","3"])||g(["13","12","4","2","A3","A2","A1"]),[0,3,4][Mt])):nt==="bz"?p(W,"S","uno",g(["4","13","12","2","8","A3","A2","A1"]),7):nt==="led"&&p(W,"+","uno",g(["13","12","4","2","8","7","A3","A2","A1","A0"]),0)}return e}var B0={borracha:.8,silicone:1.1,plastico:.3,esteira:.9,elo:.45};var N0=.3,U0=.35,F0={lego:{g:500,x:-5,h:45,mu:.8,T:18,reg:1},ard:{g:500,x:-5,h:45,mu:.8,T:8,reg:0}},Su=n=>n.fi||(n.kit==="ard"?F0.ard:F0.lego);function Ty(n,t){let e=Su(n),i=e.g/1e3*9.8,s=1/Math.sqrt(1+t*t),r=t*s;if(n.est)return i*s*(n.lv??1);let o=n.ap||-50;return Math.max(0,Math.min(i*s,i*(s*(e.x-o)-r*e.h)/-o))}function Ey(n,t,e){if(!n)return Math.abs(t)<=N0*2?0:-Math.sign(t)*(Math.abs(t)-N0*2)*.6;let i=Math.sign(n),s=t*i,r=e?Math.min(Math.abs(n),1-s):Math.abs(n)-s;return i*(r>0?Math.min(r,1.6):r>-U0?0:(r+U0)*.6)}var O0=(n,t)=>{let e=Su(n);return 2*e.T*10/(n.roda/2)*(e.reg?1:Math.min(1,Math.abs(t)))};function z0(n,t,e,i=Su(n).mu){let s=Su(n),r=t*Math.PI/180,o=s.g/1e3*9.8,a=o*Math.sin(r),c=Ty(n,Math.tan(r)),l=i*c,u=O0(n,e),h=O0(n,1),f=Ey(e,Math.min(a,l)/h,s.reg),m=(n.est?s.x<-n.est/2+s.h*Math.tan(r):n.ap<0?s.x-s.h*Math.tan(r)<n.ap:s.x-s.h*Math.tan(r)<0)?"tomba":e?a>l?f>.02?"derrapa":"fraco":f<-.001?"desce":f<.02?"fraco":f<Math.min(.5*e,.12)?"lento":"sobe":"parado";return{puxa:a,agarra:l,empurra:u,N:c,v:f,res:m,parado:h}}var X0=(n,t)=>[0,1,2].map(e=>[0,1,2].map(i=>n[e][0]*t[0][i]+n[e][1]*t[1][i]+n[e][2]*t[2][i])),So=[[[0,0,1],[0,1,0],[-1,0,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[0,-1,0],[1,0,0],[0,0,1]]],$0=[[1,0,0],[0,1,0],[0,0,1]],wu=(n,t)=>{let e=$0;for(;t--;)e=X0(n,e);return e},Cy=[$0,So[1],wu(So[1],2),wu(So[1],3),So[2],wu(So[2],3)],vs=Array.from({length:24},(n,t)=>X0(wu(So[0],t%4),Cy[t>>2])),hi=(n,t)=>{let e=vs[n];return[0,1,2].map(i=>e[i][0]*t[0]+e[i][1]*t[1]+e[i][2]*t[2]+0)},Ry=n=>xi.findIndex(t=>t[0]===n[0]&&t[1]===n[1]&&t[2]===n[2]),Va=vs.map((n,t)=>xi.map(e=>Ry(hi(t,e)))),k0=new Map,An=(n,t)=>{let e=n+"|"+t,i=k0.get(e);if(!i){let s=Vt[n];k0.set(e,i={cel:s.cel.map(u=>hi(t,u)),enc:s.enc.map(u=>[...hi(t,u),Va[t][u[3]],u[4]])}),i.lim=[0,1,2].map(u=>[Math.min(...i.cel.map(h=>h[u])),Math.max(...i.cel.map(h=>h[u]))]);let r=Va[t][4],o=u=>Va[t][u*2]>>1,a=new Map,c=(u,h,f)=>{let d=a.get(bn(...u));d?d.some(m=>m.a===h)||d.push({a:h,x:f}):a.set(bn(...u),[{a:h,x:f}])};for(let[u,h,f,d]of s.x||[])c(hi(t,[u,h,f]),o(d),!0);for(let[u,h,f,d]of s.passa||[])c(hi(t,[u,h,f]),o(d),!1);let l=new Set(i.enc.filter(u=>u[4]==="p").map(u=>bn(u[0],u[1],u[2])*8+u[3]));for(let u of i.enc)u[4]==="p"&&l.has(bn(u[0],u[1],u[2])*8+(u[3]^1))&&c(u,u[3]>>1,!1);i.dirZ=r,i.fina=s.fina?new Set(s.fina.map(u=>bn(...hi(t,u)))):null,i.fio=!!s.fio,i.eixo=s.fio||s.eng||s.dedo||s.tipo==="bucha"||s.tipo==="roda"?r>>1:null,i.furos=a,i.furo=(u,h,f,d)=>a.get(bn(u,h,f))?.find(m=>m.a===d)}return i};var bn=(n,t,e)=>n+64|t+64<<7|e+64<<14,V0={x:22,z:16,y:26,n:200};var Ks=n=>An(n.t,n.r).cel.map(t=>[t[0]+n.p[0],t[1]+n.p[1],t[2]+n.p[2]]);function Mf(n,t=null){let e=new Map;return e.l=n,n.forEach((i,s)=>{if(!(i===t||t?.has?.(i)))for(let r of Ks(i)){let o=bn(...r);e.has(o)?e.get(o).push(s):e.set(o,[s])}}),e}function Iy(n,t,e,i,s){let r=An(n.t,n.r),o=An(t.t,t.r);return r.fio&&o.fio?!1:r.fio?!!o.furo(e-t.p[0],i-t.p[1],s-t.p[2],r.eixo):o.fio?!!r.furo(e-n.p[0],i-n.p[1],s-n.p[2],o.eixo):r.fina&&o.fina&&r.fina.has(bn(e-n.p[0],i-n.p[1],s-n.p[2]))&&o.fina.has(bn(e-t.p[0],i-t.p[1],s-t.p[2]))?!0:!!(Vt[n.t].eng&&Vt[t.t].eng&&hu(n,t)&&Na(n,e,i,s)&&Na(t,e,i,s))}function Py(n,t=null){let e=new Map;return n.forEach((i,s)=>{if(!(i===t||t?.has?.(i)))for(let r of An(i.t,i.r).enc)e.set(bn(r[0]+i.p[0],r[1]+i.p[1],r[2]+i.p[2])*8+r[3],[s,r[4]])}),e}function Dy(n,t){let e=[];for(let i of An(n.t,n.r).enc){let s=xi[i[3]],r=i[0]+n.p[0],o=i[1]+n.p[1],a=i[2]+n.p[2],c=t.get(bn(r+s[0],o+s[1],a+s[2])*8+(i[3]^1));c&&e.push({i:c[0],a:i[4],b:c[1],p:[r+s[0]/2,o+s[1]/2,a+s[2]/2],d:i[3]})}return e}var pu=(n,t,e)=>{let i=n.ex,s=t.ex;return!i&&!s?!0:i?.length>3||s?.length>3?!1:[0,1,2].every(r=>r===e||Math.abs((i?.[r]||0)-(s?.[r]||0))<.2)};function Ly(n,t){let e=[];return n.forEach((i,s)=>{for(let r of i.co||[]){let o=[0,1,2].map(m=>i.p[m]+r[m]),a=(t.get(bn(...o))||[]).filter(m=>m!==s),c=m=>!!Vt[n[m].t].fio,l=r[3]?a.find(c):a.find(m=>!c(m))??a[0];if(l==null)continue;let u=Vt[n[l].t],h=hi(n[l].r,[0,0,1]),f=o.map((m,M)=>m-n[l].p[M]),d=f[0]*h[0]+f[1]*h[1]+f[2]*h[2];e.push({i:s,j:l,rot:u.porta==="m"&&Ny(u)&&Math.abs(d)>=Uy(u)&&Math.hypot(...f.map((m,M)=>m-h[M]*d))<1.2})}}),e}var Ny=n=>!n.kit.includes("ard"),Uy=n=>Math.max(1,...n.enc.filter(t=>t[4]==="e"&&t[3]===4).map(t=>t[2])),G0=new Map;function Fy(n,t){let e=n+"|"+t,i=G0.get(e);if(i)return i;let s=Vt[n],r=new Set(s.cel.map(String)),o=new Set(s.enc.map(l=>l.slice(0,4).join())),a=[],c=(l,u,h,f)=>{let d=xi[f];!r.has([l+d[0],u+d[1],h+d[2]].join())&&!o.has([l,u,h,f].join())&&(o.add([l,u,h,f].join()),a.push([l,u,h,f]))};if(s.tipo==="moldura")for(let[l,u,h,f,d]of s.enc)d==="p"&&c(l,u,h,f^1);if(["bloco","viga","bucha","moldura"].includes(s.tipo))for(let[l,u,h,f]of s.x||[])for(let d of[f*2,f*2+1])c(l,u,h,d);return G0.set(e,i=a.map(([l,u,h,f])=>[...hi(t,[l,u,h]),Va[t][f]])),i}function Oy(n,t,e){let i=new Map,s=[],r=(a,c)=>bn(...a)*8+c;n.forEach((a,c)=>{if(!Vt[a.t].fio)for(let l of[...An(a.t,a.r).enc.filter(u=>u[4]==="p").map(u=>[...u.slice(0,4),0]),...Fy(a.t,a.r).map(u=>[...u,1])]){let u=[0,1,2].map(f=>l[f]+a.p[f]),h=r(u,l[3]);(i.get(h)||i.set(h,[]).get(h)).push([c,l[4],u,l[3]])}});let o=[];for(let a of i.values())for(let[c,l,u,h]of a){if(h&1)continue;let f=xi[h];for(let[d,m]of i.get(r([u[0]+f[0],u[1]+f[1],u[2]+f[2]],h^1))||[])c!==d&&(l||m)&&pu(n[c],n[d],h>>1)&&o.push({i:d,de:c,a:"p",b:"p",d:h,p:[u[0]+f[0]/2,u[1]+f[1]/2,u[2]+f[2]/2]})}for(let a=!0;a&&t.size;){a=!1;for(let c of o){let l=t.has(c.i),u=t.has(c.de);if(l===u)continue;let h=[l?c.i:c.de];for(let f of o)(f.i===h[0]||f.de===h[0])&&!t.has(f.i===h[0]?f.de:f.i)&&s.push(f);for(e[c.i].add(c.de),e[c.de].add(c.i),t.delete(h[0]);h.length;)for(let f of e[h.pop()])t.delete(f)&&h.push(f);a=!0}}return s}var H0=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],M0=(n,t,e)=>{let i=t*Math.PI/180,s=Math.cos(i),r=Math.sin(i),o=(n[0]*e[0]+n[1]*e[1]+n[2]*e[2])*(1-s);return[e[0]*s+(n[1]*e[2]-n[2]*e[1])*r+n[0]*o,e[1]*s+(n[2]*e[0]-n[0]*e[2])*r+n[1]*o,e[2]*s+(n[0]*e[1]-n[1]*e[0])*r+n[2]*o]},Tr=n=>String(+n.toFixed(1)).replace(".",","),Er=n=>Vt[n.t].n;var W0=n=>n==="g"||n==="d";function By(n,t){if(t.tp==="g")return{i:t.i,j:t.j,a:t.d>>1,o:t.o};let e=n[t.i],i=n[t.j],s=hi(e.r,[1,0,0]).findIndex(f=>f),r=hi(i.r,[1,0,0])[s];if(!r)return null;let o=Vt[i.t].fuso||Vt[e.t].fuso;if(o){let f=Vt[i.t].fuso?r:-hi(e.r,[1,0,0])[s];return{i:t.i,j:t.j,a:s,o:t.o,lin:1,cur:f>0?[0,o.curso]:[-o.curso,0]}}if(t.n<4)return null;let a=f=>{let d=An(f.t,f.r).enc.filter(m=>m[4]==="d").map(m=>m[s]+f.p[s]);return[Math.min(...d),Math.max(...d)]},[c,l]=a(e),[u,h]=a(i);return{i:t.i,j:t.j,a:s,o:t.o,lin:1,cur:[(u+3-l)*ie,(h-3-c)*ie]}}var zy=n=>{if(Vt[n.t].cria){let e=Ks(n);return[0,1,2].map(i=>e.reduce((s,r)=>s+r[i],0)/e.length)}let t=An(n.t,n.r).lim;return[0,1,2].map(e=>n.p[e]+(t[e][0]+t[e][1])/2)};function bf(n,t){n.some(O=>!Vt[O.t])&&(n=n.filter(O=>Vt[O.t]));let e=t==="ard"&&(xf(n)||n.some(O=>P0.has(O.t)))?L0(n):null;e&&(n=n.map((O,ct)=>{if(!Vt[O.t].porta)return O;let{pt:bt,...vt}=O;return e.pt[ct]?{...vt,pt:e.pt[ct]}:vt}));let i=ff[t],s=[],r=(O,ct,bt=[],vt=!0)=>s.some(Xt=>Xt.msg===ct)||s.push({ok:O,msg:ct,alvos:bt,grave:!O&&vt}),o=Mf(n),a=Py(n),c=n.map(()=>new Set),l=n.map(()=>[]),u=[],h=new Set;for(let[O,ct]of o)if(ct.length>1){let bt=(O&127)-64,vt=(O>>7&127)-64,Xt=(O>>14&127)-64;for(let ve=0;ve<ct.length;ve++)for(let Pe=0;Pe<ve;Pe++)!n[ct[ve]].ex&&!n[ct[Pe]].ex&&!Iy(n[ct[ve]],n[ct[Pe]],bt,vt,Xt)&&(h.add(ct[ve]),h.add(ct[Pe]))}let f=new Map;n.forEach((O,ct)=>{for(let bt of Dy(O,a))if(!(bt.i===ct||!pu(O,n[bt.i],bt.d>>1))){if(W0(bt.a)||W0(bt.b)){if(bt.a!==bt.b)continue;if(ct<bt.i){let vt=ct*1e4+bt.i,Xt=f.get(vt);Xt?Xt.n++:f.set(vt,{i:ct,j:bt.i,tp:bt.a,d:bt.d,n:1,o:[0,1,2].map(ve=>Math.round(bt.p[ve]-xi[bt.d][ve]/2))})}c[ct].add(bt.i),c[bt.i].add(ct);continue}c[ct].add(bt.i),c[bt.i].add(ct),bt.a==="e"||bt.b==="e"?l[ct].push(bt):ct<bt.i&&u.push({...bt,de:ct})}});let d=v0(n,o);for(let O of d)c[O.e].add(O.j),c[O.j].add(O.e);let m=n.some(O=>O.co)?Ly(n,o):[];for(let O of m)c[O.i].add(O.j),c[O.j].add(O.i);let M=n.findIndex(O=>Vt[O.t].cerebro),g=new Set(n.keys());if(n.length){let O=[M<0?0:M];for(g.delete(O[0]);O.length;)for(let ct of c[O.pop()])g.delete(ct)&&O.push(ct)}M>=0&&g.size&&t!=="ard"&&u.push(...Oy(n,g,c));let p={spike:"o hub",ev3:"o bloco EV3",ard:"a placa Arduino"}[t],A=t!=="ard"&&n.filter(O=>Vt[O.t].cerebro).length>1;if(r(M>=0,A?`Tem dois ${t==="spike"?"hubs":"blocos"}: o 1 anda, e os dois trocam mensagens por Bluetooth`:M>=0?`Tem ${p}`:`Falta ${p}`),t==="ard"){let O=n.some(vt=>vt.t==="pilha"),ct=n.map((vt,Xt)=>Xt).filter(vt=>Vt[n[vt].t].ponte),bt=ct.length>0;ct.length>1&&r(!1,"O rob\xF4 tem duas pontes H. Deixe s\xF3 uma: os dois motores ficam nela",ct),r(O&&bt,O&&bt?n[ct[0]].t==="l298"?"Tem pilhas e ponte H":`Tem pilhas e ${Vt[n[ct[0]].t].n[0].toLowerCase()}${Vt[n[ct[0]].t].n.slice(1)}: quase toda a tens\xE3o chega aos motores`:`Falta ${[!O&&"o suporte de pilhas",!bt&&"a ponte H, que liga os motores \xE0 placa"].filter(Boolean).join(" e ")}`)}let B=n.map((O,ct)=>ct).filter(O=>Vt[n[O].t].pi),C=B[0]??-1,D=C>=0?Vt[n[C].t].pi:0,T=Sf(n),_=T[0]??-1,R=C>=0&&n.some(O=>O.t==="pb");if(C>=0?(R&&A?r(!1,"Escolha: dois hubs, ou um hub com o Raspberry. Os dois juntos o Roboline ainda n\xE3o roda",[C]):R?r(!0,`Tem ${Vt[n[C].t].n}, ligado ao ${t==="ard"?"Arduino":"hub"} pelo cabo USB`):r(!1,t==="ard"?"O Raspberry est\xE1 desligado: falta o power bank. As pilhas dos motores n\xE3o d\xE3o conta dele":"O Raspberry est\xE1 desligado: falta o power bank. A porta USB do hub n\xE3o manda energia para ele",[C],!1),_<0&&r(!1,"O Raspberry est\xE1 sem c\xE2mera",[C],!1),B.length>1&&r(!1,"O rob\xF4 tem dois Raspberry. Deixe s\xF3 um",B),T.length>D&&r(!1,`O ${Vt[n[C].t].n} s\xF3 tem ${D>1?"dois conectores":"um conector"} de c\xE2mera. ${D>1?"Tire as que sobraram":"Para usar as duas, troque pelo Raspberry Pi 5"}`,T.slice(D),!1)):_>=0&&r(!1,"A c\xE2mera precisa de um Raspberry Pi: ela n\xE3o encaixa no ".concat(t==="ard"?"Arduino":"hub"),[_],!1),e)for(let O of e.erros)r(!1,O.msg,[O.i],O.grave);let V=O=>{let ct=n[O];return Vt[ct.t].porta==="s"?1:t==="ard"&&hi(ct.r,[0,0,1])[2]?-(e?e.sinal[O]:1)*hi(ct.r,[0,0,1])[2]:-1},L=[...f.values()].map(O=>By(n,O)).filter(Boolean),Z=_0(n,{passa:d,pinos:u,eixos:l,cer:M,giro:V,juntas:L,cola:m}),et=Fa(n),J=O=>et.find(ct=>ct.ok&&ct.is.includes(O)),ht=O=>J(O)?2*yf(n[O].t)*ie:Vt[n[O].t].roda,W=O=>(O.baixo+.5)*ie,nt=O=>J(O.i)?2*Vi(n[O.i].t)*ie:O.d,ot=[];for(let O of Z.motores)if(!(O.trava||Vt[n[O.m].t].porta!=="m"))for(let[ct,bt]of O.K){let vt=Z.corpos.get(ct);vt.lin||vt.a!==2||vt.pai!==Z.base||n.forEach((Xt,ve)=>{let Pe=Vt[Xt.t];if(Pe.tipo!=="roda"||Z.de[ve]!==ct||An(Xt.t,Xt.r).eixo!==2)return;let Me=H0(Xt.p,hi(Xt.r,[0,0,Pe.meio]));if(Me[0]!==vt.o[0]||Me[1]!==vt.o[1])return;let jt=Xt.ex||[0,0,0];ot.push({i:ve,m:O.m,x:(Me[0]+jt[0])*ie,y:(Me[1]+jt[1]+.5)*ie,z:(Me[2]+jt[2])*ie,d:ht(ve),pe:J(ve)?W(J(ve)):(Me[1]+jt[1]+.5)*ie-ht(ve)/2,f:Me[2]>n[O.m].p[2]?1:-1,s:bt>0?-1:1,red:Math.abs(bt),M:O})})}let Mt=ot.filter(O=>O.f>0),dt=ot.filter(O=>O.f<0),At=new Map;for(let O of dt)for(let ct of Mt){if(!(O.m!==ct.m&&Math.abs(O.x-ct.x)<1.6&&Math.abs(O.y-ct.y)<1.6&&Vt[n[O.i].t].roda===Vt[n[ct.i].t].roda&&Math.abs(O.red-ct.red)<1e-6&&O.z<ct.z))continue;let bt=O.m+"|"+ct.m,vt=At.get(bt),Xt=J(O.i),ve=vt&&J(vt[0].i),Pe=vt&&vt[0].pe-O.pe;Xt&&Xt===ve||(!vt||((Xt||ve)&&Math.abs(Pe)>.5?Pe>0:O.d>vt[0].d||O.d===vt[0].d&&ct.z-O.z>vt[1].z-vt[0].z))&&At.set(bt,[O,ct])}let Nt=O=>O[0].pe,ft=[...At.values()].sort((O,ct)=>Math.abs(Nt(O)-Nt(ct))>1?Nt(O)-Nt(ct):ct[0].d-O[0].d||ct[1].z-ct[0].z-O[1].z+O[0].z),E=ft[0]||null,G=n.filter(O=>Vt[O.t].porta==="m").length;E?r(!0,`Dois motores com roda${E[0].red<.999?`, ${Tr(1/E[0].red)}\xD7 mais fortes e mais lentos`:E[0].red>1.001?`, ${Tr(E[0].red)}\xD7 mais r\xE1pidos e mais fracos`:""}`):(G<2&&n.filter(O=>Vt[O.t].cont).length>1&&s.push({ok:!0,info:1,msg:"Aqui, o servo cont\xEDnuo move garras, esteiras e rolos. Para as rodas, use motores com ponte H",alvos:[]}),r(!1,G<2?`${G?"Falta mais um motor":"Faltam dois motores"}, um de cada lado`:dt.length&&Mt.length?"As duas rodas motrizes precisam ser iguais e ficar na mesma linha":`Falta uma roda no motor da ${dt.length?"direita":Mt.length?"esquerda":"esquerda e no da direita"}`,ot.map(O=>O.i)));let[j,pt]=E||[],Ct=E&&J(j.i),Lt=E&&J(pt.i),Wt=E?Nt(E):0,we=O=>Math.abs(O-Wt)<=7,te=!!(Ct&&Lt),Zt=E&&ft.slice(1).find(O=>O.every(ct=>ct.m!==j.m&&ct.m!==pt.m)&&we(Nt(O))&&(te||O.every(ct=>J(ct.i))))||null,ye=new Set([...E||[],...Zt||[]].map(O=>J(O.i)).filter(Boolean)),Pt=E?et.filter(O=>O.ok&&!ye.has(O)&&we(W(O))):[],Ht=Pt.some(O=>O.z>0)&&Pt.some(O=>O.z<0),Ut=O=>ot.some(ct=>(ct.m===j.m||ct.m===pt.m)&&J(ct.i)===O),zt=Ht&&Pt.every(Ut),Bt=[];if(E){let O=ct=>Bt.push(...Z0(ct));if(te?(O(Ct),O(Lt)):(Zt||Ht)&&Bt.push(j.x/ie),Zt)for(let ct of Zt)J(ct.i)?O(J(ct.i)):Bt.push(ct.x/ie);Ht&&Pt.forEach(O)}let ae=te||!!Zt||Ht,ee=ae?[Math.min(...Bt),Math.max(...Bt)]:null,le=ae?(ee[0]+ee[1])/2*ie:E?j.x:0,de=E?(j.z+pt.z)/2:0,Le=E?nt(j):56,rt=Math.min(...n.map(O=>An(O.t,O.r).lim[1][0]+O.p[1]),99)*ie,We=E?j.pe:n.length?rt:0,Ge=t==="ard"&&wr[n.find(O=>wr[O.t])?.t]?.vd||1,ge=[],$t=new Set,nn=new Map;for(let O of Z.motores.sort((ct,bt)=>ct.m-bt.m)){let ct=O.m,bt=n[ct],vt=Vt[bt.t],Xt=vt.porta==="s",ve=Xt?vt.cont?"O servo cont\xEDnuo":"O servo":"O motor"+(bt.pt?` ${mu(bt.pt,A)}`:"");if(ot.some(ce=>ce.m===ct))continue;let Pe=n.map((ce,pn)=>pn).filter(ce=>ce!==ct&&O.K.size&&O.K.has(Z.dono[ce]));if(O.trava){r(!1,`${ve} ${O.trava==="preso"?"n\xE3o consegue girar: a pe\xE7a do eixo tamb\xE9m est\xE1 presa no rob\xF4":O.trava==="dentes"?"n\xE3o consegue girar: as engrenagens travam umas nas outras":O.trava==="fim"?"n\xE3o consegue girar: uma engrenagem n\xE3o move a rosca sem fim, s\xF3 o contr\xE1rio":O.trava==="dois"?`e ${n[O.com].pt?`o motor ${mu(n[O.com].pt,A)}`:"outro motor"} est\xE3o movendo as mesmas pe\xE7as`:"n\xE3o consegue girar: uma pe\xE7a est\xE1 presa em dois eixos ao mesmo tempo"}`,Pe.length?Pe:[ct],!1);continue}let Me=fu(n,Z,O).filter(ce=>ce.is.length),[jt,sn]=y0(n,o,Z,O,Me,{chao:We,sv:Xt&&!vt.cont}),Oe=ge.length;Me.forEach((ce,pn)=>{nn.set(ce.b,[Oe,pn]),ce.is.forEach(ni=>$t.add(ni))});let an=Me.map(ce=>{let pn=[ce.o[0]*ie-le,(ce.o[1]+.5)*ie-We,ce.o[2]*ie-de];return{u:[0,1,2].map(ni=>+(ni===ce.a)),...ce.lin?{lin:1}:{},k:ce.k,ef:ce.ef,via:ce.via,o:pn,pai:ce.pai,is:ce.is,...ce.dedo?{dedo:1}:{},...(()=>{let ni=[],Gi=[];for(let ns of ce.is)for(let kn of Ks(n[ns]))(ce.fixo.includes(ns)||Vt[n[ns].t].eng&&Na(n[ns],...kn)?Vt[n[ns].t].eng?Gi:[]:ni).push([kn[0]*ie-le,(kn[1]+.5)*ie-We,kn[2]*ie-de]);return{cel:[...ni,...Gi],nd:ni.length}})()}}),Ee=Me.flatMap(ce=>ce.is).sort((ce,pn)=>ce-pn);ge.push({p:bt.pt||"",m:ct,min:jt,max:sn,rpm:(vt.rpm||60)*(Xt?1:Ge),T:(vt.T||10)*(Xt?1:Ge),...Xt?vt.cont?{sc:1}:{sv:1}:{},is:Ee,cp:an,malhas:O.malhas.map(ce=>({a:ce.a,b:ce.b,tp:ce.tp,...ce.trava?{trava:1}:{}}))});let Ln=Ee.filter(ce=>Vt[n[ce].t].eng).length;r(!0,`${ve} move ${Ee.length>1?`${Ee.length} pe\xE7as`:Er(n[Ee[0]]).toLowerCase()}${Ln>1?`, com ${Ln} engrenagens`:""}`)}for(let O of ge)for(let ct of O.cp)ct.pai=nn.get(ct.pai)||null;let pe=(E||[]).flatMap((O,ct)=>fu(n,Z,O.M).filter(bt=>!bt.lin).map(bt=>({lado:ct,m:O.m,k:bt.k,is:bt.is,u:[0,1,2].map(vt=>+(vt===bt.a)),o:[bt.o[0]*ie,(bt.o[1]+.5)*ie,bt.o[2]*ie],f:bt.k/O.M.K.get(Z.de[O.i])})));Zt&&pe.push(...Zt.flatMap((O,ct)=>fu(n,Z,O.M).filter(bt=>!bt.lin).map(bt=>({lado:ct,dois:1,m:O.m,k:bt.k,is:bt.is,u:[0,1,2].map(vt=>+(vt===bt.a)),o:[bt.o[0]*ie,(bt.o[1]+.5)*ie,bt.o[2]*ie],f:bt.k/O.M.K.get(Z.de[O.i])}))));for(let O of Pt)for(let ct of O.is){let bt=Z.de[ct];if(bt==null||bt===Z.base)continue;let vt=n.map((Xt,ve)=>ve).filter(Xt=>Z.de[Xt]===bt);pe.some(Xt=>Xt.is.includes(ct))||pe.push({lado:O.z>0?1:0,livre:1,m:-1,k:1,is:vt,u:[0,0,1],o:[n[ct].p[0]*ie,(n[ct].p[1]+.5)*ie,n[ct].p[2]*ie],f:Ut(O)?1:Le/2/(Vi(n[ct].t)*ie)})}for(let O of et){let ct=O.ok&&!Pt.includes(O)&&pe.find(vt=>!vt.livre&&vt.is.some(Xt=>O.is.includes(Xt))),bt=ct&&O.is.find(vt=>ct.is.includes(vt));if(ct)for(let vt of O.is){let Xt=Z.de[vt],ve=Vi(n[bt].t)/Vi(n[vt].t);Xt==null||Xt===Z.base||pe.some(Pe=>Pe.is.includes(vt))||pe.push({...ct,livre:1,k:ct.k*ve,f:ct.f*ve,is:n.map((Pe,Me)=>Me).filter(Pe=>Z.de[Pe]===Xt),u:[0,0,1],o:[n[vt].p[0]*ie,(n[vt].p[1]+.5)*ie,n[vt].p[2]*ie]})}}{let O=n.map((bt,vt)=>vt).filter(bt=>Vt[n[bt].t].eng),ct=new Set;for(let bt of O)for(let vt of O){if(bt>=vt||Z.de[bt]===Z.de[vt])continue;let Xt=x0(n[bt],n[vt]);Xt==null||Xt<=.04||Xt>.6||ct.has(bt)||ct.has(vt)||Z.malhas.some(ve=>ve.a===bt||ve.b===bt)&&Z.malhas.some(ve=>ve.a===vt||ve.b===vt)||(ct.add(bt),ct.add(vt),r(!1,`Os dentes de ${Vt[n[bt].t].eng.z} e ${Vt[n[vt].t].eng.z} n\xE3o se encontram: faltam ${Tr(Xt*ie)} mm`,[bt,vt],!1))}}let xe=[],H=[];n.forEach((O,ct)=>{let bt=Vt[O.t],vt=An(O.t,O.r),Xt=(vt.lim[1][0]+O.p[1])*ie;if(bt.apoio&&O.r<4)Math.abs(Xt-We)<=7?xe.push({i:ct,x:O.p[0]*ie-le,z:O.p[2]*ie-de}):E&&(Xt<We?H:[]).push(ct);else if(bt.tipo==="roda"){if(E&&ct!==j.i&&ct!==pt.i){let ve=(O.p[1]+.5)*ie-ht(ct)/2;Math.abs(ve-We)<=7?xe.push({i:ct,x:O.p[0]*ie-le,z:O.p[2]*ie-de}):ve<We-7&&H.push(ct)}}else E&&Xt<We+1&&H.push(ct)});let P=0,xt=0,Ot=0;n.forEach(O=>{let ct=Vt[O.t],bt=An(O.t,O.r),vt=zy(O);P+=ct.g,xt+=ct.g*vt[0]*ie,Ot+=ct.g*(vt[1]+.5)*ie});for(let O of et)if(O.ok){let ct=O.tira?Y0:O.el*(O.sb?1.5:2),bt=O.c.length;P+=ct,xt+=ct*O.c.reduce((vt,Xt)=>vt+Xt[0],0)/bt*ie,Ot+=ct*(O.c.reduce((vt,Xt)=>vt+Xt[1],0)/bt+.5)*ie}let Tt=P?xt/P-le:0,x=P?Ot/P-We:45;ae&&xe.push({i:j.i,x:ee[0]*ie-le,z:0},{i:j.i,x:ee[1]*ie-le,z:0});for(let O of et)if(O.tira&&O.por)r(!1,ky(n,O),O.is,!1);else if(O.por==="perto")r(!1,"As rodas dentadas est\xE3o perto demais: deixe pelo menos 6 furos entre os eixos",O.is);else if(O.por)r(!1,`A esteira n\xE3o fecha: ${O.auto-O.el===1?"falta 1 elo":`faltam ${O.auto-O.el} elos`}`,O.is);else{let ct=new Set;for(let bt of q0(O))for(let vt of o.get(bt)||[])O.is.includes(vt)||ct.add(vt);ct.size?r(!1,`A esteira bate em ${Er(n[[...ct][0]]).toLowerCase()}`,[...ct]):O.tira?O.puxa<wf[0]&&r(!1,"A esteira de borracha est\xE1 frouxa e pode escapar: afaste um pouco os aros",O.is,!1):O.folga>1.75&&r(!1,`A esteira est\xE1 frouxa e pode escapar: tire ${O.el-O.auto===1?"1 elo":O.el-O.auto+" elos"}`,O.is,!1)}if(et.some(O=>O.ok)){let O=(jt,sn=[])=>s.push({ok:!0,info:1,msg:jt,alvos:sn}),ct=Zt&&nt(j)*j.red/(nt(Zt[0])*Zt[0].red),bt=et.filter(jt=>jt.ok),vt=bt.filter(jt=>jt.z>0),Xt=bt.filter(jt=>jt.z<0),ve=!vt.length!=!Xt.length;E&&(ve||!!Ct!=!!Lt)?r(!1,"Falta a esteira do outro lado",ve?bt.flatMap(jt=>jt.is):[j.i,pt.i]):te?Ct.el!==Lt.el?r(!1,"As duas esteiras precisam ter o mesmo n\xFAmero de elos",[j.i,pt.i]):r(!0,Ct.tira?"Esteira de borracha dos dois lados":`Esteira com ${Ct.el} elos de cada lado`):E&&!ve&&r(!0,"Tem esteira dos dois lados");let Pe=jt=>J(jt.i)?"a esteira":"a roda",Me=jt=>n[jt.m].pt?mu(n[jt.m].pt,A):"?";if(Zt&&O(`Roda e esteira no ch\xE3o, com quatro motores: ${Pe(j)} nas portas ${Me(j)} e ${Me(pt)}, ${Pe(Zt[0])} nas portas ${Me(Zt[0])} e ${Me(Zt[1])}. Ligue os quatro juntos: quem fica parado segura o rob\xF4${Math.abs(ct-1)>.02?`. Para andarem iguais, cada volta d${Pe(j)} pede ${String(Math.round(ct*100)/100).replace(".",",")} volta d${Pe(Zt[0])}`:""}`,Zt.map(jt=>jt.i)),Ht&&!zt&&O(`${te?"A segunda esteira":"A esteira"} n\xE3o tem motor: ela rola com o ch\xE3o e ajuda a apoiar`,Pt.flatMap(jt=>jt.is)),E){for(let jt of ot)if(jt.m===pt.m&&jt.i!==pt.i&&!J(jt.i)!=!J(pt.i)){let sn=jt.pe-We,Oe=an=>nt(an)*an.red*Math.PI/10;sn>1?O(`${Pe(jt)==="a roda"?"A roda":"A esteira"} fica ${Tr(sn)} mm acima do ch\xE3o: quem anda \xE9 ${Pe(pt)}`,[jt.i]):Math.abs(Oe(jt)-Oe(pt))>.3&&O(`No mesmo motor, ${Pe(pt)} anda ${Tr(Oe(pt))} cm por volta e ${Pe(jt)} anda ${Tr(Oe(jt))} cm: a que agarra menos patina`,[jt.i,pt.i])}}}if(E){let O=Math.min(0,...xe.map(vt=>vt.x)),ct=Math.max(0,...xe.map(vt=>vt.x)),bt=H.length&&J(H[0]);bt||(xe.length?M<0||(Tt<O||Tt>ct?r(!1,`O peso est\xE1 todo para ${Tt>0?"a frente":"tr\xE1s"} e o rob\xF4 tomba. Mude o apoio ou o que pesa mais`,xe.map(vt=>vt.i)):r(!0,"Fica em p\xE9")):r(!1,"Falta um apoio: s\xF3 com duas rodas o rob\xF4 tomba")),H.length&&r(!1,bt?"A esteira fica mais baixa que a roda do motor, e a roda n\xE3o encosta no ch\xE3o. Deixe as duas na mesma altura":`${Er(n[H[0]])} est\xE1 raspando no ch\xE3o`,H)}h.size&&r(!1,`${Er(n[[...h].at(-1)])} est\xE1 atravessando outra pe\xE7a`,[...h]),M<0&&g.clear(),g.size?r(!1,g.size===1?`${Er(n[[...g][0]])} est\xE1 sem encaixe`:`${g.size} pe\xE7as est\xE3o soltas`,[...g]):n.length>1&&M>=0&&r(!0,"Todas as pe\xE7as est\xE3o encaixadas"),n.length>V0.n&&r(!1,`O limite \xE9 de ${V0.n} pe\xE7as`);let y=[],v=[],w=[],I=[],$=[],b=!!(M>=0&&Vt[n[M].t].giro),U=A&&b,z=[];E&&[j,pt].some(O=>bo(n[O.m].pt))&&r(!1,"Ligue os dois motores das rodas no bloco 1: \xE9 ele que anda",[j.m,pt.m].filter(O=>bo(n[O].pt))),n.forEach((O,ct)=>{let bt=Vt[O.t];if(bt.porta&&!O.pt&&z.push(ct),bt.porta==="g"&&O.pt&&(bo(O.pt)?U=!0:b=!0),!bt.olho)return;let vt=xi[Va[O.r][bt.olho[3]]],Xt=H0(O.p,hi(O.r,bt.olho.slice(0,3))),ve=O.ex||[0,0,0],Pe=Math.round((Xt[0]+ve[0]+vt[0]/2)*ie-le),Me=Math.round((Xt[2]+ve[2]+vt[2]/2)*ie-de);if(bt.inc){let jt=vt[1]<0,sn=[1,2].some(Ee=>o.get(bn(...Xt.map((Ln,ce)=>Ln+vt[ce]*Ee)))?.some(Ln=>Ln!==ct));vt[1]>0?r(!1,"A c\xE2mera est\xE1 virada para cima",[ct],!1):sn&&r(!1,"H\xE1 uma pe\xE7a na frente da c\xE2mera",[ct],!1),$t.has(ct)&&r(!1,"A c\xE2mera est\xE1 numa parte que se mexe: a imagem vai sair do lugar",[ct],!1);let Oe={x:Math.round((Xt[0]+vt[0]*.6)*ie-le),y:Math.round((Xt[2]+vt[2]*.6)*ie-de),h:Math.round((Xt[1]+.5)*ie-We),inc:vt[1]>0?-90:jt?90:bt.inc[O.c??2]??30,a:jt||vt[1]>0||vt[0]>0?0:vt[0]<0?180:90*vt[2]};I[ct]=Oe;let an=T.indexOf(ct);R&&an<D&&E&&!sn&&!(vt[1]>0)&&($[an]=`C\xE2mera ${D>1&&T.length>1?an+" ":""}a ${Oe.h} mm do ch\xE3o, ${Math.abs(Oe.x)} mm ${Oe.x<0?"atr\xE1s":"\xE0 frente"} do eixo das rodas${Oe.y?` e ${Math.abs(Oe.y)} mm \xE0 ${Oe.y<0?"esquerda":"direita"}`:""}, inclinada ${Oe.inc}\xB0`);return}if(bt.porta==="c"){let jt=(Xt[1]+ve[1])*ie-We,sn=vt[1]<0&&[1,2].some(Ln=>o.get(bn(Xt[0],Xt[1]-Ln,Xt[2]))?.some(ce=>ce!==ct)),Oe=vt[1]?null:vt[0]>0?0:vt[0]<0?180:90*vt[2],an=Oe!=null&&[1,2].some(Ln=>o.get(bn(Xt[0]+vt[0]*Ln,Xt[1],Xt[2]+vt[2]*Ln))?.some(ce=>ce!==ct)),Ee=Oe!=null?!an:vt[1]<0&&jt>=2&&jt<=30&&!sn;E&&!Ee&&r(!1,vt[1]>0?`\u201C${O.n}\u201D est\xE1 virado para cima`:an?`H\xE1 uma pe\xE7a na frente de \u201C${O.n}\u201D`:sn?`H\xE1 uma pe\xE7a na frente de \u201C${O.n}\u201D`:jt>30?`\u201C${O.n}\u201D est\xE1 a ${Math.round(jt)} mm do ch\xE3o. Deixe entre 5 e 30 mm`:`\u201C${O.n}\u201D est\xE1 encostando no ch\xE3o`,[ct],!1),y.push({id:O.id,n:O.n,x:Pe,y:Me,p:O.pt||"",...Ee?{}:{cego:1},...Oe!=null?{ol:Oe,h:Math.round(jt+ie/2)}:{},...bt.tipo==="tcrt"?{pb:1}:{},...O.t==="tcs3"?{i2:1}:{}})}else{let jt=vt[0]>0?0:vt[0]<0?180:vt[2]?90*vt[2]:null;jt==null&&r(!1,`\u201C${O.n}\u201D precisa apontar para a frente, para tr\xE1s ou para um lado`,[ct],!1),(bt.porta==="d"?v:w).push({id:O.id,n:O.n,a:jt??0,x:Pe,y:Me,...bt.porta==="d"?{h:Math.round((Xt[1]+.5)*ie-We)}:{},p:O.pt||"",...O.t==="vl"?{i2:1}:{},...bt.infra?{ir:1}:{},...bt.ve?{ve:bt.ve}:{},...jt==null?{cego:1}:{}})}});for(let O of $)O&&r(!0,O);if(z.length&&t!=="ard"){let O=z.filter(vt=>Vt[n[vt].t].porta==="m"),ct=z.filter(vt=>Vt[n[vt].t].porta!=="m"),bt=vt=>n[vt].n?`\u201C${n[vt].n}\u201D`:Er(n[vt]).toLowerCase();O.length&&r(!1,O.length>1?`${O.length} motores est\xE3o com o cabo solto`:"Um motor est\xE1 com o cabo solto",O),ct.length&&r(!1,ct.length>1?`${ct.length} sensores est\xE3o com o cabo solto`:`${bt(ct[0])[0].toUpperCase()+bt(ct[0]).slice(1)} est\xE1 com o cabo solto`,ct,!1)}else z.length&&!e&&r(!1,`N\xE3o sobrou porta para ${Er(n[z[0]]).toLowerCase()}. O ${t==="ard"?"Arduino desta oficina":i.n} tem ${t==="spike"?"seis portas":t==="ev3"?"quatro portas de motor e quatro de sensor":"portas limitadas"}`,z,!1);n.length&&!y.some(O=>O.ol==null)&&r(!1,y.length?"Nenhum sensor de cor est\xE1 virado para o ch\xE3o: o rob\xF4 n\xE3o enxerga a linha":"Sem sensor de cor, o rob\xF4 n\xE3o enxerga a linha",[],!1),t!=="spike"&&n.length&&!b&&r(!1,U?"O girosc\xF3pio est\xE1 no bloco 2, e quem anda \xE9 o bloco 1":"Sem girosc\xF3pio, o rob\xF4 n\xE3o sabe quanto girou",[],!1);let K=0,q=0,tt=0;if(ae){for(let O of et)if(O.ok)for(let ct of O.is){let bt=n[ct].p[0]*ie-le,vt=yf(n[ct].t)*ie;K=Math.min(K,bt-vt),q=Math.max(q,bt+vt)}}n.forEach((O,ct)=>{if($t.has(ct))return;let bt=An(O.t,O.r);K=Math.min(K,(bt.lim[0][0]+O.p[0]-.5)*ie-le),q=Math.max(q,(bt.lim[0][1]+O.p[0]+.5)*ie-le);for(let vt of bt.lim[2])tt=Math.max(tt,Math.abs((vt+O.p[2]+Math.sign(vt+O.p[2])*.5)*ie-de))});let gt=n.length>0&&!s.some(O=>O.grave),it=O=>Math.round(O),It=xe.length?xe.reduce((O,ct)=>Math.abs(ct.x)>Math.abs(O.x)?ct:O).x:-50,wt=O=>B0[J(O.i)?[J(O.i),J(pt.i)].some(ct=>ct?.sb)?"elo":"esteira":Vt[n[O.i].t].mat],Et=Ge,Gt=e&&{...e.stby?{stby:e.stby}:{},...e.enc.some(Boolean)?{enc:e.enc.flatMap((O,ct)=>O?[{...O,ppr:d0[n[ct].t],p:n[ct].pt||"",d:n[ct].p[2]<0?"E":"D",s:e.sinal[ct]*(n[ct].p[2]<0?1:-1)}]:[])}:{},...e.i2c.some(O=>O.t!=="mpu")?{i2c:e.i2c.map(({i:O,...ct})=>({...ct,id:n[O].id||""}))}:{},...e.sai.length?{sai:e.sai}:{}};if(t==="spike"&&n[M]?.r>3){let O=[["BOTTOM",0,-1,0],["RIGHT",0,0,1],["LEFT",0,0,-1],["BACK",1,0,0],["FRONT",-1,0,0]].find(ct=>hi(n[M].r,ct.slice(1))[1]===1)[0];s.push({ok:!0,info:1,msg:`Hub ${{BOTTOM:"de cabe\xE7a para baixo",LEFT:"de lado",RIGHT:"de lado"}[O]||"de p\xE9"}. No Python do SPIKE, comece com motion_sensor.set_yaw_face(motion_sensor.${O})`,alvos:[M],grave:!1})}let ue=A?n.filter(O=>Vt[O.t].cerebro)[1]:null,Xe={base:E?pt.z-j.z:130,roda:Le,corpo:Math.max(60,it(q-K)),fr:it(q),lg:it(tt),ap:it(Math.abs(It)<20?-20:It),rpm:E?Math.round(Vt[n[j.m].t].rpm*Et)*j.red:180,...Gt||{},...E&&Math.abs(j.red-1)>1e-6?{red:j.red}:{},...n[M]?.t==="mega"?{mega:1}:{},me:E?[n[j.m].pt||"",j.s]:["",1],md:E?[n[pt.m].pt||"",pt.s]:["",1],giro:b?1:0,...t==="spike"&&n[M]?.r?{ho:n[M].r}:{},...t==="spike"&&A&&ue?.r?{ho2:ue.r}:{},...A?{dois:1,giro2:U?1:0}:{},...R&&!A?{dois:1,pi:1,...D>1?{pi5:1}:{},..._>=0?{cam:I[_]}:{},...D>1&&T.length>1?{cams:T.slice(0,D).map(O=>I[O])}:{}}:{},cor:y,dist:v,toq:w,kit:t,...ge.length?{bracos:ge}:{},...ae?{est:(ee[1]-ee[0])*ie}:{},...Zt?{me2:[n[Zt[0].m].pt||"",Zt[0].s],md2:[n[Zt[1].m].pt||"",Zt[1].s],par2:{roda:nt(Zt[0]),red:Zt[0].red,rpm:Math.round(Vt[n[Zt[0].m].t].rpm*Et)*Zt[0].red,mu:wt(Zt[0]),T:+((Vt[n[Zt[0].m].t].T||10)*Et/Zt[0].red).toFixed(1)}}:Ht&&!te&&!zt?{lv:.55}:{},...E?{fi:{g:it(P),x:it(Tt),h:it(x),mu:wt(j),T:+((Vt[n[j.m].t].T||10)*Et/j.red*(j.M.ef?.get(Z.de[j.i])??1)).toFixed(1),reg:t==="ard"?0:1}}:{},...gt?{}:{falta:1},pecas:n};{let O=R0(n);O.length&&(Xe.cria=O)}if(gt){let O=z0(Xe,20,.6).res;r(["sobe","lento"].includes(O),{sobe:"Sobe a ladeira de 20\xB0",lento:"Sobe a ladeira de 20\xB0, bem devagar",derrapa:"Na ladeira de 20\xB0, as rodas patinam: falta ader\xEAncia ou peso nelas",fraco:"Na ladeira de 20\xB0, falta for\xE7a ao motor",desce:"Na ladeira de 20\xB0, falta for\xE7a e o rob\xF4 desce de volta",tomba:"Na ladeira de 20\xB0, o rob\xF4 tomba para tr\xE1s"}[O]||"",[],!1),ae&&s.push({ok:!0,info:1,msg:"Na curva a esteira arrasta: gire devagar e confira o \xE2ngulo no girosc\xF3pio",alvos:[]});let ct=Math.max(0,...y.filter(bt=>bt.ol==null).map(bt=>bt.x));ae&&ct>60&&s.push({ok:!0,info:1,msg:`O rob\xF4 agora gira no meio da esteira: os sensores est\xE3o ${Tr(ct/10)} cm \xE0 frente desse ponto. Refa\xE7a os ajustes do programa`,alvos:[]})}if(t!=="ard"){let O=n.filter(Xt=>Vt[Xt.t].de&&Vt[Xt.t].de!==t).length,ct=n.filter(Xt=>Vt[Xt.t].equipe&&!Vt[Xt.t].ext).length,bt=n.filter(Xt=>Vt[Xt.t].ext).length,vt=ff[t==="spike"?"ev3":"spike"].n;O&&s.push({ok:!0,info:1,msg:`${O===1?"1 pe\xE7a \xE9":O+" pe\xE7as s\xE3o"} do kit ${vt}. Confira se a sua equipe tem`,alvos:[]}),bt&&s.push({ok:!0,info:1,msg:`${bt===1?"1 pe\xE7a \xE9 de outro conjunto":bt+" pe\xE7as s\xE3o de outros conjuntos"} LEGO. Confira se a sua equipe tem`,alvos:[]}),ct&&s.push({ok:!0,info:1,msg:`${ct===1?"1 pe\xE7a n\xE3o vem":ct+" pe\xE7as n\xE3o v\xEAm"} no kit: ${ct===1?"\xE9":"s\xE3o"} de equipe`,alvos:[]})}return{itens:s,bate:h,soltas:g,viz:c,pinos:Z.pinos,bot:Xe,pronto:gt,chao:We,X:le,Z:de,par:E,cm:Tt,peso:P,me:Z,giros:pe,est:et,ap:xe}}function ky(n,t){if(t.por==="perto")return"Os aros da esteira de borracha est\xE3o encostando um no outro: afaste os eixos";let e=s=>String(Math.round(s*ie)/10).replace(".",","),i=t.is.length===2?Math.round((Cr-Math.PI*(Vi(n[t.is[0]].t)+Vi(n[t.is[1]].t)))/2):0;return t.por==="longe"?`A esteira de borracha n\xE3o alcan\xE7a: ela tem ${e(Cr)} cm de volta e aqui precisa de ${e(t.comp)} cm. ${i?`Deixe ${i} furos entre os eixos`:"Aproxime os aros"}`:`A esteira de borracha sobra e cai: ela tem ${e(Cr)} cm de volta e aqui bastam ${e(t.comp)} cm. ${i?`Deixe ${i} furos entre os eixos`:"Afaste os aros"}`}var Sf=n=>n.map((t,e)=>e).filter(t=>Vt[n[t].t].inc).sort((t,e)=>(n[t].cx||0)-(n[e].cx||0)||t-e);var J0=1.7,Ua=2.75,Af=3.9,K0=2,Cr=36,Tf=.4,wf=[-.035,.06],Vy=-.06,Y0=11,Vi=n=>Vt[n].aro?Vt[n].aro/2/ie:Ua,yf=n=>Vt[n].aro?Vi(n)+Tf:Af,Gy=n=>{let t=[...n].sort((s,r)=>s[0]-r[0]||s[1]-r[1]),e=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),i=s=>{let r=[];for(let o of s){for(;r.length>1&&e(r.at(-2),r.at(-1),o)<=0;)r.pop();r.push(o)}return r.pop(),r};return[...i(t),...i([...t].reverse())]},Hy=n=>n.map((t,e)=>{let i=n.length,s=n[(e+i-1)%i],r=n[(e+1)%i],o=Math.atan2(t[1]-s[1],t[0]-s[0])-Math.PI/2,a=Math.atan2(r[1]-t[1],r[0]-t[0])-Math.PI/2-o;for(;a<=1e-9;)a+=2*Math.PI;return{p:t,r:Ua,a0:o,da:a}});function Wy(n){let t=2*Math.PI,e=r=>(r%t+t)%t,i=[];for(let r=0;r<n.length;r++)for(let o=0;o<r;o++){let a=n[r][0]-n[o][0],c=n[r][1]-n[o][1],l=Math.hypot(a,c),u=(n[o][2]-n[r][2])/l,h=Math.atan2(c,a);if(Math.abs(u)<1)for(let f of[-1,1])i.push(e(h+f*Math.acos(u)))}i.sort((r,o)=>r-o);let s=[];if(i.forEach((r,o)=>{let a=o+1<i.length?i[o+1]:i[0]+t;if(a-r<1e-9)return;let c=[Math.cos((r+a)/2),Math.sin((r+a)/2)],l=null,u=-1e9;for(let f of n){let d=f[0]*c[0]+f[1]*c[1]+f[2];d>u+1e-9&&(u=d,l=f)}let h=s.at(-1);h&&h.q===l?h.da+=a-r:s.push({q:l,p:[l[0],l[1]],r:l[2],a0:r,da:a-r})}),s.length>1&&s[0].q===s.at(-1).q){let r=s.pop();s[0].a0=r.a0,s[0].da+=r.da}return s}var Ga=(n,t)=>[n.p[0]+Math.cos(t)*n.r,n.p[1]+Math.sin(t)*n.r],Xy=n=>n.reduce((t,e,i)=>{let s=n[(i+1)%n.length],r=Ga(e,e.a0+e.da),o=Ga(s,s.a0);return t+e.r*e.da+Math.hypot(r[0]-o[0],r[1]-o[1])},0),$y=(n,t,e)=>{let i=-1e9;for(let s=0;s<96;s++){let r=Math.cos(s*Math.PI/48),o=Math.sin(s*Math.PI/48),a=-1e9;for(let c of n)a=Math.max(a,c[0]*r+c[1]*o+c[2]);i=Math.max(i,t*r+e*o-a)}return i},Z0=n=>(n.tira?n.R.map(t=>[t[0],t[1]-t[2]-Tf]):n.c.map(t=>[t[0],t[1]-Af])).filter(t=>t[1]-n.baixo<=7/ie).map(t=>t[0]);function Yy(n,t,e){let i=t.map(l=>[n[l].p[0],n[l].p[1],Vi(n[l].t)]),s=i.some((l,u)=>i.some((h,f)=>f<u&&Math.hypot(l[0]-h[0],l[1]-h[1])<l[2]+h[2]+.25)),r=s?[]:Wy(i),o=s?0:Xy(r),a=o/Cr-1,c=s?"perto":a>wf[1]?"longe":a<Vy?"solta":null;return{is:t,z:e,tira:1,R:i,c:i.map(l=>[l[0],l[1]]),arcos:r,comp:o,auto:Cr,el:Cr,puxa:a,folga:0,ok:!c,por:c,baixo:Math.min(...i.map(l=>l[1]-l[2]-Tf))}}function Fa(n){let t=new Map,e=new Map;n.forEach((s,r)=>{Vt[s.t].aro&&An(s.t,s.r).eixo===2&&(e.get(s.p[2])||e.set(s.p[2],[]).get(s.p[2])).push(r),Vt[s.t].dente&&An(s.t,s.r).eixo===2&&(t.get(s.p[2])||t.set(s.p[2],[]).get(s.p[2])).push(r)});let i=[];for(let[s,r]of t){if(r.length<2||r.some(d=>n[d].se))continue;let o=r.map(d=>[n[d].p[0],n[d].p[1]]),a=Gy(o),c=a.reduce((d,m,M)=>d+Math.hypot(m[0]-a[(M+1)%a.length][0],m[1]-a[(M+1)%a.length][1]),0)+2*Math.PI*Ua,l=Math.ceil(c/J0-.3),u=n[r[0]].el??l,h=o.some((d,m)=>o.some((M,g)=>g<m&&Math.hypot(d[0]-M[0],d[1]-M[1])<5.6)),f=u*J0-c;i.push({is:r,z:s,c:a,comp:c,auto:l,el:u,folga:f,sb:!!n[r[0]].sb,ok:!h&&u>=l,por:h?"perto":u<l?"curta":null,arcos:Hy(a),baixo:Math.min(...a.map(d=>d[1]))-Af})}for(let[s,r]of e)r.length>1&&!r.some(o=>n[o].se)&&i.push(Yy(n,r,s));return i}function Oa({arcos:n,comp:t,el:e},i=0,s=1){let r=n.length,o=[];for(let l=0;l<r;l++){let u=n[l],h=n[(l+1)%r];o.push({w:u,L:u.da*u.r});let f=Ga(u,u.a0+u.da),d=Ga(h,h.a0),m=Math.hypot(d[0]-f[0],d[1]-f[1]);m>1e-9&&o.push({de:f,v:[(d[0]-f[0])/m,(d[1]-f[1])/m],L:m})}let a=[],c=e*s;for(let l=0;l<c;l++){let u=((l*t/c+i)%t+t)%t,h=0;for(;u>o[h].L&&h<o.length-1;)u-=o[h++].L;let f=o[h];a.push(f.w?Ga(f.w,f.w.a0+u/f.w.r):[f.de[0]+f.v[0]*u,f.de[1]+f.v[1]*u])}return a}function q0(n){if(n.tira){let r=[],o=n.R.map(l=>l[0]),a=n.R.map(l=>l[1]),c=Math.max(...n.R.map(l=>l[2]))+2;for(let l=Math.floor(Math.min(...o)-c);l<=Math.max(...o)+c;l++)for(let u=Math.floor(Math.min(...a)-c);u<=Math.max(...a)+c;u++){let h=$y(n.R,l,u);if(h>-.25&&h<.65)for(let f=n.z-1;f<=n.z+1;f++)r.push(bn(l,u,f))}return r}let t=[],e=n.c.map(r=>r[0]),i=n.c.map(r=>r[1]),s=n.c.length;for(let r=Math.min(...e)-4;r<=Math.max(...e)+4;r++)for(let o=Math.min(...i)-4;o<=Math.max(...i)+4;o++){let a=1e9,c=!1;for(let l=0;l<s;l++){let u=n.c[l],h=n.c[(l+1)%s],f=h[0]-u[0],d=h[1]-u[1],m=Math.max(0,Math.min(1,((r-u[0])*f+(o-u[1])*d)/(f*f+d*d)));a=Math.min(a,Math.hypot(r-u[0]-f*m,o-u[1]-d*m)),(r-u[0])*d-(o-u[1])*f>.01&&(c=!0)}if(a>2.4&&a<3.7&&(c||s<3))for(let l=n.z-K0;l<=n.z+K0;l++)t.push(bn(r,o,l))}return t}var Zy=()=>globalThis.LINE_SOLIDOS||=import("../../vendor/manifold/manifold.js").then(async n=>{let t=await n.default();return t.setup(),t}).catch(n=>{throw globalThis.LINE_SOLIDOS=null,n}),js=Math.PI*2,ts=(n,t,e=0,i=js)=>Array.from({length:t},(s,r)=>{let o=e+(i-e)*r/(i-e===js?t:t-1);return[Math.cos(o)*n,Math.sin(o)*n]}),Ha=n=>Math.max(24,Math.min(128,Math.round(n*1.6/4)*4)),qy=(n,t,e)=>{let i=n/2,s=t/2;if(e=Math.min(e,i-.01,s-.01),e<=.05)return[[-i,-s],[i,-s],[i,s],[-i,s]];let r=(o,a,c)=>ts(e,9,c,c+js/4).map(l=>[l[0]+o,l[1]+a]);return[...r(i-e,s-e,0),...r(-i+e,s-e,js/4),...r(-i+e,-s+e,js/2),...r(i-e,-s+e,js*.75)]};function Jy(n,t=0,e=.18){let i=n/2,s=20*Math.PI/180,r=i*Math.cos(s),o=i+1,a=i-1.2,c=h=>Math.tan(h)-h,l=(Math.PI/2-e)/(2*i)+c(s),u=[];for(let h=0;h<n;h++){let f=js*(h+t)/n,d=Array.from({length:7},(m,M)=>{let g=Math.max(r,a)+(o-Math.max(r,a))*M/6;return[g,l-c(Math.acos(Math.min(1,r/g)))]});a<r&&(d=[[a,l+.02],...d]),u.push(...d.map(([m,M])=>[Math.cos(f-M)*m,Math.sin(f-M)*m]),...d.reverse().map(([m,M])=>[Math.cos(f+M)*m,Math.sin(f+M)*m]))}return u}var Ky=n=>{let t=(4.78+n)/2,e=(1.79+n)/2;return[[t,-e],[t,e],[e,e],[e,t],[-e,t],[-e,e],[-t,e],[-t,-e],[-e,-e],[-e,-t],[e,-t],[e,-e]]},jy={par:3.2,pino:4.9,cruz:.22};async function j0(n,{so:t=!1,folga:e=jy,mm:i=!1,tampa:s=null}={}){let{Manifold:r,CrossSection:o}=await Zy(),a=[],c=f=>(a.push(f),f),l=(f,d)=>{let m=c(new o(f,"Positive"));return c(m.extrude(Math.max(.01,d)))},u=(f,d,m=d.p)=>c(f.transform([...d.U,0,...d.V,0,...d.W,0,...m,1])),h=f=>{switch(f.k){case"caixa":return l([qy(f.L,f.W,f.q||0)],f.H);case"cil":return l([ts(f.D/2,Ha(f.D))],f.H);case"tubo":{let d=f.D/2-f.E;return l(d>.3?[ts(f.D/2,Ha(f.D)),ts(d,Ha(f.D)).reverse()]:[ts(f.D/2,Ha(f.D))],f.H)}case"arco":{let d=f.A/2*js/360,m=Math.max(8,Math.round(Ha(f.D)*f.A/360)+1),M=Math.max(.1,f.D/2-f.E);return l([[...ts(f.D/2,m,-d,d),...ts(M,m,-d,d).reverse()]],f.H)}case"cunha":return l([[[-f.L/2,-f.W/2],[f.L/2,-f.W/2],[-f.L/2,f.W/2]]],f.H);case"eng":return l([Jy(f.Z,(f.fa||0)+(n.z?.5:0))],f.H);case"des":{let d=c(new o([f.pt],"Positive"));if(f.q){let m=c(d.offset(-f.q,"Miter",2));m.isEmpty()||(d=c(m.offset(f.q,"Round",2,32)))}return c(d.extrude(f.H))}}};try{let f=D=>D.flatMap(T=>{let _=h(T);return gu(n,T).map(R=>u(_,R))}),d=f(n.f.filter(D=>!D.o&&D.k!=="furo")),m=t?[]:f(n.f.filter(D=>D.o)),M=d.length>1?c(r.union(d)):d[0];if(s!=null){let D=f([n.f[s]]);M=c(M.intersect(D.length>1?c(r.union(D)):D[0])),t=!0}else m.length&&(M=c(M.subtract(m.length>1?c(r.union(m)):m[0])));if(!t){let D=T0(n).kit.filter(V=>!V.fora),T=[],_=[],R=(V,L,Z,et,J=40)=>u(l([ts(L,J)],et-Z),V,V.p.map((ht,W)=>W===V.e?Z:ht));for(let V of D){let L={...V,W:[0,1,2].map(ht=>+(ht===V.e))},Z=L.ref?L.z0:L.de,et=L.ref?L.z1:L.ate;L.ref&&T.push(R(L,3.9,Z,et));let J=ht=>L.p.map((W,nt)=>nt===L.e?ht:W);if(L.t==="prende")n.kit==="lego"?_.push(R(L,e.pino/2,Z-1,et+1),R(L,3.15,Z-1,Z+.9),R(L,3.15,et-.9,et+1)):_.push(R(L,e.par/2,Z-1,et+1));else if(n.kit==="lego")_.push(u(l([Ky(e.cruz)],et-Z+2),L,J(Z-1)));else{let ht=c(o.hull([c(new o([ts(3.7,40)])),c(new o([ts(2.3,32).map(nt=>[nt[0]+15.5,nt[1]])]))])),W=c(ht.extrude(2.9));_.push(u(W,L,J(Z-1)),R(L,3.7,Z-1,Z+3.2),R(L,1.5,Z-1,et+1)),et-Z>6&&_.push(R(L,2.8,Z+5.2,et+1));for(let nt of[8.5,12.5])_.push(u(l([ts(.8,16).map(ot=>[ot[0]+nt,ot[1]])],7.2),L,J(Z-1)))}}T.length&&(M=c(r.union([M,...T]))),_.length&&(M=c(M.subtract(_.length>1?c(r.union(_)):_[0])))}if(M.isEmpty())return null;let g=M.getMesh(),p=g.numProp,A=g.vertProperties,B=new Uint32Array(g.triVerts),C=new Float32Array(A.length/p*3);for(let D=0;D<C.length/3;D++)for(let T=0;T<3;T++)C[D*3+T]=A[D*p+T];return{v:C,t:B,vol:M.volume(),area:M.surfaceArea(),gen:M.genus(),n:M.decompose().map(c).length,...Qy(i?null:n,C,B)}}finally{for(let f of a)try{f.delete()}catch{}}}function Qy(n,t,e,i=.8){let s=e.length/3,r=new Float32Array(s*3),o=d=>[t[d*3],t[d*3+1],t[d*3+2]],a=Array.from({length:t.length/3},()=>[]);for(let d=0;d<s;d++){let[m,M,g]=[o(e[d*3]),o(e[d*3+1]),o(e[d*3+2])],p=[M[0]-m[0],M[1]-m[1],M[2]-m[2]],A=[g[0]-m[0],g[1]-m[1],g[2]-m[2]],B=[p[1]*A[2]-p[2]*A[1],p[2]*A[0]-p[0]*A[2],p[0]*A[1]-p[1]*A[0]];r.set(B,d*3);for(let C=0;C<3;C++)a[e[d*3+C]].push(d)}let c=new Float32Array(s*9),l=new Float32Array(s*9),u=n?d=>E0(n,d):d=>d,h=u([0,0,0]),f=d=>Math.hypot(r[d*3],r[d*3+1],r[d*3+2])||1;for(let d=0;d<s;d++){let m=f(d);for(let M=0;M<3;M++){let g=e[d*3+M],p=[0,0,0];for(let D of a[g])(r[D*3]*r[d*3]+r[D*3+1]*r[d*3+1]+r[D*3+2]*r[d*3+2])/m/f(D)>i&&(p=[p[0]+r[D*3],p[1]+r[D*3+1],p[2]+r[D*3+2]]);let A=Math.hypot(...p)||1,B=u(o(g)),C=u(p.map(D=>D/A*8));c.set(B,(d*3+M)*3),l.set(C.map((D,T)=>D-h[T]),(d*3+M)*3)}}return{pos:c,nor:l}}var _n=ie/100;function Q0(){let n=(x,y=.42,v=0,w={})=>new ti({color:x,roughness:y,metalness:v,...w}),t={silicone:n("#ebe6da",.6),plasliso:n("#d5dade",.22),branco:n("#e9ebec",.36),claro:n("#b3babf",.42),cinza:n("#7c858d",.45),escuro:n("#33383e",.5),preto:n("#111417",.45),furo:n("#07080a",.8),pneu:n("#16191c",.82),pneuaz:n("#35b6e6",.68),metal:n("#b4bcc3",.26,.85,{envMapIntensity:3}),latao:n("#c9a044",.3,.8,{envMapIntensity:2.6}),azul:n("#35b4d6",.34),hubam:n("#ffce1f",.34),cinzaesc:n("#666d73",.46),lente:n("#dfe8ec",.12,0,{transparent:!0,opacity:.34,depthWrite:!1}),brasaT:n("#d3101a",.2,0,{emissive:"#ff1808",emissiveIntensity:.22}),verde:n("#1f9d4d",.45),amarelo:n("#ffc400",.36),vermelho:n("#d11f2d",.36),placaAzul:n("#0b7f88",.5),placaMar:n("#1b4a93",.5),marromcap:n("#a5835f",.6),placaRoxa:n("#1f4fa8",.5),placaVerm:n("#b3202a",.5),laranjaS:n("#ff7a1f",.5),borne:n("#1c6fc4",.4),pilha:n("#1b9e77",.35),tela:n("#93a596",.3),luz:n("#fff4d0",.5,0,{emissive:"#ffd36b",emissiveIntensity:1.1}),led:n("#ffffff",.5,0,{emissive:"#ffffff",emissiveIntensity:1.2}),apagado:n("#cfd4d8",.5),brasa:n("#ff2d20",.5,0,{emissive:"#ff2d20",emissiveIntensity:.8})};cu.forEach(([,x],y)=>{t["c"+y]=n(x,.36)}),I0.forEach(([,x],y)=>{t["f"+y]=n(x,.42)});let e=new Fe,i=new Mi,s=x=>{let y=x.index?x.toNonIndexed():x;for(let v in y.attributes)["position","normal"].includes(v)||y.deleteAttribute(v);return y};class r{constructor(){this.l={}}poe(y,v,w=[0,0,0],I=[0,0,0]){let $=s(y.clone());return $.applyMatrix4(e.makeRotationFromEuler(i.set(...I)).setPosition(...w)),(this.l[v]||=[]).push($),this}cx(y,v,w,I,$,b,U,z=.12,K=2){return this.poe(new Ls(v-y,I-w,b-$,K,Math.min(z,(v-y)/2.02,(I-w)/2.02,(b-$)/2.02)),U,[(y+v)/2,(w+I)/2,($+b)/2])}cil(y,v,w,I,$="y",b=24,U=y){return this.poe(new mi(U,y,v,b),w,I,$==="x"?[0,0,-Math.PI/2]:$==="z"?[Math.PI/2,0,0]:[0,0,0])}junta(){return Object.entries(this.l).map(([y,v])=>{let w=su(v);return w.computeBoundingSphere(),{g:w,m:t[y]}})}}let o=(x,y,v=.305)=>{let w=new Fi;return w.absarc(x,y,v,0,Math.PI*2,!0),w},a=(x,y,v=.035,w=8)=>new qi(x,{depth:y-2*v,bevelEnabled:v>0,bevelSize:v,bevelThickness:v,bevelSegments:1,curveSegments:w}).translate(0,0,-y/2+v),c=(x,y=.435)=>{let v=(x-1)/2,w=new Mn;return w.absarc(v,0,y,-Math.PI/2,Math.PI/2,!1),w.absarc(-v,0,y,Math.PI/2,Math.PI*1.5,!1),w.closePath(),w},l=(x,y,v)=>{let w=new Mn,I=x/2,$=y/2;return w.moveTo(-I+v,-$),w.lineTo(I-v,-$),w.absarc(I-v,-$+v,v,-Math.PI/2,0),w.lineTo(I,$-v),w.absarc(I-v,$-v,v,0,Math.PI/2),w.lineTo(-I+v,$),w.absarc(-I+v,$-v,v,Math.PI/2,Math.PI),w.lineTo(-I,-$+v),w.absarc(-I+v,-$+v,v,Math.PI,Math.PI*1.5),w},u=x=>{let y=c(x),v=(x-1)/2;for(let w=-v;w<=v;w++)y.holes.push(o(w,0));return a(y,.94)},h=[-Math.PI/2,0,0],f=(x,y,v,w,I,$,b,U=!0)=>{if(x.poe(a(l(v-y,I-w,.25),.2,.02),b,[(y+v)/2,$,(w+I)/2],h),U)for(let z of[y+.4,v-.4])for(let K of[w+.4,I-.4])x.cil(.26,$+.5,"latao",[z,($-.5)/2,K],"y",6)},d=(x,y,v,w,I,$=.32,b=0)=>{x.cx(y-.2,y+(w-1)*$+.2,I,I+.55,v-.18,v+.18+b,"preto",.04,1);for(let U=0;U<w;U++)x.poe(new Kt(.13,.02,.13),"furo",[y+U*$,I+.56,v])},m=(x,y,v,w,I)=>{let $=Math.min(.42,v*.22),b=[[w,-v/2],[y-$,-v/2]];for(let U=1;U<=4;U++){let z=-Math.PI/2+U*Math.PI/8;b.push([y-$+Math.cos(z)*$,-v/2+$+Math.sin(z)*$])}for(let U=0;U<=4;U++){let z=U*Math.PI/8;b.push([y-$+Math.cos(z)*$,v/2-$+Math.sin(z)*$])}b.push([w,v/2],[w,-v/2]),x.poe(new mr(b.map(U=>new Yt(...U)),48),"pneu",[0,0,I],[Math.PI/2,0,0])},M=(x,y,v,w,I,$,b=0)=>{let U=[[w,-v/2],[y-I,-v/2]];for(let z=1;z<=4;z++){let K=-Math.PI/2+z*Math.PI/8;U.push([y-I+Math.cos(K)*I,-v/2+I+Math.sin(K)*I])}for(let z=0;z<=4;z++){let K=z*Math.PI/8;U.push([y-I+Math.cos(K)*I,v/2-I+Math.sin(K)*I])}U.push([w,v/2],[w,-v/2]),x.poe(new mr(U.map(z=>new Yt(...z)),56),$,[0,0,b],[Math.PI/2,0,0])},g=(x,y,v,w,I,$,b,U=0)=>{for(let z=0;z<I;z++){let K=z*2*Math.PI/I,q=(v+w)/2;x.poe(new Ls(w-v+.1,b,$,1,Math.min(.06,b/3)),y,[Math.cos(K)*q,Math.sin(K)*q,U],[0,0,K])}},p=x=>x/8,A=(x,y,v,w=-.05)=>{for(let I of[-y,y])for(let $ of[-v,v])x.cil(.3,w+1.1,"latao",[I,(w-1.1)/2,$],"y",6)},B=(x,y,v,w,I,$,b="branco")=>x.poe(new Kt(v-y,.012,I-w),b,[(y+v)/2,$,(w+I)/2]),C=(x,y,v,w,I)=>{for(let $=0;$<w;$++)x.poe(new Kt(.28,.28,.28),"preto",[y+$*.318,I+.23,v]).poe(new Kt(.075,.9,.075),"latao",[y+$*.318,I+.55,v])},D=(x,y,v,w)=>{for(let I of[-y,y])for(let $ of[-v,v])x.cil(.16,w+.5,"branco",[I,(w-.5)/2,$],"y",10)},T=(x,y,v,w,I,$)=>{x.cil(v,.2,"preto",[0,0,y],"z",28).cil(.16,.24,"metal",[0,0,y],"z",14).cil(w,.14,"verde",[0,0,y-.3],"z",32).cx(-1.02,1.02,I-.22,I+.22,$+.12,y-.35,"branco",.05,1).cx(-.9,.9,I-.12,I+.12,$+.1,$+.16,"claro",.01,1);for(let b=0;b<6;b++)x.poe(new Kt(.07,.07,.3),"latao",[-.8+b*.32,I,$+.15])},_={espaco(x,y){let v=y.n1,w=new Mn;for(let I=0;I<=6;I++){let $=I*Math.PI/3;w[I?"lineTo":"moveTo"](Math.cos($)*.4,Math.sin($)*.4)}w.holes.push(o(0,0,.19)),x.poe(a(w,v*.98,.03,6),"latao",[0,(v-1)/2,0],h)},chassi(x,y,v){let w=["ch3","ch4","ch5"].includes(y.id),I=Math.max(...y.cel.map(q=>q[0])),$=Math.max(...y.cel.map(q=>q[2])),b=I+.47,U=$+.47,z=w?l(2*b,2*U,.5):(()=>{let q=new Mn,tt=1.1,gt=y.id==="ch"?2.2:1.6;return q.moveTo(-b+tt,-U),q.lineTo(b-gt,-U),q.quadraticCurveTo(b,-U,b,-U+gt+.6),q.lineTo(b,U-gt-.6),q.quadraticCurveTo(b,U,b-gt,U),q.lineTo(-b+tt,U),q.absarc(-b+tt,U-tt,tt,Math.PI/2,Math.PI),q.lineTo(-b,-U+tt),q.absarc(-b+tt,-U+tt,tt,Math.PI,Math.PI*1.5),q})(),K=(q,tt,gt,it,It)=>{let wt=new Fi,Et=gt/2-it/2,Gt=(vt,Xt)=>[q+(It?0:vt),tt+(It?vt:0)],[ue,Xe]=Gt(Et),[O,ct]=Gt(-Et),bt=It?0:-Math.PI/2;wt.absarc(ue,Xe,it/2,bt,bt+Math.PI,!1),wt.absarc(O,ct,it/2,bt+Math.PI,bt+2*Math.PI,!1),wt.closePath(),z.holes.push(new Fi(wt.getPoints(5).reverse()))};if(w)for(let q=-I+1;q<I;q+=2)for(let tt=-$+1;tt<$;tt+=2)z.holes.push(o(q,tt,.2));else{for(let q of y.id==="ch"?[-6,-2,2,6]:[-3,1])for(let tt of[-2,0,2])K(q,tt,2.4,.42,0);for(let q of[-(U-1),U-1])for(let tt=-I+2;tt<=I-2;tt+=2)z.holes.push(o(tt,q,.2));for(let q of[-2.4,2.4])K(I-.6,q,2.2,.42,1)}x.poe(a(z,.375,.03,8),v,[0,-.3,0],h)},uno(x,y){let v=!!y.mega,w=v?33:0,I=q=>p(q-34.3-w/2),$=q=>-p(q-26.7),b=.06,U=new Mn;[[0,0],[64.6+w,0],[66+w,1.4],[66+w,12.9],[68.6+w,15.5],[68.6+w,48.3],[66+w,50.9],[66+w,53.4],[0,53.4]].forEach(([q,tt],gt)=>U[gt?"lineTo":"moveTo"](I(q),-$(tt))),U.closePath();for(let[q,tt]of[[14,2.5],[15.3,50.7],...v?[[96.5,2.5],[90.2,50.7]]:[[66.1,7.6],[66.1,35.5]]])U.holes.push(o(I(q),-$(tt),.2)),x.cil(.3,1.02,"latao",[I(q),-.57,$(tt)],"y",6);let z=(q,tt,gt,it,It,wt,Et,Gt=.04,ue=1)=>x.cx(I(q),I(tt),b+.1+p(It),b+.1+p(wt),$(it),$(gt),Et,Gt,ue);if(x.poe(a(U,.2,.02,6),"placaAzul",[0,b,0],h),z(-6.3,9.8,32,44,0,10.8,"metal",.05),z(-6.4,-5.9,34,42,1.6,9.2,"preto",.02),z(-1.8,12.2,3.3,12.3,0,10.9,"preto",.08,2),x.cil(p(3.1),.06,"furo",[I(-1.85),b+.1+p(6.3),$(7.8)],"x",20).cil(p(1),.1,"metal",[I(-1.8),b+.1+p(6.3),$(7.8)],"x",10),v){z(45,59,21,35,.2,1.4,"preto",.03);for(let q=0;q<25;q++)for(let tt of[0,1,2,3]){let gt=45.8+q*.52,it=tt%2?1:-1;x.poe(new Kt(tt<2?.035:.13,.05,tt<2?.13:.035),"metal",tt<2?[I(gt),b+.13,$(28+it*7.6)]:[I(52+it*7.6),b+.13,$(gt-24.2)])}x.cil(.09,.02,"claro",[I(47),b+.1+p(1.42),$(33)],"y",12)}else{z(28.4,63.9,17.4,24.6,1.2,4.8,"preto",.05);for(let q=0;q<14;q++)for(let tt of[16.6,25.4])x.poe(new Kt(.13,.42,.06),"metal",[I(29.7+q*2.54),b+.3,$(tt)]);x.cil(.1,.02,"claro",[I(30.4),b+.1+p(4.85),$(21)],"y",12)}let K=(q,tt,gt)=>{z(q-1.27,q+(tt-1)*2.54+1.27,gt-1.27,gt+1.27,0,8.5,"preto",.02);for(let it=0;it<tt;it++)x.poe(new Kt(.13,.02,.13),"furo",[I(q+it*2.54),b+.1+p(8.55),$(gt)]).poe(new Kt(.075,.022,.075),"latao",[I(q+it*2.54),b+.1+p(8.56),$(gt)]);B(x,I(q-1),I(q+(tt-1)*2.54+1),$(gt+(gt>20?-3.4:3.4))-.03,$(gt+(gt>20?-3.4:3.4))+.03,b+.107)};if(K(18.8,10,50.8),K(44.7,8,50.8),K(27.9,8,2.54),K(50.8,v?8:6,2.54),v){K(67.56,8,50.8),K(73.66,8,2.54),z(92.7,97.8,3.4,49.6,0,8.5,"preto",.02);for(let q=0;q<18;q++)for(let tt of[93.98,96.52])x.poe(new Kt(.13,.02,.13),"furo",[I(tt),b+.1+p(8.55),$(48.26-q*2.54)])}for(let[q,tt]of[[17.5,12],[24.6,12]])x.cil(p(3.15),p(5.4),"metal",[I(q),b+.1+p(2.9),$(tt)],"y",22).cil(p(3.2),.06,"preto",[I(q),b+.14,$(tt)],"y",22).poe(new Kt(p(2.4),.01,p(5.6)),"preto",[I(q+1.5),b+.1+p(5.65),$(tt)]);z(14.5,21,24.2,27.6,0,1.7,"preto",.02),z(18.6,23.6,34.3,39.3,0,1.1,"preto",.02),z(12.2,23.5,28.6,32.6,.2,3.4,"metal",.12,3),z(2.8,9,45.6,51.8,0,2.2,"metal",.03),x.cil(p(1.7),p(1.3),"vermelho",[I(5.9),b+.1+p(2.7),$(48.7)],"y",18);for(let[q,tt]of[[64.7,27.9],[18.2,44.6]])for(let gt=0;gt<3;gt++)for(let it of[0,2.54]){let It=q>60?[I(q-it),$(tt+(gt-1)*2.54)]:[I(q+gt*2.54),$(tt-it)];x.poe(new Kt(.28,.28,.28),"preto",[It[0],b+.24,It[1]]).poe(new Kt(.075,1,.075),"latao",[It[0],b+.62,It[1]])}for(let[q,tt,gt]of[[27.8,42.4,"latao"],[27.8,38.4,"latao"],[27.8,34.6,"latao"],[59.5,37.3,"led"]])z(q,q+1.9,tt,tt+1.1,0,.8,gt,.01);for(let[q,tt]of[[25,27],[26,30],[38,30],[42,30],[46,33],[52,30],[56,31],[40,12],[46,10],[52,12],[58,11],[34,11]])z(q,q+2,tt,tt+1.1,0,.6,q%4?"claro":"preto",.01);B(x,I(36),I(54),$(36.4)-.22,$(36.4)+.22,b+.107,"claro"),B(x,I(40),I(50),$(41.6)-.06,$(41.6)+.06,b+.107)},rpi(x){let y=b=>p(b-42.5),v=b=>-p(b-28),I=(b,U,z,K,q,tt,gt,it=.04,It=1)=>x.cx(y(b),y(U),.16+p(q),.16+p(tt),v(K),v(z),gt,it,It),$=l(p(85),p(56),.37);for(let b of[3.5,61.5])for(let U of[3.5,52.5])$.holes.push(o(y(b),-v(U),.17)),x.cil(.3,1.02,"latao",[y(b),-.57,v(U)],"y",6);x.poe(a($,.18,.02,6),"verde",[0,.06,0],h),I(22.5,36.5,24.5,38.5,0,2.4,"metal",.04),I(22.8,36.2,24.8,38.2,2.4,2.5,"claro",.01),I(42,56,26,38,0,1.1,"preto",.03),I(60.5,67.5,20,27,0,.9,"preto",.02),I(5,13,32,42,0,2.2,"metal",.05),I(7.1,57.9,49,54.1,0,2.6,"preto",.02);for(let b=0;b<20;b++)for(let U of[50.2,52.8])x.poe(new Kt(.08,1.02,.08),"latao",[y(8.4+b*2.54),.06+.6,v(U)]);for(let b of[9,27]){I(69.5,87.2,b-6.7,b+6.7,0,15.6,"metal",.05);for(let U of[1.6,8.8])I(87.1,87.4,b-5.8,b+5.8,U,U+5.2,"preto",.02);for(let U of[3.2,10.4])I(86.6,87.45,b-5.2,b+5.2,U,U+1.6,"placaAzul",.01)}I(66,87.2,37.6,53.6,0,13.5,"metal",.05),I(87.1,87.4,39.4,51.8,1.6,11.6,"preto",.02),I(6.7,15.7,-1.2,6,0,3.2,"metal",.12,3),I(7.6,14.8,-1.35,-1.1,.8,2.4,"preto",.06,2);for(let b of[26,39.5])I(b-3.5,b+3.5,-1.2,6,0,3,"metal",.05),I(b-2.7,b+2.7,-1.35,-1.1,.6,2.2,"preto",.03);I(50.5,57.5,-.5,12,0,6,"preto",.05),x.cil(p(3),p(2.4),"preto",[y(54),.06+.1+p(3),v(-1.6)],"z",18).cil(p(1.7),.04,"furo",[y(54),.06+.1+p(3),v(-2.9)],"z",14),I(44,47,.8,23,0,5.4,"branco",.02),I(44,47,.8,23,4.4,5.6,"escuro",.02),I(1,4,17,39,0,5.4,"branco",.02),I(1,4,17,39,4.4,5.6,"escuro",.02);for(let[b,U]of[[18,20],[20,42],[40,20],[58,32],[60,42],[16,26],[34,44],[38,14],[62,14]])I(b,b+1.8,U,U+1,0,.6,b%4?"claro":"preto",.01);I(.8,2.4,7.5,8.6,0,.8,"brasa",.01),I(.8,2.4,11,12.1,0,.8,"luz",.01),B(x,y(26),y(52),v(45.6)-.07,v(45.6)+.07,.06+.1)},rpi5(x){let y=b=>p(b-42.5),v=b=>-p(b-28),I=(b,U,z,K,q,tt,gt,it=.04,It=1)=>x.cx(y(b),y(U),.16+p(q),.16+p(tt),v(K),v(z),gt,it,It),$=l(p(85),p(56),.37);for(let b of[3.5,61.5])for(let U of[3.5,52.5])$.holes.push(o(y(b),-v(U),.17)),x.cil(.3,1.02,"latao",[y(b),-.57,v(U)],"y",6);x.poe(a($,.18,.02,6),"verde",[0,.06,0],h),I(19,36,22,39,0,1.6,"metal",.06,2),I(20.6,34.4,23.6,37.4,1.6,2.3,"claro",.04),I(39,49,22,37,0,1.1,"preto",.03),I(52,64,22,34,0,1.1,"preto",.03),B(x,y(53.6),y(60),v(25)-.05,v(25)+.05,.06+.1+p(1.15),"cinza"),I(5,16.5,36,47,0,2.2,"metal",.05),I(7.4,12.4,26,31,0,.9,"preto",.02),I(7.1,57.9,49,54.1,0,2.6,"preto",.02);for(let b=0;b<20;b++)for(let U of[50.2,52.8])x.poe(new Kt(.08,1.02,.08),"latao",[y(8.4+b*2.54),.06+.6,v(U)]);I(65.2,69,46.4,53.6,0,4.2,"branco",.03);for(let[b,U]of[[29.1,"placaAzul"],[47,"preto"]]){I(69.5,87.2,b-6.7,b+6.7,0,15.6,"metal",.05);for(let z of[1.6,8.8])I(87.1,87.4,b-5.8,b+5.8,z,z+5.2,"preto",.02);for(let z of[3.2,10.4])I(86.6,87.45,b-5.2,b+5.2,z,z+1.6,U,.01)}I(66,87.2,2.2,18.2,0,13.5,"metal",.05),I(87.1,87.4,4,16.4,1.6,11.6,"preto",.02),I(6.7,15.7,-1.2,6,0,3.2,"metal",.12,3),I(7.6,14.8,-1.35,-1.1,.8,2.4,"preto",.06,2);for(let b of[25.8,39.2])I(b-3.5,b+3.5,-1.2,6,0,3,"metal",.05),I(b-2.7,b+2.7,-1.35,-1.1,.6,2.2,"preto",.03);I(17.4,20.8,.4,4.4,0,3.2,"branco",.03),I(30.4,34.6,.4,4.4,0,3.2,"branco",.03);for(let b of[48,55.4])I(b-1.4,b+1.4,3,19.4,0,3.4,"branco",.02),I(b-1.4,b+1.4,3,19.4,2.6,3.6,"escuro",.02);I(1,3.8,18.5,30,0,3,"branco",.02),I(1,3.8,18.5,30,2.3,3.2,"escuro",.02),I(-.4,3,9.6,14.2,0,2.2,"metal",.04),I(-1.2,-.3,10.8,13,.5,1.8,"branco",.04,2);for(let[b,U]of[[18,18],[24,42],[30,42],[40,18],[44,42],[52,38],[58,38],[62,42],[16,30],[36,12],[26,14],[62,8]])I(b,b+1.8,U,U+1,0,.6,b%4?"claro":"preto",.01);I(.8,2.4,5.6,6.8,0,.8,"luz",.01),B(x,y(26),y(52),v(45.6)-.07,v(45.6)+.07,.06+.1)},powerbank(x){x.cx(-6.45,6.45,-.45,1.4,-3.45,3.45,"escuro",.5,5).cx(-6.47,-6.3,.1,.85,-2.2,2.2,"preto",.06,2);for(let[y,v]of[[-1.35,.78],[0,.56],[1.35,.78]])x.cx(-6.52,-6.4,.28,.68,y-v,y+v,y?"metal":"claro",.05,2).cx(-6.54,-6.42,.36,.6,y-v+.1,y+v-.1,y?"placaAzul":"furo",.03,1);for(let y=0;y<4;y++)x.cil(.09,.03,y<3?"led":"claro",[-4.9+y*.42,1.405,2.5],"y",12);x.cil(.34,.05,"cinza",[-5.6,1.4,1.6],"y",20),B(x,-1.6,3.4,-.14,.14,1.405,"cinza")},picam(x,y,v){let w=y.inc[+v.slice(1)]??30,I=-w*Math.PI/180,$=Math.cos(I),b=Math.sin(I),U=.1,z=2,K=(gt,it)=>[U+gt*$-it*b,z+gt*b+it*$],q=(gt,it,It,wt,Et,Gt=[0,0,0])=>{let ue=s(gt.clone());ue.applyMatrix4(new Fe().makeRotationFromEuler(new Mi(...Gt)));let[Xe,O]=K(It,wt);x.poe(ue,it,[Xe,O,Et],[0,0,I])},tt=(gt,it,It)=>new Kt(gt,it,It);x.cx(-1.45,1.45,-.46,-.1,-1.45,1.45,"preto",.08,2);for(let gt of[-1,1])for(let it of[-1,1])x.cil(.3,.06,"metal",[gt,-.08,it],"y",6);for(let gt of[-1.32,1.32])x.cx(-.42,.5,-.2,2.35,gt-.1,gt+.1,"preto",.08,2),x.cil(.34,.16,"metal",[U-.05,z,gt*1.09],"z",6);q(tt(.14,3,2.3),"verde",-.1,0,0),q(tt(.5,1.06,1.06),"preto",.2,-.1,0),q(new mi(.44,.5,.3,28),"preto",.55,-.1,0,[0,0,-Math.PI/2]),q(new mi(.27,.27,.04,24),"furo",.71,-.1,0,[0,0,-Math.PI/2]),q(new mi(.15,.15,.03,18),"azul",.73,-.1,0,[0,0,-Math.PI/2]),q(tt(.28,.4,2),"escuro",-.26,-1.2,0);for(let gt of[1.2,-.6])for(let it of[-.95,.95])q(new mi(.13,.13,.03,12),"latao",-.02,gt,it,[0,0,-Math.PI/2]);for(let[gt,it]of[[.8,.5],[.9,-.4],[.6,-.8],[1.1,.1]])q(tt(.08,.14,.22),"claro",.01,gt,it)},l298(x){x.poe(a(l(5.36,5.36,.3),.2,.02),"placaVerm",[0,-.1,0],h),A(x,2.3,2.3,-.1);for(let w of[-2.3,2.3])for(let I of[-2.3,2.3])x.cil(.32,.14,"metal",[w,-.1+.16,I],"y",14);x.cx(1.15,1.5,0,3,-1.45,1.45,"preto",.03,1);for(let w=0;w<8;w++)x.cx(1.45,2.5,0,3,-1.45+w*.397,-1.33+w*.397,"preto",.02,1);x.cx(.6,1.12,.55,2.45,-1.15,1.15,"escuro",.04,1).cx(.98,1.14,2.2,2.9,-1.15,1.15,"metal",.02,1).cil(.22,.2,"metal",[.95,2.62,0],"x",12);for(let w=0;w<15;w++)x.poe(new Kt(.06,.62,.07),"metal",[.86-w%2*.3,.3,-1.02+w*.146]);let v=(w,I,$,b)=>{for(let U=0;U<$;U++){let z=(U-($-1)/2)*.635,K=b?w+z:w,q=b?I:I+z;x.cx(K-.31,K+.31,0,1.2,q-.31,q+.31,"borne",.04,1).cil(.2,.06,"metal",[K,1.21,q],"y",14).poe(new Kt(.3,.02,.06),"furo",[K,1.245,q]);let tt=b?[0,Math.sign(I)]:[Math.sign(w),0];x.poe(new Kt(b?.34:.04,.42,b?.04:.34),"furo",[K+tt[0]*.315,.42,q+tt[1]*.315])}};v(-.4,-2.35,2,1),v(-.4,2.35,2,1),v(-2.35,-.9,3,0);for(let w=0;w<6;w++)x.poe(new Kt(.3,.32,.3),"preto",[-2.35,.16,.75+w*.318]).poe(new Kt(.08,1,.08),"latao",[-2.35,.5,.75+w*.318]);for(let w of[.75,2.34])x.cx(-2.2,-1.95,.1,.75,w-.16,w+.16,"preto",.02,1);for(let w of[-1.05,1.35])x.cil(.5,1.15,"escuro",[-.95,.57,w],"y",24).cil(.42,.02,"metal",[-.95,1.15,w],"y",24);x.cx(-1.9,-1.4,.05,.3,-.35,.35,"preto",.03,1).cil(.13,.12,"brasa",[-1.6,.1,1.1],"y",12);for(let w=0;w<8;w++)x.cx(-.1+w%4*.32,.1+w%4*.32,0,.16,w<4?-1.75:1.6,w<4?-1.55:1.8,"preto",.02,1)},pilha(x){A(x,3.6,.9,-.4),x.cx(-4.45,4.45,-.47,-.2,-2.45,2.45,"preto",.1,2);for(let y of[-1,1])x.cx(-4.45,4.45,-.4,.95,y*2.36-.09,y*2.36+.09,"preto",.05,1).cx(y*4.32-.13,y*4.32+.13,-.4,1.75,-2.45,2.45,"preto",.08,1);x.cx(-4.3,4.3,-.3,.6,-.08,.08,"preto",.03,1);for(let y of[-1,1]){let v=y*1.2;x.cil(1.125,7.9,"pilha",[0,.98,v],"x",36).cil(1.128,.34,"escuro",[y*3.3,.98,v],"x",36).cil(.98,.06,"metal",[-y*3.96,.98,v],"x",28).cil(.98,.06,"branco",[y*3.96,.98,v],"x",28).cil(.36,.16,"metal",[y*4.04,.98,v],"x",16).cx(y*4.13,y*4.19+.02,.2,1.6,v-.5,v+.5,"metal",.01,1);for(let w=0;w<4;w++)x.cil(.5-w*.08,.05,"metal",[-y*(4+w*.05),.98,v],"x",16)}},proto(x){A(x,2.6,1.6,-.4),x.cx(-3.45,3.45,-.47,.56,-2.2,2.2,"branco",.08,2);for(let y=0;y<17;y++)for(let v=0;v<10;v++)x.poe(new Kt(.12,.02,.12),"furo",[-2.54+y*.3175,.565,(v<5?-1.75:.48)+v%5*.3175]);x.cx(-3.4,3.4,.5,.567,-.2,.2,"claro",.02,1)},motortt(x){let y=new Mn;y.moveTo(1.38,-1.05),y.quadraticCurveTo(1.38,-1.4,1.05,-1.4),y.lineTo(-2.6,-1.4),y.lineTo(-3.25,-1.12),y.lineTo(-3.25,1.12),y.lineTo(-2.6,1.4),y.lineTo(1.05,1.4),y.quadraticCurveTo(1.38,1.4,1.38,1.05),y.closePath();for(let U of[-1.09,1.09])y.holes.push(o(-2.5,U,.18));y.holes.push(o(1,0,.17)),x.poe(a(y,2.34,.06,8),"amarelo");for(let U of[-1,1]){x.cil(.62,.1,"amarelo",[0,0,U*1.19],"z",28);for(let[z,K]of[[-1.4,1],[-1.4,-1],[.75,.95],[.75,-.95]])x.cil(.13,.06,"metal",[z,K,U*1.18],"z",12)}x.cil(.2,.36,"amarelo",[-1.35,0,1.3],"z",14);let v=new Mn,w=1.25,I=.93,$=Math.asin(I/w);v.absarc(0,0,w,-$,$,!1),v.absarc(0,0,w,Math.PI-$,Math.PI+$,!1),v.closePath();let b=(U,z,K,q=1)=>{let tt=a(v,U,.04,10);tt.scale(q,q,1),x.poe(tt,z,[K,0,0],[Math.PI/2,Math.PI/2,0])};b(2.5,"metal",-4.5),b(.5,"branco",-5.95,.97),x.cil(.4,.3,"branco",[-6.3,0,0],"x",18).cil(.12,.5,"metal",[-6.5,0,0],"x",10);for(let U of[-.5,.5])x.poe(new Kt(.34,.22,.05),"latao",[-6.32,U,0]);x.cx(-6.25,-2.9,-.42,.42,.93,1.02,"preto",.02,1).cx(-6.25,-2.9,-.42,.42,-1.02,-.93,"preto",.02,1).cx(-6.27,-6.17,-.42,.42,-1,1,"preto",.02,1),x.cil(.335,4.5,"branco",[0,0,0],"z",18);for(let U of[-2.5])x.cx(U-.19,U+.19,1.38,1.72,-1.6,-1.22,"metal",.03,1)},horn(x,y){let v=y.cel.filter(I=>I[0]||I[1]),w=[[1,0],[-1,0],[0,1],[0,-1]].filter(([I,$])=>v.some(b=>b[0]*I+b[1]*$>0));for(let[I,$]of w){let b=new Mn;b.moveTo(-.1,-.42),b.lineTo(2.05,-.3),b.absarc(2.12,0,.3,-Math.PI/2,Math.PI/2,!1),b.lineTo(-.1,.42),b.closePath();for(let U of[.75,1,1.25,1.5,1.75,2])b.holes.push(o(U,0,.07));x.poe(a(b,.3,.04,8),"branco",[0,0,-.3],[0,0,Math.atan2($,I)])}x.cil(.5,.62,"branco",[0,0,-.2],"z",26).cil(.22,.1,"metal",[0,0,.14],"z",14).poe(new Kt(.3,.06,.03),"escuro",[0,0,.2]).poe(new Kt(.06,.3,.03),"escuro",[0,0,.2]);for(let[I,$]of v)x.cil(.13,.72,"latao",[I,$,.14],"z",6)},pca(x){x.poe(a(l(7.75,3.15,.15),.2,.02),"placaMar",[0,-.25,0],h).cx(-1.1,-.1,-.15,.02,-.95,-.35,"preto",.03,1);for(let y=0;y<14;y++)for(let v of[-1,1])x.poe(new Kt(.04,.05,.12),"metal",[-1.05+y*.072,-.13,-.65+v*.36]);for(let y=0;y<16;y++)for(let[v,w]of[[.52,"amarelo"],[.84,"vermelho"],[1.16,"preto"]]){let I=-2.9+y*.33+(y>>2)*.22;x.poe(new Kt(.3,.28,.3),w,[I,-.01,v]).poe(new Kt(.075,.85,.075),"latao",[I,.35,v])}for(let y=0;y<6;y++)x.poe(new Kt(.28,.28,.28),"preto",[-3.72,-.02,-.8+y*.318]).poe(new Kt(.075,.85,.075),"latao",[-3.72,.35,-.8+y*.318]);x.cx(.35,1.35,-.15,.95,-1.45,-.6,"borne",.05,1);for(let y of[.6,1.1])x.cil(.17,.05,"metal",[y,.96,-1.02],"y",12);x.cil(.38,.95,"escuro",[2.2,.32,-.75],"y",22).cil(.33,.02,"metal",[2.2,.81,-.75],"y",22).cil(.09,.1,"brasa",[3.2,-.12,-.9],"y",10),D(x,3.3,1.15,-.35)},lcd(x){let y=l(10,4.5,.1);for(let v of[-4.7,4.7])for(let w of[-1.95,1.95])y.holes.push(o(v,w,.2));x.poe(a(y,.2,.02,8),"verde",[0,.1,0],h).cx(-4.45,4.45,.2,1.05,-1.52,1.52,"preto",.08,1).cx(-4.05,4.05,1.03,1.08,-1,1,"placaRoxa",.02,1);for(let v of[-4.7,4.7])for(let w of[-1.95,1.95])x.cil(.26,.95,"latao",[v,-.45,w],"y",6).cil(.24,.08,"metal",[v,.24,w],"y",12);x.cx(-4.6,.6,-.32,-.12,1,2.1,"preto",.03,1);for(let v=0;v<16;v++)x.cil(.08,.06,"latao",[-4.2+v*.318,.22,1.98],"y",8);for(let v=0;v<4;v++)x.poe(new Kt(.28,.28,.28),"preto",[-4.8,.1,-.48+v*.318]).poe(new Kt(.8,.075,.075),"latao",[-5.05,.1,-.48+v*.318])},servo(x,y){let v=y.metal?"escuro":"placaAzul";x.cx(-2.07,.74,-.76,.76,-3.4,-.72,v,.1,2).cx(-2.68,1.35,-.76,.76,-1.42,-1.1,v,.04,1).cil(.74,.42,v,[0,0,-.52],"z",28).cil(.34,.4,v,[-1.02,0,-.55],"z",18).cil(.3,.5,y.metal?"latao":"branco",[0,0,-.12],"z",18).cx(-1.9,.55,-.775,.775,-3.05,-1.75,"branco",.02,1).cx(-1.7,.35,-.785,.785,-2.6,-2.2,y.metal?"vermelho":"laranjaS",.02,1),x.cx(-2.7,1.4,1.26,1.44,-3.2,-.2,"escuro",.05,1);for(let w of[-2.55,1.2])x.cx(w-.13,w+.13,-.7,1.3,-1.72,-1.46,"escuro",.04,1).cil(.15,.36,"metal",[w,0,-1.26],"z",12);for(let w of[-1.9,.6])x.cil(.16,.1,"metal",[w,1.46,-2.4],"y",12);x.cx(-2.62,-2.05,-.12,.32,-2.92,-2.02,"preto",.04,1)},gaiola(x,y,v){x.cx(-.45,13.42,-.42,.42,-.22,.22,v,.12,2).cx(13-.42,13.42,-.42,.42,-12.2,.1,v,.12,2).cx(5.6,13.42,-.42,.42,-12-.22,-12+.22,v,.12,2);for(let I of[-.2,-11.8])x.poe(new Kt(1.5,.3,.3),v,[12.35,0,I+(I>-6?-.42:.42)],[0,I>-6?-Math.PI/4:Math.PI/4,0]);x.cil(.62,.16,"branco",[0,0,-.22-.12],"z",24).cx(-.2,2.1,-.24,.24,-.22-.2,-.22-.04,"branco",.06,1).cil(.14,.12,"metal",[0,0,.22+.02],"z",12);for(let I of[.95,1.75])x.cil(.1,.1,"metal",[I,0,.22+.02],"z",10)},rsil(x,y){let v=y.roda/16,w=y.larg/8,I=y.meio||0;M(x,v,w,v*.72,.26,"silicone",I);for(let $=0;$<5;$++)x.poe(new Is(v-.01,.045,8,72),"silicone",[0,0,I+($-2)*w*.17]);M(x,v*.73,w*.86,v*.6,.08,"escuro",I),g(x,"escuro",.5,v*.64,6,w*.5,.42,I),x.cil(.72,w*.84,"escuro",[0,0,I],"z",32);for(let $ of[1,-1])x.poe(new Kt(.6,.2,.02),"furo",[0,0,I+$*w*.425]).poe(new Kt(.2,.6,.02),"furo",[0,0,I+$*w*.425]);y.enc.length<2&&x.cil(.27,2.2,"cinza",[0,0,-1.55],"z",14).cil(.42,.5,"claro",[0,0,-w/2-.2],"z",20)},rplas(x,y){let v=y.roda/16,w=y.larg/8,I=y.meio||0;M(x,v,w,v*.8,.06,"plasliso",I),M(x,v*.82,w*.3,.5,.04,"plasliso",I),g(x,"plasliso",.6,v*.82,6,w*.8,.2,I),x.cil(.62,w*1.02,"plasliso",[0,0,I],"z",32);for(let $ of[1,-1])x.poe(new Kt(.6,.2,.02),"furo",[0,0,I+$*w*.512]).poe(new Kt(.2,.6,.02),"furo",[0,0,I+$*w*.512]);y.enc.length<2&&x.cil(.27,2.2,"cinza",[0,0,-1.55],"z",14).cil(.42,.5,"claro",[0,0,-w/2-.25],"z",20)},roda(x,y){let v=y.roda/2/ie,w=y.larg/ie,I=v*.8;m(x,v-.1,w,I,0);for(let U=0;U<30;U++){let z=U*Math.PI/15;for(let K of[-1,1])x.poe(new Kt(.36,.2,w*.47),"pneu",[Math.cos(z)*(v-.1),Math.sin(z)*(v-.1),K*w*.235],[0,0,z+Math.PI/2+K*.22])}let $=new Mn;$.absarc(0,0,I+.02,0,Math.PI*2,!1),$.holes.push(o(0,0,I-.3)),x.poe(a($,w*.96,.05,28),"amarelo");let b=new Mn;b.absarc(0,0,I-.2,0,Math.PI*2,!1);for(let U=0;U<10;U++){let z=U*Math.PI/5,K=new Fi,q=1.05,tt=I-.55,gt=.2;K.absarc(0,0,tt,z+gt*.8,z+Math.PI/5-gt*.8,!1),K.absarc(0,0,q,z+Math.PI/5-gt*1.35,z+gt*1.35,!0),K.closePath(),b.holes.push(new Fi(K.getPoints(5).reverse()))}x.poe(a(b,.5,.04,26),"amarelo",[0,0,.25]).cil(.72,w*.92,"amarelo",[0,0,0],"z",26).cil(.34,w*.96,"branco",[0,0,0],"z",18).cil(.14,w*.98,"metal",[0,0,0],"z",10)},boba(x){x.cx(-1.45,1.45,3.28,3.42,-1.2,1.2,"metal",.06,1);for(let y of[-1.15,1.15])for(let v of[-.9,.9])x.cil(.28,1.1,"latao",[y,3.95,v],"y",6).cil(.27,.12,"metal",[y,3.24,v],"y",12);x.cil(.98,.26,"metal",[0,3.14,0],"y",30).cil(.8,.2,"escuro",[0,2.98,0],"y",30).cil(1,.1,"metal",[0,2.86,0],"y",30);for(let y of[-1,1]){let v=new Mn;v.moveTo(-1,2.85),v.lineTo(.75,2.85),v.lineTo(-.1,.62),v.absarc(-.45,.78,.42,-.4,-2.6,!0),v.closePath(),x.poe(a(v,.12,.02,6),"metal",[0,0,y*.82])}x.cil(1.3,1.2,"preto",[-.45,.8,0],"z",36).cil(.9,1.26,"branco",[-.45,.8,0],"z",28).cil(.2,1.95,"metal",[-.45,.8,0],"z",14)},tcrt(x){x.poe(a(l(2.9,1.75,.1),.2,.02),"placaRoxa",[0,.3,0],h),x.cx(.25,1.4,-.45,.22,-.37,.37,"preto",.06,1).cil(.2,.12,"brasaT",[.52,-.45,0],"y",16).cil(.2,.12,"escuro",[1.1,-.45,0],"y",16).cil(.38,1,"latao",[0,.95,0],"y",6).cx(-1.3,-.7,.4,1,.1,.75,"borne",.04,1).cil(.13,.08,"latao",[-1,1,.42],"y",12).cx(.5,1,.4,.56,-.5,.1,"preto",.02,1);for(let y=0;y<3;y++)x.poe(new Kt(.8,.08,.08),"latao",[-1.6,.45,-.55+y*.318]);x.cil(.09,.1,"brasa",[1.1,.45,.6],"y",10)},tcs(x){x.poe(a(l(2.9,2.9,.12),.2,.02),"preto",[0,.3,0],h),x.cil(.62,.62,"escuro",[0,-.1,0],"y",28).cil(.44,.02,"lente",[0,-.42,0],"y",22).cx(-.25,.25,-.42,-.38,-.25,.25,"cinza",.01,1);for(let y of[-1.02,1.02])for(let v of[-1.02,1.02])x.cil(.31,.32,"led",[y,.04,v],"y",18).poe(new $n(.31,16,8,0,Math.PI*2,0,Math.PI/2),"led",[y,-.12,v],[Math.PI,0,0]).cil(.35,.06,"led",[y,.18,v],"y",18);x.cil(.38,1.05,"latao",[0,.92,0],"y",6);for(let y of[-1,1])for(let v=0;v<4;v++)x.poe(new Kt(.28,.28,.28),"preto",[-.48+v*.318,.54,y*1.2]).poe(new Kt(.075,.95,.075),"latao",[-.48+v*.318,.85,y*1.2])},hc(x){let y=l(5.62,2.5,.08);for(let w of[-2.6,2.6])for(let I of[-1.05,1.05])y.holes.push(o(w,I,.13));x.poe(a(y,.2,.02,6),"placaRoxa",[-.55,1.02,0],[0,Math.PI/2,0]);for(let w of[-1.62,1.62])x.cil(1,1.36,"metal",[.22,1.05,w],"x",36).cil(1.03,.16,"metal",[-.36,1.05,w],"x",36).cil(.86,1.38,"escuro",[.22,1.05,w],"x",32).cil(.84,1.3,"cinza",[.24,1.05,w],"x",32).cil(.42,1.34,"escuro",[.24,1.05,w],"x",24).cil(.3,1.37,"claro",[.24,1.05,w],"x",20);x.cx(-.46,-.02,1.62,2.08,-.6,.6,"metal",.16,3);for(let[w,I]of[[1.1,-1.5],[1.1,0],[1.1,1.5]])x.cx(-.8,-.65,w-.28,w+.28,I-.4,I+.4,"preto",.02,1);for(let w=0;w<4;w++)x.poe(new Kt(.28,.28,.28),"preto",[-.8,-.02,-.48+w*.318]).poe(new Kt(.9,.075,.075),"latao",[-1.25,-.02,-.48+w*.318]);let v="cinzaesc";x.cx(-1.45,-.9,-1.1,-1,-1.9,1.9,v,.02,1).cx(-.95,-.68,-1.1,.3,-2.8,-1.5,v,.04,1).cx(-.95,-.68,-1.1,.3,1.5,2.8,v,.04,1).cx(-.95,-.68,-1.1,-.62,-1.6,1.6,v,.04,1);for(let w of[-2.6,2.6])x.cil(.2,.1,"metal",[-.42,-.03,w],"x",12)},tb(x){x.poe(a(l(2.62,2.62,.1),.2,.02),"placaVerm",[0,-.25,0],h).cx(-.62,.32,-.15,.06,-.36,.36,"preto",.03,1);for(let y=0;y<12;y++)for(let v of[-1,1])x.poe(new Kt(.04,.05,.12),"metal",[-.58+y*.078,-.13,v*.42]);for(let[y,v]of[[.75,-.45],[.75,.1],[.75,.55]])x.cx(y-.12,y+.12,-.15,.02,v-.17,v+.17,"marromcap",.02,1).cx(y-.12,y+.12,-.15,.021,v-.18,v-.11,"metal",.01,1).cx(y-.12,y+.12,-.15,.021,v+.11,v+.18,"metal",.01,1);C(x,-1.11,-1.12,8,-.25),C(x,-1.11,1.12,8,-.25),D(x,.8,.75,-.35)},drv(x){x.poe(a(l(2.35,2.45,.1),.2,.02),"placaMar",[0,-.25,0],h).cx(-.36,.36,-.15,.04,-.3,.3,"preto",.03,1).cx(.62,.88,-.15,.06,-.5,-.12,"marromcap",.02,1).cx(-.9,-.66,-.15,.02,.1,.44,"preto",.02,1).cil(.1,.06,"brasa",[.75,-.13,.4],"y",10);for(let y=0;y<8;y++)for(let v of[-1,1])x.poe(new Kt(.04,.05,.1),"metal",[-.29+y*.083,-.13,v*.35]);C(x,-.8,1.05,6,-.25),C(x,-.8,-1.05,6,-.25),D(x,.75,.6,-.35)},mx(x){x.poe(a(l(2.9,2.7,.1),.2,.02),"placaVerm",[0,-.28,0],h).cx(-.55,-.05,-.18,.02,-.95,-.2,"preto",.03,1).cx(-.55,-.05,-.18,.02,.2,.95,"preto",.03,1).cil(.3,.62,"escuro",[.5,.1,0],"y",20).cil(.27,.02,"metal",[.5,.415,0],"y",20);for(let y of[-.575,.575])for(let v=0;v<8;v++)x.poe(new Kt(.12,.05,.04),"metal",[v%2?-.62:.02,-.15,y-.3+(v>>1)*.2]);for(let y=0;y<6;y++)x.poe(new Kt(.28,.28,.28),"preto",[-1.2,-.05,-.8+y*.318]).poe(new Kt(.075,.92,.075),"latao",[-1.2,.26,-.8+y*.318]);for(let y=0;y<4;y++){let v=-.85+y*.56;x.cx(.92,1.45,-.18,.66,v-.275,v+.275,"borne",.04,1).cil(.17,.05,"metal",[1.18,.67,v],"y",12).poe(new Kt(.25,.02,.05),"furo",[1.18,.7,v])}D(x,.9,.8,-.38)},tca(x){x.poe(a(l(5.42,2.75,.12),.2,.02),"placaRoxa",[0,-.25,0],h).cx(-.62,.62,-.15,.08,-.3,.3,"preto",.03,1);for(let y=0;y<12;y++)for(let v of[-1,1])x.poe(new Kt(.045,.05,.12),"metal",[-.55+y*.1,-.13,v*.36]);for(let y of[-1.35,-1.1,1.15,1.4])x.cx(y-.07,y+.07,-.15,-.04,-.15,.15,"preto",.01,1);C(x,-2.1,-1.12,8,-.25),C(x,-2.4,1.12,16,-.25);for(let y of[1.1,2.3])x.cil(.15,.22,"furo",[y,-.25,-.85],"y",12);D(x,1.9,.5,-.35)},led(x,y,v){x.poe(a(l(.92,.92,.1),.16,.02),"preto",[0,-.3,0],h).cil(.35,.1,v,[0,-.12,0],"y",22).cil(.31,.62,v,[0,.22,0],"y",22).poe(new $n(.31,20,10,0,Math.PI*2,0,Math.PI/2),v,[0,.53,0]).cx(-.42,-.28,-.22,-.1,-.22,.12,"preto",.01,1);for(let w of[-.16,.16])x.poe(new Kt(.28,.24,.2),"preto",[w,-.1,.34]).poe(new Kt(.06,.4,.06),"latao",[w,.1,.4])},rgb(x){x.poe(a(l(2.7,.94,.1),.16,.02),"preto",[0,-.3,0],h).cil(.37,.1,"plasliso",[0,-.12,-.05],"y",22).cil(.33,.66,"plasliso",[0,.24,-.05],"y",22).poe(new $n(.33,20,10,0,Math.PI*2,0,Math.PI/2),"plasliso",[0,.57,-.05]);for(let y of[-1.05,-.8,.85])x.cx(y-.07,y+.07,-.22,-.1,-.3,.05,"preto",.01,1).cx(y-.07,y+.07,-.22,-.098,-.3,-.23,"metal",.005,1).cx(y-.07,y+.07,-.22,-.098,-.02,.05,"metal",.005,1);for(let y=0;y<4;y++)x.poe(new Kt(.28,.24,.2),"preto",[-.48+y*.318,-.1,.36]).poe(new Kt(.06,.4,.06),"latao",[-.48+y*.318,.1,.42])},bz(x){x.poe(a(l(2.4,2.8,.12),.18,.02),"placaVerm",[0,-.3,0],h).cil(.76,1.1,"preto",[0,.34,-.28],"y",36).cil(.7,.06,"escuro",[0,.9,-.28],"y",36).cil(.14,.02,"furo",[0,.94,-.28],"y",16).cx(-1,-.62,-.21,-.05,.7,1,"preto",.02,1);for(let y=0;y<3;y++)x.poe(new Kt(.28,.26,.28),"preto",[-.32+y*.318,-.08,1.14]).poe(new Kt(.07,.07,.5),"latao",[-.32+y*.318,.1,1.32]).poe(new Kt(.07,.3,.07),"latao",[-.32+y*.318,0,1.12]);D(x,.85,1,-.4)},vl(x){let y=l(2.75,1.85,.12);for(let v of[-1.08,1.08])y.holes.push(o(v,.55,.2));x.poe(a(y,.18,.02,8),"placaMar",[-.12,.56,0],[0,Math.PI/2,0]).cx(-.04,.1,.84,1.16,-.28,.28,"preto",.03,1).cil(.07,.02,"lente",[.105,1,-.15],"x",14).cil(.1,.02,"lente",[.105,1,.13],"x",14).cx(-.04,.06,.2,.5,.5,.8,"preto",.01,1).cx(-.04,.06,.24,.44,-.8,-.62,"marromcap",.01,1);for(let v=0;v<6;v++)x.poe(new Kt(.26,.26,.26),"preto",[-.34,.1,-.8+v*.318]).poe(new Kt(.8,.07,.07),"latao",[-.82,.1,-.8+v*.318]);x.cx(-1.45,-.05,-.48,-.36,-1.3,1.3,"cinzaesc",.03,1).cx(-.42,-.22,-.4,1.42,-1.42,-1.02,"cinzaesc",.04,1).cx(-.42,-.22,-.4,1.42,1.02,1.42,"cinzaesc",.04,1);for(let v of[-1.08,1.08])x.cil(.18,.1,"metal",[0,1.11,v],"x",12);for(let v of[-1,0,1])x.cil(.18,.08,"metal",[-1,-.32,v],"y",12)},tcs3(x){x.poe(a(l(2.7,2.7,.12),.2,.02),"placaMar",[0,.3,0],h).cx(-.3,.3,.02,.2,-.24,.24,"preto",.03,1).cil(.13,.03,"lente",[0,.01,0],"y",16).cx(.62,1,.06,.2,-.2,.2,"branco",.03,1).cil(.12,.03,"led",[.81,.05,0],"y",16).cx(-1,-.72,.1,.2,.3,.6,"preto",.02,1).cx(-1,-.8,.1,.2,-.4,-.1,"marromcap",.02,1);for(let y of[-1.02,1.02])x.cil(.2,.22,"furo",[y,.3,1.02],"y",12);x.cil(.38,1.05,"latao",[0,.92,.1],"y",6);for(let y=0;y<7;y++)x.poe(new Kt(.28,.28,.28),"preto",[-.95+y*.318,.54,-1.2]).poe(new Kt(.075,.95,.075),"latao",[-.95+y*.318,.85,-1.2])},chave(x){x.cx(-1.42,-.1,-.45,.45,-1.25,1.25,"preto",.06,1).cil(.16,.92,"claro",[-.95,0,.6],"y",12).cil(.16,.92,"claro",[-.95,0,-.6],"y",12).cx(-.12,.02,-.12,.12,.55,.8,"vermelho",.03,1).poe(new Kt(.05,.5,2.4),"metal",[.13,0,.1],[0,.08,0]).cil(.27,.4,"claro",[.2,0,1.2],"y",18);for(let y of[-.95,0,.95])x.poe(new Kt(.5,.05,.3),"latao",[-1.6,0,y])},mpu(x){x.poe(a(l(2.62,1.95,.08),.2,.02),"placaRoxa",[0,-.05,0],h),x.cx(-.26,.24,.04,.18,-.25,.25,"preto",.02,1).cx(-.9,-.6,.04,.16,.05,.4,"preto",.02,1);for(let y of[-1.05,1.05])x.cil(.3,.42,"latao",[y,-.3,-.65],"y",6).cil(.26,.1,"metal",[y,.08,-.65],"y",14);for(let y=0;y<8;y++)x.poe(new Kt(.28,.28,.28),"preto",[-1.11+y*.318,.18,.78]).poe(new Kt(.075,.9,.075),"latao",[-1.11+y*.318,.5,.78]);x.cil(.08,.1,"brasa",[.95,.08,.2],"y",10)},barra(x,y,v){let w=y.n1,I=l(w-.06,.9,.2),$=(w-1)/2;for(let b=-$;b<=$;b++)I.holes.push(o(b,0,.24));x.poe(a(I,.94,.04,10),v,[0,0,0],h)},placa(x,y,v){x.cx(-9.47,9.47,-.47,.47,-5.47,5.47,v,.3,2);for(let[w,I,$,b]of y.enc){let U=xi[b],z=Math.PI/2,K=[[0,z,0],[0,-z,0],[-z,0,0],[z,0,0],[0,0,0],[0,2*z,0]][b];x.poe(new jo(.3,10),"furo",[w+U[0]*.472,I+U[1]*.472,$+U[2]*.472],K)}},cantoneira(x,y){let v=Math.max(...y.cel.map(U=>U[2])),w=2*v+.86,I=l(2.9,w,.25),$=l(w,2.4,.25),b=v>1?[-2,0,2]:[-1,1];for(let U of[0,1])for(let z of b)I.holes.push(o(U-.45,z,.2));for(let U of b)for(let z of[0,1])$.holes.push(o(U,z-.5,.2));x.poe(a(I,.2,.03,10),"metal",[1.45,-.36,0],h).poe(a($,.2,.03,10),"metal",[.1,1.3,0],[0,Math.PI/2,0]).cx(0,.22,-.44,.3,-w/2,w/2,"metal",.08,2);for(let U of[-w/2+.13,w/2-.13]){let z=new Mn;z.moveTo(.2,-.3),z.lineTo(1.5,-.3),z.lineTo(.2,1),z.closePath(),x.poe(a(z,.1,.01,2),"metal",[0,0,U])}},servog(x,y){x.cx(-3.82,1.27,-1.23,1.23,-5.36,-.72,"preto",.1,2).cx(-4.62,2.06,-1.23,1.23,-2.02,-1.7,"preto",.05,1).cx(-3.82,1.27,-1.24,1.24,-4.35,-4.2,"escuro",.01,1).cil(1.1,.3,"preto",[0,0,-.62],"z",30).cil(.37,.5,"latao",[0,0,-.22],"z",22).cx(-3,.5,-1.245,1.245,-3.9,-2.5,y.gira?"verde":"laranjaS",.02,1),y.gira&&x.poe(new Is(.5,.07,8,28,Math.PI*1.6),"branco",[-1.25,1.25,-3.2],[Math.PI/2,0,0]),x.cx(-4.6,2,1.26,1.46,-4.9,-.3,"escuro",.05,1);for(let v of[-4.35,1.8])x.cx(v-.16,v+.16,-1.2,1.32,-2.4,-2.05,"escuro",.04,1).cil(.17,.4,"metal",[v,.6,-1.55],"z",12).cil(.17,.4,"metal",[v,-.6,-1.55],"z",12);for(let v of[-3,.5])for(let w of[-4,-1.2])x.cil(.17,.1,"metal",[v,1.48,w],"y",12);x.cx(-4.2,-3.8,-.55,.2,-4.9,-3.9,"preto",.04,1)},motorn20(x,y){y.enc_&&T(x,-3.62,.48,.78,.3,-4.5);let v=new Mn,w=.75,I=.62,$=Math.asin(I/w);v.absarc(0,0,w,-$,$,!1),v.absarc(0,0,w,Math.PI-$,Math.PI+$,!1),v.closePath(),x.poe(a(v,1.9,.03,12),"metal",[0,0,-2.4]).cx(-.75,.75,-.62,.62,-1.42,-1.34,"latao",.02,1).cx(-.75,.75,-.62,.62,-.42,-.34,"latao",.02,1);for(let[b,U]of[[-.55,.42],[.55,-.42]])x.cil(.09,1,"metal",[b,U,-.9],"z",10);for(let b=0;b<4;b++)x.cil(.5-b%2*.16,.16,"latao",[b%2*.2-.1,0,-1.22+b*.2],"z",20);x.cil(.19,.95,"metal",[0,0,.1],"z",14).cx(-.4,.4,-.35,.35,-3.5,-3.35,"branco",.03,1),x.cx(-1.45,1.45,.4,.64,-2.4,-.5,"branco",.06,1).cx(-.92,.92,-.76,.64,-1.9,-.9,"branco",.1,2);for(let b of[-1.18,1.18])x.cil(.17,.1,"metal",[b,.68,-1.4],"y",12);for(let b of[-.45,.45])x.cx(-.1,.1,b-.04,b+.04,-3.75,-3.45,"latao",.01,1)},motorjga(x,y){y.enc_&&T(x,-6.62,.9,1.42,1.1,-7.55),x.cil(1.56,2.6,"metal",[0,0,-1.75],"z",40).cil(1.58,.1,"latao",[0,0,-3.08],"z",40).cil(1.52,3.1,"escuro",[0,0,-4.66],"z",40).cil(1.53,.5,"metal",[0,0,-5.9],"z",40).cil(.42,.3,"branco",[0,0,-6.2],"z",20).cil(.44,.3,"metal",[0,0,-.35],"z",24).cil(.25,1.1,"metal",[0,0,.02],"z",18);for(let v=0;v<4;v++){let w=Math.PI/4+v*Math.PI/2;x.cil(.13,.08,"escuro",[Math.cos(w)*1.15,Math.sin(w)*1.15,-.42],"z",10)}for(let v of[-.75,.75])x.cx(-.18,.18,v-.05,v+.05,-6.6,-6.1,"latao",.01,1);for(let v of[-1,1])x.cx(-1.46,1.46,v*1.44-.06,v*1.44+.06,-6.05,.1,"claro",.05,1);for(let v of[-1,1])x.cx(v*1.46-.06,v*1.46+.06,-1.5,1.5,-.5,-.36,"claro",.02,1);for(let v of[-1,1])for(let w of[-5,-3,-1])for(let I of[-1,1])x.cil(.17,.06,"metal",[v,I*1.52,w],"y",12)},esfera(x){x.poe(a(l(2.9,2.2,.5),.2,.03,8),"preto",[0,2.36,0],h).cil(1.05,1.9,"preto",[0,1.35,0],"y",32,.95).poe(new $n(.92,32,22),"metal",[0,.42,0]);for(let y of[-1.15,1.15])x.cil(.2,.12,"metal",[y,2.5,0],"y",12)},eixo(x,y){let v=y.n1,w=v%2?0:.5;x.cil(.3,v-.06,"metal",[0,0,w],"z",20);for(let I of[-1,1])x.cil(.3,.06,"metal",[0,0,w+I*(v/2-.03)],"z",20,.25)},bucha(x){let y=new Mn;y.absarc(0,0,.62,0,Math.PI*2,!1),y.holes.push(o(0,0,.3)),x.poe(a(y,.8,.06,24),"latao").cil(.14,.2,"escuro",[0,.6,0],"y",8)},engi(x,y,v){R(x,y.eng,v,.3)},eng(x,y,v){R(x,y.eng,v,.3,1)},dedo(x,y,v,w){let I=new Mn;[[0,-.55],[5.6,-.45],[6.6,.1],[7.5,1.55],[7.35,2.4],[6.8,2.3],[6.1,.95],[5.3,.45],[0,.55]].forEach(([U,z],K)=>I[K?"lineTo":"moveTo"](U,z)),I.closePath();for(let U of[2,4])I.holes.push(o(U,0,.2));if(I.holes.push(o(0,0,.3)),x.poe(a(I,.7,.06,10),v),y.eng)R(x,y.eng,v,.3,0,w?.5:0);else{let U=new Mn;U.absarc(0,0,.8,0,Math.PI*2,!1),U.holes.push(o(0,0,.3)),x.poe(a(U,.94,.05,24),v)}let b=[[5.5,.53],[6.15,.98],[6.86,2.32]];for(let U=0;U<2;U++){let[z,K]=b[U],[q,tt]=b[U+1];x.poe(new Ls(Math.hypot(q-z,tt-K)+.1,.16,.74,1,.05),"pneu",[(z+q)/2-.04,(K+tt)/2+.05,0],[0,0,Math.atan2(tt-K,q-z)])}},ir(x){x.poe(a(l(3.9,1.75,.1),.2,.02),"placaAzul",[-1.5,0,0],h);for(let[y,v]of[[-.35,"lente"],[.35,"escuro"]])x.cil(.3,.5,v,[.55,.3,y],"x",16).poe(new $n(.3,14,10),v,[.8,.3,y]);x.cx(-1.35,-.6,.1,.75,-.4,.35,"borne",.04,1).cil(.14,.08,"latao",[-.98,.78,-.02],"y",12).cx(-2.2,-1.6,.1,.28,-.35,.35,"preto",.02,1);for(let y of[-.6,.6])x.cil(.1,.16,"led",[-2.6,.16,y],"y",10);for(let y=0;y<3;y++)x.poe(new Kt(.28,.28,.28),"preto",[-3.2,.2,-.32+y*.318]).poe(new Kt(.8,.075,.075),"latao",[-3.5,.1,-.32+y*.318])}};function R(x,y,v,w,I=0,$=0){let{z:b,r:U}=y,z=U-.155,K=U+(I?.06:.11),q=new Mn,tt=2*Math.PI/b;for(let it=0;it<b;it++){let It=(it+$)*tt;for(let[wt,Et]of[[-.29,z],[-.13,K],[.13,K],[.29,z]]){let Gt=Math.cos(It+wt*tt)*Et,ue=Math.sin(It+wt*tt)*Et;q[it||wt>-.29?"lineTo":"moveTo"](Gt,ue)}}q.closePath();let gt=()=>{let it=new Fi,It=.3,wt=.115;return[[It,wt],[wt,wt],[wt,It],[-wt,It],[-wt,wt],[-It,wt],[-It,-wt],[-wt,-wt],[-wt,-It],[wt,-It],[wt,-wt],[It,-wt]].reverse().forEach(([Et,Gt],ue)=>it[ue?"lineTo":"moveTo"](Et,Gt)),it.closePath(),it};if(q.holes.push(I?gt():o(0,0,w)),U>1.2){let it=U>2?6:4,It=I?1.05:(U+.35)/2,wt=I?.27:Math.min(.42,(U-.75)/2.4);for(let Et=0;Et<it;Et++){let Gt=(Et+(I?0:.5))*2*Math.PI/it;q.holes.push(o(Math.cos(Gt)*It,Math.sin(Gt)*It,wt))}}if(x.poe(I?new qi(q,{depth:.52,bevelEnabled:!0,bevelSize:.17,bevelThickness:.17,bevelOffset:-.17,bevelSegments:1,curveSegments:6}).translate(0,0,-.26):a(q,.8,.03,8),v),!I){let it=new Mn;it.absarc(0,0,Math.min(.62,z-.02),0,Math.PI*2,!1),it.holes.push(o(0,0,w)),x.poe(a(it,.96,.04,20),v)}}let V=new Map,L={},Z={spike:["viga","spike"],ev3:["viga","ev3"],ard:[]},et=(x,y)=>[...new Set([...Z[x],...x==="ard"?[]:(y||[]).flatMap(v=>{let w=Vt[v.t]?.de;return[...w&&!Vt[v.t].des?[w+"m"]:[],...Vt[v.t]?.arq?[Vt[v.t].arq]:[]]})])],J=new URL("./pecas/",import.meta.url);function ht(x){let y=c0(new Uint8Array(x)),v=new DataView(y.buffer,y.byteOffset),w=v.getUint32(0,!0),I=v.getUint32(4,!0),$=v.getUint32(8,!0),b=12,U=JSON.parse(new TextDecoder().decode(y.subarray(b,b+=w))),z=wt=>{let Et=new Int16Array(wt);for(let Gt=0;Gt<wt;Gt++)Et[Gt]=y[b+Gt]|y[b+wt+Gt]<<8;return b+=wt*2,Et},K=wt=>{let Et=new Int8Array(y.buffer,y.byteOffset+b,wt);return b+=wt,Et},q=[z(I),z(I),z(I)],tt=[K(I),K(I)],gt=z($),it=0,It=0;for(let[wt,Et]of U)V.set(wt,Et.map(([Gt,ue,Xe])=>{let O=new Float32Array(ue*3),ct=new Float32Array(ue*3),bt=new Uint16Array(Xe),vt=[0,0,0],Xt=[0,0];for(let Me=0;Me<ue;Me++,it++){for(let Ee=0;Ee<3;Ee++)O[Me*3+Ee]=(vt[Ee]=vt[Ee]+q[Ee][it]<<16>>16)/1e3;for(let Ee=0;Ee<2;Ee++)Xt[Ee]=Xt[Ee]+tt[Ee][it]<<24>>24;let jt=Xt[0]/127,sn=Xt[1]/127,Oe=1-Math.abs(jt)-Math.abs(sn);Oe<0&&([jt,sn]=[(1-Math.abs(sn))*(jt<0?-1:1),(1-Math.abs(jt))*(sn<0?-1:1)]);let an=Math.hypot(jt,sn,Oe);ct[Me*3]=jt/an,ct[Me*3+1]=sn/an,ct[Me*3+2]=Oe/an}let ve=0;for(let Me=0;Me<Xe;Me++,It++)bt[Me]=ve=ve+gt[It]&65535;let Pe=new wn;return Pe.setAttribute("position",new Pn(O,3)),Pe.setAttribute("normal",new Pn(ct,3)),Pe.setIndex(new Pn(bt,1)),Pe.computeBoundingSphere(),{g:Pe,m:Gt}}))}let W=new Map,nt=x=>{let y=W.get(x);return y||(W.set(x,y={}),y.p=j0(C0(x)).then(v=>{let w=new wn;w.setAttribute("position",new Pn(v.pos,3)),w.setAttribute("normal",new Pn(v.nor,3)),w.computeBoundingSphere(),y.g=w}).catch(v=>{console.info("Pe\xE7a criada em modo simples:",v?.message),y.nao=1})),y},ot=x=>x.t[0]==="$"&&Vt[x.t],Mt=!1,dt=(x,y)=>(Mt||et(x,y).every(v=>L[v]?.ok))&&!(y||[]).some(v=>ot(v)&&!(nt(v.t).g||nt(v.t).nao)),At=(x,y)=>Promise.all([...(y||[]).filter(ot).map(v=>nt(v.t).p),...et(x,y).map(v=>L[v]||=Object.assign(fetch(new URL(v+".bin",J)).then(w=>{if(!w.ok)throw Error("pe\xE7as "+w.status);return w.arrayBuffer()}).then(w=>{ht(w),L[v].ok=1}).catch(w=>{console.info("Pe\xE7as em modo simples:",w?.message),Mt=!0})))]),Nt=(x,y)=>{let v=new r,w=x.cor?"c"+(y??0):x.tipo==="roda"?"pneu":x.cat==="central"?"branco":"claro",I=new Map;for(let[$,b,U]of x.cel){let z=b+","+U;(I.get(z)||I.set(z,[]).get(z)).push($)}for(let[$,b]of I){let[U,z]=$.split(",").map(Number);b.sort((tt,gt)=>tt-gt);let K=b[0],q=K;for(let tt of[...b.slice(1),99]){if(tt===q+1){q=tt;continue}v.cx(K-.48,q+.48,U-.48,U+.48,z-.48,z+.48,w,.06,1),K=q=tt}}return v.junta()},ft=(x,y)=>v=>{let w=[[y,-.875],[x-.29,-.875],[x-.16,-.66],[x-.05,-.35],[x,0],[x-.05,.35],[x-.16,.66],[x-.29,.875],[y,.875],[y,-.875]];v.poe(new mr(w.map(I=>new Yt(...I)),56),"pneuaz",[0,0,0],[Math.PI/2,0,0])},E={r56:ft(3.5,3.02),r88:ft(5.5,5.02),bola:x=>x.poe(new $n(1.2,32,22),"branco",[0,.7,0]),bolae:x=>x.poe(new $n(1.13,32,22),"metal",[0,1,0])},G=new Map;function j(x,y,v){let w=Vt[x];if(!w)return[];if(w.cria){let b=nt(x);return b.g?[{g:b.g,m:t["c"+(y??w.cp)]}]:b.nao?Nt(w,y??w.cp):[]}y??=w.inc?2:w.ck?.[0];let I=x+(w.cor||w.ck||w.inc?"|"+(y??0):"")+(v?"~":""),$=G.get(I);if(!$){if(_[w.mod||w.tipo]&&(w.des||w.kit.includes("ard"))){let b=new r;_[w.mod||w.tipo](b,w,"c"+(y??0),v),$=b.junta()}else{let b=V.get(x);if(!b)return Mt?Nt(w,y):[];if($=b.map(({g:U,m:z})=>({g:U,m:t[z==="c"?"c"+(y??0):z]})),E[x]){let U=new r;E[x](U),$.push(...U.junta())}}G.set(I,$)}return $}let pt=(x,y=0)=>{let v=vs[x.r],w=new Fe().set(v[0][0]*_n,v[0][1]*_n,v[0][2]*_n,x.p[0]*_n,v[1][0]*_n,v[1][1]*_n,v[1][2]*_n,(x.p[1]+.5)*_n,v[2][0]*_n,v[2][1]*_n,v[2][2]*_n,x.p[2]*_n,0,0,0,1);{let I=x.ex;I&&(w.setPosition(0,0,0),I.length>3&&w.premultiply(new Fe().makeRotationFromQuaternion(new di(I[3],I[4],I[5],I[6]))),w.setPosition((x.p[0]+I[0])*_n,(x.p[1]+.5+I[1])*_n,(x.p[2]+I[2])*_n))}return y&&!Vt[x.t].dedo?w.multiply(new Fe().makeRotationZ(y)):w},Ct={mm:[-7.3,0,0],mg:[-7.3,0,-.7],cs:[0,2.4,0],ds:[-3.3,-.7,0],fs:[-5.4,0,0],ml:[-11.7,2.3,0],mme:[0,-.4,-8.6],ce:[-.2,4.2,0],de:[-5.2,1.8,0],irev:[-5.2,1.8,0],ge:[-2.2,1.8,0],te:[-5.2,1.8,0]},Lt=(x,y)=>new Q(y[0],y[1],y[2]).applyMatrix4(pt(x)).divideScalar(_n),Wt=(x,y)=>new Q(...y).transformDirection(pt(x)),we=x=>{let y=x.map(Math.abs),v=y.indexOf(Math.max(...y));return[0,1,2].map(w=>w===v?Math.sign(x[w]):0)},te=x=>{let y=Ct[x.t];return y&&{p:Lt(x,y),d:Wt(x,we(y))}},Zt=(x,y,v)=>{if(y=y.at(-1),x.t==="hub"){let $="ABCDEF".indexOf(y),b=$%2?1:-1;return{p:Lt(x,[2-($>>1)*2,2.35,b*3.62]),d:Wt(x,[0,0,b])}}let w=(v?"ABCD":"1234").indexOf(y),I=v?-1:1;return{p:Lt(x,[I*6.7,2.5,2.85-w*1.9]),d:Wt(x,[I,0,0])}},ye=(x,y)=>{let v=bu[x.t]?.[y];return v&&{p:Lt(x,v),d:Wt(x,v.slice(3))}},Pt={usbUno:[-5.05,.82,-1.41,-1,0,0],usbMega:[-7.11,.82,-1.41,-1,0,0],usbHub:[-5.55,1.55,0,-1,0,0],usbPi:[5.6,1.18,.12,1,0,0],usbPi5:[5.6,1.18,-.14,1,0,0],csi:[[.38,.86,2.02,0,1,0]],csi5:[[.69,.62,2.1,0,1,0],[1.61,.62,2.1,0,1,0]],forca:[-3.9,.42,3.68,0,0,1],pb:[-6.5,.48,1.35,-1,0,0]},Ht=(x,y)=>{let v=typeof y=="string"?Pt[y]:y;return{p:Lt(x,v),d:Wt(x,v.slice(3))}};class Ut{constructor(y,v,w,I,{L:$,n:b=20,r:U=.24,oc:z=null,chao:K=0,lado:q=0,dura:tt=1}){Object.assign(this,{n:b,r:U,oc:z,chao:K,dura:tt}),this.seg=$/(b-1),this.p=[];let gt=y.clone().addScaledVector(v,this.seg*2.2),it=I?w.clone().addScaledVector(I,this.seg*2.2):w.clone(),It=Math.max(0,$-gt.distanceTo(it))*.28;for(let wt=0;wt<b;wt++){let Et=wt/(b-1),Gt=1-Et,ue=new Q;for(let[O,ct]of[[y,Gt**3],[gt,3*Gt*Gt*Et],[it,3*Gt*Et*Et],[w,Et**3]])ue.addScaledVector(O,ct);let Xe=Math.sin(Et*Math.PI);ue.y+=Xe*It*.5,ue.x+=Xe*q,ue.z+=Xe*q*.6,this.p.push(ue)}this.o=this.p.map(wt=>wt.clone()),this.pontas(y,v,w,I)}pontas(y,v,w,I){this.a=y,this.da=v,this.b=w,this.db=I}prende(){let y=this.p,v=this.seg,w=this.n;y[0].copy(this.a),y[1].copy(this.a).addScaledVector(this.da,v),this.b&&(y[w-1].copy(this.b),this.db&&y[w-2].copy(this.b).addScaledVector(this.db,v))}empurra(y){let{oc:v,r:w}=this;if(y.y<this.chao+w&&(y.y=this.chao+w),!v)return;let I=Math.round(y.x),$=Math.floor(y.y),b=Math.round(y.z);if(!v.has(bn(I,$,b)))return;let U=9,z=1,K=1,q=[[0,1,I+.5-y.x],[0,-1,y.x-I+.5],[1,1,$+1-y.y],[1,-1,y.y-$],[2,1,b+.5-y.z],[2,-1,y.z-b+.5]];for(let[gt,it,It]of q){let wt=[I,$,b];wt[gt]+=it;let Et=It+(v.has(bn(...wt))?1.2:0)+(gt===1&&it<0?.4:0);Et<U&&(U=Et,z=gt,K=it)}let tt=q.find(gt=>gt[0]===z&&gt[1]===K)[2]+w*.8;z===0?y.x+=K*tt:z===1?y.y+=K*tt:y.z+=K*tt}passo(y=.02,v=.86){let{p:w,o:I,n:$,seg:b}=this,U=new Q;for(let z=2;z<$;z++)U.copy(w[z]),w[z].x+=(w[z].x-I[z].x)*v,w[z].y+=(w[z].y-I[z].y)*v-y,w[z].z+=(w[z].z-I[z].z)*v,I[z].copy(U);for(let z=0;z<5;z++){this.prende();for(let K=0;K<$-1;K++)this.liga(K,K+1,b,1);for(let K=0;K<$-2;K++)this.liga(K,K+2,b*1.86,this.dura,1);for(let K=2;K<$-(this.b?2:0);K++)this.empurra(w[K])}this.prende()}liga(y,v,w,I,$){let b=this.p[y],U=this.p[v],z=U.x-b.x,K=U.y-b.y,q=U.z-b.z,tt=Math.sqrt(z*z+K*K+q*q)||1e-6;if($&&tt>=w)return;let gt=(tt-w)/tt*.5*I;b.x+=z*gt,b.y+=K*gt,b.z+=q*gt,U.x-=z*gt,U.y-=K*gt,U.z-=q*gt}assenta(y=110){for(let w=0;w<y;w++)this.passo(w<y*.7?.03:.015,.8);let v=this.p.map(w=>w.clone());for(let w=2;w<this.n-2;w++)this.p[w].copy(v[w-1]).add(v[w+1]).multiplyScalar(.25).addScaledVector(v[w],.5);return this}fita(){let y=(this.n-1)*3,v=K=>this.ponta?2+(this.ponta-2)*Math.max(0,Math.min(1,(K/y-.72)/.1)):2,w=new dr(this.p,!1,"catmullrom",.5).getPoints((this.n-1)*3),I=this.largo,$=[],b=(K,q)=>w[K].clone().addScaledVector(I,q*v(K)/2),U=(...K)=>K.forEach(q=>$.push(q.x,q.y,q.z));for(let K=0;K<w.length-1;K++){let q=b(K,-1),tt=b(K,1),gt=b(K+1,-1),it=b(K+1,1);U(q,tt,it,q,it,gt),U(q,it,tt,q,gt,it)}let z=new wn;return z.setAttribute("position",new Pn(new Float32Array($),3)),z.computeVertexNormals(),z}tubo(y=6){return new aa(new dr(this.p,!1,"catmullrom",.5),(this.n-1)*3,this.r,y)}}let zt=(()=>{let x=new r;x.cx(-.68,.68,-.33,.33,-.45,.5,"preto",.09,2).cx(-.5,.5,.3,.4,-.2,.42,"escuro",.03,1).cil(.3,.5,"preto",[0,0,.7],"z",14,.24);for(let y=0;y<3;y++)x.cil(.32-y*.02,.07,"escuro",[0,0,.62+y*.14],"z",14);return x.junta()})(),Bt=(x,y)=>new Fe().lookAt(new Q,y.clone().negate(),Math.abs(y.y)>.9?new Q(1,0,0):new Q(0,1,0)).setPosition(x),ae=new Map,ee=(x,y,v,w,I,$,b)=>{let U=[x.id,y.x,y.y,y.z,w.x,w.y,w.z,$.L,$.lado,$.chao,b].map(K=>typeof K=="number"?K.toFixed(2):K).join(),z=ae.get(U);return z||(z=new Ut(y,v,w,I,{...$,oc:x}).assenta(b),ae.size>260&&ae.delete(ae.keys().next().value),ae.set(U,z)),z},le=new Map,de=x=>new Set(Mf(x).keys());function Le(x,y,v=!1){let w=JSON.stringify([y,v,x.map(tt=>[tt.t,tt.p,tt.r,tt.pt,tt.w,tt.b,tt.cx])]),I=le.get(w);if(I)return I;I=[];let $=de(x),b=7;for(let tt of $)b=Math.imul(b,31)+tt|0;$.id=b+"/"+$.size;let U=x.length?Math.min(...x.map(tt=>Math.min(...rt(tt)))):0,z=x.find(tt=>Vt[tt.t].cerebro&&!tt.b),K=x.find(tt=>Vt[tt.t].cerebro&&tt.b),q=tt=>tt.length===2&&y!=="ard"?K:z;if(y==="ard"){let tt=x.some(gt=>gt.w)?x:_f(x);vf(tt).forEach(gt=>{let it=ye(tt[gt.i],gt.p),It=ye(tt[gt.j],gt.q);if(!it||!It)return;let wt=it.p.distanceTo(It.p),Et=gt.i*3+gt.p.length+gt.p.charCodeAt(0),Gt=ee($,it.p,it.d,It.p,It.d,{L:wt*1.16+2.2+Et%5*.35,n:Math.max(9,Math.min(16,Math.round(wt*.8)+6)),r:.085,chao:U,lado:(Et*7%5-2)*.22,dura:.8},60);I.push({...gt,fio:1,c:Gt,m:"f"+gt.c,a:it,b:It})})}else{let tt=x.flatMap(It=>[Math.abs(It.p[2])]),gt=Math.max(4,...tt)+4,it=0;x.forEach((It,wt)=>{let Et=Vt[It.t],Gt=Et.porta&&te(It);if(Gt){if(It.pt&&q(It.pt)){let ue=Zt(q(It.pt),It.pt,Et.porta==="m"),Xe=Gt.p.distanceTo(ue.p);I.push({i:wt,c:ee($,Gt.p,Gt.d,ue.p,ue.d,{L:Math.min(31,Xe*1.12+3.6),chao:U,lado:(wt%3-1)*.5},110),m:"preto",plug:ue,pt:It.pt})}else if(v){let ue=Gt.p.z>.1?1:Gt.p.z<-.1?-1:it%2?1:-1,Xe=Math.max(-13,Math.min(12,Gt.p.x+Gt.d.x*1.5+it%3*2.2*(Gt.d.x||1))),O={p:new Q(Xe,U+.34,ue*(gt+Math.floor(it/2)*.9)),d:new Q(0,0,-ue)};it++,I.push({i:wt,c:ee($,Gt.p,Gt.d,O.p,O.d,{L:Math.max(Gt.p.distanceTo(O.p)*1.25+3,11),chao:U,lado:(wt%3-1)*.6},110),m:"preto",plug:O,pt:null})}}})}{let tt=Gt=>x.findIndex(ue=>ue.t===Gt),gt=y==="ard"?x.findIndex(Gt=>ka(Gt.t)):tt("hub"),it=x.findIndex(Gt=>Vt[Gt.t].pi),It=it>=0&&Vt[x[it].t].pi>1,wt=tt("pb"),Et=(Gt,ue,Xe,O,ct={})=>{let bt=ue.p.distanceTo(Xe.p);I.push({i:Gt,c:ee($,ue.p,ue.d,Xe.p,Xe.d,{L:bt*(O.k||1.2)+3,n:18,chao:U,dura:.9,...O},90),m:"preto",aux:1,...ct})};if(it>=0){gt>=0&&Et(it,Ht(x[it],It?"usbPi5":"usbPi"),Ht(x[gt],y==="ard"?x[gt].t==="mega"?"usbMega":"usbUno":"usbHub"),{r:.22,lado:1.2},{m:"azul"}),wt>=0&&Et(it,Ht(x[wt],"pb"),Ht(x[it],"forca"),{r:.2,lado:.6});let Gt=Pt[It?"csi5":"csi"];Sf(x).slice(0,Gt.length).forEach((ue,Xe)=>{let O=x[ue],ct={p:Lt(O,[-.4,.75,0]),d:Wt(O,[-1,-.2,0])};Et(ue,ct,Ht(x[it],Gt[Xe]),{r:.1,k:1.08,...It?{lado:Xe?.5:-.5}:{}},{m:"branco",fita:1});let bt=I.at(-1).c;bt.largo=Wt(O,[0,0,1]),It&&(bt.ponta=1.44)})}}return le.size>40&&le.delete(le.keys().next().value),le.set(w,I),I}let rt=x=>[An(x.t,x.r).lim[1][0]+x.p[1]],We=(x,y)=>{let v=new r;for(let w of Le(x,y))if(v.poe(w.fita?w.c.fita():w.c.tubo(w.fio?5:6),w.m),w.plug)for(let{g:I,m:$}of zt){let b=s(I.clone());b.applyMatrix4(Bt(w.plug.p,w.plug.d));let U=Object.keys(t).find(z=>t[z]===$);(v.l[U]||=[]).push(b)}return v.junta()},Ge={preto:"#000000",violeta:"#a24bff",magenta:"#ff3db0",azul:"#2f6bff","azul-claro":"#57c4ef",verde:"#27e06a",amarelo:"#ffd23a",laranja:"#ff8a1f",vermelho:"#ff2d20",branco:"#ffffff",marrom:"#a0622d"},ge=[..."0101011111111110111000100"].map(x=>+x*100);function $t(x,y){let v=new Ye;v.matrixAutoUpdate=!1,v.matrix.copy(pt(x));let w=(b,U)=>new Jn({color:b,transparent:!0,opacity:U}),I=()=>!1,$="";if(x.t==="hub"){let b=new Ls(.72,.035,.76,1,.02),U=[];for(let K=0;K<25;K++){let q=new Se(b,new ti({color:"#cfd4d8",emissive:"#ffd36b",emissiveIntensity:0,roughness:.5}));q.position.set(2-Math.floor(K/5),3.458,(K%5-2)*1.05),v.add(q),U.push(q)}let z=new Se(new Is(.68,.07,8,40),w("#ffffff",1));z.rotation.x=Math.PI/2,z.position.set(-3.55,3.47,0),v.add(z),I=K=>{let q=JSON.stringify([K.mat,K.botao,K.ligado]);if(q===$)return!1;$=q;let tt=K.ligado!==!1;return U.forEach((gt,it)=>{let It=tt?(K.mat||ge)[it]/100:0;gt.visible=It>.02,gt.material.color.set(It>.02?"#fff4d0":"#cfd4d8"),gt.material.emissiveIntensity=1.25*It}),z.visible=tt,z.material.color.set(Ge[K.botao]||"#ffffff"),!0}}else if(x.t==="ev3"){let b=V.get("ev3")?.find(U=>U.m==="tela");if(b){b.g.computeBoundingBox();let U=b.g.boundingBox,z=document.createElement("canvas");z.width=356,z.height=256;let K=z.getContext("2d"),q=new Ui(z);q.colorSpace=Fn,q.anisotropy=4;let tt=U.max.x-U.min.x,gt=U.max.z-U.min.z,it=new Se(new Xn(gt,tt),new ti({map:q,roughness:.3}));it.rotation.set(-Math.PI/2,0,-Math.PI/2),it.position.set((U.min.x+U.max.x)/2,U.max.y+.02,(U.min.z+U.max.z)/2),v.add(it),I=It=>{let wt=JSON.stringify([It.txt,It.ligado,It.mat]);if(wt===$)return!1;$=wt;let Et=It.ligado!==!1;return K.fillStyle=Et?"#a9bba9":"#8c9a8f",K.fillRect(0,0,356,256),Et&&(K.fillStyle="#1b231d",K.fillRect(0,0,356,34),K.fillStyle="#a9bba9",K.font="600 22px Onest, sans-serif",K.fillText("Roboline",12,25),K.fillRect(306,9,36,16),K.fillStyle="#1b231d",K.font="600 27px ui-monospace, monospace",(It.txt?.length?It.txt.slice(-7):["Meus programas",""," \u25B8 principal"]).forEach((Gt,ue)=>K.fillText(String(Gt).slice(0,21),12,64+ue*30))),q.needsUpdate=!0,!0}}}else if(Vt[x.t].sai&&x.t!=="bz"){let b=x.t==="rgb"?-.05:0,U=new Se(new $n(.38,18,12),w("#ffffff",1)),z=new Se(new $n(.95,18,12),w("#ffffff",.25));U.scale.y=1.35;for(let K of[U,z])K.position.set(0,.4,b),K.visible=!1,v.add(K);z.material.depthWrite=!1,I=K=>{let q=K.ligado!==!1&&K.leds?.[y]||[],tt=q.join();if(tt===$)return!1;$=tt;let[gt,it,It]=x.t==="rgb"?q:(()=>{let Et=new ke(cu[+String(x.c??Vt.led.cs[0])]?.[1]||"#ff3020"),Gt=(q[0]||0)/255;return[Et.r,Et.g,Et.b].map(ue=>Math.sqrt(ue)*255*Gt)})(),wt=Math.max(gt||0,it||0,It||0)/255;if(U.visible=z.visible=wt>.01,wt>.01){let Et=new ke().setRGB((gt||0)/255/wt,(it||0)/255/wt,(It||0)/255/wt,Fn);U.material.color.copy(Et).lerp(new ke("#ffffff"),.35),z.material.color.copy(Et),U.material.opacity=.5+.5*wt,z.material.opacity=.1+.3*wt}return!0}}else if(x.t==="lcd"){let b=document.createElement("canvas");b.width=512,b.height=128;let U=b.getContext("2d"),z=new Ui(b),K=new Jn({map:z}),q=new Se(new Xn(8,1.95),K);z.colorSpace=Fn,z.anisotropy=4,q.rotation.x=-Math.PI/2,q.position.set(0,1.09,0),v.add(q),I=tt=>{let gt=tt.ligado!==!1&&tt.lcd,it=JSON.stringify(gt||0);if(it===$)return!1;$=it,U.fillStyle=gt?.on?"#2447e6":"#141d4a",U.fillRect(0,0,512,128),U.fillStyle=gt?.on?"#eaf0ff":"#2b3a86",U.font="600 46px ui-monospace, monospace",U.textBaseline="middle";for(let It=0;It<2;It++)for(let wt=0;wt<16;wt++){U.globalAlpha=.1,U.fillRect(10+wt*31,8+It*58,27,52),U.globalAlpha=1;let Et=gt?.l?.[It]?.[wt];Et&&U.fillText(Et,10+wt*31,36+It*58)}return z.needsUpdate=!0,!0}}else if(ka(x.t)){let b=x.t==="mega"?50.8:34.3,U=(it,It)=>[p(it-b)+.12,.24,-p(It-26.7)],z=(it,It)=>{let wt=new Se(new Kt(.3,.12,.2),new Jn({color:It}));return wt.position.set(...it),v.add(wt),wt},K=z(U(27.8,42.9),"#ffb020"),q=z(U(59.5,37.8),"#4dff8a"),tt=z(U(27.8,38.9),"#ffb020"),gt=z(U(27.8,35.1),"#ffb020");I=it=>{let It=[!!it.led,it.ligado!==!1,!!it.tx].join();return It===$?!1:($=It,K.visible=!!it.led,q.visible=it.ligado!==!1,tt.visible=gt.visible=!!it.tx,!0)}}return{g:v,pinta:I}}let nn=(()=>{let x=new r;return x.cil(.285,1.86,"preto",[0,0,0],"y",12),x.junta()[0]})();function pe(x,y,v=new Set,w=[],I=!0){let $=new Map,b=(z,K)=>{for(let{g:q,m:tt}of z){let gt=(q.index?q.toNonIndexed():q.clone()).applyMatrix4(K);$.has(tt)?$.get(tt).push(gt):$.set(tt,[gt])}},U=du(x);if(x.forEach((z,K)=>{let q=U.get(K);v.has(K)||b(j(z.t,z.c,q&&Vt[z.t].dedo),pt(z,q))}),I&&b(We(x,y),new Fe().makeScale(_n,_n,_n)),y!=="ard")for(let z of w)b([nn],Tt(z));return[...$].map(([z,K])=>{let q=su(K);return K.forEach(tt=>tt.dispose()),{g:q,m:z}})}let xe={g:su([new Kt(2.5,.1,.46).translate(0,.05,0),new Kt(1,.22,.2).translate(0,-.1,0)]),m:t.pneu},H=(()=>{let x=new Kt(2.5,.32,.5),y=x.attributes.position;for(let v=0;v<y.count;v++)y.getY(v)>0&&y.setZ(v,y.getZ(v)/2);return x.translate(0,.24,0),x.computeVertexNormals(),{g:x,m:t.pneu}})();function P(x,y){let v=Oa(x,y,3),w=v.length,I=[[],[]],$=new Q,b=new Q,U=new Q,z=new Fe().makeScale(_n,_n,_n),K=(q,tt,gt,it)=>{U.set(tt[0]-q[0],tt[1]-q[1],0).normalize(),b.set(U.y,-U.x,0),$.crossVectors(b,U),it.push(new Fe().makeBasis($,b,U).setPosition(gt[0],gt[1]+.5,x.z).premultiply(z))};for(let q=0;q<w;q++){let tt=v[q],gt=v[(q+1)%w];K(tt,gt,[(tt[0]+gt[0])/2,(tt[1]+gt[1])/2],I[0]),q%3===0&&K(v[(q+w-1)%w],gt,tt,I[1])}return I}function xt(x,y=0){if(x.tira)return P(x,y);let v=Oa(x,y),w=v.length,I=[[],[]],$=new Q,b=new Q,U=new Q;for(let z=0;z<w;z++){let K=v[z],q=v[(z+1)%w];U.set(q[0]-K[0],q[1]-K[1],0).normalize(),b.set(U.y,-U.x,0),$.crossVectors(b,U);let tt=new Fe().makeBasis($,b,U).setPosition(K[0],K[1]+.5,x.z).premultiply(new Fe().makeScale(_n,_n,_n));I[0].push(tt),x.sb||I[1].push(tt.clone().multiply(new Fe().makeTranslation(0,.7,.85)))}return I}let Ot=x=>x?.tira?[xe,H]:["elo","borr"].map((y,v)=>{let w=V.get(y)?.[0];return w&&{g:w.g,m:t[v?"vermelho":"preto"]}}),Tt=x=>new Fe().makeRotationFromEuler(new Mi(x.d>3?Math.PI/2:0,0,x.d<2?Math.PI/2:0)).setPosition(x.p[0],x.p[1]+.5,x.p[2]).premultiply(new Fe().makeScale(_n,_n,_n));return{elos:xt,peloElo:Ot,modelo:j,matriz:pt,robo:pe,cabos:We,painel:$t,cordas:Le,Corda:Ut,plugG:zt,plugM:Bt,portaDe:Zt,pinoDe:ye,saida:te,ocup:de,V3:Lt,pino:nn,matrizPino:Tt,mat:t,U:_n,tem:dt,carrega:At,PlaneGeometry:Xn,BufferGeometry:wn}}var Ef="#ff5b14",es=1.09,tM=.12,Wa="#0b0c0e",Cf=(n,t)=>{let e=1,i=0;for(;n>0;)e/=t,i+=e*(n%t),n=Math.floor(n/t);return i};function _w({tileArt:n,tileOf:t,inRoom:e,roomDoors:i,roomIn:s,roomCorners:r,front:o,Relevo:a,riscos:c,alto:l,fila:u,PIVO:h,redutores:f}){let d=new tu({antialias:!1,alpha:!0,powerPreference:"high-performance"});d.shadowMap.enabled=!0,d.shadowMap.type=xr,d.shadowMap.autoUpdate=!1,d.toneMapping=Oi,d.outputColorSpace=hr;let m=d.domElement;m.className="palco3d";let M=!1;m.addEventListener("webglcontextlost",S=>{S.preventDefault(),M=!0}),m.addEventListener("webglcontextrestored",()=>{M=!1,vn()});let g=new Vs;g.environment=new mo(d).fromScene(new iu,.04).texture,g.environmentIntensity=.16;let p=(S,k=.6,F=0,X={})=>new ti({color:S,roughness:k,metalness:F,...X}),A={lado:p("#d9dcdd",.7),perna:p("#8d959c",.35,.6),borda:p("#c9ced2",.5),caixa:p("#b0713a",.85),fita:p("#d3a36b",.5),lomba:p("#f7f7f5",.4),base:p("#20252a",.5),ponto:p("#ffb020",.3),casa:p("#e6ecf2",1,0,{transparent:!0,opacity:.036,depthWrite:!1}),casa2:new Jn({color:"#aeb8c2",transparent:!0,opacity:.13,depthWrite:!1}),parede:p("#e9ebec",.55),piso:p("#e4e6e7",.6),prata:p("#b9c0c6",.3,.7),preto:p("#111418",.5),verm:p("#c91f2c",.5),verde:p("#0f9b4b",.5),viva:p("#eef1f4",.24,.7,{envMapIntensity:4,emissive:"#aeb7bf",emissiveIntensity:.42}),morta:p("#0d0f11",.35,0,{envMapIntensity:2}),pneu:p("#15181b",.5),borr:p("#24292e",.85),corpo:p(Ef,.34),branco:p("#eceeef",.35),metal:p("#aeb6bd",.25,.9,{envMapIntensity:3}),led:p("#fff",.5,0,{emissive:"#ffffff",emissiveIntensity:1.6}),visor:p("#0b1a22",.2,0,{emissive:"#7fd8ff",emissiveIntensity:.25}),sel:p(Ef,.5,0,{emissive:Ef,emissiveIntensity:1.1}),aviso:p("#ffb84d",.5,0,{emissive:"#ffb84d",emissiveIntensity:.8}),erro:p("#ffb020",.5,0,{emissive:"#ffb020",emissiveIntensity:.9}),pass:p("#d9541e",.5),arco:p("#5b646d",.4,.5),risco:p("#14181d",.5),rastro:new Jn({color:"#ff8a50",transparent:!0,opacity:.75,depthWrite:!1})},B=new Map,C=(S,k)=>{let F=B.get(S);return F||B.set(S,F=k()),F},D=(S,k,F,X=.05,Y=3)=>C(["rb",S,k,F,X,Y].map(mt=>+mt.toFixed?.(3)||mt).join(),()=>new Ls(S,k,F,Y,X)),T=(S,k,F,X=24)=>C(["c",S,k,F,X].join(),()=>new mi(S,k,F,X)),_=(S,k=28)=>C(["s",S,k].join(),()=>new $n(S,k,Math.round(k*.7))),R=(S,k)=>C(["p",S.toFixed(3),k.toFixed(3)].join(),()=>new Xn(S,k)),V=(S,k,F,X=[0,0,0],Y=[0,0,0],mt=!0)=>{let ut=new Se(k,F);return ut.position.set(...X),ut.rotation.set(...Y),ut.castShadow=mt,ut.receiveShadow=!0,S.add(ut),ut},L=(()=>{let S=document.createElement("canvas");S.width=S.height=512;let k=S.getContext("2d"),F=k.createRadialGradient(256,256,0,256,256,256);F.addColorStop(0,"#34373a"),F.addColorStop(.45,"#1f2224"),F.addColorStop(1,"#0d0e10"),k.fillStyle=F,k.fillRect(0,0,512,512);let X=new Ui(S);X.colorSpace=Fn;let Y=new Se(new Xn(1,1),new ti({map:X,roughness:.7}));return Y.rotation.x=-Math.PI/2,Y.position.y=-.02,Y.receiveShadow=!0,g.add(Y),Y})(),Z=(S,k)=>{let F=new ao(S,k);return F.castShadow=!0,F.shadow.mapSize.set(2048,2048),F.shadow.bias=-4e-4,F.shadow.normalBias=.012,F.shadow.camera.near=1,F.shadow.camera.far=160,g.add(F,F.target),F},et=Z("#fff4e6",3),J=Z("#eef2f6",1.3),ht=new ua("#eef2f6","#30353a",.92),W=new ao("#e4edf7",.55);g.add(ht,W,W.target);let nt=new Q(-.8,1,.1).normalize(),ot=new Q(1,.5,-1).normalize(),Mt=new Xn(2.78,2.78).rotateX(-Math.PI/2),dt=new Ye,At=new Ye,Nt=new Ye,ft=new Ye;ft.visible=!1,g.add(dt,At,Nt,ft);let E=null,G=null,j={},pt={},Ct=14,Lt=new Q,Wt="",we=new Map,te=(S,k,F=0)=>{let X=S.custom?.[k.t],Y=k.t+(F?"c":"")+k.r+(k.m?"m":"")+(X?JSON.stringify(X.lin||X.pts)+JSON.stringify([X.gaps,X.marks]):""),mt=we.get(Y);if(mt)return mt;let ut=512,st=document.createElement("canvas");st.width=st.height=ut;let at=st.getContext("2d");at.scale(ut/300,ut/300),at.fillStyle="#f1f2f0",at.fillRect(0,0,300,300),at.translate(150,150),at.rotate(k.r*Math.PI/2),k.m&&at.scale(-1,1),at.translate(-150,-150);let Dt=t(S,k.t);if(Dt&&n(at,Dt),mt=new Ui(st),mt.colorSpace=Fn,mt.anisotropy=8,F&&(mt.offset.x=F,mt.repeat.x=1-2*F),we.size>160){let Rt=we.keys().next().value;we.get(Rt).dispose(),we.delete(Rt)}return we.set(Y,mt),mt},Zt=new Map,ye=S=>{let k=Zt.get(S);return k||Zt.set(S,k=new ti({map:S,roughness:.42})),k},Pt={lad:(S,k)=>es*(k.i+(1.5-S)/3)/k.n,rampa:S=>.45*(1-Math.abs(S)/1.5)},Ht=(S,k)=>C("topo"+S+(k?k.i+"/"+k.n:""),()=>{let F=S==="lad"?1:2,X=new Xn(2.9,2.9,1,F).rotateX(-Math.PI/2),Y=X.attributes.position;for(let mt=0;mt<Y.count;mt++)Y.setY(mt,Pt[S](Y.getZ(mt),k)+.2035);return X.computeVertexNormals(),X}),Ut=(S,k)=>C("corpo"+S+(k?k.i+"/"+k.n:""),()=>{let F=mt=>Pt[S](mt,k),Y=new Mn;return Y.moveTo(-1.4825,0),Y.lineTo(1.4825,0),Y.lineTo(1.4825,F(-1.4825)+.2),S==="rampa"&&Y.lineTo(0,F(0)+.2),Y.lineTo(-1.4825,F(1.4825)+.2),Y.closePath(),new qi(Y,{depth:2.965,bevelEnabled:!1}).translate(0,0,-1.4825).rotateY(Math.PI/2)}),zt=new Map,Bt=S=>S.traverse(k=>{if(!k.isMesh)return;k.castShadow=!1;let F=zt.get(k.material);if(!F){if(F=k.material.clone(),F.transparent=!0,F.opacity=.2,F.depthWrite=!1,zt.size>90){let[X,Y]=zt.entries().next().value;Y.dispose(),zt.delete(X)}zt.set(k.material,F)}k.material=F}),ae=(S,k,F,X,Y,mt=0,ut=null)=>{let st=new Ye,at=new Ye,Dt={...F,r:0},Rt=F.e!=="lad"?null:ut?u(k,...ut.split(",").slice(0,2).map(Number),F):{i:0,n:1},qt=Rt?l(F):F.r,Ft=(F.r-qt+4)%4;if(st.position.set(X,mt*es,Y),at.rotation.y=-qt*Math.PI/2,st.add(at),S.add(st),mt)for(let Jt of[-1,1])for(let me of[-1,1])V(st,T(.075,.075,es+.1,14),A.perna,[Jt*1.36,-(es-.1)/2+.05,me*1.36]);if(Pt[F.e])V(at,Ut(F.e,Rt),A.lado),V(at,Ht(F.e,Rt),ye(te(k,Rt?{...F,r:Ft}:Dt)),[0,0,0],[0,0,0],!1);else if(F.e==="gang"){V(at,D(2.965,.06,2.965,.02,2),A.lado,[0,mt?.1:.03,0]);let Jt=h/100,me=new Ye;me.position.y=.2+Jt-.05,at.add(me);for(let Ae of[-1,1])V(at,D(.1,Jt+.16,.5,.03,2),A.arco,[Ae*1.41,.06+(Jt+.16)/2,0]),V(at,T(.1,.1,.16,24),A.metal,[Ae*1.43,.2+Jt-.05,0],[0,0,Math.PI/2]);V(me,T(.05,.05,2.8,16),A.metal,[0,-.02,0],[0,0,Math.PI/2]),V(me,D(2.66,.09,3,.025,2),A.lado),V(me,R(2.6,2.95),ye(te(k,Dt,.0667)),[0,.0475,0],[-Math.PI/2,0,0],!1),ut&&(j[ut]=me),me.rotation.x=ut&&G?.gang[ut]?G.gang[ut].a:.21}else{let Jt=mt?tM:.2;V(st,D(2.965,Jt,2.965),A.lado,[0,.2-Jt/2,0]),V(st,R(2.9,2.9),ye(te(k,F)),[0,.2025,0],[-Math.PI/2,0,0],!1)}F.e==="obst"&&(V(at,D(.85,1.05,.78),A.caixa,[0,.67,0]),V(at,C("fita",()=>new Kt(.18,1.055,.786)),A.fita,[0,.67,0]));let fe=f(k,F);if(fe.length){let Jt=c(k,F),me=F.e==="lad"||F.e==="rampa"?Ae=>Pt[F.e](Ae,Rt):null;fe.forEach(([Ae,se,Ne,Ie,Ke],ln)=>{let jn=new Ye,qn=F.m?-1:1,hn=qn*(Ae-150)/100,Wn=se/100-1.5;for(let sr=0;sr<Ft;sr++)[hn,Wn]=[-Wn,hn];jn.rotation.order="XYZ",me&&(jn.rotation.x=Math.atan((me(Wn+.01)-me(Wn-.01))/-.02));let yi=new Ye;yi.rotation.y=-(qn*Ne+Ft*90)*Math.PI/180,jn.add(yi),jn.position.set(hn,(me?me(Wn):F.e==="gang"?.06:0)+.2+(Ke-13)/100,Wn),at.add(jn);let fi=Math.max(.05,Ie/100-.26);V(yi,C("red"+fi.toFixed(2),()=>new Ko(.13,fi,8,24)),A.lomba,[0,0,0],[0,0,Math.PI/2]);for(let[sr,Po,ja]of Jt)if(sr===ln){let Qa=(ja-Po)/100;V(yi,C("risco"+Qa.toFixed(2),()=>new mi(.1315,.1315,Qa,24)),A.risco,[qn*(Po+ja)/200,0,0],[0,0,Math.PI/2],!1)}})}if(F.e==="pass"){for(let Jt of[-1,1])V(at,D(.16,2.3,.3,.04,2),A.pass,[Jt*1.36,1.3,0]);V(at,D(2.9,.18,.3,.04,2),A.pass,[0,2.45,0])}if(F.c){let Jt=F.e==="lad"||F.e==="rampa"?at:st,me=Jt===at?Pt[F.e](-1.08,Rt):F.e==="gang"?-.12:0;V(Jt,T(.26,.3,.1,32),A.base,[-1.08,.26+me,-1.08]),V(Jt,_(.2),A.ponto,[-1.08,.4+me,-1.08])}return st};function ee(S,k){let F=k.room,X=F.x*3,Y=F.y*3,mt=F.w*3,ut=F.h*3,st=1,at=i(k),Dt=s(k);V(S,D(mt,.2,ut),A.piso,[X+mt/2,.1,Y+ut/2]);for(let[Ft,fe]of[[0,F.w],[1,F.h],[2,F.w],[3,F.h]])for(let Jt=0;Jt<fe;Jt++){let me=Ft===1?F.x+F.w-1:Ft===3?F.x:F.x+Jt,Ae=Ft===2?F.y+F.h-1:Ft===0?F.y:F.y+Jt,se=Ft%2===0,Ne=se?me*3+1.5:Ft===1?X+mt-.06:X+.06,Ie=se?Ft===2?Y+ut-.06:Y+.06:Ae*3+1.5;at.findIndex(ln=>ln.x===me&&ln.y===Ae&&ln.s===Ft)<0?V(S,se?D(3,st,.12,.03,2):D(.12,st,3,.03,2),A.parede,[Ne,st/2+.15,Ie]):V(S,se?C("sh",()=>new Kt(2.6,.012,.26)):C("sv",()=>new Kt(.26,.012,2.6)),Dt&&Dt.x===me&&Dt.y===Ae&&Dt.s===Ft?A.prata:A.preto,[Ne+(se?0:Ft===1?-.12:.12),.207,Ie+(se?Ft===2?-.12:.12:0)],[0,0,0],!1)}let Rt=r(k),qt=([,,Ft],fe)=>{let Jt=Ft===1||Ft===2,me=Ft>=2,Ae=C("tri"+Jt+me,()=>{let Ie=new Mn,Ke=Jt?-1:1,ln=me?1:-1;return Ie.moveTo(0,0),Ie.lineTo(Ke*3,0),Ie.lineTo(0,ln*3),Ie.closePath(),new qi(Ie,{depth:.015,bevelEnabled:!1})}),se=Jt?X+mt-.12:X+.12,Ne=me?Y+ut-.12:Y+.12;if(F.n===2){let Ie=Jt?-1:1,Ke=me?-1:1;V(S,D(3.94,.6,.12,.02,2),fe,[se+Ie*1.34,.5,Ne+Ke*1.34],[0,Jt===me?Math.PI/4:-Math.PI/4,0]),V(S,D(2.8,.6,.05,.01,2),fe,[se+Ie*1.4,.5,Ne+Ke*.025]),V(S,D(.05,.6,2.8,.01,2),fe,[se+Ie*.025,.5,Ne+Ke*1.4]);return}V(S,Ae,fe,[se,.2,Ne],[-Math.PI/2,0,0],!1),V(S,D(4.2,.05,.06,.015,2),fe,[se+(Jt?-1.5:1.5),.225,Ne+(me?-1.5:1.5)],[0,Jt===me?Math.PI/4:-Math.PI/4,0])};qt(Rt.green,A.verde),qt(Rt.red,A.verm)}let le=[[.5,.36,1],[.36,.6,1],[.66,.62,0]],de=[];function Le(S,k,F={}){E=S;let X=F.nivel?1:0,Y=JSON.stringify([S.cells,S.room,S.cols,S.rows,S.custom,k?.ok,F.casas?X:-1,!!F.vidro]);if(Y===Wt)return;Wt=Y,dt.clear(),de=[],j={},pt={},G=new a(S,k);for(let[st,at]of Object.entries(S.cells)){let[Dt,Rt,qt=0]=st.split(",").map(Number);if(e(S,Dt,Rt))continue;let Ft=ae(dt,S,at,Dt*3+1.5,Rt*3+1.5,qt,st);qt&&(F.vidro?Bt(Ft):pt[st]={g:Ft,x:Dt*3+1.5,y:Rt*3+1.5})}if(S.room){ee(dt,S);let st=S.room;for(let[at,Dt,Rt]of le)de.push(V(dt,_(.22,36),Rt?A.viva:A.morta,[(st.x+at*st.w)*3,.42,(st.y+Dt*st.h)*3]))}if(F.casas){let st=[];for(let at=0;at<S.cols;at++)for(let Dt=0;Dt<S.rows;Dt++){let Rt=S.cells[at+","+Dt];!e(S,at,Dt)&&(X?!S.cells[at+","+Dt+",1"]&&Rt?.e!=="lad":!Rt)&&st.push([at,Dt])}if(st.length){let at=new Hs(Mt,X?A.casa2:A.casa,st.length),Dt=new Fe;st.forEach(([Rt,qt],Ft)=>at.setMatrixAt(Ft,Dt.makeTranslation(Rt*3+1.5,X?es+.15:.012,qt*3+1.5))),dt.add(at)}}let mt=S.cols*3,ut=S.rows*3;Lt.set(mt/2,0,ut/2),Ct=Math.hypot(mt,ut)/2+1.5,L.scale.set(Ct*8,Ct*8,1),L.position.set(mt/2,-.02,ut/2);for(let st of[et,J]){let at=st.shadow.camera;at.left=at.bottom=-Ct,at.right=at.top=Ct,at.updateProjectionMatrix()}F.casas&&re(),vn()}let rt=(S,k,F)=>{let X=Math.floor(S/300),Y=Math.floor(k/300);return G?.s[X+","+Y+(F?",1":"")]||(F?null:void 0)},We=(S,k,F=0)=>{let X=rt(S,k,F);return X?G.base(X,S,k)/100:F?es:0};function Ge(S){At.clear();for(let{x:k,y:F,z:X=0,w:Y=1,h:mt=1,m:ut="sel"}of S){let st=new Ye,at=E?.cells[k+","+F+(X?",1":"")],Dt=Y*3,Rt=mt*3,qt=at?.e==="lad",Ft=qt&&u(E,k,F,at);if(st.position.set(k*3+Dt/2,(qt?(Ft.i+.5)/Ft.n:X)*es+.13,F*3+Rt/2),qt){let fe=Math.atan(es/3/Ft.n),Jt=Ft.a;st.rotation.set(Jt===0?fe:Jt===2?-fe:0,0,Jt===1?fe:Jt===3?-fe:0)}if(ut==="aviso")V(st,C("anel",()=>new Is(1.08,.045,10,56)),A.aviso,[0,.12,0],[Math.PI/2,0,0],!1);else for(let[fe,Jt,me,Ae]of[[0,-Rt/2,Dt+.12,.1],[0,Rt/2,Dt+.12,.1],[-Dt/2,0,.1,Rt+.12],[Dt/2,0,.1,Rt+.12]])V(st,D(me,.26,Ae,.03,2),A[ut],[fe,0,Jt],[0,0,0],!1);At.add(st)}vn()}let ge=new Ye;ge.visible=!1,Nt.add(ge);let $t="",nn=null,pe=[],xe=null,H=[],P=[],xt=[],Ot=null,Tt=()=>xe||=Q0(),x=(S,k)=>Tt().carrega(S,k),y=()=>{ge.traverse(S=>{S.userData.g&&S.geometry.dispose(),S.isInstancedMesh&&S.dispose()}),ge.clear(),H=[],pe=[],P=[],xt=[],Ot=null};function v(S,k,F,X){let Y=Tt(),mt=S.children[0];for(let ut of X){let st=new Ye;st.matrixAutoUpdate=!1,st.matrix.copy(Y.matriz(ut));for(let{g:at,m:Dt}of Y.modelo(ut.t,ut.c))Dt!==Y.mat.furo&&st.add(new Se(at,wo.sel));mt.add(st)}}function w(S,k,F){let X=Tt(),Y=bf(S,k),mt=new Set(Y.giros.flatMap(se=>se.is)),ut=(se,Ne,Ie,Ke)=>{let ln=new Se(se,Ne);return ln.castShadow=ln.receiveShadow=!0,ln.userData.g=Ke,Ie.add(ln),ln},st=new Ye,at=[];F.add(st),st.position.set(-Y.X/100,-Y.chao/100,-Y.Z/100);let Dt=new Set((Y.bot.bracos||[]).flatMap(se=>se.is)),Rt=[],qt=Y.bot.bracos||[],Ft=(se,Ne,Ie)=>{let Ke=new Ye,ln=new Set(se),jn=new Ye;Ke.position.set(...Ne),jn.position.set(...Ne.map(qn=>-qn)),Ke.add(jn),Ie.add(Ke);for(let{g:qn,m:hn}of X.robo(S,k,new Set([...S.keys()].filter(Wn=>!ln.has(Wn))),Y.pinos.filter(Wn=>ln.has(Wn.i)&&ln.has(Wn.de)),!1))ut(qn,hn,jn,1);return{e:Ke,d:jn}},fe=new Map,Jt=(se,Ne)=>{let Ie=se*100+Ne;if(fe.has(Ie))return fe.get(Ie);let Ke=qt[se].cp[Ne],ln=Ft(Ke.is,[Ke.o[0]+Y.X,Ke.o[1]+Y.chao,Ke.o[2]+Y.Z].map(jn=>jn/100),Ke.pai?Jt(...Ke.pai).d:st);return fe.set(Ie,ln),Rt.push({e:ln.e,u:new Q(...Ke.u),s:Ke.lin?Ke.k/100:Ke.k*Math.PI/180,i:se,...Ke.lin?{p:ln.e.position.clone()}:{}}),ln};qt.forEach((se,Ne)=>se.cp.forEach((Ie,Ke)=>Jt(Ne,Ke)));for(let{g:se,m:Ne}of X.robo(S,k,new Set([...mt,...Dt]),Y.pinos.filter(Ie=>!Dt.has(Ie.i)&&!Dt.has(Ie.de)&&!mt.has(Ie.i)&&!mt.has(Ie.de))))ut(se,Ne,st,1);for(let se of Y.giros)at.push({e:Ft(se.is,se.o.map(Ne=>Ne/100),st).e,u:new Q(...se.u),f:se.f,lado:se.lado,dois:se.dois});let me=Y.est.filter(se=>se.ok).map(se=>({...I(se,st),lado:se.z>0?1:0,dois:Y.giros.some(Ne=>Ne.dois&&Ne.is.some(Ie=>se.is.includes(Ie))),f:Y.giros.find(Ne=>Ne.is.some(Ie=>se.is.includes(Ie)))?.f||1})),Ae=$(X,S);return Ae&&(st.add(...Ae.gs),Ae.pinta({})),{rodas:at,a:Y,pa:Ae,bracos:Rt,esteira:me}}function I(S,k){let F=Tt(),X=F.elos(S,0),Y=F.peloElo(S).map((ut,st)=>{if(!ut||st&&S.sb)return null;let at=new Hs(ut.g,ut.m,X[st].length);return at.castShadow=at.receiveShadow=!0,at.frustumCulled=!1,k.add(at),at}),mt=ut=>{let st=F.elos(S,ut);Y.forEach((at,Dt)=>{at&&(st[Dt].forEach((Rt,qt)=>at.setMatrixAt(qt,Rt)),at.instanceMatrix.needsUpdate=!0)})};return mt(0),{ms:Y,anda:mt,e:S}}function $(S,k){let F=k.filter(Y=>Vt[Y.t].cerebro).sort((Y,mt)=>(Y.b||0)-(mt.b||0)).map(Y=>S.painel(Y)),X=k.flatMap((Y,mt)=>Vt[Y.t].sai&&Y.t!=="bz"||Y.t==="lcd"?[S.painel(Y,mt)]:[]);return F.length||X.length?{gs:[...F,...X].map(Y=>Y.g),pinta(Y){let mt=!1;for(let ut of X)mt=ut.pinta(Y)||mt;return F.forEach((ut,st)=>{mt=ut.pinta(st?{ligado:Y.ligado,botao:Y.botao,...Y.dois}:Y)||mt}),mt}}:null}function b(S){let k=JSON.stringify(S);if(k===$t)return;if($t=k,y(),S.pecas&&!Tt().tem(S.kit,S.pecas)){nn=new Se(new $n(.01),A.viva),nn.visible=!1,ge.add(nn),x(S.kit,S.pecas).then(()=>{$t===k&&($t="",b(S),z&&vn())});return}if(S.pecas){let{rodas:Rt,a:qt,pa:Ft,bracos:fe,esteira:Jt}=w(S.pecas,S.kit,ge);H=Jt,P=Rt,xt=fe,Ot=Ft,nn=V(ge,_(.24,28),A.viva,[qt.bot.fr/100+.3,.5,0]),nn.visible=!1,vn();return}let F=o(S)/100,X=S.corpo/100,Y=S.base/100,mt=S.roda/200,ut=F-X/2,st=Math.max(.5,Y-.34),at=Math.max(.3,mt+.06),Dt=(Rt,qt,Ft,fe,Jt,me=.05,Ae)=>V(ge,D(Rt,qt,Ft,me,4),fe,Jt,Ae);for(let Rt of[-1,1]){let qt=Rt*Y/2;V(ge,T(mt,mt,.2,40),A.borr,[0,mt,qt],[Math.PI/2,0,0]),V(ge,T(mt*.62,mt*.62,.215,36),A.branco,[0,mt,qt],[Math.PI/2,0,0]),V(ge,T(mt*.2,mt*.2,.235,20),A.corpo,[0,mt,qt],[Math.PI/2,0,0]),Dt(.42,.2,.2,A.branco,[0,mt+.02,Rt*(Y/2-.22)])}Dt(X,.07,st+.06,A.pneu,[ut,at+.1,0],.03),Dt(X*.86,.34,st,A.corpo,[ut-X*.05,at+.3,0],.13),Dt(X*.46,.03,st*.6,A.pneu,[ut-X*.12,at+.485,0],.012),V(ge,R(X*.37,st*.43),A.visor,[ut-X*.12,at+.502,0],[-Math.PI/2,0,0],!1);for(let Rt of[-1,1])Dt(.05,.11,.11,A.branco,[ut+X*.22,at+.5,Rt*st*.3],.02);for(let Rt of S.dist){let qt=new Ye;qt.position.set(Rt.a?0:F,0,Rt.a?Math.sign(Rt.a)*(Y/2-.1):0),qt.rotation.y=-Rt.a*Math.PI/180,ge.add(qt),V(qt,D(.1,.24,.58,.03,3),A.pneu,[.01,at+.32,0]);for(let Ft of[-1,1])V(qt,T(.11,.11,.12,28),A.metal,[.09,at+.33,Ft*.15],[0,0,Math.PI/2]),V(qt,T(.08,.08,.125,28),A.pneu,[.095,at+.33,Ft*.15],[0,0,Math.PI/2])}for(let Rt of S.cor){let qt=Rt.x/100,Ft=Rt.y/100,fe=Math.min(F-.08,qt),Jt=qt-fe,me=Math.max(-st/2+.05,Math.min(st/2-.05,Ft)),Ae=Math.hypot(Jt,Ft-me);if(Ae>.02){let Ne=V(ge,D(Math.round(Ae*20)/20+.06,.05,.07,.015,2),A.metal,[fe+Jt/2,at+.04,(me+Ft)/2]);Ne.rotation.y=-Math.atan2(Ft-me,Jt)}Dt(.07,Math.max(.06,at-.1),.07,A.pneu,[qt,at/2+.06,Ft],.015),Dt(.2,.09,.19,A.pneu,[qt,.14,Ft],.03);let se=V(ge,_(.04,14),A.led,[qt,.085,Ft],[0,0,0],!1);pe.push(se)}V(ge,_(.1,20),A.metal,[F-X+.12,.1,0]),Dt(.12,at-.06,.1,A.pneu,[F-X+.12,at/2+.1,0],.03),nn=V(ge,_(.24,28),A.viva,[F+.3,.5,0]),nn.visible=!1,vn()}let U={base:130,roda:56,corpo:130,cor:[-25,0,25].map((S,k)=>({id:"c"+k,x:70,y:S})),dist:[{id:"d1",a:0}]},z=null,K=S=>S?S.pecas?{pecas:S.pecas,kit:S.kit}:{base:S.base,roda:S.roda,corpo:S.corpo,cor:S.cor.map(k=>({x:k.x,y:k.y})),dist:S.dist.map(k=>({a:k.a}))}:U;function q(S,k){if(!S){ge.visible=!1,z=null,G?.volta(),it(),tt(null),vn();return}if(b(K(k)),P.length&&S.oe!=null)for(let X of P)X.e.quaternion.setFromAxisAngle(X.u,-(X.dois?X.lado?S.odi2||0:S.oe2||0:X.lado?S.odi:S.oe)/((X.dois?k.par2.roda:k.roda)/2)*X.f);if(S.oe!=null)for(let X of H)X.anda(-(X.dois?X.lado?S.odi2||0:S.oe2||0:X.lado?S.odi:S.oe)/8);for(let X of xt){let Y=(S.gs?.[X.i]||0)*X.s;X.p?X.e.position.copy(X.p).addScaledVector(X.u,Y):X.e.quaternion.setFromAxisAngle(X.u,Y)}let F=S.pose||{h:We(S.x,S.y,S.sf?.z)*100,nariz:0,lado:0};ge.visible=!0,ge.position.set(S.x/100,F.h/100+.2,S.y/100),ge.rotation.order="YZX",ge.rotation.set(-Math.atan(F.lado),-S.th,Math.atan(F.nariz)),z={x:S.x/100,y:F.h/100,z:S.y/100,th:S.th},nn.visible=!!S.carry,S.carry&&(nn.material=S.carry.live?A.viva:A.morta),it(S.rel),tt(S.sf&&!S.sf.z&&S.sf.tipo!=="lad"?z:null),vn()}function tt(S){for(let k in pt){let F=pt[k],X=!!S&&Math.max(Math.abs(F.x-S.x),Math.abs(F.y-S.z))<2.7;X!==!!F.on&&(F.on=X,X?(F.m=[],F.g.traverse(Y=>{Y.isMesh&&F.m.push([Y,Y.material,Y.castShadow])}),Bt(F.g)):F.m.forEach(([Y,mt,ut])=>{Y.material=mt,Y.castShadow=ut}))}}let gt="";function it(S){let k=S||G,F="";for(let X in j){let Y=k?.gang[X]?.a??0;j[X].rotation.x=Y,G?.gang[X]&&(G.gang[X].a=Y),F+=Y.toFixed(3)}F!==gt&&(gt=F,O=ct=0)}function It(S){(S?.length?S:E?.room?le.map(([F,X,Y])=>({x:(E.room.x+F*E.room.w)*300,y:(E.room.y+X*E.room.h)*300,live:Y,st:"chao"})):[]).forEach((F,X)=>{let Y=de[X];Y&&(Y.visible=F.st!=="garra",Y.position.set(F.x/100,F.area?1.37:(F.h??22)/100+.2,F.y/100))}),vn()}let wt=6e3,Et=new wn,Gt=new Float32Array(wt*12),ue=new Uint32Array(wt*6);for(let S=0;S<wt;S++)ue.set([0,2,1,1,2,3].map(k=>k+S*4),S*6);Et.setAttribute("position",new Pn(Gt,3).setUsage(Gh)),Et.setIndex(new Pn(ue,1));let Xe=new Se(Et,A.rastro);Xe.frustumCulled=!1,Nt.add(Xe);let O=0,ct=0;function bt(S){if(!S){O=ct=0,Et.setDrawRange(0,0);return}S.length<O&&(O=ct=0);for(let k=Math.max(1,O);k<S.length&&ct<wt;k++){let F=S[k-1],X=S[k];if(!F||!X)continue;let Y=X[0]-F[0],mt=X[1]-F[1],ut=Math.hypot(Y,mt);if(ut<1||ut>120)continue;let st=-mt/ut*4,at=Y/ut*4,Dt=X[2]?.endsWith?.(",1")?1:0,Rt=F[2]?.endsWith?.(",1")?1:0,qt=We(F[0],F[1],Rt)+.215,Ft=We(X[0],X[1],Dt)+.215;Math.abs(qt-Ft)>.22||(Gt.set([(F[0]+st)/100,qt,(F[1]+at)/100,(F[0]-st)/100,qt,(F[1]-at)/100,(X[0]+st)/100,Ft,(X[1]+at)/100,(X[0]-st)/100,Ft,(X[1]-at)/100],ct*12),ct++)}O=S.length,Et.setDrawRange(0,ct*6),Et.attributes.position.needsUpdate=!0}let vt=new oi(24,1,.5,700),Xt=new Q,ve=new Q,Pe="livre",Me=-20,jt=44,sn=1,Oe=new Q,an=60,Ee={t:0,r:0,b:0,l:0},Ln=null,ce=1,pn=1,ni=1,Gi=[[-6,0,-6],[6,8,6]],ns=()=>{let S=[];if(kn==="oficina"){for(let ut of[0,1])for(let st of[0,1])for(let at of[0,1])S.push(new Q(Gi[ut][0]*.08,Gi[st][1]*.08,Gi[at][2]*.08));return S}if(!E)return S;let k=Object.keys(E.cells).map(ut=>ut.split(",").map(Number));if(kn==="pista"&&(k.length||E.room)){let ut=E.room,st=k.map(([at,Dt,Rt])=>[at,Dt,at+1,Dt+1,Rt]);ut&&st.push([ut.x,ut.y,ut.x+ut.w,ut.y+ut.h]);for(let[at,Dt,Rt,qt,Ft]of st)for(let fe of[at,Rt])for(let Jt of[Dt,qt])S.push(new Q(fe*3,Ft?es+.3:.3,Jt*3));return S}let[F,X,Y,mt]=[0,0,E.cols,E.rows];kn!=="grade"&&(k.length||E.room)&&(E.room&&k.push([E.room.x,E.room.y],[E.room.x+E.room.w-1,E.room.y+E.room.h-1]),F=Math.min(...k.map(ut=>ut[0])),X=Math.min(...k.map(ut=>ut[1])),Y=Math.max(...k.map(ut=>ut[0]))+1,mt=Math.max(...k.map(ut=>ut[1]))+1,kn==="folga"&&(F=Math.max(0,F-1),X=Math.max(0,X-1),Y=Math.min(E.cols,Math.max(Y+1,F+5)),mt=Math.min(E.rows,Math.max(mt+1,X+4))));for(let ut of[F,Y])for(let st of[X,mt])for(let at of[0,k.some(Dt=>Dt[2])?1.6:.9])S.push(new Q(ut*3,at,st*3));return S},kn="grade",N=()=>!!Nn?.porBaixo&&!un,lt=S=>new Q(Math.cos(S),0,-Math.sin(S)),St=(S,k)=>new Q(-Math.sin(S)*Math.sin(k),Math.cos(k),-Math.cos(S)*Math.sin(k)),_t=()=>an*sn*2*Math.tan(12*Math.PI/180)/pn;function yt(){let S=ns();if(!S.length)return;let k=Me*Math.PI/180,F=jt*Math.PI/180,X=Math.max(80,ce-Ee.l-Ee.r),Y=Math.max(80,pn-Ee.t-Ee.b),mt=Ee.l+X/2,ut=Ee.t+Y/2;vt.fov=24,vt.clearViewOffset(),vt.aspect=ce/pn,vt.updateProjectionMatrix();let st=ve.copy(Lt),at=Ct*4,Dt=N(),Rt=St(k,F),qt=new Q(-Math.sin(k),0,-Math.cos(k)),Ft=new Q(Math.cos(k),0,-Math.sin(k));for(let fe=0;fe<40;fe++){vt.position.set(st.x+Math.sin(k)*Math.cos(F)*at,Math.sin(F)*at+(Dt?st.y:0),st.z+Math.cos(k)*Math.cos(F)*at),vt.lookAt(st),vt.updateMatrixWorld();let Jt=1e9,me=-1e9,Ae=1e9,se=-1e9;for(let Ie of S){Xt.copy(Ie).project(vt);let Ke=(Xt.x+1)/2*ce,ln=(1-Xt.y)/2*pn;Jt=Math.min(Jt,Ke),me=Math.max(me,Ke),Ae=Math.min(Ae,ln),se=Math.max(se,ln)}at*=1+(Math.max((me-Jt)/X,(se-Ae)/Y)-1)*.7;let Ne=at*2*Math.tan(12*Math.PI/180)/pn;st.addScaledVector(Ft,((Jt+me)/2-mt)*Ne*.7),Dt?st.addScaledVector(Rt,-((Ae+se)/2-ut)*Ne*.7):st.addScaledVector(qt,-((Ae+se)/2-ut)*Ne*.7/Math.max(.45,Math.sin(F)))}Oe.copy(st),an=at}let kt=null,he="",Qt=matchMedia("(prefers-reduced-motion: reduce)");function re(){if(kn!=="folga"||Pe!=="livre")return;let S=ns(),k=S.length?[S[0].x,S[0].z,S.at(-1).x,S.at(-1).z].join():"";if(k===he)return;let F=!he||!ce;if(he=k,F)return;let X=Oe.clone(),Y=an;yt(),!Qt.matches&&(kt={a:X,d:Y,b:Oe.clone(),e:an,t:performance.now()},Oe.copy(X),an=Y)}function Ce(){if(!kt)return;let S=Math.min(1,(performance.now()-kt.t)/420),k=1-(1-S)**3;Oe.lerpVectors(kt.a,kt.b,k),an=kt.d+(kt.e-kt.d)*k,kt.g&&(Me=kt.g[0]+(kt.g[1]-kt.g[0])*k,jt=kt.g[2]+(kt.g[3]-kt.g[2])*k),Rn=0,ys=performance.now(),S===1&&(kt=null)}let Re=!1;function qe(){if(Pe==="segue"&&z){let S=Ln??={th:z.th,p:new Q(z.x,z.y,z.z)},k=pn>ce*1.15,F=Math.cos(S.th),X=Math.sin(S.th),Y=1;vt.fov=k?34:28;let mt=k?7:7.4,ut=(k?4.4:6)*Y;vt.position.set(S.p.x-F*mt-X*ut,S.p.y+(k?5.8:4.6),S.p.z-X*mt+F*ut),Xt.set(S.p.x+F*1.1,S.p.y+.35,S.p.z+X*1.1),vt.lookAt(Xt),g.fog=new fr(Wa,17,52)}else{let S=Me*Math.PI/180,k=jt*Math.PI/180,F=an*sn;vt.fov=24,vt.position.set(Oe.x+Math.sin(S)*Math.cos(k)*F,Math.sin(k)*F+(N()?Oe.y:0),Oe.z+Math.cos(S)*Math.cos(k)*F),vt.lookAt(Oe),g.fog=un?new fr(Wa,F*.92,F*1.75):new fr(Wa,F+Ct*.6,F+Ct*6)}if(Nn?.porBaixo&&(Re=!un&&vt.position.y<nr.position.y,nr.visible=L.visible=!Re,Za.visible=Re),vt.aspect=ce/pn,Pe==="segue"){let S=(Ee.l-Ee.r)/2,k=(Ee.t-Ee.b)/2;vt.setViewOffset(ce,pn,-S,-k,ce,pn)}else vt.clearViewOffset();vt.updateProjectionMatrix(),vt.updateMatrixWorld()}let _e=new gr(-1,1,1,-1,0,1),Je=new Se(new Xn(2,2)),En=new Vs;En.add(Je),Je.frustumCulled=!1;let xn="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fn=new Ti({uniforms:{a:{value:null},b:{value:null},k:{value:1}},vertexShader:xn,fragmentShader:"varying vec2 u;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,u),min(texture2D(b,u),vec4(6.)),k);}",depthTest:!1,depthWrite:!1}),Dn=new Ti({uniforms:{a:{value:null},vg:{value:.55},e:{value:.72}},vertexShader:xn,fragmentShader:"varying vec2 u;uniform sampler2D a;uniform float vg,e;float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec4 t=texture2D(a,u);float al=max(t.a,1e-4);vec2 d=u-.5;vec3 c=t.rgb/al*e*(1.-vg*min(1.,dot(d,d)*1.6));c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c+(r(u*937.)-.5)/255.,1.)*t.a;}",depthTest:!1,depthWrite:!1,transparent:!1}),ne=null,Cn=null,Qe=null,Vn=null,Rn=0,ys=0,zn=0,Nn=null,Ve=0,Un=[],_i=16,dn=!0,Bn=!1,ii=[],Qs=0,Rf=0,tm=[1.5,1.2,1,.75],If=[4,4,2,0],em=[16,12,8,5],Au=[2048,2048,1024,1024],tr=(S,k,F=0)=>new ai(S,k,{type:Ci,samples:F,minFilter:yn,magFilter:yn});function Pf(S,k,F){ce=S,pn=k,ni=F,d.setPixelRatio(1);let X=Math.max(2,Math.round(S*F)),Y=Math.max(2,Math.round(k*F));if(!(ne&&ne.width===X&&ne.height===Y&&m.width===X&&m.height===Y)){d.setSize(X,Y,!1);for(let mt of[ne,Cn,Qe,Vn])mt?.dispose();ne=tr(X,Y),Cn=tr(X,Y),Qe=tr(X,Y),Vn=null}}function nm(){let S=Math.min(1,tm[Ve]/Math.min(ni||1,2)),k=Math.max(2,Math.round(ne.width*S)),F=Math.max(2,Math.round(ne.height*S));Vn&&Vn.width===k&&Vn.height===F&&Vn.samples===If[Ve]||(Vn?.dispose(),Vn=tr(k,F,If[Ve]),Vn.texture.minFilter=Vn.texture.magFilter=Qn)}function Tu(S){if(S=Math.max(0,Math.min(3,S)),S!==Ve){Ve=S,_i=em[S];for(let k of[et,J])k.shadow.mapSize.x!==Au[S]&&(k.shadow.mapSize.set(Au[S],Au[S]),k.shadow.map?.dispose(),k.shadow.map=null);dn=!0,ii=[]}}let Eu=(S,k)=>{Je.material=S,d.setRenderTarget(k),d.render(En,_e)},Df=new ke("#eef2f6"),Lf=new ke("#30353a"),Nf=0,Uf=(S,k)=>{let F=N()?Math.max(0,Math.min(1,-jt/14)):0,X=1-2*F;F!==Nf&&(Nf=F,dn=!0,ht.color.copy(Df).lerp(Lf,F),ht.groundColor.copy(Lf).lerp(Df,F),nt.set(-.8,X,.1).normalize());let Y=Pe==="segue"&&z?ve.set(z.x,0,z.z):Lt,mt=.5,ut=.5,st=.5;if(k&&(mt=Cf(S+1,2),ut=Cf(S+1,3),st=Cf(S+1,5)),et.target.position.copy(Lt),et.position.copy(Lt).addScaledVector(nt,Ct*2+30),k&&et.position.add(Xt.set((mt-.5)*16,(st-.5)*8,(ut-.5)*16)),W.target.position.copy(Y),W.position.copy(Y).addScaledVector(ot,60),J.visible=k,ht.visible=!k,k){let at=2*Math.PI*ut,Dt=Math.sqrt(1-mt*.92),Rt=Math.sqrt(1-Dt*Dt),qt=Ct*2+30;J.target.position.copy(Lt),J.position.copy(Lt).add(Xt.set(Rt*Math.cos(at)*qt,Dt*qt*X,Rt*Math.sin(at)*qt))}for(let at of[et,J,W])at.updateMatrixWorld(),at.target.updateMatrixWorld();return d.shadowMap.needsUpdate=k||Bn||dn,k||(dn=!1),Bn=k,[mt,ut,st]};function im(S=null){g.background=Rr?null:new ke(Re?"#2b3036":Wa),nm(),Uf(0,!1),d.setRenderTarget(Vn),d.setClearColor(0,Rr?0:1),d.clear(),d.render(g,vt),Dn.uniforms.a.value=Vn.texture,Eu(Dn,S)}function Ff(S,k=null){g.background=Rr?null:new ke(Re?"#2b3036":Wa);let[F,X]=Uf(S,!0),Y=vt.view?.enabled?{...vt.view}:null,mt=ne.width,ut=ne.height,st=ce/mt;vt.setViewOffset(ce,pn,(Y?.offsetX||0)+(F-.5)*st,(Y?.offsetY||0)+(X-.5)*st,ce,pn),d.setRenderTarget(Qe),d.setClearColor(0,Rr?0:1),d.clear(),d.render(g,vt),Y?vt.setViewOffset(Y.fullWidth,Y.fullHeight,Y.offsetX,Y.offsetY,Y.width,Y.height):vt.clearViewOffset(),fn.uniforms.a.value=ne.texture,fn.uniforms.b.value=Qe.texture,fn.uniforms.k.value=1/(S+1),Eu(fn,Cn),[ne,Cn]=[Cn,ne],Dn.uniforms.a.value=ne.texture,Eu(Dn,k)}let Rr=!1,Xa=0,Ir=!1;function vn(S=0){S!=="camera"&&(dn=!0),Rn=0,ys=performance.now(),zn===-1&&(clearTimeout(Xa),zn=0),Nn&&!zn&&(zn=requestAnimationFrame($a))}function $a(S){if(zn=0,!Nn||M||!m.isConnected)return;let k=m.clientWidth,F=m.clientHeight;if(!k||!F)return;let X=Math.min(2,devicePixelRatio||1)*[1,1,.8,.6][Ve];k===ce&&F===pn&&X!==ni&&(Pf(k,F,X),Rn=0),(k!==ce||F!==pn)&&(Pf(k,F,X),Rn=0,Ir?Ir=!1:(kt=null,yt()),Nn.mexe?.()),Ce(),wm();let Y=performance.now(),mt=Y-ys<[160,220,400,500][Ve];qe(),mt?im():Ff(Rn++),Nn.quadro?.();let ut=d.getContext();if(Un.length<14&&(ut.readPixels(0,0,1,1,ut.RGBA,ut.UNSIGNED_BYTE,new Uint8Array(4)),Un.push(performance.now()-Y),Un.length===14)){let st=[...Un].sort((at,Dt)=>at-Dt)[7];st>260&&Nn.fraco?.(st),Tu(st>90?3:st>38?2:st>17?1:0)}if(mt&&Qs&&S-Qs<400&&(ii.push(S-Qs),ii.length>=24)){let st=ii.sort((at,Dt)=>at-Dt)[14];st>23&&Ve<3?Tu(Ve+1):st<12&&Ve&&Rf<1&&(Rf++,Tu(Ve-1)),ii=[]}Qs=mt?S:0,mt?zn=requestAnimationFrame($a):Rn<_i&&(Ve||!Rn?(zn=-1,clearTimeout(Xa),Xa=setTimeout(()=>{zn=requestAnimationFrame($a)},[40,60,90,120][Ve])):zn=requestAnimationFrame($a))}let er=new pa,Ya=new Yt,Of=new wi(new Q(0,1,0),0),Cu=new Q,sm=(S,k)=>{let F=m.getBoundingClientRect();qe(),Ya.set((S-F.left)/F.width*2-1,1-(k-F.top)/F.height*2),er.setFromCamera(Ya,vt);let X=er.ray.origin,Y=er.ray.direction;return{o:[X.x/.08,X.y/.08-.5,X.z/.08],d:[Y.x,Y.y,Y.z]}};function rm(S,k,{nivel:F=0,por:X=!1}={}){let Y=m.getBoundingClientRect();qe(),Ya.set((S-Y.left)/Y.width*2-1,1-(k-Y.top)/Y.height*2),er.setFromCamera(Ya,vt);let mt=er.ray.origin,ut=er.ray.direction,st=(Rt,qt)=>Rt>=0&&qt>=0&&Rt<E.cols&&qt<E.rows;if(G&&ut.y<-.01)for(let Rt=es+.75;Rt>.1;Rt-=.03){let qt=(Rt-mt.y)/ut.y,Ft=mt.x+ut.x*qt,fe=mt.z+ut.z*qt,Jt=Math.floor(Ft/3),me=Math.floor(fe/3);if(st(Jt,me))for(let Ae of[1,0]){let se=G.s[Jt+","+me+(Ae?",1":"")];if(!se||X&&se.tipo!=="lad"&&Ae!==F||!Ae&&e(E,Jt,me))continue;let Ne=G.base(se,Ft*100,fe*100)/100+.2;if(Rt<=Ne&&Rt>Ne-.16)return[Jt,me,X&&F&&se.tipo==="lad"?1:Ae]}}if(Of.constant=-((F?es:0)+.2),!er.ray.intersectPlane(Of,Cu))return null;let at=Math.floor(Cu.x/3),Dt=Math.floor(Cu.z/3);return st(at,Dt)?[at,Dt,F]:null}let Bf=(S,k,F)=>(Xt.set(S,k,F).project(vt),[(Xt.x+1)/2*ce,(1-Xt.y)/2*pn]),Ru=S=>{let k=new Jn({color:S,side:Hn});return k.onBeforeCompile=F=>{F.vertexShader=F.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * .11;")},k},wo={sel:Ru("#ff6a1f"),bate:Ru("#ff2d3f"),solta:Ru("#ffd23f")},zf=new Map,nr=(()=>{let S=new Ye,k=(hn,Wn)=>{let yi=document.createElement("canvas");return yi.width=hn,yi.height=Wn,yi},F=7,X=()=>(F=F*16807%2147483647)/2147483647,Y=k(1024,1024),mt=Y.getContext("2d");for(let hn=0;hn<5;hn++){let Wn=hn*205,yi=44+X()*12;mt.fillStyle=`rgb(${yi*1.5|0},${yi*1.08|0},${yi*.78|0})`,mt.fillRect(0,Wn,1024,205);for(let fi=0;fi<120;fi++){let sr=Wn+X()*203,Po=X()*.16;mt.strokeStyle=X()>.5?`rgba(20,11,6,${Po})`:`rgba(190,140,96,${Po*.5})`,mt.lineWidth=.6+X()*2.2,mt.beginPath(),mt.moveTo(-10,sr);let ja=X()*9,Qa=X()*6;for(let tc=0;tc<=1040;tc+=40)mt.lineTo(tc,sr+Math.sin(tc/170+Qa)*ja*.6);mt.stroke()}mt.fillStyle="rgba(8,5,3,.75)",mt.fillRect(0,Wn,1024,3)}let ut=new Ui(Y);ut.colorSpace=Fn,ut.wrapS=ut.wrapT=qr,ut.repeat.set(2,2),ut.anisotropy=8;let st=new Se(new Xn(17,13),new ti({map:ut,roughness:.55}));st.rotation.x=-Math.PI/2,st.position.y=-.032,st.receiveShadow=!0,S.add(st);let at=49,Dt=41,Rt=28,qt=k(at*Rt,Dt*Rt),Ft=qt.getContext("2d");Ft.fillStyle="#17302f",Ft.fillRect(0,0,qt.width,qt.height);for(let[hn,Wn,yi]of[[1,.1,1],[5,.26,1.8]]){Ft.strokeStyle=`rgba(214,236,226,${Wn})`,Ft.lineWidth=yi;for(let fi=2;fi<=at-2;fi+=hn)Ft.beginPath(),Ft.moveTo(fi*Rt,2*Rt),Ft.lineTo(fi*Rt,(Dt-2)*Rt),Ft.stroke();for(let fi=2;fi<=Dt-2;fi+=hn)Ft.beginPath(),Ft.moveTo(2*Rt,fi*Rt),Ft.lineTo((at-2)*Rt,fi*Rt),Ft.stroke()}Ft.fillStyle="rgba(214,236,226,.55)",Ft.font="600 19px Onest, sans-serif",Ft.textAlign="center";for(let hn=0;hn<=45;hn+=5)Ft.fillText(String(hn*8/10),(2+hn)*Rt,1.45*Rt),Ft.fillText(String(hn*8/10),(2+hn)*Rt,(Dt-.8)*Rt);let fe=at/2*Rt,Jt=Dt/2*Rt;Ft.fillStyle="#ff5b14",Ft.beginPath(),Ft.moveTo(fe+21.4*Rt,Jt),Ft.lineTo(fe+19*Rt,Jt-1.8*Rt),Ft.lineTo(fe+19*Rt,Jt+1.8*Rt),Ft.fill(),Ft.save(),Ft.translate(fe+17.8*Rt,Jt),Ft.rotate(-Math.PI/2),Ft.fillStyle="rgba(255,255,255,.8)",Ft.font="700 44px Onest, sans-serif",Ft.fillText("frente",0,14),Ft.restore();let me=new Ui(qt);me.colorSpace=Fn,me.anisotropy=8;let Ae=new Mn,se=at*.04,Ne=Dt*.04,Ie=.09;Ae.moveTo(-se+Ie,-Ne),Ae.lineTo(se-Ie,-Ne),Ae.absarc(se-Ie,-Ne+Ie,Ie,-Math.PI/2,0),Ae.lineTo(se,Ne-Ie),Ae.absarc(se-Ie,Ne-Ie,Ie,0,Math.PI/2),Ae.lineTo(-se+Ie,Ne),Ae.absarc(-se+Ie,Ne-Ie,Ie,Math.PI/2,Math.PI),Ae.lineTo(-se,-Ne+Ie),Ae.absarc(-se+Ie,-Ne+Ie,Ie,Math.PI,Math.PI*1.5);let Ke=new qi(Ae,{depth:.028,bevelEnabled:!1}),ln=Ke.attributes.uv,jn=Ke.attributes.position;for(let hn=0;hn<ln.count;hn++)ln.setXY(hn,jn.getX(hn)/se/2+.5,jn.getY(hn)/Ne/2+.5);let qn=new Se(Ke,new ti({map:me,roughness:.82}));return qn.rotation.x=-Math.PI/2,qn.position.y=-.0305,qn.receiveShadow=!0,S.add(qn),S})(),Za=(()=>{let X=document.createElement("canvas");X.width=1176,X.height=984;let Y=X.getContext("2d"),mt=49/2*24,ut=41/2*24;for(let[Dt,Rt,qt]of[[1,.07,1],[5,.16,1.4]]){Y.strokeStyle=`rgba(214,236,226,${Rt})`,Y.lineWidth=qt;for(let Ft=2;Ft<=47;Ft+=Dt)Y.beginPath(),Y.moveTo(Ft*24,48),Y.lineTo(Ft*24,936),Y.stroke();for(let Ft=2;Ft<=39;Ft+=Dt)Y.beginPath(),Y.moveTo(48,Ft*24),Y.lineTo(1128,Ft*24),Y.stroke()}Y.strokeStyle="rgba(255,91,20,.75)",Y.lineWidth=2.4,Y.setLineDash([14,10]),Y.beginPath(),Y.moveTo(48,ut),Y.lineTo(mt+18.6*24,ut),Y.stroke(),Y.fillStyle="#ff5b14",Y.beginPath(),Y.moveTo(mt+21.4*24,ut),Y.lineTo(mt+456,ut-1.8*24),Y.lineTo(mt+456,ut+1.8*24),Y.fill(),Y.save(),Y.translate(mt+17.4*24,ut+3.4*24),Y.rotate(Math.PI/2),Y.fillStyle="rgba(255,255,255,.8)",Y.font="700 38px Onest, sans-serif",Y.textAlign="center",Y.fillText("frente",0,14),Y.restore();let st=new Ui(X);st.colorSpace=Fn,st.anisotropy=8;let at=new Se(new Xn(49*.08,41*.08),new Jn({map:st,transparent:!0,depthWrite:!1}));return at.rotation.x=Math.PI/2,at.visible=!1,at})(),is=.08,Fs=[],ss="",rs=null,os=new Map,Hi=[],cn=null,$e=null,Ao=null,qa=0,Ja={},ir=[],kf=0,To=new Ye,Eo=new Ye,om=new Q,Co=new Q,Iu=(S,k)=>{let F=k+S.uuid,X=zf.get(F);return X||(X=S.clone(),X.transparent=!0,X.opacity=k,X.depthWrite=!1,zf.set(F,X)),X},am=new Jn({color:"#ff6a1f",transparent:!0,opacity:.34,depthWrite:!1}),cm=new Jn({color:"#ff6a1f",transparent:!0,opacity:.16,depthWrite:!1,depthTest:!1}),Pr=(S,k,F,X)=>{let Y=Tt(),mt=new Ye;mt.matrixAutoUpdate=!1,mt.matrix.copy(Y.matriz(S,X));for(let{g:ut,m:st}of Y.modelo(S.t,S.c,X&&Vt[S.t].dedo)){let at=new Se(ut,F==="alvo"?am:F?Iu(st,F):st);at.castShadow=at.receiveShadow=!F,mt.add(at),k&&st!==Y.mat.furo&&mt.add(new Se(ut,wo[k]))}return mt};function Vf(S){Ka(null);let k=Tt();rs=S;{let st=[...S.l,...S.mesa||[],...S.alvos||[]];k.tem(S.kit,st)||x(S.kit,st).then(()=>{rs===S&&Vf(S)})}for(let st of Fs)st.o.geometry.dispose();Fs=[],os=new Map,ir=[],ft.clear(),nr.position.y=S.chao/100+.002,Za.position.y=S.chao/100,ft.add(nr,Za,To,Eo),$e&&ft.add($e.g),L.position.set(0,S.chao/100-.06,0),L.scale.set(30,30,1);let F=S.ate==null?S.l:S.l.slice(0,S.ate),X=du(F);F.forEach((st,at)=>{let Dt=Pr(st,S.sel?.has(at)?"sel":S.bate?.has(at)?"bate":S.soltas?.has(at)&&S.l.length>1?"solta":null,S.vidro?.has(st)?.07:0,X.get(at));Dt.userData.m=Dt.matrix.clone(),ft.add(Dt),os.set(st,[Dt])});for(let st of bf(F,S.kit).est)if(st.ok&&k.peloElo(st)[0]){let{ms:at}=I(st,ft);S.vidro&&at.forEach(Dt=>Dt&&(Dt.visible=!1))}if(S.suporte){let{x:st,y:at,z:Dt}=S.suporte,Rt=(at-S.chao)/100,qt=(Ft,fe)=>{let Jt=new Se(Ft,k.mat.escuro);Jt.position.set(...fe),Jt.castShadow=Jt.receiveShadow=!0,ft.add(Jt)};qt(new mi(.05,.05,Rt,20),[st/100,S.chao/100+Rt/2,Dt/100]),qt(new mi(.2,.22,.03,40),[st/100,S.chao/100+.017,Dt/100])}for(let st of S.mesa||[]){let at=Pr(st,S.pegar===st?"sel":null);ft.add(at)}for(let st of S.alvos||[]){let at=Pr(st,null,"alvo");for(let Dt of[...at.children]){let Rt=new Se(Dt.geometry,cm);Rt.renderOrder=5,at.add(Rt)}ft.add(at)}if(S.kit!=="ard")for(let st of S.pinos||[]){if(S.ate!=null&&Math.max(st.i,st.de)>=S.ate)continue;let at=new Se(k.pino.g,k.pino.m);at.matrixAutoUpdate=!1,at.matrix.copy(k.matrizPino(st)),at.userData.m=at.matrix.clone(),at.castShadow=!0,ft.add(at),os.get(F[Math.max(st.i,st.de)])?.push(at)}if(S.ate==null||S.ate>=S.l.length)for(let st of k.cordas(F,S.kit,!0)){let at=new Se(st.fita?st.c.fita():st.c.tubo(st.fio?5:7),k.mat[st.m]),Dt=new Ye;if(at.castShadow=at.receiveShadow=!0,Dt.scale.setScalar(is),Dt.add(at),st.plug){let Rt=new Ye;Rt.matrixAutoUpdate=!1,Rt.matrix.copy(k.plugM(st.plug.p,st.plug.d));for(let{g:qt,m:Ft}of k.plugG){let fe=new Se(qt,Ft);fe.castShadow=!0,Rt.add(fe),!st.pt&&S.brilha&&Rt.add(new Se(qt,wo.sel))}Dt.add(Rt)}Dt.visible=!(S.semCabo!=null&&st.i===S.semCabo&&(!S.semPino||st.p===S.semPino)),ft.add(Dt),Fs.push({o:at,g:Dt,c:st,q:F[st.i]})}Ao=$(k,F),Ao&&(ft.add(...Ao.gs),Ao.pinta(Ja.ligado?Ja:{ligado:!1}));let Y=performance.now();Hi=Hi.filter(st=>st.solta||os.has(st.q));for(let st of S.anima||[])os.has(st.q)&&Hi.push({dur:300,...st,de:st.de&&new Q(...st.de).multiplyScalar(is),fora:new Q(...st.fora).multiplyScalar(is*1.5),t:Y+(st.espera||0)});for(let st of S.sai||[]){let at=Pr(st.q);at.userData.m=at.matrix.clone(),ft.add(at),Hi.push({solta:[at],fora:new Q(...st.fora).multiplyScalar(is*7),t:Y,dur:260})}Qt.matches&&Hi.forEach(st=>{st.t=0}),Yf(Y);let mt=S.cx||[[-7,0,-7],[9,8,7]],ut=mt.flat().map(st=>Math.round(st/3)).join();if(Gi=mt,ut!==ss){let st=!ss||!ce;ss=ut,!st&&S.puxa!==!1&&Pe==="livre"&&Ro(yt)}vn()}let un=null,Pu=S=>S.traverse(k=>{k.userData.g&&k.geometry.dispose(),k.isInstancedMesh&&k.dispose()});function Gf(S){if(S&&Ka(null),!S){un&&(Pu(un.g),ft.remove(un.g),un=null,ss="");return}if(Tt().tem(S.kit,S.l)||x(S.kit,S.l).then(()=>{un&&(un.k="",Gf(un.e))}),!un){un={g:new Ye,via:new Ye,rob:new Ye,k:"",gr:null},un.g.add(un.via,un.rob);for(let X of Fs)X.o.geometry.dispose();Fs=[],os=new Map,rs=null,ft.clear(),ft.add(un.g),L.position.set(0,-.262,0),L.scale.set(30,30,1),Me=14,jt=15}un.e=S;let F=JSON.stringify([S.kit,S.l]);if(F!==un.k&&(Pu(un.rob),un.rob.clear(),un.k=F,Object.assign(un,w(S.l,S.kit,un.rob)),un.rob.traverse(X=>{X.isMesh&&(X.castShadow=!0)})),un.gr!==S.graus){Pu(un.via),un.via.clear(),un.gr=S.graus;let X=3*Math.tan(S.graus*Math.PI/180),Y={custom:{}},mt=ye(te(Y,{t:"reta",r:1,m:0})),ut=(fe,Jt,me,Ae=[0,0,0])=>{let se=new Se(fe,Jt);return se.position.set(...me),se.rotation.set(...Ae),se.castShadow=se.receiveShadow=!0,se.userData.g=1,un.via.add(se),se},st=(fe,Jt)=>{ut(new Kt(2.965,.2,2.965),A.lado,[fe,Jt-.1,0]),ut(new Xn(2.9,2.9),mt,[fe,Jt+.0025,0],[-Math.PI/2,0,0])};st(-1.5,0),st(4.5,X);let at=new Mn;at.moveTo(.018,-.2),at.lineTo(2.982,-.2),at.lineTo(2.982,X),at.lineTo(.018,0),at.closePath(),ut(new qi(at,{depth:2.965,bevelEnabled:!1}).translate(0,0,-1.4825),A.lado,[0,0,0]);let Dt=new Xn(Math.hypot(2.94,X*.98),2.9).rotateX(-Math.PI/2);if(ut(Dt,mt,[1.5,X/2+.004,0],[0,0,Math.atan(X/3)]),X>.25)for(let fe of[3.14,5.86])for(let Jt of[-1.36,1.36])ut(new mi(.075,.075,X,14),A.perna,[fe,X/2-.2,Jt]);let Rt=m.clientHeight>m.clientWidth,qt=[[Rt?-16:-36,-3,-18],[Rt?48:70,Math.max(20,(X+1.4)/.08),18]],Ft=qt.flat().map(fe=>Math.round(fe)).join();Gi=qt,Ft!==ss&&(ss=Ft,ce&&Pe==="livre"&&Ro(yt))}un.rob.position.set(S.x/100,S.h/100+.003,0),un.rob.rotation.z=Math.atan(S.nariz);for(let X of un.rodas)X.e.quaternion.setFromAxisAngle(X.u,-S.roda/S.R*X.f);for(let X of un.esteira)X.anda(-S.roda/8);vn()}let Hf=(S,k,F)=>{let X=new Jn({color:"#ffffff",transparent:!0,opacity:F,depthWrite:!1});return X.onBeforeCompile=Y=>{Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vq = position;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vq;`).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`vec4 diffuseColor = vec4( mix(${S}, ${k}, step(.5, fract((vq.x + vq.y + vq.z) / 4.))), opacity );`)},X},lm=S=>{let k=new Jn({color:S,side:Hn});return k.onBeforeCompile=F=>{F.vertexShader=F.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * .9;")},k},Wf=Hf("vec3(.93,.94,.95)","vec3(.2,.22,.25)",.5),um=Hf("vec3(1.,.72,.5)","vec3(.75,.24,.04)",.8),hm=lm("#ffffff"),fm=new Jn({color:"#ffffff",transparent:!0,opacity:.2,depthWrite:!1,depthTest:!1}),dm=new ti({color:"#dfe7ec",roughness:.2,metalness:.3,transparent:!0,opacity:.45,depthWrite:!1}),Xf=S=>{let k=new wn;return k.setAttribute("position",new Pn(S.pos,3)),k.setAttribute("normal",new Pn(S.nor,3)),k},Ms=null;function Ka(S){if(Ms&&(Ms.traverse(ut=>{ut.userData.g&&ut.geometry.dispose()}),ft.remove(Ms),Ms=null),!S)return;if(rs){for(let ut of Fs)ut.o.geometry.dispose();Fs=[],os=new Map,rs=null}ft.clear(),nr.position.y=.002,ft.add(nr),L.position.set(0,-.06,0),L.scale.set(30,30,1),Ms=new Ye;let k=new Ye;k.scale.setScalar(.01),Ms.add(k),ft.add(Ms);let F=Tt(),X=F.mat["c"+(S.cor??8)],Y=(ut,st,at={})=>{if(!ut)return null;let Dt=new Se(Xf(ut),st);return Dt.userData.g=1,Dt.castShadow=Dt.receiveShadow=!at.vidro,at.ordem&&(Dt.renderOrder=at.ordem),k.add(Dt),Dt};Y(S.peca,X),S.espelho&&Y(S.espelho,Iu(X,.3),{vidro:1});for(let ut of S.furos||[])Y(ut,Wf,{vidro:1,ordem:3});if(S.sel&&(S.selFuro?Y(S.sel,um,{vidro:1,ordem:4}):(Y(S.sel,hm,{vidro:1}),Y(S.sel,fm,{vidro:1,ordem:5}))),S.bola){let ut=new Se(new $n(S.bola.r,40,28),dm);ut.userData.g=1,ut.position.set(...S.bola.x),ut.renderOrder=2,k.add(ut)}if(S.refs?.length){F.tem(S.kit,S.refs)||x(S.kit,S.refs).then(()=>{Ms&&$f===S&&Ka(S)});for(let ut of S.refs)Ms.add(Pr(ut,null,.5))}$f=S;let mt=S.cx.flat().map(ut=>Math.round(ut/3)).join();if(Gi=S.cx,mt!==ss){let ut=!ss||!ce;ss=mt,!ut&&S.puxa!==!1&&Pe==="livre"&&Ro(yt)}vn()}let $f=null,pm=(S,k,F={})=>{let X=new Ye;X.scale.setScalar(.01);for(let{m:st,cor:at,furo:Dt,vidro:Rt}of k){let qt=new Se(Xf(st),Dt?Wf:Rt?Iu(Tt().mat["c"+at],.35):Tt().mat["c"+at]);qt.castShadow=qt.receiveShadow=!Dt,X.add(qt)}let Y=[[1e9,1e9,1e9],[-1e9,-1e9,-1e9]];for(let{m:st}of k)for(let at=0;at<st.pos.length;at++)Y[0][at%3]=Math.min(Y[0][at%3],st.pos[at]),Y[1][at%3]=Math.max(Y[1][at%3],st.pos[at]);let mt=Y[0].map((st,at)=>(st+Y[1][at])/200),ut=Math.hypot(...Y[0].map((st,at)=>Y[1][at]-st))/200;Dr(S,Du(()=>{dt.add(X),L.position.set(0,-.004,0),L.scale.set(18,18,1)},Math.max(.6,ut*1.7),0),{w:224,h:172,am:8,claro:!0,az:32,el:34,olho:{alvo:mt,dist:Math.max(.9,ut*4.3+.3)},...F}),X.traverse(st=>st.geometry?.dispose())},mm=(S,k)=>Bf(S/100,k/100,1);function Ro(S){let k=Oe.clone(),F=an;S(),Qt.matches||(kt={a:k,d:F,b:Oe.clone(),e:an,t:performance.now()},Oe.copy(k),an=F),vn()}function gm(S,k,F=null,X=null){let Y=Me,mt=jt;sn=1,Ro(()=>{F!=null&&(Me=Y+((F-Y)%360+540)%360-180),X!=null&&(jt=X);let ut=k*2*Math.tan(12*Math.PI/180)/pn,st=Me*Math.PI/180,at=Math.max(.45,Math.sin(jt*Math.PI/180));Oe.set(S[0]*is,S[1]*is,S[2]*is).addScaledVector(ve.set(Math.cos(st),0,-Math.sin(st)),-(Ee.l-Ee.r)/2*ut),N()?Oe.addScaledVector(St(st,jt*Math.PI/180),(Ee.t-Ee.b)/2*ut):Oe.addScaledVector(ve.set(-Math.sin(st),0,-Math.cos(st)),(Ee.t-Ee.b)/2*ut/at),an=k}),kt&&(F!=null||X!=null)&&(kt.g=[Y,Me,mt,jt],Me=Y,jt=mt)}let xm=S=>1-(1-S)**3;function Yf(S){let k=!1;for(let F of[...Hi]){let X=F.solta||os.get(F.q),Y=Math.max(0,Math.min(1,(S-F.t)/F.dur)),mt=om;if(!X){Hi.splice(Hi.indexOf(F),1);continue}if(F.solta)mt.copy(F.fora).multiplyScalar(Y*Y);else if(Y<.55){let ut=xm(Y/.55);mt.copy(F.de||Co.copy(F.fora).multiplyScalar(2.6)).lerp(F.fora,ut)}else{let ut=(Y-.55)/.45;mt.copy(F.fora).multiplyScalar(1-ut*ut)}for(let ut of X)ut.matrix.copy(ut.userData.m),ut.matrix.elements[12]+=mt.x,ut.matrix.elements[13]+=mt.y,ut.matrix.elements[14]+=mt.z,ut.matrixWorldNeedsUpdate=!0;for(let ut of Fs)ut.q===F.q&&(ut.g.visible=Y>=1);Y>=1?(Hi.splice(Hi.indexOf(F),1),F.solta?X.forEach(ut=>ft.remove(ut)):(qa=S,F.fim?.())):k=!0}if(qa){let F=(S-qa)/1e3;ft.position.y=F<.22?-.012*Math.exp(-F*18)*Math.cos(F*55):0,F>=.22?qa=0:k=!0}return k}function vm(S){if(!S){cn&&(To.clear(),Eo.clear(),cn=null,vn());return}let k=Tt(),F=S.q.t+"|"+(S.q.c??0);if(!cn||cn.k!==F){To.clear();let Y=new Ye;for(let{g:mt,m:ut}of k.modelo(S.q.t,S.q.c)){let st=new Se(mt,ut);st.castShadow=st.receiveShadow=!0,Y.add(st)}if(!Y.children.length){x(rs?.kit||"spike",[S.q]).then(()=>{cn=null});return}To.add(Y),cn={k:F,g:Y,p:new Q,r:new di,d:new Q,dr:new di,novo:1}}let X=S.alvos?.[0];k.matriz(X||{...S.q,p:S.livre}).decompose(cn.d,cn.dr,Co),X&&cn.d.addScaledVector(Xt.set(...S.fora||[0,1,0]),is*1.5),cn.g.scale.copy(Co),cn.novo&&(k.matriz({...S.q,p:S.livre||X.p}).decompose(cn.p,cn.r,Co),cn.novo=0),Eo.clear();for(let Y of S.alvos||[])Eo.add(Pr(Y,null,.42));Qt.matches&&(cn.p.copy(cn.d),cn.r.copy(cn.dr)),vn()}let _m=()=>cn&&cn.p.toArray().map(S=>S/is);function Zf(S){if(!S){$e&&($e.o.geometry.dispose(),ft.remove($e.g),$e=null,vn());return}let k=Tt(),F=X=>new Q(...X);if(!$e){let X=new k.Corda(F(S.a),F(S.da),F(S.b),S.db?F(S.db):null,{L:S.L,n:S.r<.15?14:20,r:S.r,oc:rs?k.ocup(rs.l):null,chao:rs?rs.chao/8:0}),Y=new Ye,mt=new Se(X.tubo(),k.mat[S.m]);mt.castShadow=!0,Y.scale.setScalar(is),Y.add(mt);let ut=null;if(S.plug){ut=new Ye,ut.matrixAutoUpdate=!1;for(let{g:st,m:at}of k.plugG){let Dt=new Se(st,at);Dt.castShadow=!0,ut.add(Dt,new Se(st,wo.sel))}Y.add(ut)}else ut=new Se(new $n(.17,12,8),wo.sel),Y.add(ut);ft.add(Y),$e={c:X,g:Y,o:mt,p:ut,b:F(S.b),d:F(S.db||[0,-1,0]),plug:S.plug}}$e.alvo=F(S.b),$e.dAlvo=S.db?F(S.db):null,$e.preso=S.preso,$e.c.seg=Math.max(S.L,$e.c.a.distanceTo($e.alvo)*1.08+1)/($e.c.n-1),vn()}function ym(S){if(!$e)return!1;let k=1-Math.exp(-S*($e.preso?30:22));$e.b.lerp($e.alvo,k);let F=$e.dAlvo||Co.copy($e.c.p[$e.c.n-3]).sub($e.b).normalize();$e.d.lerp(F,k).normalize(),$e.c.pontas($e.c.a,$e.c.da,$e.b,$e.plug||$e.dAlvo?$e.d:null);for(let X=0;X<3;X++)$e.c.passo(.022,.84);return $e.o.geometry.dispose(),$e.o.geometry=$e.c.tubo(),$e.plug?($e.p.matrix.copy(Tt().plugM($e.b,$e.d)),$e.p.matrixWorldNeedsUpdate=!0):$e.p.position.copy($e.b),!0}function Mm(S,k){ir=ir.filter(F=>F.q!==S),k&&ir.push({q:S,vel:k,a:0}),vn()}let Wi=null;function bm(S,k,F,X,{X:Y,chao:mt,Z:ut}){let st=[Y,mt,ut],at=new Map,Dt=(Rt,qt)=>{let Ft=Rt*100+qt,fe=at.get(Ft);if(fe)return fe;let Jt=k[Rt].cp[qt],me=new Q(...Jt.o.map((Ae,se)=>(Ae+st[se])/100));return fe=Jt.lin?new Fe().makeTranslation(new Q(...Jt.u).multiplyScalar(Jt.k*(F[Rt]||0)/100)):new Fe().makeTranslation(me).multiply(new Fe().makeRotationAxis(new Q(...Jt.u),Jt.k*(F[Rt]||0)*Math.PI/180)).multiply(new Fe().makeTranslation(me.clone().negate())),Jt.pai&&fe.premultiply(Dt(...Jt.pai)),at.set(Ft,fe),fe};k.forEach((Rt,qt)=>Rt.cp.forEach((Ft,fe)=>{let Jt=Dt(qt,fe);for(let me of Ft.is)for(let Ae of os.get(S[me])||[])Ae.userData.m&&(Ae.matrix.copy(Jt).multiply(Ae.userData.m),Ae.matrixWorldNeedsUpdate=!0)})),X?(Wi||(Wi=new Se(new $n(1,40,28),A.viva),Wi.castShadow=Wi.receiveShadow=!0),Wi.parent!==ft&&ft.add(Wi),Wi.scale.setScalar(X.r/100),Wi.position.set(...X.x.map((Rt,qt)=>(Rt+st[qt])/100))):Wi&&(ft.remove(Wi),Wi=null),vn()}function Sm(S){for(let k of ir){let F=os.get(k.q),X=F?.[0];if(!X)continue;k.a+=k.vel*S;let Y=new Fe().makeRotationZ(k.a);X.matrix.copy(X.userData.m).multiply(Y),X.matrixWorldNeedsUpdate=!0}return ir.length>0}function wm(){let S=performance.now(),k=Math.min(.05,(S-kf)/1e3||.016);if(kf=S,kn!=="oficina")return;let F=Yf(S);if(cn){let X=1-Math.exp(-k*20);cn.p.lerp(cn.d,X),cn.r.slerp(cn.dr,X),cn.g.position.copy(cn.p),cn.g.quaternion.copy(cn.r),(cn.p.distanceTo(cn.d)>.004||Math.abs(cn.r.dot(cn.dr))<.9999)&&(F=!0)}ym(k)&&(F=!0),Sm(k)&&(F=!0),F&&(Rn=0,ys=S,dn=!0)}function Am(S){Ja=S||{},(kn==="oficina"?Ao:Ot)?.pinta(Ja)&&vn()}let Du=(S,k,F)=>()=>{E={cols:1,rows:1,cells:{},room:null},G=null,j={},pt={},S(),Lt.set(0,F,0),Ct=k;for(let X of[et,J]){let Y=X.shadow.camera;Y.left=Y.bottom=-k,Y.right=Y.top=k,Y.updateProjectionMatrix()}},Tm=(S,k,F,X={})=>{let Y=Tt().modelo(k,F);if(!Y.length)return;let mt=[[99,99,99],[-99,-99,-99]];for(let{g:at}of Y)at.computeBoundingBox(),["x","y","z"].forEach((Dt,Rt)=>{mt[0][Rt]=Math.min(mt[0][Rt],at.boundingBox.min[Dt]),mt[1][Rt]=Math.max(mt[1][Rt],at.boundingBox.max[Dt])});let ut=mt[0].map((at,Dt)=>(at+mt[1][Dt])/2*.08),st=Math.hypot(...mt[0].map((at,Dt)=>mt[1][Dt]-at))/2*.08;Dr(S,Du(()=>{let at=new Ye;at.scale.setScalar(.08);for(let{g:Dt,m:Rt}of Y){let qt=new Se(Dt,Rt);qt.castShadow=qt.receiveShadow=!0,at.add(qt)}dt.add(at)},Math.max(.6,st*1.6),0),{w:224,h:172,am:8,claro:!0,az:32,el:30,olho:{alvo:ut,dist:Math.max(.9,st*4.2+.3)},...X})},Em=(S,k,F,X={})=>{let Y=new Ye;Dr(S,Du(()=>{w(k,F,Y),X.novas?.length&&v(Y,k,F,X.novas),dt.add(Y),L.position.set(0,-.004,0),L.scale.set(18,18,1)},2,.3),{w:640,h:440,am:10,az:38,el:27,olho:{alvo:[.12,.42,0],dist:6.1},...X}),Y.traverse(mt=>{mt.userData.g&&mt.geometry.dispose()})},Io=new Map;function Cm(S,k){let F=S+"x"+k,X=Io.get(F);if(!X){if(Io.size>3){let[Y,mt]=Io.entries().next().value;mt.forEach(ut=>ut.dispose()),Io.delete(Y)}X=[tr(S,k),tr(S,k),tr(S,k),new ai(S,k,{type:li,minFilter:yn,magFilter:yn,depthBuffer:!1})],Io.set(F,X)}return X}function Rm(S,k,F,X){let Y=new Uint8Array(F*X*4),mt=new Uint8ClampedArray(F*X*4);d.readRenderTargetPixels(k,0,0,F,X,Y);for(let ut=0;ut<X;ut++)mt.set(Y.subarray((X-1-ut)*F*4,(X-ut)*F*4),ut*F*4);for(let ut=3;ut<mt.length;ut+=4){let st=mt[ut];if(st&&st<255){let at=255/st;mt[ut-3]*=at,mt[ut-2]*=at,mt[ut-1]*=at}}S.width=F,S.height=X,S.getContext("2d").putImageData(new ImageData(mt,F,X),0,0)}function Dr(S,k,{w:F,h:X,am:Y=10,claro:mt=!1,az:ut=-20,el:st=44,vaos:at=14,olho:Dt=null}={}){let Rt={T:E,rel:G,pranchas:j,altos:pt,ultima:Wt,larg:ce,alta:pn,dpr:ni,modo:Pe,az:Me,el:jt,zoom:sn,vao:Ee,enq:kn,alvo:Oe.clone(),dist:an,meio:Lt.clone(),raio:Ct,robo:ge.visible,ativo:Nn,ch:L.scale.x,cp:L.position.clone()},qt=ft.visible,Ft=dt.visible,fe=Nt.visible;ft.visible=!1,dt.visible=Nt.visible=!0;let Jt=[...dt.children],me=At.visible,Ae=Xe.visible,se=de;dt.clear(),At.visible=!1,Xe.visible=!1,ge.visible=!1,Nn=null,Wt="";let Ne=[ne,Cn,Qe];Pe="livre",sn=1,Me=ut,jt=st,Ee={t:at,r:at,b:at,l:at},kn="pista",Rr=mt,L.visible=!mt,k();let Ie=Math.round(F),Ke=Math.round(X),ln=Cm(Ie,Ke);[ne,Cn,Qe]=ln,ce=Ie,pn=Ke,ni=1,Dt?(Oe.set(...Dt.alvo),an=Dt.dist):yt(),qe();let jn=Dn.uniforms.vg.value;mt&&(Dn.uniforms.vg.value=0);for(let qn=0;qn<Y;qn++)Ff(qn,ln[3]);Dn.uniforms.vg.value=jn,Rm(S,ln[3],Ie,Ke),ln[0]=ne,ln[1]=Cn,[ne,Cn,Qe]=Ne,d.setRenderTarget(null),dt.clear(),Jt.length&&dt.add(...Jt),de=se,At.visible=me,ft.visible=qt,dt.visible=Ft,Nt.visible=fe,Xe.visible=Ae,L.visible=!0,Rr=!1,{T:E,rel:G,pranchas:j,altos:pt,ultima:Wt,modo:Pe,az:Me,el:jt,zoom:sn,vao:Ee,enq:kn,dist:an,raio:Ct,ativo:Nn}=Rt,Oe.copy(Rt.alvo),Lt.copy(Rt.meio),ge.visible=Rt.robo,L.scale.set(Rt.ch,Rt.ch,1),L.position.copy(Rt.cp);for(let qn of[et,J]){let hn=qn.shadow.camera;hn.left=hn.bottom=-Ct,hn.right=hn.top=Ct,hn.updateProjectionMatrix()}ce=Rt.larg,pn=Rt.alta,ni=Rt.dpr,Nn&&ce&&qe()}return{tela:m,criar:Ka,fotoMalha:pm,oficina:Vf,ladeira:Gf,naLadeiraEm:mm,segura:vm,naMaoEm:_m,puxaFio:Zf,giraMotor:Mm,poeMec:bm,mostraHub:Am,foca:gm,get K(){return Tt()},raioDe:sm,pegaPecas:x,fotoItem:Tm,fotoRobo:Em,carrega:Le,marcas:Ge,poeRobo:q,vitimas:It,trilha:bt,casaEm:rm,naTela:Bf,sujo:vn,foto:Dr,fotoPista:(S,k,F,X={})=>Dr(S,()=>Le(k,F),X),fotoPeca:(S,k,F,X={})=>Dr(S,()=>{E={cols:1,rows:1,cells:{},room:null},G=null,j={},pt={},ae(dt,k,F,1.5,1.5),Lt.set(1.5,0,1.5),Ct=4;for(let Y of[et,J]){let mt=Y.shadow.camera;mt.left=mt.bottom=-4,mt.right=mt.top=4,mt.updateProjectionMatrix()}},{w:224,h:172,am:8,claro:!0,az:21,el:40,olho:{alvo:F.e==="pass"?[1.5,1.1,1.5]:F.e==="lad"?[1.5,.55,1.5]:[1.5,.25,1.5],dist:F.e==="pass"?13:F.e==="lad"?10.6:9.4},...X}),pisoEm:We,montaRobo:b,mostra(S){m.parentNode!==S.caixa&&S.caixa.prepend(m),Nn=S,Re=Za.visible=!1,nr.visible=L.visible=!0,ce=0,Wt="",he="",Ir=!1,kt=null,Ln=null,bt(null),At.clear(),ge.visible=!1,z=null,kn=S.enq||"pista";{let k=kn==="oficina";if(ft.visible=k,k||(cn=null,To.clear(),Eo.clear(),$e&&Zf(null),Hi=[],ir=[]),dt.visible=At.visible=Nt.visible=!k,k){ss="",Lt.set(0,.2,0),Ct=2.6;for(let F of[et,J]){let X=F.shadow.camera;X.left=X.bottom=-Ct,X.right=X.top=Ct,X.updateProjectionMatrix()}}}Me=S.az??-20,jt=S.el??44,sn=1,Pe="livre",Ee={t:20,r:20,b:20,l:20,...S.vao},vn()},solta(S){(Nn===S||!S)&&(Nn=null,clearTimeout(Xa),zn>0&&cancelAnimationFrame(zn),zn=0)},vaos(S){Ee={...Ee,...S},Ir=!1,ce=0,kt=null,vn()},reenquadra(){Ir=!1,ce=0,vn()},camera(S){Pe=S,Ln=null,vn()},segue(S){if(!z)return;Ln||(Ln={th:z.th,p:new Q(z.x,z.y,z.z)});let k=1-Math.exp(-S*2.2),F=1-Math.exp(-S*7);Ln.th+=Math.atan2(Math.sin(z.th-Ln.th),Math.cos(z.th-Ln.th))*k,Ln.p.lerp(Xt.set(z.x,z.y,z.z),F)},gira(S,k){let F=N(),X=Math.PI/180,Y=_t()*(Ee.l-Ee.r)/2,mt=_t()*(Ee.b-Ee.t)/2;F&&(kt=null,Oe.addScaledVector(lt(Me*X),Y).addScaledVector(St(Me*X,jt*X),mt)),Me-=S*.35,jt=Math.max(F?-89.5:18,Math.min(89.5,jt+k*.3)),F&&Oe.addScaledVector(lt(Me*X),-Y).addScaledVector(St(Me*X,jt*X),-mt),vn("camera")},get el(){return jt},get sob(){return Re},olha(S){let k=jt,F=Me;Ro(()=>{jt=S,sn=1,yt()}),kt&&(kt.g=[F,F,k,S],jt=k)},angulo(S,k){Me=S,jt=k,sn=1,Ir=!1,ce=0,vn()},empurra(S,k){let F=an*sn*2*Math.tan(12*Math.PI/180)/pn,X=Me*Math.PI/180;N()?Oe.addScaledVector(lt(X),-S*F).addScaledVector(St(X,jt*Math.PI/180),k*F):Oe.addScaledVector(ve.set(Math.cos(X),0,-Math.sin(X)),-S*F).addScaledVector(ve.set(-Math.sin(X),0,-Math.cos(X)),k*F/Math.max(.4,Math.sin(jt*Math.PI/180))),vn("camera")},get az(){return Me},aproxima(S){sn=Math.max(.35,Math.min(1.6,sn*S)),vn("camera")},get modo(){return Pe},get lento(){return Ve},get ativo(){return Nn}}}export{_w as criaPalco};
