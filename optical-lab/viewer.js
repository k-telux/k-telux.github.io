(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var In={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ln={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pl=0,Za=1,Il=2;var Ja=1,to=2,Dn=3,yn=0,Nt=1,Lt=2,bn=0,Ii=1,Ns=2,Ka=3,$a=4,Ll=5,fi=100,Dl=101,Ul=102,Nl=103,Fl=104,Ol=200,Bl=201,zl=202,kl=203,C0=204,R0=205,Vl=206,Hl=207,Wl=208,Gl=209,Xl=210,Yl=211,ql=212,Zl=213,Jl=214,no=0,io=1,so=2,Li=3,ro=4,oo=5,ao=6,lo=7,co=0,Kl=1,$l=2,$n=0,jl=1,Ql=2,ec=3,tc=4,nc=5,ic=6,sc=7;var ja=300,Xi=301,Yi=302,ho=303,uo=304,Or=306,vs=1e3,di=1001,P0=1002,Zt=1003,rc=1004;var Br=1005;var Jt=1006,fo=1007;var Un=1008;var rn=1009,Qa=1010,e5=1011,Fs=1012,po=1013,Nn=1014,Fn=1015,Os=1016,mo=1017,go=1018,Bs=1020,t5=35902,n5=35899,i5=1021,s5=1022,dn=1023,ys=1026,zs=1027,zr=1028,_o=1029,r5=1030,xo=1031;var vo=1033,kr=33776,Vr=33777,Hr=33778,Wr=33779,yo=35840,Mo=35841,So=35842,bo=35843,To=36196,Eo=37492,wo=37496,Ao=37808,Co=37809,Ro=37810,Po=37811,Io=37812,Lo=37813,Do=37814,Uo=37815,No=37816,Fo=37817,Oo=37818,Bo=37819,zo=37820,ko=37821,Vo=36492,Ho=36494,Wo=36495,Go=36283,Xo=36284,Yo=36285,qo=36286;var hr=2300,I0=2301,A0=2302,Fa=2400,Oa=2401,Ba=2402;var oc=3200,ac=3201;var o5=0,lc=1,jn="",tn="srgb",Di="srgb-linear",ur="linear",st="srgb";var Ri=7680;var za=519,cc=512,hc=513,uc=514,a5=515,dc=516,fc=517,pc=518,mc=519,L0=35044;var l5="300 es",xn=2e3,dr=2001;var Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nl=1234567,or=Math.PI/180,Ms=180/Math.PI;function Rn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function c5(i,e){return(i%e+e)%e}function Yh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qh(i,e,t){return i!==e?(t-i)/(e-i):0}function ar(i,e,t){return(1-t)*i+t*e}function Zh(i,e,t,n){return ar(i,e,1-Math.exp(-t*n))}function Jh(i,e=1){return e-Math.abs(c5(i,e*2)-e)}function Kh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $h(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Qh(i,e){return i+Math.random()*(e-i)}function e2(i){return i*(.5-Math.random())}function t2(i){i!==void 0&&(nl=i);let e=nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n2(i){return i*or}function i2(i){return i*Ms}function s2(i){return(i&i-1)===0&&i!==0}function r2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function o2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function a2(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tn={DEG2RAD:or,RAD2DEG:Ms,generateUUID:Rn,clamp:qe,euclideanModulo:c5,mapLinear:Yh,inverseLerp:qh,lerp:ar,damp:Zh,pingpong:Jh,smoothstep:Kh,smootherstep:$h,randInt:jh,randFloat:Qh,randFloatSpread:e2,seededRandom:t2,degToRad:n2,radToDeg:i2,isPowerOfTwo:s2,ceilPowerOfTwo:r2,floorPowerOfTwo:o2,setQuaternionFromProperEuler:a2,normalize:it,denormalize:_n},re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*x,w=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let P=Math.sqrt(T),I=Math.atan2(P,f*w);m=Math.sin(m*I)/P,a=Math.sin(a*I)/P}let y=a*w;if(c=c*m+d*y,l=l*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-a*p,e[t+2]=l*g+h*p+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(il.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ha.copy(this).projectOnVector(e),this.sub(ha)}reflect(e){return this.sub(ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ha=new L,il=new hn,Ge=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],w=s[1],T=s[4],y=s[7],P=s[2],I=s[5],A=s[8];return r[0]=o*x+a*w+c*P,r[3]=o*m+a*T+c*I,r[6]=o*f+a*y+c*A,r[1]=l*x+h*w+u*P,r[4]=l*m+h*T+u*I,r[7]=l*f+h*y+u*A,r[2]=d*x+p*w+g*P,r[5]=d*m+p*T+g*I,r[8]=d*f+p*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ua.makeScale(e,t)),this}rotate(e){return this.premultiply(ua.makeRotation(-e)),this}translate(e,t){return this.premultiply(ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ua=new Ge;function h5(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gc(){let i=fr("canvas");return i.style.display="block",i}var sl={};function Ss(i){i in sl||(sl[i]=!0,console.warn(i))}function _c(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rl=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l2(){let i={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===st&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Di]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:rl,fromXYZ:ol,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:st,toXYZ:rl,fromXYZ:ol,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var Qe=l2();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,D0=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=fr("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c2=0,bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(da(s[o].image)):r.push(da(s[o]))}else r=da(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?D0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h2=0,fa=new L,Wt=class i extends Pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=Jt,o=Un,a=dn,c=rn,l=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h2++}),this.uuid=Rn(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fa).x}get height(){return this.source.getSize(fa).y}get depth(){return this.source.getSize(fa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ja)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case P0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case P0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=ja;Wt.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,y=(p+1)/2,P=(f+1)/2,I=(h+d)/4,A=(u+x)/4,C=(g+m)/4;return T>y&&T>P?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=I/n,r=A/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=C/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},U0=class extends Pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Wt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends U0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var N0=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),i0.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),i0.copy(n.boundingBox)),i0.applyMatrix4(e.matrixWorld),this.union(i0)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),s0.subVectors(this.max,js),is.subVectors(e.a,js),ss.subVectors(e.b,js),rs.subVectors(e.c,js),oi.subVectors(ss,is),ai.subVectors(rs,ss),Ei.subVectors(is,rs);let t=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ei.z,Ei.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ei.z,0,-Ei.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ei.y,Ei.x,0];return!pa(t,is,ss,rs,s0)||(t=[1,0,0,0,1,0,0,0,1],!pa(t,is,ss,rs,s0))?!1:(r0.crossVectors(oi,ai),t=[r0.x,r0.y,r0.z],pa(t,is,ss,rs,s0))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wn=[new L,new L,new L,new L,new L,new L,new L,new L],pn=new L,i0=new pi,is=new L,ss=new L,rs=new L,oi=new L,ai=new L,Ei=new L,js=new L,s0=new L,r0=new L,wi=new L;function pa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){wi.fromArray(i,r);let a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=e.dot(wi),l=t.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var u2=new pi,Qs=new L,ma=new L,Ts=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):u2.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(ma)),this.expandByPoint(Qs.copy(e.center).sub(ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gn=new L,ga=new L,o0=new L,li=new L,_a=new L,a0=new L,xa=new L,Ui=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ga.copy(e).add(t).multiplyScalar(.5),o0.copy(t).sub(e).normalize(),li.copy(this.origin).sub(ga);let r=e.distanceTo(t)*.5,o=-this.direction.dot(o0),a=li.dot(this.direction),c=-li.dot(o0),l=li.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ga).addScaledVector(o0,d),p}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,s,r){_a.subVectors(t,e),a0.subVectors(n,e),xa.crossVectors(_a,a0);let o=this.direction.dot(xa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,e);let c=a*this.direction.dot(a0.crossVectors(li,a0));if(c<0)return null;let l=a*this.direction.dot(_a.cross(li));if(l<0||c+l>o)return null;let h=-a*li.dot(xa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,p,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),o=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d2,e,f2)}lookAt(e,t,n){let s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),ci.crossVectors(n,Qt),ci.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),ci.crossVectors(n,Qt)),ci.normalize(),l0.crossVectors(Qt,ci),s[0]=ci.x,s[4]=l0.x,s[8]=Qt.x,s[1]=ci.y,s[5]=l0.y,s[9]=Qt.y,s[2]=ci.z,s[6]=l0.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],w=n[3],T=n[7],y=n[11],P=n[15],I=s[0],A=s[4],C=s[8],S=s[12],M=s[1],R=s[5],O=s[9],B=s[13],G=s[2],X=s[6],z=s[10],te=s[14],k=s[3],oe=s[7],pe=s[11],ye=s[15];return r[0]=o*I+a*M+c*G+l*k,r[4]=o*A+a*R+c*X+l*oe,r[8]=o*C+a*O+c*z+l*pe,r[12]=o*S+a*B+c*te+l*ye,r[1]=h*I+u*M+d*G+p*k,r[5]=h*A+u*R+d*X+p*oe,r[9]=h*C+u*O+d*z+p*pe,r[13]=h*S+u*B+d*te+p*ye,r[2]=g*I+x*M+m*G+f*k,r[6]=g*A+x*R+m*X+f*oe,r[10]=g*C+x*O+m*z+f*pe,r[14]=g*S+x*B+m*te+f*ye,r[3]=w*I+T*M+y*G+P*k,r[7]=w*A+T*R+y*X+P*oe,r[11]=w*C+T*O+y*z+P*pe,r[15]=w*S+T*B+y*te+P*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+x*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],w=u*m*l-x*d*l+x*c*p-a*m*p-u*c*f+a*d*f,T=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,y=h*x*l-g*u*l+g*a*p-o*x*p-h*a*f+o*u*f,P=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,I=t*w+n*T+s*y+r*P;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/I;return e[0]=w*A,e[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*A,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*f+n*c*f)*A,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*A,e[4]=T*A,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*f-t*c*f)*A,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*p+t*c*p)*A,e[8]=y*A,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*A,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*f+t*a*f)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*A,e[12]=P*A,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*A,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,w=c*l,T=c*h,y=c*u,P=n.x,I=n.y,A=n.z;return s[0]=(1-(x+f))*P,s[1]=(p+y)*P,s[2]=(g-T)*P,s[3]=0,s[4]=(p-y)*I,s[5]=(1-(d+f))*I,s[6]=(m+w)*I,s[7]=0,s[8]=(g+T)*A,s[9]=(m-w)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mn.copy(this);let l=1/r,h=1/o,u=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=xn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===xn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===dr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=xn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===xn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===dr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},os=new L,mn=new ut,d2=new L(0,0,0),f2=new L(1,1,1),ci=new L,l0=new L,Qt=new L,al=new ut,ll=new hn,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return al.makeRotationFromQuaternion(e),this.setFromRotationMatrix(al,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ll.setFromEuler(this),this.setFromQuaternion(ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p2=0,cl=new L,as=new hn,Xn=new ut,c0=new L,er=new L,m2=new L,g2=new hn,hl=new L(1,0,0),ul=new L(0,1,0),dl=new L(0,0,1),fl={type:"added"},_2={type:"removed"},ls={type:"childadded",child:null},va={type:"childremoved",child:null},Ut=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Mn,n=new hn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ge}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(hl,e)}rotateY(e){return this.rotateOnAxis(ul,e)}rotateZ(e){return this.rotateOnAxis(dl,e)}translateOnAxis(e,t){return cl.copy(e).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hl,e)}translateY(e){return this.translateOnAxis(ul,e)}translateZ(e){return this.translateOnAxis(dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?c0.copy(e):c0.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(er,c0,this.up):Xn.lookAt(c0,er,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Xn),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fl),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_2),va.child=e,this.dispatchEvent(va),va.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fl),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,m2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,g2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new L(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new L,Yn=new L,ya=new L,qn=new L,cs=new L,hs=new L,pl=new L,Ma=new L,Sa=new L,ba=new L,Ta=new ot,Ea=new ot,wa=new ot,Zn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gn.subVectors(e,t),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gn.subVectors(s,t),Yn.subVectors(n,t),ya.subVectors(e,t);let o=gn.dot(gn),a=gn.dot(Yn),c=gn.dot(ya),l=Yn.dot(Yn),h=Yn.dot(ya),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ta.setScalar(0),Ea.setScalar(0),wa.setScalar(0),Ta.fromBufferAttribute(e,t),Ea.fromBufferAttribute(e,n),wa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ta,r.x),o.addScaledVector(Ea,r.y),o.addScaledVector(wa,r.z),o}static isFrontFacing(e,t,n,s){return gn.subVectors(n,t),Yn.subVectors(e,t),gn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),gn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,n),hs.subVectors(r,n),Ma.subVectors(e,n);let c=cs.dot(Ma),l=hs.dot(Ma);if(c<=0&&l<=0)return t.copy(n);Sa.subVectors(e,s);let h=cs.dot(Sa),u=hs.dot(Sa);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(cs,o);ba.subVectors(e,r);let p=cs.dot(ba),g=hs.dot(ba);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(hs,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return pl.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(pl,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(cs,o).addScaledVector(hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},h0={h:0,s:0,l:0};function Aa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=c5(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Aa(o,r,e+1/3),this.g=Aa(o,r,e),this.b=Aa(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=xc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return Qe.workingToColorSpace(Ot.copy(this),e),Math.round(qe(Ot.r*255,0,255))*65536+Math.round(qe(Ot.g*255,0,255))*256+Math.round(qe(Ot.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=tn){Qe.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(h0);let n=ar(hi.h,h0.h,t),s=ar(hi.s,h0.s,t),r=ar(hi.l,h0.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Ye;Ye.NAMES=xc;var x2=0,Kn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Ii,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=C0,this.blendDst=R0,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==C0&&(n.blendSrc=this.blendSrc),this.blendDst!==R0&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==za&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ni=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new L,u0=new re,v2=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=L0,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)u0.fromBufferAttribute(this,t),u0.applyMatrix3(e),this.setXY(t,u0.x,u0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==L0&&(e.usage=this.usage),e}},mr=class extends Tt{constructor(e,t,n){super(new Int8Array(e),t,n)}};var gr=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _r=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},y2=0,ln=new ut,Ca=new Ut,us=new L,en=new pi,tr=new pi,It=new L,Bt=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y2++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(h5(e)?_r:gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Ca.lookAt(e),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(en.min,tr.min),en.expandByPoint(It),It.addVectors(en.max,tr.max),en.expandByPoint(It)):(en.expandByPoint(tr.min),en.expandByPoint(tr.max))}en.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)It.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(e,l),It.add(us)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;let l=new L,h=new L,u=new L,d=new re,p=new re,g=new re,x=new L,m=new L;function f(C,S,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(x),a[S].add(x),a[M].add(x),c[C].add(m),c[S].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,S=w.length;C<S;++C){let M=w[C],R=M.start,O=M.count;for(let B=R,G=R+O;B<G;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let T=new L,y=new L,P=new L,I=new L;function A(C){P.fromBufferAttribute(s,C),I.copy(P);let S=a[C];T.copy(S),T.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(I,S);let R=y.dot(c[C])<0?-1:1;o.setXYZW(C,T.x,T.y,T.z,R)}for(let C=0,S=w.length;C<S;++C){let M=w[C],R=M.start,O=M.count;for(let B=R,G=R+O;B<G;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ml=new ut,Ai=new Ui,d0=new Ts,gl=new L,f0=new L,p0=new L,m0=new L,Ra=new L,g0=new L,_l=new L,_0=new L,Mt=class extends Ut{constructor(e=new Bt,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){g0.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ra.fromBufferAttribute(u,e),o?g0.addScaledVector(Ra,h):g0.addScaledVector(Ra.sub(t),h))}t.add(g0)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),d0.copy(n.boundingSphere),d0.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(d0.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(d0,gl)===null||Ai.origin.distanceToSquared(gl)>(e.far-e.near)**2))&&(ml.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(ml),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,P=T;y<P;y+=3){let I=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=x0(this,f,e,n,l,h,u,I,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);s=x0(this,o,e,n,l,h,u,w,T,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,P=T;y<P;y+=3){let I=y,A=y+1,C=y+2;s=x0(this,f,e,n,l,h,u,I,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=m,T=m+1,y=m+2;s=x0(this,o,e,n,l,h,u,w,T,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function M2(i,e,t,n,s,r,o,a){let c;if(e.side===Nt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===yn,a),c===null)return null;_0.copy(a),_0.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_0);return l<t.near||l>t.far?null:{distance:l,point:_0.clone(),object:i}}function x0(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,f0),i.getVertexPosition(c,p0),i.getVertexPosition(l,m0);let h=M2(i,e,t,n,f0,p0,m0,_l);if(h){let u=new L;Zn.getBarycoord(_l,f0,p0,m0,u),s&&(h.uv=Zn.getInterpolatedAttribute(s,a,c,l,u,new re)),r&&(h.uv1=Zn.getInterpolatedAttribute(r,a,c,l,u,new re)),o&&(h.normal=Zn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};Zn.getNormal(f0,p0,m0,d.normal),h.face=d,h.barycoord=u}return h}var ws=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function g(x,m,f,w,T,y,P,I,A,C,S){let M=y/A,R=P/C,O=y/2,B=P/2,G=I/2,X=A+1,z=C+1,te=0,k=0,oe=new L;for(let pe=0;pe<z;pe++){let ye=pe*R-B;for(let Fe=0;Fe<X;Fe++){let We=Fe*M-O;oe[x]=We*w,oe[m]=ye*T,oe[f]=G,l.push(oe.x,oe.y,oe.z),oe[x]=0,oe[m]=0,oe[f]=I>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Fe/A),u.push(1-pe/C),te+=1}}for(let pe=0;pe<C;pe++)for(let ye=0;ye<A;ye++){let Fe=d+ye+X*pe,We=d+ye+X*(pe+1),je=d+(ye+1)+X*(pe+1),$e=d+(ye+1)+X*pe;c.push(Fe,We,$e),c.push(We,je,$e),k+=6}a.addGroup(p,k,S),p+=k,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let s in n)e[s]=n[s]}return e}function S2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function u5(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var vc={clone:qi,merge:zt},b2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b2,this.fragmentShader=T2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=S2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xr=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new L,xl=new re,vl=new re,qt=class extends xr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,xl,vl),t.subVectors(vl,xl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,fs=1,As=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(ds,fs,e,t);s.layers=this.layers,this.add(s);let r=new qt(ds,fs,e,t);r.layers=this.layers,this.add(r);let o=new qt(ds,fs,e,t);o.layers=this.layers,this.add(o);let a=new qt(ds,fs,e,t);a.layers=this.layers,this.add(a);let c=new qt(ds,fs,e,t);c.layers=this.layers,this.add(c);let l=new qt(ds,fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vr=class extends Wt{constructor(e=[],t=Xi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cs=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:bn});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===Un&&(t.minFilter=Jt),new As(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},vn=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},E2={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fi=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},F0=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=L0,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ht=new L,yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ps=class extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ps,nr=new L,ms=new L,gs=new L,_s=new re,ir=new re,yc=new ut,v0=new L,sr=new L,y0=new L,yl=new re,Pa=new re,Ml=new re,Mr=class extends Ut{constructor(e=new Ps){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new F0(t,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new yr(n,3,0,!1)),ps.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=ps,this.material=e,this.center=new re(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),yc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;M0(v0.set(-.5,-.5,0),gs,o,ms,s,r),M0(sr.set(.5,-.5,0),gs,o,ms,s,r),M0(y0.set(.5,.5,0),gs,o,ms,s,r),yl.set(0,0),Pa.set(1,0),Ml.set(1,1);let a=e.ray.intersectTriangle(v0,sr,y0,!1,nr);if(a===null&&(M0(sr.set(-.5,.5,0),gs,o,ms,s,r),Pa.set(0,1),a=e.ray.intersectTriangle(v0,y0,sr,!1,nr),a===null))return;let c=e.ray.origin.distanceTo(nr);c<e.near||c>e.far||t.push({distance:c,point:nr.clone(),uv:Zn.getInterpolation(nr,v0,sr,y0,yl,Pa,Ml,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function M0(i,e,t,n,s,r){_s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ir.x=r*_s.x-s*_s.y,ir.y=s*_s.x+r*_s.y):ir.copy(_s),i.copy(e),i.x+=ir.x,i.y+=ir.y,i.applyMatrix4(yc)}var Sr=class extends Wt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Zt,h=Zt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ia=new L,w2=new L,A2=new Ge,cn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ia.subVectors(n,t).cross(w2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ia),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||A2.getNormalMatrix(e),s=this.coplanarPoint(Ia).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new Ts,C2=new re(.5,.5),S0=new L,mi=class{constructor(e=new cn,t=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],w=r[12],T=r[13],y=r[14],P=r[15];if(s[0].setComponents(l-o,p-h,f-g,P-w).normalize(),s[1].setComponents(l+o,p+h,f+g,P+w).normalize(),s[2].setComponents(l+a,p+u,f+x,P+T).normalize(),s[3].setComponents(l-a,p-u,f-x,P-T).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,p-d,f-m,P-y).normalize();else if(s[4].setComponents(l-c,p-d,f-m,P-y).normalize(),t===xn)s[5].setComponents(l+c,p+d,f+m,P+y).normalize();else if(t===dr)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);let t=C2.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(S0.x=s.normal.x>0?e.max.x:e.min.x,S0.y=s.normal.y>0?e.max.y:e.min.y,S0.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(S0)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Oi=class extends Wt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bi=class extends Wt{constructor(e,t,n=Nn,s,r,o,a=Zt,c=Zt,l,h=ys,u=1){if(h!==ys&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},br=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new re:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new ut;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(qe(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Is=class extends nn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},O0=class extends Is{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function d5(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var b0=new L,La=new d5,Da=new d5,Ua=new d5,B0=class extends nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(b0.subVectors(s[0],s[1]).add(s[0]),l=b0);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(b0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=b0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),La.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Da.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Ua.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(La.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Da.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ua.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(La.calc(c),Da.calc(c),Ua.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sl(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function R2(i,e){let t=1-i;return t*t*e}function P2(i,e){return 2*(1-i)*i*e}function I2(i,e){return i*i*e}function lr(i,e,t,n){return R2(i,e)+P2(i,t)+I2(i,n)}function L2(i,e){let t=1-i;return t*t*t*e}function D2(i,e){let t=1-i;return 3*t*t*i*e}function U2(i,e){return 3*(1-i)*i*i*e}function N2(i,e){return i*i*i*e}function cr(i,e,t,n,s){return L2(i,e)+D2(i,t)+U2(i,n)+N2(i,s)}var Tr=class extends nn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},z0=class extends nn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y),cr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Er=class extends nn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},k0=class extends nn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends nn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lr(e,s.x,r.x,o.x),lr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},V0=class extends nn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lr(e,s.x,r.x,o.x),lr(e,s.y,r.y,o.y),lr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Sl(a,c.x,l.x,h.x,u.x),Sl(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:O0,CatmullRomCurve3:B0,CubicBezierCurve:Tr,CubicBezierCurve3:z0,EllipseCurve:Is,LineCurve:Er,LineCurve3:k0,QuadraticBezierCurve:wr,QuadraticBezierCurve3:V0,SplineCurve:Ar}),H0=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ka[s.type]().fromJSON(s))}return this}},zi=class extends H0{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Er(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Tr(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ar(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Is(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ls=class extends zi{constructor(e){super(e),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new zi().fromJSON(s))}return this}};function F2(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Mc(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=V2(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Cr(r,o,t,a,c,l,0),o}function Mc(i,e,t,n,s){let r;if(s===j2(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=bl(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=bl(o/n|0,i[o],i[o+1],r);return r&&Ds(r,r.next)&&(Pr(r),r=r.next),r}function ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ds(t,t.next)||vt(t.prev,t,t.next)===0)){if(Pr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Y2(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?B2(i,n,s,r):O2(i)){e.push(c.i,i.i,l.i),Pr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=z2(ki(i),e),Cr(i,e,t,n,s,r,2)):o===2&&k2(i,e,t,n,s,r):Cr(ki(i),e,t,n,s,r,1);break}}}function O2(i){let e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&rr(s,a,r,c,o,l,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function B2(i,e,t,n){let s=i.prev,r=i,o=i.next;if(vt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),f=Va(p,g,e,t,n),w=Va(x,m,e,t,n),T=i.prevZ,y=i.nextZ;for(;T&&T.z>=f&&y&&y.z<=w;){if(T.x>=p&&T.x<=x&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&rr(a,h,c,u,l,d,T.x,T.y)&&vt(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&rr(a,h,c,u,l,d,y.x,y.y)&&vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=f;){if(T.x>=p&&T.x<=x&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&rr(a,h,c,u,l,d,T.x,T.y)&&vt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=w;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&rr(a,h,c,u,l,d,y.x,y.y)&&vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function z2(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ds(n,s)&&bc(n,t,t.next,s)&&Rr(n,s)&&Rr(s,n)&&(e.push(n.i,t.i,s.i),Pr(t),Pr(t.next),t=i=s),t=t.next}while(t!==i);return ki(t)}function k2(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&J2(o,a)){let c=Tc(o,a);o=ki(o,o.next),c=ki(c,c.next),Cr(o,e,t,n,s,r,0),Cr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function V2(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Mc(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Z2(l))}s.sort(H2);for(let r=0;r<s.length;r++)t=W2(s[r],t);return t}function H2(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function W2(i,e){let t=G2(i,e);if(!t)return e;let n=Tc(t,i);return ki(n,n.next),ki(t,t.next)}function G2(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ds(i,t))return t;do{if(Ds(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Sc(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Rr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&X2(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function X2(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function Y2(i,e,t,n){let s=i;do s.z===0&&(s.z=Va(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,q2(s)}function q2(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Va(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Z2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sc(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function rr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Sc(i,e,t,n,s,r,o,a)}function J2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!K2(i,e)&&(Rr(i,e)&&Rr(e,i)&&$2(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||Ds(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ds(i,e){return i.x===e.x&&i.y===e.y}function bc(i,e,t,n){let s=E0(vt(i,e,t)),r=E0(vt(i,e,n)),o=E0(vt(t,n,i)),a=E0(vt(t,n,e));return!!(s!==r&&o!==a||s===0&&T0(i,t,e)||r===0&&T0(i,n,e)||o===0&&T0(t,i,n)||a===0&&T0(t,e,n))}function T0(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function E0(i){return i>0?1:i<0?-1:0}function K2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Rr(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function $2(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Tc(i,e){let t=Ha(i.i,i.x,i.y),n=Ha(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bl(i,e,t,n){let s=Ha(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ha(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function j2(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wa=class{static triangulate(e,t,n=2){return F2(e,t,n)}},Pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Tl(e),El(n,e);let o=e.length;t.forEach(Tl);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,El(n,t[c]);let a=Wa.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Tl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function El(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ir=class i extends Bt{constructor(e=new Ls([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Dt(s,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Q2,T,y=!1,P,I,A,C;f&&(T=f.getSpacedPoints(h),y=!0,d=!1,P=f.computeFrenetFrames(h,!1),I=new L,A=new L,C=new L),d||(m=0,p=0,g=0,x=0);let S=a.extractPoints(l),M=S.shape,R=S.holes;if(!Pi.isClockWise(M)){M=M.reverse();for(let $=0,q=R.length;$<q;$++){let J=R[$];Pi.isClockWise(J)&&(R[$]=J.reverse())}}function B($){let J=10000000000000001e-36,Z=$[0];for(let he=1;he<=$.length;he++){let se=he%$.length,me=$[se],Be=me.x-Z.x,ke=me.y-Z.y,b=Be*Be+ke*ke,_=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(Z.x),Math.abs(Z.y)),N=J*_*_;if(b<=N){$.splice(se,1),he--;continue}Z=me}}B(M),R.forEach(B);let G=R.length,X=M;for(let $=0;$<G;$++){let q=R[$];M=M.concat(q)}function z($,q,J){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(q,J)}let te=M.length;function k($,q,J){let Z,he,se,me=$.x-q.x,Be=$.y-q.y,ke=J.x-$.x,b=J.y-$.y,_=me*me+Be*Be,N=me*b-Be*ke;if(Math.abs(N)>Number.EPSILON){let W=Math.sqrt(_),ne=Math.sqrt(ke*ke+b*b),Y=q.x-Be/W,Ee=q.y+me/W,de=J.x-b/ne,we=J.y+ke/ne,Ce=((de-Y)*b-(we-Ee)*ke)/(me*b-Be*ke);Z=Y+me*Ce-$.x,he=Ee+Be*Ce-$.y;let ae=Z*Z+he*he;if(ae<=2)return new re(Z,he);se=Math.sqrt(ae/2)}else{let W=!1;me>Number.EPSILON?ke>Number.EPSILON&&(W=!0):me<-Number.EPSILON?ke<-Number.EPSILON&&(W=!0):Math.sign(Be)===Math.sign(b)&&(W=!0),W?(Z=-Be,he=me,se=Math.sqrt(_)):(Z=me,he=Be,se=Math.sqrt(_/2))}return new re(Z/se,he/se)}let oe=[];for(let $=0,q=X.length,J=q-1,Z=$+1;$<q;$++,J++,Z++)J===q&&(J=0),Z===q&&(Z=0),oe[$]=k(X[$],X[J],X[Z]);let pe=[],ye,Fe=oe.concat();for(let $=0,q=G;$<q;$++){let J=R[$];ye=[];for(let Z=0,he=J.length,se=he-1,me=Z+1;Z<he;Z++,se++,me++)se===he&&(se=0),me===he&&(me=0),ye[Z]=k(J[Z],J[se],J[me]);pe.push(ye),Fe=Fe.concat(ye)}let We;if(m===0)We=Pi.triangulateShape(X,R);else{let $=[],q=[];for(let J=0;J<m;J++){let Z=J/m,he=p*Math.cos(Z*Math.PI/2),se=g*Math.sin(Z*Math.PI/2)+x;for(let me=0,Be=X.length;me<Be;me++){let ke=z(X[me],oe[me],se);ee(ke.x,ke.y,-he),Z===0&&$.push(ke)}for(let me=0,Be=G;me<Be;me++){let ke=R[me];ye=pe[me];let b=[];for(let _=0,N=ke.length;_<N;_++){let W=z(ke[_],ye[_],se);ee(W.x,W.y,-he),Z===0&&b.push(W)}Z===0&&q.push(b)}}We=Pi.triangulateShape($,q)}let je=We.length,$e=g+x;for(let $=0;$<te;$++){let q=d?z(M[$],Fe[$],$e):M[$];y?(A.copy(P.normals[0]).multiplyScalar(q.x),I.copy(P.binormals[0]).multiplyScalar(q.y),C.copy(T[0]).add(A).add(I),ee(C.x,C.y,C.z)):ee(q.x,q.y,0)}for(let $=1;$<=h;$++)for(let q=0;q<te;q++){let J=d?z(M[q],Fe[q],$e):M[q];y?(A.copy(P.normals[$]).multiplyScalar(J.x),I.copy(P.binormals[$]).multiplyScalar(J.y),C.copy(T[$]).add(A).add(I),ee(C.x,C.y,C.z)):ee(J.x,J.y,u/h*$)}for(let $=m-1;$>=0;$--){let q=$/m,J=p*Math.cos(q*Math.PI/2),Z=g*Math.sin(q*Math.PI/2)+x;for(let he=0,se=X.length;he<se;he++){let me=z(X[he],oe[he],Z);ee(me.x,me.y,u+J)}for(let he=0,se=R.length;he<se;he++){let me=R[he];ye=pe[he];for(let Be=0,ke=me.length;Be<ke;Be++){let b=z(me[Be],ye[Be],Z);y?ee(b.x,b.y+T[h-1].y,T[h-1].x+J):ee(b.x,b.y,u+J)}}}K(),Q();function K(){let $=s.length/3;if(d){let q=0,J=te*q;for(let Z=0;Z<je;Z++){let he=We[Z];fe(he[2]+J,he[1]+J,he[0]+J)}q=h+m*2,J=te*q;for(let Z=0;Z<je;Z++){let he=We[Z];fe(he[0]+J,he[1]+J,he[2]+J)}}else{for(let q=0;q<je;q++){let J=We[q];fe(J[2],J[1],J[0])}for(let q=0;q<je;q++){let J=We[q];fe(J[0]+te*h,J[1]+te*h,J[2]+te*h)}}n.addGroup($,s.length/3-$,0)}function Q(){let $=s.length/3,q=0;Se(X,q),q+=X.length;for(let J=0,Z=R.length;J<Z;J++){let he=R[J];Se(he,q),q+=he.length}n.addGroup($,s.length/3-$,1)}function Se($,q){let J=$.length;for(;--J>=0;){let Z=J,he=J-1;he<0&&(he=$.length-1);for(let se=0,me=h+m*2;se<me;se++){let Be=te*se,ke=te*(se+1),b=q+Z+Be,_=q+he+Be,N=q+he+ke,W=q+Z+ke;Ie(b,_,N,W)}}}function ee($,q,J){c.push($),c.push(q),c.push(J)}function fe($,q,J){De($),De(q),De(J);let Z=s.length/3,he=w.generateTopUV(n,s,Z-3,Z-2,Z-1);E(he[0]),E(he[1]),E(he[2])}function Ie($,q,J,Z){De($),De(q),De(Z),De(q),De(J),De(Z);let he=s.length/3,se=w.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);E(se[0]),E(se[1]),E(se[3]),E(se[1]),E(se[2]),E(se[3])}function De($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function E($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return eu(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ka[s.type]().fromJSON(s)),new i(n,e.options)}},Q2={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new re(r,o),new re(a,c),new re(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new re(o,1-c),new re(l,1-u),new re(d,1-g),new re(x,1-f)]:[new re(a,1-c),new re(h,1-u),new re(p,1-g),new re(m,1-f)]}};function eu(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vi=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let w=f*d-o;for(let T=0;T<l;T++){let y=T*u-r;g.push(y,-w,0),x.push(0,0,1),m.push(T/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let T=w+l*f,y=w+l*(f+1),P=w+1+l*(f+1),I=w+1+l*f;p.push(T,y,I),p.push(y,P,I)}this.setIndex(p),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hi=class extends Kn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ye(16777215),this.specular=new Ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=o5,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var W0=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},G0=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function w0(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},X0=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fa,endingEnd:Fa}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oa:r=e,a=2*t-n;break;case Ba:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oa:o=e,c=2*n-t;break;case Ba:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,T=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let P=0;P!==a;++P)r[P]=f*o[h+P]+w*o[l+P]+T*o[c+P]+y*o[u+P];return r}},Y0=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},q0=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=w0(t,this.TimeBufferType),this.values=w0(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:w0(e.times,Array),values:w0(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new q0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Y0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new X0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case I0:t=this.InterpolantFactoryMethodLinear;break;case A0:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return I0;case this.InterpolantFactoryMethodSmooth:return A0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&tu(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===A0,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=I0;var gi=class extends sn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=hr;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Z0=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Z0.prototype.ValueTypeName="color";var J0=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};J0.prototype.ValueTypeName="number";var K0=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new K0(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends sn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=hr;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var $0=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};$0.prototype.ValueTypeName="vector";var j0=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ec=new j0,Q0=class{constructor(e){this.manager=e!==void 0?e:Ec,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Q0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ur=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Na=new ut,wl=new L,Al=new L,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wl.setFromMatrixPosition(e.matrixWorld),t.position.copy(wl),Al.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Al),t.updateMatrixWorld(),Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Sn=class extends xr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xa=class extends Ga{constructor(){super(new Sn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Xa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var eo=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var f5="\\[\\]\\.:\\/",nu=new RegExp("["+f5+"]","g"),p5="[^"+f5+"]",iu="[^"+f5.replace("\\.","")+"]",su=/((?:WC+[\/:])*)/.source.replace("WC",p5),ru=/(WCOD+)?/.source.replace("WCOD",iu),ou=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",p5),au=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",p5),lu=new RegExp("^"+su+ru+ou+au+"$"),cu=["material","materials","bones","map"],Ya=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nu,"")}static parseTrackName(e){let t=lu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Ya;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pm=new Float32Array(1);var Cl=new ut,Nr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ui(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cl),this}intersectObject(e,t=!0,n=[]){return qa(e,this,n,t),n.sort(Rl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)qa(e[s],this,n,t);return n.sort(Rl),n}};function Rl(i,e){return i.distance-e.distance}function qa(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)qa(r[o],e,t,!0)}}var Us=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fr=class extends Pn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function m5(i,e,t,n){let s=hu(n);switch(t){case i5:return i*e;case zr:return i*e/s.components*s.byteLength;case _o:return i*e/s.components*s.byteLength;case r5:return i*e*2/s.components*s.byteLength;case xo:return i*e*2/s.components*s.byteLength;case s5:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case vo:return i*e*4/s.components*s.byteLength;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:case bo:return Math.max(i,16)*Math.max(e,8)/4;case yo:case So:return Math.max(i,8)*Math.max(e,8)/2;case To:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vo:case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Go:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hu(i){switch(i){case rn:case Qa:return{byteLength:1,components:1};case Fs:case e5:case Os:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case Nn:case po:case Fn:return{byteLength:4,components:1};case t5:case n5:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function du(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pu=`#ifdef USE_ALPHAHASH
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
#endif`,mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vu=`#ifdef USE_AOMAP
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
#endif`,yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mu=`#ifdef USE_BATCHING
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
#endif`,Su=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wu=`#ifdef USE_IRIDESCENCE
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
#endif`,Au=`#ifdef USE_BUMPMAP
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fu=`#define PI 3.141592653589793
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
} // validated`,Ou=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bu=`vec3 transformedNormal = objectNormal;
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
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qu=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ju=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ed=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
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
#endif`,ud=`struct PhysicalMaterial {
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
}`,dd=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sd=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`#ifdef USE_MORPHTARGETS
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
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Id=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nd=`#ifdef USE_NORMALMAP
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
#endif`,Fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$d=`float getShadowMask() {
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
}`,jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tf=`#ifdef USE_SKINNING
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
#endif`,nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,af=`#ifdef USE_TRANSMISSION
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
#endif`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pf=`uniform sampler2D t2D;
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vf=`#include <common>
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
}`,yf=`#if DEPTH_PACKING == 3200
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
}`,Mf=`#define DISTANCE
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
}`,Sf=`#define DISTANCE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`uniform float scale;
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
}`,wf=`uniform vec3 diffuse;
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
}`,Af=`#include <common>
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Rf=`#define LAMBERT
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
}`,Pf=`#define LAMBERT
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
}`,If=`#define MATCAP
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
}`,Lf=`#define MATCAP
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
}`,Df=`#define NORMAL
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
}`,Uf=`#define NORMAL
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
}`,Nf=`#define PHONG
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
}`,Ff=`#define PHONG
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
}`,Of=`#define STANDARD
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
}`,Bf=`#define STANDARD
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
}`,zf=`#define TOON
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
}`,kf=`#define TOON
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
}`,Vf=`uniform float size;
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,Gf=`uniform vec3 color;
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
}`,Xf=`uniform float rotation;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:fu,alphahash_pars_fragment:pu,alphamap_fragment:mu,alphamap_pars_fragment:gu,alphatest_fragment:_u,alphatest_pars_fragment:xu,aomap_fragment:vu,aomap_pars_fragment:yu,batching_pars_vertex:Mu,batching_vertex:Su,begin_vertex:bu,beginnormal_vertex:Tu,bsdfs:Eu,iridescence_fragment:wu,bumpmap_pars_fragment:Au,clipping_planes_fragment:Cu,clipping_planes_pars_fragment:Ru,clipping_planes_pars_vertex:Pu,clipping_planes_vertex:Iu,color_fragment:Lu,color_pars_fragment:Du,color_pars_vertex:Uu,color_vertex:Nu,common:Fu,cube_uv_reflection_fragment:Ou,defaultnormal_vertex:Bu,displacementmap_pars_vertex:zu,displacementmap_vertex:ku,emissivemap_fragment:Vu,emissivemap_pars_fragment:Hu,colorspace_fragment:Wu,colorspace_pars_fragment:Gu,envmap_fragment:Xu,envmap_common_pars_fragment:Yu,envmap_pars_fragment:qu,envmap_pars_vertex:Zu,envmap_physical_pars_fragment:rd,envmap_vertex:Ju,fog_vertex:Ku,fog_pars_vertex:$u,fog_fragment:ju,fog_pars_fragment:Qu,gradientmap_pars_fragment:ed,lightmap_pars_fragment:td,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:sd,lights_toon_fragment:od,lights_toon_pars_fragment:ad,lights_phong_fragment:ld,lights_phong_pars_fragment:cd,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:dd,lights_fragment_maps:fd,lights_fragment_end:pd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:_d,logdepthbuf_vertex:xd,map_fragment:vd,map_pars_fragment:yd,map_particle_fragment:Md,map_particle_pars_fragment:Sd,metalnessmap_fragment:bd,metalnessmap_pars_fragment:Td,morphinstance_vertex:Ed,morphcolor_vertex:wd,morphnormal_vertex:Ad,morphtarget_pars_vertex:Cd,morphtarget_vertex:Rd,normal_fragment_begin:Pd,normal_fragment_maps:Id,normal_pars_fragment:Ld,normal_pars_vertex:Dd,normal_vertex:Ud,normalmap_pars_fragment:Nd,clearcoat_normal_fragment_begin:Fd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:Bd,iridescence_pars_fragment:zd,opaque_fragment:kd,packing:Vd,premultiplied_alpha_fragment:Hd,project_vertex:Wd,dithering_fragment:Gd,dithering_pars_fragment:Xd,roughnessmap_fragment:Yd,roughnessmap_pars_fragment:qd,shadowmap_pars_fragment:Zd,shadowmap_pars_vertex:Jd,shadowmap_vertex:Kd,shadowmask_pars_fragment:$d,skinbase_vertex:jd,skinning_pars_vertex:Qd,skinning_vertex:ef,skinnormal_vertex:tf,specularmap_fragment:nf,specularmap_pars_fragment:sf,tonemapping_fragment:rf,tonemapping_pars_fragment:of,transmission_fragment:af,transmission_pars_fragment:lf,uv_pars_fragment:cf,uv_pars_vertex:hf,uv_vertex:uf,worldpos_vertex:df,background_vert:ff,background_frag:pf,backgroundCube_vert:mf,backgroundCube_frag:gf,cube_vert:_f,cube_frag:xf,depth_vert:vf,depth_frag:yf,distanceRGBA_vert:Mf,distanceRGBA_frag:Sf,equirect_vert:bf,equirect_frag:Tf,linedashed_vert:Ef,linedashed_frag:wf,meshbasic_vert:Af,meshbasic_frag:Cf,meshlambert_vert:Rf,meshlambert_frag:Pf,meshmatcap_vert:If,meshmatcap_frag:Lf,meshnormal_vert:Df,meshnormal_frag:Uf,meshphong_vert:Nf,meshphong_frag:Ff,meshphysical_vert:Of,meshphysical_frag:Bf,meshtoon_vert:zf,meshtoon_frag:kf,points_vert:Vf,points_frag:Hf,shadow_vert:Wf,shadow_frag:Gf,sprite_vert:Xf,sprite_frag:Yf},_e={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},On={basic:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:zt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:zt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:zt([_e.points,_e.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:zt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:zt([_e.common,_e.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:zt([_e.sprite,_e.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:zt([_e.common,_e.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:zt([_e.lights,_e.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};On.physical={uniforms:zt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Zo={r:0,b:0,g:0},Zi=new Mn,qf=new ut;function Zf(i,e,t,n,s,r,o){let a=new Ye(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?t:e).get(y)),y}function x(T){let y=!1,P=g(T);P===null?f(a,c):P&&P.isColor&&(f(P,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,y){let P=g(y);P&&(P.isCubeTexture||P.mapping===Or)?(h===void 0&&(h=new Mt(new ws(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:qi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zi.copy(y.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qf.makeRotationFromEuler(Zi)),h.material.toneMapped=Qe.getTransfer(P.colorSpace)!==st,(u!==P||d!==P.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Mt(new Vi(2,2),new Et({name:"BackgroundMaterial",uniforms:qi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(P.colorSpace)!==st,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=P,d=P.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,y){T.getRGB(Zo,u5(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,y,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,f(a,c)},render:x,addToRenderList:m,dispose:w}}function Jf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,R,O,B,G){let X=!1,z=u(B,O,R);r!==z&&(r=z,l(r.object)),X=p(M,B,O,G),X&&g(M,B,O,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(M,R,O,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,O){let B=O.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let X=G[R.id];X===void 0&&(X={},G[R.id]=X);let z=X[B];return z===void 0&&(z=d(c()),X[B]=z),z}function d(M){let R=[],O=[],B=[];for(let G=0;G<t;G++)R[G]=0,O[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,R,O,B){let G=r.attributes,X=R.attributes,z=0,te=O.getAttributes();for(let k in te)if(te[k].location>=0){let pe=G[k],ye=X[k];if(ye===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),pe===void 0||pe.attribute!==ye||ye&&pe.data!==ye.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function g(M,R,O,B){let G={},X=R.attributes,z=0,te=O.getAttributes();for(let k in te)if(te[k].location>=0){let pe=X[k];pe===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor));let ye={};ye.attribute=pe,pe&&pe.data&&(ye.data=pe.data),G[k]=ye,z++}r.attributes=G,r.attributesNum=z,r.index=B}function x(){let M=r.newAttributes;for(let R=0,O=M.length;R<O;R++)M[R]=0}function m(M){f(M,0)}function f(M,R){let O=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;O[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),G[M]!==R&&(i.vertexAttribDivisor(M,R),G[M]=R)}function w(){let M=r.newAttributes,R=r.enabledAttributes;for(let O=0,B=R.length;O<B;O++)R[O]!==M[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function T(M,R,O,B,G,X,z){z===!0?i.vertexAttribIPointer(M,R,O,G,X):i.vertexAttribPointer(M,R,O,B,G,X)}function y(M,R,O,B){x();let G=B.attributes,X=O.getAttributes(),z=R.defaultAttributeValues;for(let te in X){let k=X[te];if(k.location>=0){let oe=G[te];if(oe===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let pe=oe.normalized,ye=oe.itemSize,Fe=e.get(oe);if(Fe===void 0)continue;let We=Fe.buffer,je=Fe.type,$e=Fe.bytesPerElement,K=je===i.INT||je===i.UNSIGNED_INT||oe.gpuType===po;if(oe.isInterleavedBufferAttribute){let Q=oe.data,Se=Q.stride,ee=oe.offset;if(Q.isInstancedInterleavedBuffer){for(let fe=0;fe<k.locationSize;fe++)f(k.location+fe,Q.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<k.locationSize;fe++)m(k.location+fe);i.bindBuffer(i.ARRAY_BUFFER,We);for(let fe=0;fe<k.locationSize;fe++)T(k.location+fe,ye/k.locationSize,je,pe,Se*$e,(ee+ye/k.locationSize*fe)*$e,K)}else{if(oe.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)f(k.location+Q,oe.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Q=0;Q<k.locationSize;Q++)m(k.location+Q);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Q=0;Q<k.locationSize;Q++)T(k.location+Q,ye/k.locationSize,je,pe,ye*$e,ye/k.locationSize*Q*$e,K)}}else if(z!==void 0){let pe=z[te];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(k.location,pe);break;case 3:i.vertexAttrib3fv(k.location,pe);break;case 4:i.vertexAttrib4fv(k.location,pe);break;default:i.vertexAttrib1fv(k.location,pe)}}}}w()}function P(){C();for(let M in n){let R=n[M];for(let O in R){let B=R[O];for(let G in B)h(B[G].object),delete B[G];delete R[O]}delete n[M]}}function I(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let O in R){let B=R[O];for(let G in B)h(B[G].object),delete B[G];delete R[O]}delete n[M.id]}function A(M){for(let R in n){let O=n[R];if(O[M.id]===void 0)continue;let B=O[M.id];for(let G in B)h(B[G].object),delete B[G];delete O[M.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:I,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Kf(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $f(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:P,maxSamples:I}}function jf(i){let e=this,t=null,n=0,s=!1,r=!1,o=new cn,a=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,T=w*4,y=f.clippingState||null;c.value=y,y=h(g,d,T,p);for(let P=0;P!==T;++P)y[P]=t[P];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,y=p;T!==x;++T,y+=4)o.copy(u[T]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Qf(i){let e=new WeakMap;function t(o,a){return a===ho?o.mapping=Xi:a===uo&&(o.mapping=Yi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ho||a===uo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Cs(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vs=4,wc=[.125,.215,.35,.446,.526,.582],$i=20,g5=new Sn,Ac=new Ye,_5=null,x5=0,v5=0,y5=!1,Ki=(1+Math.sqrt(5))/2,ks=1/Ki,Cc=[new L(-Ki,ks,0),new L(Ki,ks,0),new L(-ks,0,Ki),new L(ks,0,Ki),new L(0,Ki,-ks),new L(0,Ki,ks),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],e1=new L,$o=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=e1}=r;_5=this._renderer.getRenderTarget(),x5=this._renderer.getActiveCubeFace(),v5=this._renderer.getActiveMipmapLevel(),y5=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_5,x5,v5),this._renderer.xr.enabled=y5,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_5=this._renderer.getRenderTarget(),x5=this._renderer.getActiveCubeFace(),v5=this._renderer.getActiveMipmapLevel(),y5=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:Os,format:dn,colorSpace:Di,depthBuffer:!1},s=Rc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t1(r)),this._blurMaterial=n1(r,e,t)}return s}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,g5)}_sceneToCubeUV(e,t,n,s,r){let c=new qt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Ac),u.toneMapping=$n,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ni({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),m=new Mt(new ws,x),f=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,f=!0):(x.color.copy(Ac),f=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):y===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let P=this._cubeSize;Jo(s,y*P,T>2?P:0,P,P),u.setRenderTarget(s),f&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xi||e.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Jo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,g5)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cc[(s-r-1)%Cc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Mt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$i-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):$i;m>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);let f=[],w=0;for(let A=0;A<$i;++A){let C=A/x,S=Math.exp(-C*C/2);f.push(S),A===0?w+=S:A<m&&(w+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let y=this._sizeLods[s],P=3*y*(s>T-Vs?s-T+Vs:0),I=4*(this._cubeSize-y);Jo(t,P,I,3*y,2*y),c.setRenderTarget(t),c.render(u,g5)}};function t1(i){let e=[],t=[],n=[],s=i,r=i-Vs+1+wc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Vs?c=wc[o-i+Vs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*p),T=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let I=0;I<p;I++){let A=I%3*2/3-1,C=I>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];w.set(S,x*g*I),T.set(d,m*g*I);let M=[I,I,I,I,I,I];y.set(M,f*g*I)}let P=new Bt;P.setAttribute("position",new Tt(w,x)),P.setAttribute("uv",new Tt(T,m)),P.setAttribute("faceIndex",new Tt(y,f)),e.push(P),s>Vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rc(i,e,t){let n=new un(i,e,t);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function n1(i,e,t){let n=new Float32Array($i),s=new L(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:P5(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Pc(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:P5(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ic(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:P5(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function P5(){return`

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
	`}function i1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ho||c===uo,h=c===Xi||c===Yi;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $o(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new $o(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function s1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function r1(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let T=0,y=w.length;T<y;T+=3){let P=w[T+0],I=w[T+1],A=w[T+2];d.push(P,I,I,A,A,P)}}else if(g!==void 0){let w=g.array;x=g.version;for(let T=0,y=w.length/3-1;T<y;T+=3){let P=T+0,I=T+1,A=T+2;d.push(P,I,I,A,A,P)}}else return;let m=new(h5(d)?_r:gr)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function o1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*x[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function a1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function l1(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let y=a.attributes.position.count*T,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*P*4*u),A=new pr(I,y,P,u);A.type=Fn,A.needsUpdate=!0;let C=T*4;for(let M=0;M<u;M++){let R=m[M],O=f[M],B=w[M],G=y*P*4*M;for(let X=0;X<R.count;X++){let z=X*C;p===!0&&(s.fromBufferAttribute(R,X),I[G+z+0]=s.x,I[G+z+1]=s.y,I[G+z+2]=s.z,I[G+z+3]=0),g===!0&&(s.fromBufferAttribute(O,X),I[G+z+4]=s.x,I[G+z+5]=s.y,I[G+z+6]=s.z,I[G+z+7]=0),x===!0&&(s.fromBufferAttribute(B,X),I[G+z+8]=s.x,I[G+z+9]=s.y,I[G+z+10]=s.z,I[G+z+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new re(y,P)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function c1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Kc=new Wt,Lc=new Bi(1,1),$c=new pr,jc=new N0,Qc=new vr,Dc=[],Uc=[],Nc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function Ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dc[s];if(r===void 0&&(r=new Float32Array(s),Dc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qo(i,e){let t=Uc[e];t===void 0&&(t=new Int32Array(e),Uc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function h1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function p1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Oc.set(n),i.uniformMatrix2fv(this.addr,!1,Oc),Ct(t,n)}}function m1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Fc.set(n),i.uniformMatrix3fv(this.addr,!1,Fc),Ct(t,n)}}function g1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Nc.set(n),i.uniformMatrix4fv(this.addr,!1,Nc),Ct(t,n)}}function _1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function M1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function E1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lc.compareFunction=a5,r=Lc):r=Kc,t.setTexture2D(e||r,s)}function w1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jc,s)}function A1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Qc,s)}function C1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$c,s)}function R1(i){switch(i){case 5126:return h1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return _1;case 35667:case 35671:return x1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return M1;case 36294:return S1;case 36295:return b1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return C1}}function P1(i,e){i.uniform1fv(this.addr,e)}function I1(i,e){let t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function L1(i,e){let t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function D1(i,e){let t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function U1(i,e){let t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function N1(i,e){let t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function F1(i,e){let t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function O1(i,e){i.uniform1iv(this.addr,e)}function B1(i,e){i.uniform2iv(this.addr,e)}function z1(i,e){i.uniform3iv(this.addr,e)}function k1(i,e){i.uniform4iv(this.addr,e)}function V1(i,e){i.uniform1uiv(this.addr,e)}function H1(i,e){i.uniform2uiv(this.addr,e)}function W1(i,e){i.uniform3uiv(this.addr,e)}function G1(i,e){i.uniform4uiv(this.addr,e)}function X1(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Kc,r[o])}function Y1(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||jc,r[o])}function q1(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Qc,r[o])}function Z1(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$c,r[o])}function J1(i){switch(i){case 5126:return P1;case 35664:return I1;case 35665:return L1;case 35666:return D1;case 35674:return U1;case 35675:return N1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return k1;case 5125:return V1;case 36294:return H1;case 36295:return W1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Z1}}var S5=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R1(t.type)}},b5=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J1(t.type)}},T5=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},M5=/(\w+)(\])?(\[|\.)?/g;function Bc(i,e){i.seq.push(e),i.map[e.id]=e}function K1(i,e,t){let n=i.name,s=n.length;for(M5.lastIndex=0;;){let r=M5.exec(n),o=M5.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Bc(t,l===void 0?new S5(a,i,e):new b5(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new T5(a),Bc(t,u)),t=u}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);K1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $1=37297,j1=0;function Q1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kc=new Ge;function ep(i){Qe._getMatrix(kc,Qe.workingColorSpace,i);let e=`mat3( ${kc.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case ur:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Q1(i.getShaderSource(e),a)}else return r}function tp(i,e){let t=ep(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function np(i,e){let t;switch(e){case jl:t="Linear";break;case Ql:t="Reinhard";break;case ec:t="Cineon";break;case tc:t="ACESFilmic";break;case ic:t="AgX";break;case sc:t="Neutral";break;case nc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new L;function ip(){Qe.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function rp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function op(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Gr(i){return i!==""}function Hc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ap=/^[ \t]*#include +<([\w\d./]+)>/gm;function E5(i){return i.replace(ap,cp)}var lp=new Map;function cp(i,e){let t=Ze[e];if(t===void 0){let n=lp.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return E5(t)}var hp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(i){return i.replace(hp,up)}function up(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function dp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ja?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===to?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function fp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case Yi:e="ENVMAP_TYPE_CUBE";break;case Or:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:e="ENVMAP_MODE_REFRACTION";break}return e}function mp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case co:e="ENVMAP_BLENDING_MULTIPLY";break;case Kl:e="ENVMAP_BLENDING_MIX";break;case $l:e="ENVMAP_BLENDING_ADD";break}return e}function gp(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _p(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=dp(t),l=fp(t),h=pp(t),u=mp(t),d=gp(t),p=sp(t),g=rp(r),x=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),f.length>0&&(f+=`
`)):(m=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),f=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Ze.tonemapping_pars_fragment:"",t.toneMapping!==$n?np("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,tp("linearToOutputTexel",t.outputColorSpace),ip(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),o=E5(o),o=Hc(o,t),o=Wc(o,t),a=E5(a),a=Hc(a,t),a=Wc(a,t),o=Gc(o),a=Gc(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===l5?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===l5?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=w+m+o,y=w+f+a,P=zc(s,s.VERTEX_SHADER,T),I=zc(s,s.FRAGMENT_SHADER,y);s.attachShader(x,P),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(P)||"",G=s.getShaderInfoLog(I)||"",X=O.trim(),z=B.trim(),te=G.trim(),k=!0,oe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,I);else{let pe=Vc(s,P,"vertex"),ye=Vc(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+pe+`
`+ye)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(z===""||te==="")&&(oe=!1);oe&&(R.diagnostics={runnable:k,programLog:X,vertexShader:{log:z,prefix:m},fragmentShader:{log:te,prefix:f}})}s.deleteShader(P),s.deleteShader(I),C=new Hs(s,x),S=op(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,$1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=I,this}var xp=0,w5=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new A5(e),t.set(e,n)),n}},A5=class{constructor(e){this.id=xp++,this.code=e,this.usedTimes=0}};function vp(i,e,t,n,s,r,o){let a=new Es,c=new w5,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,O,B){let G=O.fog,X=B.geometry,z=S.isMeshStandardMaterial?O.environment:null,te=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),k=te&&te.mapping===Or?te.image.height:null,oe=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let pe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ye=pe!==void 0?pe.length:0,Fe=0;X.morphAttributes.position!==void 0&&(Fe=1),X.morphAttributes.normal!==void 0&&(Fe=2),X.morphAttributes.color!==void 0&&(Fe=3);let We,je,$e,K;if(oe){let nt=On[oe];We=nt.vertexShader,je=nt.fragmentShader}else We=S.vertexShader,je=S.fragmentShader,c.update(S),$e=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);let Q=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),ee=B.isInstancedMesh===!0,fe=B.isBatchedMesh===!0,Ie=!!S.map,De=!!S.matcap,E=!!te,$=!!S.aoMap,q=!!S.lightMap,J=!!S.bumpMap,Z=!!S.normalMap,he=!!S.displacementMap,se=!!S.emissiveMap,me=!!S.metalnessMap,Be=!!S.roughnessMap,ke=S.anisotropy>0,b=S.clearcoat>0,_=S.dispersion>0,N=S.iridescence>0,W=S.sheen>0,ne=S.transmission>0,Y=ke&&!!S.anisotropyMap,Ee=b&&!!S.clearcoatMap,de=b&&!!S.clearcoatNormalMap,we=b&&!!S.clearcoatRoughnessMap,Ce=N&&!!S.iridescenceMap,ae=N&&!!S.iridescenceThicknessMap,Me=W&&!!S.sheenColorMap,ze=W&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,xe=!!S.specularColorMap,Xe=!!S.specularIntensityMap,D=ne&&!!S.transmissionMap,ue=ne&&!!S.thicknessMap,ge=!!S.gradientMap,Te=!!S.alphaMap,le=S.alphaTest>0,j=!!S.alphaHash,Re=!!S.extensions,He=$n;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(He=i.toneMapping);let ht={shaderID:oe,shaderType:S.type,shaderName:S.name,vertexShader:We,fragmentShader:je,defines:S.defines,customVertexShaderID:$e,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:fe,batchingColor:fe&&B._colorsTexture!==null,instancing:ee,instancingColor:ee&&B.instanceColor!==null,instancingMorph:ee&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Di,alphaToCoverage:!!S.alphaToCoverage,map:Ie,matcap:De,envMap:E,envMapMode:E&&te.mapping,envMapCubeUVHeight:k,aoMap:$,lightMap:q,bumpMap:J,normalMap:Z,displacementMap:d&&he,emissiveMap:se,normalMapObjectSpace:Z&&S.normalMapType===lc,normalMapTangentSpace:Z&&S.normalMapType===o5,metalnessMap:me,roughnessMap:Be,anisotropy:ke,anisotropyMap:Y,clearcoat:b,clearcoatMap:Ee,clearcoatNormalMap:de,clearcoatRoughnessMap:we,dispersion:_,iridescence:N,iridescenceMap:Ce,iridescenceThicknessMap:ae,sheen:W,sheenColorMap:Me,sheenRoughnessMap:ze,specularMap:Pe,specularColorMap:xe,specularIntensityMap:Xe,transmission:ne,transmissionMap:D,thicknessMap:ue,gradientMap:ge,opaque:S.transparent===!1&&S.blending===Ii&&S.alphaToCoverage===!1,alphaMap:Te,alphaTest:le,alphaHash:j,combine:S.combine,mapUv:Ie&&x(S.map.channel),aoMapUv:$&&x(S.aoMap.channel),lightMapUv:q&&x(S.lightMap.channel),bumpMapUv:J&&x(S.bumpMap.channel),normalMapUv:Z&&x(S.normalMap.channel),displacementMapUv:he&&x(S.displacementMap.channel),emissiveMapUv:se&&x(S.emissiveMap.channel),metalnessMapUv:me&&x(S.metalnessMap.channel),roughnessMapUv:Be&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:Ee&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(S.sheenRoughnessMap.channel),specularMapUv:Pe&&x(S.specularMap.channel),specularColorMapUv:xe&&x(S.specularColorMap.channel),specularIntensityMapUv:Xe&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:ue&&x(S.thicknessMap.channel),alphaMapUv:Te&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Z||ke),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Ie||Te),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Ie&&S.map.isVideoTexture===!0&&Qe.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Lt,flipSided:S.side===Nt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Re&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&S.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(w(M,S),T(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function w(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=g[S.type],R;if(M){let O=On[M];R=vc.clone(O.uniforms)}else R=S.uniforms;return R}function P(S,M){let R;for(let O=0,B=h.length;O<B;O++){let G=h[O];if(G.cacheKey===M){R=G,++R.usedTimes;break}}return R===void 0&&(R=new _p(i,M,S,r),h.push(R)),R}function I(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:P,releaseProgram:I,releaseShaderCache:A,programs:h,dispose:C}}function yp(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Mp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||Mp),n.length>1&&n.sort(d||Yc),s.length>1&&s.sort(d||Yc)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Sp(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qc,i.set(n,[o])):s>=r.length?(o=new qc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function bp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ye};break;case"SpotLight":t={position:new L,direction:new L,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Tp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ep=0;function wp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ap(i){let e=new bp,t=Tp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new ut,o=new ut;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,w=0,T=0,y=0,P=0,I=0,A=0;l.sort(wp);for(let S=0,M=l.length;S<M;S++){let R=l[S],O=R.color,B=R.intensity,G=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*B,u+=O.g*B,d+=O.b*B;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],B);A++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,k=t.get(R);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=R.shadow.matrix,w++}n.directional[p]=z,p++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(O).multiplyScalar(B),z.distance=G,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[x]=z;let te=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,te.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[x]=te.matrix,R.castShadow){let k=t.get(R);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=X,y++}x++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(O).multiplyScalar(B),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let te=R.shadow,k=t.get(R);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,k.shadowCameraNear=te.camera.near,k.shadowCameraFar=te.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=R.shadow.matrix,T++}n.point[g]=z,g++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(B),z.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[f]=z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==w||C.numPointShadows!==T||C.numSpotShadows!==y||C.numSpotMaps!==P||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+P-I,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=w,C.numPointShadows=T,C.numSpotShadows=y,C.numSpotMaps=P,C.numLightProbes=A,n.version=Ep++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let T=l[f];if(T.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(T.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Zc(i){let e=new Ap(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Cp(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zc(i),e.set(s,[a])):r>=o.length?(a=new Zc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pp=`uniform sampler2D shadow_pass;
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
}`;function Ip(i,e,t){let n=new mi,s=new re,r=new re,o=new ot,a=new W0({depthPacking:ac}),c=new G0,l={},h=t.maxTextureSize,u={[yn]:Nt,[Nt]:yn,[Lt]:Lt},d=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Rp,fragmentShader:Pp}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ja;let f=this.type;this.render=function(I,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(bn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=f!==Dn&&this.type===Dn,G=f===Dn&&this.type!==Dn;for(let X=0,z=I.length;X<z;X++){let te=I[X],k=te.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let oe=k.getFrameExtents();if(s.multiply(oe),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,k.mapSize.y=r.y)),k.map===null||B===!0||G===!0){let ye=this.type!==Dn?{minFilter:Zt,magFilter:Zt}:{};k.map!==null&&k.map.dispose(),k.map=new un(s.x,s.y,ye),k.map.texture.name=te.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let pe=k.getViewportCount();for(let ye=0;ye<pe;ye++){let Fe=k.getViewport(ye);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),O.viewport(o),k.updateMatrices(te,ye),n=k.getFrustum(),y(A,C,k.camera,te,this.type)}k.isPointLightShadow!==!0&&this.type===Dn&&w(k,C),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,R)};function w(I,A){let C=e.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new un(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(A,null,C,d,x,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(A,null,C,p,x,null)}function T(I,A,C,S){let M=null,R=C.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=M.uuid,B=A.uuid,G=l[O];G===void 0&&(G={},l[O]=G);let X=G[B];X===void 0&&(X=M.clone(),G[B]=X,A.addEventListener("dispose",P)),M=X}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Dn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=C}return M}function y(I,A,C,S,M){if(I.visible===!1)return;if(I.layers.test(A.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Dn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,I.matrixWorld);let B=e.update(I),G=I.material;if(Array.isArray(G)){let X=B.groups;for(let z=0,te=X.length;z<te;z++){let k=X[z],oe=G[k.materialIndex];if(oe&&oe.visible){let pe=T(I,oe,S,M);I.onBeforeShadow(i,I,A,C,B,pe,k),i.renderBufferDirect(C,null,B,pe,I,k),I.onAfterShadow(i,I,A,C,B,pe,k)}}}else if(G.visible){let X=T(I,G,S,M);I.onBeforeShadow(i,I,A,C,B,X,null),i.renderBufferDirect(C,null,B,X,I,null),I.onAfterShadow(i,I,A,C,B,X,null)}}let O=I.children;for(let B=0,G=O.length;B<G;B++)y(O[B],A,C,S,M)}function P(I){I.target.removeEventListener("dispose",P);for(let C in l){let S=l[C],M=I.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Lp={[no]:io,[so]:ao,[ro]:lo,[Li]:oo,[io]:no,[ao]:so,[lo]:ro,[oo]:Li};function Dp(i,e){function t(){let D=!1,ue=new ot,ge=null,Te=new ot(0,0,0,0);return{setMask:function(le){ge!==le&&!D&&(i.colorMask(le,le,le,le),ge=le)},setLocked:function(le){D=le},setClear:function(le,j,Re,He,ht){ht===!0&&(le*=He,j*=He,Re*=He),ue.set(le,j,Re,He),Te.equals(ue)===!1&&(i.clearColor(le,j,Re,He),Te.copy(ue))},reset:function(){D=!1,ge=null,Te.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,ge=null,Te=null,le=null;return{setReversed:function(j){if(ue!==j){let Re=e.get("EXT_clip_control");j?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ue=j;let He=le;le=null,this.setClear(He)}},getReversed:function(){return ue},setTest:function(j){j?Q(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(j){ge!==j&&!D&&(i.depthMask(j),ge=j)},setFunc:function(j){if(ue&&(j=Lp[j]),Te!==j){switch(j){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case Li:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case ao:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=j}},setLocked:function(j){D=j},setClear:function(j){le!==j&&(ue&&(j=1-j),i.clearDepth(j),le=j)},reset:function(){D=!1,ge=null,Te=null,le=null,ue=!1}}}function s(){let D=!1,ue=null,ge=null,Te=null,le=null,j=null,Re=null,He=null,ht=null;return{setTest:function(nt){D||(nt?Q(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(nt){ue!==nt&&!D&&(i.stencilMask(nt),ue=nt)},setFunc:function(nt,Hn,Cn){(ge!==nt||Te!==Hn||le!==Cn)&&(i.stencilFunc(nt,Hn,Cn),ge=nt,Te=Hn,le=Cn)},setOp:function(nt,Hn,Cn){(j!==nt||Re!==Hn||He!==Cn)&&(i.stencilOp(nt,Hn,Cn),j=nt,Re=Hn,He=Cn)},setLocked:function(nt){D=nt},setClear:function(nt){ht!==nt&&(i.clearStencil(nt),ht=nt)},reset:function(){D=!1,ue=null,ge=null,Te=null,le=null,j=null,Re=null,He=null,ht=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,T=null,y=null,P=null,I=null,A=new Ye(0,0,0),C=0,S=!1,M=null,R=null,O=null,B=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,te=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=te>=1):k.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=te>=2);let oe=null,pe={},ye=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),We=new ot().fromArray(ye),je=new ot().fromArray(Fe);function $e(D,ue,ge,Te){let le=new Uint8Array(4),j=i.createTexture();i.bindTexture(D,j),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<ge;Re++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(ue+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return j}let K={};K[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Li),J(!1),Z(Za),Q(i.CULL_FACE),$(bn);function Q(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Se(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ee(D,ue){return u[D]!==ue?(i.bindFramebuffer(D,ue),u[D]=ue,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function fe(D,ue){let ge=p,Te=!1;if(D){ge=d.get(ue),ge===void 0&&(ge=[],d.set(ue,ge));let le=D.textures;if(ge.length!==le.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Re=le.length;j<Re;j++)ge[j]=i.COLOR_ATTACHMENT0+j;ge.length=le.length,Te=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Te=!0);Te&&i.drawBuffers(ge)}function Ie(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let De={[fi]:i.FUNC_ADD,[Dl]:i.FUNC_SUBTRACT,[Ul]:i.FUNC_REVERSE_SUBTRACT};De[Nl]=i.MIN,De[Fl]=i.MAX;let E={[Ol]:i.ZERO,[Bl]:i.ONE,[zl]:i.SRC_COLOR,[C0]:i.SRC_ALPHA,[Xl]:i.SRC_ALPHA_SATURATE,[Wl]:i.DST_COLOR,[Vl]:i.DST_ALPHA,[kl]:i.ONE_MINUS_SRC_COLOR,[R0]:i.ONE_MINUS_SRC_ALPHA,[Gl]:i.ONE_MINUS_DST_COLOR,[Hl]:i.ONE_MINUS_DST_ALPHA,[Yl]:i.CONSTANT_COLOR,[ql]:i.ONE_MINUS_CONSTANT_COLOR,[Zl]:i.CONSTANT_ALPHA,[Jl]:i.ONE_MINUS_CONSTANT_ALPHA};function $(D,ue,ge,Te,le,j,Re,He,ht,nt){if(D===bn){x===!0&&(Se(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),D!==Ll){if(D!==m||nt!==S){if((f!==fi||y!==fi)&&(i.blendEquation(i.FUNC_ADD),f=fi,y=fi),nt)switch(D){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.ONE,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ka:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $a:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,T=null,P=null,I=null,A.set(0,0,0),C=0,m=D,S=nt}return}le=le||ue,j=j||ge,Re=Re||Te,(ue!==f||le!==y)&&(i.blendEquationSeparate(De[ue],De[le]),f=ue,y=le),(ge!==w||Te!==T||j!==P||Re!==I)&&(i.blendFuncSeparate(E[ge],E[Te],E[j],E[Re]),w=ge,T=Te,P=j,I=Re),(He.equals(A)===!1||ht!==C)&&(i.blendColor(He.r,He.g,He.b,ht),A.copy(He),C=ht),m=D,S=!1}function q(D,ue){D.side===Lt?Se(i.CULL_FACE):Q(i.CULL_FACE);let ge=D.side===Nt;ue&&(ge=!ge),J(ge),D.blending===Ii&&D.transparent===!1?$(bn):$(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Te=D.stencilWrite;a.setTest(Te),Te&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function Z(D){D!==Pl?(Q(i.CULL_FACE),D!==R&&(D===Za?i.cullFace(i.BACK):D===Il?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),R=D}function he(D){D!==O&&(z&&i.lineWidth(D),O=D)}function se(D,ue,ge){D?(Q(i.POLYGON_OFFSET_FILL),(B!==ue||G!==ge)&&(i.polygonOffset(ue,ge),B=ue,G=ge)):Se(i.POLYGON_OFFSET_FILL)}function me(D){D?Q(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function Be(D){D===void 0&&(D=i.TEXTURE0+X-1),oe!==D&&(i.activeTexture(D),oe=D)}function ke(D,ue,ge){ge===void 0&&(oe===null?ge=i.TEXTURE0+X-1:ge=oe);let Te=pe[ge];Te===void 0&&(Te={type:void 0,texture:void 0},pe[ge]=Te),(Te.type!==D||Te.texture!==ue)&&(oe!==ge&&(i.activeTexture(ge),oe=ge),i.bindTexture(D,ue||K[D]),Te.type=D,Te.texture=ue)}function b(){let D=pe[oe];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(D){We.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),We.copy(D))}function ze(D){je.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),je.copy(D))}function Pe(D,ue){let ge=l.get(ue);ge===void 0&&(ge=new WeakMap,l.set(ue,ge));let Te=ge.get(D);Te===void 0&&(Te=i.getUniformBlockIndex(ue,D.name),ge.set(D,Te))}function xe(D,ue){let Te=l.get(ue).get(D);c.get(ue)!==Te&&(i.uniformBlockBinding(ue,Te,D.__bindingPointIndex),c.set(ue,Te))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,pe={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,T=null,y=null,P=null,I=null,A=new Ye(0,0,0),C=0,S=!1,M=null,R=null,O=null,B=null,G=null,We.set(0,0,i.canvas.width,i.canvas.height),je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:Se,bindFramebuffer:ee,drawBuffers:fe,useProgram:Ie,setBlending:$,setMaterial:q,setFlipSided:J,setCullFace:Z,setLineWidth:he,setPolygonOffset:se,setScissorTest:me,activeTexture:Be,bindTexture:ke,unbindTexture:b,compressedTexImage2D:_,compressedTexImage3D:N,texImage2D:Ce,texImage3D:ae,updateUBOMapping:Pe,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:we,texSubImage2D:W,texSubImage3D:ne,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ee,scissor:Me,viewport:ze,reset:Xe}}function Up(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return p?new OffscreenCanvas(b,_):fr("canvas")}function x(b,_,N){let W=1,ne=ke(b);if((ne.width>N||ne.height>N)&&(W=N/Math.max(ne.width,ne.height)),W<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Y=Math.floor(W*ne.width),Ee=Math.floor(W*ne.height);u===void 0&&(u=g(Y,Ee));let de=_?g(Y,Ee):u;return de.width=Y,de.height=Ee,de.getContext("2d").drawImage(b,0,0,Y,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Y+"x"+Ee+")."),de}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),b;return b}function m(b){return b.generateMipmaps}function f(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,_,N,W,ne=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Y=_;if(_===i.RED&&(N===i.FLOAT&&(Y=i.R32F),N===i.HALF_FLOAT&&(Y=i.R16F),N===i.UNSIGNED_BYTE&&(Y=i.R8)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.R8UI),N===i.UNSIGNED_SHORT&&(Y=i.R16UI),N===i.UNSIGNED_INT&&(Y=i.R32UI),N===i.BYTE&&(Y=i.R8I),N===i.SHORT&&(Y=i.R16I),N===i.INT&&(Y=i.R32I)),_===i.RG&&(N===i.FLOAT&&(Y=i.RG32F),N===i.HALF_FLOAT&&(Y=i.RG16F),N===i.UNSIGNED_BYTE&&(Y=i.RG8)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RG8UI),N===i.UNSIGNED_SHORT&&(Y=i.RG16UI),N===i.UNSIGNED_INT&&(Y=i.RG32UI),N===i.BYTE&&(Y=i.RG8I),N===i.SHORT&&(Y=i.RG16I),N===i.INT&&(Y=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),N===i.UNSIGNED_INT&&(Y=i.RGB32UI),N===i.BYTE&&(Y=i.RGB8I),N===i.SHORT&&(Y=i.RGB16I),N===i.INT&&(Y=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),N===i.UNSIGNED_INT&&(Y=i.RGBA32UI),N===i.BYTE&&(Y=i.RGBA8I),N===i.SHORT&&(Y=i.RGBA16I),N===i.INT&&(Y=i.RGBA32I)),_===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),_===i.RGBA){let Ee=ne?ur:Qe.getTransfer(W);N===i.FLOAT&&(Y=i.RGBA32F),N===i.HALF_FLOAT&&(Y=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Y=Ee===st?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(b,_){let N;return b?_===null||_===Nn||_===Bs?N=i.DEPTH24_STENCIL8:_===Fn?N=i.DEPTH32F_STENCIL8:_===Fs&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Nn||_===Bs?N=i.DEPTH_COMPONENT24:_===Fn?N=i.DEPTH_COMPONENT32F:_===Fs&&(N=i.DEPTH_COMPONENT16),N}function P(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Zt&&b.minFilter!==Jt?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function I(b){let _=b.target;_.removeEventListener("dispose",I),C(_),_.isVideoTexture&&h.delete(_)}function A(b){let _=b.target;_.removeEventListener("dispose",A),M(_)}function C(b){let _=n.get(b);if(_.__webglInit===void 0)return;let N=b.source,W=d.get(N);if(W){let ne=W[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(b),Object.keys(W).length===0&&d.delete(N)}n.remove(b)}function S(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let N=b.source,W=d.get(N);delete W[_.__cacheKey],o.memory.textures--}function M(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let ne=0;ne<_.__webglFramebuffer[W].length;ne++)i.deleteFramebuffer(_.__webglFramebuffer[W][ne]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let N=b.textures;for(let W=0,ne=N.length;W<ne;W++){let Y=n.get(N[W]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(N[W])}n.remove(b)}let R=0;function O(){R=0}function B(){let b=R;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),R+=1,b}function G(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function X(b,_){let N=n.get(b);if(b.isVideoTexture&&me(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){let W=b.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(N,b,_);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function z(b,_){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){K(N,b,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function te(b,_){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){K(N,b,_);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function k(b,_){let N=n.get(b);if(b.version>0&&N.__version!==b.version){Q(N,b,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}let oe={[vs]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[P0]:i.MIRRORED_REPEAT},pe={[Zt]:i.NEAREST,[rc]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},ye={[cc]:i.NEVER,[mc]:i.ALWAYS,[hc]:i.LESS,[a5]:i.LEQUAL,[uc]:i.EQUAL,[pc]:i.GEQUAL,[dc]:i.GREATER,[fc]:i.NOTEQUAL};function Fe(b,_){if(_.type===Fn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Jt||_.magFilter===fo||_.magFilter===Br||_.magFilter===Un||_.minFilter===Jt||_.minFilter===fo||_.minFilter===Br||_.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,oe[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,oe[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,oe[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,pe[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,pe[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ye[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Zt||_.minFilter!==Br&&_.minFilter!==Un||_.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function We(b,_){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",I));let W=_.source,ne=d.get(W);ne===void 0&&(ne={},d.set(W,ne));let Y=G(_);if(Y!==b.__cacheKey){ne[Y]===void 0&&(ne[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),ne[Y].usedTimes++;let Ee=ne[b.__cacheKey];Ee!==void 0&&(ne[b.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(_)),b.__cacheKey=Y,b.__webglTexture=ne[Y].texture}return N}function je(b,_,N){return Math.floor(Math.floor(b/N)/_)}function $e(b,_,N,W){let Y=b.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,N,W,_.data);else{Y.sort((ae,Me)=>ae.start-Me.start);let Ee=0;for(let ae=1;ae<Y.length;ae++){let Me=Y[Ee],ze=Y[ae],Pe=Me.start+Me.count,xe=je(ze.start,_.width,4),Xe=je(Me.start,_.width,4);ze.start<=Pe+1&&xe===Xe&&je(ze.start+ze.count-1,_.width,4)===xe?Me.count=Math.max(Me.count,ze.start+ze.count-Me.start):(++Ee,Y[Ee]=ze)}Y.length=Ee+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ae=0,Me=Y.length;ae<Me;ae++){let ze=Y[ae],Pe=Math.floor(ze.start/4),xe=Math.ceil(ze.count/4),Xe=Pe%_.width,D=Math.floor(Pe/_.width),ue=xe,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Xe,D,ue,ge,N,W,_.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function K(b,_,N){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);let ne=We(b,_),Y=_.source;t.bindTexture(W,b.__webglTexture,i.TEXTURE0+N);let Ee=n.get(Y);if(Y.version!==Ee.__version||ne===!0){t.activeTexture(i.TEXTURE0+N);let de=Qe.getPrimaries(Qe.workingColorSpace),we=_.colorSpace===jn?null:Qe.getPrimaries(_.colorSpace),Ce=_.colorSpace===jn||de===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ae=x(_.image,!1,s.maxTextureSize);ae=Be(_,ae);let Me=r.convert(_.format,_.colorSpace),ze=r.convert(_.type),Pe=T(_.internalFormat,Me,ze,_.colorSpace,_.isVideoTexture);Fe(W,_);let xe,Xe=_.mipmaps,D=_.isVideoTexture!==!0,ue=Ee.__version===void 0||ne===!0,ge=Y.dataReady,Te=P(_,ae);if(_.isDepthTexture)Pe=y(_.format===zs,_.type),ue&&(D?t.texStorage2D(i.TEXTURE_2D,1,Pe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ae.width,ae.height,0,Me,ze,null));else if(_.isDataTexture)if(Xe.length>0){D&&ue&&t.texStorage2D(i.TEXTURE_2D,Te,Pe,Xe[0].width,Xe[0].height);for(let le=0,j=Xe.length;le<j;le++)xe=Xe[le],D?ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,Me,ze,xe.data):t.texImage2D(i.TEXTURE_2D,le,Pe,xe.width,xe.height,0,Me,ze,xe.data);_.generateMipmaps=!1}else D?(ue&&t.texStorage2D(i.TEXTURE_2D,Te,Pe,ae.width,ae.height),ge&&$e(_,ae,Me,ze)):t.texImage2D(i.TEXTURE_2D,0,Pe,ae.width,ae.height,0,Me,ze,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Pe,Xe[0].width,Xe[0].height,ae.depth);for(let le=0,j=Xe.length;le<j;le++)if(xe=Xe[le],_.format!==dn)if(Me!==null)if(D){if(ge)if(_.layerUpdates.size>0){let Re=m5(xe.width,xe.height,_.format,_.type);for(let He of _.layerUpdates){let ht=xe.data.subarray(He*Re/xe.data.BYTES_PER_ELEMENT,(He+1)*Re/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,He,xe.width,xe.height,1,Me,ht)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,ae.depth,Me,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Pe,xe.width,xe.height,ae.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,ae.depth,Me,ze,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Pe,xe.width,xe.height,ae.depth,0,Me,ze,xe.data)}else{D&&ue&&t.texStorage2D(i.TEXTURE_2D,Te,Pe,Xe[0].width,Xe[0].height);for(let le=0,j=Xe.length;le<j;le++)xe=Xe[le],_.format!==dn?Me!==null?D?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Pe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,Me,ze,xe.data):t.texImage2D(i.TEXTURE_2D,le,Pe,xe.width,xe.height,0,Me,ze,xe.data)}else if(_.isDataArrayTexture)if(D){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Pe,ae.width,ae.height,ae.depth),ge)if(_.layerUpdates.size>0){let le=m5(ae.width,ae.height,_.format,_.type);for(let j of _.layerUpdates){let Re=ae.data.subarray(j*le/ae.data.BYTES_PER_ELEMENT,(j+1)*le/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ae.width,ae.height,1,Me,ze,Re)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,ze,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ae.width,ae.height,ae.depth,0,Me,ze,ae.data);else if(_.isData3DTexture)D?(ue&&t.texStorage3D(i.TEXTURE_3D,Te,Pe,ae.width,ae.height,ae.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,ze,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ae.width,ae.height,ae.depth,0,Me,ze,ae.data);else if(_.isFramebufferTexture){if(ue)if(D)t.texStorage2D(i.TEXTURE_2D,Te,Pe,ae.width,ae.height);else{let le=ae.width,j=ae.height;for(let Re=0;Re<Te;Re++)t.texImage2D(i.TEXTURE_2D,Re,Pe,le,j,0,Me,ze,null),le>>=1,j>>=1}}else if(Xe.length>0){if(D&&ue){let le=ke(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Te,Pe,le.width,le.height)}for(let le=0,j=Xe.length;le<j;le++)xe=Xe[le],D?ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Me,ze,xe):t.texImage2D(i.TEXTURE_2D,le,Pe,Me,ze,xe);_.generateMipmaps=!1}else if(D){if(ue){let le=ke(ae);t.texStorage2D(i.TEXTURE_2D,Te,Pe,le.width,le.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,ze,ae)}else t.texImage2D(i.TEXTURE_2D,0,Pe,Me,ze,ae);m(_)&&f(W),Ee.__version=Y.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Q(b,_,N){if(_.image.length!==6)return;let W=We(b,_),ne=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+N);let Y=n.get(ne);if(ne.version!==Y.__version||W===!0){t.activeTexture(i.TEXTURE0+N);let Ee=Qe.getPrimaries(Qe.workingColorSpace),de=_.colorSpace===jn?null:Qe.getPrimaries(_.colorSpace),we=_.colorSpace===jn||Ee===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ce=_.isCompressedTexture||_.image[0].isCompressedTexture,ae=_.image[0]&&_.image[0].isDataTexture,Me=[];for(let j=0;j<6;j++)!Ce&&!ae?Me[j]=x(_.image[j],!0,s.maxCubemapSize):Me[j]=ae?_.image[j].image:_.image[j],Me[j]=Be(_,Me[j]);let ze=Me[0],Pe=r.convert(_.format,_.colorSpace),xe=r.convert(_.type),Xe=T(_.internalFormat,Pe,xe,_.colorSpace),D=_.isVideoTexture!==!0,ue=Y.__version===void 0||W===!0,ge=ne.dataReady,Te=P(_,ze);Fe(i.TEXTURE_CUBE_MAP,_);let le;if(Ce){D&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Xe,ze.width,ze.height);for(let j=0;j<6;j++){le=Me[j].mipmaps;for(let Re=0;Re<le.length;Re++){let He=le[Re];_.format!==dn?Pe!==null?D?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,0,0,He.width,He.height,Pe,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,Xe,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,0,0,He.width,He.height,Pe,xe,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,Xe,He.width,He.height,0,Pe,xe,He.data)}}}else{if(le=_.mipmaps,D&&ue){le.length>0&&Te++;let j=ke(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Xe,j.width,j.height)}for(let j=0;j<6;j++)if(ae){D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Me[j].width,Me[j].height,Pe,xe,Me[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,Me[j].width,Me[j].height,0,Pe,xe,Me[j].data);for(let Re=0;Re<le.length;Re++){let ht=le[Re].image[j].image;D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,0,0,ht.width,ht.height,Pe,xe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,Xe,ht.width,ht.height,0,Pe,xe,ht.data)}}else{D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Pe,xe,Me[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,Pe,xe,Me[j]);for(let Re=0;Re<le.length;Re++){let He=le[Re];D?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,0,0,Pe,xe,He.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,Xe,Pe,xe,He.image[j])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),Y.__version=ne.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Se(b,_,N,W,ne,Y){let Ee=r.convert(N.format,N.colorSpace),de=r.convert(N.type),we=T(N.internalFormat,Ee,de,N.colorSpace),Ce=n.get(_),ae=n.get(N);if(ae.__renderTarget=_,!Ce.__hasExternalTextures){let Me=Math.max(1,_.width>>Y),ze=Math.max(1,_.height>>Y);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Y,we,Me,ze,_.depth,0,Ee,de,null):t.texImage2D(ne,Y,we,Me,ze,0,Ee,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),se(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,ne,ae.__webglTexture,0,he(_)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,ne,ae.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(b,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let W=_.depthTexture,ne=W&&W.isDepthTexture?W.type:null,Y=y(_.stencilBuffer,ne),Ee=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=he(_);se(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Y,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,b)}else{let W=_.textures;for(let ne=0;ne<W.length;ne++){let Y=W[ne],Ee=r.convert(Y.format,Y.colorSpace),de=r.convert(Y.type),we=T(Y.internalFormat,Ee,de,Y.colorSpace),Ce=he(_);N&&se(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,we,_.width,_.height):se(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,we,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,we,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(_.depthTexture);W.__renderTarget=_,(!W.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);let ne=W.__webglTexture,Y=he(_);if(_.depthTexture.format===ys)se(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(_.depthTexture.format===zs)se(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ie(b){let _=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let W=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){let ne=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",ne)};W.addEventListener("dispose",ne),_.__depthDisposeCallback=ne}_.__boundDepthTexture=W}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let W=b.texture.mipmaps;W&&W.length>0?fe(_.__webglFramebuffer[0],b):fe(_.__webglFramebuffer,b)}else if(N){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),ee(_.__webglDepthbuffer[W],b,!1);else{let ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Y)}}else{let W=b.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ee(_.__webglDepthbuffer,b,!1);else{let ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(b,_,N){let W=n.get(b);_!==void 0&&Se(W.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ie(b)}function E(b){let _=b.texture,N=n.get(b),W=n.get(_);b.addEventListener("dispose",A);let ne=b.textures,Y=b.isWebGLCubeRenderTarget===!0,Ee=ne.length>1;if(Ee||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,o.memory.textures++),Y){N.__webglFramebuffer=[];for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer[de]=[];for(let we=0;we<_.mipmaps.length;we++)N.__webglFramebuffer[de][we]=i.createFramebuffer()}else N.__webglFramebuffer[de]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer=[];for(let de=0;de<_.mipmaps.length;de++)N.__webglFramebuffer[de]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let de=0,we=ne.length;de<we;de++){let Ce=n.get(ne[de]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&se(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){let we=ne[de];N.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[de]);let Ce=r.convert(we.format,we.colorSpace),ae=r.convert(we.type),Me=T(we.internalFormat,Ce,ae,we.colorSpace,b.isXRRenderTarget===!0),ze=he(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Me,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,N.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,_);for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)Se(N.__webglFramebuffer[de][we],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,we);else Se(N.__webglFramebuffer[de],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,we=ne.length;de<we;de++){let Ce=ne[de],ae=n.get(Ce),Me=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Me=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,ae.__webglTexture),Fe(Me,Ce),Se(N.__webglFramebuffer,b,Ce,i.COLOR_ATTACHMENT0+de,Me,0),m(Ce)&&f(Me)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(de=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,W.__webglTexture),Fe(de,_),_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)Se(N.__webglFramebuffer[we],b,_,i.COLOR_ATTACHMENT0,de,we);else Se(N.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,de,0);m(_)&&f(de),t.unbindTexture()}b.depthBuffer&&Ie(b)}function $(b){let _=b.textures;for(let N=0,W=_.length;N<W;N++){let ne=_[N];if(m(ne)){let Y=w(b),Ee=n.get(ne).__webglTexture;t.bindTexture(Y,Ee),f(Y),t.unbindTexture()}}}let q=[],J=[];function Z(b){if(b.samples>0){if(se(b)===!1){let _=b.textures,N=b.width,W=b.height,ne=i.COLOR_BUFFER_BIT,Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(b),de=_.length>1;if(de)for(let Ce=0;Ce<_.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let we=b.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ce=0;Ce<_.length;Ce++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let ae=n.get(_[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,N,W,0,0,N,W,ne,i.NEAREST),c===!0&&(q.length=0,J.length=0,q.push(i.COLOR_ATTACHMENT0+Ce),b.depthBuffer&&b.resolveDepthBuffer===!1&&(q.push(Y),J.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ce=0;Ce<_.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let ae=n.get(_[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function he(b){return Math.min(s.maxSamples,b.samples)}function se(b){let _=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function me(b){let _=o.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function Be(b,_){let N=b.colorSpace,W=b.format,ne=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Di&&N!==jn&&(Qe.getTransfer(N)===st?(W!==dn||ne!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),_}function ke(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=z,this.setTexture3D=te,this.setTextureCube=k,this.rebindTextures=De,this.setupRenderTarget=E,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=se}function Np(i,e){function t(n,s=jn){let r,o=Qe.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===t5)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===n5)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qa)return i.BYTE;if(n===e5)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Os)return i.HALF_FLOAT;if(n===i5)return i.ALPHA;if(n===s5)return i.RGB;if(n===dn)return i.RGBA;if(n===ys)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===zr)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===r5)return i.RG;if(n===xo)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===kr||n===Vr||n===Hr||n===Wr)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Mo||n===So||n===bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Eo||n===wo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Eo)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ao||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ro)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===No)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Ho||n===Wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Go||n===Xo||n===Yo||n===qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Fp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Op=`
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

}`,C5=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Et({vertexShader:Fp,fragmentShader:Op,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},R5=class extends Pn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new C5,f={},w=t.getContextAttributes(),T=null,y=null,P=[],I=[],A=new re,C=null,S=new qt;S.viewport=new ot;let M=new qt;M.viewport=new ot;let R=[S,M],O=new eo,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=P[K];return Q===void 0&&(Q=new Rs,P[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=P[K];return Q===void 0&&(Q=new Rs,P[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=P[K];return Q===void 0&&(Q=new Rs,P[K]=Q),Q.getHandSpace()};function X(K){let Q=I.indexOf(K.inputSource);if(Q===-1)return;let Se=P[Q];Se!==void 0&&(Se.update(K.inputSource,K.frame,l||o),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",te);for(let K=0;K<P.length;K++){let Q=I[K];Q!==null&&(I[K]=null,P[K].disconnect(Q))}B=null,G=null,m.reset();for(let K in f)delete f[K];e.setRenderTarget(T),p=null,d=null,u=null,s=null,y=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",te),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,ee=null,fe=null;w.depth&&(fe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=w.stencil?zs:ys,ee=w.stencil?Bs:Nn);let Ie={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new un(d.textureWidth,d.textureHeight,{format:dn,type:rn,depthTexture:new Bi(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new un(p.framebufferWidth,p.framebufferHeight,{format:dn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(K){for(let Q=0;Q<K.removed.length;Q++){let Se=K.removed[Q],ee=I.indexOf(Se);ee>=0&&(I[ee]=null,P[ee].disconnect(Se))}for(let Q=0;Q<K.added.length;Q++){let Se=K.added[Q],ee=I.indexOf(Se);if(ee===-1){for(let Ie=0;Ie<P.length;Ie++)if(Ie>=I.length){I.push(Se),ee=Ie;break}else if(I[Ie]===null){I[Ie]=Se,ee=Ie;break}if(ee===-1)break}let fe=P[ee];fe&&fe.connect(Se)}}let k=new L,oe=new L;function pe(K,Q,Se){k.setFromMatrixPosition(Q.matrixWorld),oe.setFromMatrixPosition(Se.matrixWorld);let ee=k.distanceTo(oe),fe=Q.projectionMatrix.elements,Ie=Se.projectionMatrix.elements,De=fe[14]/(fe[10]-1),E=fe[14]/(fe[10]+1),$=(fe[9]+1)/fe[5],q=(fe[9]-1)/fe[5],J=(fe[8]-1)/fe[0],Z=(Ie[8]+1)/Ie[0],he=De*J,se=De*Z,me=ee/(-J+Z),Be=me*-J;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Be),K.translateZ(me),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),fe[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let ke=De+me,b=E+me,_=he-Be,N=se+(ee-Be),W=$*E/b*ke,ne=q*E/b*ke;K.projectionMatrix.makePerspective(_,N,W,ne,ke,b),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ye(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Q=K.near,Se=K.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),O.near=M.near=S.near=Q,O.far=M.far=S.far=Se,(B!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,G=O.far),O.layers.mask=K.layers.mask|6,S.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let ee=K.parent,fe=O.cameras;ye(O,ee);for(let Ie=0;Ie<fe.length;Ie++)ye(fe[Ie],ee);fe.length===2?pe(O,S,M):O.projectionMatrix.copy(S.projectionMatrix),Fe(K,O,ee)};function Fe(K,Q,Se){Se===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ms*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(K){return f[K]};let We=null;function je(K,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let Se=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ee=!1;Se.length!==O.cameras.length&&(O.cameras.length=0,ee=!0);for(let E=0;E<Se.length;E++){let $=Se[E],q=null;if(p!==null)q=p.getViewport($);else{let Z=u.getViewSubImage(d,$);q=Z.viewport,E===0&&(e.setRenderTargetTextures(y,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(y))}let J=R[E];J===void 0&&(J=new qt,J.layers.enable(E),J.viewport=new ot,R[E]=J),J.matrix.fromArray($.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray($.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(q.x,q.y,q.width,q.height),E===0&&(O.matrix.copy(J.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ee===!0&&O.cameras.push(J)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let E=u.getDepthInformation(Se[0]);E&&E.isValid&&E.texture&&m.init(E,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let E=0;E<Se.length;E++){let $=Se[E].camera;if($){let q=f[$];q||(q=new br,f[$]=q);let J=u.getCameraImage($);q.sourceTexture=J}}}}for(let Se=0;Se<P.length;Se++){let ee=I[Se],fe=P[Se];ee!==null&&fe!==void 0&&fe.update(ee,Q,l||o)}We&&We(K,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let $e=new Jc;$e.setAnimationLoop(je),this.setAnimationLoop=function(K){We=K},this.dispose=function(){}}},Ji=new Mn,Bp=new ut;function zp(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,u5(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,T,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,T):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Nt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Nt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),T=w.envMap,y=w.envMapRotation;T&&(m.envMap.value=T,Ji.copy(y),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(Bp.makeRotationFromEuler(Ji)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kp(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,T){let y=T.program;n.uniformBlockBinding(w,y)}function l(w,T){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let P=T.program;n.updateUBOMapping(w,P);let I=e.render.frame;r[w.id]!==I&&(d(w),r[w.id]=I)}function h(w){let T=u();w.__bindingPointIndex=T;let y=i.createBuffer(),P=w.__size,I=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let T=s[w.id],y=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let I=0,A=y.length;I<A;I++){let C=Array.isArray(y[I])?y[I]:[y[I]];for(let S=0,M=C.length;S<M;S++){let R=C[S];if(p(R,I,S,P)===!0){let O=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],G=0;for(let X=0;X<B.length;X++){let z=B[X],te=x(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+G,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,G),G+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,T,y,P){let I=w.value,A=T+"_"+y;if(P[A]===void 0)return typeof I=="number"||typeof I=="boolean"?P[A]=I:P[A]=I.clone(),!0;{let C=P[A];if(typeof I=="number"||typeof I=="boolean"){if(C!==I)return P[A]=I,!0}else if(C.equals(I)===!1)return C.copy(I),!0}return!1}function g(w){let T=w.uniforms,y=0,P=16;for(let A=0,C=T.length;A<C;A++){let S=Array.isArray(T[A])?T[A]:[T[A]];for(let M=0,R=S.length;M<R;M++){let O=S[M],B=Array.isArray(O.value)?O.value:[O.value];for(let G=0,X=B.length;G<X;G++){let z=B[G],te=x(z),k=y%P,oe=k%te.boundary,pe=k+oe;y+=oe,pe!==0&&P-pe<te.storage&&(y+=P-pe),O.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=te.storage}}}let I=y%P;return I>0&&(y+=P-I),w.__size=y,w.__cache={},this}function x(w){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function m(w){let T=w.target;T.removeEventListener("dispose",m);let y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var jo=class{constructor(e={}){let{canvas:t=gc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,P=!1;this._outputColorSpace=tn;let I=0,A=0,C=null,S=-1,M=null,R=new ot,O=new ot,B=null,G=new Ye(0),X=0,z=t.width,te=t.height,k=1,oe=null,pe=null,ye=new ot(0,0,z,te),Fe=new ot(0,0,z,te),We=!1,je=new mi,$e=!1,K=!1,Q=new ut,Se=new L,ee=new ot,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function De(){return C===null?k:1}let E=n;function $(v,U){return t.getContext(v,U)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",le,!1),E===null){let U="webgl2";if(E=$(U,v),E===null)throw $(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let q,J,Z,he,se,me,Be,ke,b,_,N,W,ne,Y,Ee,de,we,Ce,ae,Me,ze,Pe,xe,Xe;function D(){q=new s1(E),q.init(),Pe=new Np(E,q),J=new $f(E,q,e,Pe),Z=new Dp(E,q),J.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),he=new a1(E),se=new yp,me=new Up(E,q,Z,se,J,Pe,he),Be=new Qf(y),ke=new i1(y),b=new du(E),xe=new Jf(E,b),_=new r1(E,b,he,xe),N=new c1(E,_,b,he),ae=new l1(E,J,me),de=new jf(se),W=new vp(y,Be,ke,q,J,xe,de),ne=new zp(y,se),Y=new Sp,Ee=new Cp(q),Ce=new Zf(y,Be,ke,Z,N,p,c),we=new Ip(y,N,J),Xe=new kp(E,he,J,Z),Me=new Kf(E,q,he),ze=new o1(E,q,he),he.programs=W.programs,y.capabilities=J,y.extensions=q,y.properties=se,y.renderLists=Y,y.shadowMap=we,y.state=Z,y.info=he}D();let ue=new R5(y,E);this.xr=ue,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let v=q.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=q.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(v){v!==void 0&&(k=v,this.setSize(z,te,!1))},this.getSize=function(v){return v.set(z,te)},this.setSize=function(v,U,V=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=v,te=U,t.width=Math.floor(v*k),t.height=Math.floor(U*k),V===!0&&(t.style.width=v+"px",t.style.height=U+"px"),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(z*k,te*k).floor()},this.setDrawingBufferSize=function(v,U,V){z=v,te=U,k=V,t.width=Math.floor(v*V),t.height=Math.floor(U*V),this.setViewport(0,0,v,U)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(ye)},this.setViewport=function(v,U,V,H){v.isVector4?ye.set(v.x,v.y,v.z,v.w):ye.set(v,U,V,H),Z.viewport(R.copy(ye).multiplyScalar(k).round())},this.getScissor=function(v){return v.copy(Fe)},this.setScissor=function(v,U,V,H){v.isVector4?Fe.set(v.x,v.y,v.z,v.w):Fe.set(v,U,V,H),Z.scissor(O.copy(Fe).multiplyScalar(k).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(v){Z.setScissorTest(We=v)},this.setOpaqueSort=function(v){oe=v},this.setTransparentSort=function(v){pe=v},this.getClearColor=function(v){return v.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,V=!0){let H=0;if(v){let F=!1;if(C!==null){let ce=C.texture.format;F=ce===vo||ce===xo||ce===_o}if(F){let ce=C.texture.type,ve=ce===rn||ce===Nn||ce===Fs||ce===Bs||ce===mo||ce===go,Ae=Ce.getClearColor(),be=Ce.getClearAlpha(),Oe=Ae.r,Ve=Ae.g,Ue=Ae.b;ve?(g[0]=Oe,g[1]=Ve,g[2]=Ue,g[3]=be,E.clearBufferuiv(E.COLOR,0,g)):(x[0]=Oe,x[1]=Ve,x[2]=Ue,x[3]=be,E.clearBufferiv(E.COLOR,0,x))}else H|=E.COLOR_BUFFER_BIT}U&&(H|=E.DEPTH_BUFFER_BIT),V&&(H|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ce.dispose(),Y.dispose(),Ee.dispose(),se.dispose(),Be.dispose(),ke.dispose(),N.dispose(),xe.dispose(),Xe.dispose(),W.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Cn),ue.removeEventListener("sessionend",K5),bi.stop()};function ge(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let v=he.autoReset,U=we.enabled,V=we.autoUpdate,H=we.needsUpdate,F=we.type;D(),he.autoReset=v,we.enabled=U,we.autoUpdate=V,we.needsUpdate=H,we.type=F}function le(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function j(v){let U=v.target;U.removeEventListener("dispose",j),Re(U)}function Re(v){He(v),se.remove(v)}function He(v){let U=se.get(v).programs;U!==void 0&&(U.forEach(function(V){W.releaseProgram(V)}),v.isShaderMaterial&&W.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,V,H,F,ce){U===null&&(U=fe);let ve=F.isMesh&&F.matrixWorld.determinant()<0,Ae=kh(v,U,V,H,F);Z.setMaterial(H,ve);let be=V.index,Oe=1;if(H.wireframe===!0){if(be=_.getWireframeAttribute(V),be===void 0)return;Oe=2}let Ve=V.drawRange,Ue=V.attributes.position,Ke=Ve.start*Oe,rt=(Ve.start+Ve.count)*Oe;ce!==null&&(Ke=Math.max(Ke,ce.start*Oe),rt=Math.min(rt,(ce.start+ce.count)*Oe)),be!==null?(Ke=Math.max(Ke,0),rt=Math.min(rt,be.count)):Ue!=null&&(Ke=Math.max(Ke,0),rt=Math.min(rt,Ue.count));let yt=rt-Ke;if(yt<0||yt===1/0)return;xe.setup(F,H,Ae,V,be);let dt,lt=Me;if(be!==null&&(dt=b.get(be),lt=ze,lt.setIndex(dt)),F.isMesh)H.wireframe===!0?(Z.setLineWidth(H.wireframeLinewidth*De()),lt.setMode(E.LINES)):lt.setMode(E.TRIANGLES);else if(F.isLine){let Ne=H.linewidth;Ne===void 0&&(Ne=1),Z.setLineWidth(Ne*De()),F.isLineSegments?lt.setMode(E.LINES):F.isLineLoop?lt.setMode(E.LINE_LOOP):lt.setMode(E.LINE_STRIP)}else F.isPoints?lt.setMode(E.POINTS):F.isSprite&&lt.setMode(E.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))lt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ne=F._multiDrawStarts,_t=F._multiDrawCounts,et=F._multiDrawCount,$t=be?b.get(be).bytesPerElement:1,ts=se.get(H).currentProgram.getUniforms();for(let jt=0;jt<et;jt++)ts.setValue(E,"_gl_DrawID",jt),lt.render(Ne[jt]/$t,_t[jt])}else if(F.isInstancedMesh)lt.renderInstances(Ke,yt,F.count);else if(V.isInstancedBufferGeometry){let Ne=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_t=Math.min(V.instanceCount,Ne);lt.renderInstances(Ke,yt,_t)}else lt.render(Ke,yt)};function ht(v,U,V){v.transparent===!0&&v.side===Lt&&v.forceSinglePass===!1?(v.side=Nt,v.needsUpdate=!0,n0(v,U,V),v.side=yn,v.needsUpdate=!0,n0(v,U,V),v.side=Lt):n0(v,U,V)}this.compile=function(v,U,V=null){V===null&&(V=v),f=Ee.get(V),f.init(U),T.push(f),V.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),v!==V&&v.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let H=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ce=F.material;if(ce)if(Array.isArray(ce))for(let ve=0;ve<ce.length;ve++){let Ae=ce[ve];ht(Ae,V,F),H.add(Ae)}else ht(ce,V,F),H.add(ce)}),f=T.pop(),H},this.compileAsync=function(v,U,V=null){let H=this.compile(v,U,V);return new Promise(F=>{function ce(){if(H.forEach(function(ve){se.get(ve).currentProgram.isReady()&&H.delete(ve)}),H.size===0){F(v);return}setTimeout(ce,10)}q.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let nt=null;function Hn(v){nt&&nt(v)}function Cn(){bi.stop()}function K5(){bi.start()}let bi=new Jc;bi.setAnimationLoop(Hn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(v){nt=v,ue.setAnimationLoop(v),v===null?bi.stop():bi.start()},ue.addEventListener("sessionstart",Cn),ue.addEventListener("sessionend",K5),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,U,C),f=Ee.get(v,T.length),f.init(U),T.push(f),Q.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),je.setFromProjectionMatrix(Q,xn,U.reversedDepth),K=this.localClippingEnabled,$e=de.init(this.clippingPlanes,K),m=Y.get(v,w.length),m.init(),w.push(m),ue.enabled===!0&&ue.isPresenting===!0){let ce=y.xr.getDepthSensingMesh();ce!==null&&la(ce,U,-1/0,y.sortObjects)}la(v,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(oe,pe),Ie=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ie&&Ce.addToRenderList(m,v),this.info.render.frame++,$e===!0&&de.beginShadows();let V=f.state.shadowsArray;we.render(V,v,U),$e===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(f.setupLights(),U.isArrayCamera){let ce=U.cameras;if(F.length>0)for(let ve=0,Ae=ce.length;ve<Ae;ve++){let be=ce[ve];j5(H,F,v,be)}Ie&&Ce.render(v);for(let ve=0,Ae=ce.length;ve<Ae;ve++){let be=ce[ve];$5(m,v,be,be.viewport)}}else F.length>0&&j5(H,F,v,U),Ie&&Ce.render(v),$5(m,v,U);C!==null&&A===0&&(me.updateMultisampleRenderTarget(C),me.updateRenderTargetMipmap(C)),v.isScene===!0&&v.onAfterRender(y,v,U),xe.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(f=T[T.length-1],$e===!0&&de.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function la(v,U,V,H){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||je.intersectsSprite(v)){H&&ee.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Q);let ve=N.update(v),Ae=v.material;Ae.visible&&m.push(v,ve,Ae,V,ee.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||je.intersectsObject(v))){let ve=N.update(v),Ae=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ee.copy(v.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ee.copy(ve.boundingSphere.center)),ee.applyMatrix4(v.matrixWorld).applyMatrix4(Q)),Array.isArray(Ae)){let be=ve.groups;for(let Oe=0,Ve=be.length;Oe<Ve;Oe++){let Ue=be[Oe],Ke=Ae[Ue.materialIndex];Ke&&Ke.visible&&m.push(v,ve,Ke,V,ee.z,Ue)}}else Ae.visible&&m.push(v,ve,Ae,V,ee.z,null)}}let ce=v.children;for(let ve=0,Ae=ce.length;ve<Ae;ve++)la(ce[ve],U,V,H)}function $5(v,U,V,H){let F=v.opaque,ce=v.transmissive,ve=v.transparent;f.setupLightsView(V),$e===!0&&de.setGlobalState(y.clippingPlanes,V),H&&Z.viewport(R.copy(H)),F.length>0&&t0(F,U,V),ce.length>0&&t0(ce,U,V),ve.length>0&&t0(ve,U,V),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function j5(v,U,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new un(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Os:rn,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let ce=f.state.transmissionRenderTarget[H.id],ve=H.viewport||R;ce.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let Ae=y.getRenderTarget(),be=y.getActiveCubeFace(),Oe=y.getActiveMipmapLevel();y.setRenderTarget(ce),y.getClearColor(G),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Ie&&Ce.render(V);let Ve=y.toneMapping;y.toneMapping=$n;let Ue=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),$e===!0&&de.setGlobalState(y.clippingPlanes,H),t0(v,V,H),me.updateMultisampleRenderTarget(ce),me.updateRenderTargetMipmap(ce),q.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let rt=0,yt=U.length;rt<yt;rt++){let dt=U[rt],lt=dt.object,Ne=dt.geometry,_t=dt.material,et=dt.group;if(_t.side===Lt&&lt.layers.test(H.layers)){let $t=_t.side;_t.side=Nt,_t.needsUpdate=!0,Q5(lt,V,H,Ne,_t,et),_t.side=$t,_t.needsUpdate=!0,Ke=!0}}Ke===!0&&(me.updateMultisampleRenderTarget(ce),me.updateRenderTargetMipmap(ce))}y.setRenderTarget(Ae,be,Oe),y.setClearColor(G,X),Ue!==void 0&&(H.viewport=Ue),y.toneMapping=Ve}function t0(v,U,V){let H=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ce=v.length;F<ce;F++){let ve=v[F],Ae=ve.object,be=ve.geometry,Oe=ve.group,Ve=ve.material;Ve.allowOverride===!0&&H!==null&&(Ve=H),Ae.layers.test(V.layers)&&Q5(Ae,U,V,be,Ve,Oe)}}function Q5(v,U,V,H,F,ce){v.onBeforeRender(y,U,V,H,F,ce),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(y,U,V,H,v,ce),F.transparent===!0&&F.side===Lt&&F.forceSinglePass===!1?(F.side=Nt,F.needsUpdate=!0,y.renderBufferDirect(V,U,H,F,v,ce),F.side=yn,F.needsUpdate=!0,y.renderBufferDirect(V,U,H,F,v,ce),F.side=Lt):y.renderBufferDirect(V,U,H,F,v,ce),v.onAfterRender(y,U,V,H,F,ce)}function n0(v,U,V){U.isScene!==!0&&(U=fe);let H=se.get(v),F=f.state.lights,ce=f.state.shadowsArray,ve=F.state.version,Ae=W.getParameters(v,F.state,ce,U,V),be=W.getProgramCacheKey(Ae),Oe=H.programs;H.environment=v.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(v.isMeshStandardMaterial?ke:Be).get(v.envMap||H.environment),H.envMapRotation=H.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,Oe===void 0&&(v.addEventListener("dispose",j),Oe=new Map,H.programs=Oe);let Ve=Oe.get(be);if(Ve!==void 0){if(H.currentProgram===Ve&&H.lightsStateVersion===ve)return tl(v,Ae),Ve}else Ae.uniforms=W.getUniforms(v),v.onBeforeCompile(Ae,y),Ve=W.acquireProgram(Ae,be),Oe.set(be,Ve),H.uniforms=Ae.uniforms;let Ue=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ue.clippingPlanes=de.uniform),tl(v,Ae),H.needsLights=Hh(v),H.lightsStateVersion=ve,H.needsLights&&(Ue.ambientLightColor.value=F.state.ambient,Ue.lightProbe.value=F.state.probe,Ue.directionalLights.value=F.state.directional,Ue.directionalLightShadows.value=F.state.directionalShadow,Ue.spotLights.value=F.state.spot,Ue.spotLightShadows.value=F.state.spotShadow,Ue.rectAreaLights.value=F.state.rectArea,Ue.ltc_1.value=F.state.rectAreaLTC1,Ue.ltc_2.value=F.state.rectAreaLTC2,Ue.pointLights.value=F.state.point,Ue.pointLightShadows.value=F.state.pointShadow,Ue.hemisphereLights.value=F.state.hemi,Ue.directionalShadowMap.value=F.state.directionalShadowMap,Ue.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ue.spotShadowMap.value=F.state.spotShadowMap,Ue.spotLightMatrix.value=F.state.spotLightMatrix,Ue.spotLightMap.value=F.state.spotLightMap,Ue.pointShadowMap.value=F.state.pointShadowMap,Ue.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ve,H.uniformsList=null,Ve}function el(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=Hs.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function tl(v,U){let V=se.get(v);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function kh(v,U,V,H,F){U.isScene!==!0&&(U=fe),me.resetTextureUnits();let ce=U.fog,ve=H.isMeshStandardMaterial?U.environment:null,Ae=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Di,be=(H.isMeshStandardMaterial?ke:Be).get(H.envMap||ve),Oe=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ve=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ue=!!V.morphAttributes.position,Ke=!!V.morphAttributes.normal,rt=!!V.morphAttributes.color,yt=$n;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(yt=y.toneMapping);let dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,lt=dt!==void 0?dt.length:0,Ne=se.get(H),_t=f.state.lights;if($e===!0&&(K===!0||v!==M)){let Vt=v===M&&H.id===S;de.setState(H,v,Vt)}let et=!1;H.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==_t.state.version||Ne.outputColorSpace!==Ae||F.isBatchedMesh&&Ne.batching===!1||!F.isBatchedMesh&&Ne.batching===!0||F.isBatchedMesh&&Ne.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ne.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ne.instancing===!1||!F.isInstancedMesh&&Ne.instancing===!0||F.isSkinnedMesh&&Ne.skinning===!1||!F.isSkinnedMesh&&Ne.skinning===!0||F.isInstancedMesh&&Ne.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ne.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ne.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ne.instancingMorph===!1&&F.morphTexture!==null||Ne.envMap!==be||H.fog===!0&&Ne.fog!==ce||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==de.numPlanes||Ne.numIntersection!==de.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==Ve||Ne.morphTargets!==Ue||Ne.morphNormals!==Ke||Ne.morphColors!==rt||Ne.toneMapping!==yt||Ne.morphTargetsCount!==lt)&&(et=!0):(et=!0,Ne.__version=H.version);let $t=Ne.currentProgram;et===!0&&($t=n0(H,U,F));let ts=!1,jt=!1,$s=!1,xt=$t.getUniforms(),on=Ne.uniforms;if(Z.useProgram($t.program)&&(ts=!0,jt=!0,$s=!0),H.id!==S&&(S=H.id,jt=!0),ts||M!==v){Z.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),xt.setValue(E,"projectionMatrix",v.projectionMatrix),xt.setValue(E,"viewMatrix",v.matrixWorldInverse);let Yt=xt.map.cameraPosition;Yt!==void 0&&Yt.setValue(E,Se.setFromMatrixPosition(v.matrixWorld)),J.logarithmicDepthBuffer&&xt.setValue(E,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xt.setValue(E,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,jt=!0,$s=!0)}if(F.isSkinnedMesh){xt.setOptional(E,F,"bindMatrix"),xt.setOptional(E,F,"bindMatrixInverse");let Vt=F.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),xt.setValue(E,"boneTexture",Vt.boneTexture,me))}F.isBatchedMesh&&(xt.setOptional(E,F,"batchingTexture"),xt.setValue(E,"batchingTexture",F._matricesTexture,me),xt.setOptional(E,F,"batchingIdTexture"),xt.setValue(E,"batchingIdTexture",F._indirectTexture,me),xt.setOptional(E,F,"batchingColorTexture"),F._colorsTexture!==null&&xt.setValue(E,"batchingColorTexture",F._colorsTexture,me));let an=V.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&ae.update(F,V,$t),(jt||Ne.receiveShadow!==F.receiveShadow)&&(Ne.receiveShadow=F.receiveShadow,xt.setValue(E,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(on.envMap.value=be,on.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(on.envMapIntensity.value=U.environmentIntensity),jt&&(xt.setValue(E,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&Vh(on,$s),ce&&H.fog===!0&&ne.refreshFogUniforms(on,ce),ne.refreshMaterialUniforms(on,H,k,te,f.state.transmissionRenderTarget[v.id]),Hs.upload(E,el(Ne),on,me)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Hs.upload(E,el(Ne),on,me),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xt.setValue(E,"center",F.center),xt.setValue(E,"modelViewMatrix",F.modelViewMatrix),xt.setValue(E,"normalMatrix",F.normalMatrix),xt.setValue(E,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Vt=H.uniformsGroups;for(let Yt=0,ca=Vt.length;Yt<ca;Yt++){let Ti=Vt[Yt];Xe.update(Ti,$t),Xe.bind(Ti,$t)}}return $t}function Vh(v,U){v.ambientLightColor.needsUpdate=U,v.lightProbe.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function Hh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(v,U,V){let H=se.get(v);H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),se.get(v.texture).__webglTexture=U,se.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,U){let V=se.get(v);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let Wh=E.createFramebuffer();this.setRenderTarget=function(v,U=0,V=0){C=v,I=U,A=V;let H=!0,F=null,ce=!1,ve=!1;if(v){let be=se.get(v);if(be.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(E.FRAMEBUFFER,null),H=!1;else if(be.__webglFramebuffer===void 0)me.setupRenderTarget(v);else if(be.__hasExternalTextures)me.rebindTextures(v,se.get(v.texture).__webglTexture,se.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ue=v.depthTexture;if(be.__boundDepthTexture!==Ue){if(Ue!==null&&se.has(Ue)&&(v.width!==Ue.image.width||v.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(v)}}let Oe=v.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ve=!0);let Ve=se.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?F=Ve[U][V]:F=Ve[U],ce=!0):v.samples>0&&me.useMultisampledRTT(v)===!1?F=se.get(v).__webglMultisampledFramebuffer:Array.isArray(Ve)?F=Ve[V]:F=Ve,R.copy(v.viewport),O.copy(v.scissor),B=v.scissorTest}else R.copy(ye).multiplyScalar(k).floor(),O.copy(Fe).multiplyScalar(k).floor(),B=We;if(V!==0&&(F=Wh),Z.bindFramebuffer(E.FRAMEBUFFER,F)&&H&&Z.drawBuffers(v,F),Z.viewport(R),Z.scissor(O),Z.setScissorTest(B),ce){let be=se.get(v.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,V)}else if(ve){let be=U;for(let Oe=0;Oe<v.textures.length;Oe++){let Ve=se.get(v.textures[Oe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Oe,Ve.__webglTexture,V,be)}}else if(v!==null&&V!==0){let be=se.get(v.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,be.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(v,U,V,H,F,ce,ve,Ae=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=se.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be){Z.bindFramebuffer(E.FRAMEBUFFER,be);try{let Oe=v.textures[Ae],Ve=Oe.format,Ue=Oe.type;if(!J.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-H&&V>=0&&V<=v.height-F&&(v.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ae),E.readPixels(U,V,H,F,Pe.convert(Ve),Pe.convert(Ue),ce))}finally{let Oe=C!==null?se.get(C).__webglFramebuffer:null;Z.bindFramebuffer(E.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(v,U,V,H,F,ce,ve,Ae=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=se.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be)if(U>=0&&U<=v.width-H&&V>=0&&V<=v.height-F){Z.bindFramebuffer(E.FRAMEBUFFER,be);let Oe=v.textures[Ae],Ve=Oe.format,Ue=Oe.type;if(!J.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ke),E.bufferData(E.PIXEL_PACK_BUFFER,ce.byteLength,E.STREAM_READ),v.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ae),E.readPixels(U,V,H,F,Pe.convert(Ve),Pe.convert(Ue),0);let rt=C!==null?se.get(C).__webglFramebuffer:null;Z.bindFramebuffer(E.FRAMEBUFFER,rt);let yt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await _c(E,yt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ke),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ce),E.deleteBuffer(Ke),E.deleteSync(yt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,U=null,V=0){let H=Math.pow(2,-V),F=Math.floor(v.image.width*H),ce=Math.floor(v.image.height*H),ve=U!==null?U.x:0,Ae=U!==null?U.y:0;me.setTexture2D(v,0),E.copyTexSubImage2D(E.TEXTURE_2D,V,0,0,ve,Ae,F,ce),Z.unbindTexture()};let Gh=E.createFramebuffer(),Xh=E.createFramebuffer();this.copyTextureToTexture=function(v,U,V=null,H=null,F=0,ce=null){ce===null&&(F!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=F,F=0):ce=0);let ve,Ae,be,Oe,Ve,Ue,Ke,rt,yt,dt=v.isCompressedTexture?v.mipmaps[ce]:v.image;if(V!==null)ve=V.max.x-V.min.x,Ae=V.max.y-V.min.y,be=V.isBox3?V.max.z-V.min.z:1,Oe=V.min.x,Ve=V.min.y,Ue=V.isBox3?V.min.z:0;else{let an=Math.pow(2,-F);ve=Math.floor(dt.width*an),Ae=Math.floor(dt.height*an),v.isDataArrayTexture?be=dt.depth:v.isData3DTexture?be=Math.floor(dt.depth*an):be=1,Oe=0,Ve=0,Ue=0}H!==null?(Ke=H.x,rt=H.y,yt=H.z):(Ke=0,rt=0,yt=0);let lt=Pe.convert(U.format),Ne=Pe.convert(U.type),_t;U.isData3DTexture?(me.setTexture3D(U,0),_t=E.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(me.setTexture2DArray(U,0),_t=E.TEXTURE_2D_ARRAY):(me.setTexture2D(U,0),_t=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,U.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,U.unpackAlignment);let et=E.getParameter(E.UNPACK_ROW_LENGTH),$t=E.getParameter(E.UNPACK_IMAGE_HEIGHT),ts=E.getParameter(E.UNPACK_SKIP_PIXELS),jt=E.getParameter(E.UNPACK_SKIP_ROWS),$s=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,dt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,dt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Oe),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ve),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ue);let xt=v.isDataArrayTexture||v.isData3DTexture,on=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){let an=se.get(v),Vt=se.get(U),Yt=se.get(an.__renderTarget),ca=se.get(Vt.__renderTarget);Z.bindFramebuffer(E.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Z.bindFramebuffer(E.DRAW_FRAMEBUFFER,ca.__webglFramebuffer);for(let Ti=0;Ti<be;Ti++)xt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,se.get(v).__webglTexture,F,Ue+Ti),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,se.get(U).__webglTexture,ce,yt+Ti)),E.blitFramebuffer(Oe,Ve,ve,Ae,Ke,rt,ve,Ae,E.DEPTH_BUFFER_BIT,E.NEAREST);Z.bindFramebuffer(E.READ_FRAMEBUFFER,null),Z.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(F!==0||v.isRenderTargetTexture||se.has(v)){let an=se.get(v),Vt=se.get(U);Z.bindFramebuffer(E.READ_FRAMEBUFFER,Gh),Z.bindFramebuffer(E.DRAW_FRAMEBUFFER,Xh);for(let Yt=0;Yt<be;Yt++)xt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,an.__webglTexture,F,Ue+Yt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,an.__webglTexture,F),on?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Vt.__webglTexture,ce,yt+Yt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Vt.__webglTexture,ce),F!==0?E.blitFramebuffer(Oe,Ve,ve,Ae,Ke,rt,ve,Ae,E.COLOR_BUFFER_BIT,E.NEAREST):on?E.copyTexSubImage3D(_t,ce,Ke,rt,yt+Yt,Oe,Ve,ve,Ae):E.copyTexSubImage2D(_t,ce,Ke,rt,Oe,Ve,ve,Ae);Z.bindFramebuffer(E.READ_FRAMEBUFFER,null),Z.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else on?v.isDataTexture||v.isData3DTexture?E.texSubImage3D(_t,ce,Ke,rt,yt,ve,Ae,be,lt,Ne,dt.data):U.isCompressedArrayTexture?E.compressedTexSubImage3D(_t,ce,Ke,rt,yt,ve,Ae,be,lt,dt.data):E.texSubImage3D(_t,ce,Ke,rt,yt,ve,Ae,be,lt,Ne,dt):v.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ce,Ke,rt,ve,Ae,lt,Ne,dt.data):v.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ce,Ke,rt,dt.width,dt.height,lt,dt.data):E.texSubImage2D(E.TEXTURE_2D,ce,Ke,rt,ve,Ae,lt,Ne,dt);E.pixelStorei(E.UNPACK_ROW_LENGTH,et),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,$t),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ts),E.pixelStorei(E.UNPACK_SKIP_ROWS,jt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,$s),ce===0&&U.generateMipmaps&&E.generateMipmap(_t),Z.unbindTexture()},this.initRenderTarget=function(v){se.get(v).__webglFramebuffer===void 0&&me.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?me.setTextureCube(v,0):v.isData3DTexture?me.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?me.setTexture2DArray(v,0):me.setTexture2D(v,0),Z.unbindTexture()},this.resetState=function(){I=0,A=0,C=null,Z.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var eh={type:"change"},L5={type:"start"},nh={type:"end"},ea=new Ui,th=new cn,Vp=Math.cos(70*Tn.DEG2RAD),Rt=new L,Kt=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},I5=1e-6,Xs=class extends Fr{constructor(e,t=null){super(e,t),this.state=at.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:In.ROTATE,MIDDLE:In.DOLLY,RIGHT:In.PAN},this.touches={ONE:Ln.ROTATE,TWO:Ln.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new hn,this._lastTargetPosition=new L,this._quat=new hn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Us,this._sphericalDelta=new Us,this._scale=1,this._panOffset=new L,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new L,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wp.bind(this),this._onPointerDown=Hp.bind(this),this._onPointerUp=Gp.bind(this),this._onContextMenu=$p.bind(this),this._onMouseWheel=qp.bind(this),this._onKeyDown=Zp.bind(this),this._onTouchStart=Jp.bind(this),this._onTouchMove=Kp.bind(this),this._onMouseDown=Xp.bind(this),this._onMouseMove=Yp.bind(this),this._interceptControlDown=jp.bind(this),this._interceptControlUp=Qp.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(eh),this.update(),this.state=at.NONE}update(e=null){let t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Kt:n>Math.PI&&(n-=Kt),s<-Math.PI?s+=Kt:s>Math.PI&&(s-=Kt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Rt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ea.origin.copy(this.object.position),ea.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ea.direction))<Vp?this.object.lookAt(this.target):(th.setFromNormalAndCoplanarPoint(this.object.up,this.target),ea.intersectPlane(th,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>I5||8*(1-this._lastQuaternion.dot(this.object.quaternion))>I5||this._lastTargetPosition.distanceToSquared(this.target)>I5?(this.dispatchEvent(eh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kt/60*this.autoRotateSpeed*e:Kt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Rt.copy(s).sub(this.target);let r=Rt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Hp(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Wp(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Gp(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nh),this.state=at.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Xp(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case In.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=at.DOLLY;break;case In.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}break;case In.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(L5)}function Yp(i){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function qp(i){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(i.preventDefault(),this.dispatchEvent(L5),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(nh))}function Zp(i){this.enabled!==!1&&this._handleKeyDown(i)}function Jp(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ln.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=at.TOUCH_ROTATE;break;case Ln.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case Ln.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=at.TOUCH_DOLLY_PAN;break;case Ln.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(L5)}function Kp(i){switch(this._trackPointer(i),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=at.NONE}}function $p(i){this.enabled!==!1&&i.preventDefault()}function jp(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qp(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xi={plates:[{node:"PHOTO_FOUR_MIRROR_BOARD",m:[[1,0,0,2250],[0,7549790126404332e-23,1,514.986572265625],[0,-1,7549790126404332e-23,600],[0,0,0,1]],lo:[0,0,-12],hi:[400,600,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575]]},{node:"PHOTO_SPEC_LIFT_BOARD",m:[[7549790126404332e-23,-7549790126404332e-23,-1,1825],[1,-14610056261045272e-31,7549790126404332e-23,878.5],[-716093850883226e-29,-1,7549790126404332e-23,650],[0,0,0,1]],lo:[0,0,-12],hi:[110,220,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200]]},{node:"PUMP_LOW_BOARD",m:[[1,0,0,1137.5],[0,7549790126404332e-23,1,73.73657989501953],[0,-1,7549790126404332e-23,275],[0,0,0,1]],lo:[0,0,-12],hi:[275,275,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[50,25],[50,50],[50,100],[50,125],[50,150],[50,175],[50,200],[50,250],[50,275],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[225,25],[225,50],[225,100],[225,125],[225,150],[225,175],[225,200],[225,250],[225,275],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250]]},{node:"PHOTO_SPEC_BOARD",m:[[1,0,0,1110],[0,1,0,695],[0,0,1,430],[0,0,0,1]],lo:[-120,0,-12],hi:[590,905,0],holes:[[575,25],[550,25],[525,25],[500,25],[475,25],[450,25],[425,25],[400,25],[375,25],[350,25],[325,25],[300,25],[275,25],[250,25],[225,25],[200,25],[175,25],[150,25],[125,25],[100,25],[75,25],[50,25],[25,25],[575,50],[550,50],[525,50],[500,50],[475,50],[450,50],[425,50],[400,50],[375,50],[350,50],[325,50],[300,50],[275,50],[250,50],[225,50],[200,50],[175,50],[150,50],[125,50],[100,50],[75,50],[50,50],[25,50],[575,75],[550,75],[525,75],[500,75],[475,75],[450,75],[425,75],[400,75],[375,75],[350,75],[325,75],[300,75],[275,75],[250,75],[225,75],[200,75],[175,75],[150,75],[125,75],[100,75],[75,75],[50,75],[25,75],[575,100],[550,100],[525,100],[500,100],[475,100],[450,100],[425,100],[400,100],[375,100],[350,100],[325,100],[300,100],[275,100],[250,100],[225,100],[200,100],[175,100],[150,100],[125,100],[100,100],[75,100],[50,100],[25,100],[575,125],[550,125],[525,125],[500,125],[475,125],[450,125],[425,125],[400,125],[375,125],[350,125],[325,125],[300,125],[275,125],[250,125],[225,125],[200,125],[175,125],[150,125],[125,125],[100,125],[75,125],[50,125],[25,125],[575,150],[550,150],[525,150],[500,150],[475,150],[450,150],[425,150],[400,150],[375,150],[350,150],[325,150],[300,150],[275,150],[250,150],[225,150],[200,150],[175,150],[150,150],[125,150],[100,150],[75,150],[50,150],[25,150],[575,175],[550,175],[525,175],[500,175],[475,175],[450,175],[425,175],[400,175],[375,175],[350,175],[325,175],[300,175],[275,175],[250,175],[225,175],[200,175],[175,175],[150,175],[125,175],[100,175],[75,175],[50,175],[25,175],[575,200],[550,200],[525,200],[500,200],[475,200],[450,200],[425,200],[400,200],[375,200],[350,200],[325,200],[300,200],[275,200],[250,200],[225,200],[200,200],[175,200],[150,200],[125,200],[100,200],[75,200],[50,200],[25,200],[575,225],[550,225],[525,225],[500,225],[475,225],[450,225],[425,225],[400,225],[375,225],[350,225],[325,225],[300,225],[275,225],[250,225],[225,225],[200,225],[175,225],[150,225],[125,225],[100,225],[75,225],[50,225],[25,225],[575,250],[550,250],[525,250],[500,250],[475,250],[450,250],[425,250],[400,250],[375,250],[350,250],[325,250],[300,250],[275,250],[250,250],[225,250],[200,250],[175,250],[150,250],[125,250],[100,250],[75,250],[50,250],[25,250],[575,275],[550,275],[525,275],[500,275],[475,275],[450,275],[425,275],[400,275],[375,275],[350,275],[325,275],[300,275],[275,275],[250,275],[225,275],[200,275],[175,275],[150,275],[125,275],[100,275],[75,275],[50,275],[25,275],[575,300],[550,300],[525,300],[500,300],[475,300],[450,300],[425,300],[400,300],[375,300],[350,300],[325,300],[300,300],[275,300],[250,300],[225,300],[200,300],[175,300],[150,300],[125,300],[100,300],[75,300],[50,300],[25,300],[575,325],[550,325],[525,325],[500,325],[475,325],[450,325],[425,325],[400,325],[375,325],[350,325],[325,325],[300,325],[275,325],[250,325],[225,325],[200,325],[175,325],[150,325],[125,325],[100,325],[75,325],[50,325],[25,325],[575,350],[550,350],[525,350],[500,350],[475,350],[450,350],[425,350],[400,350],[375,350],[350,350],[325,350],[300,350],[275,350],[250,350],[225,350],[200,350],[175,350],[150,350],[125,350],[100,350],[75,350],[50,350],[25,350],[575,375],[550,375],[525,375],[500,375],[475,375],[450,375],[425,375],[400,375],[375,375],[350,375],[325,375],[300,375],[275,375],[250,375],[225,375],[200,375],[175,375],[150,375],[125,375],[100,375],[75,375],[50,375],[25,375],[575,400],[550,400],[525,400],[500,400],[475,400],[450,400],[425,400],[400,400],[375,400],[350,400],[325,400],[300,400],[275,400],[250,400],[225,400],[200,400],[175,400],[150,400],[125,400],[100,400],[75,400],[50,400],[25,400],[575,425],[550,425],[525,425],[500,425],[475,425],[450,425],[425,425],[400,425],[375,425],[350,425],[325,425],[300,425],[275,425],[250,425],[225,425],[200,425],[175,425],[150,425],[125,425],[100,425],[75,425],[50,425],[25,425],[575,450],[550,450],[525,450],[500,450],[475,450],[450,450],[425,450],[400,450],[375,450],[350,450],[325,450],[300,450],[275,450],[250,450],[225,450],[200,450],[175,450],[150,450],[125,450],[100,450],[75,450],[50,450],[25,450],[575,475],[550,475],[525,475],[500,475],[475,475],[450,475],[425,475],[400,475],[375,475],[350,475],[325,475],[300,475],[275,475],[250,475],[225,475],[200,475],[175,475],[150,475],[125,475],[100,475],[75,475],[50,475],[25,475],[575,500],[550,500],[525,500],[500,500],[475,500],[450,500],[425,500],[400,500],[375,500],[350,500],[325,500],[300,500],[275,500],[250,500],[225,500],[200,500],[175,500],[150,500],[125,500],[100,500],[75,500],[50,500],[25,500],[575,525],[550,525],[525,525],[500,525],[475,525],[450,525],[425,525],[400,525],[375,525],[350,525],[325,525],[300,525],[275,525],[250,525],[225,525],[200,525],[175,525],[150,525],[125,525],[100,525],[75,525],[50,525],[25,525],[575,550],[550,550],[525,550],[500,550],[475,550],[450,550],[425,550],[400,550],[375,550],[350,550],[325,550],[300,550],[275,550],[250,550],[225,550],[200,550],[175,550],[150,550],[125,550],[100,550],[75,550],[50,550],[25,550],[575,575],[550,575],[525,575],[500,575],[475,575],[450,575],[425,575],[400,575],[375,575],[350,575],[325,575],[300,575],[275,575],[250,575],[225,575],[200,575],[175,575],[150,575],[125,575],[100,575],[75,575],[50,575],[25,575],[575,600],[550,600],[525,600],[500,600],[475,600],[450,600],[425,600],[400,600],[375,600],[350,600],[325,600],[300,600],[275,600],[250,600],[225,600],[200,600],[175,600],[150,600],[125,600],[100,600],[75,600],[50,600],[25,600],[575,625],[550,625],[525,625],[500,625],[475,625],[450,625],[425,625],[400,625],[375,625],[350,625],[325,625],[300,625],[275,625],[250,625],[225,625],[200,625],[175,625],[150,625],[125,625],[100,625],[75,625],[50,625],[25,625],[575,650],[550,650],[525,650],[500,650],[475,650],[450,650],[425,650],[400,650],[375,650],[350,650],[325,650],[300,650],[275,650],[250,650],[225,650],[200,650],[175,650],[150,650],[125,650],[100,650],[75,650],[50,650],[25,650],[0,650],[-25,650],[-50,650],[-75,650],[-100,650],[575,675],[550,675],[525,675],[500,675],[475,675],[450,675],[425,675],[400,675],[375,675],[350,675],[325,675],[300,675],[275,675],[250,675],[225,675],[200,675],[175,675],[150,675],[125,675],[100,675],[75,675],[50,675],[25,675],[0,675],[-25,675],[-50,675],[-75,675],[-100,675],[575,700],[550,700],[525,700],[500,700],[475,700],[450,700],[425,700],[400,700],[375,700],[350,700],[325,700],[300,700],[275,700],[250,700],[225,700],[200,700],[175,700],[150,700],[125,700],[100,700],[75,700],[50,700],[25,700],[0,700],[-25,700],[-50,700],[-75,700],[-100,700],[575,725],[550,725],[525,725],[500,725],[475,725],[450,725],[425,725],[400,725],[375,725],[350,725],[325,725],[300,725],[275,725],[250,725],[225,725],[200,725],[175,725],[150,725],[125,725],[100,725],[75,725],[50,725],[25,725],[0,725],[-25,725],[-50,725],[-75,725],[-100,725],[575,750],[550,750],[525,750],[500,750],[475,750],[450,750],[425,750],[400,750],[375,750],[350,750],[325,750],[300,750],[275,750],[250,750],[225,750],[200,750],[175,750],[150,750],[125,750],[100,750],[75,750],[50,750],[25,750],[0,750],[-25,750],[-50,750],[-75,750],[-100,750],[575,775],[550,775],[525,775],[500,775],[475,775],[450,775],[425,775],[400,775],[375,775],[350,775],[325,775],[300,775],[275,775],[250,775],[225,775],[200,775],[175,775],[150,775],[125,775],[100,775],[75,775],[50,775],[25,775],[0,775],[-25,775],[-50,775],[-75,775],[-100,775],[575,800],[550,800],[525,800],[500,800],[475,800],[450,800],[425,800],[400,800],[375,800],[350,800],[325,800],[300,800],[275,800],[250,800],[225,800],[200,800],[175,800],[150,800],[125,800],[100,800],[75,800],[50,800],[25,800],[0,800],[-25,800],[-50,800],[-75,800],[-100,800],[575,825],[550,825],[525,825],[500,825],[475,825],[450,825],[425,825],[400,825],[375,825],[350,825],[325,825],[300,825],[275,825],[250,825],[225,825],[200,825],[175,825],[150,825],[125,825],[100,825],[75,825],[50,825],[25,825],[0,825],[-25,825],[-50,825],[-75,825],[-100,825],[575,850],[550,850],[525,850],[500,850],[475,850],[450,850],[425,850],[400,850],[375,850],[350,850],[325,850],[300,850],[275,850],[250,850],[225,850],[200,850],[175,850],[150,850],[125,850],[100,850],[75,850],[50,850],[25,850],[0,850],[-25,850],[-50,850],[-75,850],[-100,850],[575,875],[550,875],[525,875],[500,875],[475,875],[450,875],[425,875],[400,875],[375,875],[350,875],[325,875],[300,875],[275,875],[250,875],[225,875],[200,875],[175,875],[150,875],[125,875],[100,875],[75,875],[50,875],[25,875],[0,875],[-25,875],[-50,875],[-75,875],[-100,875],[575,900],[550,900],[525,900],[500,900],[475,900],[450,900],[425,900],[400,900],[375,900],[350,900],[325,900],[300,900],[275,900],[250,900],[225,900],[200,900],[175,900],[150,900],[125,900],[100,900],[75,900],[50,900],[25,900],[0,900],[-25,900],[-50,900],[-75,900],[-100,900]]},{node:"PHOTO_MAIN_BOARD",m:[[1,0,0,1700],[0,1,0,700],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[790,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[675,600],[675,625],[675,650],[675,675],[675,700],[675,725],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[700,600],[700,625],[700,650],[700,675],[700,700],[700,725],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[725,600],[725,625],[725,650],[725,675],[725,700],[725,725],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[750,600],[750,625],[750,650],[750,675],[750,700],[750,725],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[775,600],[775,625],[775,650],[775,675],[775,700],[775,725]]},{node:"NEW_UPPER_EXT_0",m:[[1,0,0,2490],[0,1,0,700],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[35,350,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350]]},{node:"NEW_UPPER_EXT_1",m:[[1,0,0,2490],[0,1,0,1050],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[110,650,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650]]},{node:"NEW_UPPER_EXT_2",m:[[1,0,0,1700],[0,1,0,1440],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[790,260,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250]]},{node:"CW_LIFT_BOARD",m:[[-1,-13512732489415614e-31,-15099580252808664e-23,2325.000244140625],[15099580252808664e-23,-7549790126404332e-23,-1,1860.013671875],[-10048592410634785e-30,-1,7549790126404332e-23,600],[0,0,0,1]],lo:[0,0,-12],hi:[400,600,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575]]},{node:"TABLE_CW_EXT_0",m:[[1,0,0,0],[0,1,0,1480],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[2340,595,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[800,25],[800,50],[800,75],[800,100],[800,125],[800,150],[800,175],[800,200],[800,225],[800,250],[800,275],[800,300],[800,325],[800,350],[800,375],[800,400],[800,425],[800,450],[800,475],[800,500],[800,525],[800,550],[800,575],[825,25],[825,50],[825,75],[825,100],[825,125],[825,150],[825,175],[825,200],[825,225],[825,250],[825,275],[825,300],[825,325],[825,350],[825,375],[825,400],[825,425],[825,450],[825,475],[825,500],[825,525],[825,550],[825,575],[850,25],[850,50],[850,75],[850,100],[850,125],[850,150],[850,175],[850,200],[850,225],[850,250],[850,275],[850,300],[850,325],[850,350],[850,375],[850,400],[850,425],[850,450],[850,475],[850,500],[850,525],[850,550],[850,575],[875,25],[875,50],[875,75],[875,100],[875,125],[875,150],[875,175],[875,200],[875,225],[875,250],[875,275],[875,300],[875,325],[875,350],[875,375],[875,400],[875,425],[875,450],[875,475],[875,500],[875,525],[875,550],[875,575],[900,25],[900,50],[900,75],[900,100],[900,125],[900,150],[900,175],[900,200],[900,225],[900,250],[900,275],[900,300],[900,325],[900,350],[900,375],[900,400],[900,425],[900,450],[900,475],[900,500],[900,525],[900,550],[900,575],[925,25],[925,50],[925,75],[925,100],[925,125],[925,150],[925,175],[925,200],[925,225],[925,250],[925,275],[925,300],[925,325],[925,350],[925,375],[925,400],[925,425],[925,450],[925,475],[925,500],[925,525],[925,550],[925,575],[950,25],[950,50],[950,75],[950,100],[950,125],[950,150],[950,175],[950,200],[950,225],[950,250],[950,275],[950,300],[950,325],[950,350],[950,375],[950,400],[950,425],[950,450],[950,475],[950,500],[950,525],[950,550],[950,575],[975,25],[975,50],[975,75],[975,100],[975,125],[975,150],[975,175],[975,200],[975,225],[975,250],[975,275],[975,300],[975,325],[975,350],[975,375],[975,400],[975,425],[975,450],[975,475],[975,500],[975,525],[975,550],[975,575],[1e3,25],[1e3,50],[1e3,75],[1e3,100],[1e3,125],[1e3,150],[1e3,175],[1e3,200],[1e3,225],[1e3,250],[1e3,275],[1e3,300],[1e3,325],[1e3,350],[1e3,375],[1e3,400],[1e3,425],[1e3,450],[1e3,475],[1e3,500],[1e3,525],[1e3,550],[1e3,575],[1025,25],[1025,50],[1025,75],[1025,100],[1025,125],[1025,150],[1025,175],[1025,200],[1025,225],[1025,250],[1025,275],[1025,300],[1025,325],[1025,350],[1025,375],[1025,400],[1025,425],[1025,450],[1025,475],[1025,500],[1025,525],[1025,550],[1025,575],[1050,25],[1050,50],[1050,75],[1050,100],[1050,125],[1050,150],[1050,175],[1050,200],[1050,225],[1050,250],[1050,275],[1050,300],[1050,325],[1050,350],[1050,375],[1050,400],[1050,425],[1050,450],[1050,475],[1050,500],[1050,525],[1050,550],[1050,575],[1075,25],[1075,50],[1075,75],[1075,100],[1075,125],[1075,150],[1075,175],[1075,200],[1075,225],[1075,250],[1075,275],[1075,300],[1075,325],[1075,350],[1075,375],[1075,400],[1075,425],[1075,450],[1075,475],[1075,500],[1075,525],[1075,550],[1075,575],[1100,25],[1100,50],[1100,75],[1100,100],[1100,125],[1100,150],[1100,175],[1100,200],[1100,225],[1100,250],[1100,275],[1100,300],[1100,325],[1100,350],[1100,375],[1100,400],[1100,425],[1100,450],[1100,475],[1100,500],[1100,525],[1100,550],[1100,575],[1125,25],[1125,50],[1125,75],[1125,100],[1125,125],[1125,150],[1125,175],[1125,200],[1125,225],[1125,250],[1125,275],[1125,300],[1125,325],[1125,350],[1125,375],[1125,400],[1125,425],[1125,450],[1125,475],[1125,500],[1125,525],[1125,550],[1125,575],[1150,25],[1150,50],[1150,75],[1150,100],[1150,125],[1150,150],[1150,175],[1150,200],[1150,225],[1150,250],[1150,275],[1150,300],[1150,325],[1150,350],[1150,375],[1150,400],[1150,425],[1150,450],[1150,475],[1150,500],[1150,525],[1150,550],[1150,575],[1175,25],[1175,50],[1175,75],[1175,100],[1175,125],[1175,150],[1175,175],[1175,200],[1175,225],[1175,250],[1175,275],[1175,300],[1175,325],[1175,350],[1175,375],[1175,400],[1175,425],[1175,450],[1175,475],[1175,500],[1175,525],[1175,550],[1175,575],[1200,25],[1200,50],[1200,75],[1200,100],[1200,125],[1200,150],[1200,175],[1200,200],[1200,225],[1200,250],[1200,275],[1200,300],[1200,325],[1200,350],[1200,375],[1200,400],[1200,425],[1200,450],[1200,475],[1200,500],[1200,525],[1200,550],[1200,575],[1225,25],[1225,50],[1225,75],[1225,100],[1225,125],[1225,150],[1225,175],[1225,200],[1225,225],[1225,250],[1225,275],[1225,300],[1225,325],[1225,350],[1225,375],[1225,400],[1225,425],[1225,450],[1225,475],[1225,500],[1225,525],[1225,550],[1225,575],[1250,25],[1250,50],[1250,75],[1250,100],[1250,125],[1250,150],[1250,175],[1250,200],[1250,225],[1250,250],[1250,275],[1250,300],[1250,325],[1250,350],[1250,375],[1250,400],[1250,425],[1250,450],[1250,475],[1250,500],[1250,525],[1250,550],[1250,575],[1275,25],[1275,50],[1275,75],[1275,100],[1275,125],[1275,150],[1275,175],[1275,200],[1275,225],[1275,250],[1275,275],[1275,300],[1275,325],[1275,350],[1275,375],[1275,400],[1275,425],[1275,450],[1275,475],[1275,500],[1275,525],[1275,550],[1275,575],[1300,25],[1300,50],[1300,75],[1300,100],[1300,125],[1300,150],[1300,175],[1300,200],[1300,225],[1300,250],[1300,275],[1300,300],[1300,325],[1300,350],[1300,375],[1300,400],[1300,425],[1300,450],[1300,475],[1300,500],[1300,525],[1300,550],[1300,575],[1325,25],[1325,50],[1325,75],[1325,100],[1325,125],[1325,150],[1325,175],[1325,200],[1325,225],[1325,250],[1325,275],[1325,300],[1325,325],[1325,350],[1325,375],[1325,400],[1325,425],[1325,450],[1325,475],[1325,500],[1325,525],[1325,550],[1325,575],[1350,25],[1350,50],[1350,75],[1350,100],[1350,125],[1350,150],[1350,175],[1350,200],[1350,225],[1350,250],[1350,275],[1350,300],[1350,325],[1350,350],[1350,375],[1350,400],[1350,425],[1350,450],[1350,475],[1350,500],[1350,525],[1350,550],[1350,575],[1375,25],[1375,50],[1375,75],[1375,100],[1375,125],[1375,150],[1375,175],[1375,200],[1375,225],[1375,250],[1375,275],[1375,300],[1375,325],[1375,350],[1375,375],[1375,400],[1375,425],[1375,450],[1375,475],[1375,500],[1375,525],[1375,550],[1375,575],[1400,25],[1400,50],[1400,75],[1400,100],[1400,125],[1400,150],[1400,175],[1400,200],[1400,225],[1400,250],[1400,275],[1400,300],[1400,325],[1400,350],[1400,375],[1400,400],[1400,425],[1400,450],[1400,475],[1400,500],[1400,525],[1400,550],[1400,575],[1425,25],[1425,50],[1425,75],[1425,100],[1425,125],[1425,150],[1425,175],[1425,200],[1425,225],[1425,250],[1425,275],[1425,300],[1425,325],[1425,350],[1425,375],[1425,400],[1425,425],[1425,450],[1425,475],[1425,500],[1425,525],[1425,550],[1425,575],[1450,25],[1450,50],[1450,75],[1450,100],[1450,125],[1450,150],[1450,175],[1450,200],[1450,225],[1450,250],[1450,275],[1450,300],[1450,325],[1450,350],[1450,375],[1450,400],[1450,425],[1450,450],[1450,475],[1450,500],[1450,525],[1450,550],[1450,575],[1475,25],[1475,50],[1475,75],[1475,100],[1475,125],[1475,150],[1475,175],[1475,200],[1475,225],[1475,250],[1475,275],[1475,300],[1475,325],[1475,350],[1475,375],[1475,400],[1475,425],[1475,450],[1475,475],[1475,500],[1475,525],[1475,550],[1475,575],[1500,25],[1500,50],[1500,75],[1500,100],[1500,125],[1500,150],[1500,175],[1500,200],[1500,225],[1500,250],[1500,275],[1500,300],[1500,325],[1500,350],[1500,375],[1500,400],[1500,425],[1500,450],[1500,475],[1500,500],[1500,525],[1500,550],[1500,575],[1525,25],[1525,50],[1525,75],[1525,100],[1525,125],[1525,150],[1525,175],[1525,200],[1525,225],[1525,250],[1525,275],[1525,300],[1525,325],[1525,350],[1525,375],[1525,400],[1525,425],[1525,450],[1525,475],[1525,500],[1525,525],[1525,550],[1525,575],[1550,25],[1550,50],[1550,75],[1550,100],[1550,125],[1550,150],[1550,175],[1550,200],[1550,225],[1550,250],[1550,275],[1550,300],[1550,325],[1550,350],[1550,375],[1550,400],[1550,425],[1550,450],[1550,475],[1550,500],[1550,525],[1550,550],[1550,575],[1575,25],[1575,50],[1575,75],[1575,100],[1575,125],[1575,150],[1575,175],[1575,200],[1575,225],[1575,250],[1575,275],[1575,300],[1575,325],[1575,350],[1575,375],[1575,400],[1575,425],[1575,450],[1575,475],[1575,500],[1575,525],[1575,550],[1575,575],[1600,25],[1600,50],[1600,75],[1600,100],[1600,125],[1600,150],[1600,175],[1600,200],[1600,225],[1600,250],[1600,275],[1600,300],[1600,325],[1600,350],[1600,375],[1600,400],[1600,425],[1600,450],[1600,475],[1600,500],[1600,525],[1600,550],[1600,575],[1625,25],[1625,50],[1625,75],[1625,100],[1625,125],[1625,150],[1625,175],[1625,200],[1625,225],[1625,250],[1625,275],[1625,300],[1625,325],[1625,350],[1625,375],[1625,400],[1625,425],[1625,450],[1625,475],[1625,500],[1625,525],[1625,550],[1625,575],[1650,25],[1650,50],[1650,75],[1650,100],[1650,125],[1650,150],[1650,175],[1650,200],[1650,225],[1650,250],[1650,275],[1650,300],[1650,325],[1650,350],[1650,375],[1650,400],[1650,425],[1650,450],[1650,475],[1650,500],[1650,525],[1650,550],[1650,575],[1675,25],[1675,50],[1675,75],[1675,100],[1675,125],[1675,150],[1675,175],[1675,200],[1675,225],[1675,250],[1675,275],[1675,300],[1675,325],[1675,350],[1675,375],[1675,400],[1675,425],[1675,450],[1675,475],[1675,500],[1675,525],[1675,550],[1675,575],[1700,25],[1700,50],[1700,75],[1700,100],[1700,125],[1700,150],[1700,175],[1700,200],[1700,225],[1700,250],[1700,275],[1700,300],[1700,325],[1700,350],[1700,375],[1700,400],[1700,425],[1700,450],[1700,475],[1700,500],[1700,525],[1700,550],[1700,575],[1725,25],[1725,50],[1725,75],[1725,100],[1725,125],[1725,150],[1725,175],[1725,200],[1725,225],[1725,250],[1725,275],[1725,300],[1725,325],[1725,350],[1725,375],[1725,400],[1725,425],[1725,450],[1725,475],[1725,500],[1725,525],[1725,550],[1725,575],[1750,25],[1750,50],[1750,75],[1750,100],[1750,125],[1750,150],[1750,175],[1750,200],[1750,225],[1750,250],[1750,275],[1750,300],[1750,325],[1750,350],[1750,375],[1750,400],[1750,425],[1750,450],[1750,475],[1750,500],[1750,525],[1750,550],[1750,575],[1775,25],[1775,50],[1775,75],[1775,100],[1775,125],[1775,150],[1775,175],[1775,200],[1775,225],[1775,250],[1775,275],[1775,300],[1775,325],[1775,350],[1775,375],[1775,400],[1775,425],[1775,450],[1775,475],[1775,500],[1775,525],[1775,550],[1775,575],[1800,25],[1800,50],[1800,75],[1800,100],[1800,125],[1800,150],[1800,175],[1800,200],[1800,225],[1800,250],[1800,275],[1800,300],[1800,325],[1800,350],[1800,375],[1800,400],[1800,425],[1800,450],[1800,475],[1800,500],[1800,525],[1800,550],[1800,575],[1825,25],[1825,50],[1825,75],[1825,100],[1825,125],[1825,150],[1825,175],[1825,200],[1825,225],[1825,250],[1825,275],[1825,300],[1825,325],[1825,350],[1825,375],[1825,400],[1825,425],[1825,450],[1825,475],[1825,500],[1825,525],[1825,550],[1825,575],[1850,25],[1850,50],[1850,75],[1850,100],[1850,125],[1850,150],[1850,175],[1850,200],[1850,225],[1850,250],[1850,275],[1850,300],[1850,325],[1850,350],[1850,375],[1850,400],[1850,425],[1850,450],[1850,475],[1850,500],[1850,525],[1850,550],[1850,575],[1875,25],[1875,50],[1875,75],[1875,100],[1875,125],[1875,150],[1875,175],[1875,200],[1875,225],[1875,250],[1875,275],[1875,300],[1875,325],[1875,350],[1875,375],[1875,400],[1875,425],[1875,450],[1875,475],[1875,500],[1875,525],[1875,550],[1875,575],[1900,25],[1900,50],[1900,75],[1900,100],[1900,125],[1900,150],[1900,175],[1900,200],[1900,225],[1900,250],[1900,275],[1900,300],[1900,325],[1900,350],[1900,375],[1900,400],[1900,425],[1900,450],[1900,475],[1900,500],[1900,525],[1900,550],[1900,575],[1925,25],[1925,50],[1925,75],[1925,100],[1925,125],[1925,150],[1925,175],[1925,200],[1925,225],[1925,250],[1925,275],[1925,300],[1925,325],[1925,350],[1925,375],[1925,400],[1925,425],[1925,450],[1925,475],[1925,500],[1925,525],[1925,550],[1925,575],[1950,25],[1950,50],[1950,75],[1950,100],[1950,125],[1950,150],[1950,175],[1950,200],[1950,225],[1950,250],[1950,275],[1950,300],[1950,325],[1950,350],[1950,375],[1950,400],[1950,425],[1950,450],[1950,475],[1950,500],[1950,525],[1950,550],[1950,575],[1975,25],[1975,50],[1975,75],[1975,100],[1975,125],[1975,150],[1975,175],[1975,200],[1975,225],[1975,250],[1975,275],[1975,300],[1975,325],[1975,350],[1975,375],[1975,400],[1975,425],[1975,450],[1975,475],[1975,500],[1975,525],[1975,550],[1975,575],[2e3,25],[2e3,50],[2e3,75],[2e3,100],[2e3,125],[2e3,150],[2e3,175],[2e3,200],[2e3,225],[2e3,250],[2e3,275],[2e3,300],[2e3,325],[2e3,350],[2e3,375],[2e3,400],[2e3,425],[2e3,450],[2e3,475],[2e3,500],[2e3,525],[2e3,550],[2e3,575],[2025,25],[2025,50],[2025,75],[2025,100],[2025,125],[2025,150],[2025,175],[2025,200],[2025,225],[2025,250],[2025,275],[2025,300],[2025,325],[2025,350],[2025,375],[2025,400],[2025,425],[2025,450],[2025,475],[2025,500],[2025,525],[2025,550],[2025,575],[2050,25],[2050,50],[2050,75],[2050,100],[2050,125],[2050,150],[2050,175],[2050,200],[2050,225],[2050,250],[2050,275],[2050,300],[2050,325],[2050,350],[2050,375],[2050,400],[2050,425],[2050,450],[2050,475],[2050,500],[2050,525],[2050,550],[2050,575],[2075,25],[2075,50],[2075,75],[2075,100],[2075,125],[2075,150],[2075,175],[2075,200],[2075,225],[2075,250],[2075,275],[2075,300],[2075,325],[2075,350],[2075,375],[2075,400],[2075,425],[2075,450],[2075,475],[2075,500],[2075,525],[2075,550],[2075,575],[2100,25],[2100,50],[2100,75],[2100,100],[2100,125],[2100,150],[2100,175],[2100,200],[2100,225],[2100,250],[2100,275],[2100,300],[2100,325],[2100,350],[2100,375],[2100,400],[2100,425],[2100,450],[2100,475],[2100,500],[2100,525],[2100,550],[2100,575],[2125,25],[2125,50],[2125,75],[2125,100],[2125,125],[2125,150],[2125,175],[2125,200],[2125,225],[2125,250],[2125,275],[2125,300],[2125,325],[2125,350],[2125,375],[2125,400],[2125,425],[2125,450],[2125,475],[2125,500],[2125,525],[2125,550],[2125,575],[2150,25],[2150,50],[2150,75],[2150,100],[2150,125],[2150,150],[2150,175],[2150,200],[2150,225],[2150,250],[2150,275],[2150,300],[2150,325],[2150,350],[2150,375],[2150,400],[2150,425],[2150,450],[2150,475],[2150,500],[2150,525],[2150,550],[2150,575],[2175,25],[2175,50],[2175,75],[2175,100],[2175,125],[2175,150],[2175,175],[2175,200],[2175,225],[2175,250],[2175,275],[2175,300],[2175,325],[2175,350],[2175,375],[2175,400],[2175,425],[2175,450],[2175,475],[2175,500],[2175,525],[2175,550],[2175,575],[2200,25],[2200,50],[2200,75],[2200,100],[2200,125],[2200,150],[2200,175],[2200,200],[2200,225],[2200,250],[2200,275],[2200,300],[2200,325],[2200,350],[2200,375],[2200,400],[2200,425],[2200,450],[2200,475],[2200,500],[2200,525],[2200,550],[2200,575],[2225,25],[2225,50],[2225,75],[2225,100],[2225,125],[2225,150],[2225,175],[2225,200],[2225,225],[2225,250],[2225,275],[2225,300],[2225,325],[2225,350],[2225,375],[2225,400],[2225,425],[2225,450],[2225,475],[2225,500],[2225,525],[2225,550],[2225,575],[2250,25],[2250,50],[2250,75],[2250,100],[2250,125],[2250,150],[2250,175],[2250,200],[2250,225],[2250,250],[2250,275],[2250,300],[2250,325],[2250,350],[2250,375],[2250,400],[2250,425],[2250,450],[2250,475],[2250,500],[2250,525],[2250,550],[2250,575],[2275,25],[2275,50],[2275,75],[2275,100],[2275,125],[2275,150],[2275,175],[2275,200],[2275,225],[2275,250],[2275,275],[2275,300],[2275,325],[2275,350],[2275,375],[2275,400],[2275,425],[2275,450],[2275,475],[2275,500],[2275,525],[2275,550],[2275,575],[2300,25],[2300,50],[2300,75],[2300,100],[2300,125],[2300,150],[2300,175],[2300,200],[2300,225],[2300,250],[2300,275],[2300,300],[2300,325],[2300,350],[2300,375],[2300,400],[2300,425],[2300,450],[2300,475],[2300,500],[2300,525],[2300,550],[2300,575],[2325,25],[2325,50],[2325,75],[2325,100],[2325,125],[2325,150],[2325,175],[2325,200],[2325,225],[2325,250],[2325,275],[2325,300],[2325,325],[2325,350],[2325,375],[2325,400],[2325,425],[2325,450],[2325,475],[2325,500],[2325,525],[2325,550],[2325,575]]},{node:"TABLE_CW_EXT_1",m:[[1,0,0,2340],[0,1,0,1480],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[660,595,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575]]},{node:"CRYO_EXT",m:[[1,0,0,2525],[0,1,0,600],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[470,445,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425]]},{node:"TABLE",m:[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[2340,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[675,600],[675,625],[675,650],[675,675],[675,700],[675,725],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[700,600],[700,625],[700,650],[700,675],[700,700],[700,725],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[725,600],[725,625],[725,650],[725,675],[725,700],[725,725],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[750,600],[750,625],[750,650],[750,675],[750,700],[750,725],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[775,600],[775,625],[775,650],[775,675],[775,700],[775,725],[800,25],[800,50],[800,75],[800,100],[800,125],[800,150],[800,175],[800,200],[800,225],[800,250],[800,275],[800,300],[800,325],[800,350],[800,375],[800,400],[800,425],[800,450],[800,475],[800,500],[800,525],[800,550],[800,575],[800,600],[800,625],[800,650],[800,675],[800,700],[800,725],[825,25],[825,50],[825,75],[825,100],[825,125],[825,150],[825,175],[825,200],[825,225],[825,250],[825,275],[825,300],[825,325],[825,350],[825,375],[825,400],[825,425],[825,450],[825,475],[825,500],[825,525],[825,550],[825,575],[825,600],[825,625],[825,650],[825,675],[825,700],[825,725],[850,25],[850,50],[850,75],[850,100],[850,125],[850,150],[850,175],[850,200],[850,225],[850,250],[850,275],[850,300],[850,325],[850,350],[850,375],[850,400],[850,425],[850,450],[850,475],[850,500],[850,525],[850,550],[850,575],[850,600],[850,625],[850,650],[850,675],[850,700],[850,725],[875,25],[875,50],[875,75],[875,100],[875,125],[875,150],[875,175],[875,200],[875,225],[875,250],[875,275],[875,300],[875,325],[875,350],[875,375],[875,400],[875,425],[875,450],[875,475],[875,500],[875,525],[875,550],[875,575],[875,600],[875,625],[875,650],[875,675],[875,700],[875,725],[900,25],[900,50],[900,75],[900,100],[900,125],[900,150],[900,175],[900,200],[900,225],[900,250],[900,275],[900,300],[900,325],[900,350],[900,375],[900,400],[900,425],[900,450],[900,475],[900,500],[900,525],[900,550],[900,575],[900,600],[900,625],[900,650],[900,675],[900,700],[900,725],[925,25],[925,50],[925,75],[925,100],[925,125],[925,150],[925,175],[925,200],[925,225],[925,250],[925,275],[925,300],[925,325],[925,350],[925,375],[925,400],[925,425],[925,450],[925,475],[925,500],[925,525],[925,550],[925,575],[925,600],[925,625],[925,650],[925,675],[925,700],[925,725],[950,25],[950,50],[950,75],[950,100],[950,125],[950,150],[950,175],[950,200],[950,225],[950,250],[950,275],[950,300],[950,325],[950,350],[950,375],[950,400],[950,425],[950,450],[950,475],[950,500],[950,525],[950,550],[950,575],[950,600],[950,625],[950,650],[950,675],[950,700],[950,725],[975,25],[975,50],[975,75],[975,100],[975,125],[975,150],[975,175],[975,200],[975,225],[975,250],[975,275],[975,300],[975,325],[975,350],[975,375],[975,400],[975,425],[975,450],[975,475],[975,500],[975,525],[975,550],[975,575],[975,600],[975,625],[975,650],[975,675],[975,700],[975,725],[1e3,25],[1e3,50],[1e3,75],[1e3,100],[1e3,125],[1e3,150],[1e3,175],[1e3,200],[1e3,225],[1e3,250],[1e3,275],[1e3,300],[1e3,325],[1e3,350],[1e3,375],[1e3,400],[1e3,425],[1e3,450],[1e3,475],[1e3,500],[1e3,525],[1e3,550],[1e3,575],[1e3,600],[1e3,625],[1e3,650],[1e3,675],[1e3,700],[1e3,725],[1025,25],[1025,50],[1025,75],[1025,100],[1025,125],[1025,150],[1025,175],[1025,200],[1025,225],[1025,250],[1025,275],[1025,300],[1025,325],[1025,350],[1025,375],[1025,400],[1025,425],[1025,450],[1025,475],[1025,500],[1025,525],[1025,550],[1025,575],[1025,600],[1025,625],[1025,650],[1025,675],[1025,700],[1025,725],[1050,25],[1050,50],[1050,75],[1050,100],[1050,125],[1050,150],[1050,175],[1050,200],[1050,225],[1050,250],[1050,275],[1050,300],[1050,325],[1050,350],[1050,375],[1050,400],[1050,425],[1050,450],[1050,475],[1050,500],[1050,525],[1050,550],[1050,575],[1050,600],[1050,625],[1050,650],[1050,675],[1050,700],[1050,725],[1075,25],[1075,50],[1075,75],[1075,100],[1075,125],[1075,150],[1075,175],[1075,200],[1075,225],[1075,250],[1075,275],[1075,300],[1075,325],[1075,350],[1075,375],[1075,400],[1075,425],[1075,450],[1075,475],[1075,500],[1075,525],[1075,550],[1075,575],[1075,600],[1075,625],[1075,650],[1075,675],[1075,700],[1075,725],[1100,25],[1100,50],[1100,75],[1100,100],[1100,125],[1100,150],[1100,175],[1100,200],[1100,225],[1100,250],[1100,275],[1100,300],[1100,325],[1100,350],[1100,375],[1100,400],[1100,425],[1100,450],[1100,475],[1100,500],[1100,525],[1100,550],[1100,575],[1100,600],[1100,625],[1100,650],[1100,675],[1100,700],[1100,725],[1125,25],[1125,50],[1125,75],[1125,100],[1125,125],[1125,150],[1125,175],[1125,200],[1125,225],[1125,250],[1125,275],[1125,300],[1125,325],[1125,350],[1125,375],[1125,400],[1125,425],[1125,450],[1125,475],[1125,500],[1125,525],[1125,550],[1125,575],[1125,600],[1125,625],[1125,650],[1125,675],[1125,700],[1125,725],[1150,25],[1150,50],[1150,75],[1150,100],[1150,125],[1150,150],[1150,175],[1150,200],[1150,225],[1150,250],[1150,275],[1150,300],[1150,325],[1150,350],[1150,375],[1150,400],[1150,425],[1150,450],[1150,475],[1150,500],[1150,525],[1150,550],[1150,575],[1150,600],[1150,625],[1150,650],[1150,675],[1150,700],[1150,725],[1175,25],[1175,50],[1175,75],[1175,100],[1175,125],[1175,150],[1175,175],[1175,200],[1175,225],[1175,250],[1175,275],[1175,300],[1175,325],[1175,350],[1175,375],[1175,400],[1175,425],[1175,450],[1175,475],[1175,500],[1175,525],[1175,550],[1175,575],[1175,600],[1175,625],[1175,650],[1175,675],[1175,700],[1175,725],[1200,25],[1200,50],[1200,75],[1200,100],[1200,125],[1200,150],[1200,175],[1200,200],[1200,225],[1200,250],[1200,275],[1200,300],[1200,325],[1200,350],[1200,375],[1200,400],[1200,425],[1200,450],[1200,475],[1200,500],[1200,525],[1200,550],[1200,575],[1200,600],[1200,625],[1200,650],[1200,675],[1200,700],[1200,725],[1225,25],[1225,50],[1225,75],[1225,100],[1225,125],[1225,150],[1225,175],[1225,200],[1225,225],[1225,250],[1225,275],[1225,300],[1225,325],[1225,350],[1225,375],[1225,400],[1225,425],[1225,450],[1225,475],[1225,500],[1225,525],[1225,550],[1225,575],[1225,600],[1225,625],[1225,650],[1225,675],[1225,700],[1225,725],[1250,25],[1250,50],[1250,75],[1250,100],[1250,125],[1250,150],[1250,175],[1250,200],[1250,225],[1250,250],[1250,275],[1250,300],[1250,325],[1250,350],[1250,375],[1250,400],[1250,425],[1250,450],[1250,475],[1250,500],[1250,525],[1250,550],[1250,575],[1250,600],[1250,625],[1250,650],[1250,675],[1250,700],[1250,725],[1275,25],[1275,50],[1275,75],[1275,100],[1275,125],[1275,150],[1275,175],[1275,200],[1275,225],[1275,250],[1275,275],[1275,300],[1275,325],[1275,350],[1275,375],[1275,400],[1275,425],[1275,450],[1275,475],[1275,500],[1275,525],[1275,550],[1275,575],[1275,600],[1275,625],[1275,650],[1275,675],[1275,700],[1275,725],[1300,25],[1300,50],[1300,75],[1300,100],[1300,125],[1300,150],[1300,175],[1300,200],[1300,225],[1300,250],[1300,275],[1300,300],[1300,325],[1300,350],[1300,375],[1300,400],[1300,425],[1300,450],[1300,475],[1300,500],[1300,525],[1300,550],[1300,575],[1300,600],[1300,625],[1300,650],[1300,675],[1300,700],[1300,725],[1325,25],[1325,50],[1325,75],[1325,100],[1325,125],[1325,150],[1325,175],[1325,200],[1325,225],[1325,250],[1325,275],[1325,300],[1325,325],[1325,350],[1325,375],[1325,400],[1325,425],[1325,450],[1325,475],[1325,500],[1325,525],[1325,550],[1325,575],[1325,600],[1325,625],[1325,650],[1325,675],[1325,700],[1325,725],[1350,25],[1350,50],[1350,75],[1350,100],[1350,125],[1350,150],[1350,175],[1350,200],[1350,225],[1350,250],[1350,275],[1350,300],[1350,325],[1350,350],[1350,375],[1350,400],[1350,425],[1350,450],[1350,475],[1350,500],[1350,525],[1350,550],[1350,575],[1350,600],[1350,625],[1350,650],[1350,675],[1350,700],[1350,725],[1375,25],[1375,50],[1375,75],[1375,100],[1375,125],[1375,150],[1375,175],[1375,200],[1375,225],[1375,250],[1375,275],[1375,300],[1375,325],[1375,350],[1375,375],[1375,400],[1375,425],[1375,450],[1375,475],[1375,500],[1375,525],[1375,550],[1375,575],[1375,600],[1375,625],[1375,650],[1375,675],[1375,700],[1375,725],[1400,25],[1400,50],[1400,75],[1400,100],[1400,125],[1400,150],[1400,175],[1400,200],[1400,225],[1400,250],[1400,275],[1400,300],[1400,325],[1400,350],[1400,375],[1400,400],[1400,425],[1400,450],[1400,475],[1400,500],[1400,525],[1400,550],[1400,575],[1400,600],[1400,625],[1400,650],[1400,675],[1400,700],[1400,725],[1425,25],[1425,50],[1425,75],[1425,100],[1425,125],[1425,150],[1425,175],[1425,200],[1425,225],[1425,250],[1425,275],[1425,300],[1425,325],[1425,350],[1425,375],[1425,400],[1425,425],[1425,450],[1425,475],[1425,500],[1425,525],[1425,550],[1425,575],[1425,600],[1425,625],[1425,650],[1425,675],[1425,700],[1425,725],[1450,25],[1450,50],[1450,75],[1450,100],[1450,125],[1450,150],[1450,175],[1450,200],[1450,225],[1450,250],[1450,275],[1450,300],[1450,325],[1450,350],[1450,375],[1450,400],[1450,425],[1450,450],[1450,475],[1450,500],[1450,525],[1450,550],[1450,575],[1450,600],[1450,625],[1450,650],[1450,675],[1450,700],[1450,725],[1475,25],[1475,50],[1475,75],[1475,100],[1475,125],[1475,150],[1475,175],[1475,200],[1475,225],[1475,250],[1475,275],[1475,300],[1475,325],[1475,350],[1475,375],[1475,400],[1475,425],[1475,450],[1475,475],[1475,500],[1475,525],[1475,550],[1475,575],[1475,600],[1475,625],[1475,650],[1475,675],[1475,700],[1475,725],[1500,25],[1500,50],[1500,75],[1500,100],[1500,125],[1500,150],[1500,175],[1500,200],[1500,225],[1500,250],[1500,275],[1500,300],[1500,325],[1500,350],[1500,375],[1500,400],[1500,425],[1500,450],[1500,475],[1500,500],[1500,525],[1500,550],[1500,575],[1500,600],[1500,625],[1500,650],[1500,675],[1500,700],[1500,725],[1525,25],[1525,50],[1525,75],[1525,100],[1525,125],[1525,150],[1525,175],[1525,200],[1525,225],[1525,250],[1525,275],[1525,300],[1525,325],[1525,350],[1525,375],[1525,400],[1525,425],[1525,450],[1525,475],[1525,500],[1525,525],[1525,550],[1525,575],[1525,600],[1525,625],[1525,650],[1525,675],[1525,700],[1525,725],[1550,25],[1550,50],[1550,75],[1550,100],[1550,125],[1550,150],[1550,175],[1550,200],[1550,225],[1550,250],[1550,275],[1550,300],[1550,325],[1550,350],[1550,375],[1550,400],[1550,425],[1550,450],[1550,475],[1550,500],[1550,525],[1550,550],[1550,575],[1550,600],[1550,625],[1550,650],[1550,675],[1550,700],[1550,725],[1575,25],[1575,50],[1575,75],[1575,100],[1575,125],[1575,150],[1575,175],[1575,200],[1575,225],[1575,250],[1575,275],[1575,300],[1575,325],[1575,350],[1575,375],[1575,400],[1575,425],[1575,450],[1575,475],[1575,500],[1575,525],[1575,550],[1575,575],[1575,600],[1575,625],[1575,650],[1575,675],[1575,700],[1575,725],[1600,25],[1600,50],[1600,75],[1600,100],[1600,125],[1600,150],[1600,175],[1600,200],[1600,225],[1600,250],[1600,275],[1600,300],[1600,325],[1600,350],[1600,375],[1600,400],[1600,425],[1600,450],[1600,475],[1600,500],[1600,525],[1600,550],[1600,575],[1600,600],[1600,625],[1600,650],[1600,675],[1600,700],[1600,725],[1625,25],[1625,50],[1625,75],[1625,100],[1625,125],[1625,150],[1625,175],[1625,200],[1625,225],[1625,250],[1625,275],[1625,300],[1625,325],[1625,350],[1625,375],[1625,400],[1625,425],[1625,450],[1625,475],[1625,500],[1625,525],[1625,550],[1625,575],[1625,600],[1625,625],[1625,650],[1625,675],[1625,700],[1625,725],[1650,25],[1650,50],[1650,75],[1650,100],[1650,125],[1650,150],[1650,175],[1650,200],[1650,225],[1650,250],[1650,275],[1650,300],[1650,325],[1650,350],[1650,375],[1650,400],[1650,425],[1650,450],[1650,475],[1650,500],[1650,525],[1650,550],[1650,575],[1650,600],[1650,625],[1650,650],[1650,675],[1650,700],[1650,725],[1675,25],[1675,50],[1675,75],[1675,100],[1675,125],[1675,150],[1675,175],[1675,200],[1675,225],[1675,250],[1675,275],[1675,300],[1675,325],[1675,350],[1675,375],[1675,400],[1675,425],[1675,450],[1675,475],[1675,500],[1675,525],[1675,550],[1675,575],[1675,600],[1675,625],[1675,650],[1675,675],[1675,700],[1675,725],[1700,25],[1700,50],[1700,75],[1700,100],[1700,125],[1700,150],[1700,175],[1700,200],[1700,225],[1700,250],[1700,275],[1700,300],[1700,325],[1700,350],[1700,375],[1700,400],[1700,425],[1700,450],[1700,475],[1700,500],[1700,525],[1700,550],[1700,575],[1700,600],[1700,625],[1700,650],[1700,675],[1700,700],[1700,725],[1725,25],[1725,50],[1725,75],[1725,100],[1725,125],[1725,150],[1725,175],[1725,200],[1725,225],[1725,250],[1725,275],[1725,300],[1725,325],[1725,350],[1725,375],[1725,400],[1725,425],[1725,450],[1725,475],[1725,500],[1725,525],[1725,550],[1725,575],[1725,600],[1725,625],[1725,650],[1725,675],[1725,700],[1725,725],[1750,25],[1750,50],[1750,75],[1750,100],[1750,125],[1750,150],[1750,175],[1750,200],[1750,225],[1750,250],[1750,275],[1750,300],[1750,325],[1750,350],[1750,375],[1750,400],[1750,425],[1750,450],[1750,475],[1750,500],[1750,525],[1750,550],[1750,575],[1750,600],[1750,625],[1750,650],[1750,675],[1750,700],[1750,725],[1775,25],[1775,50],[1775,75],[1775,100],[1775,125],[1775,150],[1775,175],[1775,200],[1775,225],[1775,250],[1775,275],[1775,300],[1775,325],[1775,350],[1775,375],[1775,400],[1775,425],[1775,450],[1775,475],[1775,500],[1775,525],[1775,550],[1775,575],[1775,600],[1775,625],[1775,650],[1775,675],[1775,700],[1775,725],[1800,25],[1800,50],[1800,75],[1800,100],[1800,125],[1800,150],[1800,175],[1800,200],[1800,225],[1800,250],[1800,275],[1800,300],[1800,325],[1800,350],[1800,375],[1800,400],[1800,425],[1800,450],[1800,475],[1800,500],[1800,525],[1800,550],[1800,575],[1800,600],[1800,625],[1800,650],[1800,675],[1800,700],[1800,725],[1825,25],[1825,50],[1825,75],[1825,100],[1825,125],[1825,150],[1825,175],[1825,200],[1825,225],[1825,250],[1825,275],[1825,300],[1825,325],[1825,350],[1825,375],[1825,400],[1825,425],[1825,450],[1825,475],[1825,500],[1825,525],[1825,550],[1825,575],[1825,600],[1825,625],[1825,650],[1825,675],[1825,700],[1825,725],[1850,25],[1850,50],[1850,75],[1850,100],[1850,125],[1850,150],[1850,175],[1850,200],[1850,225],[1850,250],[1850,275],[1850,300],[1850,325],[1850,350],[1850,375],[1850,400],[1850,425],[1850,450],[1850,475],[1850,500],[1850,525],[1850,550],[1850,575],[1850,600],[1850,625],[1850,650],[1850,675],[1850,700],[1850,725],[1875,25],[1875,50],[1875,75],[1875,100],[1875,125],[1875,150],[1875,175],[1875,200],[1875,225],[1875,250],[1875,275],[1875,300],[1875,325],[1875,350],[1875,375],[1875,400],[1875,425],[1875,450],[1875,475],[1875,500],[1875,525],[1875,550],[1875,575],[1875,600],[1875,625],[1875,650],[1875,675],[1875,700],[1875,725],[1900,25],[1900,50],[1900,75],[1900,100],[1900,125],[1900,150],[1900,175],[1900,200],[1900,225],[1900,250],[1900,275],[1900,300],[1900,325],[1900,350],[1900,375],[1900,400],[1900,425],[1900,450],[1900,475],[1900,500],[1900,525],[1900,550],[1900,575],[1900,600],[1900,625],[1900,650],[1900,675],[1900,700],[1900,725],[1925,25],[1925,50],[1925,75],[1925,100],[1925,125],[1925,150],[1925,175],[1925,200],[1925,225],[1925,250],[1925,275],[1925,300],[1925,325],[1925,350],[1925,375],[1925,400],[1925,425],[1925,450],[1925,475],[1925,500],[1925,525],[1925,550],[1925,575],[1925,600],[1925,625],[1925,650],[1925,675],[1925,700],[1925,725],[1950,25],[1950,50],[1950,75],[1950,100],[1950,125],[1950,150],[1950,175],[1950,200],[1950,225],[1950,250],[1950,275],[1950,300],[1950,325],[1950,350],[1950,375],[1950,400],[1950,425],[1950,450],[1950,475],[1950,500],[1950,525],[1950,550],[1950,575],[1950,600],[1950,625],[1950,650],[1950,675],[1950,700],[1950,725],[1975,25],[1975,50],[1975,75],[1975,100],[1975,125],[1975,150],[1975,175],[1975,200],[1975,225],[1975,250],[1975,275],[1975,300],[1975,325],[1975,350],[1975,375],[1975,400],[1975,425],[1975,450],[1975,475],[1975,500],[1975,525],[1975,550],[1975,575],[1975,600],[1975,625],[1975,650],[1975,675],[1975,700],[1975,725],[2e3,25],[2e3,50],[2e3,75],[2e3,100],[2e3,125],[2e3,150],[2e3,175],[2e3,200],[2e3,225],[2e3,250],[2e3,275],[2e3,300],[2e3,325],[2e3,350],[2e3,375],[2e3,400],[2e3,425],[2e3,450],[2e3,475],[2e3,500],[2e3,525],[2e3,550],[2e3,575],[2e3,600],[2e3,625],[2e3,650],[2e3,675],[2e3,700],[2e3,725],[2025,25],[2025,50],[2025,75],[2025,100],[2025,125],[2025,150],[2025,175],[2025,200],[2025,225],[2025,250],[2025,275],[2025,300],[2025,325],[2025,350],[2025,375],[2025,400],[2025,425],[2025,450],[2025,475],[2025,500],[2025,525],[2025,550],[2025,575],[2025,600],[2025,625],[2025,650],[2025,675],[2025,700],[2025,725],[2050,25],[2050,50],[2050,75],[2050,100],[2050,125],[2050,150],[2050,175],[2050,200],[2050,225],[2050,250],[2050,275],[2050,300],[2050,325],[2050,350],[2050,375],[2050,400],[2050,425],[2050,450],[2050,475],[2050,500],[2050,525],[2050,550],[2050,575],[2050,600],[2050,625],[2050,650],[2050,675],[2050,700],[2050,725],[2075,25],[2075,50],[2075,75],[2075,100],[2075,125],[2075,150],[2075,175],[2075,200],[2075,225],[2075,250],[2075,275],[2075,300],[2075,325],[2075,350],[2075,375],[2075,400],[2075,425],[2075,450],[2075,475],[2075,500],[2075,525],[2075,550],[2075,575],[2075,600],[2075,625],[2075,650],[2075,675],[2075,700],[2075,725],[2100,25],[2100,50],[2100,75],[2100,100],[2100,125],[2100,150],[2100,175],[2100,200],[2100,225],[2100,250],[2100,275],[2100,300],[2100,325],[2100,350],[2100,375],[2100,400],[2100,425],[2100,450],[2100,475],[2100,500],[2100,525],[2100,550],[2100,575],[2100,600],[2100,625],[2100,650],[2100,675],[2100,700],[2100,725],[2125,25],[2125,50],[2125,75],[2125,100],[2125,125],[2125,150],[2125,175],[2125,200],[2125,225],[2125,250],[2125,275],[2125,300],[2125,325],[2125,350],[2125,375],[2125,400],[2125,425],[2125,450],[2125,475],[2125,500],[2125,525],[2125,550],[2125,575],[2125,600],[2125,625],[2125,650],[2125,675],[2125,700],[2125,725],[2150,25],[2150,50],[2150,75],[2150,100],[2150,125],[2150,150],[2150,175],[2150,200],[2150,225],[2150,250],[2150,275],[2150,300],[2150,325],[2150,350],[2150,375],[2150,400],[2150,425],[2150,450],[2150,475],[2150,500],[2150,525],[2150,550],[2150,575],[2150,600],[2150,625],[2150,650],[2150,675],[2150,700],[2150,725],[2175,25],[2175,50],[2175,75],[2175,100],[2175,125],[2175,150],[2175,175],[2175,200],[2175,225],[2175,250],[2175,275],[2175,300],[2175,325],[2175,350],[2175,375],[2175,400],[2175,425],[2175,450],[2175,475],[2175,500],[2175,525],[2175,550],[2175,575],[2175,600],[2175,625],[2175,650],[2175,675],[2175,700],[2175,725],[2200,25],[2200,50],[2200,75],[2200,100],[2200,125],[2200,150],[2200,175],[2200,200],[2200,225],[2200,250],[2200,275],[2200,300],[2200,325],[2200,350],[2200,375],[2200,400],[2200,425],[2200,450],[2200,475],[2200,500],[2200,525],[2200,550],[2200,575],[2200,600],[2200,625],[2200,650],[2200,675],[2200,700],[2200,725],[2225,25],[2225,50],[2225,75],[2225,100],[2225,125],[2225,150],[2225,175],[2225,200],[2225,225],[2225,250],[2225,275],[2225,300],[2225,325],[2225,350],[2225,375],[2225,400],[2225,425],[2225,450],[2225,475],[2225,500],[2225,525],[2225,550],[2225,575],[2225,600],[2225,625],[2225,650],[2225,675],[2225,700],[2225,725],[2250,25],[2250,50],[2250,75],[2250,100],[2250,125],[2250,150],[2250,175],[2250,200],[2250,225],[2250,250],[2250,275],[2250,300],[2250,325],[2250,350],[2250,375],[2250,400],[2250,425],[2250,450],[2250,475],[2250,500],[2250,525],[2250,550],[2250,575],[2250,600],[2250,625],[2250,650],[2250,675],[2250,700],[2250,725],[2275,25],[2275,50],[2275,75],[2275,100],[2275,125],[2275,150],[2275,175],[2275,200],[2275,225],[2275,250],[2275,275],[2275,300],[2275,325],[2275,350],[2275,375],[2275,400],[2275,425],[2275,450],[2275,475],[2275,500],[2275,525],[2275,550],[2275,575],[2275,600],[2275,625],[2275,650],[2275,675],[2275,700],[2275,725],[2300,25],[2300,50],[2300,75],[2300,100],[2300,125],[2300,150],[2300,175],[2300,200],[2300,225],[2300,250],[2300,275],[2300,300],[2300,325],[2300,350],[2300,375],[2300,400],[2300,425],[2300,450],[2300,475],[2300,500],[2300,525],[2300,550],[2300,575],[2300,600],[2300,625],[2300,650],[2300,675],[2300,700],[2300,725],[2325,25],[2325,50],[2325,75],[2325,100],[2325,125],[2325,150],[2325,175],[2325,200],[2325,225],[2325,250],[2325,275],[2325,300],[2325,325],[2325,350],[2325,375],[2325,400],[2325,425],[2325,450],[2325,475],[2325,500],[2325,525],[2325,550],[2325,575],[2325,600],[2325,625],[2325,650],[2325,675],[2325,700],[2325,725]]},{node:"TABLE",m:[[1,0,0,0],[0,1,0,740],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[2340,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[675,600],[675,625],[675,650],[675,675],[675,700],[675,725],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[700,600],[700,625],[700,650],[700,675],[700,700],[700,725],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[725,600],[725,625],[725,650],[725,675],[725,700],[725,725],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[750,600],[750,625],[750,650],[750,675],[750,700],[750,725],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[775,600],[775,625],[775,650],[775,675],[775,700],[775,725],[800,25],[800,50],[800,75],[800,100],[800,125],[800,150],[800,175],[800,200],[800,225],[800,250],[800,275],[800,300],[800,325],[800,350],[800,375],[800,400],[800,425],[800,450],[800,475],[800,500],[800,525],[800,550],[800,575],[800,600],[800,625],[800,650],[800,675],[800,700],[800,725],[825,25],[825,50],[825,75],[825,100],[825,125],[825,150],[825,175],[825,200],[825,225],[825,250],[825,275],[825,300],[825,325],[825,350],[825,375],[825,400],[825,425],[825,450],[825,475],[825,500],[825,525],[825,550],[825,575],[825,600],[825,625],[825,650],[825,675],[825,700],[825,725],[850,25],[850,50],[850,75],[850,100],[850,125],[850,150],[850,175],[850,200],[850,225],[850,250],[850,275],[850,300],[850,325],[850,350],[850,375],[850,400],[850,425],[850,450],[850,475],[850,500],[850,525],[850,550],[850,575],[850,600],[850,625],[850,650],[850,675],[850,700],[850,725],[875,25],[875,50],[875,75],[875,100],[875,125],[875,150],[875,175],[875,200],[875,225],[875,250],[875,275],[875,300],[875,325],[875,350],[875,375],[875,400],[875,425],[875,450],[875,475],[875,500],[875,525],[875,550],[875,575],[875,600],[875,625],[875,650],[875,675],[875,700],[875,725],[900,25],[900,50],[900,75],[900,100],[900,125],[900,150],[900,175],[900,200],[900,225],[900,250],[900,275],[900,300],[900,325],[900,350],[900,375],[900,400],[900,425],[900,450],[900,475],[900,500],[900,525],[900,550],[900,575],[900,600],[900,625],[900,650],[900,675],[900,700],[900,725],[925,25],[925,50],[925,75],[925,100],[925,125],[925,150],[925,175],[925,200],[925,225],[925,250],[925,275],[925,300],[925,325],[925,350],[925,375],[925,400],[925,425],[925,450],[925,475],[925,500],[925,525],[925,550],[925,575],[925,600],[925,625],[925,650],[925,675],[925,700],[925,725],[950,25],[950,50],[950,75],[950,100],[950,125],[950,150],[950,175],[950,200],[950,225],[950,250],[950,275],[950,300],[950,325],[950,350],[950,375],[950,400],[950,425],[950,450],[950,475],[950,500],[950,525],[950,550],[950,575],[950,600],[950,625],[950,650],[950,675],[950,700],[950,725],[975,25],[975,50],[975,75],[975,100],[975,125],[975,150],[975,175],[975,200],[975,225],[975,250],[975,275],[975,300],[975,325],[975,350],[975,375],[975,400],[975,425],[975,450],[975,475],[975,500],[975,525],[975,550],[975,575],[975,600],[975,625],[975,650],[975,675],[975,700],[975,725],[1e3,25],[1e3,50],[1e3,75],[1e3,100],[1e3,125],[1e3,150],[1e3,175],[1e3,200],[1e3,225],[1e3,250],[1e3,275],[1e3,300],[1e3,325],[1e3,350],[1e3,375],[1e3,400],[1e3,425],[1e3,450],[1e3,475],[1e3,500],[1e3,525],[1e3,550],[1e3,575],[1e3,600],[1e3,625],[1e3,650],[1e3,675],[1e3,700],[1e3,725],[1025,25],[1025,50],[1025,75],[1025,100],[1025,125],[1025,150],[1025,175],[1025,200],[1025,225],[1025,250],[1025,275],[1025,300],[1025,325],[1025,350],[1025,375],[1025,400],[1025,425],[1025,450],[1025,475],[1025,500],[1025,525],[1025,550],[1025,575],[1025,600],[1025,625],[1025,650],[1025,675],[1025,700],[1025,725],[1050,25],[1050,50],[1050,75],[1050,100],[1050,125],[1050,150],[1050,175],[1050,200],[1050,225],[1050,250],[1050,275],[1050,300],[1050,325],[1050,350],[1050,375],[1050,400],[1050,425],[1050,450],[1050,475],[1050,500],[1050,525],[1050,550],[1050,575],[1050,600],[1050,625],[1050,650],[1050,675],[1050,700],[1050,725],[1075,25],[1075,50],[1075,75],[1075,100],[1075,125],[1075,150],[1075,175],[1075,200],[1075,225],[1075,250],[1075,275],[1075,300],[1075,325],[1075,350],[1075,375],[1075,400],[1075,425],[1075,450],[1075,475],[1075,500],[1075,525],[1075,550],[1075,575],[1075,600],[1075,625],[1075,650],[1075,675],[1075,700],[1075,725],[1100,25],[1100,50],[1100,75],[1100,100],[1100,125],[1100,150],[1100,175],[1100,200],[1100,225],[1100,250],[1100,275],[1100,300],[1100,325],[1100,350],[1100,375],[1100,400],[1100,425],[1100,450],[1100,475],[1100,500],[1100,525],[1100,550],[1100,575],[1100,600],[1100,625],[1100,650],[1100,675],[1100,700],[1100,725],[1125,25],[1125,50],[1125,75],[1125,100],[1125,125],[1125,150],[1125,175],[1125,200],[1125,225],[1125,250],[1125,275],[1125,300],[1125,325],[1125,350],[1125,375],[1125,400],[1125,425],[1125,450],[1125,475],[1125,500],[1125,525],[1125,550],[1125,575],[1125,600],[1125,625],[1125,650],[1125,675],[1125,700],[1125,725],[1150,25],[1150,50],[1150,75],[1150,100],[1150,125],[1150,150],[1150,175],[1150,200],[1150,225],[1150,250],[1150,275],[1150,300],[1150,325],[1150,350],[1150,375],[1150,400],[1150,425],[1150,450],[1150,475],[1150,500],[1150,525],[1150,550],[1150,575],[1150,600],[1150,625],[1150,650],[1150,675],[1150,700],[1150,725],[1175,25],[1175,50],[1175,75],[1175,100],[1175,125],[1175,150],[1175,175],[1175,200],[1175,225],[1175,250],[1175,275],[1175,300],[1175,325],[1175,350],[1175,375],[1175,400],[1175,425],[1175,450],[1175,475],[1175,500],[1175,525],[1175,550],[1175,575],[1175,600],[1175,625],[1175,650],[1175,675],[1175,700],[1175,725],[1200,25],[1200,50],[1200,75],[1200,100],[1200,125],[1200,150],[1200,175],[1200,200],[1200,225],[1200,250],[1200,275],[1200,300],[1200,325],[1200,350],[1200,375],[1200,400],[1200,425],[1200,450],[1200,475],[1200,500],[1200,525],[1200,550],[1200,575],[1200,600],[1200,625],[1200,650],[1200,675],[1200,700],[1200,725],[1225,25],[1225,50],[1225,75],[1225,100],[1225,125],[1225,150],[1225,175],[1225,200],[1225,225],[1225,250],[1225,275],[1225,300],[1225,325],[1225,350],[1225,375],[1225,400],[1225,425],[1225,450],[1225,475],[1225,500],[1225,525],[1225,550],[1225,575],[1225,600],[1225,625],[1225,650],[1225,675],[1225,700],[1225,725],[1250,25],[1250,50],[1250,75],[1250,100],[1250,125],[1250,150],[1250,175],[1250,200],[1250,225],[1250,250],[1250,275],[1250,300],[1250,325],[1250,350],[1250,375],[1250,400],[1250,425],[1250,450],[1250,475],[1250,500],[1250,525],[1250,550],[1250,575],[1250,600],[1250,625],[1250,650],[1250,675],[1250,700],[1250,725],[1275,25],[1275,50],[1275,75],[1275,100],[1275,125],[1275,150],[1275,175],[1275,200],[1275,225],[1275,250],[1275,275],[1275,300],[1275,325],[1275,350],[1275,375],[1275,400],[1275,425],[1275,450],[1275,475],[1275,500],[1275,525],[1275,550],[1275,575],[1275,600],[1275,625],[1275,650],[1275,675],[1275,700],[1275,725],[1300,25],[1300,50],[1300,75],[1300,100],[1300,125],[1300,150],[1300,175],[1300,200],[1300,225],[1300,250],[1300,275],[1300,300],[1300,325],[1300,350],[1300,375],[1300,400],[1300,425],[1300,450],[1300,475],[1300,500],[1300,525],[1300,550],[1300,575],[1300,600],[1300,625],[1300,650],[1300,675],[1300,700],[1300,725],[1325,25],[1325,50],[1325,75],[1325,100],[1325,125],[1325,150],[1325,175],[1325,200],[1325,225],[1325,250],[1325,275],[1325,300],[1325,325],[1325,350],[1325,375],[1325,400],[1325,425],[1325,450],[1325,475],[1325,500],[1325,525],[1325,550],[1325,575],[1325,600],[1325,625],[1325,650],[1325,675],[1325,700],[1325,725],[1350,25],[1350,50],[1350,75],[1350,100],[1350,125],[1350,150],[1350,175],[1350,200],[1350,225],[1350,250],[1350,275],[1350,300],[1350,325],[1350,350],[1350,375],[1350,400],[1350,425],[1350,450],[1350,475],[1350,500],[1350,525],[1350,550],[1350,575],[1350,600],[1350,625],[1350,650],[1350,675],[1350,700],[1350,725],[1375,25],[1375,50],[1375,75],[1375,100],[1375,125],[1375,150],[1375,175],[1375,200],[1375,225],[1375,250],[1375,275],[1375,300],[1375,325],[1375,350],[1375,375],[1375,400],[1375,425],[1375,450],[1375,475],[1375,500],[1375,525],[1375,550],[1375,575],[1375,600],[1375,625],[1375,650],[1375,675],[1375,700],[1375,725],[1400,25],[1400,50],[1400,75],[1400,100],[1400,125],[1400,150],[1400,175],[1400,200],[1400,225],[1400,250],[1400,275],[1400,300],[1400,325],[1400,350],[1400,375],[1400,400],[1400,425],[1400,450],[1400,475],[1400,500],[1400,525],[1400,550],[1400,575],[1400,600],[1400,625],[1400,650],[1400,675],[1400,700],[1400,725],[1425,25],[1425,50],[1425,75],[1425,100],[1425,125],[1425,150],[1425,175],[1425,200],[1425,225],[1425,250],[1425,275],[1425,300],[1425,325],[1425,350],[1425,375],[1425,400],[1425,425],[1425,450],[1425,475],[1425,500],[1425,525],[1425,550],[1425,575],[1425,600],[1425,625],[1425,650],[1425,675],[1425,700],[1425,725],[1450,25],[1450,50],[1450,75],[1450,100],[1450,125],[1450,150],[1450,175],[1450,200],[1450,225],[1450,250],[1450,275],[1450,300],[1450,325],[1450,350],[1450,375],[1450,400],[1450,425],[1450,450],[1450,475],[1450,500],[1450,525],[1450,550],[1450,575],[1450,600],[1450,625],[1450,650],[1450,675],[1450,700],[1450,725],[1475,25],[1475,50],[1475,75],[1475,100],[1475,125],[1475,150],[1475,175],[1475,200],[1475,225],[1475,250],[1475,275],[1475,300],[1475,325],[1475,350],[1475,375],[1475,400],[1475,425],[1475,450],[1475,475],[1475,500],[1475,525],[1475,550],[1475,575],[1475,600],[1475,625],[1475,650],[1475,675],[1475,700],[1475,725],[1500,25],[1500,50],[1500,75],[1500,100],[1500,125],[1500,150],[1500,175],[1500,200],[1500,225],[1500,250],[1500,275],[1500,300],[1500,325],[1500,350],[1500,375],[1500,400],[1500,425],[1500,450],[1500,475],[1500,500],[1500,525],[1500,550],[1500,575],[1500,600],[1500,625],[1500,650],[1500,675],[1500,700],[1500,725],[1525,25],[1525,50],[1525,75],[1525,100],[1525,125],[1525,150],[1525,175],[1525,200],[1525,225],[1525,250],[1525,275],[1525,300],[1525,325],[1525,350],[1525,375],[1525,400],[1525,425],[1525,450],[1525,475],[1525,500],[1525,525],[1525,550],[1525,575],[1525,600],[1525,625],[1525,650],[1525,675],[1525,700],[1525,725],[1550,25],[1550,50],[1550,75],[1550,100],[1550,125],[1550,150],[1550,175],[1550,200],[1550,225],[1550,250],[1550,275],[1550,300],[1550,325],[1550,350],[1550,375],[1550,400],[1550,425],[1550,450],[1550,475],[1550,500],[1550,525],[1550,550],[1550,575],[1550,600],[1550,625],[1550,650],[1550,675],[1550,700],[1550,725],[1575,25],[1575,50],[1575,75],[1575,100],[1575,125],[1575,150],[1575,175],[1575,200],[1575,225],[1575,250],[1575,275],[1575,300],[1575,325],[1575,350],[1575,375],[1575,400],[1575,425],[1575,450],[1575,475],[1575,500],[1575,525],[1575,550],[1575,575],[1575,600],[1575,625],[1575,650],[1575,675],[1575,700],[1575,725],[1600,25],[1600,50],[1600,75],[1600,100],[1600,125],[1600,150],[1600,175],[1600,200],[1600,225],[1600,250],[1600,275],[1600,300],[1600,325],[1600,350],[1600,375],[1600,400],[1600,425],[1600,450],[1600,475],[1600,500],[1600,525],[1600,550],[1600,575],[1600,600],[1600,625],[1600,650],[1600,675],[1600,700],[1600,725],[1625,25],[1625,50],[1625,75],[1625,100],[1625,125],[1625,150],[1625,175],[1625,200],[1625,225],[1625,250],[1625,275],[1625,300],[1625,325],[1625,350],[1625,375],[1625,400],[1625,425],[1625,450],[1625,475],[1625,500],[1625,525],[1625,550],[1625,575],[1625,600],[1625,625],[1625,650],[1625,675],[1625,700],[1625,725],[1650,25],[1650,50],[1650,75],[1650,100],[1650,125],[1650,150],[1650,175],[1650,200],[1650,225],[1650,250],[1650,275],[1650,300],[1650,325],[1650,350],[1650,375],[1650,400],[1650,425],[1650,450],[1650,475],[1650,500],[1650,525],[1650,550],[1650,575],[1650,600],[1650,625],[1650,650],[1650,675],[1650,700],[1650,725],[1675,25],[1675,50],[1675,75],[1675,100],[1675,125],[1675,150],[1675,175],[1675,200],[1675,225],[1675,250],[1675,275],[1675,300],[1675,325],[1675,350],[1675,375],[1675,400],[1675,425],[1675,450],[1675,475],[1675,500],[1675,525],[1675,550],[1675,575],[1675,600],[1675,625],[1675,650],[1675,675],[1675,700],[1675,725],[1700,25],[1700,50],[1700,75],[1700,100],[1700,125],[1700,150],[1700,175],[1700,200],[1700,225],[1700,250],[1700,275],[1700,300],[1700,325],[1700,350],[1700,375],[1700,400],[1700,425],[1700,450],[1700,475],[1700,500],[1700,525],[1700,550],[1700,575],[1700,600],[1700,625],[1700,650],[1700,675],[1700,700],[1700,725],[1725,25],[1725,50],[1725,75],[1725,100],[1725,125],[1725,150],[1725,175],[1725,200],[1725,225],[1725,250],[1725,275],[1725,300],[1725,325],[1725,350],[1725,375],[1725,400],[1725,425],[1725,450],[1725,475],[1725,500],[1725,525],[1725,550],[1725,575],[1725,600],[1725,625],[1725,650],[1725,675],[1725,700],[1725,725],[1750,25],[1750,50],[1750,75],[1750,100],[1750,125],[1750,150],[1750,175],[1750,200],[1750,225],[1750,250],[1750,275],[1750,300],[1750,325],[1750,350],[1750,375],[1750,400],[1750,425],[1750,450],[1750,475],[1750,500],[1750,525],[1750,550],[1750,575],[1750,600],[1750,625],[1750,650],[1750,675],[1750,700],[1750,725],[1775,25],[1775,50],[1775,75],[1775,100],[1775,125],[1775,150],[1775,175],[1775,200],[1775,225],[1775,250],[1775,275],[1775,300],[1775,325],[1775,350],[1775,375],[1775,400],[1775,425],[1775,450],[1775,475],[1775,500],[1775,525],[1775,550],[1775,575],[1775,600],[1775,625],[1775,650],[1775,675],[1775,700],[1775,725],[1800,25],[1800,50],[1800,75],[1800,100],[1800,125],[1800,150],[1800,175],[1800,200],[1800,225],[1800,250],[1800,275],[1800,300],[1800,325],[1800,350],[1800,375],[1800,400],[1800,425],[1800,450],[1800,475],[1800,500],[1800,525],[1800,550],[1800,575],[1800,600],[1800,625],[1800,650],[1800,675],[1800,700],[1800,725],[1825,25],[1825,50],[1825,75],[1825,100],[1825,125],[1825,150],[1825,175],[1825,200],[1825,225],[1825,250],[1825,275],[1825,300],[1825,325],[1825,350],[1825,375],[1825,400],[1825,425],[1825,450],[1825,475],[1825,500],[1825,525],[1825,550],[1825,575],[1825,600],[1825,625],[1825,650],[1825,675],[1825,700],[1825,725],[1850,25],[1850,50],[1850,75],[1850,100],[1850,125],[1850,150],[1850,175],[1850,200],[1850,225],[1850,250],[1850,275],[1850,300],[1850,325],[1850,350],[1850,375],[1850,400],[1850,425],[1850,450],[1850,475],[1850,500],[1850,525],[1850,550],[1850,575],[1850,600],[1850,625],[1850,650],[1850,675],[1850,700],[1850,725],[1875,25],[1875,50],[1875,75],[1875,100],[1875,125],[1875,150],[1875,175],[1875,200],[1875,225],[1875,250],[1875,275],[1875,300],[1875,325],[1875,350],[1875,375],[1875,400],[1875,425],[1875,450],[1875,475],[1875,500],[1875,525],[1875,550],[1875,575],[1875,600],[1875,625],[1875,650],[1875,675],[1875,700],[1875,725],[1900,25],[1900,50],[1900,75],[1900,100],[1900,125],[1900,150],[1900,175],[1900,200],[1900,225],[1900,250],[1900,275],[1900,300],[1900,325],[1900,350],[1900,375],[1900,400],[1900,425],[1900,450],[1900,475],[1900,500],[1900,525],[1900,550],[1900,575],[1900,600],[1900,625],[1900,650],[1900,675],[1900,700],[1900,725],[1925,25],[1925,50],[1925,75],[1925,100],[1925,125],[1925,150],[1925,175],[1925,200],[1925,225],[1925,250],[1925,275],[1925,300],[1925,325],[1925,350],[1925,375],[1925,400],[1925,425],[1925,450],[1925,475],[1925,500],[1925,525],[1925,550],[1925,575],[1925,600],[1925,625],[1925,650],[1925,675],[1925,700],[1925,725],[1950,25],[1950,50],[1950,75],[1950,100],[1950,125],[1950,150],[1950,175],[1950,200],[1950,225],[1950,250],[1950,275],[1950,300],[1950,325],[1950,350],[1950,375],[1950,400],[1950,425],[1950,450],[1950,475],[1950,500],[1950,525],[1950,550],[1950,575],[1950,600],[1950,625],[1950,650],[1950,675],[1950,700],[1950,725],[1975,25],[1975,50],[1975,75],[1975,100],[1975,125],[1975,150],[1975,175],[1975,200],[1975,225],[1975,250],[1975,275],[1975,300],[1975,325],[1975,350],[1975,375],[1975,400],[1975,425],[1975,450],[1975,475],[1975,500],[1975,525],[1975,550],[1975,575],[1975,600],[1975,625],[1975,650],[1975,675],[1975,700],[1975,725],[2e3,25],[2e3,50],[2e3,75],[2e3,100],[2e3,125],[2e3,150],[2e3,175],[2e3,200],[2e3,225],[2e3,250],[2e3,275],[2e3,300],[2e3,325],[2e3,350],[2e3,375],[2e3,400],[2e3,425],[2e3,450],[2e3,475],[2e3,500],[2e3,525],[2e3,550],[2e3,575],[2e3,600],[2e3,625],[2e3,650],[2e3,675],[2e3,700],[2e3,725],[2025,25],[2025,50],[2025,75],[2025,100],[2025,125],[2025,150],[2025,175],[2025,200],[2025,225],[2025,250],[2025,275],[2025,300],[2025,325],[2025,350],[2025,375],[2025,400],[2025,425],[2025,450],[2025,475],[2025,500],[2025,525],[2025,550],[2025,575],[2025,600],[2025,625],[2025,650],[2025,675],[2025,700],[2025,725],[2050,25],[2050,50],[2050,75],[2050,100],[2050,125],[2050,150],[2050,175],[2050,200],[2050,225],[2050,250],[2050,275],[2050,300],[2050,325],[2050,350],[2050,375],[2050,400],[2050,425],[2050,450],[2050,475],[2050,500],[2050,525],[2050,550],[2050,575],[2050,600],[2050,625],[2050,650],[2050,675],[2050,700],[2050,725],[2075,25],[2075,50],[2075,75],[2075,100],[2075,125],[2075,150],[2075,175],[2075,200],[2075,225],[2075,250],[2075,275],[2075,300],[2075,325],[2075,350],[2075,375],[2075,400],[2075,425],[2075,450],[2075,475],[2075,500],[2075,525],[2075,550],[2075,575],[2075,600],[2075,625],[2075,650],[2075,675],[2075,700],[2075,725],[2100,25],[2100,50],[2100,75],[2100,100],[2100,125],[2100,150],[2100,175],[2100,200],[2100,225],[2100,250],[2100,275],[2100,300],[2100,325],[2100,350],[2100,375],[2100,400],[2100,425],[2100,450],[2100,475],[2100,500],[2100,525],[2100,550],[2100,575],[2100,600],[2100,625],[2100,650],[2100,675],[2100,700],[2100,725],[2125,25],[2125,50],[2125,75],[2125,100],[2125,125],[2125,150],[2125,175],[2125,200],[2125,225],[2125,250],[2125,275],[2125,300],[2125,325],[2125,350],[2125,375],[2125,400],[2125,425],[2125,450],[2125,475],[2125,500],[2125,525],[2125,550],[2125,575],[2125,600],[2125,625],[2125,650],[2125,675],[2125,700],[2125,725],[2150,25],[2150,50],[2150,75],[2150,100],[2150,125],[2150,150],[2150,175],[2150,200],[2150,225],[2150,250],[2150,275],[2150,300],[2150,325],[2150,350],[2150,375],[2150,400],[2150,425],[2150,450],[2150,475],[2150,500],[2150,525],[2150,550],[2150,575],[2150,600],[2150,625],[2150,650],[2150,675],[2150,700],[2150,725],[2175,25],[2175,50],[2175,75],[2175,100],[2175,125],[2175,150],[2175,175],[2175,200],[2175,225],[2175,250],[2175,275],[2175,300],[2175,325],[2175,350],[2175,375],[2175,400],[2175,425],[2175,450],[2175,475],[2175,500],[2175,525],[2175,550],[2175,575],[2175,600],[2175,625],[2175,650],[2175,675],[2175,700],[2175,725],[2200,25],[2200,50],[2200,75],[2200,100],[2200,125],[2200,150],[2200,175],[2200,200],[2200,225],[2200,250],[2200,275],[2200,300],[2200,325],[2200,350],[2200,375],[2200,400],[2200,425],[2200,450],[2200,475],[2200,500],[2200,525],[2200,550],[2200,575],[2200,600],[2200,625],[2200,650],[2200,675],[2200,700],[2200,725],[2225,25],[2225,50],[2225,75],[2225,100],[2225,125],[2225,150],[2225,175],[2225,200],[2225,225],[2225,250],[2225,275],[2225,300],[2225,325],[2225,350],[2225,375],[2225,400],[2225,425],[2225,450],[2225,475],[2225,500],[2225,525],[2225,550],[2225,575],[2225,600],[2225,625],[2225,650],[2225,675],[2225,700],[2225,725],[2250,25],[2250,50],[2250,75],[2250,100],[2250,125],[2250,150],[2250,175],[2250,200],[2250,225],[2250,250],[2250,275],[2250,300],[2250,325],[2250,350],[2250,375],[2250,400],[2250,425],[2250,450],[2250,475],[2250,500],[2250,525],[2250,550],[2250,575],[2250,600],[2250,625],[2250,650],[2250,675],[2250,700],[2250,725],[2275,25],[2275,50],[2275,75],[2275,100],[2275,125],[2275,150],[2275,175],[2275,200],[2275,225],[2275,250],[2275,275],[2275,300],[2275,325],[2275,350],[2275,375],[2275,400],[2275,425],[2275,450],[2275,475],[2275,500],[2275,525],[2275,550],[2275,575],[2275,600],[2275,625],[2275,650],[2275,675],[2275,700],[2275,725],[2300,25],[2300,50],[2300,75],[2300,100],[2300,125],[2300,150],[2300,175],[2300,200],[2300,225],[2300,250],[2300,275],[2300,300],[2300,325],[2300,350],[2300,375],[2300,400],[2300,425],[2300,450],[2300,475],[2300,500],[2300,525],[2300,550],[2300,575],[2300,600],[2300,625],[2300,650],[2300,675],[2300,700],[2300,725],[2325,25],[2325,50],[2325,75],[2325,100],[2325,125],[2325,150],[2325,175],[2325,200],[2325,225],[2325,250],[2325,275],[2325,300],[2325,325],[2325,350],[2325,375],[2325,400],[2325,425],[2325,450],[2325,475],[2325,500],[2325,525],[2325,550],[2325,575],[2325,600],[2325,625],[2325,650],[2325,675],[2325,700],[2325,725]]},{node:"TABLE",m:[[1,0,0,2340],[0,1,0,0],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[660,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725]]},{node:"TABLE",m:[[1,0,0,2340],[0,1,0,740],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[660,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725]]}],origins:{OPA:[900,458.75,115],LASER:[800,900,135],KCB2:[2800,824.99994,535],ND:[1723.65002,443.75,135],CHOP:[1810.00012,575,135],YAG:[1208.7,1286.25,135],SPEC:[1518.49988,844,586],SPEC_EXIT:[1330.49988,754,586],BS_PM:[1723.65002,480,135],BS_QD:[2675,950,535],BS_SRC:[1152,900,135],CCD2:[1330.49988,714,586],COMB:[2107.5,650,135],COMMON_L1:[2320,650,135],DL1:[1200,330,135],DL2:[1200,370,135],F1:[2375,650,135],F2:[2375,650,535],F3:[2475,650,135],F4:[2475,650,535],G1:[2675,650,535],L_P1:[1760,575,135],L_P2:[1927.94995,488.75,135],L_RET1:[2500,950,535],L_RET2:[2350,950,535],L_RET3:[2275,950,535],L_SPEC:[1595,844,586],L_W:[1112.1,1286.25,135],PH:[1690,900.00012,586],PM_TURN:[1865,480,135],POWER:[1865,250,135],R01:[1022.80005,458.75,115],R02:[1022.80005,208.75,115],R03:[1625,208.75,135],R04:[1625,330,135],R05:[1723.65002,370,135],R06:[1723.65002,575,135],R07:[1927.94995,575,135],R08:[1927.95,380,135],R09:[2107.5,380,135],SIG_FOLD:[2075,1250,535],SIG_LIFT_HIGH:[1689.99988,969,586],SIG_LIFT_LOW:[1689.99988,969,535],SL:[1552.5,844,586],SRC_M1:[1898.45,650,135],W01:[1152,990,135],W02:[960.9,990,135],W03:[1426.05,1093.75,135],W04:[960.9,1110,135],W05:[1426.05,1172.5,135],W06:[960.9,1188.75,135],W07:[960.9,1286.25,135],W08:[1516.35,1008.75,135],W09:[1370.4,1008.75,135],W10:[1370.4,931.25,135],W11:[1898.45,780,135],CURVE1:[1516.35,1286.25,135],CURVE2:[1819.8,931.25,135],CURVE3:[1370.4,780,135],AP_W1:[1516.35,1123.75,135],AP_W2:[1525,931.25,135],AP_W3:[1511.1,780,135],AP_W4:[1989.14819,650,135],AP_P1:[1494.3,208.75,135],AP_P2:[2019.3,380,135],U_W_PLATE:[1764.43604,780,135],U_P_PLATE:[1397.98596,208.75,135],P_F1:[1225,208.75,115],P_F2:[1225,208.75,195],P_F3:[1325,208.75,195],P_F4:[1325,208.75,135],COMMON_ND15:[2155,650,135],COMMON_AP:[2210,650,135],COMMON_AP2:[2265,650,135],L_RET4:[2175,950,535],L_SCAN1:[2075,1025,535],L_SCAN2:[2075,1100,535],SIG_FOLD2:[1689.99988,1250,535],SPEC_FOLD:[1690,844,586],CRYO_EXT:[2800,825,418],GALVO_IN:[2104,950,535],GALVO_OUT:[2075,979,535],CRYO_FOLD1:[2800,949.99994,535],U_W_BAR:[1898.44995,705,135],PROBE_OUT:[1152,961,135],PUMP_OUT:[956,458.75,115],OPA_INPUT:[887,500,135],CW_LIFT_LOW:[2200,1725,135],CW_LIFT_HIGH:[2200,1725,535],CW_L1:[1250,1435,135],CW_L2:[1375,1435,135],IM_L1:[2320,1425,535],IM_L2:[2360,1425,535],IM_L3:[2395,1425,535],IM_CAM_L1:[2325,1600,535],IM_CAM_L2:[2385,1600,535],CW_M1:[1600,1435,135],CW_M2:[1600,1085,135],CW_M3:[1850,1085,135],CW_M4:[1850,1435,135],CW_M5:[2200,1435,135],CW_UPPER_M:[2200,1175,535],IM_CAM_M:[2425,1600,535],IM_COUPLER:[2425,950,535],IM_ILLUM_BS:[2425,1425,535],CW_FLIP_BS:[2075,1175,535],CW_FW:[1975,1435,135],CW_ND:[2100,1435,135],CW_LASER:[1100,1435,135],IM_WHITE_SOURCE:[2280,1425,535],IM_CAMERA:[2254.94995,1600,535],SPEC_SIDE:[1205.5,844,586],SIDE_DETECTOR:[1194.93994,844,586],SPEC_SHUTTER:[1571.5,844,586],CW_A1:[2174,1175,535],CW_A2:[2138,1175,535],PM_IRIS:[1865,337,135]},cameras:{NM_01_Survey:{matrix:[[.8441087007522583,-.2621982991695404,.46768853068351746,4460],[.536172091960907,.41278505325317383,-.7362934350967407,-3650],[39681648189571206e-24,.8722732067108154,.48901885747909546,3150],[0,0,0,1]],width:4090}},ports:{OPA:[1,0,0],LASER:[1,0,0],KCB2:[30908619663705394e-24,.7071067690849304,-.7071067690849304],ND:[0,1,0],CHOP:[-1,7549790126404332e-23,0],YAG:[1,0,0],SPEC:[1,0,0],SPEC_EXIT:[-7549790126404332e-23,-1,0],BS_PM:[.7071067690849304,-.7071067690849304,0],BS_QD:[-.7071067690849304,.7071067690849304,0],BS_SRC:[.7071069478988647,-.7071065902709961,0],CCD2:[7549790126404332e-23,1,0],COMB:[.7071067094802856,-.7071068286895752,0],COMMON_L1:[1,0,0],DL1:[.7071067094802856,.7071067690849304,0],DL2:[.7071067094802856,-.7071067690849304,0],F1:[-.7071067690849304,0,.7071067690849304],F2:[.12218325585126877,0,-.9925075173377991],F3:[-.12218325585126877,0,.9925075173377991],F4:[.7071067690849304,0,-.7071067690849304],G1:[-.7071067690849304,.7071068286895752,0],L_P1:[1,6357302595461078e-23,0],L_P2:[0,-1,0],L_RET1:[1,0,0],L_RET2:[1,0,0],L_RET3:[1,0,0],L_SPEC:[-1,7549790126404332e-23,0],L_W:[1,0,0],PH:[0,-1,0],PM_TURN:[-.7071067690849304,-.7071067690849304,0],POWER:[0,1,0],R01:[-.7071067094802856,-.7071067690849304,0],R02:[.70710688829422,.7071066498756409,0],R03:[-.7071066498756409,.70710688829422,0],R04:[-.70710688829422,-.7071066498756409,0],R05:[-.7071066498756409,.70710688829422,0],R06:[.7071066498756409,-.70710688829422,0],R07:[-.7071067690849304,-.7071067094802856,0],R08:[.7071067094802856,.7071067690849304,0],R09:[-.7071067094802856,.7071067690849304,0],SIG_FOLD:[-.7071068286895752,-.7071067094802856,0],SIG_LIFT_HIGH:[-5338507591545749e-23,-.7071067690849304,-.7071067690849304],SIG_LIFT_LOW:[5338507591545749e-23,.7071067690849304,.7071067690849304],SL:[-1,7549790126404332e-23,0],SRC_M1:[.70710688829422,.7071066498756409,0],W01:[-.7071067094802856,-.7071067094802856,0],W02:[.9939860105514526,.10950691252946854,0],W03:[-.9957464337348938,-.09213576465845108,0],W04:[.9987838864326477,.049302197992801666,0],W05:[-.9987838268280029,-.04930272698402405,0],W06:[.7193447947502136,.6946532130241394,0],W07:[.7071068286895752,-.7071067094802856,0],W08:[-.7071067690849304,.7071067690849304,0],W09:[.7071067690849304,-.7071067094802856,0],W10:[.7071068286895752,.7071067094802856,0],W11:[-.7071068286895752,-.7071067094802856,0],CURVE1:[-.7071067094802856,-.7071067690849304,0],CURVE2:[-.986854076385498,-.1616138517856598,0],CURVE3:[.9868539571762085,.16161394119262695,0],AP_W1:[-4371138828673793e-23,-1,0],AP_W2:[1,0,0],AP_W3:[1,0,0],AP_W4:[1,0,0],AP_P1:[1,0,0],AP_P2:[1,0,0],U_W_PLATE:[1,0,0],U_P_PLATE:[1,0,0],P_F1:[-.7071067690849304,0,.7071067690849304],P_F2:[.7071067690849304,0,-.7071067690849304],P_F3:[-.7071067690849304,0,-.7071067690849304],P_F4:[.7071067690849304,0,.7071067690849304],COMMON_ND15:[1,0,0],COMMON_AP:[1,0,0],COMMON_AP2:[1,0,0],L_RET4:[1,0,0],L_SCAN1:[4371138828673793e-23,1,0],L_SCAN2:[4371138828673793e-23,1,0],SIG_FOLD2:[.7071066498756409,-.70710688829422,0],SPEC_FOLD:[-.7071067690849304,.7071067690849304,0],CRYO_EXT:[0,0,1],GALVO_IN:[1,0,0],GALVO_OUT:[0,1,0],CRYO_FOLD1:[-.7071068286895752,-.7071067094802856,0],U_W_BAR:[-4371138828673793e-23,-1,0],PROBE_OUT:[0,1,0],PUMP_OUT:[1,0,0],OPA_INPUT:[0,-1,0],CW_LIFT_LOW:[0,-.7071067690849304,.7071067690849304],CW_LIFT_HIGH:[0,-.7071067690849304,-.7071067690849304],CW_L1:[1,0,0],CW_L2:[1,0,0],IM_L1:[1,-9482846508035436e-24,0],IM_L2:[1,-9482846508035436e-24,0],IM_L3:[1,-9482846508035436e-24,0],IM_CAM_L1:[1,-9482846508035436e-24,0],IM_CAM_L2:[1,-9482846508035436e-24,0],CW_M1:[.7071067690849304,.7071067690849304,0],CW_M2:[-.7071067690849304,-.7071067690849304,0],CW_M3:[.7071067690849304,-.7071067690849304,0],CW_M4:[-.7071067690849304,.7071067690849304,0],CW_M5:[.7071067690849304,-.7071067690849304,0],CW_UPPER_M:[.7071067690849304,-.7071067690849304,0],IM_CAM_M:[.7071067690849304,.7071067690849304,0],IM_COUPLER:[-.7071067690849304,-.7071067690849304,0],IM_ILLUM_BS:[.7071067690849304,.7071067690849304,0],CW_FLIP_BS:[-.7071067690849304,.7071067690849304,0],CW_FW:[1,0,0],CW_ND:[1,0,0],CW_LASER:[1,0,0],IM_WHITE_SOURCE:[1,0,0],IM_CAMERA:[1,0,0],SPEC_SIDE:[-1,0,0],SIDE_DETECTOR:[1,0,0],SPEC_SHUTTER:[1,0,0],CW_A1:[-1,0,0],CW_A2:[-1,0,0],PM_IRIS:[0,-1,0]},routes:[{family:"pump",ids:["PUMP_OUT","R01","R02","P_F1","P_F2","P_F3","P_F4","U_P_PLATE","AP_P1","R03","R04","DL1","DL2","R05","ND","BS_PM","R06","L_P1","CHOP","R07","L_P2","R08","AP_P2","R09","COMB"],points:[[956,458.75,115],[1022.80005,458.75,115],[1022.80005,208.75,115],[1225,208.75,115],[1225,208.75,195],[1325,208.75,195],[1325,208.75,135],[1397.98596,208.75,135],[1494.30005,208.75,135],[1625,208.75,135],[1625,330,135],[1200,330,135],[1200,370,135],[1723.65002,370,135],[1723.65002,443.75,135],[1723.65002,480,135],[1723.65002,575,135],[1760,575,135],[1810.00012,575,135],[1927.94995,575,135],[1927.94995,488.75,135],[1927.94995,380,135],[2019.30005,380,135],[2107.5,380,135],[2107.5,650,135]]},{family:"power_monitor",ids:["BS_PM","PM_TURN","PM_IRIS","POWER"],points:[[1723.65002,480,135],[1865,480,135],[1865,337,135],[1865,250,135]]},{family:"fundamental",ids:["PROBE_OUT","W01","W02","W03","W04","W05","W06","W07","L_W","YAG"],points:[[1152,961,135],[1152,990,135],[960.90002,990,135],[1426.05005,1093.75,135],[960.90002,1110,135],[1426.05005,1172.5,135],[960.90002,1188.75,135],[960.90002,1286.25,135],[1112.09998,1286.25,135],[1208.69995,1286.25,135]]},{family:"probe",ids:["YAG","CURVE1","AP_W1","W08","W09","W10","AP_W2","CURVE2","CURVE3","AP_W3","U_W_PLATE","W11","U_W_BAR","SRC_M1","AP_W4","COMB"],points:[[1208.69995,1286.25,135],[1516.34998,1286.25,135],[1516.34998,1123.75,135],[1516.34998,1008.75,135],[1370.40002,1008.75,135],[1370.40002,931.25,135],[1525,931.25,135],[1819.80005,931.25,135],[1370.40002,780,135],[1511.09998,780,135],[1764.43604,780,135],[1898.44995,780,135],[1898.44995,705,135],[1898.44995,650,135],[1989.14819,650,135],[2107.5,650,135]]},{family:"common_red_white",ids:["COMB","COMMON_ND15","COMMON_AP","COMMON_AP2","COMMON_L1","F1","F2","F3","F4","G1","BS_QD","CRYO_FOLD1","KCB2","CRYO_EXT"],points:[[2107.5,650,135],[2155,650,135],[2210,650,135],[2265,650,135],[2320,650,135],[2375,650,135],[2375,650,535],[2475,650,135],[2475,650,535],[2675,650,535],[2675,950,535],[2800,949.99994,535],[2800,824.99994,535],[2800,825,418]]},{family:"collection",ids:["CRYO_EXT","KCB2","CRYO_FOLD1","BS_QD","L_RET1","IM_COUPLER","L_RET2","L_RET3","L_RET4","GALVO_IN"],points:[[2800,825,418],[2800,824.99994,535],[2800,949.99994,535],[2675,950,535],[2500,950,535],[2425,950,535],[2350,950,535],[2275,950,535],[2175,950,535],[2104,950,535]]},{family:"collection",ids:["GALVO_OUT","L_SCAN1","L_SCAN2","SIG_FOLD","SIG_FOLD2","SIG_LIFT_LOW","SIG_LIFT_HIGH","PH","SPEC_FOLD","L_SPEC","SL","SPEC"],points:[[2075,979,535],[2075,1025,535],[2075,1100,535],[2075,1250,535],[1689.99988,1250,535],[1690,969,535],[1690,969,586],[1690,900.00012,586],[1690,844,586],[1595,844,586],[1552.5,844,586],[1518.49988,844,586]]},{family:"collection",ids:["SPEC_EXIT","CCD2"],points:[[1330.4998779296875,754,586],[1330.4998779296875,714,586]]},{family:"collection",ids:["SPEC_SIDE","SIDE_DETECTOR"],points:[[1205.5,844,586],[1194.93994140625,844,586]]},{family:"cw_pl_660",ids:["CW_LASER","CW_L1","CW_L2","CW_M1","CW_M2","CW_M3","CW_M4","CW_FW","CW_ND","CW_M5","CW_LIFT_LOW","CW_LIFT_HIGH","CW_UPPER_M","CW_A1","CW_A2","CW_FLIP_BS","L_SCAN2","L_SCAN1","GALVO_OUT"],points:[[1100,1435,135],[1250,1435,135],[1375,1435,135],[1600,1435,135],[1600,1085,135],[1850,1085,135],[1850,1435,135],[1975,1435,135],[2100,1435,135],[2200,1435,135],[2200,1725,135],[2200,1725,535],[2200,1175,535],[2174,1175,535],[2138,1175,535],[2075,1175,535],[2075,1100,535],[2075,1025,535],[2075,979,535]]},{family:"cw_pl_660",ids:["GALVO_IN","L_RET4","L_RET3","L_RET2","IM_COUPLER","L_RET1","BS_QD","CRYO_FOLD1","KCB2","CRYO_EXT"],points:[[2104,950,535],[2175,950,535],[2275,950,535],[2350,950,535],[2425,950,535],[2500,950,535],[2675,950,535],[2800,949.9999389648438,535],[2800,824.9999389648438,535],[2800,825,418]]},{family:"collection",ids:["GALVO_OUT","L_SCAN1","L_SCAN2","CW_FLIP_BS","SIG_FOLD","SIG_FOLD2","SIG_LIFT_LOW","SIG_LIFT_HIGH","PH","SPEC_FOLD","L_SPEC","SL","SPEC"],points:[[2075,979,535],[2075,1025,535],[2075,1100,535],[2075,1175,535],[2075,1250,535],[1689.9998779296875,1250,535],[1690,969,535],[1690,969,586],[1690,900.0001220703125,586],[1690,844,586],[1595,844,586],[1552.5,844,586],[1518.4998779296875,844,586]]},{family:"white_illumination",ids:["IM_WHITE_SOURCE","IM_L1","IM_L2","IM_L3","IM_ILLUM_BS","IM_COUPLER","L_RET1","BS_QD","CRYO_FOLD1","KCB2","CRYO_EXT"],points:[[2280,1425,535],[2320,1425,535],[2360,1425,535],[2395,1425,535],[2425,1425,535],[2425,950,535],[2500,950,535],[2675,950,535],[2800,949.9999389648438,535],[2800,824.9999389648438,535],[2800,825,418]]},{family:"white_imaging_return",ids:["CRYO_EXT","KCB2","CRYO_FOLD1","BS_QD","L_RET1","IM_COUPLER","IM_ILLUM_BS","IM_CAM_M","IM_CAM_L2","IM_CAM_L1","IM_CAMERA"],points:[[2800,825,418],[2800,824.9999389648438,535],[2800,949.9999389648438,535],[2675,950,535],[2500,950,535],[2425,950,535],[2425,1425,535],[2425,1600,535],[2385,1600,535],[2325,1600,535],[2254.949951171875,1600,535]]}],layers:{upper:"upper",lift:"lift",F1:"lift",F2:"lift",F3:"lift",F4:"lift",SIG_LIFT_LOW:"upper",SIG_LIFT_HIGH:"upper",CURVE1:"lower",CURVE2:"lower",CURVE3:"lower",AP_W1:"lower",AP_W2:"lower",AP_W3:"lower",AP_W4:"lower",AP_P1:"lower",AP_P2:"lower",U_W_PLATE:"lower",U_P_PLATE:"lower",P_F1:"lower",P_F2:"lower",P_F3:"lower",P_F4:"lower",BS_SRC:"lower",COMB:"lower",OPA:"lower",lower:"lower",BS_PM:"lower",BS_QD:"upper",COMMON_ND15:"lower",COMMON_AP:"lower",COMMON_AP2:"lower",L_RET4:"upper",L_SCAN1:"upper",L_SCAN2:"upper",SIG_FOLD2:"upper",SPEC_FOLD:"upper",CRYO_EXT:"lift",CRYO_FOLD1:"upper",KCB2:"upper",SPEC:"upper",L_RET1:"upper",L_RET2:"upper",L_RET3:"upper",GALVO:"upper",U_W_BAR:"lower",OPA_INPUT:"lower",CW_LIFT_LOW:"lift",CW_LIFT_HIGH:"lift",CW_L1:"lower",CW_L2:"lower",IM_L1:"upper",IM_L2:"upper",IM_L3:"upper",IM_CAM_L1:"upper",IM_CAM_L2:"upper",CW_M1:"lower",CW_M2:"lower",CW_M3:"lower",CW_M4:"lower",CW_M5:"lower",CW_UPPER_M:"upper",IM_CAM_M:"upper",IM_COUPLER:"upper",IM_ILLUM_BS:"upper",CW_FLIP_BS:"upper",insert:"upper",CW_FW:"lower",CW_ND:"lower",CW_LASER:"lower",IM_WHITE_SOURCE:"upper",IM_CAMERA:"upper",SIDE_DETECTOR:"upper",SL:"upper",SPEC_SHUTTER:"upper",CW_A1:"upper",CW_A2:"upper",PH:"upper",L_W:"lower",L_SPEC:"upper",L_P1:"lower",L_P2:"lower",LASER:"lower",YAG:"lower",PM_IRIS:"lower",POWER:"lower",ND:"lower",DELAY_STAGE:"lower",CHOP:"lower",DL1:"lower",DL2:"lower",PM_TURN:"lower",R01:"lower",R02:"lower",R03:"lower",R04:"lower",R05:"lower",R06:"lower",R07:"lower",R08:"lower",R09:"lower",SRC_M1:"lower",W01:"lower",W02:"lower",W03:"lower",W04:"lower",W05:"lower",W06:"lower",W07:"lower",W08:"lower",W09:"lower",W10:"lower",W11:"lower",COMMON_L1:"lower",G1:"upper",CCD2:"upper",SIG_FOLD:"upper",blade:"upper"},closed:[1571.800048828125,844,586],finishes:[["CAMERA_REFERENCE_RECEIVER",[.014999999664723873,.02199999988079071,.02500000037252903],0,.20000000298023224],["CONTROLLED_DARK_housing__grey_lid",[.14000000059604645,.15000000596046448,.1599999964237213],.3499999940395355,.6000000238418579],["CONTROLLED_DARK_housing__grey_lid",[.14000000059604645,.15000000596046448,.1599999964237213],.3499999940395355,.6000000238418579],["CW_VARIABLE_ND_REFERENCE",[.09000000357627869,.10999999940395355,.10000000149011612],0,.15000000596046448],["HEX_A2_broached_reference",[.3199999928474426,.3400000035762787,.36000001430511475],1,.47999998927116394],["HEX_A2_satin_reference",[.3199999928474426,.3400000035762787,.36000001430511475],1,.3199999928474426],["LP_housing_red",[.30000001192092896,.009999999776482582,.017999999225139618],.3799999952316284,.3199999928474426],["LP_black_anodized",[.03500000014901161,.04500000178813934,.05999999865889549],.550000011920929,.30000001192092896],["LP_detector",[.03500000014901161,.017999999225139618,.032999999821186066],.30000001192092896,.25],["LP_enclosure_grey",[.2199999988079071,.27000001072883606,.3199999928474426],.699999988079071,.3799999952316284],["LP_modeled_polymer",[.04500000178813934,.052000001072883606,.057999998331069946],0,.550000011920929],["LP_optical_glass",[.36000001430511475,.5199999809265137,.5600000023841858],0,.11999999731779099],["LP_print",[.7200000286102295,.7300000190734863,.7200000286102295],0,.550000011920929],["LP_reflective_coating",[.7300000190734863,.7699999809265137,.800000011920929],.9599999785423279,.05999999865889549],["LP_satin_stainless",[.46000000834465027,.5199999809265137,.5899999737739563],.8799999952316284,.23000000417232513],["LP_warm_BE1",[.4000000059604645,.25999999046325684,.10000000149011612],.8199999928474426,.3100000023841858],["NEW_REFERENCE_OPTICAL_GLASS",[.20000000298023224,.3199999928474426,.36000001430511475],0,.07999999821186066],["NM \u2022 camera black",[.008999999612569809,.012000000104308128,.017999999225139618],.23999999463558197,.46000000834465027],["NM \u2022 gradient glass | display only",[.1599999964237213,.15000000596046448,.14499999582767487],0,.08799999952316284],["NM \u2022 machined steel",[.3700000047683716,.4000000059604645,.4399999976158142],.8399999737739563,.27000001072883606],["NM \u2022 natural anodized",[.47999998927116394,.5,.5299999713897705],.6800000071525574,.3700000047683716],["NM \u2022 oxide extrusion",[.026000000536441803,.03400000184774399,.04800000041723251],.6200000047683716,.3199999928474426],["NM \u2022 viewing target",[.1599999964237213,.027000000700354576,.017000000923871994],.18000000715255737,.5199999809265137],["PM_ND15_UNCONFIRMED_INSERT",[.10000000149011612,.07999999821186066,.054999999701976776],0,.11999999731779099],["PROBE_PASSIVE_ND_UNKNOWN",[.09000000357627869,.09000000357627869,.09000000357627869],0,.11999999731779099],["REVIEW_housing_textured_black",[.03799999877810478,.04100000113248825,.04500000178813934],.2800000011920929,.5199999809265137],["REVIEW_housing_textured_black",[.04500000178813934,.04899999871850014,.052000001072883606],.30000001192092896,.46000000834465027],["fixture_YAG",[.36000001430511475,.5199999809265137,.5600000023841858],0,.11999999731779099],["resource_hp_black_anodized_mount",[.05000000074505806,.06199999898672104,.07800000160932541],.47999998927116394,.36000001430511475],["resource_hp_black_anodized_mount.001",[.05000000074505806,.06199999898672104,.07800000160932541],.47999998927116394,.36000001430511475],["resource_hp_satin_silver_metal.005",[.6200000047683716,.6399999856948853,.6399999856948853],.9200000166893005,.20000000298023224]]};var vi={F1:{name:"F1",lo:[2326.051025578496,508.98660648725445,80.62457186291817],hi:[2422.180699126533,676.4146467722522,151.61362224314922],count:110968,indices:368118,bytes:552153,ib:130768,offset:0,id:0},F2:{name:"F2",lo:[2322.697541104798,508.9865232259656,496.182403113251],hi:[2399.249878021249,676.4147071296921,579.004850833918],count:110968,indices:368118,bytes:536723,ib:130770,offset:0,id:1},F3:{name:"F3",lo:[2450.750122939578,508.98663783542196,90.99514759016063],hi:[2523.4438734079117,676.4148296531324,176.99630850938627],count:110968,indices:368118,bytes:536765,ib:130768,offset:0,id:2},F4:{name:"F4",lo:[2427.819300254509,508.9863547726145,505.1283908025424],hi:[2525.121044852349,676.4147721958337,582.4133239880636],count:110968,indices:368118,bytes:550459,ib:130768,offset:0,id:3},SIG_LIFT_LOW:{name:"SIG_LIFT_LOW",lo:[1663.5703484147245,925.1975876382626,490.1783942715567],hi:[1831.0000702614004,1006.4778710585489,582.1534741610789],count:63835,indices:203502,bytes:313568,ib:71735,offset:0,id:4},SIG_LIFT_HIGH:{name:"SIG_LIFT_HIGH",lo:[1663.5702802563467,929.3437465480205,568.9996378842989],hi:[1831.0003595586466,1012.8022353030651,651.2951041826442],count:63835,indices:203502,bytes:314609,ib:71735,offset:0,id:5},CURVE1:{name:"CURVE1",lo:[1477.5645612865396,1240.1565322320125,-6],hi:[1561.1716096004702,1330.0521957447945,161.42942810058594],count:65399,indices:212364,bytes:320875,ib:74757,offset:0,id:6},CURVE2:{name:"CURVE2",lo:[1814.4068774447546,906.9784445382381,-6],hi:[1902.49093767695,962.6767101707068,161.42942810058594],count:65399,indices:212364,bytes:316609,ib:74757,offset:0,id:7},CURVE3:{name:"CURVE3",lo:[1329.283776145789,748.5732927957341,-6],hi:[1393.6575775345377,841.3117760748901,161.42942810058594],count:65399,indices:212364,bytes:313664,ib:74757,offset:0,id:8},AP_W1:{name:"AP_W1",lo:[1494.5059354747643,1056.178475984958,-6],hi:[1542.8882170879679,1139.6218624729545,165.2260018821661],count:75137,indices:233832,bytes:321873,ib:82094,offset:0,id:9},AP_W2:{name:"AP_W2",lo:[1465.111915351461,887.6204194932379,-6],hi:[1540.871862411499,954.7259355237517,165.226001656903],count:75137,indices:233832,bytes:319668,ib:82094,offset:0,id:10},AP_W3:{name:"AP_W3",lo:[1481.6851112340191,758.1560210347778,-6],hi:[1529.3022271224545,846.7271818022664,165.226001656903],count:75137,indices:233832,bytes:322892,ib:82094,offset:0,id:11},AP_W4:{name:"AP_W4",lo:[1984.8810358754765,594.7645752315839,-6],hi:[2053.278628115928,673.4759355237517,157.59206006690596],count:109285,indices:338574,bytes:464977,ib:117923,offset:0,id:12},AP_P1:{name:"AP_P1",lo:[1478.428186416626,186.90599051719965,-6],hi:[1556.8521442486363,247.93981286839517,165.226001656903],count:75137,indices:233832,bytes:320427,ib:82094,offset:0,id:13},AP_P2:{name:"AP_P2",lo:[2003.428186416626,358.15599051719965,-6],hi:[2088.1414129448726,403.47593552375173,165.226001656903],count:75137,indices:233832,bytes:322273,ib:82094,offset:0,id:14},U_W_PLATE:{name:"U_W_PLATE",lo:[1699.2783356970485,761.6477497253672,-6],hi:[1783.171911239624,804.7332715606171,150.22465335581157],count:64489,indices:211578,bytes:289955,ib:74465,offset:0,id:15},U_P_PLATE:{name:"U_P_PLATE",lo:[1382.6990152112342,139.24482615434408,-6],hi:[1419.0534475643499,232.22587448859545,150.22465335581157],count:64262,indices:210216,bytes:291818,ib:73956,offset:0,id:16},P_F1:{name:"P_F1",lo:[1208.1172213349182,67.73664138732701,67.58691997053533],hi:[1272.1806991265332,235.1646467722522,173.18097449804577],count:110968,indices:368118,bytes:552101,ib:130768,offset:0,id:17},P_F2:{name:"P_F2",lo:[1155.09275305031,67.7364838807099,178.38659324601386],hi:[1241.8830283305776,235.1647071296921,251.79641316574953],count:110968,indices:368118,bytes:548806,ib:130770,offset:0,id:18},P_F3:{name:"P_F3",lo:[1308.3865604608377,67.73662157367542,178.11709711859893],hi:[1372.4132654843959,235.16482965313247,275.7888379079852],count:110968,indices:368118,bytes:548635,ib:130768,offset:0,id:19},P_F4:{name:"P_F4",lo:[1261.3920839562843,67.73640812960875,87.81927580394083],hi:[1341.6134470811799,235.16477219583354,176.54025326548742],count:110968,indices:368118,bytes:551075,ib:130768,offset:0,id:20},BS_SRC:{name:"BS_SRC",lo:[916.999998949107,840,-6],hi:[1220,961.0000011324685,178.5],count:105317,indices:347826,bytes:488605,ib:123254,offset:0,id:21},COMB:{name:"COMB",lo:[2058.8700076395635,631.6801850189879,-6],hi:[2159.0827759186486,698.3487061124955,161.41357802408993],count:96005,indices:319854,bytes:475260,ib:113509,offset:0,id:22},OPA:{name:"OPA",lo:[54.999977340129476,279.99987540655366,0],hi:[956.0000009272586,620.0001245934463,196],count:25354,indices:78324,bytes:97249,ib:27781,offset:0,id:23},BS_PM:{name:"BS_PM",lo:[1654.9332104750015,461.9495953227238,-5.999999642372131],hi:[1741.9698295362975,543.9343769912111,161.4134523431316],count:96453,indices:321198,bytes:478561,ib:113990,offset:0,id:24},BS_QD:{name:"BS_QD",lo:[2626.370011212072,896.4943110351414,424],hi:[2693.050089827193,998.3488262291808,561.4135910147634],count:96389,indices:321006,bytes:469617,ib:113804,offset:0,id:25},COMMON_ND15:{name:"COMMON_ND15",lo:[2138.6947141854907,634.125,-5.999999642372131],hi:[2202.4058966988705,707.1604978420346,150.88658142089844],count:56630,indices:181146,bytes:252480,ib:63681,offset:0,id:26},COMMON_AP:{name:"COMMON_AP",lo:[2177.317137164857,584.4341507561458,-6],hi:[2228.023561444881,673.4759355237517,165.226001656903],count:75201,indices:234024,bytes:322636,ib:82160,offset:0,id:27},COMMON_AP2:{name:"COMMON_AP2",lo:[2236,599.0000600577683,-6],hi:[2294,683,165.226001656903],count:55434,indices:175998,bytes:243505,ib:62508,offset:0,id:28},L_RET4:{name:"L_RET4",lo:[2138.7516872070555,893.5820202913128,424],hi:[2203.219509591265,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:275846,ib:79499,offset:0,id:29},L_SCAN1:{name:"L_SCAN1",lo:[2022.0624021579133,1009.1281374894196,424.00000035762787],hi:[2090.875,1077.2093316383925,550.8865814208984],count:47406,indices:151914,bytes:208841,ib:53448,offset:0,id:30},L_SCAN2:{name:"L_SCAN2",lo:[2022.0628940088645,1084.1281374894197,424],hi:[2090.875,1152.209943932723,550.8865814208984],count:47406,indices:151914,bytes:208829,ib:53448,offset:0,id:31},SIG_FOLD2:{name:"SIG_FOLD2",lo:[1646.1120320326763,1191.0335601190632,423.99998474121094],hi:[1707.3035060968596,1294.9070982152025,561.4294281005859],count:65013,indices:206970,bytes:312590,ib:72785,offset:0,id:32},SPEC_FOLD:{name:"SPEC_FOLD",lo:[1633.8449531710144,799.0927872054449,423.99998474121094],hi:[1733.8878675005903,860.914595643686,612.4294281005859],count:65028,indices:206994,bytes:309691,ib:72883,offset:0,id:33},CRYO_EXT:{name:"CRYO_EXT",lo:[2520,580,-6],hi:[3e3,1070,424],count:27854,indices:85626,bytes:111566,ib:30220,offset:0,id:34},CRYO_FOLD1:{name:"CRYO_FOLD1",lo:[2761.9001469789314,911.8998358142834,424],hi:[2842.3738996649226,1007.1520948740235,573.1000060918843],count:110842,indices:376281,bytes:543166,ib:134763,offset:0,id:35},KCB2:{name:"KCB2",lo:[2761.9001009984863,782.6157676845685,430],hi:[2838.1001095572824,914.4398538399416,577.3737282148734],count:142492,indices:482937,bytes:708652,ib:172402,offset:0,id:36},SPEC:{name:"SPEC",lo:[1202.739991471339,748.9999918968373,430],hi:[1518.4998829985896,1318.2000492761256,652.2750244140625],count:12390,indices:40035,bytes:54493,ib:14298,offset:0,id:37},L_RET1:{name:"L_RET1",lo:[2461.7382894796533,880.7139045574277,423.99998474121094],hi:[2507.398780822754,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:278914,ib:79498,offset:0,id:38},L_RET2:{name:"L_RET2",lo:[2313.752062689795,893.5817506844978,423.99998474121094],hi:[2378.219942322412,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:275937,ib:79498,offset:0,id:39},L_RET3:{name:"L_RET3",lo:[2238.751870206812,893.5820490900805,424],hi:[2303.2199526683253,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:275905,ib:79498,offset:0,id:40},GALVO:{name:"GALVO",lo:[2038,913,424],hi:[2127.000001050893,1002.0000012834644,561],count:9348,indices:28236,bytes:44637,ib:9774,offset:0,id:41},U_W_BAR:{name:"U_W_BAR",lo:[1842.4342957056724,688.9566720907969,-5.999999642372131],hi:[1921.9259477864928,753.8174214072424,150.88658142089844],count:56630,indices:181146,bytes:251300,ib:63681,offset:0,id:42},OPA_INPUT:{name:"OPA_INPUT",lo:[850,425,-6],hi:[950,920.75,178.5],count:13688,indices:41712,bytes:61035,ib:14632,offset:0,id:43},CW_LIFT_LOW:{name:"CW_LIFT_LOW",lo:[2173.967313167787,1708.1179343437668,87.54843181683691],hi:[2246.1629769414553,1866.0134583917006,199.76432214733563],count:112442,indices:372462,bytes:555289,ib:132309,offset:0,id:44},CW_LIFT_HIGH:{name:"CW_LIFT_HIGH",lo:[2173.5875866062192,1708.1177962120046,473.4650526125779],hi:[2250.13151854214,1866.0138668575682,582.4515260425037],count:112520,indices:372687,bytes:555949,ib:132411,offset:0,id:45},CW_L1:{name:"CW_L1",lo:[1193.483665010379,1386.788492864198,-6],hi:[1265.871862411499,1458.475996558908,150.88658142089844],count:56630,indices:181146,bytes:251119,ib:63681,offset:0,id:46},CW_L2:{name:"CW_L2",lo:[1318.4834193679999,1386.7887543175748,-6],hi:[1390.871862411499,1458.475996558908,150.88658142089844],count:56630,indices:181146,bytes:251176,ib:63681,offset:0,id:47},IM_L1:{name:"IM_L1",lo:[2301.6301764810196,1409.125,423.99998474121094],hi:[2338.5960083561367,1494.098509783973,550.8865814208984],count:47406,indices:151914,bytes:212945,ib:53449,offset:0,id:48},IM_L2:{name:"IM_L2",lo:[2337.4806583378886,1356.5117580870992,423.99998474121094],hi:[2378.3818648202696,1448.4823015167835,550.8865814208984],count:47406,indices:151914,bytes:211356,ib:53449,offset:0,id:49},IM_L3:{name:"IM_L3",lo:[2378.3820833932004,1409.125,423.99998474121094],hi:[2440.5611838995883,1483.5508615330782,550.8865814208984],count:47662,indices:152682,bytes:210197,ib:53705,offset:0,id:50},IM_CAM_L1:{name:"IM_CAM_L1",lo:[2306.81494390877,1530.489723118038,423.99998474121094],hi:[2343.15584676042,1623.4823015167835,550.8865814208984],count:47406,indices:151914,bytes:212195,ib:53449,offset:0,id:51},IM_CAM_L2:{name:"IM_CAM_L2",lo:[2357.681210254432,1532.6407935503612,423.99998474121094],hi:[2403.284443505878,1623.4823015167835,550.8865814208984],count:47406,indices:151914,bytes:211198,ib:53449,offset:0,id:52},CW_M1:{name:"CW_M1",lo:[1583.0853203134193,1417.6964958274111,-5.999999642372131],hi:[1673.3630023952644,1482.808064345416,161.42942810058594],count:64949,indices:206778,bytes:321290,ib:72840,offset:0,id:53},CW_M2:{name:"CW_M2",lo:[1555.0929546673865,1041.1121348120041,-6],hi:[1616.914769068835,1140.7159141791847,161.42942810058594],count:64949,indices:206778,bytes:320471,ib:72840,offset:0,id:54},CW_M3:{name:"CW_M3",lo:[1832.6965698580848,1040.0927194507942,-6],hi:[1893.888044692868,1140.8992280746775,161.42942810058594],count:64949,indices:206778,bytes:320627,ib:72840,offset:0,id:55},CW_M4:{name:"CW_M4",lo:[1776.4032994454792,1418.0853203134193,-6],hi:[1867.3033821022764,1482.3380885408037,161.42942810058594],count:64949,indices:206778,bytes:321171,ib:72840,offset:0,id:56},CW_M5:{name:"CW_M5",lo:[2182.6966419644878,1390.0926040999761,-6],hi:[2243.8881116412153,1490.899412447381,161.42942810058594],count:64949,indices:206778,bytes:320672,ib:72840,offset:0,id:57},CW_UPPER_M:{name:"CW_UPPER_M",lo:[2182.6962603504644,1130.0926673396707,424.00000035762787],hi:[2277.7554407455755,1191.914480237083,561.4294281005859],count:64949,indices:206778,bytes:312990,ib:72719,offset:0,id:58},IM_CAM_M:{name:"IM_CAM_M",lo:[2408.085482234699,1572.65674920247,423.99998474121094],hi:[2498.5379470079242,1643.8879057758702,561.4294281005859],count:64949,indices:206778,bytes:312374,ib:72720,offset:0,id:59},IM_COUPLER:{name:"IM_COUPLER",lo:[2376.3828219756883,901.6390680107197,423.9998016357422],hi:[2443.050651868375,1002.4300586756301,561.4134962284996],count:96389,indices:321006,bytes:472013,ib:113804,offset:0,id:60},IM_ILLUM_BS:{name:"IM_ILLUM_BS",lo:[2406.680125752677,1371.6399426475805,423.9998016357422],hi:[2473.348643123712,1473.6297446473031,561.4135926346983],count:96389,indices:321006,bytes:468446,ib:113804,offset:0,id:61},CW_FLIP_BS:{name:"CW_FLIP_BS",lo:[2040.99468273146,1128.4711708838415,423.99981689453125],hi:[2125.619472692716,1216.6136490977974,523.9046824552373],count:151145,indices:599298,bytes:768091,ib:219556,offset:0,id:62},insert:{name:"insert",lo:[2026.6388864390733,1156.9497159523814,423.99981689453125],hi:[2125.619472692716,1223.617542868354,561.4132541694439],count:151145,indices:599298,bytes:796389,ib:219556,offset:0,id:63},CW_FW:{name:"CW_FW",lo:[1922.887939453125,1345.2020263671875,-6],hi:[2012.887939453125,1455.2020263671875,183.58321352858502],count:102901,indices:445068,bytes:557175,ib:166254,offset:0,id:64},CW_ND:{name:"CW_ND",lo:[2043.1817124741065,1335.7356642580235,-6.00018310546875],hi:[2114.69330550988,1516.959503473427,153.0339967922885],count:225896,indices:723060,bytes:984132,ib:254366,offset:0,id:65},CW_LASER:{name:"CW_LASER",lo:[1010,1380,-6],hi:[1123.0000005069014,1490,156],count:6218,indices:18462,bytes:28020,ib:6482,offset:0,id:66},IM_WHITE_SOURCE:{name:"IM_WHITE_SOURCE",lo:[2200,1370,423.99998474121094],hi:[2300,1480,555],count:4490,indices:13290,bytes:20955,ib:4728,offset:0,id:67},IM_CAMERA:{name:"IM_CAMERA",lo:[2234.7056723277774,1576.5176991484627,423.9998016357422],hi:[2276.416080378961,1668.3261419432747,558.621999907141],count:237462,indices:828696,bytes:1067655,ib:294922,offset:0,id:68},SIDE_DETECTOR:{name:"SIDE_DETECTOR",lo:[1035.5196531348608,784.9449996074014,526.9449996074014],hi:[1215.4999953777026,903.0550003925986,645.0550003925986],count:16498,indices:49551,bytes:74012,ib:17056,offset:0,id:69},SL:{name:"SL",lo:[1500.5,807,538.375],hi:[1566.6242340672136,881,633.625],count:14749,indices:47022,bytes:65947,ib:16709,offset:0,id:70},SPEC_SHUTTER:{name:"SPEC_SHUTTER",lo:[1556.4999998743378,807,538.375],hi:[1577.5000247955322,881,633.625],count:10072,indices:30510,bytes:44689,ib:10811,offset:0,id:71},CW_A1:{name:"CW_A1",lo:[2150.517697090438,1153.156082069934,424.00001513957886],hi:[2192.154937759023,1244.5087002429063,565.2260169156921],count:74758,indices:232788,bytes:322263,ib:81649,offset:0,id:72},CW_A2:{name:"CW_A2",lo:[2100.0938736739226,1111.7739891373894,424.00001513957886],hi:[2155.5985266273365,1196.869483999979,565.2260169156921],count:74758,indices:232788,bytes:320930,ib:81649,offset:0,id:73},PH:{name:"PH",lo:[1666.5178949190517,881.8150305914394,423.9999544620569],hi:[1759.5105633695275,918.1559330121095,616.2260171409552],count:74773,indices:232812,bytes:322196,ib:81747,offset:0,id:74},L_W:{name:"L_W",lo:[1057.0999752273976,1231.2499995621122,-6],hi:[1141.0999755859375,1324.25,150.22465335581157],count:37919,indices:140412,bytes:171082,ib:49973,offset:0,id:75},L_SPEC:{name:"L_SPEC",lo:[1543.9999996414601,806,423.99998474121094],hi:[1666.0000009025316,912.3313126122157,610.5000115839682],count:62405,indices:195282,bytes:263594,ib:68375,offset:0,id:76},L_P1:{name:"L_P1",lo:[1727.3176176259285,509.4339717208759,-6],hi:[1778.0237304886696,598.4759355237517,150.22465335581157],count:52260,indices:181248,bytes:227110,ib:63530,offset:0,id:77},L_P2:{name:"L_P2",lo:[1912.0748291015625,446.90617231617944,-5.999999284744263],hi:[1988.9751238391182,505.90331348194377,150.2246537029306],count:52260,indices:181248,bytes:225021,ib:63530,offset:0,id:78},LASER:{name:"LASER",lo:[251.99997026920568,844.9999702692057,0],hi:[917.0000038027761,1345.0000297307943,246],count:10488,indices:33468,bytes:45469,ib:11860,offset:0,id:79},YAG:{name:"YAG",lo:[1152.8521924962192,1270.2451137327032,-6],hi:[1232.1822984349753,1335.266423703884,147.50000017484555],count:45362,indices:142020,bytes:194656,ib:49618,offset:0,id:80},PM_IRIS:{name:"PM_IRIS",lo:[1798.0759311036318,308.20773353299865,-6],hi:[1888.4759966146178,355.2297112226406,165.2260018821661],count:74709,indices:232620,bytes:320745,ib:81681,offset:0,id:81},POWER:{name:"POWER",lo:[1795.5282660115026,230.0673711027148,-6],hi:[1888.4821031224753,266.4684317706426,150.23317872521295],count:67940,indices:217026,bytes:304015,ib:76302,offset:0,id:82},ND:{name:"ND",lo:[1594,399.9999995219473,-6],hi:[1906,470,147.50000013589622],count:318378,indices:1055232,bytes:1351524,ib:367486,offset:0,id:83},DELAY_STAGE:{name:"DELAY_STAGE",lo:[1035,288,-6.000000238418579],hi:[1525,412,44.45000019073486],count:16448,indices:48708,bytes:68928,ib:17190,offset:0,id:84},CHOP:{name:"CHOP",lo:[1784.9999811650116,515.000051617662,-6.399999976158142],hi:[1875.831832704212,635.0000704526504,150.79986337965295],count:309123,indices:941046,bytes:1371771,ib:319624,offset:0,id:85},DL1:{name:"DL1",lo:[1155.0512222640386,286.07038445253465,38.45000648498535],hi:[1245.3229763475701,369.4146630793721,161.42942810058594],count:64373,indices:205062,bytes:308812,ib:72106,offset:0,id:86},DL2:{name:"DL2",lo:[1129.532885187665,337.20616033014994,38.450002670288086],hi:[1217.2619761995747,414.94877773596136,161.42942810058594],count:64373,indices:205062,bytes:309859,ib:72106,offset:0,id:87},PM_TURN:{name:"PM_TURN",lo:[1848.126995322069,462.7381172774303,-6],hi:[1909.948811227554,559.6118731662311,161.42942810058594],count:64373,indices:205062,bytes:317787,ib:72227,offset:0,id:88},R01:{name:"R01",lo:[1005.927189228245,441.4881108266163,-6],hi:[1101.74486493672,502.67957611588827,141.42942810058594],count:64373,indices:205062,bytes:319285,ib:72227,offset:0,id:89},R02:{name:"R02",lo:[952.1967370096863,155.9705447744882,-6],hi:[1039.6730850327394,226.01181812300547,141.42942810058594],count:64373,indices:205062,bytes:318846,ib:72227,offset:0,id:90},R03:{name:"R03",lo:[1576.9909958586195,163.8011634334207,-6],hi:[1668.9296060336778,244.81561989028023,161.42942810058594],count:64373,indices:205062,bytes:315578,ib:72227,offset:0,id:91},R04:{name:"R04",lo:[1608.1271278871454,308.3896747422616,-6],hi:[1701.0489547295774,373.9295437105195,161.42942810058594],count:64373,indices:205062,bytes:317940,ib:72227,offset:0,id:92},R05:{name:"R05",lo:[1706.3881702848003,325.05113071130427,-6],hi:[1799.7112735866929,391.49706793211317,161.42942810058594],count:64373,indices:205062,bytes:317722,ib:72227,offset:0,id:93},R06:{name:"R06",lo:[1679.7204304701763,558.1270423359456,-6],hi:[1740.9119045343596,651.4189111531623,161.42942810058594],count:64373,indices:205062,bytes:318612,ib:72227,offset:0,id:94},R07:{name:"R07",lo:[1908.3495162855252,557.7382996154679,-5.999999642372131],hi:[1972.8985000799348,651.7341843261629,161.42942810058594],count:64373,indices:205062,bytes:317729,ib:72227,offset:0,id:95},R08:{name:"R08",lo:[1848.6925159445036,336.0702587816256,-6],hi:[1944.823156807609,397.2617277271106,161.42942810058594],count:64373,indices:205062,bytes:318212,ib:72227,offset:0,id:96},R09:{name:"R09",lo:[2090.2381458707378,335.0512832991949,-6],hi:[2171.6327262444283,420.96363110889433,161.42942810058594],count:64373,indices:205062,bytes:316375,ib:72227,offset:0,id:97},SRC_M1:{name:"SRC_M1",lo:[1853.6284074999387,573.4552786412278,-6],hi:[1915.4502151596926,667.389137458943,161.42942810058594],count:64949,indices:206778,bytes:321091,ib:72840,offset:0,id:98},W01:{name:"W01",lo:[1134.999808551208,972.6109050920172,-6],hi:[1227.3408273817295,1033.8023769624726,161.42942810058594],count:64949,indices:206778,bytes:321696,ib:72840,offset:0,id:99},W02:{name:"W02",lo:[920.8702918495023,960.2637615076111,-6],hi:[1000.4363168978678,1040.0274766795264,161.42942810058594],count:64949,indices:206778,bytes:310196,ib:72840,offset:0,id:100},W03:{name:"W03",lo:[1371.06650946534,1069.2593616271786,-6],hi:[1465.6942258041156,1122.9064429932896,161.42942810058594],count:64949,indices:206778,bytes:311985,ib:72840,offset:0,id:101},W04:{name:"W04",lo:[922.254977518028,1082.3063697167656,-6],hi:[997.4176268575993,1163.76133511318,161.42942810058594],count:64949,indices:206778,bytes:307208,ib:72840,offset:0,id:102},W05:{name:"W05",lo:[1421.7828349027595,1147.5418275780576,-6],hi:[1464.8452795069556,1241.2226322709794,161.42942810058594],count:64949,indices:206778,bytes:310856,ib:72840,offset:0,id:103},W06:{name:"W06",lo:[915.9441464889446,1145.078447869797,-6],hi:[994.4961763125596,1238.7677142318626,161.42942810058594],count:64949,indices:206778,bytes:318680,ib:72840,offset:0,id:104},W07:{name:"W07",lo:[917.0978453842486,1269.2496759861315,-5.999999642372131],hi:[978.289318025304,1365.7164659276282,161.42942810058594],count:64949,indices:206778,bytes:321178,ib:72840,offset:0,id:105},W08:{name:"W08",lo:[1479.2994740246868,941.3194116119557,-6],hi:[1560.1522071617126,1025.7503582102318,161.42942810058594],count:64949,indices:206778,bytes:319601,ib:72840,offset:0,id:106},W09:{name:"W09",lo:[1299.0342588724134,991.749553915819,-6],hi:[1387.789318025304,1059.9547168310214,161.42942810058594],count:64949,indices:206778,bytes:320638,ib:72840,offset:0,id:107},W10:{name:"W10",lo:[1297.493605284938,887.4475840307541,-6],hi:[1387.4004258071163,959.7490627823397,161.42942810058594],count:64949,indices:206778,bytes:319964,ib:72840,offset:0,id:108},W11:{name:"W11",lo:[1881.4498817933954,762.6109661271735,-5.999999642372131],hi:[1977.9342560003206,823.8024379976289,161.42942810058594],count:64949,indices:206778,bytes:321170,ib:72840,offset:0,id:109},COMMON_L1:{name:"COMMON_L1",lo:[2301.6186343271406,634.125,-6],hi:[2342.519821651006,718.4885659301817,150.88658142089844],count:56694,indices:181338,bytes:256109,ib:63747,offset:0,id:110},G1:{name:"G1",lo:[2657.1745282569977,605.0929101856575,424],hi:[2718.8881667631804,707.1394846855935,561.4294281005859],count:64949,indices:206778,bytes:321954,ib:72719,offset:0,id:111},CCD2:{name:"CCD2",lo:[1225.4998779296875,539,491],hi:[1440.4998908002628,749.0000065838199,870.238881295018],count:7456,indices:22404,bytes:34238,ib:7720,offset:0,id:112},SIG_FOLD:{name:"SIG_FOLD",lo:[2058.0850761727943,1232.6963737570986,424.00000035762787],hi:[2119.90688756617,1327.7553085480097,561.4294281005859],count:64949,indices:206778,bytes:313002,ib:72719,offset:0,id:113}};function ih(i,e,t,n,s,r){let o=[],a=0,c=()=>{},l="",h=0,u=0,d=0,p=new Map,g=new Set,x=[],m={downloads:0,cancelled:0,evicted:0};function f(){clearTimeout(u);let A=o.filter(C=>!e.has(C)&&!g.has(C));if(A.length&&performance.now()-h<360){r(""),u=setTimeout(f,370);return}r(A.length?"Detail \xB7 "+(o.length-A.length-g.size)+" / "+o.length:g.size?"Some details are unavailable. The overview is still active.":"",g.size>0&&!A.length)}function w(){let A=0;for(let C of e.keys())A+=i[C].indices/3;for(let[C,S]of e){if(e.size<=22&&A<=27e5)break;o.includes(C)||(A-=i[C].indices/3,n.remove(S),S.traverse(M=>M.geometry.dispose()),e.delete(C),m.evicted++)}}async function T(A){let C=new AbortController;p.set(A,C);let S=setTimeout(()=>C.abort(),18e3);try{let M=await fetch("./hd/"+A+".bin",{signal:C.signal,priority:A===l?"high":"low"});if(!M.ok)throw Error("HTTP "+M.status);let R=await M.arrayBuffer();if(clearTimeout(S),p.get(A)!==C)return;let O=await t(R,[i[A]]),B=O.children[0];if(p.get(A)!==C||!o.includes(A)){B.traverse(X=>X.geometry.dispose());return}B.visible=!1,m.downloads++,n.add(B),e.set(A,B),w();let G=()=>{d=0,s(!0),c()};A===l?(clearTimeout(d),G()):d||(d=setTimeout(G,75))}catch(M){p.get(A)===C&&(g.add(A),console.warn("HD "+A+": "+M.message))}finally{clearTimeout(S),p.get(A)===C&&(p.delete(A),f(),y())}}function y(){if(!document.hidden)for(;x.length&&p.size<2;){let A=x[0];if(A!==l&&p.has(l))return;x.shift(),!p.has(A)&&!e.has(A)&&!g.has(A)&&T(A)}}function P(A,C,S){if(c=S,C===l&&A.length===o.length&&A.every(R=>o.includes(R)))return;clearTimeout(a),x.length=0,(l!==C||!o.length)&&(h=performance.now()),l=C,o=A;for(let R of g)o.includes(R)||g.delete(R);for(let[R,O]of p)(!o.includes(R)||l&&!e.has(l)&&R!==l)&&(p.delete(R),O.abort(),m.cancelled++);for(let R of o)if(e.has(R)){let O=e.get(R);e.delete(R),e.set(R,O)}s(),l&&!e.has(l)&&!p.has(l)&&(x.push(l),y());let M=()=>{a=0,x.push(...o.filter(R=>!e.has(R)&&!p.has(R))),y(),f()};A.some(R=>!e.has(R)&&R!==l)&&(a=setTimeout(M,145)),f()}function I(){g.clear(),x.push(...o),y(),f()}return document.addEventListener("visibilitychange",y),{schedule:P,retry:I,used:A=>o.includes(A),stats:()=>({...m,requested:o,hd:o.filter(A=>e.has(A)),busy:!!(a||d||p.size||x.length),bad:[...g],cache:e.size,cachedTriangles:[...e.keys()].reduce((A,C)=>A+i[C].indices/3,0)})}}function sh(i,e,t,n,s){let r=[],o=1,a=!1,c,l=0,h=0,u=!1,d=f=>{t.remove(f),f.traverse(w=>w.geometry.dispose())},p=f=>!i.has(f)||i.get(f).userData.level<o;async function g(){if(a||u||document.hidden)return;let f=r.filter(p);if(!f.length)return;let w=o;a=!0;let T=setTimeout(()=>s("Loading fine detail\u2026"),440);try{let y=await e(null,{selected:f,level:w});l++;for(let P of y.children.slice()){if(!r.includes(P.name)){d(P);continue}let I=i.get(P.name);I&&d(I),P.userData.level=w,P.visible=!1,t.add(P),i.set(P.name,P)}for(let[P,I]of i){if(i.size<=22)break;r.includes(P)||(d(I),i.delete(P),h++)}n(!0),c()}catch(y){u=r.some(p),console.warn("Detail load failed:",y.message)}finally{clearTimeout(T),a=!1,s(u?"Some details are unavailable. The bench is still interactive.":"",u),u||g()}}function x(f,w,T,y){c=T;let P=y>18?2:1;r.length===f.length&&f.every(I=>r.includes(I))&&P===o||(r=f,o=P,(!r.length||!r.some(p)||u&&!a)&&(u=!1,s("")),n(),g())}function m(){u=!1,s(""),g()}return document.addEventListener("visibilitychange",g),window.addEventListener("online",()=>{u&&m()}),{schedule:x,used:f=>r.includes(f),retry:m,stats:()=>({requested:r,hd:r.filter(f=>i.has(f)),downloads:l,evicted:h,busy:a,bad:u?r.filter(p):[],cache:i.size,detailLevels:r.map(f=>i.get(f)?.userData.level||0),cachedTriangles:[...i.values()].reduce((f,w)=>f+w.geometry.index.count/3,0)})}}var{origins:ah,ports:nm}=xi,D5=i=>xi.finishes.findIndex(e=>e[0]===i),im=D5("LP_optical_glass"),rh=D5("LP_reflective_coating"),sm={U_W_BAR:["PROBE_PASSIVE_ND_UNKNOWN",5204079,.43],COMMON_ND15:["PM_ND15_UNCONFIRMED_INSERT",6381160,.48],CW_FW:["CW_VARIABLE_ND_REFERENCE",8090493,.38],CW_ND:["CW_VARIABLE_ND_REFERENCE",5530999,.39],ND:["NM \u2022 gradient glass | display only",4281451,.42],U_P_PLATE:["LP_optical_glass",13599344,.35],U_W_PLATE:["LP_optical_glass",5545915,.36]},rm=new Set(["BS_SRC","COMB","BS_PM","BS_QD","IM_COUPLER","IM_ILLUM_BS","CW_FLIP_BS","insert"]),Ys=new Map,oh=(...i)=>new L(...i),om=`
 varying vec3 wp,wn;
 void main(){
  wp=position;wn=normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,am=`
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
 `;function lm(i,e,t){let n=ah[i==="insert"?"CW_FLIP_BS":i],s=nm[i==="insert"?"CW_FLIP_BS":i],r={axis:{value:oh(...s)},center:{value:oh(...n)},tint:{value:new Ye(t?.[1]??7715027).convertLinearToSRGB()},opacity:{value:t?.[2]??.25},ramp:{value:i==="ND"?1:i==="CW_ND"?2:0},backdrop:{value:null},hasProbe:{value:0}},o=am+(e?`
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
 }`);return new Et({uniforms:r,vertexShader:om,fragmentShader:o,transparent:!e,side:e?Lt:yn,depthWrite:e,forceSinglePass:!0})}function lh(i,e,t,n,s){let r=sm[i],o=s.includes(rh);if(!r&&!o&&!rm.has(i))return{ib:e};let a=r?D5(r[0]):im,c=[],l=[];for(let m=0;m<e.length;m+=3){let f=s[e[m]];(f===a||o&&f===rh?l:c).push(e[m],e[m+1],e[m+2])}if(!l.length)throw Error("Missing optical faces: "+i);Ys.has(i)||Ys.set(i,lm(i,o,r));let h=new Bt,u=new Map,d=[],p=[],g=l.map(m=>{if(!u.has(m)){u.set(m,u.size);for(let f=0;f<3;f++)d.push(t[3*m+f]),p.push(n[3*m+f])}return u.get(m)});h.setIndex(g),h.setAttribute("position",new Dt(d,3)),h.setAttribute("normal",new mr(p,3,!0));let x=new Mt(h,Ys.get(i));return x.name=i,x.userData.finish=o?"mirror":r?"filter":"splitter",{ib:Uint32Array.from(c),optic:x}}function ch(i,e,t,n,s){let r="",o=new Map,a=0;function c(){if(clearTimeout(a),a=0,r){let h=Ys.get(r).uniforms;h.hasProbe.value=0,h.backdrop.value=null}r="";for(let h of o.values())h.dispose();o.clear()}function l(h,u){clearTimeout(a),a=0;let d=Ys.get(h);if(!d||d.transparent||r===h)return;let p=g=>{if(r){let x=Ys.get(r).uniforms;x.hasProbe.value=0,x.backdrop.value=null}r=h,d.uniforms.backdrop.value=g.texture,d.uniforms.hasProbe.value=1,n.invalidate(),u()};if(o.has(h)){p(o.get(h));return}a=setTimeout(()=>{if(a=0,document.hidden||i.getContext().isContextLost())return;let g=new Cs(s?256:384,{generateMipmaps:!0,minFilter:Un}),x=new As(1,520,g);x.position.fromArray(ah[h]);let m=[],f=i.autoClear,w=i.shadowMap.needsUpdate;try{for(let T of t.children){if(!T.visible)continue;let y=T.geometry.boundingSphere;(T.name===h||y&&y.center.clone().applyMatrix4(T.matrixWorld).distanceTo(x.position)>y.radius+295)&&(m.push(T),T.visible=!1)}i.autoClear=!0,i.shadowMap.needsUpdate=!1,x.update(i,e)}finally{i.autoClear=f,i.shadowMap.needsUpdate=w;for(let T of m)T.visible=!0;i.setRenderTarget(null)}if(o.set(h,g),p(g),o.size>4){let T=o.keys().next().value;o.get(T).dispose(),o.delete(T)}},300)}return i.domElement.addEventListener("webglcontextlost",c),{select:l,release:c,cancel:()=>{clearTimeout(a),a=0},active:()=>r}}function U5(i,e){return new Et({uniforms:{pal:{value:i},selected:{value:e?1:0}},side:Lt,vertexShader:`
   uniform vec4 pal[${i.length}];
   uniform float selected;
   attribute float kind;
   varying vec3 rgb;
   float lobe(float x){x=max(x,0.);x*=x;x*=x;x*=x;return x*x;}
   void main(){
    vec4 paint=pal[int(kind+.5)];
    vec3 N=normalize(normal);
    vec3 eye=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
    vec3 R=reflect(-eye,N);
    float ndv=abs(dot(eye,N));
    vec3 light=vec3(.32,.39,.50)*(.67+.33*N.z)
     +vec3(.79,.69,.58)*max(0.,dot(N,vec3(-.35,-.41,.84)))
     +vec3(.35,.50,.68)*max(0.,dot(N,vec3(.54,.66,.51)))
     +vec3(.21,.15,.14)*max(0.,dot(N,vec3(.92,-.34,.2)));
    float edge=1.-ndv;
    vec3 panel=vec3(.56,.77,1.)*lobe(dot(R,vec3(-.62,-.52,.58)))
      +vec3(1.,.83,.6)*lobe(dot(R,vec3(.77,.1,.63)))
      +vec3(.48,.65,.87)*lobe(1.-abs(R.z-.22));
    vec3 diffuse=paint.rgb*light*(1.-.51*paint.a);
    vec3 reflection=paint.a*(paint.rgb+.025)*panel+edge*edge*edge*vec3(.037,.065,.094);
    float lens=abs(kind-11.)<.1||abs(kind-16.)<.1||abs(kind-27.)<.1?1.:0.;
    rgb=sqrt(max(vec3(.001),(diffuse+reflection+vec3(.02,.09,.11)*lens)*(1.+.14*selected)));
    rgb+=vec3(.01,.085,.1)*selected*edge;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:"varying vec3 rgb;void main(){gl_FragColor=vec4(rgb,1.);}"})}var Xr;function hh(i,e,t,n,s,r){if(!Xr){let c=document.createElement("canvas");c.width=c.height=192;let l=c.getContext("2d");l.fillStyle="#808080",l.fillRect(0,0,192,192);for(let[h,u,d]of[[3.3,0,"#adadad"],[3,0,"#272727"],[2.35,-.44,"#111111"]])l.fillStyle=d,l.beginPath(),l.arc(96,96+u*7.68,h*7.68,0,2*Math.PI),l.fill();Xr=new Oi(c),Xr.wrapS=Xr.wrapT=vs}let o=new Et({uniforms:{mask:{value:i},bore:{value:Xr},rect:{value:new ot(e,t,n,s)},base:{value:r?new L(.269,.328,.39):new L(.142,.182,.226)}},vertexShader:`uniform vec4 rect;varying vec2 cell;
   void main(){cell=(uv*rect.zw+rect.xy)/25.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D mask,bore;uniform vec4 rect;uniform vec3 base;varying vec2 cell;
   void main(){
    float occ=texelFetch(mask,ivec2(floor(cell+.5)-floor(rect.xy/25.)),0).r;
    float t=texture2D(bore,cell+.5).r;
    gl_FragColor=vec4(base*mix(1.,t*2.,occ),1.);
   }`}),a=new Ni({color:r?725532:264206});return[o,a]}function uh(i,e,t,n){let s=new Fi,r=new Sn(-1,1,1,-1,0,2),a=(w=>new un(1,1,{depthTexture:new Bi(1,1,Nn),samples:w,generateMipmaps:!1,minFilter:Jt,magFilter:Jt}))(Math.min(i.capabilities.maxSamples,4)),c={value:null},l={value:null},h={value:new re},u=new Mt(new Vi(2,2),new Et({uniforms:{color:c},depthTest:!1,depthWrite:!1,blending:bn,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D color;void main(){gl_FragColor=texture2D(color,v);}"}));u.frustumCulled=!1,s.add(u),i.autoClear=!1;let d=!0,p=0,g=0,x=()=>{d=!0};function m(w){w.traverse(T=>{T.material&&(T.material.depthTest=!1,T.material.onBeforeCompile=y=>{y.uniforms.occluders=l,y.uniforms.screenSize=h,y.fragmentShader=`uniform sampler2D occluders; uniform vec2 screenSize;
`+y.fragmentShader.replace(/void\s+main\s*\(\s*\)\s*\{/,P=>P+"if(gl_FragCoord.z>texture2D(occluders,gl_FragCoord.xy/screenSize).r+0.00000035)discard;")})})}function f(w){d&&(i.getDrawingBufferSize(h.value),a.setSize(h.value.x,h.value.y),i.setRenderTarget(a),i.setClearColor(0,0),i.clear(),i.render(e,t),g=i.info.render.triangles,p++,i.setRenderTarget(null),c.value=a.texture,l.value=a.depthTexture,d=!1),i.render(s,r),w.visible&&i.render(w,t)}return{draw:f,attach:m,invalidate:x,info:()=>({staticDraws:p,staticTriangles:g,buffer:[a.width,a.height],samples:a.samples})}}var mt=(...i)=>new L(...i),{origins:Bn,routes:fh,cameras:ph,ports:B5,layers:Zr,closed:mh}=xi,z5=vi,qr=xi.finishes.map(([i,e,t,n])=>new ot(...e,t)),cm=xi.finishes.map(([i,e,t,n])=>new re(n,i.includes("gradient glass")?2:/glass|YAG/i.test(i)?1:/reflective/.test(i)?3:0)),hm=i=>i.node.startsWith("TABLE")||i.node==="PUMP_LOW_BOARD"?"lower":i.node.includes("FOUR_MIRROR")||i.node==="CW_LIFT_BOARD"?"lift":"upper";function gh(i=!1){let e=new Hi({side:Lt,shadowSide:Nt,shininess:52,specular:3425366});return e.onBeforeCompile=t=>{t.vertexShader=`attribute float kind; varying float surface; varying vec3 wp;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 surface=kind;wp=position;`),t.uniforms.pal={value:qr},t.uniforms.gloss={value:cm},t.uniforms.selected={value:i?1:0},t.fragmentShader=`uniform float selected; varying float surface; varying vec3 wp; uniform vec4 pal[${qr.length}];uniform vec2 gloss[${qr.length}];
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
  `)},F5(e)}function F5(i){let e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},i}var O5=gh(),dh=gh(!0),ji,um=0,Yr=new Map;function dm(i,e){ji||(ji=new Worker("./decode.js?v=2"),ji.onmessage=({data:{key:s,result:r,error:o}})=>{let a=Yr.get(s);Yr.delete(s),o?a.reject(new Error(o)):a.resolve(r)},ji.onerror=()=>{for(let s of Yr.values())s.reject(new Error("Cannot load mesh decoder"));Yr.clear(),ji.terminate(),ji=null});let t=++um,n=i?.buffer||i;return new Promise((s,r)=>{Yr.set(t,{resolve:s,reject:r}),ji.postMessage({key:t,bytes:n,rows:e},n?[n]:[])})}async function N5(i,e){let t=await dm(i,e),n=new vn;function s({name:r,ib:o,pos:a,norm:c,kinds:l}){let h=new Bt,u=lh(r,o,a,c,l);h.setIndex(new Tt(u.ib,1)),h.setAttribute("position",new Tt(a,3)),h.setAttribute("normal",new Tt(c,3,!0)),h.setAttribute("kind",new Tt(l,1));let d=new Mt(h,O5);d.name=r,d.castShadow=!0,d.receiveShadow=!0,u.optic&&d.add(u.optic),n.add(d)}return t.forEach(s),n}function fm(i,e){let[t,n,s]=i.lo,[r,o]=i.hi,a=r-t,c=o-n,l=[[t,n],[r,n],[r,o],[t,o]];i.node==="PHOTO_SPEC_BOARD"&&(l=[[5,0],[r,n],[r,o],[t,o],[t,640],[5,640]]);let h=new Ls(l.map(([C,S])=>new re(C,S)));if(i.node==="CRYO_EXT"){let C=new zi;C.absarc(275,225,37,0,Math.PI*2,!0),h.holes.push(C)}let u=new Ir(h,{depth:-s,bevelEnabled:!1,curveSegments:32});u.translate(0,0,s);let d=u.getAttribute("position"),p=u.getAttribute("uv");for(let C=0;C<d.count;C++)p.setXY(C,(d.getX(C)-t)/a,(d.getY(C)-n)/c);let g=i.node.startsWith("TABLE"),x=Math.floor(t/25),m=Math.floor(n/25),f=Math.ceil(r/25)-x+1,w=Math.ceil(o/25)-m+1,T=new Uint8Array(f*w);for(let[C,S]of i.holes)C<t+3||C>r-3||S<n+3||S>o-3||(T[(S/25-m)*f+(C/25-x)]=255);let y=new Sr(T,f,w,zr,rn);y.needsUpdate=!0;let P=new Hi({color:g?4543328:2436665,map:y,specular:2108214,shininess:24}),I=new Hi({color:g?3622229:2173752});P.onBeforeCompile=C=>{C.uniforms.rect={value:new ot(t,n,a,c)},C.fragmentShader=`uniform vec4 rect;
`+C.fragmentShader.replace("#include <map_fragment>",`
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
  `)};let A=new Mt(u,e?hh(y,t,n,a,c,g):[F5(P),F5(I)]);return A.matrixAutoUpdate=!1,A.matrix.set(...i.m.flat()),A.receiveShadow=!0,A.castShadow=!g,A.name=hm(i),A.userData.cover=i.node==="CRYO_EXT",A}async function _h(i,e,t){let n=document.createElement("canvas"),s=n.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"high-performance"});if(!s)throw Error("WebGL unavailable");let r=new jo({canvas:n,context:s,alpha:!0}),o=r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info"),c=a?o.getParameter(a.UNMASKED_RENDERER_WEBGL):"",l=!c||/Basic Render|SwiftShader|llvmpipe|WARP|software|softpipe|lavapipe|swrast/i.test(c);l&&(O5=U5(qr,!1),dh=U5(qr,!0));let h=await fetch(l?"./lod0.bin":"./base.bin",{signal:AbortSignal.timeout?.(6e4)});if(!h.ok)throw Error("HTTP "+h.status);let u=h.headers.has("content-encoding")?0:Number(h.headers.get("content-length")),d=u>0&&h.body?new Uint8Array(u):new Uint8Array(await h.arrayBuffer());if(u>0&&h.body){let ee=0,fe=-1,Ie=h.body.getReader();for(;;){let{value:De,done:E}=await Ie.read();if(E)break;d.set(De,ee),ee+=De.length,(ee===u||ee/u-fe>.015)&&(fe=ee/u,t(fe))}if(ee!==u)throw Error("incomplete bench")}r.shadowMap.enabled=!l,r.shadowMap.type=to,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let p=r.domElement;p.setAttribute("aria-label","Pump\u2013probe optical bench. Drag to rotate, pinch or scroll to zoom, and click a component to inspect it."),i.append(p);let g=new Fi,x=new Sn(-1,1,1,-1,1,19e3);x.up.set(0,0,1),x.position.set(3e3,-5200,3700);let m=new Xs(x,p);m.enableDamping=!1,m.rotateSpeed=.72,m.zoomSpeed=1.04,m.maxPolarAngle=Math.PI*.493,m.minPolarAngle=.008,m.screenSpacePanning=!0,m.zoomToCursor=!0;let f=new Ur(14938879,6516872,1.04);f.position.set(0,0,1),g.add(f);let w=new Gi(16774111,2.32),T=new Gi(10406911,1.92),y=new Gi(16763068,.5);w.castShadow=!0,w.shadow.mapSize.setScalar(2048),w.shadow.bias=-38e-5,w.shadow.normalBias=.4,T.position.set(100,120,96),y.position.set(120,-45,26),g.add(w,w.target,T,y);let P=await N5(d),I=P.children.slice();g.add(P);let A=xi.plates.map(ee=>fm(ee,l));P.add(...A);let C=new Map,S=uh(r,g,x,l),M=l?sh(C,N5,P,pe,e):ih(vi,C,N5,P,pe,e),R=ch(r,g,P,S,l),O="both",B=2,G="",X="",z="",te=I.filter(ee=>ee.children[0]?.userData.finish==="mirror").map(ee=>ee.name),k=ee=>ee==="insert"?"CW_FLIP_BS":ee==="blade"?"SPEC_SHUTTER":ee;function oe(ee){return ee==="blade"&&B<4||ee==="insert"&&B!==1||ee==="CW_FLIP_BS"&&B===1?!1:G?k(ee)===G:O==="both"||Zr[ee]==="lift"||Zr[ee]===O}function pe(ee=!1){S.invalidate(),ee&&(r.shadowMap.needsUpdate=!0);for(let fe of I){let Ie=fe.name,De=C.get(Ie),E=De&&M.used(Ie);fe.material=k(Ie)===z?dh:O5,De&&(De.material=fe.material),fe.visible=oe(Ie)&&!E,De&&(De.visible=oe(Ie)&&!!E)}for(let fe of A)fe.visible=!G&&(O==="both"||fe.name==="lift"||fe.name===O||fe.userData.cover)}let ye=[],Fe="",We=!1,je=null;function $e(ee,fe,Ie,De,E,$){let q=fe==="CW_FLIP_BS"&&B===1?"insert":fe,J=Fe!==q,Z=[],he=mt();if(We=$||ee<(We?1230:1100),We||q)for(let b of I){let _=b.name;if(!vi[_]||!oe(_))continue;if(_===q){Z.push([_,-100]);continue}if(!We)continue;let N=b.geometry.boundingSphere;he.copy(N.center).project(x);let W=Math.max(0,Math.abs(he.x)-1.12)*(x.right-x.left)/2/x.zoom,ne=Math.max(0,Math.abs(he.y)-1.12)*(x.top-x.bottom)/2/x.zoom;if(W*W+ne*ne>N.radius*N.radius||De&&(!l||ee>640))continue;Bn[_]&&_!=="CW_FLIP_BS"&&he.fromArray(Bn[_]).project(x);let Y=Math.hypot(he.x,he.y),Ee=q&&Bn[q]&&Bn[_]?mt(...Bn[_]).distanceTo(mt(...Bn[q])):1/0,de=ye.includes(_)&&!J,we=Math.max(Math.abs(he.x),Math.abs(he.y))<=1.06;(Y<1.46||de&&Y<2.05||Ee<135)&&Z.push([_,(we?-1.25:0)+(Ee<135?-.9:0)+(de?-.55:0)+Y])}let se=[],me=114e4,Be=b=>{!vi[b]||!oe(b)||se.includes(b)||(l?se.length>=16:se.length>=12||vi[b].indices/3>me)||(se.push(b),me-=vi[b].indices/3)};if(q&&Be(q),$&&!De)for(let b of["ND","BS_PM","PM_IRIS","POWER","PM_TURN","R05","R06"])Be(b);je||(je=mt()),E||je.copy(m.target);let ke=je.distanceTo(m.target)>ee*.12;(De||E&&!ke)&&We&&!G&&ye.forEach(Be);for(let[b]of Z.sort((_,N)=>_[1]-N[1]))Be(b);if(ye=se,Fe=q,M.schedule(se,q,Ie,x.zoom*r.getPixelRatio()),(E||De)&&R.cancel(),!E&&!De&&!G&&ee<720){let b=se.find(_=>te.includes(_));b&&R.select(b,Ie)}}x.frustum=new mi;for(let ee of I)ee.geometry.computeBoundingSphere(),ee.geometry.computeBoundingBox();function K(ee,fe,Ie,De,E){(O!==ee||B!==fe||G!==Ie||z!==E)&&R.release(),O=ee,B=fe,G=Ie,z=E,pe();let $=[O,B,Ie,De?.join()].join("/");if($===X)return;X=$;let q=De?Math.max(320,De[3]||0):2580;w.target.position.fromArray(De||[1500,1010,0]),w.position.copy(w.target.position).addScaledVector(mt(-.49,-.58,1.2),q),Object.assign(w.shadow.camera,{left:-q,right:q,bottom:-q,top:q,near:1,far:4*q}),w.shadow.camera.updateProjectionMatrix(),w.shadow.normalBias=De?.58:1.8,r.shadowMap.needsUpdate=!0}let Q=new Nr;function Se(ee,fe){Q.setFromCamera(new re(ee,fe),x);let Ie=[];for(let E of I)oe(E.name)&&Q.ray.intersectsBox(E.geometry.boundingBox)&&Ie.push(E);for(let E of A)E.visible&&Ie.push(E);let De=Q.intersectObjects(Ie,!0)[0];for(let E of["PM_IRIS","PH","COMMON_AP","COMMON_AP2","AP_P1","AP_P2","AP_W1","AP_W2","AP_W3","AP_W4","CW_A1","CW_A2"]){if(!oe(E))continue;let $=mt(...Bn[E]),q=mt(...B5[E]),J=q.dot(Q.ray.direction);if(Math.abs(J)<.01)continue;let Z=q.dot($.clone().sub(Q.ray.origin))/J;if(Z>0&&(!De||Z<De.distance)&&Q.ray.at(Z,mt()).distanceTo($)<11)return E}return De&&vi[k(De.object.name)]?k(De.object.name):""}return{renderer:r,canvas:p,cam:x,controls:m,pick:Se,show:K,lod:$e,view:S,software:l,backend:c,retry:M.retry,stats:()=>({...M.stats(),...S.info(),software:l,backend:c,mirror:R.active(),mirrorCount:te.length,drawnHD:[...C].filter(([ee,fe])=>fe.visible).map(([ee])=>ee),glass:I.filter(ee=>ee.children[0]?.userData.finish==="filter").map(ee=>ee.name),visible:I.filter(ee=>oe(ee.name)).map(ee=>ee.name)})}}var[na,Jr,k5,xh,vh,pm,ta,mm,gm,yh,Mh,_m,Sh,xm]=fh,Qn={bench:16,cw:16,white:10,detail:6.8},H5={bench:[["Pump","#ff6653"],["Monitor","#ffba57"],["Seed","#ffe276"],["Probe","#72eda2"],["Common","#ffbbc9"],["Signal","#58daff"]],detail:[["Pump","#ff6653"],["Monitor","#ffba57"]],cw:[["CW","#c592ff"],["Signal","#58daff"]],white:[["Illumination","#fff4df"],["Imaging","#abacff"]]};function yi(i){return i.reduce((e,t,n)=>n?e+mt(...t).distanceTo(mt(...i[n-1])):0,0)}function vm(i,e,t){return e*yi(i.points.slice(0,i.ids.indexOf(t)+1))/yi(i.points)}var V5={points:[[1539,370,135],...na.points.slice(13,17),[1758,575,135]],ids:["","R05","ND","BS_PM","R06",""]};function ym(i,e){let t=l=>H5[i][l][1],n=(l,h)=>{let u=vm(l,h,"BS_PM");return[[l,0,h,t(0)],[Jr,u,u+h*yi(Jr.points)/yi(l.points),t(1)]]};if(i==="detail")return n(V5,3.8);if(i==="white")return[[Sh,0,4.5,t(0)],[xm,4.9,9.3,t(1)]];let s=7*yi(k5.points)/(yi(k5.points)+yi(xh.points)),r=i==="cw",o=r?[[yh,0,6.1,t(0)],[Mh,6.35,10.5,t(0)]]:[...n(na,7),[k5,0,s,t(2)],[xh,s,7,t(3)],[vh,7,10.5,t(4)]],a=t(r?1:5),c=e>=4?{family:ta.family,ids:ta.ids.slice(0,-2).concat("SPEC_SHUTTER"),points:ta.points.slice(0,-2).concat([mh])}:r?_m:ta;return o.push([pm,10.94,13,a],[c,13.24,15.1,a]),e<4&&o.push([e===3?gm:mm,15.34,15.69,a]),o}function bh(i,e){let t=ym(i,e),n={},s=[],r=i==="white"?0:Qn[i],o=[],a=[],c=[],l=[],h=[],u=[],d=[];for(let[C,S,M,R]of t){let O=S,B=C.points,G=[O],X=yi(B)/(M-S);for(let z=1;z<B.length;z++){let te=B[z-1],k=B[z],oe=O+mt(...te).distanceTo(mt(...k))/X;n[C.ids[z-1]]??=O,n[C.ids[z]]??=oe,["F4","CW_LIFT_HIGH"].includes(C.ids[z])&&(r=oe);let pe=new Ye(R);for(let[ye,Fe]of[[0,-1],[1,-1],[1,1],[0,-1],[1,1],[0,1]]){o.push(...te),a.push(...k),h.push(ye,Fe),c.push(O,oe),l.push(...pe.toArray());let We=C===vh&&z>C.ids.indexOf("BS_QD")||C===Mh||C===yh&&z>C.ids.indexOf("CW_FLIP_BS")||C===Sh&&z>C.ids.indexOf("IM_ILLUM_BS");u.push(S,We?1:0),d.push(C===Jr||C===V5&&z>2||C===na&&z>14?1:0)}G.push(oe),O=oe}s.push({pts:B.map(z=>mt(...z)),span:G})}let p=new Bt;p.setAttribute("atten",new Dt(d,1));for(let[C,S,M]of[["position",o,3],["destination",a,3],["segment",c,2],["tint",l,3],["corners",h,2],["limits",u,2]])p.setAttribute(C,new Dt(S,M));let g={view:{value:new re(1,1)},time:{value:0},size:{value:i==="detail"?1.25:1},sweep:{value:1},isFull:{value:i==="white"?2:i==="detail"?0:1}};g.transmission={value:1},g.upper={value:0};let x=new Et({transparent:!0,depthWrite:!1,depthTest:!0,blending:Ns,premultipliedAlpha:!0,side:Lt,forceSinglePass:!0,uniforms:g,vertexShader:`attribute vec3 destination,tint;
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
 }`}),m=new Mt(p,x);m.renderOrder=5,m.frustumCulled=!1;let f=new vn;f.add(m);let w=document.createElement("canvas");w.width=w.height=96;let T=w.getContext("2d"),y=T.createRadialGradient(48,48,0,48,48,48);for(let[C,S]of[[0,1],[.09,1],[.2,.68],[.5,.18],[1,0]])y.addColorStop(C,"rgba(255,255,255,"+S+")");T.fillStyle=y,T.fillRect(0,0,96,96);let P=new Oi(w),I=t.map(([C,S,M,R])=>{let O=new Mr(new Ps({map:P,color:R,transparent:!0,depthWrite:!1,blending:Ns}));return O.renderOrder=7,f.add(O),O});function A(C,S,M,R,O,B,G){G==="lower"&&(C=Math.min(C,r)),f.visible=S&&C>0,g.view.value.set(M,R),g.time.value=C,g.transmission.value=B,g.upper.value=G==="upper"?1:0,g.size.value=Math.min(1.55,.94+O.zoom*.1),I.forEach((X,z)=>{let{pts:te,span:k}=s[z],oe=t[z][0],pe=k.findIndex((ye,Fe)=>Fe&&ye>=C);if(X.visible=!1,!(C<k[0]||G==="lower"&&C===r)){if(pe>0)X.position.lerpVectors(te[pe-1],te[pe],(C-k[pe-1])/(k[pe]-k[pe-1]));else if(z===t.length-1||oe===Jr&&i==="detail"||oe.ids.at(-1)==="CRYO_EXT"&&C<t[z+1][1])X.position.copy(te.at(-1));else return;X.material.opacity=oe===Jr||(oe===na||oe===V5)&&C>n.ND?B:1,X.visible=G!=="upper"||X.position.z>=418,X.scale.setScalar(Math.min(100,36/O.zoom))}})}return{grp:f,update:A,timesAt:n,lowerEnd:r,segments:o.length/18,dispose(){f.removeFromParent(),p.dispose(),x.dispose(),P.dispose(),I.forEach(C=>C.material.dispose())}}}var En={},zn;function Le(i,e,t,n=""){En[i]={id:i,name:e,what:t,family:zn,alias:n}}function ei(i,e,t,n){i.split(" ").forEach((s,r)=>Le(s,e+" "+(r+1),t[r],n))}function ct(i,e,t="Turning mirror"){Le(i,t+" \xB7 "+i,"Steers the beam toward "+e+".","mirror fold")}zn="Source";Le("LASER","Femtosecond laser","The laser supplies ultrafast pulses. One branch generates the white-light probe; the other drives the optical parametric amplifier.","femtosecond source");Le("BS_SRC","Source beam splitter","Inside the cover, a splitter divides the laser output between the probe arm and the amplifier. The animation starts at the external ports.");Le("OPA_INPUT","Amplifier input","The covered path delivers fundamental pulses to the optical parametric amplifier. The internal path is omitted.");Le("OPA","Optical parametric amplifier","The amplifier produces tunable pump pulses. They leave through the side port and travel toward R01.","pump");zn="Pump";ct("R01","R02 at the first vertical board");ct("R02","the lower mirror P_F1");ei("P_F1 P_F2 P_F3 P_F4","Height adjustment mirror",["Lifts the pump from the amplifier output.","Turns the beam horizontally at the top of the short board.","Turns the elevated beam back down.","Returns the beam to the horizontal level with the remaining optics on this deck."],"fold mirror");Le("U_P_PLATE","Long-pass filter","Passes the longer-wavelength part of the pump and suppresses wavelengths below the cutoff.","LP");Le("AP_P1","Pump entrance iris","Defines the pump aperture before the delay line.","aperture");ct("R03","the delay line entrance mirror R04");ct("R04","DL1 on the moving carriage");Le("DELAY_STAGE","Delay stage","Moving both mirrors together changes the round-trip distance and therefore the arrival time of the pump relative to the probe.","delay line translation");ct("DL1","DL2 on the same carriage to fold the delay path","Delay mirror");ct("DL2","R05 along a path parallel to the incoming beam but in the opposite direction","Delay mirror");ct("R05","the variable neutral-density filter");Le("ND","Variable ND filter","The stage moves a density gradient through the pump. The slider illustrates the change in brightness after the filter, including the monitor arm.","neutral density motor");Le("BS_PM","Monitor beam splitter","The transmitted pump continues to R06. The reflected fraction turns through 90\xB0 into the power monitor.");zn="Monitor";ct("PM_TURN","the independent iris in front of the power sensor","Monitor mirror");Le("PM_IRIS","Monitor iris","This separate aperture limits the beam reaching the sensor. The sensor behind it measures power.","aperture");Le("POWER","Power sensor","The monitor beam terminates at the active area. The model shows a reference housing.","power meter");zn="Pump";ct("R06","L_P1 before the optical chopper");Le("L_P1","Pre-chopper lens","Concentrates the pump at the opening in the chopper wheel.");Le("CHOP","Optical chopper","The rotating blades periodically interrupt the pump, modulating its intensity for synchronous detection.");ct("R07","the lens after the chopper");Le("L_P2","Post-chopper lens","Works with the first lens to shape the beam leaving the chopper.");ct("R08","the last pump iris before the combiner");Le("AP_P2","Pump alignment iris","Helps align the pump with the final mirror and beam combiner.","aperture");ct("R09","the combiner where pump and probe meet");zn="Probe";for(let i=1;i<=7;i++)ct("W0"+i,i===7?"the focusing lens before the YAG crystal":"W0"+(i+1)+" along the folded fundamental path","Fundamental mirror");Le("L_W","Continuum focusing lens","Focuses the ultrafast pulses from the source splitter into the YAG crystal.");Le("YAG","YAG crystal","The focused pulses generate a broadband white-light probe. Green identifies its path in the model.","continuum");Le("CURVE1","Collection mirror","Collects the diverging white light from the crystal and sends it toward the first probe iris.","curved");Le("AP_W1","Probe iris 1","Limits the white light collected after the YAG crystal.","aperture");ct("W08","W09 in the probe arm");ct("W09","the next turning mirror W10");ct("W10","the second probe iris and the curved mirrors");Le("AP_W2","Probe iris 2","Defines the beam entering the pair of shaping mirrors.","aperture");Le("CURVE2","Beam shaping mirror 1","Reflects the probe toward CURVE3. Together the curved surfaces reshape the beam.");Le("CURVE3","Beam shaping mirror 2","Sends the shaped probe through the iris toward the short-pass filter.","curved");Le("AP_W3","Probe iris 3","Limits the probe after the shaping mirrors.","aperture");Le("U_W_PLATE","Short-pass filter","Selects the short-wavelength part of the probe and suppresses wavelengths above the cutoff.","SP");ct("W11","the passive probe attenuator");Le("U_W_BAR","Probe ND filter","Attenuates the probe independently of the motorized pump filter. Its optical density has not been confirmed.","neutral density");ct("SRC_M1","the last probe iris before the combiner");Le("AP_W4","Probe iris 4","Sets the probe aperture before the two arms meet.");zn="Common";Le("COMB","Beam combiner","Transmits the probe and reflects the pump onto a common axis.","merge dichroic");Le("COMMON_ND15","Common ND15 filter","Attenuates both beams before they pass through the shared irises.","neutral density");ei("COMMON_AP COMMON_AP2","Shared iris",["Sets the aperture for the combined beams.","Together with the first iris, checks alignment along the shared axis."],"aperture");Le("COMMON_L1","Common-path lens","Shapes the combined beams before they reach the vertical mirror board.");ei("F1 F2 F3 F4","Lift mirror",["Directs the combined beams up the tall vertical board.","Folds the rising path diagonally down to F3.","Turns the beams upward for the second climb.","Turns the beams horizontally toward G1 on the upper deck."],"fold mirror");ct("G1","the beam splitter at the cryostat");Le("BS_QD","Cryostat beam splitter","Reflects the incoming beams toward the sample and transmits returning light into the collection path.");ct("CRYO_FOLD1","the cage mirror above the cryostat. The signal retraces this segment");Le("KCB2","Cage mirror","Turns the horizontal path down into the cryostat. Returning light passes through the same interface.");Le("CRYO_EXT","Cryostat","Light enters from above. The model stops at the external port and resumes there with the returning signal.","sample cryostage");zn="Signal";Le("L_RET1","Collection lens","Receives light transmitted by the cryostat splitter. The microscope also uses this part of the path.");Le("IM_COUPLER","Imaging coupler","Couples in the separate white-light imaging arm. The spectroscopy signal continues along the main axis to L_RET2.");ei("L_RET2 L_RET3 L_RET4","Relay lens",["Receives the signal after the imaging coupler.","Relays the beam between L_RET2 and L_RET4.","Delivers the collected light to the input of the scanning mirrors."],"collection");Le("GALVO","XY scanning mirrors","The galvanometers steer light by reflection to map the sample plane. The model shows their external ports, with no transmitted imaging branch.","mapping galvo");ei("L_SCAN1 L_SCAN2","Scan lens",["Receives light from the reflective scanner output.","Relays the scanned beam toward the spectrometer arm."],"scan");ct("SIG_FOLD","the second turning mirror on the upper deck");ct("SIG_FOLD2","the short vertical board near the spectrometer");Le("SIG_LIFT_LOW","Lower relay mirror","Raises the signal directly from the upper optical axis to the next mirror.","lift");Le("SIG_LIFT_HIGH","Upper relay mirror","Turns the beam horizontally at the entrance height of the spectrometer.","lift");Le("PH","Spectrometer iris","Defines the aperture of the signal approaching the entrance optics.");ct("SPEC_FOLD","the focusing assembly in front of the spectrometer");Le("L_SPEC","Slit focusing lens","Focuses the collected signal onto the entrance slit.");Le("SPEC_SHUTTER","Entrance shutter","Controls the light reaching the slit. When closed, the animation stops at the shutter blade.");Le("SL","Entrance slit","The slit width affects how much light enters the instrument and how well it can separate nearby wavelengths.");Le("SPEC","Spectrometer","Separates light by wavelength. The model shows the external ports and routes the signal to one detector at a time.");Le("CCD2","Rear detector","Receives the spectrum from the rear output port. The side port is inactive in this configuration.","camera CCD");Le("SIDE_DETECTOR","Side detector","Proposed mounting position for an alternate detector at the side port.","camera CCD");zn="CW";Le("CW_LASER","CW laser","Provides continuous excitation. In CW mode, the beam travels through the scanner to the sample.","PL");ei("CW_L1 CW_L2","CW lens",["Shapes the light from the continuous-wave source.","Works with the first lens to deliver the beam to the turning mirrors."],"CW");for(let i=1;i<=4;i++)ct("CW_M"+i,i===4?"the six-position filter wheel":"CW_M"+(i+1)+" in the continuous-wave arm");Le("CW_FW","Filter wheel","Selects a filter by rotating one of six positions into the CW beam.");Le("CW_ND","CW variable ND filter","Adjusts the continuous excitation independently of the pump attenuator.","neutral density");ct("CW_M5","the lower CW lift mirror");Le("CW_LIFT_LOW","Lower CW lift mirror","Reflects the continuous-wave beam vertically up from the lower deck.");Le("CW_LIFT_HIGH","Upper CW lift mirror","Reflects the rising beam toward the upper turning mirror.");ct("CW_UPPER_M","the pair of alignment irises");ei("CW_A1 CW_A2","CW alignment iris",["Defines the beam position after the lift mirrors.","Checks alignment before the flip-in splitter."],"iris");Le("CW_FLIP_BS","Flip-in beam splitter","In CW mode the splitter directs excitation into the scan optics. It retracts for pump\u2013probe measurements.");zn="Imaging";Le("IM_WHITE_SOURCE","White-light illuminator","Illuminates the sample for imaging. This source is separate from the white light generated in the YAG crystal.");ei("IM_L1 IM_L2 IM_L3","Illumination lens",["Collects light from the illuminator.","Shapes the beam between the first and third lenses.","Delivers the illumination to the beam splitter."],"illumination");Le("IM_ILLUM_BS","Illumination splitter","Routes illumination toward the coupler and separates the returning image for the camera.");ct("IM_CAM_M","the camera optics");ei("IM_CAM_L2 IM_CAM_L1","Camera lens",["Receives the image from the turning mirror.","Directs the image onto the camera sensor."],"image");Le("IM_CAMERA","Imaging camera","Records the sample image under separate white-light illumination. This branch bypasses the scanning mirrors.");var wh="./bench.webp",ie=i=>document.getElementById(i),kn=Object.keys(En),Ah=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#'+i+'I"/></svg>';for(let i of document.querySelectorAll("[data-i]"))i.innerHTML=Ah(i.dataset.i),i.setAttribute("aria-label",i.title);var Ch={Pump:"#ff8978",Monitor:"#ffba57",Probe:"#72eda2",Common:"#ffbbc9",Signal:"#58daff",Source:"#ffe276",CW:"#c592ff",Imaging:"#abacff"},Rh=matchMedia("(prefers-reduced-motion: reduce)").matches,Zs=ie("seek"),W5=ie("stage"),Th=ie("rate"),Mm=ph.NM_01_Survey.matrix.slice(0,3).map(i=>i[2]),G5={both:[[1510,961,105],Mm,3970,1940],lower:[[1522,927,64],[.1,-1,2.7],3500,2020],upper:[[2045,1090,485],[.27,-1,2.15],2490,1360],merge:[[2340,657,291],[-.79,.8,.69],1160,784],end:[[1630,935,520],[.58,-1,1.1],1290,770],detail:[[1756,424,84],[-.57,-1,1.19],608,445],imaging:[[2460,1185,495],[.38,-1,2.1],1340,970]},Je,ri,pt="bench",es=2,Si="both",Xt="both",tt="",kt=!1,X5="",Ph=!1,gt=0,Pt=0,wt=16,aa=1,St=!1,Vn=!0,q5=!0,Qr=.82,Y5=0,An=0,Ih=0,Qi=0,wn=null,$r=!0,ni=!0,Kr=!1,jr="",e0=!1,Lh="",Js=!1,qs=0,oa=60,ra=0,Ks=!1,Eh=-1,fn=null;function Dh(){oa=Number(ie("fps").value)||(Je.software||matchMedia("(pointer:coarse)").matches?60:120);let i=Je.backend.match(/(?:RTX|GTX|Radeon|Arc)\s+[\w -]+/i)?.[0]?.trim();ie("renderMode").textContent=(Je.software?"Software rendering":i||"WebGL 2")+" \xB7 "+oa+" fps limit",qs=0}function Sm(i,e){ie("transfer").hidden=!i,ie("transfer").firstElementChild.textContent=i,ie("retry").hidden=!e}var bm=new ut;function Uh(i){let e=z5[i==="CW_FLIP_BS"&&es===1?"insert":i],t=e.lo.map((p,g)=>(p+e.hi[g])/2),n=Bn[i]?.slice()||t.slice(),s=B5[i]||[.6,-1,0],[r,o]=s,a=[r-.33*o,o+.33*r,.56],c=188,l=152;if(Math.hypot(r,o)<.3&&(a=[.74,-1,.72]),/^F[1-4]$|^P_F|^CW_LIFT/.test(i)&&(a=[r*.8,i.startsWith("CW")?-1:1,.58]),/^SIG_LIFT/.test(i)&&(a=[-1,-.65,.65]),/^LASER$|^OPA$|^CRYO_EXT$|^SPEC$|^SIDE_DETECTOR$|^CCD2$|^DELAY_STAGE$|^CW_LASER$|^IM_CAMERA$|^OPA_INPUT$/.test(i)){n=t,a=[.58,-1,.85];let p=e.hi.map((g,x)=>g-e.lo[x]);c=Math.max(...p)*1.55,l=(p[2]+.55*Math.max(...p))*1.28}else n[2]-=10;let h={U_W_BAR:[[1898.45,705,129],[.56,-1,.59],151,105],DELAY_STAGE:[[1252,350,62],[-.29,.67,1.45],664,368],GALVO:[[2082,953,517],[1,.62,.76],293,191],ND:[[1747,434,97],[-.44,-1,1.06],464,278],BS_PM:[[1726,477,124],[.73,-1,1.42],176,135],POWER:[[1865,254,114],[-.78,1,.61],193,156],PM_IRIS:[[1865,337,123],[-.69,.94,.63],170,127],PM_TURN:[[1865,480,125],[-1,-.81,.64],147,108],R06:[[1724,575,127],[.6,-1,.94],134,100],CHOP:[[1810,575,100],[-1,.38,.58],250,181],CW_LASER:[[1060,1435,128],[.8,-1,.69],251,174],OPA_INPUT:[[887,690,124],[.62,-1,.77],539,358],IM_CAMERA:[[2256,1600,530],[1,-.56,.53],172,139],CW_FLIP_BS:[es===1?[2075,1175,520]:[2087,1162,481],[.86,-1,1.3],209,153],BS_SRC:[[1152,900,110],[.68,-1,.93],369,234],KCB2:[[2800,838,530],[1,-.6,1],243,179],SL:[[1552,844,584],[1,-1,.7],215,146],SPEC_SHUTTER:[[1571,844,584],[.53,-1,1],166,138],L_SPEC:[[1595,844,567],[.35,-1,.62],220,190],CW_FW:[[1975,1435,106],[-1,-.53,.57],256,207]},u={SIG_LIFT_LOW:[-.12,1,.57],AP_P2:[-.84,-.78,.83],COMB:[.64,-1,1.51],SIDE_DETECTOR:[-1,-.45,.84],IM_CAM_L2:[-.7,-1,.94],SL:[.05,-1,.75],W01:[-1,-.23,.81],SPEC_FOLD:[-.31,1,.92],L_RET3:[.63,-1,.94],SPEC_SHUTTER:[.18,-1,.82],CW_A1:[.64,1,.9],PH:[.72,1,.83],R06:[.41,-1,.96]},d=h[i]||[n,a,c,l];return i.startsWith("COMMON_")?d[1]=[-.88,.85,.98]:i.startsWith("IM_L")?d[1]=[-.66,-1,.98]:u[i]&&(d[1]=u[i]),d}function Nh(i,e,t){let{cam:n,controls:s}=Je;s.target.copy(i),n.position.copy(i).addScaledVector(e,5400),n.zoom=gt/t,n.updateProjectionMatrix(),s.update(),$r=!0,ni=!0}function Tm(i,e=!1){let{cam:t,controls:n}=Je,s=gt/Pt<.78,[r,o,a,c]=s&&i===G5.both?[[1500,980,140],[1,-.13,1.46],2680,3240]:i,l=mt(...o).normalize(),h=ie("bar").offsetHeight+(tt&&Pt>535?Math.max(100,ie("info").offsetHeight)+14:0)+32,u=Math.max(a,c*gt/Math.max(104,Pt-h-40)),d=mt().crossVectors(l,mt().crossVectors(mt(0,0,1),l)).normalize(),p=mt(...r).addScaledVector(d,-u/gt*((h-40)*.44+(i===G5.both&&!s?34:0)));if(tt&&Pt<=535&&p.addScaledVector(mt().crossVectors(mt(0,0,1),l).normalize(),-u*.16),wn=null,fn=null,e0=!1,Ks=!1,clearTimeout(ra),e||Rh||Je.software&&Xt==="follow")Nh(p,l,u);else{let g=n.target.clone(),x=t.position.clone().sub(g).normalize(),m=gt/t.zoom;wn={at:p,eye:l,width:u,a:g,e:x,startWidth:m,start:performance.now(),ms:Xt==="follow"?Tn.clamp(550/aa,160,670):515}}Gt()}function Fh(){return pt==="white"?"imaging":pt==="detail"?"detail":pt==="cw"?wt<ri.lowerEnd?"lower":wt<14?"upper":"end":wt<6.82?"lower":wt<ri.lowerEnd?"merge":wt<14?"upper":"end"}function ii(i=!1){let e=Xt==="follow"?Fh():Xt,t=tt?Uh(tt):G5[e];if(kt&&tt){let n=z5[tt==="CW_FLIP_BS"&&es===1?"insert":tt],s=Math.hypot(...n.hi.map((r,o)=>r-n.lo[o]))*1.07;t=[n.lo.map((r,o)=>(r+n.hi[o])/2),t[1],s,s]}tt?Si=Zr[tt]==="lift"?/^(F1|F3|CW_LIFT_LOW)$/.test(tt)?"lower":"both":Zr[tt]:Si=e==="lower"||e==="detail"||e==="merge"?"lower":e==="both"?"both":"upper",St&&J5()&&(St=!1,An=0,si()),X5=e,Je.show(Si,es,kt?tt:"",tt?[...t[0],t[2]]:null,tt),Tm(t,i)}function Oh(){if(!Je)return;let i=Math.min(gt,Pt);if(gt=W5.clientWidth,Pt=W5.clientHeight,!gt||!Pt)return;let{renderer:e,cam:t,controls:n}=Je;e.setDrawingBufferSize(gt,Pt,Math.min(devicePixelRatio,2,Math.sqrt((Je.software?375e4:58e5)/(gt*Pt)))),Je.canvas.style.width=gt+"px",Je.canvas.style.height=Pt+"px",Je.view.invalidate(),Object.assign(t,{left:-gt/2,right:gt/2,top:Pt/2,bottom:-Pt/2}),t.updateProjectionMatrix(),n.minZoom=gt/Math.max(6800,3600*gt/Pt),n.maxZoom=gt/Math.min(63,70*gt/Pt),e0&&i?(t.zoom=Tn.clamp(t.zoom*Math.min(gt,Pt)/i,n.minZoom,n.maxZoom),t.updateProjectionMatrix(),n.update(),ni=!0,Gt()):ii(!0)}function si(){ie("play").innerHTML=Ah(St?"pause":"play"),ie("play").setAttribute("aria-label",St?"Pause":"Play");for(let[i,e]of Object.entries({power:Vn,solo:kt,views:!ie("menu").hidden,search:!ie("find").hidden}))ie(i).setAttribute("aria-pressed",String(e));ie("legend").style.opacity=Vn?1:.39,ie("config").hidden=pt!=="bench",ie("angles").querySelector("[value=lower]").disabled=pt==="white",ie("angles").querySelector("[value=upper]").disabled=pt==="detail";for(let i of document.querySelectorAll(".options button"))i.classList.toggle("active",i.value===pt||i.value===Xt&&!tt);Zs.max=Qn[pt],ie("trans").style.setProperty("--p",Qr*100+"%"),ie("percent").textContent=Math.round(Qr*100)+"%"}function Z5(){es=pt==="cw"?1:pt==="bench"?2+ +(ie("port").value==="side")+2*Number(ie("shutter").checked):2,ri?.dispose(),ri=bh(pt,es),Je.view.attach(ri.grp),ie("legend").innerHTML=H5[pt].map(([i,e])=>'<span style="--light:'+e+'">'+i+"</span>").join(""),jr="",si()}function Gt(){$r=!0,!Qi&&!Js&&!document.hidden&&(Qi=requestAnimationFrame(Em))}function Bh(i,e){let{cam:t,controls:n}=Je,s=i.clone().unproject(t);t.zoom=Tn.clamp(t.zoom*e,n.minZoom,n.maxZoom),t.updateProjectionMatrix();let r=s.sub(i.clone().unproject(t));t.position.add(r),n.target.add(r),n.update(),ni=!0}function Em(i){if(Qi=0,!Ph||Js||document.hidden)return;if((St&&An||wn||Ks)&&i+.35<qs){Gt();return}let e=1e3/oa;if(qs=(i-qs>e||qs-i>.35?i:qs)+e,St&&(wt+=An?Math.min(500,i-An)*aa/1e3:0,wt>=Qn[pt]&&(q5?wt%=Qn[pt]:(St=!1,wt=Qn[pt],si())),$r=!0),An=St?i:0,Xt==="follow"&&!tt&&Fh()!==X5&&ii(),fn){let s=Tn.clamp((i-fn.start)/100,0,1),r=fn.delta*(1-s)*(1-s);Bh(fn.point,Math.exp(fn.left-r)),fn.left=r,s===1&&(fn=null)}if(wn){let{a:s,at:r,e:o,eye:a,width:c,startWidth:l,start:h,ms:u}=wn,d=Tn.clamp((i-h)/u,0,1);d=d*d*(3-2*d);let p=c/l,g=Math.abs(1-p)<.001?d:(1-Math.pow(p,d))/(1-p);Nh(s.clone().lerp(r,g),o.clone().lerp(a,d).normalize(),l*Math.pow(p,d)),d>=1&&(wn=null)}if(!$r)return;let{cam:t,view:n}=Je;if(t.updateMatrixWorld(),ni&&(n.invalidate(),t.frustum.setFromProjectionMatrix(bm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),Je.lod(gt/t.zoom,tt,Gt,!!wn,Ks,pt==="detail"&&!tt&&!e0&&X5==="detail"),ni=!1),ri.update(wt,Vn&&!kt,gt,Pt,t,Math.sqrt(Qr),Si),n.draw(ri.grp),Y5++,Ih=i,Y5===1&&performance.mark("bench-ready"),jr===""||St&&i-jr>=60||!St&&Math.abs(Number(Zs.value)-wt)>.005){jr=i,Zs.value=wt,Zs.style.setProperty("--p",wt/Qn[pt]*100+"%");let s=wt.toFixed(1)+" / "+Qn[pt]+" s";s!==Eh&&(ie("time").textContent=s,Eh=s)}$r=!1,(St||wn||fn)&&Gt()}function ti(i=""){ie("return").hidden=!!i,i!=="find"&&document.activeElement===ie("query")&&ie("query").blur(),ie("find").hidden=i!=="find",ie("menu").hidden=i!=="menu",ie("info").hidden=!tt||!!i,i==="find"&&(ie("query").value="",zh(),ie("query").focus()),si()}function zh(){let i=ie("query").value.toLowerCase().trim(),e=kn.filter(n=>Object.values(En[n]).join(" ").toLowerCase().includes(i)),t=e.findIndex(n=>n.toLowerCase()===i);t>0&&e.unshift(e.splice(t,1)[0]),ie("count").textContent=e.length+" / "+kn.length,ie("results").innerHTML=e.map(n=>'<button data-id="'+n+'"><span class="dot" style="--light:'+Ch[En[n].family]+'"></span>'+En[n].name+"<small>"+n+"</small></button>").join("")||"<p>No matching components</p>",ie("results").scrollTop=0}function ia(i){if(!i||!En[i])return;tt||(Lh=Xt,kt=!1),Xt==="follow"&&(Xt="both"),tt=i;let e=En[i];ie("name").textContent=e.name,ie("tag").textContent=e.name.includes(" \xB7 "+i)?"":i,ie("what").textContent=e.what,ie("mark").style.setProperty("--light",Ch[e.family]),ie("atten").hidden=i!=="ND",ie("hover").hidden=!0,ti(),ii()}function Mi(i){tt="",kt=!1,Xt=i||Lh||"both",ti(),ii()}function wm(i){pt=i,Z5(),wt=0,St=Vn,An=0,Mi(pt==="detail"?"detail":pt==="white"?"upper":"follow")}function J5(){return pt==="detail"&&Si==="upper"||pt==="white"&&Si==="lower"}function sa(i=!1){ti(),kt&&(kt=!1,ii()),i||wt>=Qn[pt]-.03?(wt=0,St=!0,Vn=!0,!tt&&Xt==="both"&&!e0&&(Xt="follow")):(St=!St,Vn=!0),St&&J5()&&Mi("follow"),An=0,si(),Gt()}function Am(){let{cam:i,canvas:e,controls:t}=Je,n=null,s=-1/0,r="",o=0,a=h=>Je.pick(h.clientX/gt*2-1,1-h.clientY/Pt*2);function c(){wn=null,e0=!0,ni=!0,Ks=!0,clearTimeout(ra),n||l(),Xt==="follow"&&(Xt=Si),Gt()}function l(){clearTimeout(ra),ra=setTimeout(()=>{Ks=!1,ni=!0,Gt()},200)}t.addEventListener("change",()=>{ni=!0,Gt()}),t.addEventListener("start",()=>{ie("hover").hidden=!0}),e.addEventListener("wheel",h=>{if(!h.deltaY)return;c();let u=h.deltaY*(h.deltaMode===1?16:h.deltaMode===2?100:1),d=!Rh&&!h.ctrlKey&&Math.abs(u)>=48;if(!n&&!d){fn=null;return}h.preventDefault(),h.stopImmediatePropagation(),ie("hover").hidden=!0,n&&(Kr=!0);let p=mt(2*h.clientX/gt-1,1-2*h.clientY/Pt,0),g=Math.log(.95)*t.zoomSpeed*u*.01,x=(fn?.left||0)+g,m=d?x*.65:0;Bh(p,Math.exp(x-m)),fn=m?{point:p,start:performance.now(),left:m,delta:m}:null},{passive:!1,capture:!0}),e.addEventListener("pointerdown",h=>{if(!ie("menu").hidden||!ie("find").hidden){ti(),n=null;return}Kr=!h.isPrimary,n=[h.clientX,h.clientY]}),e.addEventListener("pointermove",h=>{if(n){(Kr||Math.hypot(h.clientX-n[0],h.clientY-n[1])>4)&&(Kr=!0,c());return}if(h.pointerType!=="mouse"||wn||h.buttons||h.timeStamp-s<33)return;s=h.timeStamp;let u=a(h),d=ie("hover");e.style.cursor=u?"pointer":"grab",d.hidden=!u,u&&(r!==u&&(r=u,d.textContent=En[u].name,o=d.offsetWidth),d.style.left=Math.max(3,Math.min(h.clientX+14,gt-o-6))+"px",d.style.top=Math.max(3,h.clientY-36)+"px")}),e.addEventListener("pointerleave",()=>{ie("hover").hidden=!0}),e.addEventListener("pointercancel",()=>{n=null,l()}),e.addEventListener("pointerup",h=>{if(!n)return;if(n=null,Kr||h.button!==0){l();return}let u=a(h);u?ia(u):tt&&Mi()}),ie("fps").onchange=Dh,ie("retry").onclick=Je.retry,ie("play").onclick=()=>sa(),ie("replay").onclick=()=>sa(!0),ie("power").onclick=()=>{Vn=!Vn,Vn?wt===0&&!J5()&&(St=!0):St=!1,kt&&(kt=!1,ii()),An=0,si(),Gt()},Th.onchange=()=>aa=Number(Th.value),Zs.oninput=()=>{St=!1,An=0,wt=Number(Zs.value),jr="",kt&&(kt=!1,ii()),si(),Gt()},ie("trans").oninput=()=>{Qr=Number(ie("trans").value)/100,si(),Gt()},ie("views").onclick=()=>ti(ie("menu").hidden?"menu":""),ie("search").onclick=()=>ti(ie("find").hidden?"find":""),ie("query").oninput=zh,ie("results").onclick=h=>ia(h.target.closest("button")?.dataset.id),ie("angles").onclick=h=>{h.target.value&&Mi(h.target.value)},ie("modes").onclick=h=>{h.target.value&&wm(h.target.value)},ie("loop").onchange=()=>q5=ie("loop").checked,ie("port").onchange=ie("shutter").onchange=()=>{Z5(),ii(!0)},ie("home").onclick=()=>Mi("both"),ie("close").onclick=()=>Mi();for(let h of document.querySelectorAll("[data-hide]"))h.onclick=()=>ti();ie("solo").onclick=()=>{kt=!kt,kt&&(St=!1),si(),ii()},ie("next").onclick=()=>ia(kn[(kn.indexOf(tt)+1)%kn.length]),ie("prev").onclick=()=>ia(kn[(kn.indexOf(tt)+kn.length-1)%kn.length]),ie("dock").addEventListener("click",h=>{h.detail>0&&h.target.closest("button")?.blur()}),ie("full").hidden=!document.fullscreenEnabled,ie("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),window.addEventListener("keydown",h=>{if(!(h.ctrlKey||h.metaKey||h.altKey||h.isComposing)){if(h.key==="Escape"){!ie("menu").hidden||!ie("find").hidden?ti():Mi(tt?null:"both");return}if(h.target===ie("query")){h.key==="Enter"&&ie("results").querySelector("button")?.click();return}h.key==="/"&&(h.preventDefault(),ti("find")),h.code==="KeyR"&&sa(!0),h.code==="KeyL"&&ie("power").click(),h.code==="KeyH"&&Mi("both"),h.code==="Space"&&!h.target.matches("button,select,input[type=checkbox]")&&(h.preventDefault(),h.repeat||sa())}}),document.addEventListener("visibilitychange",()=>{An=0,document.hidden?(cancelAnimationFrame(Qi),Qi=0):Gt()}),window.addEventListener("resize",Oh),e.addEventListener("webglcontextlost",h=>{h.preventDefault(),Js=!0,An=0,cancelAnimationFrame(Qi),Qi=0,ie("load").hidden=!1,ie("load").textContent="Restoring the scene\u2026",setTimeout(()=>{Js&&(ie("load").innerHTML="Graphics interrupted. <button>Reload</button>",ie("load").querySelector("button").onclick=()=>location.reload())},5500)}),e.addEventListener("webglcontextrestored",()=>{Js=!1,ie("load").hidden=!0,Je.renderer.shadowMap.needsUpdate=!0,Je.view.invalidate(),ni=!0,Gt()})}function Cm(){let i=ie("load");i.className="flat",i.removeAttribute("role"),i.innerHTML='<div id="figure"><img alt="Pump\u2013probe bench overview" draggable="false" src="'+wh+'"></div><section class="glass"><div class="row"><strong>Bench overview</strong><button id="fit">Fit</button></div><p>3D is unavailable. Drag to pan, scroll or pinch to zoom.</p><select aria-label="Component guide" id="guide"></select><p id="description"></p><a href="./about.html">Model notes</a></section>';let e=i.querySelector("img"),t=ie("guide"),n=ie("figure");for(let o of kn){let a=En[o].name;t.add(new Option(a.endsWith(" \xB7 "+o)?a:a+" \xB7 "+o,o))}t.onchange=()=>ie("description").textContent=En[t.value].what,t.onchange();let s=new Sn(-1,1,1,-1,1,10);s.position.z=2;let r=new Xs(s,n);r.enableRotate=!1,r.zoomToCursor=!0,r.minZoom=1,r.maxZoom=6,r.mouseButtons.LEFT=In.PAN,r.touches.ONE=Ln.PAN,r.addEventListener("change",()=>{let o=Tn.clamp(-s.position.x*s.zoom,1-s.zoom,s.zoom-1),a=Tn.clamp(s.position.y*s.zoom,1-s.zoom,s.zoom-1);s.position.x=r.target.x=-o/s.zoom,s.position.y=r.target.y=a/s.zoom,e.style.transform="translate("+o*50+"%,"+a*50+"%) scale("+s.zoom+")"}),ie("fit").onclick=()=>r.reset()}async function Rm(){try{if(Je=await _h(W5,Sm,i=>{ie("progress").hidden=!1,ie("progress").value=i,ie("loadText").textContent=i===1?"Preparing the scene\u2026":"Loading the optical bench \xB7 "+Math.floor(i*100)+"%"}),Dh(),ie("dock").hidden=!1,Z5(),Am(),Oh(),Ph=!0,ie("load").hidden=!0,Gt(),location.hostname!=="127.0.0.1"&&location.hostname!=="localhost")return;window.focusProbe=()=>{let[i,e,t]=Uh(tt)[0],n=["OPA","LASER","SPEC","CCD2","SIDE_DETECTOR","CW_LASER","OPA_INPUT","IM_CAMERA","CW_FLIP_BS","CRYO_EXT","CHOP"].includes(tt)?[i,e,t]:Bn[tt]||[i,e,t],s=mt(...n).project(Je.cam);return[Je.pick(s.x,s.y),Math.round(gt*(1+s.x)/2),Math.round(Pt*(1-s.y)/2)]},window.benchStats=()=>({mode:pt,focus:tt,angle:Xt,layer:Si,frame:es,solo:kt,t:wt,speed:aa,playing:St,on:Vn,tr:Qr,loop:q5,draws:Y5,tick:Ih,cap:oa,lost:Js,interacting:Ks,pose:[...Je.cam.position.toArray(),...Je.controls.target.toArray(),Je.cam.zoom],transition:!!wn,segments:ri.segments,lights:ri.grp.visible,zoom:Je.cam.zoom,azimuth:Je.controls.getAzimuthalAngle(),pixels:[Je.canvas.width,Je.canvas.height],triangles:Je.renderer.info.render.triangles,calls:Je.renderer.info.render.calls,...Je.renderer.info.memory,programs:Je.renderer.info.programs.length,...Je.stats()})}catch(i){if(i.message==="WebGL unavailable"){Cm();return}console.error(i),ie("dock").hidden=!0,ie("load").hidden=!1,ie("load").innerHTML='<img alt="Pump\u2013probe bench overview" src="'+wh+'"><span id="errorText"></span><button>Reload</button><a href="./about.html">Read the model notes</a>',ie("errorText").textContent="Unable to load the 3D scene. Check your connection and try again.",ie("load").querySelector("button").onclick=()=>location.reload()}}location.protocol!=="file:"&&Rm();})();
