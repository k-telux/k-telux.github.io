(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},El=0,Xa=1,wl=2;var Ya=1,$0=2,An=3,yn=0,Ut=1,Bt=2,Mn=0,Pi=1,Is=2,qa=3,Za=4,Al=5,li=100,Cl=101,Rl=102,Pl=103,Il=104,Ll=200,Dl=201,Ul=202,Nl=203,b0=204,T0=205,Fl=206,Ol=207,Bl=208,zl=209,kl=210,Vl=211,Hl=212,Wl=213,Gl=214,j0=0,Q0=1,eo=2,Ii=3,to=4,no=5,io=6,so=7,ro=0,Xl=1,Yl=2,Xn=0,ql=1,Zl=2,Jl=3,Kl=4,$l=5,jl=6,Ql=7;var Ja=300,Hi=301,Wi=302,oo=303,ao=304,Lr=306,E0=1e3,ai=1001,w0=1002,Zt=1003,ec=1004;var Dr=1005;var Jt=1006,lo=1007;var Cn=1008;var rn=1009,Ka=1010,$a=1011,Ls=1012,co=1013,Rn=1014,Pn=1015,Ds=1016,ho=1017,uo=1018,Us=1020,ja=35902,Qa=35899,e5=1021,t5=1022,dn=1023,gs=1026,Ns=1027,Ur=1028,fo=1029,n5=1030,po=1031;var mo=1033,Nr=33776,Fr=33777,Or=33778,Br=33779,go=35840,_o=35841,xo=35842,yo=35843,vo=36196,Mo=37492,So=37496,bo=37808,To=37809,Eo=37810,wo=37811,Ao=37812,Co=37813,Ro=37814,Po=37815,Io=37816,Lo=37817,Do=37818,Uo=37819,No=37820,Fo=37821,Oo=36492,Bo=36494,zo=36495,ko=36283,Vo=36284,Ho=36285,Wo=36286;var ir=2300,A0=2301,S0=2302,Da=2400,Ua=2401,Na=2402;var tc=3200,nc=3201;var i5=0,ic=1,Yn="",tn="srgb",Li="srgb-linear",sr="linear",st="srgb";var Ci=7680;var Fa=519,sc=512,rc=513,oc=514,s5=515,ac=516,lc=517,cc=518,hc=519,C0=35044;var r5="300 es",_n=2e3,rr=2001;var wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$5=1234567,Qs=Math.PI/180,_s=180/Math.PI;function En(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function o5(i,e){return(i%e+e)%e}function Oh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bh(i,e,t){return i!==e?(t-i)/(e-i):0}function er(i,e,t){return(1-t)*i+t*e}function zh(i,e,t,n){return er(i,e,1-Math.exp(-t*n))}function kh(i,e=1){return e-Math.abs(o5(i,e*2)-e)}function Vh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gh(i,e){return i+Math.random()*(e-i)}function Xh(i){return i*(.5-Math.random())}function Yh(i){i!==void 0&&($5=i);let e=$5+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qh(i){return i*Qs}function Zh(i){return i*_s}function Jh(i){return(i&i-1)===0&&i!==0}function Kh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jh(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mi={DEG2RAD:Qs,RAD2DEG:_s,generateUUID:En,clamp:Ye,euclideanModulo:o5,mapLinear:Oh,inverseLerp:Bh,lerp:er,damp:zh,pingpong:kh,smoothstep:Vh,smootherstep:Hh,randInt:Wh,randFloat:Gh,randFloatSpread:Xh,seededRandom:Yh,degToRad:qh,radToDeg:Zh,isPowerOfTwo:Jh,ceilPowerOfTwo:Kh,floorPowerOfTwo:$h,setQuaternionFromProperEuler:jh,normalize:it,denormalize:gn},ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,w=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let I=Math.sqrt(T),P=Math.atan2(I,p*w);m=Math.sin(m*P)/I,a=Math.sin(a*P)/I}let M=a*w;if(c=c*m+d*M,l=l*m+f*M,h=h*m+g*M,u=u*m+x*M,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(j5.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(j5.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa=new D,j5=new hn,We=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],w=s[1],T=s[4],M=s[7],I=s[2],P=s[5],E=s[8];return r[0]=o*x+a*w+c*I,r[3]=o*m+a*T+c*P,r[6]=o*p+a*M+c*E,r[1]=l*x+h*w+u*I,r[4]=l*m+h*T+u*P,r[7]=l*p+h*M+u*E,r[2]=d*x+f*w+g*I,r[5]=d*m+f*T+g*P,r[8]=d*p+f*M+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(la.makeScale(e,t)),this}rotate(e){return this.premultiply(la.makeRotation(-e)),this}translate(e,t){return this.premultiply(la.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},la=new We;function a5(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uc(){let i=or("canvas");return i.style.display="block",i}var Q5={};function xs(i){i in Q5||(Q5[i]=!0,console.warn(i))}function dc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var el=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qh(){let i={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===st&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Li]:{primaries:e,whitePoint:n,transfer:sr,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:st,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var Qe=Qh();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qi,R0=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=or("canvas")),Qi.width=e.width,Qi.height=e.height;let s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},e2=0,ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ca(s[o].image)):r.push(ca(s[o]))}else r=ca(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?R0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var t2=0,ha=new D,Wt=class i extends wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=Jt,o=Cn,a=dn,c=rn,l=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=En(),this.name="",this.source=new ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ha).x}get height(){return this.source.getSize(ha).y}get depth(){return this.source.getSize(ha).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ja)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case E0:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case w0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case E0:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case w0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Ja;Wt.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,M=(f+1)/2,I=(p+1)/2,P=(h+d)/4,E=(u+x)/4,R=(g+m)/4;return T>M&&T>I?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=P/n,r=E/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=P/s,r=R/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=E/r,s=R/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},P0=class extends wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Wt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ys(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends P0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var I0=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Qr.subVectors(this.max,Xs),es.subVectors(e.a,Xs),ts.subVectors(e.b,Xs),ns.subVectors(e.c,Xs),ti.subVectors(ts,es),ni.subVectors(ns,ts),Ti.subVectors(es,ns);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-Ti.z,Ti.y,ti.z,0,-ti.x,ni.z,0,-ni.x,Ti.z,0,-Ti.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-Ti.y,Ti.x,0];return!ua(t,es,ts,ns,Qr)||(t=[1,0,0,0,1,0,0,0,1],!ua(t,es,ts,ns,Qr))?!1:(e0.crossVectors(ti,ni),t=[e0.x,e0.y,e0.z],ua(t,es,ts,ns,Qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new D,new D,new D,new D,new D,new D,new D,new D],fn=new D,jr=new ci,es=new D,ts=new D,ns=new D,ti=new D,ni=new D,Ti=new D,Xs=new D,Qr=new D,e0=new D,Ei=new D;function ua(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ei.fromArray(i,r);let a=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),c=e.dot(Ei),l=t.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var n2=new ci,Ys=new D,da=new D,vs=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):n2.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(da)),this.expandByPoint(Ys.copy(e.center).sub(da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},On=new D,fa=new D,t0=new D,ii=new D,pa=new D,n0=new D,ma=new D,Di=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fa.copy(e).add(t).multiplyScalar(.5),t0.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(fa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(t0),a=ii.dot(this.direction),c=-ii.dot(t0),l=ii.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fa).addScaledVector(t0,d),f}intersectSphere(e,t){On.subVectors(e.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,s,r){pa.subVectors(t,e),n0.subVectors(n,e),ma.crossVectors(pa,n0);let o=this.direction.dot(ma),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,e);let c=a*this.direction.dot(n0.crossVectors(ii,n0));if(c<0)return null;let l=a*this.direction.dot(pa.cross(ii));if(l<0||c+l>o)return null;let h=-a*ii.dot(ma);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),o=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i2,e,s2)}lookAt(e,t,n){let s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),si.crossVectors(n,Qt),si.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),si.crossVectors(n,Qt)),si.normalize(),i0.crossVectors(Qt,si),s[0]=si.x,s[4]=i0.x,s[8]=Qt.x,s[1]=si.y,s[5]=i0.y,s[9]=Qt.y,s[2]=si.z,s[6]=i0.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],w=n[3],T=n[7],M=n[11],I=n[15],P=s[0],E=s[4],R=s[8],S=s[12],v=s[1],C=s[5],O=s[9],V=s[13],Y=s[2],X=s[6],z=s[10],j=s[14],k=s[3],re=s[7],me=s[11],ye=s[15];return r[0]=o*P+a*v+c*Y+l*k,r[4]=o*E+a*C+c*X+l*re,r[8]=o*R+a*O+c*z+l*me,r[12]=o*S+a*V+c*j+l*ye,r[1]=h*P+u*v+d*Y+f*k,r[5]=h*E+u*C+d*X+f*re,r[9]=h*R+u*O+d*z+f*me,r[13]=h*S+u*V+d*j+f*ye,r[2]=g*P+x*v+m*Y+p*k,r[6]=g*E+x*C+m*X+p*re,r[10]=g*R+x*O+m*z+p*me,r[14]=g*S+x*V+m*j+p*ye,r[3]=w*P+T*v+M*Y+I*k,r[7]=w*E+T*C+M*X+I*re,r[11]=w*R+T*O+M*z+I*me,r[15]=w*S+T*V+M*j+I*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],w=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,T=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,M=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,I=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,P=t*w+n*T+s*M+r*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/P;return e[0]=w*E,e[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*E,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*E,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*E,e[4]=T*E,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*E,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*E,e[8]=M*E,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*E,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*E,e[12]=I*E,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*E,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,w=c*l,T=c*h,M=c*u,I=n.x,P=n.y,E=n.z;return s[0]=(1-(x+p))*I,s[1]=(f+M)*I,s[2]=(g-T)*I,s[3]=0,s[4]=(f-M)*P,s[5]=(1-(d+p))*P,s[6]=(m+w)*P,s[7]=0,s[8]=(g+T)*E,s[9]=(m-w)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),a=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);let l=1/r,h=1/o,u=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,t.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=_n,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===_n)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===rr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=_n,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===_n)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===rr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new D,pn=new ht,i2=new D(0,0,0),s2=new D(1,1,1),si=new D,i0=new D,Qt=new D,nl=new ht,il=new hn,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return il.setFromEuler(this),this.setFromQuaternion(il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},r2=0,sl=new D,ss=new hn,Bn=new ht,s0=new D,qs=new D,o2=new D,a2=new hn,rl=new D(1,0,0),ol=new D(0,1,0),al=new D(0,0,1),ll={type:"added"},l2={type:"removed"},rs={type:"childadded",child:null},ga={type:"childremoved",child:null},Lt=class i extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new vn,n=new hn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new We}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(ol,e)}rotateZ(e){return this.rotateOnAxis(al,e)}translateOnAxis(e,t){return sl.copy(e).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(ol,e)}translateZ(e){return this.translateOnAxis(al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?s0.copy(e):s0.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(qs,s0,this.up):Bn.lookAt(s0,qs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Bn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ll),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l2),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ll),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,o2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,a2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new D(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new D,zn=new D,_a=new D,kn=new D,os=new D,as=new D,cl=new D,xa=new D,ya=new D,va=new D,Ma=new ut,Sa=new ut,ba=new ut,Vn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),zn.subVectors(n,t),_a.subVectors(e,t);let o=mn.dot(mn),a=mn.dot(zn),c=mn.dot(_a),l=zn.dot(zn),h=zn.dot(_a),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(o,kn.y),c.addScaledVector(a,kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ma.setScalar(0),Sa.setScalar(0),ba.setScalar(0),Ma.fromBufferAttribute(e,t),Sa.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ma,r.x),o.addScaledVector(Sa,r.y),o.addScaledVector(ba,r.z),o}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),zn.subVectors(e,t),mn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),mn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;os.subVectors(s,n),as.subVectors(r,n),xa.subVectors(e,n);let c=os.dot(xa),l=as.dot(xa);if(c<=0&&l<=0)return t.copy(n);ya.subVectors(e,s);let h=os.dot(ya),u=as.dot(ya);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(os,o);va.subVectors(e,r);let f=os.dot(va),g=as.dot(va);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(as,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return cl.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(cl,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},r0={h:0,s:0,l:0};function Ta(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=o5(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ta(o,r,e+1/3),this.g=Ta(o,r,e),this.b=Ta(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=fc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return Qe.workingToColorSpace(Ft.copy(this),e),Math.round(Ye(Ft.r*255,0,255))*65536+Math.round(Ye(Ft.g*255,0,255))*256+Math.round(Ye(Ft.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Ft.copy(this),t);let n=Ft.r,s=Ft.g,r=Ft.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=tn){Qe.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,s=Ft.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(r0);let n=er(ri.h,r0.h,t),s=er(ri.s,r0.s,t),r=er(ri.l,r0.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Xe;Xe.NAMES=fc;var c2=0,Wn=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Pi,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=b0,this.blendDst=T0,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==b0&&(n.blendSrc=this.blendSrc),this.blendDst!==T0&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lr=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new D,o0=new ie,h2=0,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=C0,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)o0.fromBufferAttribute(this,t),o0.applyMatrix3(e),this.setXY(t,o0.x,o0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==C0&&(e.usage=this.usage),e}},cr=class extends bt{constructor(e,t,n){super(new Int8Array(e),t,n)}};var hr=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ur=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},u2=0,ln=new ht,Ea=new Lt,ls=new D,en=new ci,Zs=new ci,Pt=new D,Ot=class i extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a5(e)?ur:hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Ea.lookAt(e),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(en.min,Zs.min),en.expandByPoint(Pt),Pt.addVectors(en.max,Zs.max),en.expandByPoint(Pt)):(en.expandByPoint(Zs.min),en.expandByPoint(Zs.max))}en.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pt.fromBufferAttribute(a,l),c&&(ls.fromBufferAttribute(e,l),Pt.add(ls)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new D,c[R]=new D;let l=new D,h=new D,u=new D,d=new ie,f=new ie,g=new ie,x=new D,m=new D;function p(R,S,v){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(x),a[S].add(x),a[v].add(x),c[R].add(m),c[S].add(m),c[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,S=w.length;R<S;++R){let v=w[R],C=v.start,O=v.count;for(let V=C,Y=C+O;V<Y;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let T=new D,M=new D,I=new D,P=new D;function E(R){I.fromBufferAttribute(s,R),P.copy(I);let S=a[R];T.copy(S),T.sub(I.multiplyScalar(I.dot(S))).normalize(),M.crossVectors(P,S);let C=M.dot(c[R])<0?-1:1;o.setXYZW(R,T.x,T.y,T.z,C)}for(let R=0,S=w.length;R<S;++R){let v=w[R],C=v.start,O=v.count;for(let V=C,Y=C+O;V<Y;V+=3)E(e.getX(V+0)),E(e.getX(V+1)),E(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hl=new ht,wi=new Di,a0=new vs,ul=new D,l0=new D,c0=new D,h0=new D,wa=new D,u0=new D,dl=new D,d0=new D,Mt=class extends Lt{constructor(e=new Ot,t=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){u0.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(wa.fromBufferAttribute(u,e),o?u0.addScaledVector(wa,h):u0.addScaledVector(wa.sub(t),h))}t.add(u0)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),a0.copy(n.boundingSphere),a0.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(a0.containsPoint(wi.origin)===!1&&(wi.intersectSphere(a0,ul)===null||wi.origin.distanceToSquared(ul)>(e.far-e.near)**2))&&(hl.copy(r).invert(),wi.copy(e.ray).applyMatrix4(hl),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=w,I=T;M<I;M+=3){let P=a.getX(M),E=a.getX(M+1),R=a.getX(M+2);s=f0(this,p,e,n,l,h,u,P,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=f0(this,o,e,n,l,h,u,w,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=w,I=T;M<I;M+=3){let P=M,E=M+1,R=M+2;s=f0(this,p,e,n,l,h,u,P,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=m,T=m+1,M=m+2;s=f0(this,o,e,n,l,h,u,w,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function d2(i,e,t,n,s,r,o,a){let c;if(e.side===Ut?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===yn,a),c===null)return null;d0.copy(a),d0.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(d0);return l<t.near||l>t.far?null:{distance:l,point:d0.clone(),object:i}}function f0(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,l0),i.getVertexPosition(c,c0),i.getVertexPosition(l,h0);let h=d2(i,e,t,n,l0,c0,h0,dl);if(h){let u=new D;Vn.getBarycoord(dl,l0,c0,h0,u),s&&(h.uv=Vn.getInterpolatedAttribute(s,a,c,l,u,new ie)),r&&(h.uv1=Vn.getInterpolatedAttribute(r,a,c,l,u,new ie)),o&&(h.normal=Vn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};Vn.getNormal(l0,c0,h0,d.normal),h.face=d,h.barycoord=u}return h}var Ss=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function g(x,m,p,w,T,M,I,P,E,R,S){let v=M/E,C=I/R,O=M/2,V=I/2,Y=P/2,X=E+1,z=R+1,j=0,k=0,re=new D;for(let me=0;me<z;me++){let ye=me*C-V;for(let Fe=0;Fe<X;Fe++){let Ze=Fe*v-O;re[x]=Ze*w,re[m]=ye*T,re[p]=Y,l.push(re.x,re.y,re.z),re[x]=0,re[m]=0,re[p]=P>0?1:-1,h.push(re.x,re.y,re.z),u.push(Fe/E),u.push(1-me/R),j+=1}}for(let me=0;me<R;me++)for(let ye=0;ye<E;ye++){let Fe=d+ye+X*me,Ze=d+ye+X*(me+1),$e=d+(ye+1)+X*(me+1),je=d+(ye+1)+X*me;c.push(Fe,Ze,je),c.push(Ze,$e,je),k+=6}a.addGroup(f,k,S),f+=k,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=Gi(i[t]);for(let s in n)e[s]=n[s]}return e}function f2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function l5(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var pc={clone:Gi,merge:zt},p2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p2,this.fragmentShader=m2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=f2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dr=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new D,fl=new ie,pl=new ie,qt=class extends dr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,fl,pl),t.subVectors(pl,fl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cs=-90,hs=1,bs=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(cs,hs,e,t);s.layers=this.layers,this.add(s);let r=new qt(cs,hs,e,t);r.layers=this.layers,this.add(r);let o=new qt(cs,hs,e,t);o.layers=this.layers,this.add(o);let a=new qt(cs,hs,e,t);a.layers=this.layers,this.add(a);let c=new qt(cs,hs,e,t);c.layers=this.layers,this.add(c);let l=new qt(cs,hs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fr=class extends Wt{constructor(e=[],t=Hi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ts=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Mn});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===Cn&&(t.minFilter=Jt),new bs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},xn=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},g2={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ui=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},L0=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=C0,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ht=new D,pr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ws=class extends Wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,Js=new D,ds=new D,fs=new D,ps=new ie,Ks=new ie,mc=new ht,p0=new D,$s=new D,m0=new D,ml=new ie,Aa=new ie,gl=new ie,mr=class extends Lt{constructor(e=new ws){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new L0(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new pr(n,3,0,!1)),us.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=us,this.material=e,this.center=new ie(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),mc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;g0(p0.set(-.5,-.5,0),fs,o,ds,s,r),g0($s.set(.5,-.5,0),fs,o,ds,s,r),g0(m0.set(.5,.5,0),fs,o,ds,s,r),ml.set(0,0),Aa.set(1,0),gl.set(1,1);let a=e.ray.intersectTriangle(p0,$s,m0,!1,Js);if(a===null&&(g0($s.set(-.5,.5,0),fs,o,ds,s,r),Aa.set(0,1),a=e.ray.intersectTriangle(p0,m0,$s,!1,Js),a===null))return;let c=e.ray.origin.distanceTo(Js);c<e.near||c>e.far||t.push({distance:c,point:Js.clone(),uv:Vn.getInterpolation(Js,p0,$s,m0,ml,Aa,gl,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function g0(i,e,t,n,s,r){ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ks.x=r*ps.x-s*ps.y,Ks.y=s*ps.x+r*ps.y):Ks.copy(ps),i.copy(e),i.x+=Ks.x,i.y+=Ks.y,i.applyMatrix4(mc)}var gr=class extends Wt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Zt,h=Zt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ca=new D,_2=new D,x2=new We,cn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ca.subVectors(n,t).cross(_2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||x2.getNormalMatrix(e),s=this.coplanarPoint(Ca).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new vs,y2=new ie(.5,.5),_0=new D,hi=class{constructor(e=new cn,t=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],w=r[12],T=r[13],M=r[14],I=r[15];if(s[0].setComponents(l-o,f-h,p-g,I-w).normalize(),s[1].setComponents(l+o,f+h,p+g,I+w).normalize(),s[2].setComponents(l+a,f+u,p+x,I+T).normalize(),s[3].setComponents(l-a,f-u,p-x,I-T).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,p-m,I-M).normalize();else if(s[4].setComponents(l-c,f-d,p-m,I-M).normalize(),t===_n)s[5].setComponents(l+c,f+d,p+m,I+M).normalize();else if(t===rr)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);let t=y2.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_0.x=s.normal.x>0?e.max.x:e.min.x,_0.y=s.normal.y>0?e.max.y:e.min.y,_0.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_0)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _r=class extends Wt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class extends Wt{constructor(e,t,n=Rn,s,r,o,a=Zt,c=Zt,l,h=gs,u=1){if(h!==gs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xr=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ie:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,c=new ht;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},As=class extends nn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},D0=class extends As{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function c5(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var x0=new D,Ra=new c5,Pa=new c5,Ia=new c5,U0=class extends nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(x0.subVectors(s[0],s[1]).add(s[0]),l=x0);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(x0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=x0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ra.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Pa.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Ia.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ra.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Pa.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ia.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ra.calc(c),Pa.calc(c),Ia.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _l(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function v2(i,e){let t=1-i;return t*t*e}function M2(i,e){return 2*(1-i)*i*e}function S2(i,e){return i*i*e}function tr(i,e,t,n){return v2(i,e)+M2(i,t)+S2(i,n)}function b2(i,e){let t=1-i;return t*t*t*e}function T2(i,e){let t=1-i;return 3*t*t*i*e}function E2(i,e){return 3*(1-i)*i*i*e}function w2(i,e){return i*i*i*e}function nr(i,e,t,n,s){return b2(i,e)+T2(i,t)+E2(i,n)+w2(i,s)}var yr=class extends nn{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(e,s.x,r.x,o.x,a.x),nr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},N0=class extends nn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(e,s.x,r.x,o.x,a.x),nr(e,s.y,r.y,o.y,a.y),nr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vr=class extends nn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},F0=class extends nn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends nn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(e,s.x,r.x,o.x),tr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},O0=class extends nn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(e,s.x,r.x,o.x),tr(e,s.y,r.y,o.y),tr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(_l(a,c.x,l.x,h.x,u.x),_l(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},Oa=Object.freeze({__proto__:null,ArcCurve:D0,CatmullRomCurve3:U0,CubicBezierCurve:yr,CubicBezierCurve3:N0,EllipseCurve:As,LineCurve:vr,LineCurve3:F0,QuadraticBezierCurve:Mr,QuadraticBezierCurve3:O0,SplineCurve:Sr}),B0=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Oa[s.type]().fromJSON(s))}return this}},Fi=class extends B0{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vr(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Mr(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new yr(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new As(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cs=class extends Fi{constructor(e){super(e),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fi().fromJSON(s))}return this}};function A2(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gc(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=L2(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return br(r,o,t,a,c,l,0),o}function gc(i,e,t,n,s){let r;if(s===W2(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=xl(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=xl(o/n|0,i[o],i[o+1],r);return r&&Rs(r,r.next)&&(Er(r),r=r.next),r}function Oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rs(t,t.next)||xt(t.prev,t,t.next)===0)){if(Er(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function br(i,e,t,n,s,r,o){if(!i)return;!o&&r&&O2(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?R2(i,n,s,r):C2(i)){e.push(c.i,i.i,l.i),Er(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=P2(Oi(i),e),br(i,e,t,n,s,r,2)):o===2&&I2(i,e,t,n,s,r):br(Oi(i),e,t,n,s,r,1);break}}}function C2(i){let e=i.prev,t=i,n=i.next;if(xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&js(s,a,r,c,o,l,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function R2(i,e,t,n){let s=i.prev,r=i,o=i.next;if(xt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),p=Ba(f,g,e,t,n),w=Ba(x,m,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=p&&M&&M.z<=w;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&js(a,h,c,u,l,d,T.x,T.y)&&xt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&js(a,h,c,u,l,d,M.x,M.y)&&xt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&js(a,h,c,u,l,d,T.x,T.y)&&xt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=w;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&js(a,h,c,u,l,d,M.x,M.y)&&xt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function P2(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Rs(n,s)&&xc(n,t,t.next,s)&&Tr(n,s)&&Tr(s,n)&&(e.push(n.i,t.i,s.i),Er(t),Er(t.next),t=i=s),t=t.next}while(t!==i);return Oi(t)}function I2(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k2(o,a)){let c=yc(o,a);o=Oi(o,o.next),c=Oi(c,c.next),br(o,e,t,n,s,r,0),br(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function L2(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=gc(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(z2(l))}s.sort(D2);for(let r=0;r<s.length;r++)t=U2(s[r],t);return t}function D2(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function U2(i,e){let t=N2(i,e);if(!t)return e;let n=yc(t,i);return Oi(n,n.next),Oi(t,t.next)}function N2(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Rs(i,t))return t;do{if(Rs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&_c(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Tr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&F2(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function F2(i,e){return xt(i.prev,i,e.prev)<0&&xt(e.next,i,i.next)<0}function O2(i,e,t,n){let s=i;do s.z===0&&(s.z=Ba(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,B2(s)}function B2(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ba(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function z2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _c(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function js(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&_c(i,e,t,n,s,r,o,a)}function k2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!V2(i,e)&&(Tr(i,e)&&Tr(e,i)&&H2(i,e)&&(xt(i.prev,i,e.prev)||xt(i,e.prev,e))||Rs(i,e)&&xt(i.prev,i,i.next)>0&&xt(e.prev,e,e.next)>0)}function xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rs(i,e){return i.x===e.x&&i.y===e.y}function xc(i,e,t,n){let s=v0(xt(i,e,t)),r=v0(xt(i,e,n)),o=v0(xt(t,n,i)),a=v0(xt(t,n,e));return!!(s!==r&&o!==a||s===0&&y0(i,t,e)||r===0&&y0(i,n,e)||o===0&&y0(t,i,n)||a===0&&y0(t,e,n))}function y0(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function v0(i){return i>0?1:i<0?-1:0}function V2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Tr(i,e){return xt(i.prev,i,i.next)<0?xt(i,e,i.next)>=0&&xt(i,i.prev,e)>=0:xt(i,e,i.prev)<0||xt(i,i.next,e)<0}function H2(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yc(i,e){let t=za(i.i,i.x,i.y),n=za(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xl(i,e,t,n){let s=za(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function za(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function W2(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ka=class{static triangulate(e,t,n=2){return A2(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];yl(e),vl(n,e);let o=e.length;t.forEach(yl);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,vl(n,t[c]);let a=ka.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function yl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var wr=class i extends Ot{constructor(e=new Cs([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new It(s,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:G2,T,M=!1,I,P,E,R;p&&(T=p.getSpacedPoints(h),M=!0,d=!1,I=p.computeFrenetFrames(h,!1),P=new D,E=new D,R=new D),d||(m=0,f=0,g=0,x=0);let S=a.extractPoints(l),v=S.shape,C=S.holes;if(!Ri.isClockWise(v)){v=v.reverse();for(let te=0,$=C.length;te<$;te++){let J=C[te];Ri.isClockWise(J)&&(C[te]=J.reverse())}}function V(te){let J=10000000000000001e-36,K=te[0];for(let de=1;de<=te.length;de++){let Q=de%te.length,se=te[Q],Ue=se.x-K.x,Oe=se.y-K.y,b=Ue*Ue+Oe*Oe,_=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(K.x),Math.abs(K.y)),F=J*_*_;if(b<=F){te.splice(Q,1),de--;continue}K=se}}V(v),C.forEach(V);let Y=C.length,X=v;for(let te=0;te<Y;te++){let $=C[te];v=v.concat($)}function z(te,$,J){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector($,J)}let j=v.length;function k(te,$,J){let K,de,Q,se=te.x-$.x,Ue=te.y-$.y,Oe=J.x-te.x,b=J.y-te.y,_=se*se+Ue*Ue,F=se*b-Ue*Oe;if(Math.abs(F)>Number.EPSILON){let G=Math.sqrt(_),ne=Math.sqrt(Oe*Oe+b*b),q=$.x-Ue/G,Re=$.y+se/G,pe=J.x-b/ne,we=J.y+Oe/ne,Ae=((pe-q)*b-(we-Re)*Oe)/(se*b-Ue*Oe);K=q+se*Ae-te.x,de=Re+Ue*Ae-te.y;let ae=K*K+de*de;if(ae<=2)return new ie(K,de);Q=Math.sqrt(ae/2)}else{let G=!1;se>Number.EPSILON?Oe>Number.EPSILON&&(G=!0):se<-Number.EPSILON?Oe<-Number.EPSILON&&(G=!0):Math.sign(Ue)===Math.sign(b)&&(G=!0),G?(K=-Ue,de=se,Q=Math.sqrt(_)):(K=se,de=Ue,Q=Math.sqrt(_/2))}return new ie(K/Q,de/Q)}let re=[];for(let te=0,$=X.length,J=$-1,K=te+1;te<$;te++,J++,K++)J===$&&(J=0),K===$&&(K=0),re[te]=k(X[te],X[J],X[K]);let me=[],ye,Fe=re.concat();for(let te=0,$=Y;te<$;te++){let J=C[te];ye=[];for(let K=0,de=J.length,Q=de-1,se=K+1;K<de;K++,Q++,se++)Q===de&&(Q=0),se===de&&(se=0),ye[K]=k(J[K],J[Q],J[se]);me.push(ye),Fe=Fe.concat(ye)}let Ze;if(m===0)Ze=Ri.triangulateShape(X,C);else{let te=[],$=[];for(let J=0;J<m;J++){let K=J/m,de=f*Math.cos(K*Math.PI/2),Q=g*Math.sin(K*Math.PI/2)+x;for(let se=0,Ue=X.length;se<Ue;se++){let Oe=z(X[se],re[se],Q);fe(Oe.x,Oe.y,-de),K===0&&te.push(Oe)}for(let se=0,Ue=Y;se<Ue;se++){let Oe=C[se];ye=me[se];let b=[];for(let _=0,F=Oe.length;_<F;_++){let G=z(Oe[_],ye[_],Q);fe(G.x,G.y,-de),K===0&&b.push(G)}K===0&&$.push(b)}}Ze=Ri.triangulateShape(te,$)}let $e=Ze.length,je=g+x;for(let te=0;te<j;te++){let $=d?z(v[te],Fe[te],je):v[te];M?(E.copy(I.normals[0]).multiplyScalar($.x),P.copy(I.binormals[0]).multiplyScalar($.y),R.copy(T[0]).add(E).add(P),fe(R.x,R.y,R.z)):fe($.x,$.y,0)}for(let te=1;te<=h;te++)for(let $=0;$<j;$++){let J=d?z(v[$],Fe[$],je):v[$];M?(E.copy(I.normals[te]).multiplyScalar(J.x),P.copy(I.binormals[te]).multiplyScalar(J.y),R.copy(T[te]).add(E).add(P),fe(R.x,R.y,R.z)):fe(J.x,J.y,u/h*te)}for(let te=m-1;te>=0;te--){let $=te/m,J=f*Math.cos($*Math.PI/2),K=g*Math.sin($*Math.PI/2)+x;for(let de=0,Q=X.length;de<Q;de++){let se=z(X[de],re[de],K);fe(se.x,se.y,u+J)}for(let de=0,Q=C.length;de<Q;de++){let se=C[de];ye=me[de];for(let Ue=0,Oe=se.length;Ue<Oe;Ue++){let b=z(se[Ue],ye[Ue],K);M?fe(b.x,b.y+T[h-1].y,T[h-1].x+J):fe(b.x,b.y,u+J)}}}B(),Z();function B(){let te=s.length/3;if(d){let $=0,J=j*$;for(let K=0;K<$e;K++){let de=Ze[K];xe(de[2]+J,de[1]+J,de[0]+J)}$=h+m*2,J=j*$;for(let K=0;K<$e;K++){let de=Ze[K];xe(de[0]+J,de[1]+J,de[2]+J)}}else{for(let $=0;$<$e;$++){let J=Ze[$];xe(J[2],J[1],J[0])}for(let $=0;$<$e;$++){let J=Ze[$];xe(J[0]+j*h,J[1]+j*h,J[2]+j*h)}}n.addGroup(te,s.length/3-te,0)}function Z(){let te=s.length/3,$=0;ue(X,$),$+=X.length;for(let J=0,K=C.length;J<K;J++){let de=C[J];ue(de,$),$+=de.length}n.addGroup(te,s.length/3-te,1)}function ue(te,$){let J=te.length;for(;--J>=0;){let K=J,de=J-1;de<0&&(de=te.length-1);for(let Q=0,se=h+m*2;Q<se;Q++){let Ue=j*Q,Oe=j*(Q+1),b=$+K+Ue,_=$+de+Ue,F=$+de+Oe,G=$+K+Oe;Ve(b,_,F,G)}}}function fe(te,$,J){c.push(te),c.push($),c.push(J)}function xe(te,$,J){ze(te),ze($),ze(J);let K=s.length/3,de=w.generateTopUV(n,s,K-3,K-2,K-1);A(de[0]),A(de[1]),A(de[2])}function Ve(te,$,J,K){ze(te),ze($),ze(K),ze($),ze(J),ze(K);let de=s.length/3,Q=w.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);A(Q[0]),A(Q[1]),A(Q[3]),A(Q[1]),A(Q[2]),A(Q[3])}function ze(te){s.push(c[te*3+0]),s.push(c[te*3+1]),s.push(c[te*3+2])}function A(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return X2(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Oa[s.type]().fromJSON(s)),new i(n,e.options)}},G2={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ie(r,o),new ie(a,c),new ie(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ie(o,1-c),new ie(l,1-u),new ie(d,1-g),new ie(x,1-p)]:[new ie(a,1-c),new ie(h,1-u),new ie(f,1-g),new ie(m,1-p)]}};function X2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bi=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let w=p*d-o;for(let T=0;T<l;T++){let M=T*u-r;g.push(M,-w,0),x.push(0,0,1),m.push(T/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){let T=w+l*p,M=w+l*(p+1),I=w+1+l*(p+1),P=w+1+l*p;f.push(T,M,P),f.push(M,I,P)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zi=class extends Wn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=i5,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var z0=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},k0=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function M0(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Y2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},V0=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Da,endingEnd:Da}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ua:r=e,a=2*t-n;break;case Na:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ua:o=e,c=2*n-t;break;case Na:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+w*o[l+I]+T*o[c+I]+M*o[u+I];return r}},H0=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},W0=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=M0(t,this.TimeBufferType),this.values=M0(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:M0(e.times,Array),values:M0(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new W0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new H0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new V0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case A0:t=this.InterpolantFactoryMethodLinear;break;case S0:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return A0;case this.InterpolantFactoryMethodSmooth:return S0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Y2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===S0,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=A0;var ui=class extends sn{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=ir;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var G0=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};G0.prototype.ValueTypeName="color";var X0=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};X0.prototype.ValueTypeName="number";var Y0=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ar=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Y0(this.times,this.values,this.getValueSize(),e)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends sn{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=ir;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var q0=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};q0.prototype.ValueTypeName="vector";var Z0=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vc=new Z0,J0=class{constructor(e){this.manager=e!==void 0?e:vc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};J0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Rr=class extends Cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},La=new ht,Ml=new D,Sl=new D,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ml.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ml),Sl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sl),t.updateMatrixWorld(),La.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(La)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gn=class extends dr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ha=class extends Va{constructor(){super(new Gn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Ha}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var K0=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var h5="\\[\\]\\.:\\/",q2=new RegExp("["+h5+"]","g"),u5="[^"+h5+"]",Z2="[^"+h5.replace("\\.","")+"]",J2=/((?:WC+[\/:])*)/.source.replace("WC",u5),K2=/(WCOD+)?/.source.replace("WCOD",Z2),$2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",u5),j2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",u5),Q2=new RegExp("^"+J2+K2+$2+j2+"$"),eu=["material","materials","bones","map"],Wa=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q2,"")}static parseTrackName(e){let t=Q2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Wa;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bm=new Float32Array(1);var bl=new ht,Pr=class{constructor(e,t,n=0,s=1/0){this.ray=new Di(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bl),this}intersectObject(e,t=!0,n=[]){return Ga(e,this,n,t),n.sort(Tl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ga(e[s],this,n,t);return n.sort(Tl),n}};function Tl(i,e){return i.distance-e.distance}function Ga(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ga(r[o],e,t,!0)}}var Ps=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ir=class extends wn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function d5(i,e,t,n){let s=tu(n);switch(t){case e5:return i*e;case Ur:return i*e/s.components*s.byteLength;case fo:return i*e/s.components*s.byteLength;case n5:return i*e*2/s.components*s.byteLength;case po:return i*e*2/s.components*s.byteLength;case t5:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case mo:return i*e*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:case yo:return Math.max(i,16)*Math.max(e,8)/4;case go:case xo:return Math.max(i,8)*Math.max(e,8)/2;case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Bo:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ko:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tu(i){switch(i){case rn:case Ka:return{byteLength:1,components:1};case Ls:case $a:case Ds:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Rn:case co:case Pn:return{byteLength:4,components:1};case ja:case Qa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function iu(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var su=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ru=`#ifdef USE_ALPHAHASH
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
#endif`,ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,du=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_u=`#ifdef USE_IRIDESCENCE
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
#endif`,xu=`#ifdef USE_BUMPMAP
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Au=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Cu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ru=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Iu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Du=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ou=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bu=`#ifdef USE_ENVMAP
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
#endif`,zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ku=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ju=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Ku=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$u=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,td=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,nd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,id=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fd=`#if defined( USE_POINTS_UV )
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
#endif`,pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,md=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_d=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`#ifdef USE_MORPHTARGETS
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
#endif`,vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Md=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ed=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wd=`#ifdef USE_NORMALMAP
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
#endif`,Ad=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Id=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ld=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Dd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ud=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Vd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Hd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Xd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$d=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rf=`uniform sampler2D t2D;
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
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,af=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hf=`#include <common>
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
}`,uf=`#if DEPTH_PACKING == 3200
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
}`,df=`#define DISTANCE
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
}`,ff=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gf=`uniform float scale;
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
}`,_f=`uniform vec3 diffuse;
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
}`,xf=`#include <common>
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
}`,yf=`uniform vec3 diffuse;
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
}`,vf=`#define LAMBERT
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
}`,Mf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sf=`#define MATCAP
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
}`,bf=`#define MATCAP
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
}`,Tf=`#define NORMAL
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
}`,Ef=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wf=`#define PHONG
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
}`,Af=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cf=`#define STANDARD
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
}`,Rf=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Pf=`#define TOON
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
}`,If=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Lf=`uniform float size;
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
}`,Df=`uniform vec3 diffuse;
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
}`,Uf=`#include <common>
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
}`,Nf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ff=`uniform float rotation;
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
}`,Of=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:su,alphahash_pars_fragment:ru,alphamap_fragment:ou,alphamap_pars_fragment:au,alphatest_fragment:lu,alphatest_pars_fragment:cu,aomap_fragment:hu,aomap_pars_fragment:uu,batching_pars_vertex:du,batching_vertex:fu,begin_vertex:pu,beginnormal_vertex:mu,bsdfs:gu,iridescence_fragment:_u,bumpmap_pars_fragment:xu,clipping_planes_fragment:yu,clipping_planes_pars_fragment:vu,clipping_planes_pars_vertex:Mu,clipping_planes_vertex:Su,color_fragment:bu,color_pars_fragment:Tu,color_pars_vertex:Eu,color_vertex:wu,common:Au,cube_uv_reflection_fragment:Cu,defaultnormal_vertex:Ru,displacementmap_pars_vertex:Pu,displacementmap_vertex:Iu,emissivemap_fragment:Lu,emissivemap_pars_fragment:Du,colorspace_fragment:Uu,colorspace_pars_fragment:Nu,envmap_fragment:Fu,envmap_common_pars_fragment:Ou,envmap_pars_fragment:Bu,envmap_pars_vertex:zu,envmap_physical_pars_fragment:Ku,envmap_vertex:ku,fog_vertex:Vu,fog_pars_vertex:Hu,fog_fragment:Wu,fog_pars_fragment:Gu,gradientmap_pars_fragment:Xu,lightmap_pars_fragment:Yu,lights_lambert_fragment:qu,lights_lambert_pars_fragment:Zu,lights_pars_begin:Ju,lights_toon_fragment:$u,lights_toon_pars_fragment:ju,lights_phong_fragment:Qu,lights_phong_pars_fragment:ed,lights_physical_fragment:td,lights_physical_pars_fragment:nd,lights_fragment_begin:id,lights_fragment_maps:sd,lights_fragment_end:rd,logdepthbuf_fragment:od,logdepthbuf_pars_fragment:ad,logdepthbuf_pars_vertex:ld,logdepthbuf_vertex:cd,map_fragment:hd,map_pars_fragment:ud,map_particle_fragment:dd,map_particle_pars_fragment:fd,metalnessmap_fragment:pd,metalnessmap_pars_fragment:md,morphinstance_vertex:gd,morphcolor_vertex:_d,morphnormal_vertex:xd,morphtarget_pars_vertex:yd,morphtarget_vertex:vd,normal_fragment_begin:Md,normal_fragment_maps:Sd,normal_pars_fragment:bd,normal_pars_vertex:Td,normal_vertex:Ed,normalmap_pars_fragment:wd,clearcoat_normal_fragment_begin:Ad,clearcoat_normal_fragment_maps:Cd,clearcoat_pars_fragment:Rd,iridescence_pars_fragment:Pd,opaque_fragment:Id,packing:Ld,premultiplied_alpha_fragment:Dd,project_vertex:Ud,dithering_fragment:Nd,dithering_pars_fragment:Fd,roughnessmap_fragment:Od,roughnessmap_pars_fragment:Bd,shadowmap_pars_fragment:zd,shadowmap_pars_vertex:kd,shadowmap_vertex:Vd,shadowmask_pars_fragment:Hd,skinbase_vertex:Wd,skinning_pars_vertex:Gd,skinning_vertex:Xd,skinnormal_vertex:Yd,specularmap_fragment:qd,specularmap_pars_fragment:Zd,tonemapping_fragment:Jd,tonemapping_pars_fragment:Kd,transmission_fragment:$d,transmission_pars_fragment:jd,uv_pars_fragment:Qd,uv_pars_vertex:ef,uv_vertex:tf,worldpos_vertex:nf,background_vert:sf,background_frag:rf,backgroundCube_vert:of,backgroundCube_frag:af,cube_vert:lf,cube_frag:cf,depth_vert:hf,depth_frag:uf,distanceRGBA_vert:df,distanceRGBA_frag:ff,equirect_vert:pf,equirect_frag:mf,linedashed_vert:gf,linedashed_frag:_f,meshbasic_vert:xf,meshbasic_frag:yf,meshlambert_vert:vf,meshlambert_frag:Mf,meshmatcap_vert:Sf,meshmatcap_frag:bf,meshnormal_vert:Tf,meshnormal_frag:Ef,meshphong_vert:wf,meshphong_frag:Af,meshphysical_vert:Cf,meshphysical_frag:Rf,meshtoon_vert:Pf,meshtoon_frag:If,points_vert:Lf,points_frag:Df,shadow_vert:Uf,shadow_frag:Nf,sprite_vert:Ff,sprite_frag:Of},_e={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},In={basic:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:zt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:zt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:zt([_e.points,_e.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:zt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:zt([_e.common,_e.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:zt([_e.sprite,_e.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:zt([_e.common,_e.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:zt([_e.lights,_e.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};In.physical={uniforms:zt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Go={r:0,b:0,g:0},Xi=new vn,Bf=new ht;function zf(i,e,t,n,s,r,o){let a=new Xe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function x(T){let M=!1,I=g(T);I===null?p(a,c):I&&I.isColor&&(p(I,1),M=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,M){let I=g(M);I&&(I.isCubeTexture||I.mapping===Lr)?(h===void 0&&(h=new Mt(new Ss(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Gi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xi.copy(M.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bf.makeRotationFromEuler(Xi)),h.material.toneMapped=Qe.getTransfer(I.colorSpace)!==st,(u!==I||d!==I.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,d=I.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Mt(new Bi(2,2),new Dt({name:"BackgroundMaterial",uniforms:Gi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(I.colorSpace)!==st,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||d!==I.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=I,d=I.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,M){T.getRGB(Go,l5(i)),n.buffers.color.setClear(Go.r,Go.g,Go.b,M,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:x,addToRenderList:m,dispose:w}}function kf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,C,O,V,Y){let X=!1,z=u(V,O,C);r!==z&&(r=z,l(r.object)),X=f(v,V,O,Y),X&&g(v,V,O,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(v,C,O,V),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,O){let V=O.wireframe===!0,Y=n[v.id];Y===void 0&&(Y={},n[v.id]=Y);let X=Y[C.id];X===void 0&&(X={},Y[C.id]=X);let z=X[V];return z===void 0&&(z=d(c()),X[V]=z),z}function d(v){let C=[],O=[],V=[];for(let Y=0;Y<t;Y++)C[Y]=0,O[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:V,object:v,attributes:{},index:null}}function f(v,C,O,V){let Y=r.attributes,X=C.attributes,z=0,j=O.getAttributes();for(let k in j)if(j[k].location>=0){let me=Y[k],ye=X[k];if(ye===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ye=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ye=v.instanceColor)),me===void 0||me.attribute!==ye||ye&&me.data!==ye.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function g(v,C,O,V){let Y={},X=C.attributes,z=0,j=O.getAttributes();for(let k in j)if(j[k].location>=0){let me=X[k];me===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(me=v.instanceColor));let ye={};ye.attribute=me,me&&me.data&&(ye.data=me.data),Y[k]=ye,z++}r.attributes=Y,r.attributesNum=z,r.index=V}function x(){let v=r.newAttributes;for(let C=0,O=v.length;C<O;C++)v[C]=0}function m(v){p(v,0)}function p(v,C){let O=r.newAttributes,V=r.enabledAttributes,Y=r.attributeDivisors;O[v]=1,V[v]===0&&(i.enableVertexAttribArray(v),V[v]=1),Y[v]!==C&&(i.vertexAttribDivisor(v,C),Y[v]=C)}function w(){let v=r.newAttributes,C=r.enabledAttributes;for(let O=0,V=C.length;O<V;O++)C[O]!==v[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function T(v,C,O,V,Y,X,z){z===!0?i.vertexAttribIPointer(v,C,O,Y,X):i.vertexAttribPointer(v,C,O,V,Y,X)}function M(v,C,O,V){x();let Y=V.attributes,X=O.getAttributes(),z=C.defaultAttributeValues;for(let j in X){let k=X[j];if(k.location>=0){let re=Y[j];if(re===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(re=v.instanceColor)),re!==void 0){let me=re.normalized,ye=re.itemSize,Fe=e.get(re);if(Fe===void 0)continue;let Ze=Fe.buffer,$e=Fe.type,je=Fe.bytesPerElement,B=$e===i.INT||$e===i.UNSIGNED_INT||re.gpuType===co;if(re.isInterleavedBufferAttribute){let Z=re.data,ue=Z.stride,fe=re.offset;if(Z.isInstancedInterleavedBuffer){for(let xe=0;xe<k.locationSize;xe++)p(k.location+xe,Z.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xe=0;xe<k.locationSize;xe++)m(k.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let xe=0;xe<k.locationSize;xe++)T(k.location+xe,ye/k.locationSize,$e,me,ue*je,(fe+ye/k.locationSize*xe)*je,B)}else{if(re.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)p(k.location+Z,re.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Z=0;Z<k.locationSize;Z++)m(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Z=0;Z<k.locationSize;Z++)T(k.location+Z,ye/k.locationSize,$e,me,ye*je,ye/k.locationSize*Z*je,B)}}else if(z!==void 0){let me=z[j];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(k.location,me);break;case 3:i.vertexAttrib3fv(k.location,me);break;case 4:i.vertexAttrib4fv(k.location,me);break;default:i.vertexAttrib1fv(k.location,me)}}}}w()}function I(){R();for(let v in n){let C=n[v];for(let O in C){let V=C[O];for(let Y in V)h(V[Y].object),delete V[Y];delete C[O]}delete n[v]}}function P(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let O in C){let V=C[O];for(let Y in V)h(V[Y].object),delete V[Y];delete C[O]}delete n[v.id]}function E(v){for(let C in n){let O=n[C];if(O[v.id]===void 0)continue;let V=O[v.id];for(let Y in V)h(V[Y].object),delete V[Y];delete O[v.id]}}function R(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Vf(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==dn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==rn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Pn&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:I,maxSamples:P}}function Wf(i){let e=this,t=null,n=0,s=!1,r=!1,o=new cn,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,T=w*4,M=p.clippingState||null;c.value=M,M=h(g,d,T,f);for(let I=0;I!==T;++I)M[I]=t[I];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=f;T!==x;++T,M+=4)o.copy(u[T]).applyMatrix4(w,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Gf(i){let e=new WeakMap;function t(o,a){return a===oo?o.mapping=Hi:a===ao&&(o.mapping=Wi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===oo||a===ao)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ts(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Os=4,Mc=[.125,.215,.35,.446,.526,.582],Zi=20,f5=new Gn,Sc=new Xe,p5=null,m5=0,g5=0,_5=!1,qi=(1+Math.sqrt(5))/2,Fs=1/qi,bc=[new D(-qi,Fs,0),new D(qi,Fs,0),new D(-Fs,0,qi),new D(Fs,0,qi),new D(0,qi,-Fs),new D(0,qi,Fs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Xf=new D,qo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xf}=r;p5=this._renderer.getRenderTarget(),m5=this._renderer.getActiveCubeFace(),g5=this._renderer.getActiveMipmapLevel(),_5=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(p5,m5,g5),this._renderer.xr.enabled=_5,e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),p5=this._renderer.getRenderTarget(),m5=this._renderer.getActiveCubeFace(),g5=this._renderer.getActiveMipmapLevel(),_5=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:Ds,format:dn,colorSpace:Li,depthBuffer:!1},s=Tc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yf(r)),this._blurMaterial=qf(r,e,t)}return s}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,f5)}_sceneToCubeUV(e,t,n,s,r){let c=new qt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Sc),u.toneMapping=Xn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new lr({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),m=new Mt(new Ss,x),p=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,p=!0):(x.color.copy(Sc),p=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let I=this._cubeSize;Xo(s,M*I,T>2?I:0,I,I),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Hi||e.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ec());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Xo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,f5)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bc[(s-r-1)%bc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Mt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let p=[],w=0;for(let E=0;E<Zi;++E){let R=E/x,S=Math.exp(-R*R/2);p.push(S),E===0?w+=S:E<m&&(w+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let M=this._sizeLods[s],I=3*M*(s>T-Os?s-T+Os:0),P=4*(this._cubeSize-M);Xo(t,I,P,3*M,2*M),c.setRenderTarget(t),c.render(u,f5)}};function Yf(i){let e=[],t=[],n=[],s=i,r=i-Os+1+Mc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Os?c=Mc[o-i+Os-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*f),T=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let P=0;P<f;P++){let E=P%3*2/3-1,R=P>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];w.set(S,x*g*P),T.set(d,m*g*P);let v=[P,P,P,P,P,P];M.set(v,p*g*P)}let I=new Ot;I.setAttribute("position",new bt(w,x)),I.setAttribute("uv",new bt(T,m)),I.setAttribute("faceIndex",new bt(M,p)),e.push(I),s>Os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tc(i,e,t){let n=new un(i,e,t);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function qf(i,e,t){let n=new Float32Array(Zi),s=new D(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:A5(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Ec(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:A5(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function wc(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:A5(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function A5(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zf(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===oo||c===ao,h=c===Hi||c===Wi;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new qo(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new qo(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kf(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let T=0,M=w.length;T<M;T+=3){let I=w[T+0],P=w[T+1],E=w[T+2];d.push(I,P,P,E,E,I)}}else if(g!==void 0){let w=g.array;x=g.version;for(let T=0,M=w.length/3-1;T<M;T+=3){let I=T+0,P=T+1,E=T+2;d.push(I,P,P,E,E,I)}}else return;let m=new(a5(d)?ur:hr)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $f(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*x[w];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qf(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,I=1;M>e.maxTextureSize&&(I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let P=new Float32Array(M*I*4*u),E=new ar(P,M,I,u);E.type=Pn,E.needsUpdate=!0;let R=T*4;for(let v=0;v<u;v++){let C=m[v],O=p[v],V=w[v],Y=M*I*4*v;for(let X=0;X<C.count;X++){let z=X*R;f===!0&&(s.fromBufferAttribute(C,X),P[Y+z+0]=s.x,P[Y+z+1]=s.y,P[Y+z+2]=s.z,P[Y+z+3]=0),g===!0&&(s.fromBufferAttribute(O,X),P[Y+z+4]=s.x,P[Y+z+5]=s.y,P[Y+z+6]=s.z,P[Y+z+7]=0),x===!0&&(s.fromBufferAttribute(V,X),P[Y+z+8]=s.x,P[Y+z+9]=s.y,P[Y+z+10]=s.z,P[Y+z+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new ie(M,I)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function e1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Xc=new Wt,Ac=new Ni(1,1),Yc=new ar,qc=new I0,Zc=new fr,Cc=[],Rc=[],Pc=new Float32Array(16),Ic=new Float32Array(9),Lc=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cc[s];if(r===void 0&&(r=new Float32Array(s),Cc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jo(i,e){let t=Rc[e];t===void 0&&(t=new Int32Array(e),Rc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function t1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function r1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Lc.set(n),i.uniformMatrix2fv(this.addr,!1,Lc),wt(t,n)}}function o1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Ic.set(n),i.uniformMatrix3fv(this.addr,!1,Ic),wt(t,n)}}function a1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Pc.set(n),i.uniformMatrix4fv(this.addr,!1,Pc),wt(t,n)}}function l1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function d1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function g1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ac.compareFunction=s5,r=Ac):r=Xc,t.setTexture2D(e||r,s)}function _1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qc,s)}function x1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zc,s)}function y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yc,s)}function v1(i){switch(i){case 5126:return t1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return d1;case 36294:return f1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return y1}}function M1(i,e){i.uniform1fv(this.addr,e)}function S1(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function b1(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function T1(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function E1(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function w1(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A1(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C1(i,e){i.uniform1iv(this.addr,e)}function R1(i,e){i.uniform2iv(this.addr,e)}function P1(i,e){i.uniform3iv(this.addr,e)}function I1(i,e){i.uniform4iv(this.addr,e)}function L1(i,e){i.uniform1uiv(this.addr,e)}function D1(i,e){i.uniform2uiv(this.addr,e)}function U1(i,e){i.uniform3uiv(this.addr,e)}function N1(i,e){i.uniform4uiv(this.addr,e)}function F1(i,e,t){let n=this.cache,s=e.length,r=Jo(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Xc,r[o])}function O1(i,e,t){let n=this.cache,s=e.length,r=Jo(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qc,r[o])}function B1(i,e,t){let n=this.cache,s=e.length,r=Jo(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zc,r[o])}function z1(i,e,t){let n=this.cache,s=e.length,r=Jo(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yc,r[o])}function k1(i){switch(i){case 5126:return M1;case 35664:return S1;case 35665:return b1;case 35666:return T1;case 35674:return E1;case 35675:return w1;case 35676:return A1;case 5124:case 35670:return C1;case 35667:case 35671:return R1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return U1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}var y5=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v1(t.type)}},v5=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k1(t.type)}},M5=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},x5=/(\w+)(\])?(\[|\.)?/g;function Dc(i,e){i.seq.push(e),i.map[e.id]=e}function V1(i,e,t){let n=i.name,s=n.length;for(x5.lastIndex=0;;){let r=x5.exec(n),o=x5.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Dc(t,l===void 0?new y5(a,i,e):new v5(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new M5(a),Dc(t,u)),t=u}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);V1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Uc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var H1=37297,W1=0;function G1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Nc=new We;function X1(i){Qe._getMatrix(Nc,Qe.workingColorSpace,i);let e=`mat3( ${Nc.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case sr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+G1(i.getShaderSource(e),a)}else return r}function Y1(i,e){let t=X1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q1(i,e){let t;switch(e){case ql:t="Linear";break;case Zl:t="Reinhard";break;case Jl:t="Cineon";break;case Kl:t="ACESFilmic";break;case jl:t="AgX";break;case Ql:t="Neutral";break;case $l:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yo=new D;function Z1(){Qe.getLuminanceCoefficients(Yo);let i=Yo.x.toFixed(4),e=Yo.y.toFixed(4),t=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function K1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function zr(i){return i!==""}function Oc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function S5(i){return i.replace(j1,ep)}var Q1=new Map;function ep(i,e){let t=qe[e];if(t===void 0){let n=Q1.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return S5(t)}var tp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(i){return i.replace(tp,np)}function np(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ip(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ya?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function sp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hi:case Wi:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wi:e="ENVMAP_MODE_REFRACTION";break}return e}function op(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ro:e="ENVMAP_BLENDING_MULTIPLY";break;case Xl:e="ENVMAP_BLENDING_MIX";break;case Yl:e="ENVMAP_BLENDING_ADD";break}return e}function ap(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lp(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ip(t),l=sp(t),h=rp(t),u=op(t),d=ap(t),f=J1(t),g=K1(r),x=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(m=[kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Xn?q1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Y1("linearToOutputTexel",t.outputColorSpace),Z1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),o=S5(o),o=Oc(o,t),o=Bc(o,t),a=S5(a),a=Oc(a,t),a=Bc(a,t),o=zc(o),a=zc(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===r5?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===r5?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=w+m+o,M=w+p+a,I=Uc(s,s.VERTEX_SHADER,T),P=Uc(s,s.FRAGMENT_SHADER,M);s.attachShader(x,I),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(I)||"",Y=s.getShaderInfoLog(P)||"",X=O.trim(),z=V.trim(),j=Y.trim(),k=!0,re=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,P);else{let me=Fc(s,I,"vertex"),ye=Fc(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+me+`
`+ye)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(z===""||j==="")&&(re=!1);re&&(C.diagnostics={runnable:k,programLog:X,vertexShader:{log:z,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(I),s.deleteShader(P),R=new Bs(s,x),S=$1(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,H1)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=P,this}var cp=0,b5=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new T5(e),t.set(e,n)),n}},T5=class{constructor(e){this.id=cp++,this.code=e,this.usedTimes=0}};function hp(i,e,t,n,s,r,o){let a=new Ms,c=new b5,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,v,C,O,V){let Y=O.fog,X=V.geometry,z=S.isMeshStandardMaterial?O.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),k=j&&j.mapping===Lr?j.image.height:null,re=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ye=me!==void 0?me.length:0,Fe=0;X.morphAttributes.position!==void 0&&(Fe=1),X.morphAttributes.normal!==void 0&&(Fe=2),X.morphAttributes.color!==void 0&&(Fe=3);let Ze,$e,je,B;if(re){let nt=In[re];Ze=nt.vertexShader,$e=nt.fragmentShader}else Ze=S.vertexShader,$e=S.fragmentShader,c.update(S),je=c.getVertexShaderID(S),B=c.getFragmentShaderID(S);let Z=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),fe=V.isInstancedMesh===!0,xe=V.isBatchedMesh===!0,Ve=!!S.map,ze=!!S.matcap,A=!!j,te=!!S.aoMap,$=!!S.lightMap,J=!!S.bumpMap,K=!!S.normalMap,de=!!S.displacementMap,Q=!!S.emissiveMap,se=!!S.metalnessMap,Ue=!!S.roughnessMap,Oe=S.anisotropy>0,b=S.clearcoat>0,_=S.dispersion>0,F=S.iridescence>0,G=S.sheen>0,ne=S.transmission>0,q=Oe&&!!S.anisotropyMap,Re=b&&!!S.clearcoatMap,pe=b&&!!S.clearcoatNormalMap,we=b&&!!S.clearcoatRoughnessMap,Ae=F&&!!S.iridescenceMap,ae=F&&!!S.iridescenceThicknessMap,Se=G&&!!S.sheenColorMap,Be=G&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,ve=!!S.specularColorMap,Ge=!!S.specularIntensityMap,L=ne&&!!S.transmissionMap,he=ne&&!!S.thicknessMap,ge=!!S.gradientMap,Te=!!S.alphaMap,le=S.alphaTest>0,ee=!!S.alphaHash,Ce=!!S.extensions,He=Xn;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(He=i.toneMapping);let ct={shaderID:re,shaderType:S.type,shaderName:S.name,vertexShader:Ze,fragmentShader:$e,defines:S.defines,customVertexShaderID:je,customFragmentShaderID:B,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:xe,batchingColor:xe&&V._colorsTexture!==null,instancing:fe,instancingColor:fe&&V.instanceColor!==null,instancingMorph:fe&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Li,alphaToCoverage:!!S.alphaToCoverage,map:Ve,matcap:ze,envMap:A,envMapMode:A&&j.mapping,envMapCubeUVHeight:k,aoMap:te,lightMap:$,bumpMap:J,normalMap:K,displacementMap:d&&de,emissiveMap:Q,normalMapObjectSpace:K&&S.normalMapType===ic,normalMapTangentSpace:K&&S.normalMapType===i5,metalnessMap:se,roughnessMap:Ue,anisotropy:Oe,anisotropyMap:q,clearcoat:b,clearcoatMap:Re,clearcoatNormalMap:pe,clearcoatRoughnessMap:we,dispersion:_,iridescence:F,iridescenceMap:Ae,iridescenceThicknessMap:ae,sheen:G,sheenColorMap:Se,sheenRoughnessMap:Be,specularMap:Pe,specularColorMap:ve,specularIntensityMap:Ge,transmission:ne,transmissionMap:L,thicknessMap:he,gradientMap:ge,opaque:S.transparent===!1&&S.blending===Pi&&S.alphaToCoverage===!1,alphaMap:Te,alphaTest:le,alphaHash:ee,combine:S.combine,mapUv:Ve&&x(S.map.channel),aoMapUv:te&&x(S.aoMap.channel),lightMapUv:$&&x(S.lightMap.channel),bumpMapUv:J&&x(S.bumpMap.channel),normalMapUv:K&&x(S.normalMap.channel),displacementMapUv:de&&x(S.displacementMap.channel),emissiveMapUv:Q&&x(S.emissiveMap.channel),metalnessMapUv:se&&x(S.metalnessMap.channel),roughnessMapUv:Ue&&x(S.roughnessMap.channel),anisotropyMapUv:q&&x(S.anisotropyMap.channel),clearcoatMapUv:Re&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(S.sheenRoughnessMap.channel),specularMapUv:Pe&&x(S.specularMap.channel),specularColorMapUv:ve&&x(S.specularColorMap.channel),specularIntensityMapUv:Ge&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:he&&x(S.thicknessMap.channel),alphaMapUv:Te&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(K||Oe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(Ve||Te),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Fe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Ve&&S.map.isVideoTexture===!0&&Qe.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:Q&&S.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Bt,flipSided:S.side===Ut,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ce&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&S.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)v.push(C),v.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(w(v,S),T(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function w(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function T(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let v=g[S.type],C;if(v){let O=In[v];C=pc.clone(O.uniforms)}else C=S.uniforms;return C}function I(S,v){let C;for(let O=0,V=h.length;O<V;O++){let Y=h[O];if(Y.cacheKey===v){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new lp(i,v,S,r),h.push(C)),C}function P(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function E(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:P,releaseShaderCache:E,programs:h,dispose:R}}function up(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||dp),n.length>1&&n.sort(d||Vc),s.length>1&&s.sort(d||Vc)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function fp(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Hc,i.set(n,[o])):s>=r.length?(o=new Hc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function pp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Xe};break;case"SpotLight":t={position:new D,direction:new D,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function mp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gp=0;function _p(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xp(i){let e=new pp,t=mp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new ht,o=new ht;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,w=0,T=0,M=0,I=0,P=0,E=0;l.sort(_p);for(let S=0,v=l.length;S<v;S++){let C=l[S],O=C.color,V=C.intensity,Y=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*V,u+=O.g*V,d+=O.b*V;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],V);E++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,k=t.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,w++}n.directional[f]=z,f++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(O).multiplyScalar(V),z.distance=Y,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[x]=z;let j=C.shadow;if(C.map&&(n.spotLightMap[I]=C.map,I++,j.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[x]=j.matrix,C.castShadow){let k=t.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=X,M++}x++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(O).multiplyScalar(V),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=z,m++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let j=C.shadow,k=t.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,T++}n.point[g]=z,g++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(V),z.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==w||R.numPointShadows!==T||R.numSpotShadows!==M||R.numSpotMaps!==I||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=M+I-P,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=E,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=w,R.numPointShadows=T,R.numSpotShadows=M,R.numSpotMaps=I,R.numLightProbes=E,n.version=gp++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let T=l[p];if(T.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(T.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Wc(i){let e=new xp(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yp(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wc(i),e.set(s,[a])):r>=o.length?(a=new Wc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Sp(i,e,t){let n=new hi,s=new ie,r=new ie,o=new ut,a=new z0({depthPacking:nc}),c=new k0,l={},h=t.maxTextureSize,u={[yn]:Ut,[Ut]:yn,[Bt]:Bt},d=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:vp,fragmentShader:Mp}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let p=this.type;this.render=function(P,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Mn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=p!==An&&this.type===An,Y=p===An&&this.type!==An;for(let X=0,z=P.length;X<z;X++){let j=P[X],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let re=k.getFrameExtents();if(s.multiply(re),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,k.mapSize.y=r.y)),k.map===null||V===!0||Y===!0){let ye=this.type!==An?{minFilter:Zt,magFilter:Zt}:{};k.map!==null&&k.map.dispose(),k.map=new un(s.x,s.y,ye),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let me=k.getViewportCount();for(let ye=0;ye<me;ye++){let Fe=k.getViewport(ye);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),O.viewport(o),k.updateMatrices(j,ye),n=k.getFrustum(),M(E,R,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===An&&w(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,C)};function w(P,E){let R=e.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new un(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,x,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(E,null,R,f,x,null)}function T(P,E,R,S){let v=null,C=R.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)v=C;else if(v=R.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let O=v.uuid,V=E.uuid,Y=l[O];Y===void 0&&(Y={},l[O]=Y);let X=Y[V];X===void 0&&(X=v.clone(),Y[V]=X,E.addEventListener("dispose",I)),v=X}if(v.visible=E.visible,v.wireframe=E.wireframe,S===An?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=i.properties.get(v);O.light=R}return v}function M(P,E,R,S,v){if(P.visible===!1)return;if(P.layers.test(E.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===An)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,P.matrixWorld);let V=e.update(P),Y=P.material;if(Array.isArray(Y)){let X=V.groups;for(let z=0,j=X.length;z<j;z++){let k=X[z],re=Y[k.materialIndex];if(re&&re.visible){let me=T(P,re,S,v);P.onBeforeShadow(i,P,E,R,V,me,k),i.renderBufferDirect(R,null,V,me,P,k),P.onAfterShadow(i,P,E,R,V,me,k)}}}else if(Y.visible){let X=T(P,Y,S,v);P.onBeforeShadow(i,P,E,R,V,X,null),i.renderBufferDirect(R,null,V,X,P,null),P.onAfterShadow(i,P,E,R,V,X,null)}}let O=P.children;for(let V=0,Y=O.length;V<Y;V++)M(O[V],E,R,S,v)}function I(P){P.target.removeEventListener("dispose",I);for(let R in l){let S=l[R],v=P.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var bp={[j0]:Q0,[eo]:io,[to]:so,[Ii]:no,[Q0]:j0,[io]:eo,[so]:to,[no]:Ii};function Tp(i,e){function t(){let L=!1,he=new ut,ge=null,Te=new ut(0,0,0,0);return{setMask:function(le){ge!==le&&!L&&(i.colorMask(le,le,le,le),ge=le)},setLocked:function(le){L=le},setClear:function(le,ee,Ce,He,ct){ct===!0&&(le*=He,ee*=He,Ce*=He),he.set(le,ee,Ce,He),Te.equals(he)===!1&&(i.clearColor(le,ee,Ce,He),Te.copy(he))},reset:function(){L=!1,ge=null,Te.set(-1,0,0,0)}}}function n(){let L=!1,he=!1,ge=null,Te=null,le=null;return{setReversed:function(ee){if(he!==ee){let Ce=e.get("EXT_clip_control");ee?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),he=ee;let He=le;le=null,this.setClear(He)}},getReversed:function(){return he},setTest:function(ee){ee?Z(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(ee){ge!==ee&&!L&&(i.depthMask(ee),ge=ee)},setFunc:function(ee){if(he&&(ee=bp[ee]),Te!==ee){switch(ee){case j0:i.depthFunc(i.NEVER);break;case Q0:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case no:i.depthFunc(i.GEQUAL);break;case io:i.depthFunc(i.GREATER);break;case so:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=ee}},setLocked:function(ee){L=ee},setClear:function(ee){le!==ee&&(he&&(ee=1-ee),i.clearDepth(ee),le=ee)},reset:function(){L=!1,ge=null,Te=null,le=null,he=!1}}}function s(){let L=!1,he=null,ge=null,Te=null,le=null,ee=null,Ce=null,He=null,ct=null;return{setTest:function(nt){L||(nt?Z(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(nt){he!==nt&&!L&&(i.stencilMask(nt),he=nt)},setFunc:function(nt,Nn,Tn){(ge!==nt||Te!==Nn||le!==Tn)&&(i.stencilFunc(nt,Nn,Tn),ge=nt,Te=Nn,le=Tn)},setOp:function(nt,Nn,Tn){(ee!==nt||Ce!==Nn||He!==Tn)&&(i.stencilOp(nt,Nn,Tn),ee=nt,Ce=Nn,He=Tn)},setLocked:function(nt){L=nt},setClear:function(nt){ct!==nt&&(i.clearStencil(nt),ct=nt)},reset:function(){L=!1,he=null,ge=null,Te=null,le=null,ee=null,Ce=null,He=null,ct=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,T=null,M=null,I=null,P=null,E=new Xe(0,0,0),R=0,S=!1,v=null,C=null,O=null,V=null,Y=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=j>=2);let re=null,me={},ye=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Ze=new ut().fromArray(ye),$e=new ut().fromArray(Fe);function je(L,he,ge,Te){let le=new Uint8Array(4),ee=i.createTexture();i.bindTexture(L,ee),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ge;Ce++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(he+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ee}let B={};B[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Ii),J(!1),K(Xa),Z(i.CULL_FACE),te(Mn);function Z(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ue(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function fe(L,he){return u[L]!==he?(i.bindFramebuffer(L,he),u[L]=he,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function xe(L,he){let ge=f,Te=!1;if(L){ge=d.get(he),ge===void 0&&(ge=[],d.set(he,ge));let le=L.textures;if(ge.length!==le.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Ce=le.length;ee<Ce;ee++)ge[ee]=i.COLOR_ATTACHMENT0+ee;ge.length=le.length,Te=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Te=!0);Te&&i.drawBuffers(ge)}function Ve(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let ze={[li]:i.FUNC_ADD,[Cl]:i.FUNC_SUBTRACT,[Rl]:i.FUNC_REVERSE_SUBTRACT};ze[Pl]=i.MIN,ze[Il]=i.MAX;let A={[Ll]:i.ZERO,[Dl]:i.ONE,[Ul]:i.SRC_COLOR,[b0]:i.SRC_ALPHA,[kl]:i.SRC_ALPHA_SATURATE,[Bl]:i.DST_COLOR,[Fl]:i.DST_ALPHA,[Nl]:i.ONE_MINUS_SRC_COLOR,[T0]:i.ONE_MINUS_SRC_ALPHA,[zl]:i.ONE_MINUS_DST_COLOR,[Ol]:i.ONE_MINUS_DST_ALPHA,[Vl]:i.CONSTANT_COLOR,[Hl]:i.ONE_MINUS_CONSTANT_COLOR,[Wl]:i.CONSTANT_ALPHA,[Gl]:i.ONE_MINUS_CONSTANT_ALPHA};function te(L,he,ge,Te,le,ee,Ce,He,ct,nt){if(L===Mn){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),L!==Al){if(L!==m||nt!==S){if((p!==li||M!==li)&&(i.blendEquation(i.FUNC_ADD),p=li,M=li),nt)switch(L){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFunc(i.ONE,i.ONE);break;case qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Za:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Za:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,T=null,I=null,P=null,E.set(0,0,0),R=0,m=L,S=nt}return}le=le||he,ee=ee||ge,Ce=Ce||Te,(he!==p||le!==M)&&(i.blendEquationSeparate(ze[he],ze[le]),p=he,M=le),(ge!==w||Te!==T||ee!==I||Ce!==P)&&(i.blendFuncSeparate(A[ge],A[Te],A[ee],A[Ce]),w=ge,T=Te,I=ee,P=Ce),(He.equals(E)===!1||ct!==R)&&(i.blendColor(He.r,He.g,He.b,ct),E.copy(He),R=ct),m=L,S=!1}function $(L,he){L.side===Bt?ue(i.CULL_FACE):Z(i.CULL_FACE);let ge=L.side===Ut;he&&(ge=!ge),J(ge),L.blending===Pi&&L.transparent===!1?te(Mn):te(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Te=L.stencilWrite;a.setTest(Te),Te&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Q(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(L){v!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),v=L)}function K(L){L!==El?(Z(i.CULL_FACE),L!==C&&(L===Xa?i.cullFace(i.BACK):L===wl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),C=L}function de(L){L!==O&&(z&&i.lineWidth(L),O=L)}function Q(L,he,ge){L?(Z(i.POLYGON_OFFSET_FILL),(V!==he||Y!==ge)&&(i.polygonOffset(he,ge),V=he,Y=ge)):ue(i.POLYGON_OFFSET_FILL)}function se(L){L?Z(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Ue(L){L===void 0&&(L=i.TEXTURE0+X-1),re!==L&&(i.activeTexture(L),re=L)}function Oe(L,he,ge){ge===void 0&&(re===null?ge=i.TEXTURE0+X-1:ge=re);let Te=me[ge];Te===void 0&&(Te={type:void 0,texture:void 0},me[ge]=Te),(Te.type!==L||Te.texture!==he)&&(re!==ge&&(i.activeTexture(ge),re=ge),i.bindTexture(L,he||B[L]),Te.type=L,Te.texture=he)}function b(){let L=me[re];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(L){Ze.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ze.copy(L))}function Be(L){$e.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),$e.copy(L))}function Pe(L,he){let ge=l.get(he);ge===void 0&&(ge=new WeakMap,l.set(he,ge));let Te=ge.get(L);Te===void 0&&(Te=i.getUniformBlockIndex(he,L.name),ge.set(L,Te))}function ve(L,he){let Te=l.get(he).get(L);c.get(he)!==Te&&(i.uniformBlockBinding(he,Te,L.__bindingPointIndex),c.set(he,Te))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,me={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,T=null,M=null,I=null,P=null,E=new Xe(0,0,0),R=0,S=!1,v=null,C=null,O=null,V=null,Y=null,Ze.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ue,bindFramebuffer:fe,drawBuffers:xe,useProgram:Ve,setBlending:te,setMaterial:$,setFlipSided:J,setCullFace:K,setLineWidth:de,setPolygonOffset:Q,setScissorTest:se,activeTexture:Ue,bindTexture:Oe,unbindTexture:b,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:Ae,texImage3D:ae,updateUBOMapping:Pe,uniformBlockBinding:ve,texStorage2D:pe,texStorage3D:we,texSubImage2D:G,texSubImage3D:ne,compressedTexSubImage2D:q,compressedTexSubImage3D:Re,scissor:Se,viewport:Be,reset:Ge}}function Ep(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return f?new OffscreenCanvas(b,_):or("canvas")}function x(b,_,F){let G=1,ne=Oe(b);if((ne.width>F||ne.height>F)&&(G=F/Math.max(ne.width,ne.height)),G<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let q=Math.floor(G*ne.width),Re=Math.floor(G*ne.height);u===void 0&&(u=g(q,Re));let pe=_?g(q,Re):u;return pe.width=q,pe.height=Re,pe.getContext("2d").drawImage(b,0,0,q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+q+"x"+Re+")."),pe}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,_,F,G,ne=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let q=_;if(_===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),_===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),_===i.RGBA){let Re=ne?sr:Qe.getTransfer(G);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=Re===st?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function M(b,_){let F;return b?_===null||_===Rn||_===Us?F=i.DEPTH24_STENCIL8:_===Pn?F=i.DEPTH32F_STENCIL8:_===Ls&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Rn||_===Us?F=i.DEPTH_COMPONENT24:_===Pn?F=i.DEPTH_COMPONENT32F:_===Ls&&(F=i.DEPTH_COMPONENT16),F}function I(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Zt&&b.minFilter!==Jt?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function P(b){let _=b.target;_.removeEventListener("dispose",P),R(_),_.isVideoTexture&&h.delete(_)}function E(b){let _=b.target;_.removeEventListener("dispose",E),v(_)}function R(b){let _=n.get(b);if(_.__webglInit===void 0)return;let F=b.source,G=d.get(F);if(G){let ne=G[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(b),Object.keys(G).length===0&&d.delete(F)}n.remove(b)}function S(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let F=b.source,G=d.get(F);delete G[_.__cacheKey],o.memory.textures--}function v(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(_.__webglFramebuffer[G]))for(let ne=0;ne<_.__webglFramebuffer[G].length;ne++)i.deleteFramebuffer(_.__webglFramebuffer[G][ne]);else i.deleteFramebuffer(_.__webglFramebuffer[G]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[G])}else{if(Array.isArray(_.__webglFramebuffer))for(let G=0;G<_.__webglFramebuffer.length;G++)i.deleteFramebuffer(_.__webglFramebuffer[G]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let G=0;G<_.__webglColorRenderbuffer.length;G++)_.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[G]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=b.textures;for(let G=0,ne=F.length;G<ne;G++){let q=n.get(F[G]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(F[G])}n.remove(b)}let C=0;function O(){C=0}function V(){let b=C;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),C+=1,b}function Y(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function X(b,_){let F=n.get(b);if(b.isVideoTexture&&se(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&F.__version!==b.version){let G=b.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(F,b,_);return}}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function z(b,_){let F=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){B(F,b,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function j(b,_){let F=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){B(F,b,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function k(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){Z(F,b,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let re={[E0]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[w0]:i.MIRRORED_REPEAT},me={[Zt]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},ye={[sc]:i.NEVER,[hc]:i.ALWAYS,[rc]:i.LESS,[s5]:i.LEQUAL,[oc]:i.EQUAL,[cc]:i.GEQUAL,[ac]:i.GREATER,[lc]:i.NOTEQUAL};function Fe(b,_){if(_.type===Pn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Jt||_.magFilter===lo||_.magFilter===Dr||_.magFilter===Cn||_.minFilter===Jt||_.minFilter===lo||_.minFilter===Dr||_.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,re[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,re[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,re[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,me[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,me[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ye[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Zt||_.minFilter!==Dr&&_.minFilter!==Cn||_.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ze(b,_){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",P));let G=_.source,ne=d.get(G);ne===void 0&&(ne={},d.set(G,ne));let q=Y(_);if(q!==b.__cacheKey){ne[q]===void 0&&(ne[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ne[q].usedTimes++;let Re=ne[b.__cacheKey];Re!==void 0&&(ne[b.__cacheKey].usedTimes--,Re.usedTimes===0&&S(_)),b.__cacheKey=q,b.__webglTexture=ne[q].texture}return F}function $e(b,_,F){return Math.floor(Math.floor(b/F)/_)}function je(b,_,F,G){let q=b.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,G,_.data);else{q.sort((ae,Se)=>ae.start-Se.start);let Re=0;for(let ae=1;ae<q.length;ae++){let Se=q[Re],Be=q[ae],Pe=Se.start+Se.count,ve=$e(Be.start,_.width,4),Ge=$e(Se.start,_.width,4);Be.start<=Pe+1&&ve===Ge&&$e(Be.start+Be.count-1,_.width,4)===ve?Se.count=Math.max(Se.count,Be.start+Be.count-Se.start):(++Re,q[Re]=Be)}q.length=Re+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ae=0,Se=q.length;ae<Se;ae++){let Be=q[ae],Pe=Math.floor(Be.start/4),ve=Math.ceil(Be.count/4),Ge=Pe%_.width,L=Math.floor(Pe/_.width),he=ve,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Ge,L,he,ge,F,G,_.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function B(b,_,F){let G=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(G=i.TEXTURE_3D);let ne=Ze(b,_),q=_.source;t.bindTexture(G,b.__webglTexture,i.TEXTURE0+F);let Re=n.get(q);if(q.version!==Re.__version||ne===!0){t.activeTexture(i.TEXTURE0+F);let pe=Qe.getPrimaries(Qe.workingColorSpace),we=_.colorSpace===Yn?null:Qe.getPrimaries(_.colorSpace),Ae=_.colorSpace===Yn||pe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ae=x(_.image,!1,s.maxTextureSize);ae=Ue(_,ae);let Se=r.convert(_.format,_.colorSpace),Be=r.convert(_.type),Pe=T(_.internalFormat,Se,Be,_.colorSpace,_.isVideoTexture);Fe(G,_);let ve,Ge=_.mipmaps,L=_.isVideoTexture!==!0,he=Re.__version===void 0||ne===!0,ge=q.dataReady,Te=I(_,ae);if(_.isDepthTexture)Pe=M(_.format===Ns,_.type),he&&(L?t.texStorage2D(i.TEXTURE_2D,1,Pe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ae.width,ae.height,0,Se,Be,null));else if(_.isDataTexture)if(Ge.length>0){L&&he&&t.texStorage2D(i.TEXTURE_2D,Te,Pe,Ge[0].width,Ge[0].height);for(let le=0,ee=Ge.length;le<ee;le++)ve=Ge[le],L?ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ve.width,ve.height,Se,Be,ve.data):t.texImage2D(i.TEXTURE_2D,le,Pe,ve.width,ve.height,0,Se,Be,ve.data);_.generateMipmaps=!1}else L?(he&&t.texStorage2D(i.TEXTURE_2D,Te,Pe,ae.width,ae.height),ge&&je(_,ae,Se,Be)):t.texImage2D(i.TEXTURE_2D,0,Pe,ae.width,ae.height,0,Se,Be,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Pe,Ge[0].width,Ge[0].height,ae.depth);for(let le=0,ee=Ge.length;le<ee;le++)if(ve=Ge[le],_.format!==dn)if(Se!==null)if(L){if(ge)if(_.layerUpdates.size>0){let Ce=d5(ve.width,ve.height,_.format,_.type);for(let He of _.layerUpdates){let ct=ve.data.subarray(He*Ce/ve.data.BYTES_PER_ELEMENT,(He+1)*Ce/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,He,ve.width,ve.height,1,Se,ct)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,ae.depth,Se,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Pe,ve.width,ve.height,ae.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,ae.depth,Se,Be,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Pe,ve.width,ve.height,ae.depth,0,Se,Be,ve.data)}else{L&&he&&t.texStorage2D(i.TEXTURE_2D,Te,Pe,Ge[0].width,Ge[0].height);for(let le=0,ee=Ge.length;le<ee;le++)ve=Ge[le],_.format!==dn?Se!==null?L?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,ve.width,ve.height,Se,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Pe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ve.width,ve.height,Se,Be,ve.data):t.texImage2D(i.TEXTURE_2D,le,Pe,ve.width,ve.height,0,Se,Be,ve.data)}else if(_.isDataArrayTexture)if(L){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Pe,ae.width,ae.height,ae.depth),ge)if(_.layerUpdates.size>0){let le=d5(ae.width,ae.height,_.format,_.type);for(let ee of _.layerUpdates){let Ce=ae.data.subarray(ee*le/ae.data.BYTES_PER_ELEMENT,(ee+1)*le/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ae.width,ae.height,1,Se,Be,Ce)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,Be,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ae.width,ae.height,ae.depth,0,Se,Be,ae.data);else if(_.isData3DTexture)L?(he&&t.texStorage3D(i.TEXTURE_3D,Te,Pe,ae.width,ae.height,ae.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,Be,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ae.width,ae.height,ae.depth,0,Se,Be,ae.data);else if(_.isFramebufferTexture){if(he)if(L)t.texStorage2D(i.TEXTURE_2D,Te,Pe,ae.width,ae.height);else{let le=ae.width,ee=ae.height;for(let Ce=0;Ce<Te;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Pe,le,ee,0,Se,Be,null),le>>=1,ee>>=1}}else if(Ge.length>0){if(L&&he){let le=Oe(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Te,Pe,le.width,le.height)}for(let le=0,ee=Ge.length;le<ee;le++)ve=Ge[le],L?ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se,Be,ve):t.texImage2D(i.TEXTURE_2D,le,Pe,Se,Be,ve);_.generateMipmaps=!1}else if(L){if(he){let le=Oe(ae);t.texStorage2D(i.TEXTURE_2D,Te,Pe,le.width,le.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Be,ae)}else t.texImage2D(i.TEXTURE_2D,0,Pe,Se,Be,ae);m(_)&&p(G),Re.__version=q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Z(b,_,F){if(_.image.length!==6)return;let G=Ze(b,_),ne=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+F);let q=n.get(ne);if(ne.version!==q.__version||G===!0){t.activeTexture(i.TEXTURE0+F);let Re=Qe.getPrimaries(Qe.workingColorSpace),pe=_.colorSpace===Yn?null:Qe.getPrimaries(_.colorSpace),we=_.colorSpace===Yn||Re===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ae=_.isCompressedTexture||_.image[0].isCompressedTexture,ae=_.image[0]&&_.image[0].isDataTexture,Se=[];for(let ee=0;ee<6;ee++)!Ae&&!ae?Se[ee]=x(_.image[ee],!0,s.maxCubemapSize):Se[ee]=ae?_.image[ee].image:_.image[ee],Se[ee]=Ue(_,Se[ee]);let Be=Se[0],Pe=r.convert(_.format,_.colorSpace),ve=r.convert(_.type),Ge=T(_.internalFormat,Pe,ve,_.colorSpace),L=_.isVideoTexture!==!0,he=q.__version===void 0||G===!0,ge=ne.dataReady,Te=I(_,Be);Fe(i.TEXTURE_CUBE_MAP,_);let le;if(Ae){L&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ge,Be.width,Be.height);for(let ee=0;ee<6;ee++){le=Se[ee].mipmaps;for(let Ce=0;Ce<le.length;Ce++){let He=le[Ce];_.format!==dn?Pe!==null?L?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,0,0,He.width,He.height,Pe,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,Ge,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,0,0,He.width,He.height,Pe,ve,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,Ge,He.width,He.height,0,Pe,ve,He.data)}}}else{if(le=_.mipmaps,L&&he){le.length>0&&Te++;let ee=Oe(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ge,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ae){L?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Se[ee].width,Se[ee].height,Pe,ve,Se[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ge,Se[ee].width,Se[ee].height,0,Pe,ve,Se[ee].data);for(let Ce=0;Ce<le.length;Ce++){let ct=le[Ce].image[ee].image;L?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,0,0,ct.width,ct.height,Pe,ve,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,Ge,ct.width,ct.height,0,Pe,ve,ct.data)}}else{L?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Pe,ve,Se[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ge,Pe,ve,Se[ee]);for(let Ce=0;Ce<le.length;Ce++){let He=le[Ce];L?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,0,0,Pe,ve,He.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,Ge,Pe,ve,He.image[ee])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),q.__version=ne.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function ue(b,_,F,G,ne,q){let Re=r.convert(F.format,F.colorSpace),pe=r.convert(F.type),we=T(F.internalFormat,Re,pe,F.colorSpace),Ae=n.get(_),ae=n.get(F);if(ae.__renderTarget=_,!Ae.__hasExternalTextures){let Se=Math.max(1,_.width>>q),Be=Math.max(1,_.height>>q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,q,we,Se,Be,_.depth,0,Re,pe,null):t.texImage2D(ne,q,we,Se,Be,0,Re,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Q(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,ne,ae.__webglTexture,0,de(_)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,ne,ae.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(b,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let G=_.depthTexture,ne=G&&G.isDepthTexture?G.type:null,q=M(_.stencilBuffer,ne),Re=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=de(_);Q(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,q,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,b)}else{let G=_.textures;for(let ne=0;ne<G.length;ne++){let q=G[ne],Re=r.convert(q.format,q.colorSpace),pe=r.convert(q.type),we=T(q.internalFormat,Re,pe,q.colorSpace),Ae=de(_);F&&Q(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,we,_.width,_.height):Q(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,we,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,we,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(_.depthTexture);G.__renderTarget=_,(!G.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);let ne=G.__webglTexture,q=de(_);if(_.depthTexture.format===gs)Q(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(_.depthTexture.format===Ns)Q(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ve(b){let _=n.get(b),F=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let G=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),G){let ne=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,G.removeEventListener("dispose",ne)};G.addEventListener("dispose",ne),_.__depthDisposeCallback=ne}_.__boundDepthTexture=G}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let G=b.texture.mipmaps;G&&G.length>0?xe(_.__webglFramebuffer[0],b):xe(_.__webglFramebuffer,b)}else if(F){_.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[G]),_.__webglDepthbuffer[G]===void 0)_.__webglDepthbuffer[G]=i.createRenderbuffer(),fe(_.__webglDepthbuffer[G],b,!1);else{let ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,q)}}else{let G=b.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),fe(_.__webglDepthbuffer,b,!1);else{let ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(b,_,F){let G=n.get(b);_!==void 0&&ue(G.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ve(b)}function A(b){let _=b.texture,F=n.get(b),G=n.get(_);b.addEventListener("dispose",E);let ne=b.textures,q=b.isWebGLCubeRenderTarget===!0,Re=ne.length>1;if(Re||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=_.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[pe]=[];for(let we=0;we<_.mipmaps.length;we++)F.__webglFramebuffer[pe][we]=i.createFramebuffer()}else F.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let pe=0;pe<_.mipmaps.length;pe++)F.__webglFramebuffer[pe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Re)for(let pe=0,we=ne.length;pe<we;pe++){let Ae=n.get(ne[pe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&Q(b)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let pe=0;pe<ne.length;pe++){let we=ne[pe];F.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[pe]);let Ae=r.convert(we.format,we.colorSpace),ae=r.convert(we.type),Se=T(we.internalFormat,Ae,ae,we.colorSpace,b.isXRRenderTarget===!0),Be=de(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,F.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(F.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,_);for(let pe=0;pe<6;pe++)if(_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)ue(F.__webglFramebuffer[pe][we],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,we);else ue(F.__webglFramebuffer[pe],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let pe=0,we=ne.length;pe<we;pe++){let Ae=ne[pe],ae=n.get(Ae),Se=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Se=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ae.__webglTexture),Fe(Se,Ae),ue(F.__webglFramebuffer,b,Ae,i.COLOR_ATTACHMENT0+pe,Se,0),m(Ae)&&p(Se)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(pe=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,G.__webglTexture),Fe(pe,_),_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)ue(F.__webglFramebuffer[we],b,_,i.COLOR_ATTACHMENT0,pe,we);else ue(F.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,pe,0);m(_)&&p(pe),t.unbindTexture()}b.depthBuffer&&Ve(b)}function te(b){let _=b.textures;for(let F=0,G=_.length;F<G;F++){let ne=_[F];if(m(ne)){let q=w(b),Re=n.get(ne).__webglTexture;t.bindTexture(q,Re),p(q),t.unbindTexture()}}}let $=[],J=[];function K(b){if(b.samples>0){if(Q(b)===!1){let _=b.textures,F=b.width,G=b.height,ne=i.COLOR_BUFFER_BIT,q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(b),pe=_.length>1;if(pe)for(let Ae=0;Ae<_.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let we=b.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ae=0;Ae<_.length;Ae++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);let ae=n.get(_[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,F,G,0,0,F,G,ne,i.NEAREST),c===!0&&($.length=0,J.length=0,$.push(i.COLOR_ATTACHMENT0+Ae),b.depthBuffer&&b.resolveDepthBuffer===!1&&($.push(q),J.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ae=0;Ae<_.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);let ae=n.get(_[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function de(b){return Math.min(s.maxSamples,b.samples)}function Q(b){let _=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function se(b){let _=o.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function Ue(b,_){let F=b.colorSpace,G=b.format,ne=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==Li&&F!==Yn&&(Qe.getTransfer(F)===st?(G!==dn||ne!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function Oe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=ze,this.setupRenderTarget=A,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Q}function wp(i,e){function t(n,s=Yn){let r,o=Qe.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ja)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ka)return i.BYTE;if(n===$a)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ds)return i.HALF_FLOAT;if(n===e5)return i.ALPHA;if(n===t5)return i.RGB;if(n===dn)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Ur)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===n5)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Or||n===Br)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===_o||n===xo||n===yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===Mo)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bo||n===To||n===Eo||n===wo||n===Ao||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do||n===Uo||n===No||n===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===No)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Bo||n===zo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ko||n===Vo||n===Ho||n===Wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ap=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cp=`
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

}`,E5=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:Ap,fragmentShader:Cp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w5=class extends wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new E5,p={},w=t.getContextAttributes(),T=null,M=null,I=[],P=[],E=new ie,R=null,S=new qt;S.viewport=new ut;let v=new qt;v.viewport=new ut;let C=[S,v],O=new K0,V=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=I[B];return Z===void 0&&(Z=new Es,I[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=I[B];return Z===void 0&&(Z=new Es,I[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=I[B];return Z===void 0&&(Z=new Es,I[B]=Z),Z.getHandSpace()};function X(B){let Z=P.indexOf(B.inputSource);if(Z===-1)return;let ue=I[Z];ue!==void 0&&(ue.update(B.inputSource,B.frame,l||o),ue.dispatchEvent({type:B.type,data:B.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let B=0;B<I.length;B++){let Z=P[B];Z!==null&&(P[B]=null,I[B].disconnect(Z))}V=null,Y=null,m.reset();for(let B in p)delete p[B];e.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,fe=null,xe=null;w.depth&&(xe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=w.stencil?Ns:gs,fe=w.stencil?Us:Rn);let Ve={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new un(d.textureWidth,d.textureHeight,{format:dn,type:rn,depthTexture:new Ni(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new un(f.framebufferWidth,f.framebufferHeight,{format:dn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(B){for(let Z=0;Z<B.removed.length;Z++){let ue=B.removed[Z],fe=P.indexOf(ue);fe>=0&&(P[fe]=null,I[fe].disconnect(ue))}for(let Z=0;Z<B.added.length;Z++){let ue=B.added[Z],fe=P.indexOf(ue);if(fe===-1){for(let Ve=0;Ve<I.length;Ve++)if(Ve>=P.length){P.push(ue),fe=Ve;break}else if(P[Ve]===null){P[Ve]=ue,fe=Ve;break}if(fe===-1)break}let xe=I[fe];xe&&xe.connect(ue)}}let k=new D,re=new D;function me(B,Z,ue){k.setFromMatrixPosition(Z.matrixWorld),re.setFromMatrixPosition(ue.matrixWorld);let fe=k.distanceTo(re),xe=Z.projectionMatrix.elements,Ve=ue.projectionMatrix.elements,ze=xe[14]/(xe[10]-1),A=xe[14]/(xe[10]+1),te=(xe[9]+1)/xe[5],$=(xe[9]-1)/xe[5],J=(xe[8]-1)/xe[0],K=(Ve[8]+1)/Ve[0],de=ze*J,Q=ze*K,se=fe/(-J+K),Ue=se*-J;if(Z.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ue),B.translateZ(se),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),xe[10]===-1)B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Oe=ze+se,b=A+se,_=de-Ue,F=Q+(fe-Ue),G=te*A/b*Oe,ne=$*A/b*Oe;B.projectionMatrix.makePerspective(_,F,G,ne,Oe,b),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ye(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Z=B.near,ue=B.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),O.near=v.near=S.near=Z,O.far=v.far=S.far=ue,(V!==O.near||Y!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,Y=O.far),O.layers.mask=B.layers.mask|6,S.layers.mask=O.layers.mask&3,v.layers.mask=O.layers.mask&5;let fe=B.parent,xe=O.cameras;ye(O,fe);for(let Ve=0;Ve<xe.length;Ve++)ye(xe[Ve],fe);xe.length===2?me(O,S,v):O.projectionMatrix.copy(S.projectionMatrix),Fe(B,O,fe)};function Fe(B,Z,ue){ue===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(ue.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=_s*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(B){return p[B]};let Ze=null;function $e(B,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let fe=!1;ue.length!==O.cameras.length&&(O.cameras.length=0,fe=!0);for(let A=0;A<ue.length;A++){let te=ue[A],$=null;if(f!==null)$=f.getViewport(te);else{let K=u.getViewSubImage(d,te);$=K.viewport,A===0&&(e.setRenderTargetTextures(M,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(M))}let J=C[A];J===void 0&&(J=new qt,J.layers.enable(A),J.viewport=new ut,C[A]=J),J.matrix.fromArray(te.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(te.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set($.x,$.y,$.width,$.height),A===0&&(O.matrix.copy(J.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),fe===!0&&O.cameras.push(J)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let A=u.getDepthInformation(ue[0]);A&&A.isValid&&A.texture&&m.init(A,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let A=0;A<ue.length;A++){let te=ue[A].camera;if(te){let $=p[te];$||($=new xr,p[te]=$);let J=u.getCameraImage(te);$.sourceTexture=J}}}}for(let ue=0;ue<I.length;ue++){let fe=P[ue],xe=I[ue];fe!==null&&xe!==void 0&&xe.update(fe,Z,l||o)}Ze&&Ze(B,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let je=new Gc;je.setAnimationLoop($e),this.setAnimationLoop=function(B){Ze=B},this.dispose=function(){}}},Yi=new vn,Rp=new ht;function Pp(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,l5(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,T,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ut&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ut&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),T=w.envMap,M=w.envMapRotation;T&&(m.envMap.value=T,Yi.copy(M),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(Yi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ip(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,T){let M=T.program;n.uniformBlockBinding(w,M)}function l(w,T){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));let I=T.program;n.updateUBOMapping(w,I);let P=e.render.frame;r[w.id]!==P&&(d(w),r[w.id]=P)}function h(w){let T=u();w.__bindingPointIndex=T;let M=i.createBuffer(),I=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,M),M}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let T=s[w.id],M=w.uniforms,I=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let P=0,E=M.length;P<E;P++){let R=Array.isArray(M[P])?M[P]:[M[P]];for(let S=0,v=R.length;S<v;S++){let C=R[S];if(f(C,P,S,I)===!0){let O=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],Y=0;for(let X=0;X<V.length;X++){let z=V[X],j=x(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+Y,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,Y),Y+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,T,M,I){let P=w.value,E=T+"_"+M;if(I[E]===void 0)return typeof P=="number"||typeof P=="boolean"?I[E]=P:I[E]=P.clone(),!0;{let R=I[E];if(typeof P=="number"||typeof P=="boolean"){if(R!==P)return I[E]=P,!0}else if(R.equals(P)===!1)return R.copy(P),!0}return!1}function g(w){let T=w.uniforms,M=0,I=16;for(let E=0,R=T.length;E<R;E++){let S=Array.isArray(T[E])?T[E]:[T[E]];for(let v=0,C=S.length;v<C;v++){let O=S[v],V=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,X=V.length;Y<X;Y++){let z=V[Y],j=x(z),k=M%I,re=k%j.boundary,me=k+re;M+=re,me!==0&&I-me<j.storage&&(M+=I-me),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=j.storage}}}let P=M%I;return P>0&&(M+=I-P),w.__size=M,w.__cache={},this}function x(w){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function m(w){let T=w.target;T.removeEventListener("dispose",m);let M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Zo=class{constructor(e={}){let{canvas:t=uc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,I=!1;this._outputColorSpace=tn;let P=0,E=0,R=null,S=-1,v=null,C=new ut,O=new ut,V=null,Y=new Xe(0),X=0,z=t.width,j=t.height,k=1,re=null,me=null,ye=new ut(0,0,z,j),Fe=new ut(0,0,z,j),Ze=!1,$e=new hi,je=!1,B=!1,Z=new ht,ue=new D,fe=new ut,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ze(){return R===null?k:1}let A=n;function te(y,U){return t.getContext(y,U)}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",le,!1),A===null){let U="webgl2";if(A=te(U,y),A===null)throw te(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let $,J,K,de,Q,se,Ue,Oe,b,_,F,G,ne,q,Re,pe,we,Ae,ae,Se,Be,Pe,ve,Ge;function L(){$=new Jf(A),$.init(),Pe=new wp(A,$),J=new Hf(A,$,e,Pe),K=new Tp(A,$),J.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),de=new jf(A),Q=new up,se=new Ep(A,$,K,Q,J,Pe,de),Ue=new Gf(M),Oe=new Zf(M),b=new iu(A),ve=new kf(A,b),_=new Kf(A,b,de,ve),F=new e1(A,_,b,de),ae=new Qf(A,J,se),pe=new Wf(Q),G=new hp(M,Ue,Oe,$,J,ve,pe),ne=new Pp(M,Q),q=new fp,Re=new yp($),Ae=new zf(M,Ue,Oe,K,F,f,c),we=new Sp(M,F,J),Ge=new Ip(A,de,J,K),Se=new Vf(A,$,de),Be=new $f(A,$,de),de.programs=G.programs,M.capabilities=J,M.extensions=$,M.properties=Q,M.renderLists=q,M.shadowMap=we,M.state=K,M.info=de}L();let he=new w5(M,A);this.xr=he,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let y=$.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=$.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(y){y!==void 0&&(k=y,this.setSize(z,j,!1))},this.getSize=function(y){return y.set(z,j)},this.setSize=function(y,U,H=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=y,j=U,t.width=Math.floor(y*k),t.height=Math.floor(U*k),H===!0&&(t.style.width=y+"px",t.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(z*k,j*k).floor()},this.setDrawingBufferSize=function(y,U,H){z=y,j=U,k=H,t.width=Math.floor(y*H),t.height=Math.floor(U*H),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(C)},this.getViewport=function(y){return y.copy(ye)},this.setViewport=function(y,U,H,W){y.isVector4?ye.set(y.x,y.y,y.z,y.w):ye.set(y,U,H,W),K.viewport(C.copy(ye).multiplyScalar(k).round())},this.getScissor=function(y){return y.copy(Fe)},this.setScissor=function(y,U,H,W){y.isVector4?Fe.set(y.x,y.y,y.z,y.w):Fe.set(y,U,H,W),K.scissor(O.copy(Fe).multiplyScalar(k).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(y){K.setScissorTest(Ze=y)},this.setOpaqueSort=function(y){re=y},this.setTransparentSort=function(y){me=y},this.getClearColor=function(y){return y.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,H=!0){let W=0;if(y){let N=!1;if(R!==null){let ce=R.texture.format;N=ce===mo||ce===po||ce===fo}if(N){let ce=R.texture.type,Me=ce===rn||ce===Rn||ce===Ls||ce===Us||ce===ho||ce===uo,Ee=Ae.getClearColor(),be=Ae.getClearAlpha(),Ne=Ee.r,ke=Ee.g,Le=Ee.b;Me?(g[0]=Ne,g[1]=ke,g[2]=Le,g[3]=be,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=Ne,x[1]=ke,x[2]=Le,x[3]=be,A.clearBufferiv(A.COLOR,0,x))}else W|=A.COLOR_BUFFER_BIT}U&&(W|=A.DEPTH_BUFFER_BIT),H&&(W|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ae.dispose(),q.dispose(),Re.dispose(),Q.dispose(),Ue.dispose(),Oe.dispose(),F.dispose(),ve.dispose(),Ge.dispose(),G.dispose(),he.dispose(),he.removeEventListener("sessionstart",Tn),he.removeEventListener("sessionend",X5),Si.stop()};function ge(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let y=de.autoReset,U=we.enabled,H=we.autoUpdate,W=we.needsUpdate,N=we.type;L(),de.autoReset=y,we.enabled=U,we.autoUpdate=H,we.needsUpdate=W,we.type=N}function le(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ee(y){let U=y.target;U.removeEventListener("dispose",ee),Ce(U)}function Ce(y){He(y),Q.remove(y)}function He(y){let U=Q.get(y).programs;U!==void 0&&(U.forEach(function(H){G.releaseProgram(H)}),y.isShaderMaterial&&G.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,H,W,N,ce){U===null&&(U=xe);let Me=N.isMesh&&N.matrixWorld.determinant()<0,Ee=Ih(y,U,H,W,N);K.setMaterial(W,Me);let be=H.index,Ne=1;if(W.wireframe===!0){if(be=_.getWireframeAttribute(H),be===void 0)return;Ne=2}let ke=H.drawRange,Le=H.attributes.position,Je=ke.start*Ne,rt=(ke.start+ke.count)*Ne;ce!==null&&(Je=Math.max(Je,ce.start*Ne),rt=Math.min(rt,(ce.start+ce.count)*Ne)),be!==null?(Je=Math.max(Je,0),rt=Math.min(rt,be.count)):Le!=null&&(Je=Math.max(Je,0),rt=Math.min(rt,Le.count));let vt=rt-Je;if(vt<0||vt===1/0)return;ve.setup(N,W,Ee,H,be);let dt,at=Se;if(be!==null&&(dt=b.get(be),at=Be,at.setIndex(dt)),N.isMesh)W.wireframe===!0?(K.setLineWidth(W.wireframeLinewidth*ze()),at.setMode(A.LINES)):at.setMode(A.TRIANGLES);else if(N.isLine){let De=W.linewidth;De===void 0&&(De=1),K.setLineWidth(De*ze()),N.isLineSegments?at.setMode(A.LINES):N.isLineLoop?at.setMode(A.LINE_LOOP):at.setMode(A.LINE_STRIP)}else N.isPoints?at.setMode(A.POINTS):N.isSprite&&at.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($.get("WEBGL_multi_draw"))at.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let De=N._multiDrawStarts,gt=N._multiDrawCounts,et=N._multiDrawCount,$t=be?b.get(be).bytesPerElement:1,ji=Q.get(W).currentProgram.getUniforms();for(let jt=0;jt<et;jt++)ji.setValue(A,"_gl_DrawID",jt),at.render(De[jt]/$t,gt[jt])}else if(N.isInstancedMesh)at.renderInstances(Je,vt,N.count);else if(H.isInstancedBufferGeometry){let De=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,gt=Math.min(H.instanceCount,De);at.renderInstances(Je,vt,gt)}else at.render(Je,vt)};function ct(y,U,H){y.transparent===!0&&y.side===Bt&&y.forceSinglePass===!1?(y.side=Ut,y.needsUpdate=!0,$r(y,U,H),y.side=yn,y.needsUpdate=!0,$r(y,U,H),y.side=Bt):$r(y,U,H)}this.compile=function(y,U,H=null){H===null&&(H=y),p=Re.get(H),p.init(U),T.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),y!==H&&y.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let W=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ce=N.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){let Ee=ce[Me];ct(Ee,H,N),W.add(Ee)}else ct(ce,H,N),W.add(ce)}),p=T.pop(),W},this.compileAsync=function(y,U,H=null){let W=this.compile(y,U,H);return new Promise(N=>{function ce(){if(W.forEach(function(Me){Q.get(Me).currentProgram.isReady()&&W.delete(Me)}),W.size===0){N(y);return}setTimeout(ce,10)}$.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let nt=null;function Nn(y){nt&&nt(y)}function Tn(){Si.stop()}function X5(){Si.start()}let Si=new Gc;Si.setAnimationLoop(Nn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(y){nt=y,he.setAnimationLoop(y),y===null?Si.stop():Si.start()},he.addEventListener("sessionstart",Tn),he.addEventListener("sessionend",X5),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(U),U=he.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,U,R),p=Re.get(y,T.length),p.init(U),T.push(p),Z.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$e.setFromProjectionMatrix(Z,_n,U.reversedDepth),B=this.localClippingEnabled,je=pe.init(this.clippingPlanes,B),m=q.get(y,w.length),m.init(),w.push(m),he.enabled===!0&&he.isPresenting===!0){let ce=M.xr.getDepthSensingMesh();ce!==null&&ra(ce,U,-1/0,M.sortObjects)}ra(y,U,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(re,me),Ve=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ve&&Ae.addToRenderList(m,y),this.info.render.frame++,je===!0&&pe.beginShadows();let H=p.state.shadowsArray;we.render(H,y,U),je===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let ce=U.cameras;if(N.length>0)for(let Me=0,Ee=ce.length;Me<Ee;Me++){let be=ce[Me];q5(W,N,y,be)}Ve&&Ae.render(y);for(let Me=0,Ee=ce.length;Me<Ee;Me++){let be=ce[Me];Y5(m,y,be,be.viewport)}}else N.length>0&&q5(W,N,y,U),Ve&&Ae.render(y),Y5(m,y,U);R!==null&&E===0&&(se.updateMultisampleRenderTarget(R),se.updateRenderTargetMipmap(R)),y.isScene===!0&&y.onAfterRender(M,y,U),ve.resetDefaultState(),S=-1,v=null,T.pop(),T.length>0?(p=T[T.length-1],je===!0&&pe.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ra(y,U,H,W){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||$e.intersectsSprite(y)){W&&fe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Z);let Me=F.update(y),Ee=y.material;Ee.visible&&m.push(y,Me,Ee,H,fe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||$e.intersectsObject(y))){let Me=F.update(y),Ee=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),fe.copy(y.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),fe.copy(Me.boundingSphere.center)),fe.applyMatrix4(y.matrixWorld).applyMatrix4(Z)),Array.isArray(Ee)){let be=Me.groups;for(let Ne=0,ke=be.length;Ne<ke;Ne++){let Le=be[Ne],Je=Ee[Le.materialIndex];Je&&Je.visible&&m.push(y,Me,Je,H,fe.z,Le)}}else Ee.visible&&m.push(y,Me,Ee,H,fe.z,null)}}let ce=y.children;for(let Me=0,Ee=ce.length;Me<Ee;Me++)ra(ce[Me],U,H,W)}function Y5(y,U,H,W){let N=y.opaque,ce=y.transmissive,Me=y.transparent;p.setupLightsView(H),je===!0&&pe.setGlobalState(M.clippingPlanes,H),W&&K.viewport(C.copy(W)),N.length>0&&Kr(N,U,H),ce.length>0&&Kr(ce,U,H),Me.length>0&&Kr(Me,U,H),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function q5(y,U,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new un(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Ds:rn,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let ce=p.state.transmissionRenderTarget[W.id],Me=W.viewport||C;ce.setSize(Me.z*M.transmissionResolutionScale,Me.w*M.transmissionResolutionScale);let Ee=M.getRenderTarget(),be=M.getActiveCubeFace(),Ne=M.getActiveMipmapLevel();M.setRenderTarget(ce),M.getClearColor(Y),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),Ve&&Ae.render(H);let ke=M.toneMapping;M.toneMapping=Xn;let Le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),je===!0&&pe.setGlobalState(M.clippingPlanes,W),Kr(y,H,W),se.updateMultisampleRenderTarget(ce),se.updateRenderTargetMipmap(ce),$.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let rt=0,vt=U.length;rt<vt;rt++){let dt=U[rt],at=dt.object,De=dt.geometry,gt=dt.material,et=dt.group;if(gt.side===Bt&&at.layers.test(W.layers)){let $t=gt.side;gt.side=Ut,gt.needsUpdate=!0,Z5(at,H,W,De,gt,et),gt.side=$t,gt.needsUpdate=!0,Je=!0}}Je===!0&&(se.updateMultisampleRenderTarget(ce),se.updateRenderTargetMipmap(ce))}M.setRenderTarget(Ee,be,Ne),M.setClearColor(Y,X),Le!==void 0&&(W.viewport=Le),M.toneMapping=ke}function Kr(y,U,H){let W=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ce=y.length;N<ce;N++){let Me=y[N],Ee=Me.object,be=Me.geometry,Ne=Me.group,ke=Me.material;ke.allowOverride===!0&&W!==null&&(ke=W),Ee.layers.test(H.layers)&&Z5(Ee,U,H,be,ke,Ne)}}function Z5(y,U,H,W,N,ce){y.onBeforeRender(M,U,H,W,N,ce),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(M,U,H,W,y,ce),N.transparent===!0&&N.side===Bt&&N.forceSinglePass===!1?(N.side=Ut,N.needsUpdate=!0,M.renderBufferDirect(H,U,W,N,y,ce),N.side=yn,N.needsUpdate=!0,M.renderBufferDirect(H,U,W,N,y,ce),N.side=Bt):M.renderBufferDirect(H,U,W,N,y,ce),y.onAfterRender(M,U,H,W,N,ce)}function $r(y,U,H){U.isScene!==!0&&(U=xe);let W=Q.get(y),N=p.state.lights,ce=p.state.shadowsArray,Me=N.state.version,Ee=G.getParameters(y,N.state,ce,U,H),be=G.getProgramCacheKey(Ee),Ne=W.programs;W.environment=y.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(y.isMeshStandardMaterial?Oe:Ue).get(y.envMap||W.environment),W.envMapRotation=W.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",ee),Ne=new Map,W.programs=Ne);let ke=Ne.get(be);if(ke!==void 0){if(W.currentProgram===ke&&W.lightsStateVersion===Me)return K5(y,Ee),ke}else Ee.uniforms=G.getUniforms(y),y.onBeforeCompile(Ee,M),ke=G.acquireProgram(Ee,be),Ne.set(be,ke),W.uniforms=Ee.uniforms;let Le=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Le.clippingPlanes=pe.uniform),K5(y,Ee),W.needsLights=Dh(y),W.lightsStateVersion=Me,W.needsLights&&(Le.ambientLightColor.value=N.state.ambient,Le.lightProbe.value=N.state.probe,Le.directionalLights.value=N.state.directional,Le.directionalLightShadows.value=N.state.directionalShadow,Le.spotLights.value=N.state.spot,Le.spotLightShadows.value=N.state.spotShadow,Le.rectAreaLights.value=N.state.rectArea,Le.ltc_1.value=N.state.rectAreaLTC1,Le.ltc_2.value=N.state.rectAreaLTC2,Le.pointLights.value=N.state.point,Le.pointLightShadows.value=N.state.pointShadow,Le.hemisphereLights.value=N.state.hemi,Le.directionalShadowMap.value=N.state.directionalShadowMap,Le.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Le.spotShadowMap.value=N.state.spotShadowMap,Le.spotLightMatrix.value=N.state.spotLightMatrix,Le.spotLightMap.value=N.state.spotLightMap,Le.pointShadowMap.value=N.state.pointShadowMap,Le.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=ke,W.uniformsList=null,ke}function J5(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=Bs.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function K5(y,U){let H=Q.get(y);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Ih(y,U,H,W,N){U.isScene!==!0&&(U=xe),se.resetTextureUnits();let ce=U.fog,Me=W.isMeshStandardMaterial?U.environment:null,Ee=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Li,be=(W.isMeshStandardMaterial?Oe:Ue).get(W.envMap||Me),Ne=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ke=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!H.morphAttributes.position,Je=!!H.morphAttributes.normal,rt=!!H.morphAttributes.color,vt=Xn;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(vt=M.toneMapping);let dt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,at=dt!==void 0?dt.length:0,De=Q.get(W),gt=p.state.lights;if(je===!0&&(B===!0||y!==v)){let Vt=y===v&&W.id===S;pe.setState(W,y,Vt)}let et=!1;W.version===De.__version?(De.needsLights&&De.lightsStateVersion!==gt.state.version||De.outputColorSpace!==Ee||N.isBatchedMesh&&De.batching===!1||!N.isBatchedMesh&&De.batching===!0||N.isBatchedMesh&&De.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&De.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&De.instancing===!1||!N.isInstancedMesh&&De.instancing===!0||N.isSkinnedMesh&&De.skinning===!1||!N.isSkinnedMesh&&De.skinning===!0||N.isInstancedMesh&&De.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&De.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&De.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&De.instancingMorph===!1&&N.morphTexture!==null||De.envMap!==be||W.fog===!0&&De.fog!==ce||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==pe.numPlanes||De.numIntersection!==pe.numIntersection)||De.vertexAlphas!==Ne||De.vertexTangents!==ke||De.morphTargets!==Le||De.morphNormals!==Je||De.morphColors!==rt||De.toneMapping!==vt||De.morphTargetsCount!==at)&&(et=!0):(et=!0,De.__version=W.version);let $t=De.currentProgram;et===!0&&($t=$r(W,U,N));let ji=!1,jt=!1,Gs=!1,_t=$t.getUniforms(),on=De.uniforms;if(K.useProgram($t.program)&&(ji=!0,jt=!0,Gs=!0),W.id!==S&&(S=W.id,jt=!0),ji||v!==y){K.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),_t.setValue(A,"projectionMatrix",y.projectionMatrix),_t.setValue(A,"viewMatrix",y.matrixWorldInverse);let Yt=_t.map.cameraPosition;Yt!==void 0&&Yt.setValue(A,ue.setFromMatrixPosition(y.matrixWorld)),J.logarithmicDepthBuffer&&_t.setValue(A,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_t.setValue(A,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,jt=!0,Gs=!0)}if(N.isSkinnedMesh){_t.setOptional(A,N,"bindMatrix"),_t.setOptional(A,N,"bindMatrixInverse");let Vt=N.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),_t.setValue(A,"boneTexture",Vt.boneTexture,se))}N.isBatchedMesh&&(_t.setOptional(A,N,"batchingTexture"),_t.setValue(A,"batchingTexture",N._matricesTexture,se),_t.setOptional(A,N,"batchingIdTexture"),_t.setValue(A,"batchingIdTexture",N._indirectTexture,se),_t.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null&&_t.setValue(A,"batchingColorTexture",N._colorsTexture,se));let an=H.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&ae.update(N,H,$t),(jt||De.receiveShadow!==N.receiveShadow)&&(De.receiveShadow=N.receiveShadow,_t.setValue(A,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(on.envMap.value=be,on.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(on.envMapIntensity.value=U.environmentIntensity),jt&&(_t.setValue(A,"toneMappingExposure",M.toneMappingExposure),De.needsLights&&Lh(on,Gs),ce&&W.fog===!0&&ne.refreshFogUniforms(on,ce),ne.refreshMaterialUniforms(on,W,k,j,p.state.transmissionRenderTarget[y.id]),Bs.upload(A,J5(De),on,se)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Bs.upload(A,J5(De),on,se),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_t.setValue(A,"center",N.center),_t.setValue(A,"modelViewMatrix",N.modelViewMatrix),_t.setValue(A,"normalMatrix",N.normalMatrix),_t.setValue(A,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Vt=W.uniformsGroups;for(let Yt=0,oa=Vt.length;Yt<oa;Yt++){let bi=Vt[Yt];Ge.update(bi,$t),Ge.bind(bi,$t)}}return $t}function Lh(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function Dh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(y,U,H){let W=Q.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Q.get(y.texture).__webglTexture=U,Q.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:H,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let H=Q.get(y);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};let Uh=A.createFramebuffer();this.setRenderTarget=function(y,U=0,H=0){R=y,P=U,E=H;let W=!0,N=null,ce=!1,Me=!1;if(y){let be=Q.get(y);if(be.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(A.FRAMEBUFFER,null),W=!1;else if(be.__webglFramebuffer===void 0)se.setupRenderTarget(y);else if(be.__hasExternalTextures)se.rebindTextures(y,Q.get(y.texture).__webglTexture,Q.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Le=y.depthTexture;if(be.__boundDepthTexture!==Le){if(Le!==null&&Q.has(Le)&&(y.width!==Le.image.width||y.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(y)}}let Ne=y.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Me=!0);let ke=Q.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?N=ke[U][H]:N=ke[U],ce=!0):y.samples>0&&se.useMultisampledRTT(y)===!1?N=Q.get(y).__webglMultisampledFramebuffer:Array.isArray(ke)?N=ke[H]:N=ke,C.copy(y.viewport),O.copy(y.scissor),V=y.scissorTest}else C.copy(ye).multiplyScalar(k).floor(),O.copy(Fe).multiplyScalar(k).floor(),V=Ze;if(H!==0&&(N=Uh),K.bindFramebuffer(A.FRAMEBUFFER,N)&&W&&K.drawBuffers(y,N),K.viewport(C),K.scissor(O),K.setScissorTest(V),ce){let be=Q.get(y.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,H)}else if(Me){let be=U;for(let Ne=0;Ne<y.textures.length;Ne++){let ke=Q.get(y.textures[Ne]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ne,ke.__webglTexture,H,be)}}else if(y!==null&&H!==0){let be=Q.get(y.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,be.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(y,U,H,W,N,ce,Me,Ee=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Q.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be){K.bindFramebuffer(A.FRAMEBUFFER,be);try{let Ne=y.textures[Ee],ke=Ne.format,Le=Ne.type;if(!J.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-W&&H>=0&&H<=y.height-N&&(y.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ee),A.readPixels(U,H,W,N,Pe.convert(ke),Pe.convert(Le),ce))}finally{let Ne=R!==null?Q.get(R).__webglFramebuffer:null;K.bindFramebuffer(A.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(y,U,H,W,N,ce,Me,Ee=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Q.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be)if(U>=0&&U<=y.width-W&&H>=0&&H<=y.height-N){K.bindFramebuffer(A.FRAMEBUFFER,be);let Ne=y.textures[Ee],ke=Ne.format,Le=Ne.type;if(!J.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Je),A.bufferData(A.PIXEL_PACK_BUFFER,ce.byteLength,A.STREAM_READ),y.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ee),A.readPixels(U,H,W,N,Pe.convert(ke),Pe.convert(Le),0);let rt=R!==null?Q.get(R).__webglFramebuffer:null;K.bindFramebuffer(A.FRAMEBUFFER,rt);let vt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await dc(A,vt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Je),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ce),A.deleteBuffer(Je),A.deleteSync(vt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,H=0){let W=Math.pow(2,-H),N=Math.floor(y.image.width*W),ce=Math.floor(y.image.height*W),Me=U!==null?U.x:0,Ee=U!==null?U.y:0;se.setTexture2D(y,0),A.copyTexSubImage2D(A.TEXTURE_2D,H,0,0,Me,Ee,N,ce),K.unbindTexture()};let Nh=A.createFramebuffer(),Fh=A.createFramebuffer();this.copyTextureToTexture=function(y,U,H=null,W=null,N=0,ce=null){ce===null&&(N!==0?(xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=N,N=0):ce=0);let Me,Ee,be,Ne,ke,Le,Je,rt,vt,dt=y.isCompressedTexture?y.mipmaps[ce]:y.image;if(H!==null)Me=H.max.x-H.min.x,Ee=H.max.y-H.min.y,be=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,ke=H.min.y,Le=H.isBox3?H.min.z:0;else{let an=Math.pow(2,-N);Me=Math.floor(dt.width*an),Ee=Math.floor(dt.height*an),y.isDataArrayTexture?be=dt.depth:y.isData3DTexture?be=Math.floor(dt.depth*an):be=1,Ne=0,ke=0,Le=0}W!==null?(Je=W.x,rt=W.y,vt=W.z):(Je=0,rt=0,vt=0);let at=Pe.convert(U.format),De=Pe.convert(U.type),gt;U.isData3DTexture?(se.setTexture3D(U,0),gt=A.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(se.setTexture2DArray(U,0),gt=A.TEXTURE_2D_ARRAY):(se.setTexture2D(U,0),gt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);let et=A.getParameter(A.UNPACK_ROW_LENGTH),$t=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ji=A.getParameter(A.UNPACK_SKIP_PIXELS),jt=A.getParameter(A.UNPACK_SKIP_ROWS),Gs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,dt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,dt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ne),A.pixelStorei(A.UNPACK_SKIP_ROWS,ke),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Le);let _t=y.isDataArrayTexture||y.isData3DTexture,on=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let an=Q.get(y),Vt=Q.get(U),Yt=Q.get(an.__renderTarget),oa=Q.get(Vt.__renderTarget);K.bindFramebuffer(A.READ_FRAMEBUFFER,Yt.__webglFramebuffer),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,oa.__webglFramebuffer);for(let bi=0;bi<be;bi++)_t&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Q.get(y).__webglTexture,N,Le+bi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Q.get(U).__webglTexture,ce,vt+bi)),A.blitFramebuffer(Ne,ke,Me,Ee,Je,rt,Me,Ee,A.DEPTH_BUFFER_BIT,A.NEAREST);K.bindFramebuffer(A.READ_FRAMEBUFFER,null),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||Q.has(y)){let an=Q.get(y),Vt=Q.get(U);K.bindFramebuffer(A.READ_FRAMEBUFFER,Nh),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,Fh);for(let Yt=0;Yt<be;Yt++)_t?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,an.__webglTexture,N,Le+Yt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,an.__webglTexture,N),on?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Vt.__webglTexture,ce,vt+Yt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Vt.__webglTexture,ce),N!==0?A.blitFramebuffer(Ne,ke,Me,Ee,Je,rt,Me,Ee,A.COLOR_BUFFER_BIT,A.NEAREST):on?A.copyTexSubImage3D(gt,ce,Je,rt,vt+Yt,Ne,ke,Me,Ee):A.copyTexSubImage2D(gt,ce,Je,rt,Ne,ke,Me,Ee);K.bindFramebuffer(A.READ_FRAMEBUFFER,null),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else on?y.isDataTexture||y.isData3DTexture?A.texSubImage3D(gt,ce,Je,rt,vt,Me,Ee,be,at,De,dt.data):U.isCompressedArrayTexture?A.compressedTexSubImage3D(gt,ce,Je,rt,vt,Me,Ee,be,at,dt.data):A.texSubImage3D(gt,ce,Je,rt,vt,Me,Ee,be,at,De,dt):y.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ce,Je,rt,Me,Ee,at,De,dt.data):y.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ce,Je,rt,dt.width,dt.height,at,dt.data):A.texSubImage2D(A.TEXTURE_2D,ce,Je,rt,Me,Ee,at,De,dt);A.pixelStorei(A.UNPACK_ROW_LENGTH,et),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,$t),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ji),A.pixelStorei(A.UNPACK_SKIP_ROWS,jt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Gs),ce===0&&U.generateMipmaps&&A.generateMipmap(gt),K.unbindTexture()},this.initRenderTarget=function(y){Q.get(y).__webglFramebuffer===void 0&&se.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?se.setTextureCube(y,0):y.isData3DTexture?se.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?se.setTexture2DArray(y,0):se.setTexture2D(y,0),K.unbindTexture()},this.resetState=function(){P=0,E=0,R=null,K.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Jc={type:"change"},R5={type:"start"},$c={type:"end"},Ko=new Di,Kc=new cn,Lp=Math.cos(70*mi.DEG2RAD),At=new D,Kt=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},C5=1e-6,$o=class extends Ir{constructor(e,t=null){super(e,t),this.state=ot.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fi.ROTATE,MIDDLE:fi.DOLLY,RIGHT:fi.PAN},this.touches={ONE:pi.ROTATE,TWO:pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new hn,this._lastTargetPosition=new D,this._quat=new hn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ps,this._sphericalDelta=new Ps,this._scale=1,this._panOffset=new D,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new D,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Up.bind(this),this._onPointerDown=Dp.bind(this),this._onPointerUp=Np.bind(this),this._onContextMenu=Hp.bind(this),this._onMouseWheel=Bp.bind(this),this._onKeyDown=zp.bind(this),this._onTouchStart=kp.bind(this),this._onTouchMove=Vp.bind(this),this._onMouseDown=Fp.bind(this),this._onMouseMove=Op.bind(this),this._interceptControlDown=Wp.bind(this),this._interceptControlUp=Gp.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jc),this.update(),this.state=ot.NONE}update(e=null){let t=this.object.position;At.copy(t).sub(this.target),At.applyQuaternion(this._quat),this._spherical.setFromVector3(At),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Kt:n>Math.PI&&(n-=Kt),s<-Math.PI?s+=Kt:s>Math.PI&&(s-=Kt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(At.setFromSpherical(this._spherical),At.applyQuaternion(this._quatInverse),t.copy(this.target).add(At),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=At.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=At.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ko.origin.copy(this.object.position),Ko.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ko.direction))<Lp?this.object.lookAt(this.target):(Kc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ko.intersectPlane(Kc,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>C5||8*(1-this._lastQuaternion.dot(this.object.quaternion))>C5||this._lastTargetPosition.distanceToSquared(this.target)>C5?(this.dispatchEvent(Jc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kt/60*this.autoRotateSpeed*e:Kt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){At.setFromMatrixColumn(t,0),At.multiplyScalar(-e),this._panOffset.add(At)}_panUp(e,t){this.screenSpacePanning===!0?At.setFromMatrixColumn(t,1):(At.setFromMatrixColumn(t,0),At.crossVectors(this.object.up,At)),At.multiplyScalar(e),this._panOffset.add(At)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;At.copy(s).sub(this.target);let r=At.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Dp(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Up(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Np(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($c),this.state=ot.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Fp(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ot.DOLLY;break;case fi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ot.ROTATE}break;case fi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(R5)}function Op(i){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bp(i){this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE||(i.preventDefault(),this.dispatchEvent(R5),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent($c))}function zp(i){this.enabled!==!1&&this._handleKeyDown(i)}function kp(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case pi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ot.TOUCH_ROTATE;break;case pi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ot.TOUCH_DOLLY_PAN;break;case pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(R5)}function Vp(i){switch(this._trackPointer(i),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ot.NONE}}function Hp(i){this.enabled!==!1&&i.preventDefault()}function Wp(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gp(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var gi={plates:[{node:"PHOTO_FOUR_MIRROR_BOARD",m:[[1,0,0,2250],[0,7549790126404332e-23,1,514.986572265625],[0,-1,7549790126404332e-23,600],[0,0,0,1]],lo:[0,0,-12],hi:[400,600,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575]]},{node:"PHOTO_SPEC_LIFT_BOARD",m:[[7549790126404332e-23,-7549790126404332e-23,-1,1825],[1,-14610056261045272e-31,7549790126404332e-23,878.5],[-716093850883226e-29,-1,7549790126404332e-23,650],[0,0,0,1]],lo:[0,0,-12],hi:[110,220,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200]]},{node:"PUMP_LOW_BOARD",m:[[1,0,0,1137.5],[0,7549790126404332e-23,1,73.73657989501953],[0,-1,7549790126404332e-23,275],[0,0,0,1]],lo:[0,0,-12],hi:[275,275,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[50,25],[50,50],[50,100],[50,125],[50,150],[50,175],[50,200],[50,250],[50,275],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[225,25],[225,50],[225,100],[225,125],[225,150],[225,175],[225,200],[225,250],[225,275],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250]]},{node:"PHOTO_SPEC_BOARD",m:[[1,0,0,1110],[0,1,0,695],[0,0,1,430],[0,0,0,1]],lo:[-120,0,-12],hi:[590,905,0],holes:[[575,25],[550,25],[525,25],[500,25],[475,25],[450,25],[425,25],[400,25],[375,25],[350,25],[325,25],[300,25],[275,25],[250,25],[225,25],[200,25],[175,25],[150,25],[125,25],[100,25],[75,25],[50,25],[25,25],[575,50],[550,50],[525,50],[500,50],[475,50],[450,50],[425,50],[400,50],[375,50],[350,50],[325,50],[300,50],[275,50],[250,50],[225,50],[200,50],[175,50],[150,50],[125,50],[100,50],[75,50],[50,50],[25,50],[575,75],[550,75],[525,75],[500,75],[475,75],[450,75],[425,75],[400,75],[375,75],[350,75],[325,75],[300,75],[275,75],[250,75],[225,75],[200,75],[175,75],[150,75],[125,75],[100,75],[75,75],[50,75],[25,75],[575,100],[550,100],[525,100],[500,100],[475,100],[450,100],[425,100],[400,100],[375,100],[350,100],[325,100],[300,100],[275,100],[250,100],[225,100],[200,100],[175,100],[150,100],[125,100],[100,100],[75,100],[50,100],[25,100],[575,125],[550,125],[525,125],[500,125],[475,125],[450,125],[425,125],[400,125],[375,125],[350,125],[325,125],[300,125],[275,125],[250,125],[225,125],[200,125],[175,125],[150,125],[125,125],[100,125],[75,125],[50,125],[25,125],[575,150],[550,150],[525,150],[500,150],[475,150],[450,150],[425,150],[400,150],[375,150],[350,150],[325,150],[300,150],[275,150],[250,150],[225,150],[200,150],[175,150],[150,150],[125,150],[100,150],[75,150],[50,150],[25,150],[575,175],[550,175],[525,175],[500,175],[475,175],[450,175],[425,175],[400,175],[375,175],[350,175],[325,175],[300,175],[275,175],[250,175],[225,175],[200,175],[175,175],[150,175],[125,175],[100,175],[75,175],[50,175],[25,175],[575,200],[550,200],[525,200],[500,200],[475,200],[450,200],[425,200],[400,200],[375,200],[350,200],[325,200],[300,200],[275,200],[250,200],[225,200],[200,200],[175,200],[150,200],[125,200],[100,200],[75,200],[50,200],[25,200],[575,225],[550,225],[525,225],[500,225],[475,225],[450,225],[425,225],[400,225],[375,225],[350,225],[325,225],[300,225],[275,225],[250,225],[225,225],[200,225],[175,225],[150,225],[125,225],[100,225],[75,225],[50,225],[25,225],[575,250],[550,250],[525,250],[500,250],[475,250],[450,250],[425,250],[400,250],[375,250],[350,250],[325,250],[300,250],[275,250],[250,250],[225,250],[200,250],[175,250],[150,250],[125,250],[100,250],[75,250],[50,250],[25,250],[575,275],[550,275],[525,275],[500,275],[475,275],[450,275],[425,275],[400,275],[375,275],[350,275],[325,275],[300,275],[275,275],[250,275],[225,275],[200,275],[175,275],[150,275],[125,275],[100,275],[75,275],[50,275],[25,275],[575,300],[550,300],[525,300],[500,300],[475,300],[450,300],[425,300],[400,300],[375,300],[350,300],[325,300],[300,300],[275,300],[250,300],[225,300],[200,300],[175,300],[150,300],[125,300],[100,300],[75,300],[50,300],[25,300],[575,325],[550,325],[525,325],[500,325],[475,325],[450,325],[425,325],[400,325],[375,325],[350,325],[325,325],[300,325],[275,325],[250,325],[225,325],[200,325],[175,325],[150,325],[125,325],[100,325],[75,325],[50,325],[25,325],[575,350],[550,350],[525,350],[500,350],[475,350],[450,350],[425,350],[400,350],[375,350],[350,350],[325,350],[300,350],[275,350],[250,350],[225,350],[200,350],[175,350],[150,350],[125,350],[100,350],[75,350],[50,350],[25,350],[575,375],[550,375],[525,375],[500,375],[475,375],[450,375],[425,375],[400,375],[375,375],[350,375],[325,375],[300,375],[275,375],[250,375],[225,375],[200,375],[175,375],[150,375],[125,375],[100,375],[75,375],[50,375],[25,375],[575,400],[550,400],[525,400],[500,400],[475,400],[450,400],[425,400],[400,400],[375,400],[350,400],[325,400],[300,400],[275,400],[250,400],[225,400],[200,400],[175,400],[150,400],[125,400],[100,400],[75,400],[50,400],[25,400],[575,425],[550,425],[525,425],[500,425],[475,425],[450,425],[425,425],[400,425],[375,425],[350,425],[325,425],[300,425],[275,425],[250,425],[225,425],[200,425],[175,425],[150,425],[125,425],[100,425],[75,425],[50,425],[25,425],[575,450],[550,450],[525,450],[500,450],[475,450],[450,450],[425,450],[400,450],[375,450],[350,450],[325,450],[300,450],[275,450],[250,450],[225,450],[200,450],[175,450],[150,450],[125,450],[100,450],[75,450],[50,450],[25,450],[575,475],[550,475],[525,475],[500,475],[475,475],[450,475],[425,475],[400,475],[375,475],[350,475],[325,475],[300,475],[275,475],[250,475],[225,475],[200,475],[175,475],[150,475],[125,475],[100,475],[75,475],[50,475],[25,475],[575,500],[550,500],[525,500],[500,500],[475,500],[450,500],[425,500],[400,500],[375,500],[350,500],[325,500],[300,500],[275,500],[250,500],[225,500],[200,500],[175,500],[150,500],[125,500],[100,500],[75,500],[50,500],[25,500],[575,525],[550,525],[525,525],[500,525],[475,525],[450,525],[425,525],[400,525],[375,525],[350,525],[325,525],[300,525],[275,525],[250,525],[225,525],[200,525],[175,525],[150,525],[125,525],[100,525],[75,525],[50,525],[25,525],[575,550],[550,550],[525,550],[500,550],[475,550],[450,550],[425,550],[400,550],[375,550],[350,550],[325,550],[300,550],[275,550],[250,550],[225,550],[200,550],[175,550],[150,550],[125,550],[100,550],[75,550],[50,550],[25,550],[575,575],[550,575],[525,575],[500,575],[475,575],[450,575],[425,575],[400,575],[375,575],[350,575],[325,575],[300,575],[275,575],[250,575],[225,575],[200,575],[175,575],[150,575],[125,575],[100,575],[75,575],[50,575],[25,575],[575,600],[550,600],[525,600],[500,600],[475,600],[450,600],[425,600],[400,600],[375,600],[350,600],[325,600],[300,600],[275,600],[250,600],[225,600],[200,600],[175,600],[150,600],[125,600],[100,600],[75,600],[50,600],[25,600],[575,625],[550,625],[525,625],[500,625],[475,625],[450,625],[425,625],[400,625],[375,625],[350,625],[325,625],[300,625],[275,625],[250,625],[225,625],[200,625],[175,625],[150,625],[125,625],[100,625],[75,625],[50,625],[25,625],[575,650],[550,650],[525,650],[500,650],[475,650],[450,650],[425,650],[400,650],[375,650],[350,650],[325,650],[300,650],[275,650],[250,650],[225,650],[200,650],[175,650],[150,650],[125,650],[100,650],[75,650],[50,650],[25,650],[0,650],[-25,650],[-50,650],[-75,650],[-100,650],[575,675],[550,675],[525,675],[500,675],[475,675],[450,675],[425,675],[400,675],[375,675],[350,675],[325,675],[300,675],[275,675],[250,675],[225,675],[200,675],[175,675],[150,675],[125,675],[100,675],[75,675],[50,675],[25,675],[0,675],[-25,675],[-50,675],[-75,675],[-100,675],[575,700],[550,700],[525,700],[500,700],[475,700],[450,700],[425,700],[400,700],[375,700],[350,700],[325,700],[300,700],[275,700],[250,700],[225,700],[200,700],[175,700],[150,700],[125,700],[100,700],[75,700],[50,700],[25,700],[0,700],[-25,700],[-50,700],[-75,700],[-100,700],[575,725],[550,725],[525,725],[500,725],[475,725],[450,725],[425,725],[400,725],[375,725],[350,725],[325,725],[300,725],[275,725],[250,725],[225,725],[200,725],[175,725],[150,725],[125,725],[100,725],[75,725],[50,725],[25,725],[0,725],[-25,725],[-50,725],[-75,725],[-100,725],[575,750],[550,750],[525,750],[500,750],[475,750],[450,750],[425,750],[400,750],[375,750],[350,750],[325,750],[300,750],[275,750],[250,750],[225,750],[200,750],[175,750],[150,750],[125,750],[100,750],[75,750],[50,750],[25,750],[0,750],[-25,750],[-50,750],[-75,750],[-100,750],[575,775],[550,775],[525,775],[500,775],[475,775],[450,775],[425,775],[400,775],[375,775],[350,775],[325,775],[300,775],[275,775],[250,775],[225,775],[200,775],[175,775],[150,775],[125,775],[100,775],[75,775],[50,775],[25,775],[0,775],[-25,775],[-50,775],[-75,775],[-100,775],[575,800],[550,800],[525,800],[500,800],[475,800],[450,800],[425,800],[400,800],[375,800],[350,800],[325,800],[300,800],[275,800],[250,800],[225,800],[200,800],[175,800],[150,800],[125,800],[100,800],[75,800],[50,800],[25,800],[0,800],[-25,800],[-50,800],[-75,800],[-100,800],[575,825],[550,825],[525,825],[500,825],[475,825],[450,825],[425,825],[400,825],[375,825],[350,825],[325,825],[300,825],[275,825],[250,825],[225,825],[200,825],[175,825],[150,825],[125,825],[100,825],[75,825],[50,825],[25,825],[0,825],[-25,825],[-50,825],[-75,825],[-100,825],[575,850],[550,850],[525,850],[500,850],[475,850],[450,850],[425,850],[400,850],[375,850],[350,850],[325,850],[300,850],[275,850],[250,850],[225,850],[200,850],[175,850],[150,850],[125,850],[100,850],[75,850],[50,850],[25,850],[0,850],[-25,850],[-50,850],[-75,850],[-100,850],[575,875],[550,875],[525,875],[500,875],[475,875],[450,875],[425,875],[400,875],[375,875],[350,875],[325,875],[300,875],[275,875],[250,875],[225,875],[200,875],[175,875],[150,875],[125,875],[100,875],[75,875],[50,875],[25,875],[0,875],[-25,875],[-50,875],[-75,875],[-100,875],[575,900],[550,900],[525,900],[500,900],[475,900],[450,900],[425,900],[400,900],[375,900],[350,900],[325,900],[300,900],[275,900],[250,900],[225,900],[200,900],[175,900],[150,900],[125,900],[100,900],[75,900],[50,900],[25,900],[0,900],[-25,900],[-50,900],[-75,900],[-100,900]]},{node:"PHOTO_MAIN_BOARD",m:[[1,0,0,1700],[0,1,0,700],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[790,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[675,600],[675,625],[675,650],[675,675],[675,700],[675,725],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[700,600],[700,625],[700,650],[700,675],[700,700],[700,725],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[725,600],[725,625],[725,650],[725,675],[725,700],[725,725],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[750,600],[750,625],[750,650],[750,675],[750,700],[750,725],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[775,600],[775,625],[775,650],[775,675],[775,700],[775,725]]},{node:"NEW_UPPER_EXT_0",m:[[1,0,0,2490],[0,1,0,700],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[35,350,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350]]},{node:"NEW_UPPER_EXT_1",m:[[1,0,0,2490],[0,1,0,1050],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[110,650,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650]]},{node:"NEW_UPPER_EXT_2",m:[[1,0,0,1700],[0,1,0,1440],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[790,260,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250]]},{node:"CW_LIFT_BOARD",m:[[-1,-13512732489415614e-31,-15099580252808664e-23,2325.000244140625],[15099580252808664e-23,-7549790126404332e-23,-1,1860.013671875],[-10048592410634785e-30,-1,7549790126404332e-23,600],[0,0,0,1]],lo:[0,0,-12],hi:[400,600,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575]]},{node:"TABLE_CW_EXT_0",m:[[1,0,0,0],[0,1,0,1480],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[2340,595,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[800,25],[800,50],[800,75],[800,100],[800,125],[800,150],[800,175],[800,200],[800,225],[800,250],[800,275],[800,300],[800,325],[800,350],[800,375],[800,400],[800,425],[800,450],[800,475],[800,500],[800,525],[800,550],[800,575],[825,25],[825,50],[825,75],[825,100],[825,125],[825,150],[825,175],[825,200],[825,225],[825,250],[825,275],[825,300],[825,325],[825,350],[825,375],[825,400],[825,425],[825,450],[825,475],[825,500],[825,525],[825,550],[825,575],[850,25],[850,50],[850,75],[850,100],[850,125],[850,150],[850,175],[850,200],[850,225],[850,250],[850,275],[850,300],[850,325],[850,350],[850,375],[850,400],[850,425],[850,450],[850,475],[850,500],[850,525],[850,550],[850,575],[875,25],[875,50],[875,75],[875,100],[875,125],[875,150],[875,175],[875,200],[875,225],[875,250],[875,275],[875,300],[875,325],[875,350],[875,375],[875,400],[875,425],[875,450],[875,475],[875,500],[875,525],[875,550],[875,575],[900,25],[900,50],[900,75],[900,100],[900,125],[900,150],[900,175],[900,200],[900,225],[900,250],[900,275],[900,300],[900,325],[900,350],[900,375],[900,400],[900,425],[900,450],[900,475],[900,500],[900,525],[900,550],[900,575],[925,25],[925,50],[925,75],[925,100],[925,125],[925,150],[925,175],[925,200],[925,225],[925,250],[925,275],[925,300],[925,325],[925,350],[925,375],[925,400],[925,425],[925,450],[925,475],[925,500],[925,525],[925,550],[925,575],[950,25],[950,50],[950,75],[950,100],[950,125],[950,150],[950,175],[950,200],[950,225],[950,250],[950,275],[950,300],[950,325],[950,350],[950,375],[950,400],[950,425],[950,450],[950,475],[950,500],[950,525],[950,550],[950,575],[975,25],[975,50],[975,75],[975,100],[975,125],[975,150],[975,175],[975,200],[975,225],[975,250],[975,275],[975,300],[975,325],[975,350],[975,375],[975,400],[975,425],[975,450],[975,475],[975,500],[975,525],[975,550],[975,575],[1e3,25],[1e3,50],[1e3,75],[1e3,100],[1e3,125],[1e3,150],[1e3,175],[1e3,200],[1e3,225],[1e3,250],[1e3,275],[1e3,300],[1e3,325],[1e3,350],[1e3,375],[1e3,400],[1e3,425],[1e3,450],[1e3,475],[1e3,500],[1e3,525],[1e3,550],[1e3,575],[1025,25],[1025,50],[1025,75],[1025,100],[1025,125],[1025,150],[1025,175],[1025,200],[1025,225],[1025,250],[1025,275],[1025,300],[1025,325],[1025,350],[1025,375],[1025,400],[1025,425],[1025,450],[1025,475],[1025,500],[1025,525],[1025,550],[1025,575],[1050,25],[1050,50],[1050,75],[1050,100],[1050,125],[1050,150],[1050,175],[1050,200],[1050,225],[1050,250],[1050,275],[1050,300],[1050,325],[1050,350],[1050,375],[1050,400],[1050,425],[1050,450],[1050,475],[1050,500],[1050,525],[1050,550],[1050,575],[1075,25],[1075,50],[1075,75],[1075,100],[1075,125],[1075,150],[1075,175],[1075,200],[1075,225],[1075,250],[1075,275],[1075,300],[1075,325],[1075,350],[1075,375],[1075,400],[1075,425],[1075,450],[1075,475],[1075,500],[1075,525],[1075,550],[1075,575],[1100,25],[1100,50],[1100,75],[1100,100],[1100,125],[1100,150],[1100,175],[1100,200],[1100,225],[1100,250],[1100,275],[1100,300],[1100,325],[1100,350],[1100,375],[1100,400],[1100,425],[1100,450],[1100,475],[1100,500],[1100,525],[1100,550],[1100,575],[1125,25],[1125,50],[1125,75],[1125,100],[1125,125],[1125,150],[1125,175],[1125,200],[1125,225],[1125,250],[1125,275],[1125,300],[1125,325],[1125,350],[1125,375],[1125,400],[1125,425],[1125,450],[1125,475],[1125,500],[1125,525],[1125,550],[1125,575],[1150,25],[1150,50],[1150,75],[1150,100],[1150,125],[1150,150],[1150,175],[1150,200],[1150,225],[1150,250],[1150,275],[1150,300],[1150,325],[1150,350],[1150,375],[1150,400],[1150,425],[1150,450],[1150,475],[1150,500],[1150,525],[1150,550],[1150,575],[1175,25],[1175,50],[1175,75],[1175,100],[1175,125],[1175,150],[1175,175],[1175,200],[1175,225],[1175,250],[1175,275],[1175,300],[1175,325],[1175,350],[1175,375],[1175,400],[1175,425],[1175,450],[1175,475],[1175,500],[1175,525],[1175,550],[1175,575],[1200,25],[1200,50],[1200,75],[1200,100],[1200,125],[1200,150],[1200,175],[1200,200],[1200,225],[1200,250],[1200,275],[1200,300],[1200,325],[1200,350],[1200,375],[1200,400],[1200,425],[1200,450],[1200,475],[1200,500],[1200,525],[1200,550],[1200,575],[1225,25],[1225,50],[1225,75],[1225,100],[1225,125],[1225,150],[1225,175],[1225,200],[1225,225],[1225,250],[1225,275],[1225,300],[1225,325],[1225,350],[1225,375],[1225,400],[1225,425],[1225,450],[1225,475],[1225,500],[1225,525],[1225,550],[1225,575],[1250,25],[1250,50],[1250,75],[1250,100],[1250,125],[1250,150],[1250,175],[1250,200],[1250,225],[1250,250],[1250,275],[1250,300],[1250,325],[1250,350],[1250,375],[1250,400],[1250,425],[1250,450],[1250,475],[1250,500],[1250,525],[1250,550],[1250,575],[1275,25],[1275,50],[1275,75],[1275,100],[1275,125],[1275,150],[1275,175],[1275,200],[1275,225],[1275,250],[1275,275],[1275,300],[1275,325],[1275,350],[1275,375],[1275,400],[1275,425],[1275,450],[1275,475],[1275,500],[1275,525],[1275,550],[1275,575],[1300,25],[1300,50],[1300,75],[1300,100],[1300,125],[1300,150],[1300,175],[1300,200],[1300,225],[1300,250],[1300,275],[1300,300],[1300,325],[1300,350],[1300,375],[1300,400],[1300,425],[1300,450],[1300,475],[1300,500],[1300,525],[1300,550],[1300,575],[1325,25],[1325,50],[1325,75],[1325,100],[1325,125],[1325,150],[1325,175],[1325,200],[1325,225],[1325,250],[1325,275],[1325,300],[1325,325],[1325,350],[1325,375],[1325,400],[1325,425],[1325,450],[1325,475],[1325,500],[1325,525],[1325,550],[1325,575],[1350,25],[1350,50],[1350,75],[1350,100],[1350,125],[1350,150],[1350,175],[1350,200],[1350,225],[1350,250],[1350,275],[1350,300],[1350,325],[1350,350],[1350,375],[1350,400],[1350,425],[1350,450],[1350,475],[1350,500],[1350,525],[1350,550],[1350,575],[1375,25],[1375,50],[1375,75],[1375,100],[1375,125],[1375,150],[1375,175],[1375,200],[1375,225],[1375,250],[1375,275],[1375,300],[1375,325],[1375,350],[1375,375],[1375,400],[1375,425],[1375,450],[1375,475],[1375,500],[1375,525],[1375,550],[1375,575],[1400,25],[1400,50],[1400,75],[1400,100],[1400,125],[1400,150],[1400,175],[1400,200],[1400,225],[1400,250],[1400,275],[1400,300],[1400,325],[1400,350],[1400,375],[1400,400],[1400,425],[1400,450],[1400,475],[1400,500],[1400,525],[1400,550],[1400,575],[1425,25],[1425,50],[1425,75],[1425,100],[1425,125],[1425,150],[1425,175],[1425,200],[1425,225],[1425,250],[1425,275],[1425,300],[1425,325],[1425,350],[1425,375],[1425,400],[1425,425],[1425,450],[1425,475],[1425,500],[1425,525],[1425,550],[1425,575],[1450,25],[1450,50],[1450,75],[1450,100],[1450,125],[1450,150],[1450,175],[1450,200],[1450,225],[1450,250],[1450,275],[1450,300],[1450,325],[1450,350],[1450,375],[1450,400],[1450,425],[1450,450],[1450,475],[1450,500],[1450,525],[1450,550],[1450,575],[1475,25],[1475,50],[1475,75],[1475,100],[1475,125],[1475,150],[1475,175],[1475,200],[1475,225],[1475,250],[1475,275],[1475,300],[1475,325],[1475,350],[1475,375],[1475,400],[1475,425],[1475,450],[1475,475],[1475,500],[1475,525],[1475,550],[1475,575],[1500,25],[1500,50],[1500,75],[1500,100],[1500,125],[1500,150],[1500,175],[1500,200],[1500,225],[1500,250],[1500,275],[1500,300],[1500,325],[1500,350],[1500,375],[1500,400],[1500,425],[1500,450],[1500,475],[1500,500],[1500,525],[1500,550],[1500,575],[1525,25],[1525,50],[1525,75],[1525,100],[1525,125],[1525,150],[1525,175],[1525,200],[1525,225],[1525,250],[1525,275],[1525,300],[1525,325],[1525,350],[1525,375],[1525,400],[1525,425],[1525,450],[1525,475],[1525,500],[1525,525],[1525,550],[1525,575],[1550,25],[1550,50],[1550,75],[1550,100],[1550,125],[1550,150],[1550,175],[1550,200],[1550,225],[1550,250],[1550,275],[1550,300],[1550,325],[1550,350],[1550,375],[1550,400],[1550,425],[1550,450],[1550,475],[1550,500],[1550,525],[1550,550],[1550,575],[1575,25],[1575,50],[1575,75],[1575,100],[1575,125],[1575,150],[1575,175],[1575,200],[1575,225],[1575,250],[1575,275],[1575,300],[1575,325],[1575,350],[1575,375],[1575,400],[1575,425],[1575,450],[1575,475],[1575,500],[1575,525],[1575,550],[1575,575],[1600,25],[1600,50],[1600,75],[1600,100],[1600,125],[1600,150],[1600,175],[1600,200],[1600,225],[1600,250],[1600,275],[1600,300],[1600,325],[1600,350],[1600,375],[1600,400],[1600,425],[1600,450],[1600,475],[1600,500],[1600,525],[1600,550],[1600,575],[1625,25],[1625,50],[1625,75],[1625,100],[1625,125],[1625,150],[1625,175],[1625,200],[1625,225],[1625,250],[1625,275],[1625,300],[1625,325],[1625,350],[1625,375],[1625,400],[1625,425],[1625,450],[1625,475],[1625,500],[1625,525],[1625,550],[1625,575],[1650,25],[1650,50],[1650,75],[1650,100],[1650,125],[1650,150],[1650,175],[1650,200],[1650,225],[1650,250],[1650,275],[1650,300],[1650,325],[1650,350],[1650,375],[1650,400],[1650,425],[1650,450],[1650,475],[1650,500],[1650,525],[1650,550],[1650,575],[1675,25],[1675,50],[1675,75],[1675,100],[1675,125],[1675,150],[1675,175],[1675,200],[1675,225],[1675,250],[1675,275],[1675,300],[1675,325],[1675,350],[1675,375],[1675,400],[1675,425],[1675,450],[1675,475],[1675,500],[1675,525],[1675,550],[1675,575],[1700,25],[1700,50],[1700,75],[1700,100],[1700,125],[1700,150],[1700,175],[1700,200],[1700,225],[1700,250],[1700,275],[1700,300],[1700,325],[1700,350],[1700,375],[1700,400],[1700,425],[1700,450],[1700,475],[1700,500],[1700,525],[1700,550],[1700,575],[1725,25],[1725,50],[1725,75],[1725,100],[1725,125],[1725,150],[1725,175],[1725,200],[1725,225],[1725,250],[1725,275],[1725,300],[1725,325],[1725,350],[1725,375],[1725,400],[1725,425],[1725,450],[1725,475],[1725,500],[1725,525],[1725,550],[1725,575],[1750,25],[1750,50],[1750,75],[1750,100],[1750,125],[1750,150],[1750,175],[1750,200],[1750,225],[1750,250],[1750,275],[1750,300],[1750,325],[1750,350],[1750,375],[1750,400],[1750,425],[1750,450],[1750,475],[1750,500],[1750,525],[1750,550],[1750,575],[1775,25],[1775,50],[1775,75],[1775,100],[1775,125],[1775,150],[1775,175],[1775,200],[1775,225],[1775,250],[1775,275],[1775,300],[1775,325],[1775,350],[1775,375],[1775,400],[1775,425],[1775,450],[1775,475],[1775,500],[1775,525],[1775,550],[1775,575],[1800,25],[1800,50],[1800,75],[1800,100],[1800,125],[1800,150],[1800,175],[1800,200],[1800,225],[1800,250],[1800,275],[1800,300],[1800,325],[1800,350],[1800,375],[1800,400],[1800,425],[1800,450],[1800,475],[1800,500],[1800,525],[1800,550],[1800,575],[1825,25],[1825,50],[1825,75],[1825,100],[1825,125],[1825,150],[1825,175],[1825,200],[1825,225],[1825,250],[1825,275],[1825,300],[1825,325],[1825,350],[1825,375],[1825,400],[1825,425],[1825,450],[1825,475],[1825,500],[1825,525],[1825,550],[1825,575],[1850,25],[1850,50],[1850,75],[1850,100],[1850,125],[1850,150],[1850,175],[1850,200],[1850,225],[1850,250],[1850,275],[1850,300],[1850,325],[1850,350],[1850,375],[1850,400],[1850,425],[1850,450],[1850,475],[1850,500],[1850,525],[1850,550],[1850,575],[1875,25],[1875,50],[1875,75],[1875,100],[1875,125],[1875,150],[1875,175],[1875,200],[1875,225],[1875,250],[1875,275],[1875,300],[1875,325],[1875,350],[1875,375],[1875,400],[1875,425],[1875,450],[1875,475],[1875,500],[1875,525],[1875,550],[1875,575],[1900,25],[1900,50],[1900,75],[1900,100],[1900,125],[1900,150],[1900,175],[1900,200],[1900,225],[1900,250],[1900,275],[1900,300],[1900,325],[1900,350],[1900,375],[1900,400],[1900,425],[1900,450],[1900,475],[1900,500],[1900,525],[1900,550],[1900,575],[1925,25],[1925,50],[1925,75],[1925,100],[1925,125],[1925,150],[1925,175],[1925,200],[1925,225],[1925,250],[1925,275],[1925,300],[1925,325],[1925,350],[1925,375],[1925,400],[1925,425],[1925,450],[1925,475],[1925,500],[1925,525],[1925,550],[1925,575],[1950,25],[1950,50],[1950,75],[1950,100],[1950,125],[1950,150],[1950,175],[1950,200],[1950,225],[1950,250],[1950,275],[1950,300],[1950,325],[1950,350],[1950,375],[1950,400],[1950,425],[1950,450],[1950,475],[1950,500],[1950,525],[1950,550],[1950,575],[1975,25],[1975,50],[1975,75],[1975,100],[1975,125],[1975,150],[1975,175],[1975,200],[1975,225],[1975,250],[1975,275],[1975,300],[1975,325],[1975,350],[1975,375],[1975,400],[1975,425],[1975,450],[1975,475],[1975,500],[1975,525],[1975,550],[1975,575],[2e3,25],[2e3,50],[2e3,75],[2e3,100],[2e3,125],[2e3,150],[2e3,175],[2e3,200],[2e3,225],[2e3,250],[2e3,275],[2e3,300],[2e3,325],[2e3,350],[2e3,375],[2e3,400],[2e3,425],[2e3,450],[2e3,475],[2e3,500],[2e3,525],[2e3,550],[2e3,575],[2025,25],[2025,50],[2025,75],[2025,100],[2025,125],[2025,150],[2025,175],[2025,200],[2025,225],[2025,250],[2025,275],[2025,300],[2025,325],[2025,350],[2025,375],[2025,400],[2025,425],[2025,450],[2025,475],[2025,500],[2025,525],[2025,550],[2025,575],[2050,25],[2050,50],[2050,75],[2050,100],[2050,125],[2050,150],[2050,175],[2050,200],[2050,225],[2050,250],[2050,275],[2050,300],[2050,325],[2050,350],[2050,375],[2050,400],[2050,425],[2050,450],[2050,475],[2050,500],[2050,525],[2050,550],[2050,575],[2075,25],[2075,50],[2075,75],[2075,100],[2075,125],[2075,150],[2075,175],[2075,200],[2075,225],[2075,250],[2075,275],[2075,300],[2075,325],[2075,350],[2075,375],[2075,400],[2075,425],[2075,450],[2075,475],[2075,500],[2075,525],[2075,550],[2075,575],[2100,25],[2100,50],[2100,75],[2100,100],[2100,125],[2100,150],[2100,175],[2100,200],[2100,225],[2100,250],[2100,275],[2100,300],[2100,325],[2100,350],[2100,375],[2100,400],[2100,425],[2100,450],[2100,475],[2100,500],[2100,525],[2100,550],[2100,575],[2125,25],[2125,50],[2125,75],[2125,100],[2125,125],[2125,150],[2125,175],[2125,200],[2125,225],[2125,250],[2125,275],[2125,300],[2125,325],[2125,350],[2125,375],[2125,400],[2125,425],[2125,450],[2125,475],[2125,500],[2125,525],[2125,550],[2125,575],[2150,25],[2150,50],[2150,75],[2150,100],[2150,125],[2150,150],[2150,175],[2150,200],[2150,225],[2150,250],[2150,275],[2150,300],[2150,325],[2150,350],[2150,375],[2150,400],[2150,425],[2150,450],[2150,475],[2150,500],[2150,525],[2150,550],[2150,575],[2175,25],[2175,50],[2175,75],[2175,100],[2175,125],[2175,150],[2175,175],[2175,200],[2175,225],[2175,250],[2175,275],[2175,300],[2175,325],[2175,350],[2175,375],[2175,400],[2175,425],[2175,450],[2175,475],[2175,500],[2175,525],[2175,550],[2175,575],[2200,25],[2200,50],[2200,75],[2200,100],[2200,125],[2200,150],[2200,175],[2200,200],[2200,225],[2200,250],[2200,275],[2200,300],[2200,325],[2200,350],[2200,375],[2200,400],[2200,425],[2200,450],[2200,475],[2200,500],[2200,525],[2200,550],[2200,575],[2225,25],[2225,50],[2225,75],[2225,100],[2225,125],[2225,150],[2225,175],[2225,200],[2225,225],[2225,250],[2225,275],[2225,300],[2225,325],[2225,350],[2225,375],[2225,400],[2225,425],[2225,450],[2225,475],[2225,500],[2225,525],[2225,550],[2225,575],[2250,25],[2250,50],[2250,75],[2250,100],[2250,125],[2250,150],[2250,175],[2250,200],[2250,225],[2250,250],[2250,275],[2250,300],[2250,325],[2250,350],[2250,375],[2250,400],[2250,425],[2250,450],[2250,475],[2250,500],[2250,525],[2250,550],[2250,575],[2275,25],[2275,50],[2275,75],[2275,100],[2275,125],[2275,150],[2275,175],[2275,200],[2275,225],[2275,250],[2275,275],[2275,300],[2275,325],[2275,350],[2275,375],[2275,400],[2275,425],[2275,450],[2275,475],[2275,500],[2275,525],[2275,550],[2275,575],[2300,25],[2300,50],[2300,75],[2300,100],[2300,125],[2300,150],[2300,175],[2300,200],[2300,225],[2300,250],[2300,275],[2300,300],[2300,325],[2300,350],[2300,375],[2300,400],[2300,425],[2300,450],[2300,475],[2300,500],[2300,525],[2300,550],[2300,575],[2325,25],[2325,50],[2325,75],[2325,100],[2325,125],[2325,150],[2325,175],[2325,200],[2325,225],[2325,250],[2325,275],[2325,300],[2325,325],[2325,350],[2325,375],[2325,400],[2325,425],[2325,450],[2325,475],[2325,500],[2325,525],[2325,550],[2325,575]]},{node:"TABLE_CW_EXT_1",m:[[1,0,0,2340],[0,1,0,1480],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[660,595,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575]]},{node:"CRYO_EXT",m:[[1,0,0,2525],[0,1,0,600],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[470,445,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425]]},{node:"TABLE",m:[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[2340,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[675,600],[675,625],[675,650],[675,675],[675,700],[675,725],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[700,600],[700,625],[700,650],[700,675],[700,700],[700,725],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[725,600],[725,625],[725,650],[725,675],[725,700],[725,725],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[750,600],[750,625],[750,650],[750,675],[750,700],[750,725],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[775,600],[775,625],[775,650],[775,675],[775,700],[775,725],[800,25],[800,50],[800,75],[800,100],[800,125],[800,150],[800,175],[800,200],[800,225],[800,250],[800,275],[800,300],[800,325],[800,350],[800,375],[800,400],[800,425],[800,450],[800,475],[800,500],[800,525],[800,550],[800,575],[800,600],[800,625],[800,650],[800,675],[800,700],[800,725],[825,25],[825,50],[825,75],[825,100],[825,125],[825,150],[825,175],[825,200],[825,225],[825,250],[825,275],[825,300],[825,325],[825,350],[825,375],[825,400],[825,425],[825,450],[825,475],[825,500],[825,525],[825,550],[825,575],[825,600],[825,625],[825,650],[825,675],[825,700],[825,725],[850,25],[850,50],[850,75],[850,100],[850,125],[850,150],[850,175],[850,200],[850,225],[850,250],[850,275],[850,300],[850,325],[850,350],[850,375],[850,400],[850,425],[850,450],[850,475],[850,500],[850,525],[850,550],[850,575],[850,600],[850,625],[850,650],[850,675],[850,700],[850,725],[875,25],[875,50],[875,75],[875,100],[875,125],[875,150],[875,175],[875,200],[875,225],[875,250],[875,275],[875,300],[875,325],[875,350],[875,375],[875,400],[875,425],[875,450],[875,475],[875,500],[875,525],[875,550],[875,575],[875,600],[875,625],[875,650],[875,675],[875,700],[875,725],[900,25],[900,50],[900,75],[900,100],[900,125],[900,150],[900,175],[900,200],[900,225],[900,250],[900,275],[900,300],[900,325],[900,350],[900,375],[900,400],[900,425],[900,450],[900,475],[900,500],[900,525],[900,550],[900,575],[900,600],[900,625],[900,650],[900,675],[900,700],[900,725],[925,25],[925,50],[925,75],[925,100],[925,125],[925,150],[925,175],[925,200],[925,225],[925,250],[925,275],[925,300],[925,325],[925,350],[925,375],[925,400],[925,425],[925,450],[925,475],[925,500],[925,525],[925,550],[925,575],[925,600],[925,625],[925,650],[925,675],[925,700],[925,725],[950,25],[950,50],[950,75],[950,100],[950,125],[950,150],[950,175],[950,200],[950,225],[950,250],[950,275],[950,300],[950,325],[950,350],[950,375],[950,400],[950,425],[950,450],[950,475],[950,500],[950,525],[950,550],[950,575],[950,600],[950,625],[950,650],[950,675],[950,700],[950,725],[975,25],[975,50],[975,75],[975,100],[975,125],[975,150],[975,175],[975,200],[975,225],[975,250],[975,275],[975,300],[975,325],[975,350],[975,375],[975,400],[975,425],[975,450],[975,475],[975,500],[975,525],[975,550],[975,575],[975,600],[975,625],[975,650],[975,675],[975,700],[975,725],[1e3,25],[1e3,50],[1e3,75],[1e3,100],[1e3,125],[1e3,150],[1e3,175],[1e3,200],[1e3,225],[1e3,250],[1e3,275],[1e3,300],[1e3,325],[1e3,350],[1e3,375],[1e3,400],[1e3,425],[1e3,450],[1e3,475],[1e3,500],[1e3,525],[1e3,550],[1e3,575],[1e3,600],[1e3,625],[1e3,650],[1e3,675],[1e3,700],[1e3,725],[1025,25],[1025,50],[1025,75],[1025,100],[1025,125],[1025,150],[1025,175],[1025,200],[1025,225],[1025,250],[1025,275],[1025,300],[1025,325],[1025,350],[1025,375],[1025,400],[1025,425],[1025,450],[1025,475],[1025,500],[1025,525],[1025,550],[1025,575],[1025,600],[1025,625],[1025,650],[1025,675],[1025,700],[1025,725],[1050,25],[1050,50],[1050,75],[1050,100],[1050,125],[1050,150],[1050,175],[1050,200],[1050,225],[1050,250],[1050,275],[1050,300],[1050,325],[1050,350],[1050,375],[1050,400],[1050,425],[1050,450],[1050,475],[1050,500],[1050,525],[1050,550],[1050,575],[1050,600],[1050,625],[1050,650],[1050,675],[1050,700],[1050,725],[1075,25],[1075,50],[1075,75],[1075,100],[1075,125],[1075,150],[1075,175],[1075,200],[1075,225],[1075,250],[1075,275],[1075,300],[1075,325],[1075,350],[1075,375],[1075,400],[1075,425],[1075,450],[1075,475],[1075,500],[1075,525],[1075,550],[1075,575],[1075,600],[1075,625],[1075,650],[1075,675],[1075,700],[1075,725],[1100,25],[1100,50],[1100,75],[1100,100],[1100,125],[1100,150],[1100,175],[1100,200],[1100,225],[1100,250],[1100,275],[1100,300],[1100,325],[1100,350],[1100,375],[1100,400],[1100,425],[1100,450],[1100,475],[1100,500],[1100,525],[1100,550],[1100,575],[1100,600],[1100,625],[1100,650],[1100,675],[1100,700],[1100,725],[1125,25],[1125,50],[1125,75],[1125,100],[1125,125],[1125,150],[1125,175],[1125,200],[1125,225],[1125,250],[1125,275],[1125,300],[1125,325],[1125,350],[1125,375],[1125,400],[1125,425],[1125,450],[1125,475],[1125,500],[1125,525],[1125,550],[1125,575],[1125,600],[1125,625],[1125,650],[1125,675],[1125,700],[1125,725],[1150,25],[1150,50],[1150,75],[1150,100],[1150,125],[1150,150],[1150,175],[1150,200],[1150,225],[1150,250],[1150,275],[1150,300],[1150,325],[1150,350],[1150,375],[1150,400],[1150,425],[1150,450],[1150,475],[1150,500],[1150,525],[1150,550],[1150,575],[1150,600],[1150,625],[1150,650],[1150,675],[1150,700],[1150,725],[1175,25],[1175,50],[1175,75],[1175,100],[1175,125],[1175,150],[1175,175],[1175,200],[1175,225],[1175,250],[1175,275],[1175,300],[1175,325],[1175,350],[1175,375],[1175,400],[1175,425],[1175,450],[1175,475],[1175,500],[1175,525],[1175,550],[1175,575],[1175,600],[1175,625],[1175,650],[1175,675],[1175,700],[1175,725],[1200,25],[1200,50],[1200,75],[1200,100],[1200,125],[1200,150],[1200,175],[1200,200],[1200,225],[1200,250],[1200,275],[1200,300],[1200,325],[1200,350],[1200,375],[1200,400],[1200,425],[1200,450],[1200,475],[1200,500],[1200,525],[1200,550],[1200,575],[1200,600],[1200,625],[1200,650],[1200,675],[1200,700],[1200,725],[1225,25],[1225,50],[1225,75],[1225,100],[1225,125],[1225,150],[1225,175],[1225,200],[1225,225],[1225,250],[1225,275],[1225,300],[1225,325],[1225,350],[1225,375],[1225,400],[1225,425],[1225,450],[1225,475],[1225,500],[1225,525],[1225,550],[1225,575],[1225,600],[1225,625],[1225,650],[1225,675],[1225,700],[1225,725],[1250,25],[1250,50],[1250,75],[1250,100],[1250,125],[1250,150],[1250,175],[1250,200],[1250,225],[1250,250],[1250,275],[1250,300],[1250,325],[1250,350],[1250,375],[1250,400],[1250,425],[1250,450],[1250,475],[1250,500],[1250,525],[1250,550],[1250,575],[1250,600],[1250,625],[1250,650],[1250,675],[1250,700],[1250,725],[1275,25],[1275,50],[1275,75],[1275,100],[1275,125],[1275,150],[1275,175],[1275,200],[1275,225],[1275,250],[1275,275],[1275,300],[1275,325],[1275,350],[1275,375],[1275,400],[1275,425],[1275,450],[1275,475],[1275,500],[1275,525],[1275,550],[1275,575],[1275,600],[1275,625],[1275,650],[1275,675],[1275,700],[1275,725],[1300,25],[1300,50],[1300,75],[1300,100],[1300,125],[1300,150],[1300,175],[1300,200],[1300,225],[1300,250],[1300,275],[1300,300],[1300,325],[1300,350],[1300,375],[1300,400],[1300,425],[1300,450],[1300,475],[1300,500],[1300,525],[1300,550],[1300,575],[1300,600],[1300,625],[1300,650],[1300,675],[1300,700],[1300,725],[1325,25],[1325,50],[1325,75],[1325,100],[1325,125],[1325,150],[1325,175],[1325,200],[1325,225],[1325,250],[1325,275],[1325,300],[1325,325],[1325,350],[1325,375],[1325,400],[1325,425],[1325,450],[1325,475],[1325,500],[1325,525],[1325,550],[1325,575],[1325,600],[1325,625],[1325,650],[1325,675],[1325,700],[1325,725],[1350,25],[1350,50],[1350,75],[1350,100],[1350,125],[1350,150],[1350,175],[1350,200],[1350,225],[1350,250],[1350,275],[1350,300],[1350,325],[1350,350],[1350,375],[1350,400],[1350,425],[1350,450],[1350,475],[1350,500],[1350,525],[1350,550],[1350,575],[1350,600],[1350,625],[1350,650],[1350,675],[1350,700],[1350,725],[1375,25],[1375,50],[1375,75],[1375,100],[1375,125],[1375,150],[1375,175],[1375,200],[1375,225],[1375,250],[1375,275],[1375,300],[1375,325],[1375,350],[1375,375],[1375,400],[1375,425],[1375,450],[1375,475],[1375,500],[1375,525],[1375,550],[1375,575],[1375,600],[1375,625],[1375,650],[1375,675],[1375,700],[1375,725],[1400,25],[1400,50],[1400,75],[1400,100],[1400,125],[1400,150],[1400,175],[1400,200],[1400,225],[1400,250],[1400,275],[1400,300],[1400,325],[1400,350],[1400,375],[1400,400],[1400,425],[1400,450],[1400,475],[1400,500],[1400,525],[1400,550],[1400,575],[1400,600],[1400,625],[1400,650],[1400,675],[1400,700],[1400,725],[1425,25],[1425,50],[1425,75],[1425,100],[1425,125],[1425,150],[1425,175],[1425,200],[1425,225],[1425,250],[1425,275],[1425,300],[1425,325],[1425,350],[1425,375],[1425,400],[1425,425],[1425,450],[1425,475],[1425,500],[1425,525],[1425,550],[1425,575],[1425,600],[1425,625],[1425,650],[1425,675],[1425,700],[1425,725],[1450,25],[1450,50],[1450,75],[1450,100],[1450,125],[1450,150],[1450,175],[1450,200],[1450,225],[1450,250],[1450,275],[1450,300],[1450,325],[1450,350],[1450,375],[1450,400],[1450,425],[1450,450],[1450,475],[1450,500],[1450,525],[1450,550],[1450,575],[1450,600],[1450,625],[1450,650],[1450,675],[1450,700],[1450,725],[1475,25],[1475,50],[1475,75],[1475,100],[1475,125],[1475,150],[1475,175],[1475,200],[1475,225],[1475,250],[1475,275],[1475,300],[1475,325],[1475,350],[1475,375],[1475,400],[1475,425],[1475,450],[1475,475],[1475,500],[1475,525],[1475,550],[1475,575],[1475,600],[1475,625],[1475,650],[1475,675],[1475,700],[1475,725],[1500,25],[1500,50],[1500,75],[1500,100],[1500,125],[1500,150],[1500,175],[1500,200],[1500,225],[1500,250],[1500,275],[1500,300],[1500,325],[1500,350],[1500,375],[1500,400],[1500,425],[1500,450],[1500,475],[1500,500],[1500,525],[1500,550],[1500,575],[1500,600],[1500,625],[1500,650],[1500,675],[1500,700],[1500,725],[1525,25],[1525,50],[1525,75],[1525,100],[1525,125],[1525,150],[1525,175],[1525,200],[1525,225],[1525,250],[1525,275],[1525,300],[1525,325],[1525,350],[1525,375],[1525,400],[1525,425],[1525,450],[1525,475],[1525,500],[1525,525],[1525,550],[1525,575],[1525,600],[1525,625],[1525,650],[1525,675],[1525,700],[1525,725],[1550,25],[1550,50],[1550,75],[1550,100],[1550,125],[1550,150],[1550,175],[1550,200],[1550,225],[1550,250],[1550,275],[1550,300],[1550,325],[1550,350],[1550,375],[1550,400],[1550,425],[1550,450],[1550,475],[1550,500],[1550,525],[1550,550],[1550,575],[1550,600],[1550,625],[1550,650],[1550,675],[1550,700],[1550,725],[1575,25],[1575,50],[1575,75],[1575,100],[1575,125],[1575,150],[1575,175],[1575,200],[1575,225],[1575,250],[1575,275],[1575,300],[1575,325],[1575,350],[1575,375],[1575,400],[1575,425],[1575,450],[1575,475],[1575,500],[1575,525],[1575,550],[1575,575],[1575,600],[1575,625],[1575,650],[1575,675],[1575,700],[1575,725],[1600,25],[1600,50],[1600,75],[1600,100],[1600,125],[1600,150],[1600,175],[1600,200],[1600,225],[1600,250],[1600,275],[1600,300],[1600,325],[1600,350],[1600,375],[1600,400],[1600,425],[1600,450],[1600,475],[1600,500],[1600,525],[1600,550],[1600,575],[1600,600],[1600,625],[1600,650],[1600,675],[1600,700],[1600,725],[1625,25],[1625,50],[1625,75],[1625,100],[1625,125],[1625,150],[1625,175],[1625,200],[1625,225],[1625,250],[1625,275],[1625,300],[1625,325],[1625,350],[1625,375],[1625,400],[1625,425],[1625,450],[1625,475],[1625,500],[1625,525],[1625,550],[1625,575],[1625,600],[1625,625],[1625,650],[1625,675],[1625,700],[1625,725],[1650,25],[1650,50],[1650,75],[1650,100],[1650,125],[1650,150],[1650,175],[1650,200],[1650,225],[1650,250],[1650,275],[1650,300],[1650,325],[1650,350],[1650,375],[1650,400],[1650,425],[1650,450],[1650,475],[1650,500],[1650,525],[1650,550],[1650,575],[1650,600],[1650,625],[1650,650],[1650,675],[1650,700],[1650,725],[1675,25],[1675,50],[1675,75],[1675,100],[1675,125],[1675,150],[1675,175],[1675,200],[1675,225],[1675,250],[1675,275],[1675,300],[1675,325],[1675,350],[1675,375],[1675,400],[1675,425],[1675,450],[1675,475],[1675,500],[1675,525],[1675,550],[1675,575],[1675,600],[1675,625],[1675,650],[1675,675],[1675,700],[1675,725],[1700,25],[1700,50],[1700,75],[1700,100],[1700,125],[1700,150],[1700,175],[1700,200],[1700,225],[1700,250],[1700,275],[1700,300],[1700,325],[1700,350],[1700,375],[1700,400],[1700,425],[1700,450],[1700,475],[1700,500],[1700,525],[1700,550],[1700,575],[1700,600],[1700,625],[1700,650],[1700,675],[1700,700],[1700,725],[1725,25],[1725,50],[1725,75],[1725,100],[1725,125],[1725,150],[1725,175],[1725,200],[1725,225],[1725,250],[1725,275],[1725,300],[1725,325],[1725,350],[1725,375],[1725,400],[1725,425],[1725,450],[1725,475],[1725,500],[1725,525],[1725,550],[1725,575],[1725,600],[1725,625],[1725,650],[1725,675],[1725,700],[1725,725],[1750,25],[1750,50],[1750,75],[1750,100],[1750,125],[1750,150],[1750,175],[1750,200],[1750,225],[1750,250],[1750,275],[1750,300],[1750,325],[1750,350],[1750,375],[1750,400],[1750,425],[1750,450],[1750,475],[1750,500],[1750,525],[1750,550],[1750,575],[1750,600],[1750,625],[1750,650],[1750,675],[1750,700],[1750,725],[1775,25],[1775,50],[1775,75],[1775,100],[1775,125],[1775,150],[1775,175],[1775,200],[1775,225],[1775,250],[1775,275],[1775,300],[1775,325],[1775,350],[1775,375],[1775,400],[1775,425],[1775,450],[1775,475],[1775,500],[1775,525],[1775,550],[1775,575],[1775,600],[1775,625],[1775,650],[1775,675],[1775,700],[1775,725],[1800,25],[1800,50],[1800,75],[1800,100],[1800,125],[1800,150],[1800,175],[1800,200],[1800,225],[1800,250],[1800,275],[1800,300],[1800,325],[1800,350],[1800,375],[1800,400],[1800,425],[1800,450],[1800,475],[1800,500],[1800,525],[1800,550],[1800,575],[1800,600],[1800,625],[1800,650],[1800,675],[1800,700],[1800,725],[1825,25],[1825,50],[1825,75],[1825,100],[1825,125],[1825,150],[1825,175],[1825,200],[1825,225],[1825,250],[1825,275],[1825,300],[1825,325],[1825,350],[1825,375],[1825,400],[1825,425],[1825,450],[1825,475],[1825,500],[1825,525],[1825,550],[1825,575],[1825,600],[1825,625],[1825,650],[1825,675],[1825,700],[1825,725],[1850,25],[1850,50],[1850,75],[1850,100],[1850,125],[1850,150],[1850,175],[1850,200],[1850,225],[1850,250],[1850,275],[1850,300],[1850,325],[1850,350],[1850,375],[1850,400],[1850,425],[1850,450],[1850,475],[1850,500],[1850,525],[1850,550],[1850,575],[1850,600],[1850,625],[1850,650],[1850,675],[1850,700],[1850,725],[1875,25],[1875,50],[1875,75],[1875,100],[1875,125],[1875,150],[1875,175],[1875,200],[1875,225],[1875,250],[1875,275],[1875,300],[1875,325],[1875,350],[1875,375],[1875,400],[1875,425],[1875,450],[1875,475],[1875,500],[1875,525],[1875,550],[1875,575],[1875,600],[1875,625],[1875,650],[1875,675],[1875,700],[1875,725],[1900,25],[1900,50],[1900,75],[1900,100],[1900,125],[1900,150],[1900,175],[1900,200],[1900,225],[1900,250],[1900,275],[1900,300],[1900,325],[1900,350],[1900,375],[1900,400],[1900,425],[1900,450],[1900,475],[1900,500],[1900,525],[1900,550],[1900,575],[1900,600],[1900,625],[1900,650],[1900,675],[1900,700],[1900,725],[1925,25],[1925,50],[1925,75],[1925,100],[1925,125],[1925,150],[1925,175],[1925,200],[1925,225],[1925,250],[1925,275],[1925,300],[1925,325],[1925,350],[1925,375],[1925,400],[1925,425],[1925,450],[1925,475],[1925,500],[1925,525],[1925,550],[1925,575],[1925,600],[1925,625],[1925,650],[1925,675],[1925,700],[1925,725],[1950,25],[1950,50],[1950,75],[1950,100],[1950,125],[1950,150],[1950,175],[1950,200],[1950,225],[1950,250],[1950,275],[1950,300],[1950,325],[1950,350],[1950,375],[1950,400],[1950,425],[1950,450],[1950,475],[1950,500],[1950,525],[1950,550],[1950,575],[1950,600],[1950,625],[1950,650],[1950,675],[1950,700],[1950,725],[1975,25],[1975,50],[1975,75],[1975,100],[1975,125],[1975,150],[1975,175],[1975,200],[1975,225],[1975,250],[1975,275],[1975,300],[1975,325],[1975,350],[1975,375],[1975,400],[1975,425],[1975,450],[1975,475],[1975,500],[1975,525],[1975,550],[1975,575],[1975,600],[1975,625],[1975,650],[1975,675],[1975,700],[1975,725],[2e3,25],[2e3,50],[2e3,75],[2e3,100],[2e3,125],[2e3,150],[2e3,175],[2e3,200],[2e3,225],[2e3,250],[2e3,275],[2e3,300],[2e3,325],[2e3,350],[2e3,375],[2e3,400],[2e3,425],[2e3,450],[2e3,475],[2e3,500],[2e3,525],[2e3,550],[2e3,575],[2e3,600],[2e3,625],[2e3,650],[2e3,675],[2e3,700],[2e3,725],[2025,25],[2025,50],[2025,75],[2025,100],[2025,125],[2025,150],[2025,175],[2025,200],[2025,225],[2025,250],[2025,275],[2025,300],[2025,325],[2025,350],[2025,375],[2025,400],[2025,425],[2025,450],[2025,475],[2025,500],[2025,525],[2025,550],[2025,575],[2025,600],[2025,625],[2025,650],[2025,675],[2025,700],[2025,725],[2050,25],[2050,50],[2050,75],[2050,100],[2050,125],[2050,150],[2050,175],[2050,200],[2050,225],[2050,250],[2050,275],[2050,300],[2050,325],[2050,350],[2050,375],[2050,400],[2050,425],[2050,450],[2050,475],[2050,500],[2050,525],[2050,550],[2050,575],[2050,600],[2050,625],[2050,650],[2050,675],[2050,700],[2050,725],[2075,25],[2075,50],[2075,75],[2075,100],[2075,125],[2075,150],[2075,175],[2075,200],[2075,225],[2075,250],[2075,275],[2075,300],[2075,325],[2075,350],[2075,375],[2075,400],[2075,425],[2075,450],[2075,475],[2075,500],[2075,525],[2075,550],[2075,575],[2075,600],[2075,625],[2075,650],[2075,675],[2075,700],[2075,725],[2100,25],[2100,50],[2100,75],[2100,100],[2100,125],[2100,150],[2100,175],[2100,200],[2100,225],[2100,250],[2100,275],[2100,300],[2100,325],[2100,350],[2100,375],[2100,400],[2100,425],[2100,450],[2100,475],[2100,500],[2100,525],[2100,550],[2100,575],[2100,600],[2100,625],[2100,650],[2100,675],[2100,700],[2100,725],[2125,25],[2125,50],[2125,75],[2125,100],[2125,125],[2125,150],[2125,175],[2125,200],[2125,225],[2125,250],[2125,275],[2125,300],[2125,325],[2125,350],[2125,375],[2125,400],[2125,425],[2125,450],[2125,475],[2125,500],[2125,525],[2125,550],[2125,575],[2125,600],[2125,625],[2125,650],[2125,675],[2125,700],[2125,725],[2150,25],[2150,50],[2150,75],[2150,100],[2150,125],[2150,150],[2150,175],[2150,200],[2150,225],[2150,250],[2150,275],[2150,300],[2150,325],[2150,350],[2150,375],[2150,400],[2150,425],[2150,450],[2150,475],[2150,500],[2150,525],[2150,550],[2150,575],[2150,600],[2150,625],[2150,650],[2150,675],[2150,700],[2150,725],[2175,25],[2175,50],[2175,75],[2175,100],[2175,125],[2175,150],[2175,175],[2175,200],[2175,225],[2175,250],[2175,275],[2175,300],[2175,325],[2175,350],[2175,375],[2175,400],[2175,425],[2175,450],[2175,475],[2175,500],[2175,525],[2175,550],[2175,575],[2175,600],[2175,625],[2175,650],[2175,675],[2175,700],[2175,725],[2200,25],[2200,50],[2200,75],[2200,100],[2200,125],[2200,150],[2200,175],[2200,200],[2200,225],[2200,250],[2200,275],[2200,300],[2200,325],[2200,350],[2200,375],[2200,400],[2200,425],[2200,450],[2200,475],[2200,500],[2200,525],[2200,550],[2200,575],[2200,600],[2200,625],[2200,650],[2200,675],[2200,700],[2200,725],[2225,25],[2225,50],[2225,75],[2225,100],[2225,125],[2225,150],[2225,175],[2225,200],[2225,225],[2225,250],[2225,275],[2225,300],[2225,325],[2225,350],[2225,375],[2225,400],[2225,425],[2225,450],[2225,475],[2225,500],[2225,525],[2225,550],[2225,575],[2225,600],[2225,625],[2225,650],[2225,675],[2225,700],[2225,725],[2250,25],[2250,50],[2250,75],[2250,100],[2250,125],[2250,150],[2250,175],[2250,200],[2250,225],[2250,250],[2250,275],[2250,300],[2250,325],[2250,350],[2250,375],[2250,400],[2250,425],[2250,450],[2250,475],[2250,500],[2250,525],[2250,550],[2250,575],[2250,600],[2250,625],[2250,650],[2250,675],[2250,700],[2250,725],[2275,25],[2275,50],[2275,75],[2275,100],[2275,125],[2275,150],[2275,175],[2275,200],[2275,225],[2275,250],[2275,275],[2275,300],[2275,325],[2275,350],[2275,375],[2275,400],[2275,425],[2275,450],[2275,475],[2275,500],[2275,525],[2275,550],[2275,575],[2275,600],[2275,625],[2275,650],[2275,675],[2275,700],[2275,725],[2300,25],[2300,50],[2300,75],[2300,100],[2300,125],[2300,150],[2300,175],[2300,200],[2300,225],[2300,250],[2300,275],[2300,300],[2300,325],[2300,350],[2300,375],[2300,400],[2300,425],[2300,450],[2300,475],[2300,500],[2300,525],[2300,550],[2300,575],[2300,600],[2300,625],[2300,650],[2300,675],[2300,700],[2300,725],[2325,25],[2325,50],[2325,75],[2325,100],[2325,125],[2325,150],[2325,175],[2325,200],[2325,225],[2325,250],[2325,275],[2325,300],[2325,325],[2325,350],[2325,375],[2325,400],[2325,425],[2325,450],[2325,475],[2325,500],[2325,525],[2325,550],[2325,575],[2325,600],[2325,625],[2325,650],[2325,675],[2325,700],[2325,725]]},{node:"TABLE",m:[[1,0,0,0],[0,1,0,740],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[2340,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[675,600],[675,625],[675,650],[675,675],[675,700],[675,725],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[700,600],[700,625],[700,650],[700,675],[700,700],[700,725],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[725,600],[725,625],[725,650],[725,675],[725,700],[725,725],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[750,600],[750,625],[750,650],[750,675],[750,700],[750,725],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[775,600],[775,625],[775,650],[775,675],[775,700],[775,725],[800,25],[800,50],[800,75],[800,100],[800,125],[800,150],[800,175],[800,200],[800,225],[800,250],[800,275],[800,300],[800,325],[800,350],[800,375],[800,400],[800,425],[800,450],[800,475],[800,500],[800,525],[800,550],[800,575],[800,600],[800,625],[800,650],[800,675],[800,700],[800,725],[825,25],[825,50],[825,75],[825,100],[825,125],[825,150],[825,175],[825,200],[825,225],[825,250],[825,275],[825,300],[825,325],[825,350],[825,375],[825,400],[825,425],[825,450],[825,475],[825,500],[825,525],[825,550],[825,575],[825,600],[825,625],[825,650],[825,675],[825,700],[825,725],[850,25],[850,50],[850,75],[850,100],[850,125],[850,150],[850,175],[850,200],[850,225],[850,250],[850,275],[850,300],[850,325],[850,350],[850,375],[850,400],[850,425],[850,450],[850,475],[850,500],[850,525],[850,550],[850,575],[850,600],[850,625],[850,650],[850,675],[850,700],[850,725],[875,25],[875,50],[875,75],[875,100],[875,125],[875,150],[875,175],[875,200],[875,225],[875,250],[875,275],[875,300],[875,325],[875,350],[875,375],[875,400],[875,425],[875,450],[875,475],[875,500],[875,525],[875,550],[875,575],[875,600],[875,625],[875,650],[875,675],[875,700],[875,725],[900,25],[900,50],[900,75],[900,100],[900,125],[900,150],[900,175],[900,200],[900,225],[900,250],[900,275],[900,300],[900,325],[900,350],[900,375],[900,400],[900,425],[900,450],[900,475],[900,500],[900,525],[900,550],[900,575],[900,600],[900,625],[900,650],[900,675],[900,700],[900,725],[925,25],[925,50],[925,75],[925,100],[925,125],[925,150],[925,175],[925,200],[925,225],[925,250],[925,275],[925,300],[925,325],[925,350],[925,375],[925,400],[925,425],[925,450],[925,475],[925,500],[925,525],[925,550],[925,575],[925,600],[925,625],[925,650],[925,675],[925,700],[925,725],[950,25],[950,50],[950,75],[950,100],[950,125],[950,150],[950,175],[950,200],[950,225],[950,250],[950,275],[950,300],[950,325],[950,350],[950,375],[950,400],[950,425],[950,450],[950,475],[950,500],[950,525],[950,550],[950,575],[950,600],[950,625],[950,650],[950,675],[950,700],[950,725],[975,25],[975,50],[975,75],[975,100],[975,125],[975,150],[975,175],[975,200],[975,225],[975,250],[975,275],[975,300],[975,325],[975,350],[975,375],[975,400],[975,425],[975,450],[975,475],[975,500],[975,525],[975,550],[975,575],[975,600],[975,625],[975,650],[975,675],[975,700],[975,725],[1e3,25],[1e3,50],[1e3,75],[1e3,100],[1e3,125],[1e3,150],[1e3,175],[1e3,200],[1e3,225],[1e3,250],[1e3,275],[1e3,300],[1e3,325],[1e3,350],[1e3,375],[1e3,400],[1e3,425],[1e3,450],[1e3,475],[1e3,500],[1e3,525],[1e3,550],[1e3,575],[1e3,600],[1e3,625],[1e3,650],[1e3,675],[1e3,700],[1e3,725],[1025,25],[1025,50],[1025,75],[1025,100],[1025,125],[1025,150],[1025,175],[1025,200],[1025,225],[1025,250],[1025,275],[1025,300],[1025,325],[1025,350],[1025,375],[1025,400],[1025,425],[1025,450],[1025,475],[1025,500],[1025,525],[1025,550],[1025,575],[1025,600],[1025,625],[1025,650],[1025,675],[1025,700],[1025,725],[1050,25],[1050,50],[1050,75],[1050,100],[1050,125],[1050,150],[1050,175],[1050,200],[1050,225],[1050,250],[1050,275],[1050,300],[1050,325],[1050,350],[1050,375],[1050,400],[1050,425],[1050,450],[1050,475],[1050,500],[1050,525],[1050,550],[1050,575],[1050,600],[1050,625],[1050,650],[1050,675],[1050,700],[1050,725],[1075,25],[1075,50],[1075,75],[1075,100],[1075,125],[1075,150],[1075,175],[1075,200],[1075,225],[1075,250],[1075,275],[1075,300],[1075,325],[1075,350],[1075,375],[1075,400],[1075,425],[1075,450],[1075,475],[1075,500],[1075,525],[1075,550],[1075,575],[1075,600],[1075,625],[1075,650],[1075,675],[1075,700],[1075,725],[1100,25],[1100,50],[1100,75],[1100,100],[1100,125],[1100,150],[1100,175],[1100,200],[1100,225],[1100,250],[1100,275],[1100,300],[1100,325],[1100,350],[1100,375],[1100,400],[1100,425],[1100,450],[1100,475],[1100,500],[1100,525],[1100,550],[1100,575],[1100,600],[1100,625],[1100,650],[1100,675],[1100,700],[1100,725],[1125,25],[1125,50],[1125,75],[1125,100],[1125,125],[1125,150],[1125,175],[1125,200],[1125,225],[1125,250],[1125,275],[1125,300],[1125,325],[1125,350],[1125,375],[1125,400],[1125,425],[1125,450],[1125,475],[1125,500],[1125,525],[1125,550],[1125,575],[1125,600],[1125,625],[1125,650],[1125,675],[1125,700],[1125,725],[1150,25],[1150,50],[1150,75],[1150,100],[1150,125],[1150,150],[1150,175],[1150,200],[1150,225],[1150,250],[1150,275],[1150,300],[1150,325],[1150,350],[1150,375],[1150,400],[1150,425],[1150,450],[1150,475],[1150,500],[1150,525],[1150,550],[1150,575],[1150,600],[1150,625],[1150,650],[1150,675],[1150,700],[1150,725],[1175,25],[1175,50],[1175,75],[1175,100],[1175,125],[1175,150],[1175,175],[1175,200],[1175,225],[1175,250],[1175,275],[1175,300],[1175,325],[1175,350],[1175,375],[1175,400],[1175,425],[1175,450],[1175,475],[1175,500],[1175,525],[1175,550],[1175,575],[1175,600],[1175,625],[1175,650],[1175,675],[1175,700],[1175,725],[1200,25],[1200,50],[1200,75],[1200,100],[1200,125],[1200,150],[1200,175],[1200,200],[1200,225],[1200,250],[1200,275],[1200,300],[1200,325],[1200,350],[1200,375],[1200,400],[1200,425],[1200,450],[1200,475],[1200,500],[1200,525],[1200,550],[1200,575],[1200,600],[1200,625],[1200,650],[1200,675],[1200,700],[1200,725],[1225,25],[1225,50],[1225,75],[1225,100],[1225,125],[1225,150],[1225,175],[1225,200],[1225,225],[1225,250],[1225,275],[1225,300],[1225,325],[1225,350],[1225,375],[1225,400],[1225,425],[1225,450],[1225,475],[1225,500],[1225,525],[1225,550],[1225,575],[1225,600],[1225,625],[1225,650],[1225,675],[1225,700],[1225,725],[1250,25],[1250,50],[1250,75],[1250,100],[1250,125],[1250,150],[1250,175],[1250,200],[1250,225],[1250,250],[1250,275],[1250,300],[1250,325],[1250,350],[1250,375],[1250,400],[1250,425],[1250,450],[1250,475],[1250,500],[1250,525],[1250,550],[1250,575],[1250,600],[1250,625],[1250,650],[1250,675],[1250,700],[1250,725],[1275,25],[1275,50],[1275,75],[1275,100],[1275,125],[1275,150],[1275,175],[1275,200],[1275,225],[1275,250],[1275,275],[1275,300],[1275,325],[1275,350],[1275,375],[1275,400],[1275,425],[1275,450],[1275,475],[1275,500],[1275,525],[1275,550],[1275,575],[1275,600],[1275,625],[1275,650],[1275,675],[1275,700],[1275,725],[1300,25],[1300,50],[1300,75],[1300,100],[1300,125],[1300,150],[1300,175],[1300,200],[1300,225],[1300,250],[1300,275],[1300,300],[1300,325],[1300,350],[1300,375],[1300,400],[1300,425],[1300,450],[1300,475],[1300,500],[1300,525],[1300,550],[1300,575],[1300,600],[1300,625],[1300,650],[1300,675],[1300,700],[1300,725],[1325,25],[1325,50],[1325,75],[1325,100],[1325,125],[1325,150],[1325,175],[1325,200],[1325,225],[1325,250],[1325,275],[1325,300],[1325,325],[1325,350],[1325,375],[1325,400],[1325,425],[1325,450],[1325,475],[1325,500],[1325,525],[1325,550],[1325,575],[1325,600],[1325,625],[1325,650],[1325,675],[1325,700],[1325,725],[1350,25],[1350,50],[1350,75],[1350,100],[1350,125],[1350,150],[1350,175],[1350,200],[1350,225],[1350,250],[1350,275],[1350,300],[1350,325],[1350,350],[1350,375],[1350,400],[1350,425],[1350,450],[1350,475],[1350,500],[1350,525],[1350,550],[1350,575],[1350,600],[1350,625],[1350,650],[1350,675],[1350,700],[1350,725],[1375,25],[1375,50],[1375,75],[1375,100],[1375,125],[1375,150],[1375,175],[1375,200],[1375,225],[1375,250],[1375,275],[1375,300],[1375,325],[1375,350],[1375,375],[1375,400],[1375,425],[1375,450],[1375,475],[1375,500],[1375,525],[1375,550],[1375,575],[1375,600],[1375,625],[1375,650],[1375,675],[1375,700],[1375,725],[1400,25],[1400,50],[1400,75],[1400,100],[1400,125],[1400,150],[1400,175],[1400,200],[1400,225],[1400,250],[1400,275],[1400,300],[1400,325],[1400,350],[1400,375],[1400,400],[1400,425],[1400,450],[1400,475],[1400,500],[1400,525],[1400,550],[1400,575],[1400,600],[1400,625],[1400,650],[1400,675],[1400,700],[1400,725],[1425,25],[1425,50],[1425,75],[1425,100],[1425,125],[1425,150],[1425,175],[1425,200],[1425,225],[1425,250],[1425,275],[1425,300],[1425,325],[1425,350],[1425,375],[1425,400],[1425,425],[1425,450],[1425,475],[1425,500],[1425,525],[1425,550],[1425,575],[1425,600],[1425,625],[1425,650],[1425,675],[1425,700],[1425,725],[1450,25],[1450,50],[1450,75],[1450,100],[1450,125],[1450,150],[1450,175],[1450,200],[1450,225],[1450,250],[1450,275],[1450,300],[1450,325],[1450,350],[1450,375],[1450,400],[1450,425],[1450,450],[1450,475],[1450,500],[1450,525],[1450,550],[1450,575],[1450,600],[1450,625],[1450,650],[1450,675],[1450,700],[1450,725],[1475,25],[1475,50],[1475,75],[1475,100],[1475,125],[1475,150],[1475,175],[1475,200],[1475,225],[1475,250],[1475,275],[1475,300],[1475,325],[1475,350],[1475,375],[1475,400],[1475,425],[1475,450],[1475,475],[1475,500],[1475,525],[1475,550],[1475,575],[1475,600],[1475,625],[1475,650],[1475,675],[1475,700],[1475,725],[1500,25],[1500,50],[1500,75],[1500,100],[1500,125],[1500,150],[1500,175],[1500,200],[1500,225],[1500,250],[1500,275],[1500,300],[1500,325],[1500,350],[1500,375],[1500,400],[1500,425],[1500,450],[1500,475],[1500,500],[1500,525],[1500,550],[1500,575],[1500,600],[1500,625],[1500,650],[1500,675],[1500,700],[1500,725],[1525,25],[1525,50],[1525,75],[1525,100],[1525,125],[1525,150],[1525,175],[1525,200],[1525,225],[1525,250],[1525,275],[1525,300],[1525,325],[1525,350],[1525,375],[1525,400],[1525,425],[1525,450],[1525,475],[1525,500],[1525,525],[1525,550],[1525,575],[1525,600],[1525,625],[1525,650],[1525,675],[1525,700],[1525,725],[1550,25],[1550,50],[1550,75],[1550,100],[1550,125],[1550,150],[1550,175],[1550,200],[1550,225],[1550,250],[1550,275],[1550,300],[1550,325],[1550,350],[1550,375],[1550,400],[1550,425],[1550,450],[1550,475],[1550,500],[1550,525],[1550,550],[1550,575],[1550,600],[1550,625],[1550,650],[1550,675],[1550,700],[1550,725],[1575,25],[1575,50],[1575,75],[1575,100],[1575,125],[1575,150],[1575,175],[1575,200],[1575,225],[1575,250],[1575,275],[1575,300],[1575,325],[1575,350],[1575,375],[1575,400],[1575,425],[1575,450],[1575,475],[1575,500],[1575,525],[1575,550],[1575,575],[1575,600],[1575,625],[1575,650],[1575,675],[1575,700],[1575,725],[1600,25],[1600,50],[1600,75],[1600,100],[1600,125],[1600,150],[1600,175],[1600,200],[1600,225],[1600,250],[1600,275],[1600,300],[1600,325],[1600,350],[1600,375],[1600,400],[1600,425],[1600,450],[1600,475],[1600,500],[1600,525],[1600,550],[1600,575],[1600,600],[1600,625],[1600,650],[1600,675],[1600,700],[1600,725],[1625,25],[1625,50],[1625,75],[1625,100],[1625,125],[1625,150],[1625,175],[1625,200],[1625,225],[1625,250],[1625,275],[1625,300],[1625,325],[1625,350],[1625,375],[1625,400],[1625,425],[1625,450],[1625,475],[1625,500],[1625,525],[1625,550],[1625,575],[1625,600],[1625,625],[1625,650],[1625,675],[1625,700],[1625,725],[1650,25],[1650,50],[1650,75],[1650,100],[1650,125],[1650,150],[1650,175],[1650,200],[1650,225],[1650,250],[1650,275],[1650,300],[1650,325],[1650,350],[1650,375],[1650,400],[1650,425],[1650,450],[1650,475],[1650,500],[1650,525],[1650,550],[1650,575],[1650,600],[1650,625],[1650,650],[1650,675],[1650,700],[1650,725],[1675,25],[1675,50],[1675,75],[1675,100],[1675,125],[1675,150],[1675,175],[1675,200],[1675,225],[1675,250],[1675,275],[1675,300],[1675,325],[1675,350],[1675,375],[1675,400],[1675,425],[1675,450],[1675,475],[1675,500],[1675,525],[1675,550],[1675,575],[1675,600],[1675,625],[1675,650],[1675,675],[1675,700],[1675,725],[1700,25],[1700,50],[1700,75],[1700,100],[1700,125],[1700,150],[1700,175],[1700,200],[1700,225],[1700,250],[1700,275],[1700,300],[1700,325],[1700,350],[1700,375],[1700,400],[1700,425],[1700,450],[1700,475],[1700,500],[1700,525],[1700,550],[1700,575],[1700,600],[1700,625],[1700,650],[1700,675],[1700,700],[1700,725],[1725,25],[1725,50],[1725,75],[1725,100],[1725,125],[1725,150],[1725,175],[1725,200],[1725,225],[1725,250],[1725,275],[1725,300],[1725,325],[1725,350],[1725,375],[1725,400],[1725,425],[1725,450],[1725,475],[1725,500],[1725,525],[1725,550],[1725,575],[1725,600],[1725,625],[1725,650],[1725,675],[1725,700],[1725,725],[1750,25],[1750,50],[1750,75],[1750,100],[1750,125],[1750,150],[1750,175],[1750,200],[1750,225],[1750,250],[1750,275],[1750,300],[1750,325],[1750,350],[1750,375],[1750,400],[1750,425],[1750,450],[1750,475],[1750,500],[1750,525],[1750,550],[1750,575],[1750,600],[1750,625],[1750,650],[1750,675],[1750,700],[1750,725],[1775,25],[1775,50],[1775,75],[1775,100],[1775,125],[1775,150],[1775,175],[1775,200],[1775,225],[1775,250],[1775,275],[1775,300],[1775,325],[1775,350],[1775,375],[1775,400],[1775,425],[1775,450],[1775,475],[1775,500],[1775,525],[1775,550],[1775,575],[1775,600],[1775,625],[1775,650],[1775,675],[1775,700],[1775,725],[1800,25],[1800,50],[1800,75],[1800,100],[1800,125],[1800,150],[1800,175],[1800,200],[1800,225],[1800,250],[1800,275],[1800,300],[1800,325],[1800,350],[1800,375],[1800,400],[1800,425],[1800,450],[1800,475],[1800,500],[1800,525],[1800,550],[1800,575],[1800,600],[1800,625],[1800,650],[1800,675],[1800,700],[1800,725],[1825,25],[1825,50],[1825,75],[1825,100],[1825,125],[1825,150],[1825,175],[1825,200],[1825,225],[1825,250],[1825,275],[1825,300],[1825,325],[1825,350],[1825,375],[1825,400],[1825,425],[1825,450],[1825,475],[1825,500],[1825,525],[1825,550],[1825,575],[1825,600],[1825,625],[1825,650],[1825,675],[1825,700],[1825,725],[1850,25],[1850,50],[1850,75],[1850,100],[1850,125],[1850,150],[1850,175],[1850,200],[1850,225],[1850,250],[1850,275],[1850,300],[1850,325],[1850,350],[1850,375],[1850,400],[1850,425],[1850,450],[1850,475],[1850,500],[1850,525],[1850,550],[1850,575],[1850,600],[1850,625],[1850,650],[1850,675],[1850,700],[1850,725],[1875,25],[1875,50],[1875,75],[1875,100],[1875,125],[1875,150],[1875,175],[1875,200],[1875,225],[1875,250],[1875,275],[1875,300],[1875,325],[1875,350],[1875,375],[1875,400],[1875,425],[1875,450],[1875,475],[1875,500],[1875,525],[1875,550],[1875,575],[1875,600],[1875,625],[1875,650],[1875,675],[1875,700],[1875,725],[1900,25],[1900,50],[1900,75],[1900,100],[1900,125],[1900,150],[1900,175],[1900,200],[1900,225],[1900,250],[1900,275],[1900,300],[1900,325],[1900,350],[1900,375],[1900,400],[1900,425],[1900,450],[1900,475],[1900,500],[1900,525],[1900,550],[1900,575],[1900,600],[1900,625],[1900,650],[1900,675],[1900,700],[1900,725],[1925,25],[1925,50],[1925,75],[1925,100],[1925,125],[1925,150],[1925,175],[1925,200],[1925,225],[1925,250],[1925,275],[1925,300],[1925,325],[1925,350],[1925,375],[1925,400],[1925,425],[1925,450],[1925,475],[1925,500],[1925,525],[1925,550],[1925,575],[1925,600],[1925,625],[1925,650],[1925,675],[1925,700],[1925,725],[1950,25],[1950,50],[1950,75],[1950,100],[1950,125],[1950,150],[1950,175],[1950,200],[1950,225],[1950,250],[1950,275],[1950,300],[1950,325],[1950,350],[1950,375],[1950,400],[1950,425],[1950,450],[1950,475],[1950,500],[1950,525],[1950,550],[1950,575],[1950,600],[1950,625],[1950,650],[1950,675],[1950,700],[1950,725],[1975,25],[1975,50],[1975,75],[1975,100],[1975,125],[1975,150],[1975,175],[1975,200],[1975,225],[1975,250],[1975,275],[1975,300],[1975,325],[1975,350],[1975,375],[1975,400],[1975,425],[1975,450],[1975,475],[1975,500],[1975,525],[1975,550],[1975,575],[1975,600],[1975,625],[1975,650],[1975,675],[1975,700],[1975,725],[2e3,25],[2e3,50],[2e3,75],[2e3,100],[2e3,125],[2e3,150],[2e3,175],[2e3,200],[2e3,225],[2e3,250],[2e3,275],[2e3,300],[2e3,325],[2e3,350],[2e3,375],[2e3,400],[2e3,425],[2e3,450],[2e3,475],[2e3,500],[2e3,525],[2e3,550],[2e3,575],[2e3,600],[2e3,625],[2e3,650],[2e3,675],[2e3,700],[2e3,725],[2025,25],[2025,50],[2025,75],[2025,100],[2025,125],[2025,150],[2025,175],[2025,200],[2025,225],[2025,250],[2025,275],[2025,300],[2025,325],[2025,350],[2025,375],[2025,400],[2025,425],[2025,450],[2025,475],[2025,500],[2025,525],[2025,550],[2025,575],[2025,600],[2025,625],[2025,650],[2025,675],[2025,700],[2025,725],[2050,25],[2050,50],[2050,75],[2050,100],[2050,125],[2050,150],[2050,175],[2050,200],[2050,225],[2050,250],[2050,275],[2050,300],[2050,325],[2050,350],[2050,375],[2050,400],[2050,425],[2050,450],[2050,475],[2050,500],[2050,525],[2050,550],[2050,575],[2050,600],[2050,625],[2050,650],[2050,675],[2050,700],[2050,725],[2075,25],[2075,50],[2075,75],[2075,100],[2075,125],[2075,150],[2075,175],[2075,200],[2075,225],[2075,250],[2075,275],[2075,300],[2075,325],[2075,350],[2075,375],[2075,400],[2075,425],[2075,450],[2075,475],[2075,500],[2075,525],[2075,550],[2075,575],[2075,600],[2075,625],[2075,650],[2075,675],[2075,700],[2075,725],[2100,25],[2100,50],[2100,75],[2100,100],[2100,125],[2100,150],[2100,175],[2100,200],[2100,225],[2100,250],[2100,275],[2100,300],[2100,325],[2100,350],[2100,375],[2100,400],[2100,425],[2100,450],[2100,475],[2100,500],[2100,525],[2100,550],[2100,575],[2100,600],[2100,625],[2100,650],[2100,675],[2100,700],[2100,725],[2125,25],[2125,50],[2125,75],[2125,100],[2125,125],[2125,150],[2125,175],[2125,200],[2125,225],[2125,250],[2125,275],[2125,300],[2125,325],[2125,350],[2125,375],[2125,400],[2125,425],[2125,450],[2125,475],[2125,500],[2125,525],[2125,550],[2125,575],[2125,600],[2125,625],[2125,650],[2125,675],[2125,700],[2125,725],[2150,25],[2150,50],[2150,75],[2150,100],[2150,125],[2150,150],[2150,175],[2150,200],[2150,225],[2150,250],[2150,275],[2150,300],[2150,325],[2150,350],[2150,375],[2150,400],[2150,425],[2150,450],[2150,475],[2150,500],[2150,525],[2150,550],[2150,575],[2150,600],[2150,625],[2150,650],[2150,675],[2150,700],[2150,725],[2175,25],[2175,50],[2175,75],[2175,100],[2175,125],[2175,150],[2175,175],[2175,200],[2175,225],[2175,250],[2175,275],[2175,300],[2175,325],[2175,350],[2175,375],[2175,400],[2175,425],[2175,450],[2175,475],[2175,500],[2175,525],[2175,550],[2175,575],[2175,600],[2175,625],[2175,650],[2175,675],[2175,700],[2175,725],[2200,25],[2200,50],[2200,75],[2200,100],[2200,125],[2200,150],[2200,175],[2200,200],[2200,225],[2200,250],[2200,275],[2200,300],[2200,325],[2200,350],[2200,375],[2200,400],[2200,425],[2200,450],[2200,475],[2200,500],[2200,525],[2200,550],[2200,575],[2200,600],[2200,625],[2200,650],[2200,675],[2200,700],[2200,725],[2225,25],[2225,50],[2225,75],[2225,100],[2225,125],[2225,150],[2225,175],[2225,200],[2225,225],[2225,250],[2225,275],[2225,300],[2225,325],[2225,350],[2225,375],[2225,400],[2225,425],[2225,450],[2225,475],[2225,500],[2225,525],[2225,550],[2225,575],[2225,600],[2225,625],[2225,650],[2225,675],[2225,700],[2225,725],[2250,25],[2250,50],[2250,75],[2250,100],[2250,125],[2250,150],[2250,175],[2250,200],[2250,225],[2250,250],[2250,275],[2250,300],[2250,325],[2250,350],[2250,375],[2250,400],[2250,425],[2250,450],[2250,475],[2250,500],[2250,525],[2250,550],[2250,575],[2250,600],[2250,625],[2250,650],[2250,675],[2250,700],[2250,725],[2275,25],[2275,50],[2275,75],[2275,100],[2275,125],[2275,150],[2275,175],[2275,200],[2275,225],[2275,250],[2275,275],[2275,300],[2275,325],[2275,350],[2275,375],[2275,400],[2275,425],[2275,450],[2275,475],[2275,500],[2275,525],[2275,550],[2275,575],[2275,600],[2275,625],[2275,650],[2275,675],[2275,700],[2275,725],[2300,25],[2300,50],[2300,75],[2300,100],[2300,125],[2300,150],[2300,175],[2300,200],[2300,225],[2300,250],[2300,275],[2300,300],[2300,325],[2300,350],[2300,375],[2300,400],[2300,425],[2300,450],[2300,475],[2300,500],[2300,525],[2300,550],[2300,575],[2300,600],[2300,625],[2300,650],[2300,675],[2300,700],[2300,725],[2325,25],[2325,50],[2325,75],[2325,100],[2325,125],[2325,150],[2325,175],[2325,200],[2325,225],[2325,250],[2325,275],[2325,300],[2325,325],[2325,350],[2325,375],[2325,400],[2325,425],[2325,450],[2325,475],[2325,500],[2325,525],[2325,550],[2325,575],[2325,600],[2325,625],[2325,650],[2325,675],[2325,700],[2325,725]]},{node:"TABLE",m:[[1,0,0,2340],[0,1,0,0],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[660,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725]]},{node:"TABLE",m:[[1,0,0,2340],[0,1,0,740],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[660,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725]]}],origins:{OPA:[900,458.75,115],LASER:[800,900,135],KCB2:[2800,824.99994,535],ND:[1723.65002,443.75,135],CHOP:[1810.00012,575,135],YAG:[1208.7,1286.25,135],SPEC:[1518.49988,844,586],SPEC_EXIT:[1330.49988,754,586],BS_PM:[1723.65002,480,135],BS_QD:[2675,950,535],BS_SRC:[1152,900,135],CCD2:[1330.49988,714,586],COMB:[2107.5,650,135],COMMON_L1:[2320,650,135],DL1:[1200,330,135],DL2:[1200,370,135],F1:[2375,650,135],F2:[2375,650,535],F3:[2475,650,135],F4:[2475,650,535],G1:[2675,650,535],L_P1:[1760,575,135],L_P2:[1927.94995,488.75,135],L_RET1:[2500,950,535],L_RET2:[2350,950,535],L_RET3:[2275,950,535],L_SPEC:[1595,844,586],L_W:[1112.1,1286.25,135],PH:[1690,900.00012,586],PM_TURN:[1865,480,135],POWER:[1865,250,135],R01:[1022.80005,458.75,115],R02:[1022.80005,208.75,115],R03:[1625,208.75,135],R04:[1625,330,135],R05:[1723.65002,370,135],R06:[1723.65002,575,135],R07:[1927.94995,575,135],R08:[1927.95,380,135],R09:[2107.5,380,135],SIG_FOLD:[2075,1250,535],SIG_LIFT_HIGH:[1689.99988,969,586],SIG_LIFT_LOW:[1689.99988,969,535],SL:[1552.5,844,586],SRC_M1:[1898.45,650,135],W01:[1152,990,135],W02:[960.9,990,135],W03:[1426.05,1093.75,135],W04:[960.9,1110,135],W05:[1426.05,1172.5,135],W06:[960.9,1188.75,135],W07:[960.9,1286.25,135],W08:[1516.35,1008.75,135],W09:[1370.4,1008.75,135],W10:[1370.4,931.25,135],W11:[1898.45,780,135],CURVE1:[1516.35,1286.25,135],CURVE2:[1819.8,931.25,135],CURVE3:[1370.4,780,135],AP_W1:[1516.35,1123.75,135],AP_W2:[1525,931.25,135],AP_W3:[1511.1,780,135],AP_W4:[1989.14819,650,135],AP_P1:[1494.3,208.75,135],AP_P2:[2019.3,380,135],U_W_PLATE:[1764.43604,780,135],U_P_PLATE:[1397.98596,208.75,135],P_F1:[1225,208.75,115],P_F2:[1225,208.75,195],P_F3:[1325,208.75,195],P_F4:[1325,208.75,135],COMMON_ND15:[2155,650,135],COMMON_AP:[2210,650,135],COMMON_AP2:[2265,650,135],L_RET4:[2175,950,535],L_SCAN1:[2075,1025,535],L_SCAN2:[2075,1100,535],SIG_FOLD2:[1689.99988,1250,535],SPEC_FOLD:[1690,844,586],CRYO_EXT:[2800,825,418],GALVO_IN:[2104,950,535],GALVO_OUT:[2075,979,535],CRYO_FOLD1:[2800,949.99994,535],U_W_BAR:[1898.44995,705,135],PROBE_OUT:[1152,961,135],PUMP_OUT:[956,458.75,115],OPA_INPUT:[887,500,135],CW_LIFT_LOW:[2200,1725,135],CW_LIFT_HIGH:[2200,1725,535],CW_L1:[1250,1435,135],CW_L2:[1375,1435,135],IM_L1:[2320,1425,535],IM_L2:[2360,1425,535],IM_L3:[2395,1425,535],IM_CAM_L1:[2325,1600,535],IM_CAM_L2:[2385,1600,535],CW_M1:[1600,1435,135],CW_M2:[1600,1085,135],CW_M3:[1850,1085,135],CW_M4:[1850,1435,135],CW_M5:[2200,1435,135],CW_UPPER_M:[2200,1175,535],IM_CAM_M:[2425,1600,535],IM_COUPLER:[2425,950,535],IM_ILLUM_BS:[2425,1425,535],CW_FLIP_BS:[2075,1175,535],CW_FW:[1975,1435,135],CW_ND:[2100,1435,135],CW_LASER:[1100,1435,135],IM_WHITE_SOURCE:[2280,1425,535],IM_CAMERA:[2254.94995,1600,535],SPEC_SIDE:[1205.5,844,586],SIDE_DETECTOR:[1194.93994,844,586],SPEC_SHUTTER:[1571.5,844,586],CW_A1:[2174,1175,535],CW_A2:[2138,1175,535],PM_IRIS:[1865,337,135]},cameras:{NM_01_Survey:{matrix:[[.8441087007522583,-.2621982991695404,.46768853068351746,4460],[.536172091960907,.41278505325317383,-.7362934350967407,-3650],[39681648189571206e-24,.8722732067108154,.48901885747909546,3150],[0,0,0,1]],width:4090}},ports:{OPA:[1,0,0],LASER:[1,0,0],KCB2:[30908619663705394e-24,.7071067690849304,-.7071067690849304],ND:[0,1,0],CHOP:[-1,7549790126404332e-23,0],YAG:[1,0,0],SPEC:[1,0,0],SPEC_EXIT:[-7549790126404332e-23,-1,0],BS_PM:[.7071067690849304,-.7071067690849304,0],BS_QD:[-.7071067690849304,.7071067690849304,0],BS_SRC:[.7071069478988647,-.7071065902709961,0],CCD2:[7549790126404332e-23,1,0],COMB:[.7071067094802856,-.7071068286895752,0],COMMON_L1:[1,0,0],DL1:[.7071067094802856,.7071067690849304,0],DL2:[.7071067094802856,-.7071067690849304,0],F1:[-.7071067690849304,0,.7071067690849304],F2:[.12218325585126877,0,-.9925075173377991],F3:[-.12218325585126877,0,.9925075173377991],F4:[.7071067690849304,0,-.7071067690849304],G1:[-.7071067690849304,.7071068286895752,0],L_P1:[1,6357302595461078e-23,0],L_P2:[0,-1,0],L_RET1:[1,0,0],L_RET2:[1,0,0],L_RET3:[1,0,0],L_SPEC:[-1,7549790126404332e-23,0],L_W:[1,0,0],PH:[0,-1,0],PM_TURN:[-.7071067690849304,-.7071067690849304,0],POWER:[0,1,0],R01:[-.7071067094802856,-.7071067690849304,0],R02:[.70710688829422,.7071066498756409,0],R03:[-.7071066498756409,.70710688829422,0],R04:[-.70710688829422,-.7071066498756409,0],R05:[-.7071066498756409,.70710688829422,0],R06:[.7071066498756409,-.70710688829422,0],R07:[-.7071067690849304,-.7071067094802856,0],R08:[.7071067094802856,.7071067690849304,0],R09:[-.7071067094802856,.7071067690849304,0],SIG_FOLD:[-.7071068286895752,-.7071067094802856,0],SIG_LIFT_HIGH:[-5338507591545749e-23,-.7071067690849304,-.7071067690849304],SIG_LIFT_LOW:[5338507591545749e-23,.7071067690849304,.7071067690849304],SL:[-1,7549790126404332e-23,0],SRC_M1:[.70710688829422,.7071066498756409,0],W01:[-.7071067094802856,-.7071067094802856,0],W02:[.9939860105514526,.10950691252946854,0],W03:[-.9957464337348938,-.09213576465845108,0],W04:[.9987838864326477,.049302197992801666,0],W05:[-.9987838268280029,-.04930272698402405,0],W06:[.7193447947502136,.6946532130241394,0],W07:[.7071068286895752,-.7071067094802856,0],W08:[-.7071067690849304,.7071067690849304,0],W09:[.7071067690849304,-.7071067094802856,0],W10:[.7071068286895752,.7071067094802856,0],W11:[-.7071068286895752,-.7071067094802856,0],CURVE1:[-.7071067094802856,-.7071067690849304,0],CURVE2:[-.986854076385498,-.1616138517856598,0],CURVE3:[.9868539571762085,.16161394119262695,0],AP_W1:[-4371138828673793e-23,-1,0],AP_W2:[1,0,0],AP_W3:[1,0,0],AP_W4:[1,0,0],AP_P1:[1,0,0],AP_P2:[1,0,0],U_W_PLATE:[1,0,0],U_P_PLATE:[1,0,0],P_F1:[-.7071067690849304,0,.7071067690849304],P_F2:[.7071067690849304,0,-.7071067690849304],P_F3:[-.7071067690849304,0,-.7071067690849304],P_F4:[.7071067690849304,0,.7071067690849304],COMMON_ND15:[1,0,0],COMMON_AP:[1,0,0],COMMON_AP2:[1,0,0],L_RET4:[1,0,0],L_SCAN1:[4371138828673793e-23,1,0],L_SCAN2:[4371138828673793e-23,1,0],SIG_FOLD2:[.7071066498756409,-.70710688829422,0],SPEC_FOLD:[-.7071067690849304,.7071067690849304,0],CRYO_EXT:[0,0,1],GALVO_IN:[1,0,0],GALVO_OUT:[0,1,0],CRYO_FOLD1:[-.7071068286895752,-.7071067094802856,0],U_W_BAR:[-4371138828673793e-23,-1,0],PROBE_OUT:[0,1,0],PUMP_OUT:[1,0,0],OPA_INPUT:[0,-1,0],CW_LIFT_LOW:[0,-.7071067690849304,.7071067690849304],CW_LIFT_HIGH:[0,-.7071067690849304,-.7071067690849304],CW_L1:[1,0,0],CW_L2:[1,0,0],IM_L1:[1,-9482846508035436e-24,0],IM_L2:[1,-9482846508035436e-24,0],IM_L3:[1,-9482846508035436e-24,0],IM_CAM_L1:[1,-9482846508035436e-24,0],IM_CAM_L2:[1,-9482846508035436e-24,0],CW_M1:[.7071067690849304,.7071067690849304,0],CW_M2:[-.7071067690849304,-.7071067690849304,0],CW_M3:[.7071067690849304,-.7071067690849304,0],CW_M4:[-.7071067690849304,.7071067690849304,0],CW_M5:[.7071067690849304,-.7071067690849304,0],CW_UPPER_M:[.7071067690849304,-.7071067690849304,0],IM_CAM_M:[.7071067690849304,.7071067690849304,0],IM_COUPLER:[-.7071067690849304,-.7071067690849304,0],IM_ILLUM_BS:[.7071067690849304,.7071067690849304,0],CW_FLIP_BS:[-.7071067690849304,.7071067690849304,0],CW_FW:[1,0,0],CW_ND:[1,0,0],CW_LASER:[1,0,0],IM_WHITE_SOURCE:[1,0,0],IM_CAMERA:[1,0,0],SPEC_SIDE:[-1,0,0],SIDE_DETECTOR:[1,0,0],SPEC_SHUTTER:[1,0,0],CW_A1:[-1,0,0],CW_A2:[-1,0,0],PM_IRIS:[0,-1,0]},routes:[{family:"pump",ids:["PUMP_OUT","R01","R02","P_F1","P_F2","P_F3","P_F4","U_P_PLATE","AP_P1","R03","R04","DL1","DL2","R05","ND","BS_PM","R06","L_P1","CHOP","R07","L_P2","R08","AP_P2","R09","COMB"],points:[[956,458.75,115],[1022.80005,458.75,115],[1022.80005,208.75,115],[1225,208.75,115],[1225,208.75,195],[1325,208.75,195],[1325,208.75,135],[1397.98596,208.75,135],[1494.30005,208.75,135],[1625,208.75,135],[1625,330,135],[1200,330,135],[1200,370,135],[1723.65002,370,135],[1723.65002,443.75,135],[1723.65002,480,135],[1723.65002,575,135],[1760,575,135],[1810.00012,575,135],[1927.94995,575,135],[1927.94995,488.75,135],[1927.94995,380,135],[2019.30005,380,135],[2107.5,380,135],[2107.5,650,135]]},{family:"power_monitor",ids:["BS_PM","PM_TURN","PM_IRIS","POWER"],points:[[1723.65002,480,135],[1865,480,135],[1865,337,135],[1865,250,135]]},{family:"fundamental",ids:["PROBE_OUT","W01","W02","W03","W04","W05","W06","W07","L_W","YAG"],points:[[1152,961,135],[1152,990,135],[960.90002,990,135],[1426.05005,1093.75,135],[960.90002,1110,135],[1426.05005,1172.5,135],[960.90002,1188.75,135],[960.90002,1286.25,135],[1112.09998,1286.25,135],[1208.69995,1286.25,135]]},{family:"probe",ids:["YAG","CURVE1","AP_W1","W08","W09","W10","AP_W2","CURVE2","CURVE3","AP_W3","U_W_PLATE","W11","U_W_BAR","SRC_M1","AP_W4","COMB"],points:[[1208.69995,1286.25,135],[1516.34998,1286.25,135],[1516.34998,1123.75,135],[1516.34998,1008.75,135],[1370.40002,1008.75,135],[1370.40002,931.25,135],[1525,931.25,135],[1819.80005,931.25,135],[1370.40002,780,135],[1511.09998,780,135],[1764.43604,780,135],[1898.44995,780,135],[1898.44995,705,135],[1898.44995,650,135],[1989.14819,650,135],[2107.5,650,135]]},{family:"common_red_white",ids:["COMB","COMMON_ND15","COMMON_AP","COMMON_AP2","COMMON_L1","F1","F2","F3","F4","G1","BS_QD","CRYO_FOLD1","KCB2","CRYO_EXT"],points:[[2107.5,650,135],[2155,650,135],[2210,650,135],[2265,650,135],[2320,650,135],[2375,650,135],[2375,650,535],[2475,650,135],[2475,650,535],[2675,650,535],[2675,950,535],[2800,949.99994,535],[2800,824.99994,535],[2800,825,418]]},{family:"collection",ids:["CRYO_EXT","KCB2","CRYO_FOLD1","BS_QD","L_RET1","IM_COUPLER","L_RET2","L_RET3","L_RET4","GALVO_IN"],points:[[2800,825,418],[2800,824.99994,535],[2800,949.99994,535],[2675,950,535],[2500,950,535],[2425,950,535],[2350,950,535],[2275,950,535],[2175,950,535],[2104,950,535]]},{family:"collection",ids:["GALVO_OUT","L_SCAN1","L_SCAN2","SIG_FOLD","SIG_FOLD2","SIG_LIFT_LOW","SIG_LIFT_HIGH","PH","SPEC_FOLD","L_SPEC","SL","SPEC"],points:[[2075,979,535],[2075,1025,535],[2075,1100,535],[2075,1250,535],[1689.99988,1250,535],[1690,969,535],[1690,969,586],[1690,900.00012,586],[1690,844,586],[1595,844,586],[1552.5,844,586],[1518.49988,844,586]]},{family:"collection",ids:["SPEC_EXIT","CCD2"],points:[[1330.4998779296875,754,586],[1330.4998779296875,714,586]]},{family:"collection",ids:["SPEC_SIDE","SIDE_DETECTOR"],points:[[1205.5,844,586],[1194.93994140625,844,586]]},{family:"cw_pl_660",ids:["CW_LASER","CW_L1","CW_L2","CW_M1","CW_M2","CW_M3","CW_M4","CW_FW","CW_ND","CW_M5","CW_LIFT_LOW","CW_LIFT_HIGH","CW_UPPER_M","CW_A1","CW_A2","CW_FLIP_BS","L_SCAN2","L_SCAN1","GALVO_OUT"],points:[[1100,1435,135],[1250,1435,135],[1375,1435,135],[1600,1435,135],[1600,1085,135],[1850,1085,135],[1850,1435,135],[1975,1435,135],[2100,1435,135],[2200,1435,135],[2200,1725,135],[2200,1725,535],[2200,1175,535],[2174,1175,535],[2138,1175,535],[2075,1175,535],[2075,1100,535],[2075,1025,535],[2075,979,535]]},{family:"cw_pl_660",ids:["GALVO_IN","L_RET4","L_RET3","L_RET2","IM_COUPLER","L_RET1","BS_QD","CRYO_FOLD1","KCB2","CRYO_EXT"],points:[[2104,950,535],[2175,950,535],[2275,950,535],[2350,950,535],[2425,950,535],[2500,950,535],[2675,950,535],[2800,949.9999389648438,535],[2800,824.9999389648438,535],[2800,825,418]]},{family:"collection",ids:["GALVO_OUT","L_SCAN1","L_SCAN2","CW_FLIP_BS","SIG_FOLD","SIG_FOLD2","SIG_LIFT_LOW","SIG_LIFT_HIGH","PH","SPEC_FOLD","L_SPEC","SL","SPEC"],points:[[2075,979,535],[2075,1025,535],[2075,1100,535],[2075,1175,535],[2075,1250,535],[1689.9998779296875,1250,535],[1690,969,535],[1690,969,586],[1690,900.0001220703125,586],[1690,844,586],[1595,844,586],[1552.5,844,586],[1518.4998779296875,844,586]]},{family:"white_illumination",ids:["IM_WHITE_SOURCE","IM_L1","IM_L2","IM_L3","IM_ILLUM_BS","IM_COUPLER","L_RET1","BS_QD","CRYO_FOLD1","KCB2","CRYO_EXT"],points:[[2280,1425,535],[2320,1425,535],[2360,1425,535],[2395,1425,535],[2425,1425,535],[2425,950,535],[2500,950,535],[2675,950,535],[2800,949.9999389648438,535],[2800,824.9999389648438,535],[2800,825,418]]},{family:"white_imaging_return",ids:["CRYO_EXT","KCB2","CRYO_FOLD1","BS_QD","L_RET1","IM_COUPLER","IM_ILLUM_BS","IM_CAM_M","IM_CAM_L2","IM_CAM_L1","IM_CAMERA"],points:[[2800,825,418],[2800,824.9999389648438,535],[2800,949.9999389648438,535],[2675,950,535],[2500,950,535],[2425,950,535],[2425,1425,535],[2425,1600,535],[2385,1600,535],[2325,1600,535],[2254.949951171875,1600,535]]}],layers:{upper:"upper",lift:"lift",F1:"lift",F2:"lift",F3:"lift",F4:"lift",SIG_LIFT_LOW:"upper",SIG_LIFT_HIGH:"upper",CURVE1:"lower",CURVE2:"lower",CURVE3:"lower",AP_W1:"lower",AP_W2:"lower",AP_W3:"lower",AP_W4:"lower",AP_P1:"lower",AP_P2:"lower",U_W_PLATE:"lower",U_P_PLATE:"lower",P_F1:"lower",P_F2:"lower",P_F3:"lower",P_F4:"lower",BS_SRC:"lower",COMB:"lower",OPA:"lower",lower:"lower",BS_PM:"lower",BS_QD:"upper",COMMON_ND15:"lower",COMMON_AP:"lower",COMMON_AP2:"lower",L_RET4:"upper",L_SCAN1:"upper",L_SCAN2:"upper",SIG_FOLD2:"upper",SPEC_FOLD:"upper",CRYO_EXT:"lift",CRYO_FOLD1:"upper",KCB2:"upper",SPEC:"upper",L_RET1:"upper",L_RET2:"upper",L_RET3:"upper",GALVO:"upper",U_W_BAR:"lower",OPA_INPUT:"lower",CW_LIFT_LOW:"lift",CW_LIFT_HIGH:"lift",CW_L1:"lower",CW_L2:"lower",IM_L1:"upper",IM_L2:"upper",IM_L3:"upper",IM_CAM_L1:"upper",IM_CAM_L2:"upper",CW_M1:"lower",CW_M2:"lower",CW_M3:"lower",CW_M4:"lower",CW_M5:"lower",CW_UPPER_M:"upper",IM_CAM_M:"upper",IM_COUPLER:"upper",IM_ILLUM_BS:"upper",CW_FLIP_BS:"upper",insert:"upper",CW_FW:"lower",CW_ND:"lower",CW_LASER:"lower",IM_WHITE_SOURCE:"upper",IM_CAMERA:"upper",SIDE_DETECTOR:"upper",SL:"upper",SPEC_SHUTTER:"upper",CW_A1:"upper",CW_A2:"upper",PH:"upper",L_W:"lower",L_SPEC:"upper",L_P1:"lower",L_P2:"lower",LASER:"lower",YAG:"lower",PM_IRIS:"lower",POWER:"lower",ND:"lower",DELAY_STAGE:"lower",CHOP:"lower",DL1:"lower",DL2:"lower",PM_TURN:"lower",R01:"lower",R02:"lower",R03:"lower",R04:"lower",R05:"lower",R06:"lower",R07:"lower",R08:"lower",R09:"lower",SRC_M1:"lower",W01:"lower",W02:"lower",W03:"lower",W04:"lower",W05:"lower",W06:"lower",W07:"lower",W08:"lower",W09:"lower",W10:"lower",W11:"lower",COMMON_L1:"lower",G1:"upper",CCD2:"upper",SIG_FOLD:"upper",blade:"upper"},closed:[1571.800048828125,844,586],finishes:[["CAMERA_REFERENCE_RECEIVER",[.014999999664723873,.02199999988079071,.02500000037252903],0,.20000000298023224],["CONTROLLED_DARK_housing__grey_lid",[.14000000059604645,.15000000596046448,.1599999964237213],.3499999940395355,.6000000238418579],["CONTROLLED_DARK_housing__grey_lid",[.14000000059604645,.15000000596046448,.1599999964237213],.3499999940395355,.6000000238418579],["CW_VARIABLE_ND_REFERENCE",[.09000000357627869,.10999999940395355,.10000000149011612],0,.15000000596046448],["HEX_A2_broached_reference",[.3199999928474426,.3400000035762787,.36000001430511475],1,.47999998927116394],["HEX_A2_satin_reference",[.3199999928474426,.3400000035762787,.36000001430511475],1,.3199999928474426],["LP_housing_red",[.30000001192092896,.009999999776482582,.017999999225139618],.3799999952316284,.3199999928474426],["LP_black_anodized",[.03500000014901161,.04500000178813934,.05999999865889549],.550000011920929,.30000001192092896],["LP_detector",[.03500000014901161,.017999999225139618,.032999999821186066],.30000001192092896,.25],["LP_enclosure_grey",[.2199999988079071,.27000001072883606,.3199999928474426],.699999988079071,.3799999952316284],["LP_modeled_polymer",[.04500000178813934,.052000001072883606,.057999998331069946],0,.550000011920929],["LP_optical_glass",[.36000001430511475,.5199999809265137,.5600000023841858],0,.11999999731779099],["LP_print",[.7200000286102295,.7300000190734863,.7200000286102295],0,.550000011920929],["LP_reflective_coating",[.7300000190734863,.7699999809265137,.800000011920929],.9599999785423279,.05999999865889549],["LP_satin_stainless",[.46000000834465027,.5199999809265137,.5899999737739563],.8799999952316284,.23000000417232513],["LP_warm_BE1",[.4000000059604645,.25999999046325684,.10000000149011612],.8199999928474426,.3100000023841858],["NEW_REFERENCE_OPTICAL_GLASS",[.20000000298023224,.3199999928474426,.36000001430511475],0,.07999999821186066],["NM \u2022 camera black",[.008999999612569809,.012000000104308128,.017999999225139618],.23999999463558197,.46000000834465027],["NM \u2022 gradient glass | display only",[.1599999964237213,.15000000596046448,.14499999582767487],0,.08799999952316284],["NM \u2022 machined steel",[.3700000047683716,.4000000059604645,.4399999976158142],.8399999737739563,.27000001072883606],["NM \u2022 natural anodized",[.47999998927116394,.5,.5299999713897705],.6800000071525574,.3700000047683716],["NM \u2022 oxide extrusion",[.026000000536441803,.03400000184774399,.04800000041723251],.6200000047683716,.3199999928474426],["NM \u2022 viewing target",[.1599999964237213,.027000000700354576,.017000000923871994],.18000000715255737,.5199999809265137],["PM_ND15_UNCONFIRMED_INSERT",[.10000000149011612,.07999999821186066,.054999999701976776],0,.11999999731779099],["PROBE_PASSIVE_ND_UNKNOWN",[.09000000357627869,.09000000357627869,.09000000357627869],0,.11999999731779099],["REVIEW_housing_textured_black",[.03799999877810478,.04100000113248825,.04500000178813934],.2800000011920929,.5199999809265137],["REVIEW_housing_textured_black",[.04500000178813934,.04899999871850014,.052000001072883606],.30000001192092896,.46000000834465027],["fixture_YAG",[.36000001430511475,.5199999809265137,.5600000023841858],0,.11999999731779099],["resource_hp_black_anodized_mount",[.05000000074505806,.06199999898672104,.07800000160932541],.47999998927116394,.36000001430511475],["resource_hp_black_anodized_mount.001",[.05000000074505806,.06199999898672104,.07800000160932541],.47999998927116394,.36000001430511475],["resource_hp_satin_silver_metal.005",[.6200000047683716,.6399999856948853,.6399999856948853],.9200000166893005,.20000000298023224]]};var _i={F1:{name:"F1",lo:[2326.051025578496,508.98660648725445,80.62457186291817],hi:[2422.180699126533,676.4146467722522,151.61362224314922],count:110968,indices:368118,bytes:552153,ib:130768,offset:0,id:0},F2:{name:"F2",lo:[2322.697541104798,508.9865232259656,496.182403113251],hi:[2399.249878021249,676.4147071296921,579.004850833918],count:110968,indices:368118,bytes:536723,ib:130770,offset:0,id:1},F3:{name:"F3",lo:[2450.750122939578,508.98663783542196,90.99514759016063],hi:[2523.4438734079117,676.4148296531324,176.99630850938627],count:110968,indices:368118,bytes:536765,ib:130768,offset:0,id:2},F4:{name:"F4",lo:[2427.819300254509,508.9863547726145,505.1283908025424],hi:[2525.121044852349,676.4147721958337,582.4133239880636],count:110968,indices:368118,bytes:550459,ib:130768,offset:0,id:3},SIG_LIFT_LOW:{name:"SIG_LIFT_LOW",lo:[1663.5703484147245,925.1975876382626,490.1783942715567],hi:[1831.0000702614004,1006.4778710585489,582.1534741610789],count:63835,indices:203502,bytes:313568,ib:71735,offset:0,id:4},SIG_LIFT_HIGH:{name:"SIG_LIFT_HIGH",lo:[1663.5702802563467,929.3437465480205,568.9996378842989],hi:[1831.0003595586466,1012.8022353030651,651.2951041826442],count:63835,indices:203502,bytes:314609,ib:71735,offset:0,id:5},CURVE1:{name:"CURVE1",lo:[1477.5645612865396,1240.1565322320125,-6],hi:[1561.1716096004702,1330.0521957447945,161.42942810058594],count:65399,indices:212364,bytes:320875,ib:74757,offset:0,id:6},CURVE2:{name:"CURVE2",lo:[1814.4068774447546,906.9784445382381,-6],hi:[1902.49093767695,962.6767101707068,161.42942810058594],count:65399,indices:212364,bytes:316609,ib:74757,offset:0,id:7},CURVE3:{name:"CURVE3",lo:[1329.283776145789,748.5732927957341,-6],hi:[1393.6575775345377,841.3117760748901,161.42942810058594],count:65399,indices:212364,bytes:313664,ib:74757,offset:0,id:8},AP_W1:{name:"AP_W1",lo:[1494.5059354747643,1056.178475984958,-6],hi:[1542.8882170879679,1139.6218624729545,165.2260018821661],count:75137,indices:233832,bytes:321873,ib:82094,offset:0,id:9},AP_W2:{name:"AP_W2",lo:[1465.111915351461,887.6204194932379,-6],hi:[1540.871862411499,954.7259355237517,165.226001656903],count:75137,indices:233832,bytes:319668,ib:82094,offset:0,id:10},AP_W3:{name:"AP_W3",lo:[1481.6851112340191,758.1560210347778,-6],hi:[1529.3022271224545,846.7271818022664,165.226001656903],count:75137,indices:233832,bytes:322892,ib:82094,offset:0,id:11},AP_W4:{name:"AP_W4",lo:[1984.8810358754765,594.7645752315839,-6],hi:[2053.278628115928,673.4759355237517,157.59206006690596],count:109285,indices:338574,bytes:464977,ib:117923,offset:0,id:12},AP_P1:{name:"AP_P1",lo:[1478.428186416626,186.90599051719965,-6],hi:[1556.8521442486363,247.93981286839517,165.226001656903],count:75137,indices:233832,bytes:320427,ib:82094,offset:0,id:13},AP_P2:{name:"AP_P2",lo:[2003.428186416626,358.15599051719965,-6],hi:[2088.1414129448726,403.47593552375173,165.226001656903],count:75137,indices:233832,bytes:322273,ib:82094,offset:0,id:14},U_W_PLATE:{name:"U_W_PLATE",lo:[1699.2783356970485,761.6477497253672,-6],hi:[1783.171911239624,804.7332715606171,150.22465335581157],count:64489,indices:211578,bytes:289955,ib:74465,offset:0,id:15},U_P_PLATE:{name:"U_P_PLATE",lo:[1382.6990152112342,139.24482615434408,-6],hi:[1419.0534475643499,232.22587448859545,150.22465335581157],count:64262,indices:210216,bytes:291818,ib:73956,offset:0,id:16},P_F1:{name:"P_F1",lo:[1208.1172213349182,67.73664138732701,67.58691997053533],hi:[1272.1806991265332,235.1646467722522,173.18097449804577],count:110968,indices:368118,bytes:552101,ib:130768,offset:0,id:17},P_F2:{name:"P_F2",lo:[1155.09275305031,67.7364838807099,178.38659324601386],hi:[1241.8830283305776,235.1647071296921,251.79641316574953],count:110968,indices:368118,bytes:548806,ib:130770,offset:0,id:18},P_F3:{name:"P_F3",lo:[1308.3865604608377,67.73662157367542,178.11709711859893],hi:[1372.4132654843959,235.16482965313247,275.7888379079852],count:110968,indices:368118,bytes:548635,ib:130768,offset:0,id:19},P_F4:{name:"P_F4",lo:[1261.3920839562843,67.73640812960875,87.81927580394083],hi:[1341.6134470811799,235.16477219583354,176.54025326548742],count:110968,indices:368118,bytes:551075,ib:130768,offset:0,id:20},BS_SRC:{name:"BS_SRC",lo:[916.999998949107,840,-6],hi:[1220,961.0000011324685,178.5],count:105317,indices:347826,bytes:488605,ib:123254,offset:0,id:21},COMB:{name:"COMB",lo:[2058.8700076395635,631.6801850189879,-6],hi:[2159.0827759186486,698.3487061124955,161.41357802408993],count:96005,indices:319854,bytes:475260,ib:113509,offset:0,id:22},OPA:{name:"OPA",lo:[54.999977340129476,279.99987540655366,0],hi:[956.0000009272586,620.0001245934463,196],count:25354,indices:78324,bytes:97249,ib:27781,offset:0,id:23},BS_PM:{name:"BS_PM",lo:[1654.9332104750015,461.9495953227238,-5.999999642372131],hi:[1741.9698295362975,543.9343769912111,161.4134523431316],count:96453,indices:321198,bytes:478561,ib:113990,offset:0,id:24},BS_QD:{name:"BS_QD",lo:[2626.370011212072,896.4943110351414,424],hi:[2693.050089827193,998.3488262291808,561.4135910147634],count:96389,indices:321006,bytes:469617,ib:113804,offset:0,id:25},COMMON_ND15:{name:"COMMON_ND15",lo:[2138.6947141854907,634.125,-5.999999642372131],hi:[2202.4058966988705,707.1604978420346,150.88658142089844],count:56630,indices:181146,bytes:252480,ib:63681,offset:0,id:26},COMMON_AP:{name:"COMMON_AP",lo:[2177.317137164857,584.4341507561458,-6],hi:[2228.023561444881,673.4759355237517,165.226001656903],count:75201,indices:234024,bytes:322636,ib:82160,offset:0,id:27},COMMON_AP2:{name:"COMMON_AP2",lo:[2236,599.0000600577683,-6],hi:[2294,683,165.226001656903],count:55434,indices:175998,bytes:243505,ib:62508,offset:0,id:28},L_RET4:{name:"L_RET4",lo:[2138.7516872070555,893.5820202913128,424],hi:[2203.219509591265,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:275846,ib:79499,offset:0,id:29},L_SCAN1:{name:"L_SCAN1",lo:[2022.0624021579133,1009.1281374894196,424.00000035762787],hi:[2090.875,1077.2093316383925,550.8865814208984],count:47406,indices:151914,bytes:208841,ib:53448,offset:0,id:30},L_SCAN2:{name:"L_SCAN2",lo:[2022.0628940088645,1084.1281374894197,424],hi:[2090.875,1152.209943932723,550.8865814208984],count:47406,indices:151914,bytes:208829,ib:53448,offset:0,id:31},SIG_FOLD2:{name:"SIG_FOLD2",lo:[1646.1120320326763,1191.0335601190632,423.99998474121094],hi:[1707.3035060968596,1294.9070982152025,561.4294281005859],count:65013,indices:206970,bytes:312590,ib:72785,offset:0,id:32},SPEC_FOLD:{name:"SPEC_FOLD",lo:[1633.8449531710144,799.0927872054449,423.99998474121094],hi:[1733.8878675005903,860.914595643686,612.4294281005859],count:65028,indices:206994,bytes:309691,ib:72883,offset:0,id:33},CRYO_EXT:{name:"CRYO_EXT",lo:[2520,580,-6],hi:[3e3,1070,424],count:27854,indices:85626,bytes:111566,ib:30220,offset:0,id:34},CRYO_FOLD1:{name:"CRYO_FOLD1",lo:[2761.9001469789314,911.8998358142834,424],hi:[2842.3738996649226,1007.1520948740235,573.1000060918843],count:110842,indices:376281,bytes:543166,ib:134763,offset:0,id:35},KCB2:{name:"KCB2",lo:[2761.9001009984863,782.6157676845685,430],hi:[2838.1001095572824,914.4398538399416,577.3737282148734],count:142492,indices:482937,bytes:708652,ib:172402,offset:0,id:36},SPEC:{name:"SPEC",lo:[1202.739991471339,748.9999918968373,430],hi:[1518.4998829985896,1318.2000492761256,652.2750244140625],count:12390,indices:40035,bytes:54493,ib:14298,offset:0,id:37},L_RET1:{name:"L_RET1",lo:[2461.7382894796533,880.7139045574277,423.99998474121094],hi:[2507.398780822754,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:278914,ib:79498,offset:0,id:38},L_RET2:{name:"L_RET2",lo:[2313.752062689795,893.5817506844978,423.99998474121094],hi:[2378.219942322412,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:275937,ib:79498,offset:0,id:39},L_RET3:{name:"L_RET3",lo:[2238.751870206812,893.5820490900805,424],hi:[2303.2199526683253,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:275905,ib:79498,offset:0,id:40},GALVO:{name:"GALVO",lo:[2038,913,424],hi:[2127.000001050893,1002.0000012834644,561],count:9348,indices:28236,bytes:44637,ib:9774,offset:0,id:41},U_W_BAR:{name:"U_W_BAR",lo:[1842.4342957056724,688.9566720907969,-5.999999642372131],hi:[1921.9259477864928,753.8174214072424,150.88658142089844],count:56630,indices:181146,bytes:251300,ib:63681,offset:0,id:42},OPA_INPUT:{name:"OPA_INPUT",lo:[850,425,-6],hi:[950,920.75,178.5],count:13688,indices:41712,bytes:61035,ib:14632,offset:0,id:43},CW_LIFT_LOW:{name:"CW_LIFT_LOW",lo:[2173.967313167787,1708.1179343437668,87.54843181683691],hi:[2246.1629769414553,1866.0134583917006,199.76432214733563],count:112442,indices:372462,bytes:555289,ib:132309,offset:0,id:44},CW_LIFT_HIGH:{name:"CW_LIFT_HIGH",lo:[2173.5875866062192,1708.1177962120046,473.4650526125779],hi:[2250.13151854214,1866.0138668575682,582.4515260425037],count:112520,indices:372687,bytes:555949,ib:132411,offset:0,id:45},CW_L1:{name:"CW_L1",lo:[1193.483665010379,1386.788492864198,-6],hi:[1265.871862411499,1458.475996558908,150.88658142089844],count:56630,indices:181146,bytes:251119,ib:63681,offset:0,id:46},CW_L2:{name:"CW_L2",lo:[1318.4834193679999,1386.7887543175748,-6],hi:[1390.871862411499,1458.475996558908,150.88658142089844],count:56630,indices:181146,bytes:251176,ib:63681,offset:0,id:47},IM_L1:{name:"IM_L1",lo:[2301.6301764810196,1409.125,423.99998474121094],hi:[2338.5960083561367,1494.098509783973,550.8865814208984],count:47406,indices:151914,bytes:212945,ib:53449,offset:0,id:48},IM_L2:{name:"IM_L2",lo:[2337.4806583378886,1356.5117580870992,423.99998474121094],hi:[2378.3818648202696,1448.4823015167835,550.8865814208984],count:47406,indices:151914,bytes:211356,ib:53449,offset:0,id:49},IM_L3:{name:"IM_L3",lo:[2378.3820833932004,1409.125,423.99998474121094],hi:[2440.5611838995883,1483.5508615330782,550.8865814208984],count:47662,indices:152682,bytes:210197,ib:53705,offset:0,id:50},IM_CAM_L1:{name:"IM_CAM_L1",lo:[2306.81494390877,1530.489723118038,423.99998474121094],hi:[2343.15584676042,1623.4823015167835,550.8865814208984],count:47406,indices:151914,bytes:212195,ib:53449,offset:0,id:51},IM_CAM_L2:{name:"IM_CAM_L2",lo:[2357.681210254432,1532.6407935503612,423.99998474121094],hi:[2403.284443505878,1623.4823015167835,550.8865814208984],count:47406,indices:151914,bytes:211198,ib:53449,offset:0,id:52},CW_M1:{name:"CW_M1",lo:[1583.0853203134193,1417.6964958274111,-5.999999642372131],hi:[1673.3630023952644,1482.808064345416,161.42942810058594],count:64949,indices:206778,bytes:321290,ib:72840,offset:0,id:53},CW_M2:{name:"CW_M2",lo:[1555.0929546673865,1041.1121348120041,-6],hi:[1616.914769068835,1140.7159141791847,161.42942810058594],count:64949,indices:206778,bytes:320471,ib:72840,offset:0,id:54},CW_M3:{name:"CW_M3",lo:[1832.6965698580848,1040.0927194507942,-6],hi:[1893.888044692868,1140.8992280746775,161.42942810058594],count:64949,indices:206778,bytes:320627,ib:72840,offset:0,id:55},CW_M4:{name:"CW_M4",lo:[1776.4032994454792,1418.0853203134193,-6],hi:[1867.3033821022764,1482.3380885408037,161.42942810058594],count:64949,indices:206778,bytes:321171,ib:72840,offset:0,id:56},CW_M5:{name:"CW_M5",lo:[2182.6966419644878,1390.0926040999761,-6],hi:[2243.8881116412153,1490.899412447381,161.42942810058594],count:64949,indices:206778,bytes:320672,ib:72840,offset:0,id:57},CW_UPPER_M:{name:"CW_UPPER_M",lo:[2182.6962603504644,1130.0926673396707,424.00000035762787],hi:[2277.7554407455755,1191.914480237083,561.4294281005859],count:64949,indices:206778,bytes:312990,ib:72719,offset:0,id:58},IM_CAM_M:{name:"IM_CAM_M",lo:[2408.085482234699,1572.65674920247,423.99998474121094],hi:[2498.5379470079242,1643.8879057758702,561.4294281005859],count:64949,indices:206778,bytes:312374,ib:72720,offset:0,id:59},IM_COUPLER:{name:"IM_COUPLER",lo:[2376.3828219756883,901.6390680107197,423.9998016357422],hi:[2443.050651868375,1002.4300586756301,561.4134962284996],count:96389,indices:321006,bytes:472013,ib:113804,offset:0,id:60},IM_ILLUM_BS:{name:"IM_ILLUM_BS",lo:[2406.680125752677,1371.6399426475805,423.9998016357422],hi:[2473.348643123712,1473.6297446473031,561.4135926346983],count:96389,indices:321006,bytes:468446,ib:113804,offset:0,id:61},CW_FLIP_BS:{name:"CW_FLIP_BS",lo:[2040.99468273146,1128.4711708838415,423.99981689453125],hi:[2125.619472692716,1216.6136490977974,523.9046824552373],count:151145,indices:599298,bytes:768091,ib:219556,offset:0,id:62},insert:{name:"insert",lo:[2026.6388864390733,1156.9497159523814,423.99981689453125],hi:[2125.619472692716,1223.617542868354,561.4132541694439],count:151145,indices:599298,bytes:796389,ib:219556,offset:0,id:63},CW_FW:{name:"CW_FW",lo:[1922.887939453125,1345.2020263671875,-6],hi:[2012.887939453125,1455.2020263671875,183.58321352858502],count:102901,indices:445068,bytes:557175,ib:166254,offset:0,id:64},CW_ND:{name:"CW_ND",lo:[2043.1817124741065,1335.7356642580235,-6.00018310546875],hi:[2114.69330550988,1516.959503473427,153.0339967922885],count:225896,indices:723060,bytes:984132,ib:254366,offset:0,id:65},CW_LASER:{name:"CW_LASER",lo:[1010,1380,-6],hi:[1123.0000005069014,1490,156],count:6218,indices:18462,bytes:28020,ib:6482,offset:0,id:66},IM_WHITE_SOURCE:{name:"IM_WHITE_SOURCE",lo:[2200,1370,423.99998474121094],hi:[2300,1480,555],count:4490,indices:13290,bytes:20955,ib:4728,offset:0,id:67},IM_CAMERA:{name:"IM_CAMERA",lo:[2234.7056723277774,1576.5176991484627,423.9998016357422],hi:[2276.416080378961,1668.3261419432747,558.621999907141],count:237462,indices:828696,bytes:1067655,ib:294922,offset:0,id:68},SIDE_DETECTOR:{name:"SIDE_DETECTOR",lo:[1035.5196531348608,784.9449996074014,526.9449996074014],hi:[1215.4999953777026,903.0550003925986,645.0550003925986],count:16498,indices:49551,bytes:74012,ib:17056,offset:0,id:69},SL:{name:"SL",lo:[1500.5,807,538.375],hi:[1566.6242340672136,881,633.625],count:14749,indices:47022,bytes:65947,ib:16709,offset:0,id:70},SPEC_SHUTTER:{name:"SPEC_SHUTTER",lo:[1556.4999998743378,807,538.375],hi:[1577.5000247955322,881,633.625],count:10072,indices:30510,bytes:44689,ib:10811,offset:0,id:71},CW_A1:{name:"CW_A1",lo:[2150.517697090438,1153.156082069934,424.00001513957886],hi:[2192.154937759023,1244.5087002429063,565.2260169156921],count:74758,indices:232788,bytes:322263,ib:81649,offset:0,id:72},CW_A2:{name:"CW_A2",lo:[2100.0938736739226,1111.7739891373894,424.00001513957886],hi:[2155.5985266273365,1196.869483999979,565.2260169156921],count:74758,indices:232788,bytes:320930,ib:81649,offset:0,id:73},PH:{name:"PH",lo:[1666.5178949190517,881.8150305914394,423.9999544620569],hi:[1759.5105633695275,918.1559330121095,616.2260171409552],count:74773,indices:232812,bytes:322196,ib:81747,offset:0,id:74},L_W:{name:"L_W",lo:[1057.0999752273976,1231.2499995621122,-6],hi:[1141.0999755859375,1324.25,150.22465335581157],count:37919,indices:140412,bytes:171082,ib:49973,offset:0,id:75},L_SPEC:{name:"L_SPEC",lo:[1543.9999996414601,806,423.99998474121094],hi:[1666.0000009025316,912.3313126122157,610.5000115839682],count:62405,indices:195282,bytes:263594,ib:68375,offset:0,id:76},L_P1:{name:"L_P1",lo:[1727.3176176259285,509.4339717208759,-6],hi:[1778.0237304886696,598.4759355237517,150.22465335581157],count:52260,indices:181248,bytes:227110,ib:63530,offset:0,id:77},L_P2:{name:"L_P2",lo:[1912.0748291015625,446.90617231617944,-5.999999284744263],hi:[1988.9751238391182,505.90331348194377,150.2246537029306],count:52260,indices:181248,bytes:225021,ib:63530,offset:0,id:78},LASER:{name:"LASER",lo:[251.99997026920568,844.9999702692057,0],hi:[917.0000038027761,1345.0000297307943,246],count:10488,indices:33468,bytes:45469,ib:11860,offset:0,id:79},YAG:{name:"YAG",lo:[1152.8521924962192,1270.2451137327032,-6],hi:[1232.1822984349753,1335.266423703884,147.50000017484555],count:45362,indices:142020,bytes:194656,ib:49618,offset:0,id:80},PM_IRIS:{name:"PM_IRIS",lo:[1798.0759311036318,308.20773353299865,-6],hi:[1888.4759966146178,355.2297112226406,165.2260018821661],count:74709,indices:232620,bytes:320745,ib:81681,offset:0,id:81},POWER:{name:"POWER",lo:[1795.5282660115026,230.0673711027148,-6],hi:[1888.4821031224753,266.4684317706426,150.23317872521295],count:67940,indices:217026,bytes:304015,ib:76302,offset:0,id:82},ND:{name:"ND",lo:[1594,399.9999995219473,-6],hi:[1906,470,147.50000013589622],count:318378,indices:1055232,bytes:1351524,ib:367486,offset:0,id:83},DELAY_STAGE:{name:"DELAY_STAGE",lo:[1035,288,-6.000000238418579],hi:[1525,412,44.45000019073486],count:16448,indices:48708,bytes:68928,ib:17190,offset:0,id:84},CHOP:{name:"CHOP",lo:[1784.9999811650116,515.000051617662,-6.399999976158142],hi:[1875.831832704212,635.0000704526504,150.79986337965295],count:309123,indices:941046,bytes:1371771,ib:319624,offset:0,id:85},DL1:{name:"DL1",lo:[1155.0512222640386,286.07038445253465,38.45000648498535],hi:[1245.3229763475701,369.4146630793721,161.42942810058594],count:64373,indices:205062,bytes:308812,ib:72106,offset:0,id:86},DL2:{name:"DL2",lo:[1129.532885187665,337.20616033014994,38.450002670288086],hi:[1217.2619761995747,414.94877773596136,161.42942810058594],count:64373,indices:205062,bytes:309859,ib:72106,offset:0,id:87},PM_TURN:{name:"PM_TURN",lo:[1848.126995322069,462.7381172774303,-6],hi:[1909.948811227554,559.6118731662311,161.42942810058594],count:64373,indices:205062,bytes:317787,ib:72227,offset:0,id:88},R01:{name:"R01",lo:[1005.927189228245,441.4881108266163,-6],hi:[1101.74486493672,502.67957611588827,141.42942810058594],count:64373,indices:205062,bytes:319285,ib:72227,offset:0,id:89},R02:{name:"R02",lo:[952.1967370096863,155.9705447744882,-6],hi:[1039.6730850327394,226.01181812300547,141.42942810058594],count:64373,indices:205062,bytes:318846,ib:72227,offset:0,id:90},R03:{name:"R03",lo:[1576.9909958586195,163.8011634334207,-6],hi:[1668.9296060336778,244.81561989028023,161.42942810058594],count:64373,indices:205062,bytes:315578,ib:72227,offset:0,id:91},R04:{name:"R04",lo:[1608.1271278871454,308.3896747422616,-6],hi:[1701.0489547295774,373.9295437105195,161.42942810058594],count:64373,indices:205062,bytes:317940,ib:72227,offset:0,id:92},R05:{name:"R05",lo:[1706.3881702848003,325.05113071130427,-6],hi:[1799.7112735866929,391.49706793211317,161.42942810058594],count:64373,indices:205062,bytes:317722,ib:72227,offset:0,id:93},R06:{name:"R06",lo:[1679.7204304701763,558.1270423359456,-6],hi:[1740.9119045343596,651.4189111531623,161.42942810058594],count:64373,indices:205062,bytes:318612,ib:72227,offset:0,id:94},R07:{name:"R07",lo:[1908.3495162855252,557.7382996154679,-5.999999642372131],hi:[1972.8985000799348,651.7341843261629,161.42942810058594],count:64373,indices:205062,bytes:317729,ib:72227,offset:0,id:95},R08:{name:"R08",lo:[1848.6925159445036,336.0702587816256,-6],hi:[1944.823156807609,397.2617277271106,161.42942810058594],count:64373,indices:205062,bytes:318212,ib:72227,offset:0,id:96},R09:{name:"R09",lo:[2090.2381458707378,335.0512832991949,-6],hi:[2171.6327262444283,420.96363110889433,161.42942810058594],count:64373,indices:205062,bytes:316375,ib:72227,offset:0,id:97},SRC_M1:{name:"SRC_M1",lo:[1853.6284074999387,573.4552786412278,-6],hi:[1915.4502151596926,667.389137458943,161.42942810058594],count:64949,indices:206778,bytes:321091,ib:72840,offset:0,id:98},W01:{name:"W01",lo:[1134.999808551208,972.6109050920172,-6],hi:[1227.3408273817295,1033.8023769624726,161.42942810058594],count:64949,indices:206778,bytes:321696,ib:72840,offset:0,id:99},W02:{name:"W02",lo:[920.8702918495023,960.2637615076111,-6],hi:[1000.4363168978678,1040.0274766795264,161.42942810058594],count:64949,indices:206778,bytes:310196,ib:72840,offset:0,id:100},W03:{name:"W03",lo:[1371.06650946534,1069.2593616271786,-6],hi:[1465.6942258041156,1122.9064429932896,161.42942810058594],count:64949,indices:206778,bytes:311985,ib:72840,offset:0,id:101},W04:{name:"W04",lo:[922.254977518028,1082.3063697167656,-6],hi:[997.4176268575993,1163.76133511318,161.42942810058594],count:64949,indices:206778,bytes:307208,ib:72840,offset:0,id:102},W05:{name:"W05",lo:[1421.7828349027595,1147.5418275780576,-6],hi:[1464.8452795069556,1241.2226322709794,161.42942810058594],count:64949,indices:206778,bytes:310856,ib:72840,offset:0,id:103},W06:{name:"W06",lo:[915.9441464889446,1145.078447869797,-6],hi:[994.4961763125596,1238.7677142318626,161.42942810058594],count:64949,indices:206778,bytes:318680,ib:72840,offset:0,id:104},W07:{name:"W07",lo:[917.0978453842486,1269.2496759861315,-5.999999642372131],hi:[978.289318025304,1365.7164659276282,161.42942810058594],count:64949,indices:206778,bytes:321178,ib:72840,offset:0,id:105},W08:{name:"W08",lo:[1479.2994740246868,941.3194116119557,-6],hi:[1560.1522071617126,1025.7503582102318,161.42942810058594],count:64949,indices:206778,bytes:319601,ib:72840,offset:0,id:106},W09:{name:"W09",lo:[1299.0342588724134,991.749553915819,-6],hi:[1387.789318025304,1059.9547168310214,161.42942810058594],count:64949,indices:206778,bytes:320638,ib:72840,offset:0,id:107},W10:{name:"W10",lo:[1297.493605284938,887.4475840307541,-6],hi:[1387.4004258071163,959.7490627823397,161.42942810058594],count:64949,indices:206778,bytes:319964,ib:72840,offset:0,id:108},W11:{name:"W11",lo:[1881.4498817933954,762.6109661271735,-5.999999642372131],hi:[1977.9342560003206,823.8024379976289,161.42942810058594],count:64949,indices:206778,bytes:321170,ib:72840,offset:0,id:109},COMMON_L1:{name:"COMMON_L1",lo:[2301.6186343271406,634.125,-6],hi:[2342.519821651006,718.4885659301817,150.88658142089844],count:56694,indices:181338,bytes:256109,ib:63747,offset:0,id:110},G1:{name:"G1",lo:[2657.1745282569977,605.0929101856575,424],hi:[2718.8881667631804,707.1394846855935,561.4294281005859],count:64949,indices:206778,bytes:321954,ib:72719,offset:0,id:111},CCD2:{name:"CCD2",lo:[1225.4998779296875,539,491],hi:[1440.4998908002628,749.0000065838199,870.238881295018],count:7456,indices:22404,bytes:34238,ib:7720,offset:0,id:112},SIG_FOLD:{name:"SIG_FOLD",lo:[2058.0850761727943,1232.6963737570986,424.00000035762787],hi:[2119.90688756617,1327.7553085480097,561.4294281005859],count:64949,indices:206778,bytes:313002,ib:72719,offset:0,id:113}};function jc(i,e,t,n,s,r){let o=[],a=0,c=()=>{},l="",h=0,u=0,d=0,f=new Map,g=new Set,x=[],m={downloads:0,cancelled:0,evicted:0};function p(){clearTimeout(u);let E=o.filter(R=>!e.has(R)&&!g.has(R));if(E.length&&performance.now()-h<360){r(""),u=setTimeout(p,370);return}r(E.length?"Detail \xB7 "+(o.length-E.length-g.size)+" / "+o.length:g.size?"Some details are unavailable. The overview is still active.":"",g.size>0&&!E.length)}function w(){let E=0;for(let R of e.keys())E+=i[R].indices/3;for(let[R,S]of e){if(e.size<=22&&E<=27e5)break;o.includes(R)||(E-=i[R].indices/3,n.remove(S),S.traverse(v=>v.geometry.dispose()),e.delete(R),m.evicted++)}}async function T(E){let R=new AbortController;f.set(E,R);let S=setTimeout(()=>R.abort(),18e3);try{let v=await fetch("./hd/"+E+".bin",{signal:R.signal,priority:E===l?"high":"low"});if(!v.ok)throw Error("HTTP "+v.status);let C=await v.arrayBuffer();if(clearTimeout(S),f.get(E)!==R)return;let O=await t(C,[i[E]]),V=O.children[0];if(f.get(E)!==R||!o.includes(E)){V.traverse(X=>X.geometry.dispose());return}V.visible=!1,m.downloads++,n.add(V),e.set(E,V),w();let Y=()=>{d=0,s(!0),c()};E===l?(clearTimeout(d),Y()):d||(d=setTimeout(Y,75))}catch(v){f.get(E)===R&&(g.add(E),console.warn("HD "+E+": "+v.message))}finally{clearTimeout(S),f.get(E)===R&&(f.delete(E),p(),M())}}function M(){if(!document.hidden)for(;x.length&&f.size<2;){let E=x[0];if(E!==l&&f.has(l))return;x.shift(),!f.has(E)&&!e.has(E)&&!g.has(E)&&T(E)}}function I(E,R,S){if(c=S,R===l&&E.length===o.length&&E.every(C=>o.includes(C)))return;clearTimeout(a),x.length=0,(l!==R||!o.length)&&(h=performance.now()),l=R,o=E;for(let C of g)o.includes(C)||g.delete(C);for(let[C,O]of f)(!o.includes(C)||l&&!e.has(l)&&C!==l)&&(f.delete(C),O.abort(),m.cancelled++);for(let C of o)if(e.has(C)){let O=e.get(C);e.delete(C),e.set(C,O)}s(),l&&!e.has(l)&&!f.has(l)&&(x.push(l),M());let v=()=>{a=0,x.push(...o.filter(C=>!e.has(C)&&!f.has(C))),M(),p()};E.some(C=>!e.has(C)&&C!==l)&&(a=setTimeout(v,145)),p()}function P(){g.clear(),x.push(...o),M(),p()}return document.addEventListener("visibilitychange",M),{schedule:I,retry:P,used:E=>o.includes(E),stats:()=>({...m,requested:o,hd:o.filter(E=>e.has(E)),busy:!!(a||d||f.size||x.length),bad:[...g],cache:e.size,cachedTriangles:[...e.keys()].reduce((E,R)=>E+i[R].indices/3,0)})}}var{origins:th,ports:qp}=gi,P5=i=>gi.finishes.findIndex(e=>e[0]===i),Zp=P5("LP_optical_glass"),Qc=P5("LP_reflective_coating"),Jp={U_W_BAR:["PROBE_PASSIVE_ND_UNKNOWN",5204079,.43],COMMON_ND15:["PM_ND15_UNCONFIRMED_INSERT",6381160,.48],CW_FW:["CW_VARIABLE_ND_REFERENCE",8090493,.38],CW_ND:["CW_VARIABLE_ND_REFERENCE",5530999,.39],ND:["NM \u2022 gradient glass | display only",4281451,.42],U_P_PLATE:["LP_optical_glass",13599344,.35],U_W_PLATE:["LP_optical_glass",5545915,.36]},Kp=new Set(["BS_SRC","COMB","BS_PM","BS_QD","IM_COUPLER","IM_ILLUM_BS","CW_FLIP_BS","insert"]),ks=new Map,eh=(...i)=>new D(...i),$p=`
 varying vec3 wp,wn;
 void main(){
  wp=position;wn=normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,jp=`
 varying vec3 wp,wn;
 uniform vec3 axis,center;
 uniform vec3 tint;
 vec3 studio(vec3 r,vec3 p){
  vec3 c=mix(vec3(.085,.136,.20),vec3(.48,.67,.83),smoothstep(-.28,.63,r.z));
  vec3 w=normalize(r+.007*p);
  float bar=1.-smoothstep(.025,.19,abs(dot(w,normalize(vec3(-.16,.48,.86)))-.12));
  c+=vec3(.48,.55,.62)*bar;
  c+=vec3(.66,.55,.43)*pow(max(0.,dot(w,normalize(vec3(.48,-.74,.52)))),14.);
  c+=vec3(.40,.56,.70)*pow(max(0.,dot(w,normalize(vec3(-.8,-.33,.45)))),10.);
  return c;
 }
 vec3 eye(){return normalize(vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z));}
 `;function Qp(i,e,t){let n=th[i==="insert"?"CW_FLIP_BS":i],s=qp[i==="insert"?"CW_FLIP_BS":i],r={axis:{value:eh(...s)},center:{value:eh(...n)},tint:{value:new Xe(t?.[1]??7715027).convertLinearToSRGB()},opacity:{value:t?.[2]??.25},ramp:{value:i==="ND"?1:i==="CW_ND"?2:0},backdrop:{value:null},hasProbe:{value:0}},o=jp+(e?`
 uniform samplerCube backdrop;
 uniform float hasProbe;
 void main(){
  vec3 v=eye(),n=normalize(wn),p=wp-center;
  float side=abs(dot(n,axis));
  vec3 r=reflect(-v,n);
  vec3 c=studio(r,p);
  float face=abs(dot(v,n));
  // Broad softboxes remain visible in isolated view where there is no bench to reflect.
  vec3 tangent=normalize(cross(axis,abs(axis.z)>.94?vec3(0.,1.,0.):vec3(0.,0.,1.)));
  vec3 vertical=cross(tangent,axis);
  float stripe=dot(p,vertical+.48*tangent)+5.*dot(r,tangent)+2.5*r.z;
  float wash=1.-smoothstep(1.4,5.8,abs(stripe-5.));
  c=mix(c,vec3(.53,.67,.8)+.18*stripe/13.,.52)+vec3(.33,.31,.26)*wash;
  if(hasProbe>.5){
   vec4 environment=textureCube(backdrop,normalize(r+(p-dot(p,r)*r)/108.),.65);
   c=c*(1.-environment.a*.72)+environment.rgb*.83;
  }
  float rim=smoothstep(.88,.999,length(p-axis*dot(p,axis))/12.55);
  c=mix(vec3(.32,.46,.54),c,smoothstep(.30,.76,side));
  c=mix(c,vec3(.85,.94,1.),.12+.55*pow(1.-face,3.));
  c+=.11*rim;
  gl_FragColor=vec4(c,1.);
 }`:`
 uniform float opacity,ramp;
 void main(){
  vec3 v=eye(),n=normalize(wn),p=wp-center;
  float ct=abs(dot(n,v)),grazing=pow(1.-ct,3.);
  float density=ramp==1.?smoothstep(-50.,50.,p.x):ramp==2.?smoothstep(-25.,25.,p.y):.5;
  vec3 reflectance=studio(reflect(-v,n),p);
  vec3 c=mix(tint*(.54+.74*density),reflectance,.17+.46*grazing);
  float a=clamp(opacity+(.5-density)*.58+.34*grazing,.12,.81);
  if(abs(dot(axis,n))<.55){c=mix(c,vec3(.61,.82,.88),.6);a=.68;}
  gl_FragColor=vec4(c,a);
 }`);return new Dt({uniforms:r,vertexShader:$p,fragmentShader:o,transparent:!e,side:e?Bt:yn,depthWrite:e,forceSinglePass:!0})}function nh(i,e,t,n,s){let r=Jp[i],o=s.includes(Qc);if(!r&&!o&&!Kp.has(i))return{ib:e};let a=r?P5(r[0]):Zp,c=[],l=[];for(let m=0;m<e.length;m+=3){let p=s[e[m]];(p===a||o&&p===Qc?l:c).push(e[m],e[m+1],e[m+2])}if(!l.length)throw Error("Missing optical faces: "+i);ks.has(i)||ks.set(i,Qp(i,o,r));let h=new Ot,u=new Map,d=[],f=[],g=l.map(m=>{if(!u.has(m)){u.set(m,u.size);for(let p=0;p<3;p++)d.push(t[3*m+p]),f.push(n[3*m+p])}return u.get(m)});h.setIndex(g),h.setAttribute("position",new It(d,3)),h.setAttribute("normal",new cr(f,3,!0));let x=new Mt(h,ks.get(i));return x.name=i,x.userData.finish=o?"mirror":r?"filter":"splitter",{ib:Uint32Array.from(c),optic:x}}function ih(i,e,t,n){let s="",r=new Map,o=0;function a(){if(clearTimeout(o),o=0,s){let l=ks.get(s).uniforms;l.hasProbe.value=0,l.backdrop.value=null}s="";for(let l of r.values())l.dispose();r.clear()}function c(l,h){clearTimeout(o),o=0;let u=ks.get(l);if(!u||u.transparent||s===l)return;let d=f=>{if(s){let g=ks.get(s).uniforms;g.hasProbe.value=0,g.backdrop.value=null}s=l,u.uniforms.backdrop.value=f.texture,u.uniforms.hasProbe.value=1,n.invalidate(),h()};if(r.has(l)){d(r.get(l));return}o=setTimeout(()=>{if(o=0,document.hidden||i.getContext().isContextLost())return;let f=new Ts(384,{generateMipmaps:!0,minFilter:Cn}),g=new bs(1,520,f);g.position.fromArray(th[l]);let x=[],m=i.autoClear,p=i.shadowMap.needsUpdate;try{for(let w of t.children){if(!w.visible)continue;let T=w.geometry.boundingSphere;(w.name===l||T&&T.center.clone().applyMatrix4(w.matrixWorld).distanceTo(g.position)>T.radius+295)&&(x.push(w),w.visible=!1)}i.autoClear=!0,i.shadowMap.needsUpdate=!1,g.update(i,e)}finally{i.autoClear=m,i.shadowMap.needsUpdate=p;for(let w of x)w.visible=!0;i.setRenderTarget(null)}if(r.set(l,f),d(f),r.size>4){let w=r.keys().next().value;r.get(w).dispose(),r.delete(w)}},300)}return i.domElement.addEventListener("webglcontextlost",a),{select:c,release:a,active:()=>s}}function sh(i,e,t,n){let s=new Ui,r=new Gn(-1,1,1,-1,0,2),a=(w=>new un(1,1,{depthTexture:new Ni(1,1,Rn),samples:w,generateMipmaps:!1,minFilter:Jt,magFilter:Jt}))(Math.min(i.capabilities.maxSamples,4)),c={value:null},l={value:null},h={value:new ie},u=new Mt(new Bi(2,2),new Dt({uniforms:{color:c},depthTest:!1,depthWrite:!1,blending:Mn,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D color;void main(){gl_FragColor=texture2D(color,v);}"}));u.frustumCulled=!1,s.add(u),i.autoClear=!1;let d=!0,f=0,g=0,x=()=>{d=!0};function m(w){w.traverse(T=>{T.material&&(T.material.depthTest=!1,T.material.onBeforeCompile=M=>{M.uniforms.occluders=l,M.uniforms.screenSize=h,M.fragmentShader=`uniform sampler2D occluders; uniform vec2 screenSize;
`+M.fragmentShader.replace(/void\s+main\s*\(\s*\)\s*\{/,I=>I+"if(gl_FragCoord.z>texture2D(occluders,gl_FragCoord.xy/screenSize).r+0.00000035)discard;")})})}function p(w){d&&(i.getDrawingBufferSize(h.value),a.setSize(h.value.x,h.value.y),i.setRenderTarget(a),i.setClearColor(0,0),i.clear(),i.render(e,t),g=i.info.render.triangles,f++,i.setRenderTarget(null),c.value=a.texture,l.value=a.depthTexture,d=!1),i.render(s,r),w.visible&&i.render(w,t)}return{draw:p,attach:m,invalidate:x,info:()=>({staticDraws:f,staticTriangles:g,buffer:[a.width,a.height],samples:a.samples})}}var yt=(...i)=>new D(...i),{origins:Ln,routes:oh,cameras:ah,ports:D5,layers:Hr,closed:lh}=gi,U5=_i,I5=gi.finishes.map(([i,e,t,n])=>new ut(...e,t)),em=gi.finishes.map(([i,e,t,n])=>new ie(n,i.includes("gradient glass")?2:/glass|YAG/i.test(i)?1:/reflective/.test(i)?3:0)),tm=i=>i.node.startsWith("TABLE")||i.node==="PUMP_LOW_BOARD"?"lower":i.node.includes("FOUR_MIRROR")||i.node==="CW_LIFT_BOARD"?"lift":"upper";function ch(i=!1){let e=new zi({side:Bt,shadowSide:Ut,shininess:52,specular:3425366});return e.onBeforeCompile=t=>{t.vertexShader=`attribute float kind; varying float surface; varying vec3 wp;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 surface=kind;wp=position;`),t.uniforms.pal={value:I5},t.uniforms.gloss={value:em},t.uniforms.selected={value:i?1:0},t.fragmentShader=`uniform float selected; varying float surface; varying vec3 wp; uniform vec4 pal[${I5.length}];uniform vec2 gloss[${I5.length}];
`+t.fragmentShader.replace("#include <color_fragment>",`
    int k=int(surface+.5);
    vec4 paint=pal[k];
    float metal=paint.a, rough=gloss[k].x, optic=gloss[k].y;
    float gradient=optic==2.?mix(.04,1.,clamp((wp.x-1673.65)*.01,0.,1.)):1.;
    diffuseColor.rgb=paint.rgb*(1.-.51*metal)*gradient;
  `).replace("#include <opaque_fragment>",`
    vec3 N=inverseTransformDirection(normal,viewMatrix);
    vec3 R=reflect(-inverseTransformDirection(vec3(0.,0.,1.),viewMatrix),N);
    float fres=pow(max(0.,1.-abs(normal.z)),3.);
    float sky=.5+.5*R.z;
    float tight=1.-rough;
    vec3 panel=vec3(.58,.78,1.)*pow(max(0.,dot(R,normalize(vec3(-.6,-.5,.56)))),22.*tight)
      +vec3(1.,.86,.7)*pow(max(0.,dot(R,normalize(vec3(.75,.10,.6)))),36.*tight)
      +vec3(.5,.68,.84)*pow(max(0.,1.-abs(R.z-.25)),26.*tight);
    outgoingLight+=mix(vec3(.025),paint.rgb,metal)*metal*(panel*1.25+vec3(.05,.08,.13)*sky)
      +fres*vec3(.042,.073,.097);
    if(optic>0.){
     vec3 env=mix(vec3(.021,.075,.125),vec3(.46,.74,.91),sky)+panel*.56+fres*.25;
     outgoingLight=mix(outgoingLight*.55,env,optic==3.?.84:.41)*gradient;
    }
    outgoingLight+=selected*(outgoingLight*.19+vec3(.06,.27,.35)*fres);
    #include <opaque_fragment>
  `)},L5(e)}function L5(i){let e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},i}var hh=ch(),nm=ch(!0),Ji,im=0,Vr=new Map;function sm(i,e){Ji||(Ji=new Worker("./decode.js?v=1"),Ji.onmessage=({data:{key:s,result:r,error:o}})=>{let a=Vr.get(s);Vr.delete(s),o?a.reject(new Error(o)):a.resolve(r)},Ji.onerror=()=>{for(let s of Vr.values())s.reject(new Error("Cannot load mesh decoder"));Vr.clear(),Ji.terminate(),Ji=null});let t=++im,n=i.buffer||i;return new Promise((s,r)=>{Vr.set(t,{resolve:s,reject:r}),Ji.postMessage({key:t,bytes:n,rows:e},[n])})}async function rh(i,e){let t=await sm(i,e),n=new xn;function s({name:r,ib:o,pos:a,norm:c,kinds:l}){let h=new Ot,u=nh(r,o,a,c,l);h.setIndex(new bt(u.ib,1)),h.setAttribute("position",new bt(a,3)),h.setAttribute("normal",new bt(c,3,!0)),h.setAttribute("kind",new bt(l,1));let d=new Mt(h,hh);d.name=r,d.castShadow=!0,d.receiveShadow=!0,u.optic&&d.add(u.optic),n.add(d)}return t.forEach(s),n}function rm(i){let[e,t,n]=i.lo,[s,r]=i.hi,o=s-e,a=r-t,c=[[e,t],[s,t],[s,r],[e,r]];i.node==="PHOTO_SPEC_BOARD"&&(c=[[5,0],[s,t],[s,r],[e,r],[e,640],[5,640]]);let l=new Cs(c.map(([E,R])=>new ie(E,R)));if(i.node==="CRYO_EXT"){let E=new Fi;E.absarc(275,225,37,0,Math.PI*2,!0),l.holes.push(E)}let h=new wr(l,{depth:-n,bevelEnabled:!1,curveSegments:32});h.translate(0,0,n);let u=h.getAttribute("position"),d=h.getAttribute("uv");for(let E=0;E<u.count;E++)d.setXY(E,(u.getX(E)-e)/o,(u.getY(E)-t)/a);let f=i.node.startsWith("TABLE"),g=Math.floor(e/25),x=Math.floor(t/25),m=Math.ceil(s/25)-g+1,p=Math.ceil(r/25)-x+1,w=new Uint8Array(m*p);for(let[E,R]of i.holes)E<e+3||E>s-3||R<t+3||R>r-3||(w[(R/25-x)*m+(E/25-g)]=255);let T=new gr(w,m,p,Ur,rn);T.needsUpdate=!0;let M=new zi({color:f?4543328:2436665,map:T,specular:2108214,shininess:24}),I=new zi({color:f?3622229:2173752});M.onBeforeCompile=E=>{E.uniforms.rect={value:new ut(e,t,o,a)},E.fragmentShader=`uniform vec4 rect;
`+E.fragmentShader.replace("#include <map_fragment>",`
   vec2 mm=vMapUv*rect.zw+rect.xy;
   vec2 delta=mod(mm+12.5,25.)-12.5;
   float foot=max(length(dFdx(mm)),length(dFdy(mm)));
   float aa=clamp(.60*foot,.065,2.45);
   float resolve=1.-smoothstep(2.4,8.0,foot);
   float hole=texelFetch(map,ivec2(floor(mm/25.+.5)-floor(rect.xy/25.)),0).r;
   float r=length(delta);
   float bevel=1.-smoothstep(3.33-aa,3.33+aa,r);
   float recess=1.-smoothstep(2.9-aa,2.9+aa,r);
   float bore=1.-smoothstep(2.42-aa,2.42+aa,length(delta-vec2(0.,.51)));
   vec3 base=diffuseColor.rgb;
   vec3 steel=mix(base,base*vec3(1.95,2.03,2.13)*max(.25,1.-clamp(delta.y,-3.3,3.3)*.27),bevel);
   steel=mix(steel,base*max(.15,.36-.08*clamp(delta.y,-3.,3.)),recess);
   steel=mix(steel,vec3(.003,.005,.009),bore);
   diffuseColor.rgb=mix(base*.97,mix(base,steel,hole),resolve);
  `)};let P=new Mt(h,[L5(M),L5(I)]);return P.matrixAutoUpdate=!1,P.matrix.set(...i.m.flat()),P.receiveShadow=!0,P.castShadow=!f,P.name=tm(i),P.userData.cover=i.node==="CRYO_EXT",P}async function uh(i,e,t){let n=await fetch("./base.bin",{signal:AbortSignal.timeout?.(6e4)});if(!n.ok)throw Error("HTTP "+n.status);let s=n.headers.has("content-encoding")?0:Number(n.headers.get("content-length")),r=s>0&&n.body?new Uint8Array(s):new Uint8Array(await n.arrayBuffer());if(s>0&&n.body){let B=0,Z=-1,ue=n.body.getReader();for(;;){let{value:fe,done:xe}=await ue.read();if(xe)break;r.set(fe,B),B+=fe.length,(B===s||B/s-Z>.015)&&(Z=B/s,t(Z))}if(B!==s)throw Error("incomplete bench")}let o=new Zo({antialias:!1,alpha:!0,powerPreference:"high-performance"}),a=o.getContext(),c=a.getExtension("WEBGL_debug_renderer_info"),l=c?a.getParameter(c.UNMASKED_RENDERER_WEBGL):"",h=/Basic Render|SwiftShader|llvmpipe|WARP|software/i.test(l);o.shadowMap.enabled=!0,o.shadowMap.type=$0,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0;let u=o.domElement;u.setAttribute("aria-label","Pump\u2013probe optical bench. Drag to rotate, pinch or scroll to zoom, and click a component to inspect it."),i.append(u);let d=new Ui,f=new Gn(-1,1,1,-1,1,19e3);f.up.set(0,0,1),f.position.set(3e3,-5200,3700);let g=new $o(f,u);g.enableDamping=!1,g.rotateSpeed=.72,g.zoomSpeed=1.04,g.maxPolarAngle=Math.PI*.493,g.minPolarAngle=.008,g.screenSpacePanning=!0,g.zoomToCursor=!0;let x=new Rr(14938879,6516872,1.04);x.position.set(0,0,1),d.add(x);let m=new Vi(16774111,2.32),p=new Vi(10406911,1.92),w=new Vi(16763068,.5);m.castShadow=!0,m.shadow.mapSize.setScalar(2048),m.shadow.bias=-38e-5,m.shadow.normalBias=.4,p.position.set(100,120,96),w.position.set(120,-45,26),d.add(m,m.target,p,w);let T=await rh(r),M=T.children.slice();d.add(T);let I=gi.plates.map(B=>rm(B));T.add(...I);let P=new Map,E=sh(o,d,f,h),R=jc(_i,P,rh,T,k,e),S=ih(o,d,T,E),v="both",C=2,O="",V="",Y="",X=M.filter(B=>B.children[0]?.userData.finish==="mirror").map(B=>B.name),z=B=>B==="insert"?"CW_FLIP_BS":B==="blade"?"SPEC_SHUTTER":B;function j(B){return B==="blade"&&C<4||B==="insert"&&C!==1||B==="CW_FLIP_BS"&&C===1?!1:O?z(B)===O:v==="both"||Hr[B]==="lift"||Hr[B]===v}function k(B=!1){E.invalidate(),B&&(o.shadowMap.needsUpdate=!0);for(let Z of M){let ue=Z.name,fe=P.get(ue),xe=fe&&R.used(ue);Z.material=z(ue)===Y?nm:hh,fe&&(fe.material=Z.material),Z.visible=j(ue)&&!xe,fe&&(fe.visible=j(ue)&&!!xe)}for(let Z of I)Z.visible=!O&&(v==="both"||Z.name==="lift"||Z.name===v||Z.userData.cover)}let re=[],me="",ye=!1;function Fe(B,Z,ue,fe,xe,Ve){let ze=Z==="CW_FLIP_BS"&&C===1?"insert":Z,A=me!==ze,te=[],$=yt();if(ye=Ve||B<(ye?1230:1100),ye||ze)for(let Q of M){let se=Q.name;if(!_i[se]||!j(se))continue;if(se===ze){te.push([se,-100]);continue}if(!ye||fe)continue;let Ue=Q.geometry.boundingSphere;$.copy(Ue.center).project(f);let Oe=Math.max(0,Math.abs($.x)-1.12)*(f.right-f.left)/2/f.zoom,b=Math.max(0,Math.abs($.y)-1.12)*(f.top-f.bottom)/2/f.zoom;if(Oe*Oe+b*b>Ue.radius*Ue.radius)continue;Ln[se]&&se!=="CW_FLIP_BS"&&$.fromArray(Ln[se]).project(f);let _=Math.hypot($.x,$.y),F=ze&&Ln[ze]&&Ln[se]?yt(...Ln[se]).distanceTo(yt(...Ln[ze])):1/0,G=re.includes(se)&&!A;(_<1.46||G&&_<2.05||F<135)&&te.push([se,(F<135?-.9:0)+(G?-.55:0)+_])}let J=[],K=114e4,de=Q=>{!_i[Q]||!j(Q)||J.includes(Q)||J.length>=12||_i[Q].indices/3>K||(J.push(Q),K-=_i[Q].indices/3)};if(ze&&de(ze),Ve&&!fe)for(let Q of["ND","BS_PM","PM_IRIS","POWER","PM_TURN","R05","R06"])de(Q);(fe||xe)&&ye&&!O&&!A&&re.forEach(de);for(let[Q]of te.sort((se,Ue)=>se[1]-Ue[1]))de(Q);if(re=J,me=ze,R.schedule(J,ze,ue),!xe&&!fe&&!O&&B<720){let Q=J.find(se=>X.includes(se));Q&&S.select(Q,ue)}}f.frustum=new hi;for(let B of M)B.geometry.computeBoundingSphere();function Ze(B,Z,ue,fe,xe){(v!==B||C!==Z||O!==ue||Y!==xe)&&S.release(),v=B,C=Z,O=ue,Y=xe,k();let Ve=[v,C,ue,fe?.join()].join("/");if(Ve===V)return;V=Ve;let ze=fe?Math.max(320,fe[3]||0):2580;m.target.position.fromArray(fe||[1500,1010,0]),m.position.copy(m.target.position).addScaledVector(yt(-.49,-.58,1.2),ze),Object.assign(m.shadow.camera,{left:-ze,right:ze,bottom:-ze,top:ze,near:1,far:4*ze}),m.shadow.camera.updateProjectionMatrix(),m.shadow.normalBias=fe?.58:1.8,o.shadowMap.needsUpdate=!0}let $e=new Pr;function je(B,Z){$e.setFromCamera(new ie(B,Z),f);let ue=$e.intersectObjects([...M.filter(fe=>j(fe.name)),...I.filter(fe=>fe.visible)],!0)[0];for(let fe of["PM_IRIS","PH","COMMON_AP","COMMON_AP2","AP_P1","AP_P2","AP_W1","AP_W2","AP_W3","AP_W4","CW_A1","CW_A2"]){if(!j(fe))continue;let xe=yt(...Ln[fe]),Ve=yt(...D5[fe]),ze=Ve.dot($e.ray.direction);if(Math.abs(ze)<.01)continue;let A=Ve.dot(xe.clone().sub($e.ray.origin))/ze;if(A>0&&(!ue||A<ue.distance)&&$e.ray.at(A,yt()).distanceTo(xe)<11)return fe}return ue&&_i[z(ue.object.name)]?z(ue.object.name):""}return{renderer:o,canvas:u,cam:f,controls:g,pick:je,show:Ze,lod:Fe,view:E,software:h,backend:l,retry:R.retry,stats:()=>({...R.stats(),...E.info(),software:h,backend:l,mirror:S.active(),mirrorCount:X.length,drawnHD:[...P].filter(([B,Z])=>Z.visible).map(([B])=>B),glass:M.filter(B=>B.children[0]?.userData.finish==="filter").map(B=>B.name),visible:M.filter(B=>j(B.name)).map(B=>B.name)})}}var[Qo,Wr,N5,dh,fh,om,jo,am,lm,ph,mh,cm,gh,hm]=oh,qn={bench:16,cw:16,white:10,detail:6.8},O5={bench:[["Pump","#ff6653"],["Monitor","#ffba57"],["Seed","#ffe276"],["Probe","#72eda2"],["Common","#ffbbc9"],["Signal","#58daff"]],detail:[["Pump","#ff6653"],["Monitor","#ffba57"]],cw:[["CW","#c592ff"],["Signal","#58daff"]],white:[["Illumination","#fff4df"],["Imaging","#abacff"]]};function xi(i){return i.reduce((e,t,n)=>n?e+yt(...t).distanceTo(yt(...i[n-1])):0,0)}function um(i,e,t){return e*xi(i.points.slice(0,i.ids.indexOf(t)+1))/xi(i.points)}var F5={points:[[1539,370,135],...Qo.points.slice(13,17),[1758,575,135]],ids:["","R05","ND","BS_PM","R06",""]};function dm(i,e){let t=l=>O5[i][l][1],n=(l,h)=>{let u=um(l,h,"BS_PM");return[[l,0,h,t(0)],[Wr,u,u+h*xi(Wr.points)/xi(l.points),t(1)]]};if(i==="detail")return n(F5,3.8);if(i==="white")return[[gh,0,4.5,t(0)],[hm,4.9,9.3,t(1)]];let s=7*xi(N5.points)/(xi(N5.points)+xi(dh.points)),r=i==="cw",o=r?[[ph,0,6.1,t(0)],[mh,6.35,10.5,t(0)]]:[...n(Qo,7),[N5,0,s,t(2)],[dh,s,7,t(3)],[fh,7,10.5,t(4)]],a=t(r?1:5),c=e>=4?{family:jo.family,ids:jo.ids.slice(0,-2).concat("SPEC_SHUTTER"),points:jo.points.slice(0,-2).concat([lh])}:r?cm:jo;return o.push([om,10.94,13,a],[c,13.24,15.1,a]),e<4&&o.push([e===3?lm:am,15.34,15.69,a]),o}function _h(i,e){let t=dm(i,e),n={},s=[],r=i==="white"?0:qn[i],o=[],a=[],c=[],l=[],h=[],u=[],d=[];for(let[R,S,v,C]of t){let O=S,V=R.points,Y=[O],X=xi(V)/(v-S);for(let z=1;z<V.length;z++){let j=V[z-1],k=V[z],re=O+yt(...j).distanceTo(yt(...k))/X;n[R.ids[z-1]]??=O,n[R.ids[z]]??=re,["F4","CW_LIFT_HIGH"].includes(R.ids[z])&&(r=re);let me=new Xe(C);for(let[ye,Fe]of[[0,-1],[1,-1],[1,1],[0,-1],[1,1],[0,1]]){o.push(...j),a.push(...k),h.push(ye,Fe),c.push(O,re),l.push(...me.toArray());let Ze=R===fh&&z>R.ids.indexOf("BS_QD")||R===mh||R===ph&&z>R.ids.indexOf("CW_FLIP_BS")||R===gh&&z>R.ids.indexOf("IM_ILLUM_BS");u.push(S,Ze?1:0),d.push(R===Wr||R===F5&&z>2||R===Qo&&z>14?1:0)}Y.push(re),O=re}s.push({pts:V.map(z=>yt(...z)),span:Y})}let f=new Ot;f.setAttribute("atten",new It(d,1));for(let[R,S,v]of[["position",o,3],["destination",a,3],["segment",c,2],["tint",l,3],["corners",h,2],["limits",u,2]])f.setAttribute(R,new It(S,v));let g={view:{value:new ie(1,1)},time:{value:0},size:{value:i==="detail"?1.25:1},sweep:{value:1},isFull:{value:i==="white"?2:i==="detail"?0:1}};g.transmission={value:1},g.upper={value:0};let x=new Dt({transparent:!0,depthWrite:!1,depthTest:!0,blending:Is,premultipliedAlpha:!0,side:Bt,forceSinglePass:!0,uniforms:g,vertexShader:`attribute vec3 destination,tint;
 attribute vec2 segment,corners,limits;
 attribute float atten;varying float attenuated;
 uniform vec2 view;
 uniform float size;
 varying float worldZ,dist,phase;varying vec3 hue;varying vec2 range;
 void main(){
  vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(destination,1.);
  vec2 d=(b.xy/b.w-a.xy/a.w)*view;d/=max(length(d),.00001);
  vec4 p=mix(a,b,corners.x);
  p.xy+=vec2(-d.y,d.x)*corners.y*size*13./view*p.w;
  worldZ=mix(position.z,destination.z,corners.x);gl_Position=p;phase=mix(segment.x,segment.y,corners.x);dist=corners.y;hue=tint;range=limits;attenuated=atten;
 }`,fragmentShader:`uniform float upper,time,sweep,isFull;
 uniform float transmission;varying float attenuated;
 varying float worldZ,dist,phase;varying vec3 hue;varying vec2 range;
 void main(){
  if(upper>.5&&worldZ<417.9)discard;
  float passed=time-phase;
  if(sweep>.5&&passed<0.)discard;
  float f=abs(dist),core=1.-smoothstep(.06,.21,f);
  float glow=exp(-f*4.9)*(1.-smoothstep(.74,1.,f));
  float tip=sweep*exp(-abs(passed)*17.);
  float tail=sweep*exp(-abs(passed)*4.);
  float fade=1.;
  if(isFull==1.&&time>10.92&&range.x<10.9)fade=.46;
  if(range.y>.5&&time>(isFull==2.?4.89:10.92))fade=0.;
  vec3 col=hue*(core*.94+glow*(.85+tail*1.25)) + vec3(1.)*core*(.28+tip*.8);
  float energy=mix(1.,transmission,attenuated);
  gl_FragColor=vec4(col*fade*energy,clamp((core+glow)*energy*fade,0.,1.));
 }`}),m=new Mt(f,x);m.renderOrder=5,m.frustumCulled=!1;let p=new xn;p.add(m);let w=document.createElement("canvas");w.width=w.height=96;let T=w.getContext("2d"),M=T.createRadialGradient(48,48,0,48,48,48);for(let[R,S]of[[0,1],[.09,1],[.2,.68],[.5,.18],[1,0]])M.addColorStop(R,"rgba(255,255,255,"+S+")");T.fillStyle=M,T.fillRect(0,0,96,96);let I=new _r(w),P=t.map(([R,S,v,C])=>{let O=new mr(new ws({map:I,color:C,transparent:!0,depthWrite:!1,blending:Is}));return O.renderOrder=7,p.add(O),O});function E(R,S,v,C,O,V,Y){Y==="lower"&&(R=Math.min(R,r)),p.visible=S&&R>0,g.view.value.set(v,C),g.time.value=R,g.transmission.value=V,g.upper.value=Y==="upper"?1:0,g.size.value=Math.min(1.55,.94+O.zoom*.1),P.forEach((X,z)=>{let{pts:j,span:k}=s[z],re=t[z][0],me=k.findIndex((ye,Fe)=>Fe&&ye>=R);if(X.visible=!1,!(R<k[0]||Y==="lower"&&R===r)){if(me>0)X.position.lerpVectors(j[me-1],j[me],(R-k[me-1])/(k[me]-k[me-1]));else if(z===t.length-1||re===Wr&&i==="detail"||re.ids.at(-1)==="CRYO_EXT"&&R<t[z+1][1])X.position.copy(j.at(-1));else return;X.material.opacity=re===Wr||(re===Qo||re===F5)&&R>n.ND?V:1,X.visible=Y!=="upper"||X.position.z>=418,X.scale.setScalar(Math.min(100,36/O.zoom))}})}return{grp:p,update:E,timesAt:n,lowerEnd:r,segments:o.length/18,dispose(){p.removeFromParent(),f.dispose(),x.dispose(),I.dispose(),P.forEach(R=>R.material.dispose())}}}var Zn={},Dn;function Ie(i,e,t,n=""){Zn[i]={id:i,name:e,what:t,family:Dn,alias:n}}function Jn(i,e,t,n){i.split(" ").forEach((s,r)=>Ie(s,e+" "+(r+1),t[r],n))}function lt(i,e,t="Turning mirror"){Ie(i,t+" \xB7 "+i,"Steers the beam toward "+e+".","mirror fold")}Dn="Source";Ie("LASER","Femtosecond laser","The laser supplies ultrafast pulses. One branch generates the white-light probe; the other drives the optical parametric amplifier.","femtosecond source");Ie("BS_SRC","Source beam splitter","Inside the cover, a splitter divides the laser output between the probe arm and the amplifier. The animation starts at the external ports.");Ie("OPA_INPUT","Amplifier input","The covered path delivers fundamental pulses to the optical parametric amplifier. The internal path is omitted.");Ie("OPA","Optical parametric amplifier","The amplifier produces tunable pump pulses. They leave through the side port and travel toward R01.","pump");Dn="Pump";lt("R01","R02 at the first vertical board");lt("R02","the lower mirror P_F1");Jn("P_F1 P_F2 P_F3 P_F4","Height adjustment mirror",["Lifts the pump from the amplifier output.","Turns the beam horizontally at the top of the short board.","Turns the elevated beam back down.","Returns the beam to the horizontal level with the remaining optics on this deck."],"fold mirror");Ie("U_P_PLATE","Long-pass filter","Passes the longer-wavelength part of the pump and suppresses wavelengths below the cutoff.","LP");Ie("AP_P1","Pump entrance iris","Defines the pump aperture before the delay line.","aperture");lt("R03","the delay line entrance mirror R04");lt("R04","DL1 on the moving carriage");Ie("DELAY_STAGE","Delay stage","Moving both mirrors together changes the round-trip distance and therefore the arrival time of the pump relative to the probe.","delay line translation");lt("DL1","DL2 on the same carriage to fold the delay path","Delay mirror");lt("DL2","R05 along a path parallel to the incoming beam but in the opposite direction","Delay mirror");lt("R05","the variable neutral-density filter");Ie("ND","Variable ND filter","The stage moves a density gradient through the pump. The slider illustrates the change in brightness after the filter, including the monitor arm.","neutral density motor");Ie("BS_PM","Monitor beam splitter","The transmitted pump continues to R06. The reflected fraction turns through 90\xB0 into the power monitor.");Dn="Monitor";lt("PM_TURN","the independent iris in front of the power sensor","Monitor mirror");Ie("PM_IRIS","Monitor iris","This separate aperture limits the beam reaching the sensor. The sensor behind it measures power.","aperture");Ie("POWER","Power sensor","The monitor beam terminates at the active area. The model shows a reference housing.","power meter");Dn="Pump";lt("R06","L_P1 before the optical chopper");Ie("L_P1","Pre-chopper lens","Concentrates the pump at the opening in the chopper wheel.");Ie("CHOP","Optical chopper","The rotating blades periodically interrupt the pump, modulating its intensity for synchronous detection.");lt("R07","the lens after the chopper");Ie("L_P2","Post-chopper lens","Works with the first lens to shape the beam leaving the chopper.");lt("R08","the last pump iris before the combiner");Ie("AP_P2","Pump alignment iris","Helps align the pump with the final mirror and beam combiner.","aperture");lt("R09","the combiner where pump and probe meet");Dn="Probe";for(let i=1;i<=7;i++)lt("W0"+i,i===7?"the focusing lens before the YAG crystal":"W0"+(i+1)+" along the folded fundamental path","Fundamental mirror");Ie("L_W","Continuum focusing lens","Focuses the ultrafast pulses from the source splitter into the YAG crystal.");Ie("YAG","YAG crystal","The focused pulses generate a broadband white-light probe. Green identifies its path in the model.","continuum");Ie("CURVE1","Collection mirror","Collects the diverging white light from the crystal and sends it toward the first probe iris.","curved");Ie("AP_W1","Probe iris 1","Limits the white light collected after the YAG crystal.","aperture");lt("W08","W09 in the probe arm");lt("W09","the next turning mirror W10");lt("W10","the second probe iris and the curved mirrors");Ie("AP_W2","Probe iris 2","Defines the beam entering the pair of shaping mirrors.","aperture");Ie("CURVE2","Beam shaping mirror 1","Reflects the probe toward CURVE3. Together the curved surfaces reshape the beam.");Ie("CURVE3","Beam shaping mirror 2","Sends the shaped probe through the iris toward the short-pass filter.","curved");Ie("AP_W3","Probe iris 3","Limits the probe after the shaping mirrors.","aperture");Ie("U_W_PLATE","Short-pass filter","Selects the short-wavelength part of the probe and suppresses wavelengths above the cutoff.","SP");lt("W11","the passive probe attenuator");Ie("U_W_BAR","Probe ND filter","Attenuates the probe independently of the motorized pump filter. Its optical density has not been confirmed.","neutral density");lt("SRC_M1","the last probe iris before the combiner");Ie("AP_W4","Probe iris 4","Sets the probe aperture before the two arms meet.");Dn="Common";Ie("COMB","Beam combiner","Transmits the probe and reflects the pump onto a common axis.","merge dichroic");Ie("COMMON_ND15","Common ND15 filter","Attenuates both beams before they pass through the shared irises.","neutral density");Jn("COMMON_AP COMMON_AP2","Shared iris",["Sets the aperture for the combined beams.","Together with the first iris, checks alignment along the shared axis."],"aperture");Ie("COMMON_L1","Common-path lens","Shapes the combined beams before they reach the vertical mirror board.");Jn("F1 F2 F3 F4","Lift mirror",["Directs the combined beams up the tall vertical board.","Folds the rising path diagonally down to F3.","Turns the beams upward for the second climb.","Turns the beams horizontally toward G1 on the upper deck."],"fold mirror");lt("G1","the beam splitter at the cryostat");Ie("BS_QD","Cryostat beam splitter","Reflects the incoming beams toward the sample and transmits returning light into the collection path.");lt("CRYO_FOLD1","the cage mirror above the cryostat. The signal retraces this segment");Ie("KCB2","Cage mirror","Turns the horizontal path down into the cryostat. Returning light passes through the same interface.");Ie("CRYO_EXT","Cryostat","Light enters from above. The model stops at the external port and resumes there with the returning signal.","sample cryostage");Dn="Signal";Ie("L_RET1","Collection lens","Receives light transmitted by the cryostat splitter. The microscope also uses this part of the path.");Ie("IM_COUPLER","Imaging coupler","Couples in the separate white-light imaging arm. The spectroscopy signal continues along the main axis to L_RET2.");Jn("L_RET2 L_RET3 L_RET4","Relay lens",["Receives the signal after the imaging coupler.","Relays the beam between L_RET2 and L_RET4.","Delivers the collected light to the input of the scanning mirrors."],"collection");Ie("GALVO","XY scanning mirrors","The galvanometers steer light by reflection to map the sample plane. The model shows their external ports, with no transmitted imaging branch.","mapping galvo");Jn("L_SCAN1 L_SCAN2","Scan lens",["Receives light from the reflective scanner output.","Relays the scanned beam toward the spectrometer arm."],"scan");lt("SIG_FOLD","the second turning mirror on the upper deck");lt("SIG_FOLD2","the short vertical board near the spectrometer");Ie("SIG_LIFT_LOW","Lower relay mirror","Raises the signal directly from the upper optical axis to the next mirror.","lift");Ie("SIG_LIFT_HIGH","Upper relay mirror","Turns the beam horizontally at the entrance height of the spectrometer.","lift");Ie("PH","Spectrometer iris","Defines the aperture of the signal approaching the entrance optics.");lt("SPEC_FOLD","the focusing assembly in front of the spectrometer");Ie("L_SPEC","Slit focusing lens","Focuses the collected signal onto the entrance slit.");Ie("SPEC_SHUTTER","Entrance shutter","Controls the light reaching the slit. When closed, the animation stops at the shutter blade.");Ie("SL","Entrance slit","The slit width affects how much light enters the instrument and how well it can separate nearby wavelengths.");Ie("SPEC","Spectrometer","Separates light by wavelength. The model shows the external ports and routes the signal to one detector at a time.");Ie("CCD2","Rear detector","Receives the spectrum from the rear output port. The side port is inactive in this configuration.","camera CCD");Ie("SIDE_DETECTOR","Side detector","Proposed mounting position for an alternate detector at the side port.","camera CCD");Dn="CW";Ie("CW_LASER","CW laser","Provides continuous excitation. In CW mode, the beam travels through the scanner to the sample.","PL");Jn("CW_L1 CW_L2","CW lens",["Shapes the light from the continuous-wave source.","Works with the first lens to deliver the beam to the turning mirrors."],"CW");for(let i=1;i<=4;i++)lt("CW_M"+i,i===4?"the six-position filter wheel":"CW_M"+(i+1)+" in the continuous-wave arm");Ie("CW_FW","Filter wheel","Selects a filter by rotating one of six positions into the CW beam.");Ie("CW_ND","CW variable ND filter","Adjusts the continuous excitation independently of the pump attenuator.","neutral density");lt("CW_M5","the lower CW lift mirror");Ie("CW_LIFT_LOW","Lower CW lift mirror","Reflects the continuous-wave beam vertically up from the lower deck.");Ie("CW_LIFT_HIGH","Upper CW lift mirror","Reflects the rising beam toward the upper turning mirror.");lt("CW_UPPER_M","the pair of alignment irises");Jn("CW_A1 CW_A2","CW alignment iris",["Defines the beam position after the lift mirrors.","Checks alignment before the flip-in splitter."],"iris");Ie("CW_FLIP_BS","Flip-in beam splitter","In CW mode the splitter directs excitation into the scan optics. It retracts for pump\u2013probe measurements.");Dn="Imaging";Ie("IM_WHITE_SOURCE","White-light illuminator","Illuminates the sample for imaging. This source is separate from the white light generated in the YAG crystal.");Jn("IM_L1 IM_L2 IM_L3","Illumination lens",["Collects light from the illuminator.","Shapes the beam between the first and third lenses.","Delivers the illumination to the beam splitter."],"illumination");Ie("IM_ILLUM_BS","Illumination splitter","Routes illumination toward the coupler and separates the returning image for the camera.");lt("IM_CAM_M","the camera optics");Jn("IM_CAM_L2 IM_CAM_L1","Camera lens",["Receives the image from the turning mirror.","Directs the image onto the camera sensor."],"image");Ie("IM_CAMERA","Imaging camera","Records the sample image under separate white-light illumination. This branch bypasses the scanning mirrors.");var fm="./bench.webp",oe=i=>document.getElementById(i),Kn=Object.keys(Zn),vh=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#'+i+'I"/></svg>';for(let i of document.querySelectorAll("[data-i]"))i.innerHTML=vh(i.dataset.i),i.setAttribute("aria-label",i.title);var Mh={Pump:"#ff8978",Monitor:"#ffba57",Probe:"#72eda2",Common:"#ffbbc9",Signal:"#58daff",Source:"#ffe276",CW:"#c592ff",Imaging:"#abacff"},pm=matchMedia("(prefers-reduced-motion: reduce)").matches,qr=oe("seek"),B5=oe("stage"),xh=oe("rate"),mm=ah.NM_01_Survey.matrix.slice(0,3).map(i=>i[2]),z5={both:[[1510,961,105],mm,3970,1940],lower:[[1522,927,64],[.1,-1,2.7],3500,2020],upper:[[2045,1090,485],[.27,-1,2.15],2490,1360],merge:[[2340,657,291],[-.79,.8,.69],1160,784],end:[[1630,935,520],[.58,-1,1.1],1290,770],detail:[[1756,424,84],[-.57,-1,1.19],608,445],imaging:[[2460,1185,495],[.38,-1,2.1],1340,970]},Ke,ei,pt="bench",$i=2,Mi="both",Xt="both",tt="",kt=!1,k5="",Sh=!1,mt=0,Ct=0,Rt=16,sa=1,Tt=!1,Un=!0,H5=!0,Zr=.82,V5=0,bn=0,bh=0,Ki=0,Sn=null,Xr=!0,vi=!0,Gr=!1,Yr="",Jr=!1,Th="",Hs=!1,Vs=0,ia=60,na=0,Ws=!1,yh=-1;function Eh(){ia=Number(oe("fps").value)||(Ke.software||matchMedia("(pointer:coarse)").matches?60:120);let i=Ke.backend.match(/(?:RTX|GTX|Radeon|Arc)\s+[\w -]+/i)?.[0]?.trim();oe("renderMode").textContent=(Ke.software?"Software rendering \xB7 Enable graphics acceleration for smoother rotation":i||"WebGL 2")+" \xB7 "+ia+" fps limit",Vs=0}function gm(i,e){oe("transfer").hidden=!i,oe("transfer").firstElementChild.textContent=i,oe("retry").hidden=!e}var _m=new ht;function wh(i){let e=U5[i==="CW_FLIP_BS"&&$i===1?"insert":i],t=e.lo.map((f,g)=>(f+e.hi[g])/2),n=Ln[i]?.slice()||t.slice(),s=D5[i]||[.6,-1,0],[r,o]=s,a=[r-.33*o,o+.33*r,.56],c=188,l=152;if(Math.hypot(r,o)<.3&&(a=[.74,-1,.72]),/^F[1-4]$|^P_F|^CW_LIFT/.test(i)&&(a=[r*.8,i.startsWith("CW")?-1:1,.58]),/^SIG_LIFT/.test(i)&&(a=[-1,-.65,.65]),/^LASER$|^OPA$|^CRYO_EXT$|^SPEC$|^SIDE_DETECTOR$|^CCD2$|^DELAY_STAGE$|^CW_LASER$|^IM_CAMERA$|^OPA_INPUT$/.test(i)){n=t,a=[.58,-1,.85];let f=e.hi.map((g,x)=>g-e.lo[x]);c=Math.max(...f)*1.55,l=(f[2]+.55*Math.max(...f))*1.28}else n[2]-=10;let h={U_W_BAR:[[1898.45,705,129],[.56,-1,.59],151,105],DELAY_STAGE:[[1252,350,62],[-.29,.67,1.45],664,368],GALVO:[[2082,953,517],[1,.62,.76],293,191],ND:[[1747,434,97],[-.44,-1,1.06],464,278],BS_PM:[[1726,477,124],[.73,-1,1.42],176,135],POWER:[[1865,254,114],[-.78,1,.61],193,156],PM_IRIS:[[1865,337,123],[-.69,.94,.63],170,127],PM_TURN:[[1865,480,125],[-1,-.81,.64],147,108],R06:[[1724,575,127],[.6,-1,.94],134,100],CHOP:[[1810,575,100],[-1,.38,.58],250,181],CW_LASER:[[1060,1435,128],[.8,-1,.69],251,174],OPA_INPUT:[[887,690,124],[.62,-1,.77],539,358],IM_CAMERA:[[2256,1600,530],[1,-.56,.53],172,139],CW_FLIP_BS:[$i===1?[2075,1175,520]:[2087,1162,481],[.86,-1,1.3],209,153],BS_SRC:[[1152,900,110],[.68,-1,.93],369,234],KCB2:[[2800,838,530],[1,-.6,1],243,179],SL:[[1552,844,584],[1,-1,.7],215,146],SPEC_SHUTTER:[[1571,844,584],[.53,-1,1],166,138],L_SPEC:[[1595,844,567],[.35,-1,.62],220,190],CW_FW:[[1975,1435,106],[-1,-.53,.57],256,207]},u={SIG_LIFT_LOW:[-.12,1,.57],AP_P2:[-.84,-.78,.83],COMB:[.64,-1,1.51],SIDE_DETECTOR:[-1,-.45,.84],IM_CAM_L2:[-.7,-1,.94],SL:[.05,-1,.75],W01:[-1,-.23,.81],SPEC_FOLD:[-.31,1,.92],L_RET3:[.63,-1,.94],SPEC_SHUTTER:[.18,-1,.82],CW_A1:[.64,1,.9],PH:[.72,1,.83],R06:[.41,-1,.96]},d=h[i]||[n,a,c,l];return i.startsWith("COMMON_")?d[1]=[-.88,.85,.98]:i.startsWith("IM_L")?d[1]=[-.66,-1,.98]:u[i]&&(d[1]=u[i]),d}function Ah(i,e,t){let{cam:n,controls:s}=Ke;s.target.copy(i),n.position.copy(i).addScaledVector(e,5400),n.zoom=mt/t,n.updateProjectionMatrix(),s.update(),Xr=!0,vi=!0}function xm(i,e=!1){let{cam:t,controls:n}=Ke,s=mt/Ct<.78,[r,o,a,c]=s&&i===z5.both?[[1500,980,140],[1,-.13,1.46],2680,3240]:i,l=yt(...o).normalize(),h=oe("bar").offsetHeight+(tt&&Ct>535?Math.max(100,oe("info").offsetHeight)+14:0)+32,u=Math.max(a,c*mt/Math.max(104,Ct-h-40)),d=yt().crossVectors(l,yt().crossVectors(yt(0,0,1),l)).normalize(),f=yt(...r).addScaledVector(d,-u/mt*((h-40)*.44+(i===z5.both&&!s?34:0)));if(tt&&Ct<=535&&f.addScaledVector(yt().crossVectors(yt(0,0,1),l).normalize(),-u*.16),Sn=null,Jr=!1,Ws=!1,clearTimeout(na),e||pm||Ke.software&&Xt==="follow")Ah(f,l,u);else{let g=n.target.clone(),x=t.position.clone().sub(g).normalize(),m=mt/t.zoom;Sn={at:f,eye:l,width:u,a:g,e:x,startWidth:m,start:performance.now(),ms:Xt==="follow"?mi.clamp(550/sa,160,670):515}}Gt()}function Ch(){return pt==="white"?"imaging":pt==="detail"?"detail":pt==="cw"?Rt<ei.lowerEnd?"lower":Rt<14?"upper":"end":Rt<6.82?"lower":Rt<ei.lowerEnd?"merge":Rt<14?"upper":"end"}function jn(i=!1){let e=Xt==="follow"?Ch():Xt,t=tt?wh(tt):z5[e];if(kt&&tt){let n=U5[tt==="CW_FLIP_BS"&&$i===1?"insert":tt],s=Math.hypot(...n.hi.map((r,o)=>r-n.lo[o]))*1.07;t=[n.lo.map((r,o)=>(r+n.hi[o])/2),t[1],s,s]}tt?Mi=Hr[tt]==="lift"?/^(F1|F3|CW_LIFT_LOW)$/.test(tt)?"lower":"both":Hr[tt]:Mi=e==="lower"||e==="detail"||e==="merge"?"lower":e==="both"?"both":"upper",Tt&&G5()&&(Tt=!1,bn=0,Qn()),k5=e,Ke.show(Mi,$i,kt?tt:"",tt?[...t[0],t[2]]:null,tt),xm(t,i)}function Rh(){if(!Ke)return;let i=Math.min(mt,Ct);if(mt=B5.clientWidth,Ct=B5.clientHeight,!mt||!Ct)return;let{renderer:e,cam:t,controls:n}=Ke;e.setDrawingBufferSize(mt,Ct,Math.min(devicePixelRatio,2,Math.sqrt((Ke.software?375e4:58e5)/(mt*Ct)))),Ke.canvas.style.width=mt+"px",Ke.canvas.style.height=Ct+"px",Ke.view.invalidate(),Object.assign(t,{left:-mt/2,right:mt/2,top:Ct/2,bottom:-Ct/2}),t.updateProjectionMatrix(),n.minZoom=mt/Math.max(6800,3600*mt/Ct),n.maxZoom=mt/Math.min(63,70*mt/Ct),Jr&&i?(t.zoom=mi.clamp(t.zoom*Math.min(mt,Ct)/i,n.minZoom,n.maxZoom),t.updateProjectionMatrix(),n.update(),vi=!0,Gt()):jn(!0)}function Qn(){oe("play").innerHTML=vh(Tt?"pause":"play"),oe("play").setAttribute("aria-label",Tt?"Pause":"Play");for(let[i,e]of Object.entries({power:Un,solo:kt,views:!oe("menu").hidden,search:!oe("find").hidden}))oe(i).setAttribute("aria-pressed",String(e));oe("legend").style.opacity=Un?1:.39,oe("config").hidden=pt!=="bench",oe("angles").querySelector("[value=lower]").disabled=pt==="white",oe("angles").querySelector("[value=upper]").disabled=pt==="detail";for(let i of document.querySelectorAll(".options button"))i.classList.toggle("active",i.value===pt||i.value===Xt&&!tt);qr.max=qn[pt],oe("trans").style.setProperty("--p",Zr*100+"%"),oe("percent").textContent=Math.round(Zr*100)+"%"}function W5(){$i=pt==="cw"?1:pt==="bench"?2+ +(oe("port").value==="side")+2*Number(oe("shutter").checked):2,ei?.dispose(),ei=_h(pt,$i),Ke.view.attach(ei.grp),oe("legend").innerHTML=O5[pt].map(([i,e])=>'<span style="--light:'+e+'">'+i+"</span>").join(""),Yr="",Qn()}function Gt(){Xr=!0,!Ki&&!Hs&&!document.hidden&&(Ki=requestAnimationFrame(ym))}function ym(i){if(Ki=0,!Sh||Hs||document.hidden)return;if((Tt&&bn||Sn||Ws)&&i+.35<Vs){Gt();return}let e=1e3/ia;if(Vs=(i-Vs>e||Vs-i>.35?i:Vs)+e,Tt&&(Rt+=bn?Math.min(100,i-bn)*sa/1e3:0,Rt>=qn[pt]&&(H5?Rt%=qn[pt]:(Tt=!1,Rt=qn[pt],Qn())),Xr=!0),bn=Tt?i:0,Xt==="follow"&&!tt&&Ch()!==k5&&jn(),Sn){let{a:s,at:r,e:o,eye:a,width:c,startWidth:l,start:h,ms:u}=Sn,d=mi.clamp((i-h)/u,0,1);d=d*d*(3-2*d),Ah(s.clone().lerp(r,d),o.clone().lerp(a,d).normalize(),l*Math.pow(c/l,d)),d>=1&&(Sn=null)}if(!Xr)return;let{cam:t,view:n}=Ke;if(t.updateMatrixWorld(),vi&&(n.invalidate(),t.frustum.setFromProjectionMatrix(_m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),Ke.lod(mt/t.zoom,tt,Gt,!!Sn,Ws,pt==="detail"&&!tt&&!Jr&&k5==="detail"),vi=!1),ei.update(Rt,Un&&!kt,mt,Ct,t,Math.sqrt(Zr),Mi),n.draw(ei.grp),V5++,bh=i,V5===1&&performance.mark("bench-ready"),!Tt||Yr===""||i-Yr>=60){Yr=i,qr.value=Rt,qr.style.setProperty("--p",Rt/qn[pt]*100+"%");let s=Rt.toFixed(1)+" / "+qn[pt]+" s";s!==yh&&(oe("time").textContent=s,yh=s)}Xr=!1,(Tt||Sn)&&Gt()}function $n(i=""){oe("return").hidden=!!i,i!=="find"&&document.activeElement===oe("query")&&oe("query").blur(),oe("find").hidden=i!=="find",oe("menu").hidden=i!=="menu",oe("info").hidden=!tt||!!i,i==="find"&&(oe("query").value="",Ph(),oe("query").focus()),Qn()}function Ph(){let i=oe("query").value.toLowerCase().trim(),e=Kn.filter(n=>Object.values(Zn[n]).join(" ").toLowerCase().includes(i)),t=e.findIndex(n=>n.toLowerCase()===i);t>0&&e.unshift(e.splice(t,1)[0]),oe("count").textContent=e.length+" / "+Kn.length,oe("results").innerHTML=e.map(n=>'<button data-id="'+n+'"><span class="dot" style="--light:'+Mh[Zn[n].family]+'"></span>'+Zn[n].name+"<small>"+n+"</small></button>").join("")||"<p>No matching components</p>",oe("results").scrollTop=0}function ea(i){if(!i||!Zn[i])return;tt||(Th=Xt,kt=!1),Xt==="follow"&&(Xt="both"),tt=i;let e=Zn[i];oe("name").textContent=e.name,oe("tag").textContent=e.name.includes(" \xB7 "+i)?"":i,oe("what").textContent=e.what,oe("mark").style.setProperty("--light",Mh[e.family]),oe("atten").hidden=i!=="ND",oe("hover").hidden=!0,$n(),jn()}function yi(i){tt="",kt=!1,Xt=i||Th||"both",$n(),jn()}function vm(i){pt=i,W5(),Rt=0,Tt=Un,bn=0,yi(pt==="detail"?"detail":pt==="white"?"upper":"follow")}function G5(){return pt==="detail"&&Mi==="upper"||pt==="white"&&Mi==="lower"}function ta(i=!1){$n(),kt&&(kt=!1,jn()),i||Rt>=qn[pt]-.03?(Rt=0,Tt=!0,Un=!0,!tt&&Xt==="both"&&!Jr&&(Xt="follow")):(Tt=!Tt,Un=!0),Tt&&G5()&&yi("follow"),bn=0,Qn(),Gt()}function Mm(){let{cam:i,canvas:e,controls:t}=Ke,n=null,s=-1/0,r="",o=0,a=h=>Ke.pick(h.clientX/mt*2-1,1-h.clientY/Ct*2);function c(){Sn=null,Jr=!0,vi=!0,Ws=!0,clearTimeout(na),n||l(),Xt==="follow"&&(Xt=Mi),Gt()}function l(){clearTimeout(na),na=setTimeout(()=>{Ws=!1,vi=!0,Gt()},200)}t.addEventListener("change",()=>{vi=!0,Gt()}),t.addEventListener("start",()=>{oe("hover").hidden=!0}),e.addEventListener("wheel",h=>{if(c(),!n||h.defaultPrevented||!h.deltaY)return;h.preventDefault(),Gr=!0;let u=h.deltaY*(h.deltaMode===1?16:h.deltaMode===2?100:1),d=yt(2*h.clientX/mt-1,1-2*h.clientY/Ct,0),f=d.clone().unproject(i);i.zoom=mi.clamp(i.zoom*Math.pow(.95,t.zoomSpeed*u*.01),t.minZoom,t.maxZoom),i.updateProjectionMatrix();let g=f.sub(d.unproject(i));i.position.add(g),t.target.add(g),t.update()},{passive:!1}),e.addEventListener("pointerdown",h=>{if(!oe("menu").hidden||!oe("find").hidden){$n(),n=null;return}Gr=!h.isPrimary,n=[h.clientX,h.clientY]}),e.addEventListener("pointermove",h=>{if(n){(Gr||Math.hypot(h.clientX-n[0],h.clientY-n[1])>4)&&(Gr=!0,c());return}if(h.pointerType!=="mouse"||Sn||h.buttons||h.timeStamp-s<33)return;s=h.timeStamp;let u=a(h),d=oe("hover");e.style.cursor=u?"pointer":"grab",d.hidden=!u,u&&(r!==u&&(r=u,d.textContent=Zn[u].name,o=d.offsetWidth),d.style.left=Math.max(3,Math.min(h.clientX+14,mt-o-6))+"px",d.style.top=Math.max(3,h.clientY-36)+"px")}),e.addEventListener("pointerleave",()=>{oe("hover").hidden=!0}),e.addEventListener("pointercancel",()=>{n=null,l()}),e.addEventListener("pointerup",h=>{if(!n)return;if(n=null,Gr||h.button!==0){l();return}let u=a(h);u?ea(u):tt&&yi()}),oe("fps").onchange=Eh,oe("retry").onclick=Ke.retry,oe("play").onclick=()=>ta(),oe("replay").onclick=()=>ta(!0),oe("power").onclick=()=>{Un=!Un,Un?Rt===0&&!G5()&&(Tt=!0):Tt=!1,kt&&(kt=!1,jn()),bn=0,Qn(),Gt()},xh.onchange=()=>sa=Number(xh.value),qr.oninput=()=>{Tt=!1,bn=0,Rt=Number(qr.value),Yr="",kt&&(kt=!1,jn()),Qn(),Gt()},oe("trans").oninput=()=>{Zr=Number(oe("trans").value)/100,Qn(),Gt()},oe("views").onclick=()=>$n(oe("menu").hidden?"menu":""),oe("search").onclick=()=>$n(oe("find").hidden?"find":""),oe("query").oninput=Ph,oe("results").onclick=h=>ea(h.target.closest("button")?.dataset.id),oe("angles").onclick=h=>{h.target.value&&yi(h.target.value)},oe("modes").onclick=h=>{h.target.value&&vm(h.target.value)},oe("loop").onchange=()=>H5=oe("loop").checked,oe("port").onchange=oe("shutter").onchange=()=>{W5(),jn(!0)},oe("home").onclick=()=>yi("both"),oe("close").onclick=()=>yi();for(let h of document.querySelectorAll("[data-hide]"))h.onclick=()=>$n();oe("solo").onclick=()=>{kt=!kt,kt&&(Tt=!1),Qn(),jn()},oe("next").onclick=()=>ea(Kn[(Kn.indexOf(tt)+1)%Kn.length]),oe("prev").onclick=()=>ea(Kn[(Kn.indexOf(tt)+Kn.length-1)%Kn.length]),oe("dock").addEventListener("click",h=>{h.detail>0&&h.target.closest("button")?.blur()}),oe("full").hidden=!document.fullscreenEnabled,oe("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),window.addEventListener("keydown",h=>{if(!(h.ctrlKey||h.metaKey||h.altKey||h.isComposing)){if(h.key==="Escape"){!oe("menu").hidden||!oe("find").hidden?$n():yi(tt?null:"both");return}if(h.target===oe("query")){h.key==="Enter"&&oe("results").querySelector("button")?.click();return}h.key==="/"&&(h.preventDefault(),$n("find")),h.code==="KeyR"&&ta(!0),h.code==="KeyL"&&oe("power").click(),h.code==="KeyH"&&yi("both"),h.code==="Space"&&!h.target.matches("button,select,input[type=checkbox]")&&(h.preventDefault(),h.repeat||ta())}}),document.addEventListener("visibilitychange",()=>{bn=0,document.hidden?(cancelAnimationFrame(Ki),Ki=0):Gt()}),window.addEventListener("resize",Rh),e.addEventListener("webglcontextlost",h=>{h.preventDefault(),Hs=!0,bn=0,cancelAnimationFrame(Ki),Ki=0,oe("load").hidden=!1,oe("load").textContent="Restoring the scene\u2026",setTimeout(()=>{Hs&&(oe("load").innerHTML="Graphics interrupted. <button>Reload</button>",oe("load").querySelector("button").onclick=()=>location.reload())},5500)}),e.addEventListener("webglcontextrestored",()=>{Hs=!1,oe("load").hidden=!0,Ke.renderer.shadowMap.needsUpdate=!0,Ke.view.invalidate(),vi=!0,Gt()})}async function Sm(){try{if(Ke=await uh(B5,gm,i=>{oe("progress").hidden=!1,oe("progress").value=i,oe("loadText").textContent=i===1?"Preparing the scene\u2026":"Loading the optical bench \xB7 "+Math.floor(i*100)+"%"}),Eh(),oe("dock").hidden=!1,W5(),Mm(),Rh(),Sh=!0,oe("load").hidden=!0,Gt(),location.hostname!=="127.0.0.1"&&location.hostname!=="localhost")return;window.focusProbe=()=>{let[i,e,t]=wh(tt)[0],n=["OPA","LASER","SPEC","CCD2","SIDE_DETECTOR","CW_LASER","OPA_INPUT","IM_CAMERA","CW_FLIP_BS","CRYO_EXT","CHOP"].includes(tt)?[i,e,t]:Ln[tt]||[i,e,t],s=yt(...n).project(Ke.cam);return[Ke.pick(s.x,s.y),Math.round(mt*(1+s.x)/2),Math.round(Ct*(1-s.y)/2)]},window.benchStats=()=>({mode:pt,focus:tt,angle:Xt,layer:Mi,frame:$i,solo:kt,t:Rt,speed:sa,playing:Tt,on:Un,tr:Zr,loop:H5,draws:V5,tick:bh,cap:ia,lost:Hs,interacting:Ws,pose:[...Ke.cam.position.toArray(),...Ke.controls.target.toArray(),Ke.cam.zoom],transition:!!Sn,segments:ei.segments,lights:ei.grp.visible,zoom:Ke.cam.zoom,azimuth:Ke.controls.getAzimuthalAngle(),pixels:[Ke.canvas.width,Ke.canvas.height],triangles:Ke.renderer.info.render.triangles,calls:Ke.renderer.info.render.calls,...Ke.renderer.info.memory,programs:Ke.renderer.info.programs.length,...Ke.stats()})}catch(i){console.error(i),oe("dock").hidden=!0,oe("load").hidden=!1,oe("load").innerHTML='<img alt="Pump\u2013probe bench overview" src="'+fm+'"><span>The 3D view needs WebGL 2. Check graphics acceleration and your connection.</span><button>Reload</button><a href="./about.html">Read the model notes</a>',oe("load").querySelector("button").onclick=()=>location.reload()}}location.protocol!=="file:"&&Sm();})();
