(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Nn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ul=0,ja=1,Nl=2;var Qa=1,io=2,On=3,rn=0,Ot=1,Ht=2,An=0,Li=1,zs=2,e5=3,t5=4,Fl=5,_i=100,Ol=101,Bl=102,zl=103,kl=104,Vl=200,Hl=201,Wl=202,Gl=203,P0=204,I0=205,Xl=206,Yl=207,ql=208,Zl=209,Kl=210,Jl=211,$l=212,jl=213,Ql=214,so=0,ro=1,oo=2,Di=3,ao=4,lo=5,co=6,ho=7,uo=0,ec=1,tc=2,ei=0,nc=1,ic=2,sc=3,rc=4,oc=5,ac=6,lc=7;var n5=300,Yi=301,qi=302,fo=303,po=304,Vr=306,Ss=1e3,gi=1001,L0=1002,Ut=1003,cc=1004;var Hr=1005;var Tn=1006,mo=1007;var Bn=1008;var ln=1009,i5=1010,s5=1011,ks=1012,go=1013,zn=1014,kn=1015,Vs=1016,_o=1017,xo=1018,Hs=1020,r5=35902,o5=35899,a5=1021,l5=1022,_n=1023,Ts=1026,Ws=1027,Wr=1028,yo=1029,c5=1030,vo=1031;var Mo=1033,Gr=33776,Xr=33777,Yr=33778,qr=33779,bo=35840,So=35841,To=35842,Eo=35843,wo=36196,Ao=37492,Co=37496,Ro=37808,Po=37809,Io=37810,Lo=37811,Do=37812,Uo=37813,No=37814,Fo=37815,Oo=37816,Bo=37817,zo=37818,ko=37819,Vo=37820,Ho=37821,Wo=36492,Go=36494,Xo=36495,Yo=36283,qo=36284,Zo=36285,Ko=36286;var fr=2300,D0=2301,R0=2302,ka=2400,Va=2401,Ha=2402;var hc=3200,uc=3201;var h5=0,dc=1,ti="",sn="srgb",Ui="srgb-linear",pr="linear",ot="srgb";var Pi=7680;var Wa=519,fc=512,pc=513,mc=514,u5=515,gc=516,_c=517,xc=518,yc=519,U0=35044;var d5="300 es",bn=2e3,mr=2001;var Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ol=1234567,cr=Math.PI/180,Es=180/Math.PI;function Dn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function f5(i,e){return(i%e+e)%e}function $h(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jh(i,e,t){return i!==e?(t-i)/(e-i):0}function hr(i,e,t){return(1-t)*i+t*e}function Qh(i,e,t,n){return hr(i,e,1-Math.exp(-t*n))}function e2(i,e=1){return e-Math.abs(f5(i,e*2)-e)}function t2(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function n2(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function i2(i,e){return i+Math.floor(Math.random()*(e-i+1))}function s2(i,e){return i+Math.random()*(e-i)}function r2(i){return i*(.5-Math.random())}function o2(i){i!==void 0&&(ol=i);let e=ol+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a2(i){return i*cr}function l2(i){return i*Es}function c2(i){return(i&i-1)===0&&i!==0}function h2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function u2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function d2(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Cn={DEG2RAD:cr,RAD2DEG:Es,generateUUID:Dn,clamp:Je,euclideanModulo:f5,mapLinear:$h,inverseLerp:jh,lerp:hr,damp:Qh,pingpong:e2,smoothstep:t2,smootherstep:n2,randInt:i2,randFloat:s2,randFloatSpread:r2,seededRandom:o2,degToRad:a2,radToDeg:l2,isPowerOfTwo:c2,ceilPowerOfTwo:h2,floorPowerOfTwo:u2,setQuaternionFromProperEuler:d2,normalize:rt,denormalize:Mn},ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*_,w=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let R=Math.sqrt(T),P=Math.atan2(R,d*w);m=Math.sin(m*P)/R,a=Math.sin(a*P)/R}let v=a*w;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-a*p,e[t+2]=l*g+h*p+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pa.copy(this).projectOnVector(e),this.sub(pa)}reflect(e){return this.sub(pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new D,al=new pn,Ze=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],w=s[1],T=s[4],v=s[7],R=s[2],P=s[5],A=s[8];return r[0]=o*_+a*w+c*R,r[3]=o*m+a*T+c*P,r[6]=o*d+a*v+c*A,r[1]=l*_+h*w+u*R,r[4]=l*m+h*T+u*P,r[7]=l*d+h*v+u*A,r[2]=f*_+p*w+g*R,r[5]=f*m+p*T+g*P,r[8]=f*d+p*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ma.makeScale(e,t)),this}rotate(e){return this.premultiply(ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ma=new Ze;function p5(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vc(){let i=gr("canvas");return i.style.display="block",i}var ll={};function ws(i){i in ll||(ll[i]=!0,console.warn(i))}function Mc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cl=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hl=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f2(){let i={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ui]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:cl,fromXYZ:hl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:cl,fromXYZ:hl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var tt=f2();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,N0=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=gr("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p2=0,As=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ga(s[o].image)):r.push(ga(s[o]))}else r=ga(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?N0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var m2=0,_a=new D,qt=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gi,s=gi,r=Tn,o=Bn,a=_n,c=ln,l=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=Dn(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_a).x}get height(){return this.source.getSize(_a).y}get depth(){return this.source.getSize(_a).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==n5)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case L0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case L0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=n5;qt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,v=(p+1)/2,R=(d+1)/2,P=(h+f)/4,A=(u+_)/4,I=(g+m)/4;return T>v&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=P/n,r=A/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=P/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=I/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},F0=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new qt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends F0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var O0=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),r0.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),r0.copy(n.boundingBox)),r0.applyMatrix4(e.matrixWorld),this.union(r0)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),o0.subVectors(this.max,tr),as.subVectors(e.a,tr),ls.subVectors(e.b,tr),cs.subVectors(e.c,tr),hi.subVectors(ls,as),ui.subVectors(cs,ls),wi.subVectors(as,cs);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-wi.z,wi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,wi.z,0,-wi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-wi.y,wi.x,0];return!xa(t,as,ls,cs,o0)||(t=[1,0,0,0,1,0,0,0,1],!xa(t,as,ls,cs,o0))?!1:(a0.crossVectors(hi,ui),t=[a0.x,a0.y,a0.z],xa(t,as,ls,cs,o0))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new D,new D,new D,new D,new D,new D,new D,new D],xn=new D,r0=new xi,as=new D,ls=new D,cs=new D,hi=new D,ui=new D,wi=new D,tr=new D,o0=new D,a0=new D,Ai=new D;function xa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ai.fromArray(i,r);let a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),c=e.dot(Ai),l=t.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var g2=new xi,nr=new D,ya=new D,Cs=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):g2.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(ya)),this.expandByPoint(nr.copy(e.center).sub(ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qn=new D,va=new D,l0=new D,di=new D,Ma=new D,c0=new D,ba=new D,Ni=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){va.copy(e).add(t).multiplyScalar(.5),l0.copy(t).sub(e).normalize(),di.copy(this.origin).sub(va);let r=e.distanceTo(t)*.5,o=-this.direction.dot(l0),a=di.dot(this.direction),c=-di.dot(l0),l=di.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(va).addScaledVector(l0,f),p}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){Ma.subVectors(t,e),c0.subVectors(n,e),ba.crossVectors(Ma,c0);let o=this.direction.dot(ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,e);let c=a*this.direction.dot(c0.crossVectors(di,c0));if(c<0)return null;let l=a*this.direction.dot(Ma.cross(di));if(l<0||c+l>o)return null;let h=-a*di.dot(ba);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),o=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,g=l*h,_=l*u;t[0]=f+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,g=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_2,e,x2)}lookAt(e,t,n){let s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),fi.crossVectors(n,tn),fi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),fi.crossVectors(n,tn)),fi.normalize(),h0.crossVectors(tn,fi),s[0]=fi.x,s[4]=h0.x,s[8]=tn.x,s[1]=fi.y,s[5]=h0.y,s[9]=tn.y,s[2]=fi.z,s[6]=h0.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],w=n[3],T=n[7],v=n[11],R=n[15],P=s[0],A=s[4],I=s[8],y=s[12],M=s[1],C=s[5],B=s[9],z=s[13],V=s[2],q=s[6],X=s[10],Y=s[14],k=s[3],le=s[7],re=s[11],ve=s[15];return r[0]=o*P+a*M+c*V+l*k,r[4]=o*A+a*C+c*q+l*le,r[8]=o*I+a*B+c*X+l*re,r[12]=o*y+a*z+c*Y+l*ve,r[1]=h*P+u*M+f*V+p*k,r[5]=h*A+u*C+f*q+p*le,r[9]=h*I+u*B+f*X+p*re,r[13]=h*y+u*z+f*Y+p*ve,r[2]=g*P+_*M+m*V+d*k,r[6]=g*A+_*C+m*q+d*le,r[10]=g*I+_*B+m*X+d*re,r[14]=g*y+_*z+m*Y+d*ve,r[3]=w*P+T*M+v*V+R*k,r[7]=w*A+T*C+v*q+R*le,r[11]=w*I+T*B+v*X+R*re,r[15]=w*y+T*z+v*Y+R*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+_*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],w=u*m*l-_*f*l+_*c*p-a*m*p-u*c*d+a*f*d,T=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,v=h*_*l-g*u*l+g*a*p-o*_*p-h*a*d+o*u*d,R=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,P=t*w+n*T+s*v+r*R;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/P;return e[0]=w*A,e[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*A,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*d+n*c*d)*A,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*A,e[4]=T*A,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*p+t*c*p)*A,e[8]=v*A,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*d-t*u*d)*A,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*d+t*a*d)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*A,e[12]=R*A,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*A,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,w=c*l,T=c*h,v=c*u,R=n.x,P=n.y,A=n.z;return s[0]=(1-(_+d))*R,s[1]=(p+v)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(p-v)*P,s[5]=(1-(f+d))*P,s[6]=(m+w)*P,s[7]=0,s[8]=(g+T)*A,s[9]=(m-w)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);let l=1/r,h=1/o,u=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=bn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===bn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===mr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=bn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===bn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===mr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new D,yn=new it,_2=new D(0,0,0),x2=new D(1,1,1),fi=new D,h0=new D,tn=new D,ul=new it,dl=new pn,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ul,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dl.setFromEuler(this),this.setFromQuaternion(dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y2=0,fl=new D,us=new pn,Zn=new it,u0=new D,ir=new D,v2=new D,M2=new pn,pl=new D(1,0,0),ml=new D(0,1,0),gl=new D(0,0,1),_l={type:"added"},b2={type:"removed"},ds={type:"childadded",child:null},Sa={type:"childremoved",child:null},Nt=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y2++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new En,n=new pn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Ze}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(pl,e)}rotateY(e){return this.rotateOnAxis(ml,e)}rotateZ(e){return this.rotateOnAxis(gl,e)}translateOnAxis(e,t){return fl.copy(e).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pl,e)}translateY(e){return this.translateOnAxis(ml,e)}translateZ(e){return this.translateOnAxis(gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?u0.copy(e):u0.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ir,u0,this.up):Zn.lookAt(u0,ir,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Zn),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_l),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b2),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_l),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,v2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,M2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new D(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new D,Kn=new D,Ta=new D,Jn=new D,fs=new D,ps=new D,xl=new D,Ea=new D,wa=new D,Aa=new D,Ca=new lt,Ra=new lt,Pa=new lt,$n=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vn.subVectors(e,t),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vn.subVectors(s,t),Kn.subVectors(n,t),Ta.subVectors(e,t);let o=vn.dot(vn),a=vn.dot(Kn),c=vn.dot(Ta),l=Kn.dot(Kn),h=Kn.dot(Ta),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ca.setScalar(0),Ra.setScalar(0),Pa.setScalar(0),Ca.fromBufferAttribute(e,t),Ra.fromBufferAttribute(e,n),Pa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ca,r.x),o.addScaledVector(Ra,r.y),o.addScaledVector(Pa,r.z),o}static isFrontFacing(e,t,n,s){return vn.subVectors(n,t),Kn.subVectors(e,t),vn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),vn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;fs.subVectors(s,n),ps.subVectors(r,n),Ea.subVectors(e,n);let c=fs.dot(Ea),l=ps.dot(Ea);if(c<=0&&l<=0)return t.copy(n);wa.subVectors(e,s);let h=fs.dot(wa),u=ps.dot(wa);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(fs,o);Aa.subVectors(e,r);let p=fs.dot(Aa),g=ps.dot(Aa);if(g>=0&&p<=g)return t.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ps,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return xl.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(xl,a);let d=1/(m+_+f);return o=_*d,a=f*d,t.copy(n).addScaledVector(fs,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},d0={h:0,s:0,l:0};function Ia(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=f5(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ia(o,r,e+1/3),this.g=Ia(o,r,e),this.b=Ia(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=bc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return tt.workingToColorSpace(Vt.copy(this),e),Math.round(Je(Vt.r*255,0,255))*65536+Math.round(Je(Vt.g*255,0,255))*256+Math.round(Je(Vt.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=sn){tt.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(d0);let n=hr(pi.h,d0.h,t),s=hr(pi.s,d0.s,t),r=hr(pi.l,d0.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Ye;Ye.NAMES=bc;var S2=0,Qn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=Li,this.side=rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=P0,this.blendDst=I0,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Li&&(n.blending=this.blending),this.side!==rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==P0&&(n.blendSrc=this.blendSrc),this.blendDst!==I0&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xr=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new D,f0=new ue,T2=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=U0,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)f0.fromBufferAttribute(this,t),f0.applyMatrix3(e),this.setXY(t,f0.x,f0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==U0&&(e.usage=this.usage),e}},Fi=class extends Tt{constructor(e,t,n){super(new Int8Array(e),t,n)}},yr=class extends Tt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var vr=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mr=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},E2=0,dn=new it,La=new Nt,ms=new D,nn=new xi,sr=new xi,Dt=new D,Ft=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E2++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p5(e)?Mr:vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return La.lookAt(e),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(nn.min,sr.min),nn.expandByPoint(Dt),Dt.addVectors(nn.max,sr.max),nn.expandByPoint(Dt)):(nn.expandByPoint(sr.min),nn.expandByPoint(sr.max))}nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Dt.fromBufferAttribute(a,l),c&&(ms.fromBufferAttribute(e,l),Dt.add(ms)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new D,c[I]=new D;let l=new D,h=new D,u=new D,f=new ue,p=new ue,g=new ue,_=new D,m=new D;function d(I,y,M){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[I].add(_),a[y].add(_),a[M].add(_),c[I].add(m),c[y].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,y=w.length;I<y;++I){let M=w[I],C=M.start,B=M.count;for(let z=C,V=C+B;z<V;z+=3)d(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let T=new D,v=new D,R=new D,P=new D;function A(I){R.fromBufferAttribute(s,I),P.copy(R);let y=a[I];T.copy(y),T.sub(R.multiplyScalar(R.dot(y))).normalize(),v.crossVectors(P,y);let C=v.dot(c[I])<0?-1:1;o.setXYZW(I,T.x,T.y,T.z,C)}for(let I=0,y=w.length;I<y;++I){let M=w[I],C=M.start,B=M.count;for(let z=C,V=C+B;z<V;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Tt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yl=new it,Ci=new Ni,p0=new Cs,vl=new D,m0=new D,g0=new D,_0=new D,Da=new D,x0=new D,Ml=new D,y0=new D,St=class extends Nt{constructor(e=new Ft,t=new xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){x0.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Da.fromBufferAttribute(u,e),o?x0.addScaledVector(Da,h):x0.addScaledVector(Da.sub(t),h))}t.add(x0)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),p0.copy(n.boundingSphere),p0.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(p0.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(p0,vl)===null||Ci.origin.distanceToSquared(vl)>(e.far-e.near)**2))&&(yl.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(yl),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,R=T;v<R;v+=3){let P=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);s=v0(this,d,e,n,l,h,u,P,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=a.getX(m),T=a.getX(m+1),v=a.getX(m+2);s=v0(this,o,e,n,l,h,u,w,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,R=T;v<R;v+=3){let P=v,A=v+1,I=v+2;s=v0(this,d,e,n,l,h,u,P,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=m,T=m+1,v=m+2;s=v0(this,o,e,n,l,h,u,w,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function w2(i,e,t,n,s,r,o,a){let c;if(e.side===Ot?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===rn,a),c===null)return null;y0.copy(a),y0.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(y0);return l<t.near||l>t.far?null:{distance:l,point:y0.clone(),object:i}}function v0(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,m0),i.getVertexPosition(c,g0),i.getVertexPosition(l,_0);let h=w2(i,e,t,n,m0,g0,_0,Ml);if(h){let u=new D;$n.getBarycoord(Ml,m0,g0,_0,u),s&&(h.uv=$n.getInterpolatedAttribute(s,a,c,l,u,new ue)),r&&(h.uv1=$n.getInterpolatedAttribute(r,a,c,l,u,new ue)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};$n.getNormal(m0,g0,_0,f.normal),h.face=f,h.barycoord=u}return h}var Ps=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2));function g(_,m,d,w,T,v,R,P,A,I,y){let M=v/A,C=R/I,B=v/2,z=R/2,V=P/2,q=A+1,X=I+1,Y=0,k=0,le=new D;for(let re=0;re<X;re++){let ve=re*C-z;for(let De=0;De<q;De++){let Ne=De*M-B;le[_]=Ne*w,le[m]=ve*T,le[d]=V,l.push(le.x,le.y,le.z),le[_]=0,le[m]=0,le[d]=P>0?1:-1,h.push(le.x,le.y,le.z),u.push(De/A),u.push(1-re/I),Y+=1}}for(let re=0;re<I;re++)for(let ve=0;ve<A;ve++){let De=f+ve+q*re,Ne=f+ve+q*(re+1),qe=f+(ve+1)+q*(re+1),Ge=f+(ve+1)+q*re;c.push(De,Ne,Ge),c.push(Ne,qe,Ge),k+=6}a.addGroup(p,k,y),p+=k,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=Zi(i[t]);for(let s in n)e[s]=n[s]}return e}function A2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function m5(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Sc={clone:Zi,merge:Wt},C2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C2,this.fragmentShader=R2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=A2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},br=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new D,bl=new ue,Sl=new ue,Jt=class extends br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,bl,Sl),t.subVectors(Sl,bl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,_s=1,Is=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(gs,_s,e,t);s.layers=this.layers,this.add(s);let r=new Jt(gs,_s,e,t);r.layers=this.layers,this.add(r);let o=new Jt(gs,_s,e,t);o.layers=this.layers,this.add(o);let a=new Jt(gs,_s,e,t);a.layers=this.layers,this.add(a);let c=new Jt(gs,_s,e,t);c.layers=this.layers,this.add(c);let l=new Jt(gs,_s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sr=class extends qt{constructor(e=[],t=Yi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ls=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:An});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Tn),new Is(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Sn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},P2={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Oi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},B0=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=U0,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new D,Tr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Us=class extends Qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xs,rr=new D,ys=new D,vs=new D,Ms=new ue,or=new ue,Tc=new it,M0=new D,ar=new D,b0=new D,Tl=new ue,Ua=new ue,El=new ue,Er=class extends Nt{constructor(e=new Us){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new B0(t,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Tr(n,3,0,!1)),xs.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=xs,this.material=e,this.center=new ue(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),Tc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;S0(M0.set(-.5,-.5,0),vs,o,ys,s,r),S0(ar.set(.5,-.5,0),vs,o,ys,s,r),S0(b0.set(.5,.5,0),vs,o,ys,s,r),Tl.set(0,0),Ua.set(1,0),El.set(1,1);let a=e.ray.intersectTriangle(M0,ar,b0,!1,rr);if(a===null&&(S0(ar.set(-.5,.5,0),vs,o,ys,s,r),Ua.set(0,1),a=e.ray.intersectTriangle(M0,b0,ar,!1,rr),a===null))return;let c=e.ray.origin.distanceTo(rr);c<e.near||c>e.far||t.push({distance:c,point:rr.clone(),uv:$n.getInterpolation(rr,M0,ar,b0,Tl,Ua,El,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function S0(i,e,t,n,s,r){Ms.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(or.x=r*Ms.x-s*Ms.y,or.y=s*Ms.x+r*Ms.y):or.copy(Ms),i.copy(e),i.x+=or.x,i.y+=or.y,i.applyMatrix4(Tc)}var wr=class extends qt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ut,h=Ut,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Na=new D,I2=new D,L2=new Ze,fn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Na.subVectors(n,t).cross(I2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||L2.getNormalMatrix(e),s=this.coplanarPoint(Na).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new Cs,D2=new ue(.5,.5),T0=new D,gn=class{constructor(e=new fn,t=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],w=r[12],T=r[13],v=r[14],R=r[15];if(s[0].setComponents(l-o,p-h,d-g,R-w).normalize(),s[1].setComponents(l+o,p+h,d+g,R+w).normalize(),s[2].setComponents(l+a,p+u,d+_,R+T).normalize(),s[3].setComponents(l-a,p-u,d-_,R-T).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,p-f,d-m,R-v).normalize();else if(s[4].setComponents(l-c,p-f,d-m,R-v).normalize(),t===bn)s[5].setComponents(l+c,p+f,d+m,R+v).normalize();else if(t===mr)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);let t=D2.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(T0.x=s.normal.x>0?e.max.x:e.min.x,T0.y=s.normal.y>0?e.max.y:e.min.y,T0.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(T0)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bi=class extends qt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zi=class extends qt{constructor(e,t,n=zn,s,r,o,a=Ut,c=Ut,l,h=Ts,u=1){if(h!==Ts&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ar=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ue:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,c=new it;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Je(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ns=class extends on{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},z0=class extends Ns{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function g5(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var E0=new D,Fa=new g5,Oa=new g5,Ba=new g5,k0=class extends on{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(E0.subVectors(s[0],s[1]).add(s[0]),l=E0);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(E0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=E0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Fa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),Oa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),Ba.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Oa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ba.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Fa.calc(c),Oa.calc(c),Ba.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wl(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function U2(i,e){let t=1-i;return t*t*e}function N2(i,e){return 2*(1-i)*i*e}function F2(i,e){return i*i*e}function ur(i,e,t,n){return U2(i,e)+N2(i,t)+F2(i,n)}function O2(i,e){let t=1-i;return t*t*t*e}function B2(i,e){let t=1-i;return 3*t*t*i*e}function z2(i,e){return 3*(1-i)*i*i*e}function k2(i,e){return i*i*i*e}function dr(i,e,t,n,s){return O2(i,e)+B2(i,t)+z2(i,n)+k2(i,s)}var Cr=class extends on{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,s.x,r.x,o.x,a.x),dr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},V0=class extends on{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,s.x,r.x,o.x,a.x),dr(e,s.y,r.y,o.y,a.y),dr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rr=class extends on{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},H0=class extends on{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends on{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(e,s.x,r.x,o.x),ur(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},W0=class extends on{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(e,s.x,r.x,o.x),ur(e,s.y,r.y,o.y),ur(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(wl(a,c.x,l.x,h.x,u.x),wl(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Ga=Object.freeze({__proto__:null,ArcCurve:z0,CatmullRomCurve3:k0,CubicBezierCurve:Cr,CubicBezierCurve3:V0,EllipseCurve:Ns,LineCurve:Rr,LineCurve3:H0,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:W0,SplineCurve:Ir}),G0=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ga[s.type]().fromJSON(s))}return this}},ki=class extends G0{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Rr(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pr(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Cr(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ir(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Ns(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fs=class extends ki{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ki().fromJSON(s))}return this}};function V2(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ec(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Y2(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let p=i[f],g=i[f+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Lr(r,o,t,a,c,l,0),o}function Ec(i,e,t,n,s){let r;if(s===iu(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Al(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Al(o/n|0,i[o],i[o+1],r);return r&&Os(r,r.next)&&(Ur(r),r=r.next),r}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Os(t,t.next)||yt(t.prev,t,t.next)===0)){if(Ur(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&$2(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?W2(i,n,s,r):H2(i)){e.push(c.i,i.i,l.i),Ur(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=G2(Vi(i),e),Lr(i,e,t,n,s,r,2)):o===2&&X2(i,e,t,n,s,r):Lr(Vi(i),e,t,n,s,r,1);break}}}function H2(i){let e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&lr(s,a,r,c,o,l,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function W2(i,e,t,n){let s=i.prev,r=i,o=i.next;if(yt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),d=Xa(p,g,e,t,n),w=Xa(_,m,e,t,n),T=i.prevZ,v=i.nextZ;for(;T&&T.z>=d&&v&&v.z<=w;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&lr(a,h,c,u,l,f,T.x,T.y)&&yt(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&lr(a,h,c,u,l,f,v.x,v.y)&&yt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=d;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&lr(a,h,c,u,l,f,T.x,T.y)&&yt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&lr(a,h,c,u,l,f,v.x,v.y)&&yt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function G2(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Os(n,s)&&Ac(n,t,t.next,s)&&Dr(n,s)&&Dr(s,n)&&(e.push(n.i,t.i,s.i),Ur(t),Ur(t.next),t=i=s),t=t.next}while(t!==i);return Vi(t)}function X2(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eu(o,a)){let c=Cc(o,a);o=Vi(o,o.next),c=Vi(c,c.next),Lr(o,e,t,n,s,r,0),Lr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Y2(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Ec(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Q2(l))}s.sort(q2);for(let r=0;r<s.length;r++)t=Z2(s[r],t);return t}function q2(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Z2(i,e){let t=K2(i,e);if(!t)return e;let n=Cc(t,i);return Vi(n,n.next),Vi(t,t.next)}function K2(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Os(i,t))return t;do{if(Os(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&wc(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Dr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&J2(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function J2(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function $2(i,e,t,n){let s=i;do s.z===0&&(s.z=Xa(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,j2(s)}function j2(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Xa(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Q2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wc(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function lr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&wc(i,e,t,n,s,r,o,a)}function eu(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tu(i,e)&&(Dr(i,e)&&Dr(e,i)&&nu(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Os(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Os(i,e){return i.x===e.x&&i.y===e.y}function Ac(i,e,t,n){let s=A0(yt(i,e,t)),r=A0(yt(i,e,n)),o=A0(yt(t,n,i)),a=A0(yt(t,n,e));return!!(s!==r&&o!==a||s===0&&w0(i,t,e)||r===0&&w0(i,n,e)||o===0&&w0(t,i,n)||a===0&&w0(t,e,n))}function w0(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function A0(i){return i>0?1:i<0?-1:0}function tu(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ac(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Dr(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function nu(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cc(i,e){let t=Ya(i.i,i.x,i.y),n=Ya(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Al(i,e,t,n){let s=Ya(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ya(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iu(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qa=class{static triangulate(e,t,n=2){return V2(e,t,n)}},Ii=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cl(e),Rl(n,e);let o=e.length;t.forEach(Cl);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Rl(n,t[c]);let a=qa.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Cl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Nr=class i extends Ft{constructor(e=new Fs([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:su,T,v=!1,R,P,A,I;d&&(T=d.getSpacedPoints(h),v=!0,f=!1,R=d.computeFrenetFrames(h,!1),P=new D,A=new D,I=new D),f||(m=0,p=0,g=0,_=0);let y=a.extractPoints(l),M=y.shape,C=y.holes;if(!Ii.isClockWise(M)){M=M.reverse();for(let J=0,j=C.length;J<j;J++){let H=C[J];Ii.isClockWise(H)&&(C[J]=H.reverse())}}function z(J){let H=10000000000000001e-36,W=J[0];for(let ge=1;ge<=J.length;ge++){let oe=ge%J.length,_e=J[oe],Oe=_e.x-W.x,Ue=_e.y-W.y,E=Oe*Oe+Ue*Ue,x=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(W.x),Math.abs(W.y)),N=H*x*x;if(E<=N){J.splice(oe,1),ge--;continue}W=_e}}z(M),C.forEach(z);let V=C.length,q=M;for(let J=0;J<V;J++){let j=C[J];M=M.concat(j)}function X(J,j,H){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(j,H)}let Y=M.length;function k(J,j,H){let W,ge,oe,_e=J.x-j.x,Oe=J.y-j.y,Ue=H.x-J.x,E=H.y-J.y,x=_e*_e+Oe*Oe,N=_e*E-Oe*Ue;if(Math.abs(N)>Number.EPSILON){let Z=Math.sqrt(x),ne=Math.sqrt(Ue*Ue+E*E),G=j.x-Oe/Z,we=j.y+_e/Z,xe=H.x-E/ne,Re=H.y+Ue/ne,Ae=((xe-G)*E-(Re-we)*Ue)/(_e*E-Oe*Ue);W=G+_e*Ae-J.x,ge=we+Oe*Ae-J.y;let U=W*W+ge*ge;if(U<=2)return new ue(W,ge);oe=Math.sqrt(U/2)}else{let Z=!1;_e>Number.EPSILON?Ue>Number.EPSILON&&(Z=!0):_e<-Number.EPSILON?Ue<-Number.EPSILON&&(Z=!0):Math.sign(Oe)===Math.sign(E)&&(Z=!0),Z?(W=-Oe,ge=_e,oe=Math.sqrt(x)):(W=_e,ge=Oe,oe=Math.sqrt(x/2))}return new ue(W/oe,ge/oe)}let le=[];for(let J=0,j=q.length,H=j-1,W=J+1;J<j;J++,H++,W++)H===j&&(H=0),W===j&&(W=0),le[J]=k(q[J],q[H],q[W]);let re=[],ve,De=le.concat();for(let J=0,j=V;J<j;J++){let H=C[J];ve=[];for(let W=0,ge=H.length,oe=ge-1,_e=W+1;W<ge;W++,oe++,_e++)oe===ge&&(oe=0),_e===ge&&(_e=0),ve[W]=k(H[W],H[oe],H[_e]);re.push(ve),De=De.concat(ve)}let Ne;if(m===0)Ne=Ii.triangulateShape(q,C);else{let J=[],j=[];for(let H=0;H<m;H++){let W=H/m,ge=p*Math.cos(W*Math.PI/2),oe=g*Math.sin(W*Math.PI/2)+_;for(let _e=0,Oe=q.length;_e<Oe;_e++){let Ue=X(q[_e],le[_e],oe);Ie(Ue.x,Ue.y,-ge),W===0&&J.push(Ue)}for(let _e=0,Oe=V;_e<Oe;_e++){let Ue=C[_e];ve=re[_e];let E=[];for(let x=0,N=Ue.length;x<N;x++){let Z=X(Ue[x],ve[x],oe);Ie(Z.x,Z.y,-ge),W===0&&E.push(Z)}W===0&&j.push(E)}}Ne=Ii.triangulateShape(J,j)}let qe=Ne.length,Ge=g+_;for(let J=0;J<Y;J++){let j=f?X(M[J],De[J],Ge):M[J];v?(A.copy(R.normals[0]).multiplyScalar(j.x),P.copy(R.binormals[0]).multiplyScalar(j.y),I.copy(T[0]).add(A).add(P),Ie(I.x,I.y,I.z)):Ie(j.x,j.y,0)}for(let J=1;J<=h;J++)for(let j=0;j<Y;j++){let H=f?X(M[j],De[j],Ge):M[j];v?(A.copy(R.normals[J]).multiplyScalar(H.x),P.copy(R.binormals[J]).multiplyScalar(H.y),I.copy(T[J]).add(A).add(P),Ie(I.x,I.y,I.z)):Ie(H.x,H.y,u/h*J)}for(let J=m-1;J>=0;J--){let j=J/m,H=p*Math.cos(j*Math.PI/2),W=g*Math.sin(j*Math.PI/2)+_;for(let ge=0,oe=q.length;ge<oe;ge++){let _e=X(q[ge],le[ge],W);Ie(_e.x,_e.y,u+H)}for(let ge=0,oe=C.length;ge<oe;ge++){let _e=C[ge];ve=re[ge];for(let Oe=0,Ue=_e.length;Oe<Ue;Oe++){let E=X(_e[Oe],ve[Oe],W);v?Ie(E.x,E.y+T[h-1].y,T[h-1].x+H):Ie(E.x,E.y,u+H)}}}ee(),ae();function ee(){let J=s.length/3;if(f){let j=0,H=Y*j;for(let W=0;W<qe;W++){let ge=Ne[W];Ce(ge[2]+H,ge[1]+H,ge[0]+H)}j=h+m*2,H=Y*j;for(let W=0;W<qe;W++){let ge=Ne[W];Ce(ge[0]+H,ge[1]+H,ge[2]+H)}}else{for(let j=0;j<qe;j++){let H=Ne[j];Ce(H[2],H[1],H[0])}for(let j=0;j<qe;j++){let H=Ne[j];Ce(H[0]+Y*h,H[1]+Y*h,H[2]+Y*h)}}n.addGroup(J,s.length/3-J,0)}function ae(){let J=s.length/3,j=0;Me(q,j),j+=q.length;for(let H=0,W=C.length;H<W;H++){let ge=C[H];Me(ge,j),j+=ge.length}n.addGroup(J,s.length/3-J,1)}function Me(J,j){let H=J.length;for(;--H>=0;){let W=H,ge=H-1;ge<0&&(ge=J.length-1);for(let oe=0,_e=h+m*2;oe<_e;oe++){let Oe=Y*oe,Ue=Y*(oe+1),E=j+W+Oe,x=j+ge+Oe,N=j+ge+Ue,Z=j+W+Ue;He(E,x,N,Z)}}}function Ie(J,j,H){c.push(J),c.push(j),c.push(H)}function Ce(J,j,H){et(J),et(j),et(H);let W=s.length/3,ge=w.generateTopUV(n,s,W-3,W-2,W-1);S(ge[0]),S(ge[1]),S(ge[2])}function He(J,j,H,W){et(J),et(j),et(W),et(j),et(H),et(W);let ge=s.length/3,oe=w.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);S(oe[0]),S(oe[1]),S(oe[3]),S(oe[1]),S(oe[2]),S(oe[3])}function et(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function S(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ru(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ga[s.type]().fromJSON(s)),new i(n,e.options)}},su={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(a,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-u),new ue(f,1-g),new ue(_,1-d)]:[new ue(a,1-c),new ue(h,1-u),new ue(p,1-g),new ue(m,1-d)]}};function ru(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hi=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let w=d*f-o;for(let T=0;T<l;T++){let v=T*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(T/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let w=0;w<a;w++){let T=w+l*d,v=w+l*(d+1),R=w+1+l*(d+1),P=w+1+l*d;p.push(T,v,P),p.push(v,R,P)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wi=class extends Qn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ye(16777215),this.specular=new Ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=h5,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var X0=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Y0=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function C0(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ou(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},q0=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ka,endingEnd:ka}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Va:r=e,a=2*t-n;break;case Ha:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Va:o=e,c=2*n-t;break;case Ha:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,w=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,T=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let R=0;R!==a;++R)r[R]=d*o[h+R]+w*o[l+R]+T*o[c+R]+v*o[u+R];return r}},Z0=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},K0=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=C0(t,this.TimeBufferType),this.values=C0(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:C0(e.times,Array),values:C0(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new K0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Z0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new q0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case D0:t=this.InterpolantFactoryMethodLinear;break;case R0:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return D0;case this.InterpolantFactoryMethodSmooth:return R0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ou(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===R0,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=D0;var yi=class extends an{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=fr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var J0=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};J0.prototype.ValueTypeName="color";var $0=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};$0.prototype.ValueTypeName="number";var j0=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)pn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fr=class extends an{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new j0(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends an{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=fr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Q0=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};Q0.prototype.ValueTypeName="vector";var eo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rc=new eo,to=class{constructor(e){this.manager=e!==void 0?e:Rc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Br=class extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},za=new it,Pl=new D,Il=new D,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gn,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Pl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pl),Il.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Il),t.updateMatrixWorld(),za.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(za,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(za)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var wn=class extends br{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ka=class extends Za{constructor(){super(new wn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Ka}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var no=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _5="\\[\\]\\.:\\/",au=new RegExp("["+_5+"]","g"),x5="[^"+_5+"]",lu="[^"+_5.replace("\\.","")+"]",cu=/((?:WC+[\/:])*)/.source.replace("WC",x5),hu=/(WCOD+)?/.source.replace("WCOD",lu),uu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",x5),du=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",x5),fu=new RegExp("^"+cu+hu+uu+du+"$"),pu=["material","materials","bones","map"],Ja=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(au,"")}static parseTrackName(e){let t=fu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Ja;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bm=new Float32Array(1);var Ll=new it,zr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ni(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ll.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ll),this}intersectObject(e,t=!0,n=[]){return $a(e,this,n,t),n.sort(Dl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$a(e[s],this,n,t);return n.sort(Dl),n}};function Dl(i,e){return i.distance-e.distance}function $a(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)$a(r[o],e,t,!0)}}var Bs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var kr=class extends Un{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function y5(i,e,t,n){let s=mu(n);switch(t){case a5:return i*e;case Wr:return i*e/s.components*s.byteLength;case yo:return i*e/s.components*s.byteLength;case c5:return i*e*2/s.components*s.byteLength;case vo:return i*e*2/s.components*s.byteLength;case l5:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case Mo:return i*e*4/s.components*s.byteLength;case Gr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:case Eo:return Math.max(i,16)*Math.max(e,8)/4;case bo:case To:return Math.max(i,8)*Math.max(e,8)/2;case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wo:case Go:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mu(i){switch(i){case ln:case i5:return{byteLength:1,components:1};case ks:case s5:case Vs:return{byteLength:2,components:1};case _o:case xo:return{byteLength:2,components:4};case zn:case go:case kn:return{byteLength:4,components:1};case r5:case o5:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _u(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yu=`#ifdef USE_ALPHAHASH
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
#endif`,vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tu=`#ifdef USE_AOMAP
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
#endif`,Eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu=`#ifdef USE_BATCHING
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
#endif`,Au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iu=`#ifdef USE_IRIDESCENCE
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
#endif`,Lu=`#ifdef USE_BUMPMAP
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vu=`#define PI 3.141592653589793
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
} // validated`,Hu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wu=`vec3 transformedNormal = objectNormal;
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
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ku=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rd=`#ifdef USE_GRADIENTMAP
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
}`,od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cd=`uniform bool receiveShadow;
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
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,md=`PhysicalMaterial material;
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
#endif`,gd=`struct PhysicalMaterial {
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
}`,_d=`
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
		directLight.color *= ( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0. ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ed=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ad=`#if defined( USE_POINTS_UV )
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
#endif`,Cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ld=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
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
#endif`,Vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$d=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( textureLod( depths, uv, 0. ) );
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
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nf=`float getShadowMask() {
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
}`,sf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,af=`#ifdef USE_SKINNING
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
#endif`,lf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,df=`#ifdef USE_TRANSMISSION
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
#endif`,ff=`#ifdef USE_TRANSMISSION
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yf=`uniform sampler2D t2D;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`#include <common>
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
}`,Ef=`#if DEPTH_PACKING == 3200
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
}`,wf=`#define DISTANCE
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
}`,Af=`#define DISTANCE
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`uniform float scale;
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
}`,If=`uniform vec3 diffuse;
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
}`,Lf=`#include <common>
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
}`,Df=`uniform vec3 diffuse;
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
}`,Uf=`#define LAMBERT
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
}`,Nf=`#define LAMBERT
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
}`,Ff=`#define MATCAP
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
}`,Of=`#define MATCAP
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
}`,Bf=`#define NORMAL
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
}`,zf=`#define NORMAL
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
}`,kf=`#define PHONG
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
}`,Vf=`#define PHONG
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
}`,Hf=`#define STANDARD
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
}`,Wf=`#define STANDARD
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
}`,Gf=`#define TOON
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
}`,Xf=`#define TOON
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
}`,Yf=`uniform float size;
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
}`,qf=`uniform vec3 diffuse;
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
}`,Zf=`#include <common>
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
}`,Kf=`uniform vec3 color;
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
}`,Jf=`uniform float rotation;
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
}`,$f=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:xu,alphahash_pars_fragment:yu,alphamap_fragment:vu,alphamap_pars_fragment:Mu,alphatest_fragment:bu,alphatest_pars_fragment:Su,aomap_fragment:Tu,aomap_pars_fragment:Eu,batching_pars_vertex:wu,batching_vertex:Au,begin_vertex:Cu,beginnormal_vertex:Ru,bsdfs:Pu,iridescence_fragment:Iu,bumpmap_pars_fragment:Lu,clipping_planes_fragment:Du,clipping_planes_pars_fragment:Uu,clipping_planes_pars_vertex:Nu,clipping_planes_vertex:Fu,color_fragment:Ou,color_pars_fragment:Bu,color_pars_vertex:zu,color_vertex:ku,common:Vu,cube_uv_reflection_fragment:Hu,defaultnormal_vertex:Wu,displacementmap_pars_vertex:Gu,displacementmap_vertex:Xu,emissivemap_fragment:Yu,emissivemap_pars_fragment:qu,colorspace_fragment:Zu,colorspace_pars_fragment:Ku,envmap_fragment:Ju,envmap_common_pars_fragment:$u,envmap_pars_fragment:ju,envmap_pars_vertex:Qu,envmap_physical_pars_fragment:hd,envmap_vertex:ed,fog_vertex:td,fog_pars_vertex:nd,fog_fragment:id,fog_pars_fragment:sd,gradientmap_pars_fragment:rd,lightmap_pars_fragment:od,lights_lambert_fragment:ad,lights_lambert_pars_fragment:ld,lights_pars_begin:cd,lights_toon_fragment:ud,lights_toon_pars_fragment:dd,lights_phong_fragment:fd,lights_phong_pars_fragment:pd,lights_physical_fragment:md,lights_physical_pars_fragment:gd,lights_fragment_begin:_d,lights_fragment_maps:xd,lights_fragment_end:yd,logdepthbuf_fragment:vd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:bd,logdepthbuf_vertex:Sd,map_fragment:Td,map_pars_fragment:Ed,map_particle_fragment:wd,map_particle_pars_fragment:Ad,metalnessmap_fragment:Cd,metalnessmap_pars_fragment:Rd,morphinstance_vertex:Pd,morphcolor_vertex:Id,morphnormal_vertex:Ld,morphtarget_pars_vertex:Dd,morphtarget_vertex:Ud,normal_fragment_begin:Nd,normal_fragment_maps:Fd,normal_pars_fragment:Od,normal_pars_vertex:Bd,normal_vertex:zd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Vd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:Wd,iridescence_pars_fragment:Gd,opaque_fragment:Xd,packing:Yd,premultiplied_alpha_fragment:qd,project_vertex:Zd,dithering_fragment:Kd,dithering_pars_fragment:Jd,roughnessmap_fragment:$d,roughnessmap_pars_fragment:jd,shadowmap_pars_fragment:Qd,shadowmap_pars_vertex:ef,shadowmap_vertex:tf,shadowmask_pars_fragment:nf,skinbase_vertex:sf,skinning_pars_vertex:rf,skinning_vertex:of,skinnormal_vertex:af,specularmap_fragment:lf,specularmap_pars_fragment:cf,tonemapping_fragment:hf,tonemapping_pars_fragment:uf,transmission_fragment:df,transmission_pars_fragment:ff,uv_pars_fragment:pf,uv_pars_vertex:mf,uv_vertex:gf,worldpos_vertex:_f,background_vert:xf,background_frag:yf,backgroundCube_vert:vf,backgroundCube_frag:Mf,cube_vert:bf,cube_frag:Sf,depth_vert:Tf,depth_frag:Ef,distanceRGBA_vert:wf,distanceRGBA_frag:Af,equirect_vert:Cf,equirect_frag:Rf,linedashed_vert:Pf,linedashed_frag:If,meshbasic_vert:Lf,meshbasic_frag:Df,meshlambert_vert:Uf,meshlambert_frag:Nf,meshmatcap_vert:Ff,meshmatcap_frag:Of,meshnormal_vert:Bf,meshnormal_frag:zf,meshphong_vert:kf,meshphong_frag:Vf,meshphysical_vert:Hf,meshphysical_frag:Wf,meshtoon_vert:Gf,meshtoon_frag:Xf,points_vert:Yf,points_frag:qf,shadow_vert:Zf,shadow_frag:Kf,sprite_vert:Jf,sprite_frag:$f},Se={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Vn={basic:{uniforms:Wt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Wt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Wt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Wt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Wt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Wt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Wt([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Wt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Wt([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Wt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Wt([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Wt([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Wt([Se.lights,Se.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Vn.physical={uniforms:Wt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Jo={r:0,b:0,g:0},Ki=new En,jf=new it;function Qf(i,e,t,n,s,r,o){let a=new Ye(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(T){let v=T.isScene===!0?T.background:null;return v&&v.isTexture&&(v=(T.backgroundBlurriness>0?t:e).get(v)),v}function _(T){let v=!1,R=g(T);R===null?d(a,c):R&&R.isColor&&(d(R,1),v=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,v){let R=g(v);R&&(R.isCubeTexture||R.mapping===Vr)?(h===void 0&&(h=new St(new Ps(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Zi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ki.copy(v.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jf.makeRotationFromEuler(Ki)),h.material.toneMapped=tt.getTransfer(R.colorSpace)!==ot,(u!==R||f!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new St(new Hi(2,2),new Et({name:"BackgroundMaterial",uniforms:Zi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=tt.getTransfer(R.colorSpace)!==ot,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,v){T.getRGB(Jo,m5(i)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(a,c)},render:_,addToRenderList:m,dispose:w}}function e1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,C,B,z,V){let q=!1,X=u(z,B,C);r!==X&&(r=X,l(r.object)),q=p(M,z,B,V),q&&g(M,z,B,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(M,C,B,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,B){let z=B.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let q=V[C.id];q===void 0&&(q={},V[C.id]=q);let X=q[z];return X===void 0&&(X=f(c()),q[z]=X),X}function f(M){let C=[],B=[],z=[];for(let V=0;V<t;V++)C[V]=0,B[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,C,B,z){let V=r.attributes,q=C.attributes,X=0,Y=B.getAttributes();for(let k in Y)if(Y[k].location>=0){let re=V[k],ve=q[k];if(ve===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor)),re===void 0||re.attribute!==ve||ve&&re.data!==ve.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function g(M,C,B,z){let V={},q=C.attributes,X=0,Y=B.getAttributes();for(let k in Y)if(Y[k].location>=0){let re=q[k];re===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(re=M.instanceColor));let ve={};ve.attribute=re,re&&re.data&&(ve.data=re.data),V[k]=ve,X++}r.attributes=V,r.attributesNum=X,r.index=z}function _(){let M=r.newAttributes;for(let C=0,B=M.length;C<B;C++)M[C]=0}function m(M){d(M,0)}function d(M,C){let B=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;B[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),V[M]!==C&&(i.vertexAttribDivisor(M,C),V[M]=C)}function w(){let M=r.newAttributes,C=r.enabledAttributes;for(let B=0,z=C.length;B<z;B++)C[B]!==M[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function T(M,C,B,z,V,q,X){X===!0?i.vertexAttribIPointer(M,C,B,V,q):i.vertexAttribPointer(M,C,B,z,V,q)}function v(M,C,B,z){_();let V=z.attributes,q=B.getAttributes(),X=C.defaultAttributeValues;for(let Y in q){let k=q[Y];if(k.location>=0){let le=V[Y];if(le===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let re=le.normalized,ve=le.itemSize,De=e.get(le);if(De===void 0)continue;let Ne=De.buffer,qe=De.type,Ge=De.bytesPerElement,ee=qe===i.INT||qe===i.UNSIGNED_INT||le.gpuType===go;if(le.isInterleavedBufferAttribute){let ae=le.data,Me=ae.stride,Ie=le.offset;if(ae.isInstancedInterleavedBuffer){for(let Ce=0;Ce<k.locationSize;Ce++)d(k.location+Ce,ae.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ce=0;Ce<k.locationSize;Ce++)m(k.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let Ce=0;Ce<k.locationSize;Ce++)T(k.location+Ce,ve/k.locationSize,qe,re,Me*Ge,(Ie+ve/k.locationSize*Ce)*Ge,ee)}else{if(le.isInstancedBufferAttribute){for(let ae=0;ae<k.locationSize;ae++)d(k.location+ae,le.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ae=0;ae<k.locationSize;ae++)m(k.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let ae=0;ae<k.locationSize;ae++)T(k.location+ae,ve/k.locationSize,qe,re,ve*Ge,ve/k.locationSize*ae*Ge,ee)}}else if(X!==void 0){let re=X[Y];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(k.location,re);break;case 3:i.vertexAttrib3fv(k.location,re);break;case 4:i.vertexAttrib4fv(k.location,re);break;default:i.vertexAttrib1fv(k.location,re)}}}}w()}function R(){I();for(let M in n){let C=n[M];for(let B in C){let z=C[B];for(let V in z)h(z[V].object),delete z[V];delete C[B]}delete n[M]}}function P(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let B in C){let z=C[B];for(let V in z)h(z[V].object),delete z[V];delete C[B]}delete n[M.id]}function A(M){for(let C in n){let B=n[C];if(B[M.id]===void 0)continue;let z=B[M.id];for(let V in z)h(z[V].object),delete z[V];delete B[M.id]}}function I(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function t1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function n1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==_n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!I)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:R,maxSamples:P}}function i1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new fn,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,T=w*4,v=d.clippingState||null;c.value=v,v=h(g,f,T,p);for(let R=0;R!==T;++R)v[R]=t[R];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let d=p+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,v=p;T!==_;++T,v+=4)o.copy(u[T]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function s1(i){let e=new WeakMap;function t(o,a){return a===fo?o.mapping=Yi:a===po&&(o.mapping=qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fo||a===po)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ls(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xs=4,Pc=[.125,.215,.35,.446,.526,.582],ji=20,v5=new wn,Ic=new Ye,M5=null,b5=0,S5=0,T5=!1,$i=(1+Math.sqrt(5))/2,Gs=1/$i,Lc=[new D(-$i,Gs,0),new D($i,Gs,0),new D(-Gs,0,$i),new D(Gs,0,$i),new D(0,$i,-Gs),new D(0,$i,Gs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],r1=new D,Qo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=r1}=r;M5=this._renderer.getRenderTarget(),b5=this._renderer.getActiveCubeFace(),S5=this._renderer.getActiveMipmapLevel(),T5=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(M5,b5,S5),this._renderer.xr.enabled=T5,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),M5=this._renderer.getRenderTarget(),b5=this._renderer.getActiveCubeFace(),S5=this._renderer.getActiveMipmapLevel(),T5=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Vs,format:_n,colorSpace:Ui,depthBuffer:!1},s=Dc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o1(r)),this._blurMaterial=a1(r,e,t)}return s}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,v5)}_sceneToCubeUV(e,t,n,s,r){let c=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Ic),u.toneMapping=ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new xr({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),m=new St(new Ps,_),d=!1,w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,d=!0):(_.color.copy(Ic),d=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):v===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let R=this._cubeSize;$o(s,v*R,T>2?R:0,R,R),u.setRenderTarget(s),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Yi||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;$o(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,v5)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lc[(s-r-1)%Lc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ji-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);let d=[],w=0;for(let A=0;A<ji;++A){let I=A/_,y=Math.exp(-I*I/2);d.push(y),A===0?w+=y:A<m&&(w+=2*y)}for(let A=0;A<d.length;A++)d[A]=d[A]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let v=this._sizeLods[s],R=3*v*(s>T-Xs?s-T+Xs:0),P=4*(this._cubeSize-v);$o(t,R,P,3*v,2*v),c.setRenderTarget(t),c.render(u,v5)}};function o1(i){let e=[],t=[],n=[],s=i,r=i-Xs+1+Pc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Xs?c=Pc[o-i+Xs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,w=new Float32Array(_*g*p),T=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let P=0;P<p;P++){let A=P%3*2/3-1,I=P>2?0:-1,y=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];w.set(y,_*g*P),T.set(f,m*g*P);let M=[P,P,P,P,P,P];v.set(M,d*g*P)}let R=new Ft;R.setAttribute("position",new Tt(w,_)),R.setAttribute("uv",new Tt(T,m)),R.setAttribute("faceIndex",new Tt(v,d)),e.push(R),s>Xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Dc(i,e,t){let n=new mn(i,e,t);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function a1(i,e,t){let n=new Float32Array(ji),s=new D(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:U5(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Uc(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:U5(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Nc(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:U5(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function U5(){return`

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
	`}function l1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fo||c===po,h=c===Yi||c===qi;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Qo(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Qo(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function c1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function h1(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let T=0,v=w.length;T<v;T+=3){let R=w[T+0],P=w[T+1],A=w[T+2];f.push(R,P,P,A,A,R)}}else if(g!==void 0){let w=g.array;_=g.version;for(let T=0,v=w.length/3-1;T<v;T+=3){let R=T+0,P=T+1,A=T+2;f.push(R,P,P,A,A,R)}}else return;let m=new(p5(f)?Mr:vr)(f,1);m.version=_;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function u1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*_[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function d1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function f1(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let v=a.attributes.position.count*T,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let P=new Float32Array(v*R*4*u),A=new _r(P,v,R,u);A.type=kn,A.needsUpdate=!0;let I=T*4;for(let M=0;M<u;M++){let C=m[M],B=d[M],z=w[M],V=v*R*4*M;for(let q=0;q<C.count;q++){let X=q*I;p===!0&&(s.fromBufferAttribute(C,q),P[V+X+0]=s.x,P[V+X+1]=s.y,P[V+X+2]=s.z,P[V+X+3]=0),g===!0&&(s.fromBufferAttribute(B,q),P[V+X+4]=s.x,P[V+X+5]=s.y,P[V+X+6]=s.z,P[V+X+7]=0),_===!0&&(s.fromBufferAttribute(z,q),P[V+X+8]=s.x,P[V+X+9]=s.y,P[V+X+10]=s.z,P[V+X+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ue(v,R)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function p1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var eh=new qt,Fc=new zi(1,1),th=new _r,nh=new O0,ih=new Sr,Oc=[],Bc=[],zc=new Float32Array(16),kc=new Float32Array(9),Vc=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Oc[s];if(r===void 0&&(r=new Float32Array(s),Oc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ta(i,e){let t=Bc[e];t===void 0&&(t=new Int32Array(e),Bc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function m1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;Vc.set(n),i.uniformMatrix2fv(this.addr,!1,Vc),Pt(t,n)}}function v1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),Pt(t,n)}}function M1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;zc.set(n),i.uniformMatrix4fv(this.addr,!1,zc),Pt(t,n)}}function b1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function w1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fc.compareFunction=u5,r=Fc):r=eh,t.setTexture2D(e||r,s)}function I1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nh,s)}function L1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ih,s)}function D1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||th,s)}function U1(i){switch(i){case 5126:return m1;case 35664:return g1;case 35665:return _1;case 35666:return x1;case 35674:return y1;case 35675:return v1;case 35676:return M1;case 5124:case 35670:return b1;case 35667:case 35671:return S1;case 35668:case 35672:return T1;case 35669:case 35673:return E1;case 5125:return w1;case 36294:return A1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}function N1(i,e){i.uniform1fv(this.addr,e)}function F1(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function O1(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function B1(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function z1(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k1(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function V1(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function H1(i,e){i.uniform1iv(this.addr,e)}function W1(i,e){i.uniform2iv(this.addr,e)}function G1(i,e){i.uniform3iv(this.addr,e)}function X1(i,e){i.uniform4iv(this.addr,e)}function Y1(i,e){i.uniform1uiv(this.addr,e)}function q1(i,e){i.uniform2uiv(this.addr,e)}function Z1(i,e){i.uniform3uiv(this.addr,e)}function K1(i,e){i.uniform4uiv(this.addr,e)}function J1(i,e,t){let n=this.cache,s=e.length,r=ta(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||eh,r[o])}function $1(i,e,t){let n=this.cache,s=e.length,r=ta(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nh,r[o])}function j1(i,e,t){let n=this.cache,s=e.length,r=ta(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ih,r[o])}function Q1(i,e,t){let n=this.cache,s=e.length,r=ta(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||th,r[o])}function ep(i){switch(i){case 5126:return N1;case 35664:return F1;case 35665:return O1;case 35666:return B1;case 35674:return z1;case 35675:return k1;case 35676:return V1;case 5124:case 35670:return H1;case 35667:case 35671:return W1;case 35668:case 35672:return G1;case 35669:case 35673:return X1;case 5125:return Y1;case 36294:return q1;case 36295:return Z1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return j1;case 36289:case 36303:case 36311:case 36292:return Q1}}var w5=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U1(t.type)}},A5=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ep(t.type)}},C5=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},E5=/(\w+)(\])?(\[|\.)?/g;function Hc(i,e){i.seq.push(e),i.map[e.id]=e}function tp(i,e,t){let n=i.name,s=n.length;for(E5.lastIndex=0;;){let r=E5.exec(n),o=E5.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hc(t,l===void 0?new w5(a,i,e):new A5(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new C5(a),Hc(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);tp(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Wc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var np=37297,ip=0;function sp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gc=new Ze;function rp(i){tt._getMatrix(Gc,tt.workingColorSpace,i);let e=`mat3( ${Gc.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+sp(i.getShaderSource(e),a)}else return r}function op(i,e){let t=rp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ap(i,e){let t;switch(e){case nc:t="Linear";break;case ic:t="Reinhard";break;case sc:t="Cineon";break;case rc:t="ACESFilmic";break;case ac:t="AgX";break;case lc:t="Neutral";break;case oc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jo=new D;function lp(){tt.getLuminanceCoefficients(jo);let i=jo.x.toFixed(4),e=jo.y.toFixed(4),t=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function hp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function up(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Zr(i){return i!==""}function Yc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dp=/^[ \t]*#include +<([\w\d./]+)>/gm;function R5(i){return i.replace(dp,pp)}var fp=new Map;function pp(i,e){let t=$e[e];if(t===void 0){let n=fp.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return R5(t)}var mp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(mp,gp)}function gp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function _p(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===io?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function xp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case qi:e="ENVMAP_TYPE_CUBE";break;case Vr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function vp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uo:e="ENVMAP_BLENDING_MULTIPLY";break;case ec:e="ENVMAP_BLENDING_MIX";break;case tc:e="ENVMAP_BLENDING_ADD";break}return e}function Mp(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bp(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=_p(t),l=xp(t),h=yp(t),u=vp(t),f=Mp(t),p=cp(t),g=hp(r),_=s.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),d.length>0&&(d+=`
`)):(m=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),d=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?$e.tonemapping_pars_fragment:"",t.toneMapping!==ei?ap("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,op("linearToOutputTexel",t.outputColorSpace),lp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),o=R5(o),o=Yc(o,t),o=qc(o,t),a=R5(a),a=Yc(a,t),a=qc(a,t),o=Zc(o),a=Zc(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===d5?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===d5?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=w+m+o,v=w+d+a,R=Wc(s,s.VERTEX_SHADER,T),P=Wc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,P),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(R)||"",V=s.getShaderInfoLog(P)||"",q=B.trim(),X=z.trim(),Y=V.trim(),k=!0,le=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,P);else{let re=Xc(s,R,"vertex"),ve=Xc(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+re+`
`+ve)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(X===""||Y==="")&&(le=!1);le&&(C.diagnostics={runnable:k,programLog:q,vertexShader:{log:X,prefix:m},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(R),s.deleteShader(P),I=new Ys(s,_),y=up(s,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,np)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ip++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=P,this}var Sp=0,P5=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new I5(e),t.set(e,n)),n}},I5=class{constructor(e){this.id=Sp++,this.code=e,this.usedTimes=0}};function Tp(i,e,t,n,s,r,o){let a=new Rs,c=new P5,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,C,B,z){let V=B.fog,q=z.geometry,X=y.isMeshStandardMaterial?B.environment:null,Y=(y.isMeshStandardMaterial?t:e).get(y.envMap||X),k=Y&&Y.mapping===Vr?Y.image.height:null,le=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ve=re!==void 0?re.length:0,De=0;q.morphAttributes.position!==void 0&&(De=1),q.morphAttributes.normal!==void 0&&(De=2),q.morphAttributes.color!==void 0&&(De=3);let Ne,qe,Ge,ee;if(le){let ze=Vn[le];Ne=ze.vertexShader,qe=ze.fragmentShader}else Ne=y.vertexShader,qe=y.fragmentShader,c.update(y),Ge=c.getVertexShaderID(y),ee=c.getFragmentShaderID(y);let ae=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ie=z.isInstancedMesh===!0,Ce=z.isBatchedMesh===!0,He=!!y.map,et=!!y.matcap,S=!!Y,J=!!y.aoMap,j=!!y.lightMap,H=!!y.bumpMap,W=!!y.normalMap,ge=!!y.displacementMap,oe=!!y.emissiveMap,_e=!!y.metalnessMap,Oe=!!y.roughnessMap,Ue=y.anisotropy>0,E=y.clearcoat>0,x=y.dispersion>0,N=y.iridescence>0,Z=y.sheen>0,ne=y.transmission>0,G=Ue&&!!y.anisotropyMap,we=E&&!!y.clearcoatMap,xe=E&&!!y.clearcoatNormalMap,Re=E&&!!y.clearcoatRoughnessMap,Ae=N&&!!y.iridescenceMap,U=N&&!!y.iridescenceThicknessMap,Q=Z&&!!y.sheenColorMap,ce=Z&&!!y.sheenRoughnessMap,me=!!y.specularMap,ie=!!y.specularColorMap,fe=!!y.specularIntensityMap,L=ne&&!!y.transmissionMap,te=ne&&!!y.thicknessMap,pe=!!y.gradientMap,be=!!y.alphaMap,he=y.alphaTest>0,se=!!y.alphaHash,Ee=!!y.extensions,Be=ei;y.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Be=i.toneMapping);let je={shaderID:le,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:qe,defines:y.defines,customVertexShaderID:Ge,customFragmentShaderID:ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&z._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&z.instanceColor!==null,instancingMorph:Ie&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ui,alphaToCoverage:!!y.alphaToCoverage,map:He,matcap:et,envMap:S,envMapMode:S&&Y.mapping,envMapCubeUVHeight:k,aoMap:J,lightMap:j,bumpMap:H,normalMap:W,displacementMap:f&&ge,emissiveMap:oe,normalMapObjectSpace:W&&y.normalMapType===dc,normalMapTangentSpace:W&&y.normalMapType===h5,metalnessMap:_e,roughnessMap:Oe,anisotropy:Ue,anisotropyMap:G,clearcoat:E,clearcoatMap:we,clearcoatNormalMap:xe,clearcoatRoughnessMap:Re,dispersion:x,iridescence:N,iridescenceMap:Ae,iridescenceThicknessMap:U,sheen:Z,sheenColorMap:Q,sheenRoughnessMap:ce,specularMap:me,specularColorMap:ie,specularIntensityMap:fe,transmission:ne,transmissionMap:L,thicknessMap:te,gradientMap:pe,opaque:y.transparent===!1&&y.blending===Li&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:he,alphaHash:se,combine:y.combine,mapUv:He&&_(y.map.channel),aoMapUv:J&&_(y.aoMap.channel),lightMapUv:j&&_(y.lightMap.channel),bumpMapUv:H&&_(y.bumpMap.channel),normalMapUv:W&&_(y.normalMap.channel),displacementMapUv:ge&&_(y.displacementMap.channel),emissiveMapUv:oe&&_(y.emissiveMap.channel),metalnessMapUv:_e&&_(y.metalnessMap.channel),roughnessMapUv:Oe&&_(y.roughnessMap.channel),anisotropyMapUv:G&&_(y.anisotropyMap.channel),clearcoatMapUv:we&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:xe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:U&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:ce&&_(y.sheenRoughnessMap.channel),specularMapUv:me&&_(y.specularMap.channel),specularColorMapUv:ie&&_(y.specularColorMap.channel),specularIntensityMapUv:fe&&_(y.specularIntensityMap.channel),transmissionMapUv:L&&_(y.transmissionMap.channel),thicknessMapUv:te&&_(y.thicknessMap.channel),alphaMapUv:be&&_(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(W||Ue),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(He||be),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:De,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:He&&y.map.isVideoTexture===!0&&tt.getTransfer(y.map.colorSpace)===ot,decodeVideoTextureEmissive:oe&&y.emissiveMap.isVideoTexture===!0&&tt.getTransfer(y.emissiveMap.colorSpace)===ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ht,flipSided:y.side===Ot,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function d(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)M.push(C),M.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(w(M,y),T(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function w(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function T(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let M=g[y.type],C;if(M){let B=Vn[M];C=Sc.clone(B.uniforms)}else C=y.uniforms;return C}function R(y,M){let C;for(let B=0,z=h.length;B<z;B++){let V=h[B];if(V.cacheKey===M){C=V,++C.usedTimes;break}}return C===void 0&&(C=new bp(i,M,y,r),h.push(C)),C}function P(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function A(y){c.remove(y)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:R,releaseProgram:P,releaseShaderCache:A,programs:h,dispose:I}}function Ep(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $c(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,g,_,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),e++,d}function a(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||wp),n.length>1&&n.sort(f||Jc),s.length>1&&s.sort(f||Jc)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ap(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $c,i.set(n,[o])):s>=r.length?(o=new $c,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ye};break;case"SpotLight":t={position:new D,direction:new D,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Rp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pp=0;function Ip(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lp(i){let e=new Cp,t=Rp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new it,o=new it;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,w=0,T=0,v=0,R=0,P=0,A=0;l.sort(Ip);for(let y=0,M=l.length;y<M;y++){let C=l[y],B=C.color,z=C.intensity,V=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*z,u+=B.g*z,f+=B.b*z;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],z);A++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,k=t.get(C);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=X,p++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(B).multiplyScalar(z),X.distance=V,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[_]=X;let Y=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,Y.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[_]=Y.matrix,C.castShadow){let k=t.get(C);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=q,v++}_++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy(B).multiplyScalar(z),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let Y=C.shadow,k=t.get(C);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=C.shadow.matrix,T++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(z),X.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[d]=X,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==w||I.numPointShadows!==T||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+R-P,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=w,I.numPointShadows=T,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=A,n.version=Pp++)}function c(l,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){let T=l[d];if(T.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(T.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function jc(i){let e=new Lp(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Dp(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jc(i),e.set(s,[a])):r>=o.length?(a=new jc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Up=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Np=`uniform sampler2D shadow_pass;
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
}`;function Fp(i,e,t){let n=new gn,s=new ue,r=new ue,o=new lt,a=new X0({depthPacking:uc}),c=new Y0,l={},h=t.maxTextureSize,u={[rn]:Ot,[Ot]:rn,[Ht]:Ht},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Up,fragmentShader:Np}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new St(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let d=this.type;this.render=function(P,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(An),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=d!==On&&this.type===On,V=d===On&&this.type!==On;for(let q=0,X=P.length;q<X;q++){let Y=P[q],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let le=k.getFrameExtents();if(s.multiply(le),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,k.mapSize.y=r.y)),k.map===null||z===!0||V===!0){let ve=this.type!==On?{minFilter:Ut,magFilter:Ut}:{};k.map!==null&&k.map.dispose(),k.map=new mn(s.x,s.y,ve),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let re=k.getViewportCount();for(let ve=0;ve<re;ve++){let De=k.getViewport(ve);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),B.viewport(o),k.updateMatrices(Y,ve),n=k.getFrustum(),v(A,I,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===On&&w(k,I),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,C)};function w(P,A){let I=e.update(_);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new mn(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,_,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(A,null,I,p,_,null)}function T(P,A,I,y){let M=null,C=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)M=C;else if(M=I.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=M.uuid,z=A.uuid,V=l[B];V===void 0&&(V={},l[B]=V);let q=V[z];q===void 0&&(q=M.clone(),V[z]=q,A.addEventListener("dispose",R)),M=q}if(M.visible=A.visible,M.wireframe=A.wireframe,y===On?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=i.properties.get(M);B.light=I}return M}function v(P,A,I,y,M){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&M===On)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);let z=e.update(P),V=P.material;if(Array.isArray(V)){let q=z.groups;for(let X=0,Y=q.length;X<Y;X++){let k=q[X],le=V[k.materialIndex];if(le&&le.visible){let re=T(P,le,y,M);P.onBeforeShadow(i,P,A,I,z,re,k),i.renderBufferDirect(I,null,z,re,P,k),P.onAfterShadow(i,P,A,I,z,re,k)}}}else if(V.visible){let q=T(P,V,y,M);P.onBeforeShadow(i,P,A,I,z,q,null),i.renderBufferDirect(I,null,z,q,P,null),P.onAfterShadow(i,P,A,I,z,q,null)}}let B=P.children;for(let z=0,V=B.length;z<V;z++)v(B[z],A,I,y,M)}function R(P){P.target.removeEventListener("dispose",R);for(let I in l){let y=l[I],M=P.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var Op={[so]:ro,[oo]:co,[ao]:ho,[Di]:lo,[ro]:so,[co]:oo,[ho]:ao,[lo]:Di};function Bp(i,e){function t(){let L=!1,te=new lt,pe=null,be=new lt(0,0,0,0);return{setMask:function(he){pe!==he&&!L&&(i.colorMask(he,he,he,he),pe=he)},setLocked:function(he){L=he},setClear:function(he,se,Ee,Be,je){je===!0&&(he*=Be,se*=Be,Ee*=Be),te.set(he,se,Ee,Be),be.equals(te)===!1&&(i.clearColor(he,se,Ee,Be),be.copy(te))},reset:function(){L=!1,pe=null,be.set(-1,0,0,0)}}}function n(){let L=!1,te=!1,pe=null,be=null,he=null;return{setReversed:function(se){if(te!==se){let Ee=e.get("EXT_clip_control");se?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),te=se;let Be=he;he=null,this.setClear(Be)}},getReversed:function(){return te},setTest:function(se){se?ae(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(se){pe!==se&&!L&&(i.depthMask(se),pe=se)},setFunc:function(se){if(te&&(se=Op[se]),be!==se){switch(se){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case Di:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=se}},setLocked:function(se){L=se},setClear:function(se){he!==se&&(te&&(se=1-se),i.clearDepth(se),he=se)},reset:function(){L=!1,pe=null,be=null,he=null,te=!1}}}function s(){let L=!1,te=null,pe=null,be=null,he=null,se=null,Ee=null,Be=null,je=null;return{setTest:function(ze){L||(ze?ae(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(ze){te!==ze&&!L&&(i.stencilMask(ze),te=ze)},setFunc:function(ze,Mt,jt){(pe!==ze||be!==Mt||he!==jt)&&(i.stencilFunc(ze,Mt,jt),pe=ze,be=Mt,he=jt)},setOp:function(ze,Mt,jt){(se!==ze||Ee!==Mt||Be!==jt)&&(i.stencilOp(ze,Mt,jt),se=ze,Ee=Mt,Be=jt)},setLocked:function(ze){L=ze},setClear:function(ze){je!==ze&&(i.clearStencil(ze),je=ze)},reset:function(){L=!1,te=null,pe=null,be=null,he=null,se=null,Ee=null,Be=null,je=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,T=null,v=null,R=null,P=null,A=new Ye(0,0,0),I=0,y=!1,M=null,C=null,B=null,z=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Y=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=Y>=2);let le=null,re={},ve=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Ne=new lt().fromArray(ve),qe=new lt().fromArray(De);function Ge(L,te,pe,be){let he=new Uint8Array(4),se=i.createTexture();i.bindTexture(L,se),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<pe;Ee++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(te+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return se}let ee={};ee[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Di),H(!1),W(ja),ae(i.CULL_FACE),J(An);function ae(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Me(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ie(L,te){return u[L]!==te?(i.bindFramebuffer(L,te),u[L]=te,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=te),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Ce(L,te){let pe=p,be=!1;if(L){pe=f.get(te),pe===void 0&&(pe=[],f.set(te,pe));let he=L.textures;if(pe.length!==he.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ee=he.length;se<Ee;se++)pe[se]=i.COLOR_ATTACHMENT0+se;pe.length=he.length,be=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,be=!0);be&&i.drawBuffers(pe)}function He(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let et={[_i]:i.FUNC_ADD,[Ol]:i.FUNC_SUBTRACT,[Bl]:i.FUNC_REVERSE_SUBTRACT};et[zl]=i.MIN,et[kl]=i.MAX;let S={[Vl]:i.ZERO,[Hl]:i.ONE,[Wl]:i.SRC_COLOR,[P0]:i.SRC_ALPHA,[Kl]:i.SRC_ALPHA_SATURATE,[ql]:i.DST_COLOR,[Xl]:i.DST_ALPHA,[Gl]:i.ONE_MINUS_SRC_COLOR,[I0]:i.ONE_MINUS_SRC_ALPHA,[Zl]:i.ONE_MINUS_DST_COLOR,[Yl]:i.ONE_MINUS_DST_ALPHA,[Jl]:i.CONSTANT_COLOR,[$l]:i.ONE_MINUS_CONSTANT_COLOR,[jl]:i.CONSTANT_ALPHA,[Ql]:i.ONE_MINUS_CONSTANT_ALPHA};function J(L,te,pe,be,he,se,Ee,Be,je,ze){if(L===An){_===!0&&(Me(i.BLEND),_=!1);return}if(_===!1&&(ae(i.BLEND),_=!0),L!==Fl){if(L!==m||ze!==y){if((d!==_i||v!==_i)&&(i.blendEquation(i.FUNC_ADD),d=_i,v=_i),ze)switch(L){case Li:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFunc(i.ONE,i.ONE);break;case e5:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case t5:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case e5:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case t5:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,T=null,R=null,P=null,A.set(0,0,0),I=0,m=L,y=ze}return}he=he||te,se=se||pe,Ee=Ee||be,(te!==d||he!==v)&&(i.blendEquationSeparate(et[te],et[he]),d=te,v=he),(pe!==w||be!==T||se!==R||Ee!==P)&&(i.blendFuncSeparate(S[pe],S[be],S[se],S[Ee]),w=pe,T=be,R=se,P=Ee),(Be.equals(A)===!1||je!==I)&&(i.blendColor(Be.r,Be.g,Be.b,je),A.copy(Be),I=je),m=L,y=!1}function j(L,te){L.side===Ht?Me(i.CULL_FACE):ae(i.CULL_FACE);let pe=L.side===Ot;te&&(pe=!pe),H(pe),L.blending===Li&&L.transparent===!1?J(An):J(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let be=L.stencilWrite;a.setTest(be),be&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function H(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function W(L){L!==Ul?(ae(i.CULL_FACE),L!==C&&(L===ja?i.cullFace(i.BACK):L===Nl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),C=L}function ge(L){L!==B&&(X&&i.lineWidth(L),B=L)}function oe(L,te,pe){L?(ae(i.POLYGON_OFFSET_FILL),(z!==te||V!==pe)&&(i.polygonOffset(te,pe),z=te,V=pe)):Me(i.POLYGON_OFFSET_FILL)}function _e(L){L?ae(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function Oe(L){L===void 0&&(L=i.TEXTURE0+q-1),le!==L&&(i.activeTexture(L),le=L)}function Ue(L,te,pe){pe===void 0&&(le===null?pe=i.TEXTURE0+q-1:pe=le);let be=re[pe];be===void 0&&(be={type:void 0,texture:void 0},re[pe]=be),(be.type!==L||be.texture!==te)&&(le!==pe&&(i.activeTexture(pe),le=pe),i.bindTexture(L,te||ee[L]),be.type=L,be.texture=te)}function E(){let L=re[le];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function U(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(L){Ne.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ne.copy(L))}function ce(L){qe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),qe.copy(L))}function me(L,te){let pe=l.get(te);pe===void 0&&(pe=new WeakMap,l.set(te,pe));let be=pe.get(L);be===void 0&&(be=i.getUniformBlockIndex(te,L.name),pe.set(L,be))}function ie(L,te){let be=l.get(te).get(L);c.get(te)!==be&&(i.uniformBlockBinding(te,be,L.__bindingPointIndex),c.set(te,be))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,re={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,T=null,v=null,R=null,P=null,A=new Ye(0,0,0),I=0,y=!1,M=null,C=null,B=null,z=null,V=null,Ne.set(0,0,i.canvas.width,i.canvas.height),qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Me,bindFramebuffer:Ie,drawBuffers:Ce,useProgram:He,setBlending:J,setMaterial:j,setFlipSided:H,setCullFace:W,setLineWidth:ge,setPolygonOffset:oe,setScissorTest:_e,activeTexture:Oe,bindTexture:Ue,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:Ae,texImage3D:U,updateUBOMapping:me,uniformBlockBinding:ie,texStorage2D:xe,texStorage3D:Re,texSubImage2D:Z,texSubImage3D:ne,compressedTexSubImage2D:G,compressedTexSubImage3D:we,scissor:Q,viewport:ce,reset:fe}}function zp(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):gr("canvas")}function _(E,x,N){let Z=1,ne=Ue(E);if((ne.width>N||ne.height>N)&&(Z=N/Math.max(ne.width,ne.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let G=Math.floor(Z*ne.width),we=Math.floor(Z*ne.height);u===void 0&&(u=g(G,we));let xe=x?g(G,we):u;return xe.width=G,xe.height=we,xe.getContext("2d").drawImage(E,0,0,G,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+G+"x"+we+")."),xe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,x,N,Z,ne=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let G=x;if(x===i.RED&&(N===i.FLOAT&&(G=i.R32F),N===i.HALF_FLOAT&&(G=i.R16F),N===i.UNSIGNED_BYTE&&(G=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.R8UI),N===i.UNSIGNED_SHORT&&(G=i.R16UI),N===i.UNSIGNED_INT&&(G=i.R32UI),N===i.BYTE&&(G=i.R8I),N===i.SHORT&&(G=i.R16I),N===i.INT&&(G=i.R32I)),x===i.RG&&(N===i.FLOAT&&(G=i.RG32F),N===i.HALF_FLOAT&&(G=i.RG16F),N===i.UNSIGNED_BYTE&&(G=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RG8UI),N===i.UNSIGNED_SHORT&&(G=i.RG16UI),N===i.UNSIGNED_INT&&(G=i.RG32UI),N===i.BYTE&&(G=i.RG8I),N===i.SHORT&&(G=i.RG16I),N===i.INT&&(G=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RGB8UI),N===i.UNSIGNED_SHORT&&(G=i.RGB16UI),N===i.UNSIGNED_INT&&(G=i.RGB32UI),N===i.BYTE&&(G=i.RGB8I),N===i.SHORT&&(G=i.RGB16I),N===i.INT&&(G=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),N===i.UNSIGNED_INT&&(G=i.RGBA32UI),N===i.BYTE&&(G=i.RGBA8I),N===i.SHORT&&(G=i.RGBA16I),N===i.INT&&(G=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),x===i.RGBA){let we=ne?pr:tt.getTransfer(Z);N===i.FLOAT&&(G=i.RGBA32F),N===i.HALF_FLOAT&&(G=i.RGBA16F),N===i.UNSIGNED_BYTE&&(G=we===ot?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function v(E,x){let N;return E?x===null||x===zn||x===Hs?N=i.DEPTH24_STENCIL8:x===kn?N=i.DEPTH32F_STENCIL8:x===ks&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===zn||x===Hs?N=i.DEPTH_COMPONENT24:x===kn?N=i.DEPTH_COMPONENT32F:x===ks&&(N=i.DEPTH_COMPONENT16),N}function R(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ut&&E.minFilter!==Tn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function P(E){let x=E.target;x.removeEventListener("dispose",P),I(x),x.isVideoTexture&&h.delete(x)}function A(E){let x=E.target;x.removeEventListener("dispose",A),M(x)}function I(E){let x=n.get(E);if(x.__webglInit===void 0)return;let N=E.source,Z=f.get(N);if(Z){let ne=Z[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&y(E),Object.keys(Z).length===0&&f.delete(N)}n.remove(E)}function y(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let N=E.source,Z=f.get(N);delete Z[x.__cacheKey],o.memory.textures--}function M(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let ne=0;ne<x.__webglFramebuffer[Z].length;ne++)i.deleteFramebuffer(x.__webglFramebuffer[Z][ne]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=E.textures;for(let Z=0,ne=N.length;Z<ne;Z++){let G=n.get(N[Z]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(N[Z])}n.remove(E)}let C=0;function B(){C=0}function z(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function V(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function q(E,x){let N=n.get(E);if(E.isVideoTexture&&_e(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(N,E,x);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function X(E,x){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){ee(N,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function Y(E,x){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){ee(N,E,x);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function k(E,x){let N=n.get(E);if(E.version>0&&N.__version!==E.version){ae(N,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let le={[Ss]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[L0]:i.MIRRORED_REPEAT},re={[Ut]:i.NEAREST,[cc]:i.NEAREST_MIPMAP_NEAREST,[Hr]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[mo]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},ve={[fc]:i.NEVER,[yc]:i.ALWAYS,[pc]:i.LESS,[u5]:i.LEQUAL,[mc]:i.EQUAL,[xc]:i.GEQUAL,[gc]:i.GREATER,[_c]:i.NOTEQUAL};function De(E,x){if(x.type===kn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Tn||x.magFilter===mo||x.magFilter===Hr||x.magFilter===Bn||x.minFilter===Tn||x.minFilter===mo||x.minFilter===Hr||x.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,le[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,le[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,le[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,re[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,re[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ve[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ut||x.minFilter!==Hr&&x.minFilter!==Bn||x.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ne(E,x){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",P));let Z=x.source,ne=f.get(Z);ne===void 0&&(ne={},f.set(Z,ne));let G=V(x);if(G!==E.__cacheKey){ne[G]===void 0&&(ne[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),ne[G].usedTimes++;let we=ne[E.__cacheKey];we!==void 0&&(ne[E.__cacheKey].usedTimes--,we.usedTimes===0&&y(x)),E.__cacheKey=G,E.__webglTexture=ne[G].texture}return N}function qe(E,x,N){return Math.floor(Math.floor(E/N)/x)}function Ge(E,x,N,Z){let G=E.updateRanges;if(G.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,Z,x.data);else{G.sort((U,Q)=>U.start-Q.start);let we=0;for(let U=1;U<G.length;U++){let Q=G[we],ce=G[U],me=Q.start+Q.count,ie=qe(ce.start,x.width,4),fe=qe(Q.start,x.width,4);ce.start<=me+1&&ie===fe&&qe(ce.start+ce.count-1,x.width,4)===ie?Q.count=Math.max(Q.count,ce.start+ce.count-Q.start):(++we,G[we]=ce)}G.length=we+1;let xe=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let U=0,Q=G.length;U<Q;U++){let ce=G[U],me=Math.floor(ce.start/4),ie=Math.ceil(ce.count/4),fe=me%x.width,L=Math.floor(me/x.width),te=ie,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,fe,L,te,pe,N,Z,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function ee(E,x,N){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let ne=Ne(E,x),G=x.source;t.bindTexture(Z,E.__webglTexture,i.TEXTURE0+N);let we=n.get(G);if(G.version!==we.__version||ne===!0){t.activeTexture(i.TEXTURE0+N);let xe=tt.getPrimaries(tt.workingColorSpace),Re=x.colorSpace===ti?null:tt.getPrimaries(x.colorSpace),Ae=x.colorSpace===ti||xe===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let U=_(x.image,!1,s.maxTextureSize);U=Oe(x,U);let Q=r.convert(x.format,x.colorSpace),ce=r.convert(x.type),me=T(x.internalFormat,Q,ce,x.colorSpace,x.isVideoTexture);De(Z,x);let ie,fe=x.mipmaps,L=x.isVideoTexture!==!0,te=we.__version===void 0||ne===!0,pe=G.dataReady,be=R(x,U);if(x.isDepthTexture)me=v(x.format===Ws,x.type),te&&(L?t.texStorage2D(i.TEXTURE_2D,1,me,U.width,U.height):t.texImage2D(i.TEXTURE_2D,0,me,U.width,U.height,0,Q,ce,null));else if(x.isDataTexture)if(fe.length>0){L&&te&&t.texStorage2D(i.TEXTURE_2D,be,me,fe[0].width,fe[0].height);for(let he=0,se=fe.length;he<se;he++)ie=fe[he],L?pe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ie.width,ie.height,Q,ce,ie.data):t.texImage2D(i.TEXTURE_2D,he,me,ie.width,ie.height,0,Q,ce,ie.data);x.generateMipmaps=!1}else L?(te&&t.texStorage2D(i.TEXTURE_2D,be,me,U.width,U.height),pe&&Ge(x,U,Q,ce)):t.texImage2D(i.TEXTURE_2D,0,me,U.width,U.height,0,Q,ce,U.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,me,fe[0].width,fe[0].height,U.depth);for(let he=0,se=fe.length;he<se;he++)if(ie=fe[he],x.format!==_n)if(Q!==null)if(L){if(pe)if(x.layerUpdates.size>0){let Ee=y5(ie.width,ie.height,x.format,x.type);for(let Be of x.layerUpdates){let je=ie.data.subarray(Be*Ee/ie.data.BYTES_PER_ELEMENT,(Be+1)*Ee/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Be,ie.width,ie.height,1,Q,je)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ie.width,ie.height,U.depth,Q,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,me,ie.width,ie.height,U.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ie.width,ie.height,U.depth,Q,ce,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,me,ie.width,ie.height,U.depth,0,Q,ce,ie.data)}else{L&&te&&t.texStorage2D(i.TEXTURE_2D,be,me,fe[0].width,fe[0].height);for(let he=0,se=fe.length;he<se;he++)ie=fe[he],x.format!==_n?Q!==null?L?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,ie.width,ie.height,Q,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,he,me,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?pe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ie.width,ie.height,Q,ce,ie.data):t.texImage2D(i.TEXTURE_2D,he,me,ie.width,ie.height,0,Q,ce,ie.data)}else if(x.isDataArrayTexture)if(L){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,me,U.width,U.height,U.depth),pe)if(x.layerUpdates.size>0){let he=y5(U.width,U.height,x.format,x.type);for(let se of x.layerUpdates){let Ee=U.data.subarray(se*he/U.data.BYTES_PER_ELEMENT,(se+1)*he/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,U.width,U.height,1,Q,ce,Ee)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,Q,ce,U.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,U.width,U.height,U.depth,0,Q,ce,U.data);else if(x.isData3DTexture)L?(te&&t.texStorage3D(i.TEXTURE_3D,be,me,U.width,U.height,U.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,Q,ce,U.data)):t.texImage3D(i.TEXTURE_3D,0,me,U.width,U.height,U.depth,0,Q,ce,U.data);else if(x.isFramebufferTexture){if(te)if(L)t.texStorage2D(i.TEXTURE_2D,be,me,U.width,U.height);else{let he=U.width,se=U.height;for(let Ee=0;Ee<be;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,me,he,se,0,Q,ce,null),he>>=1,se>>=1}}else if(fe.length>0){if(L&&te){let he=Ue(fe[0]);t.texStorage2D(i.TEXTURE_2D,be,me,he.width,he.height)}for(let he=0,se=fe.length;he<se;he++)ie=fe[he],L?pe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Q,ce,ie):t.texImage2D(i.TEXTURE_2D,he,me,Q,ce,ie);x.generateMipmaps=!1}else if(L){if(te){let he=Ue(U);t.texStorage2D(i.TEXTURE_2D,be,me,he.width,he.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,ce,U)}else t.texImage2D(i.TEXTURE_2D,0,me,Q,ce,U);m(x)&&d(Z),we.__version=G.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ae(E,x,N){if(x.image.length!==6)return;let Z=Ne(E,x),ne=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);let G=n.get(ne);if(ne.version!==G.__version||Z===!0){t.activeTexture(i.TEXTURE0+N);let we=tt.getPrimaries(tt.workingColorSpace),xe=x.colorSpace===ti?null:tt.getPrimaries(x.colorSpace),Re=x.colorSpace===ti||we===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ae=x.isCompressedTexture||x.image[0].isCompressedTexture,U=x.image[0]&&x.image[0].isDataTexture,Q=[];for(let se=0;se<6;se++)!Ae&&!U?Q[se]=_(x.image[se],!0,s.maxCubemapSize):Q[se]=U?x.image[se].image:x.image[se],Q[se]=Oe(x,Q[se]);let ce=Q[0],me=r.convert(x.format,x.colorSpace),ie=r.convert(x.type),fe=T(x.internalFormat,me,ie,x.colorSpace),L=x.isVideoTexture!==!0,te=G.__version===void 0||Z===!0,pe=ne.dataReady,be=R(x,ce);De(i.TEXTURE_CUBE_MAP,x);let he;if(Ae){L&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,fe,ce.width,ce.height);for(let se=0;se<6;se++){he=Q[se].mipmaps;for(let Ee=0;Ee<he.length;Ee++){let Be=he[Ee];x.format!==_n?me!==null?L?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,0,0,Be.width,Be.height,me,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,fe,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,0,0,Be.width,Be.height,me,ie,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,fe,Be.width,Be.height,0,me,ie,Be.data)}}}else{if(he=x.mipmaps,L&&te){he.length>0&&be++;let se=Ue(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,fe,se.width,se.height)}for(let se=0;se<6;se++)if(U){L?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Q[se].width,Q[se].height,me,ie,Q[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,fe,Q[se].width,Q[se].height,0,me,ie,Q[se].data);for(let Ee=0;Ee<he.length;Ee++){let je=he[Ee].image[se].image;L?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,0,0,je.width,je.height,me,ie,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,fe,je.width,je.height,0,me,ie,je.data)}}else{L?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,me,ie,Q[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,fe,me,ie,Q[se]);for(let Ee=0;Ee<he.length;Ee++){let Be=he[Ee];L?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,0,0,me,ie,Be.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,fe,me,ie,Be.image[se])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),G.__version=ne.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Me(E,x,N,Z,ne,G){let we=r.convert(N.format,N.colorSpace),xe=r.convert(N.type),Re=T(N.internalFormat,we,xe,N.colorSpace),Ae=n.get(x),U=n.get(N);if(U.__renderTarget=x,!Ae.__hasExternalTextures){let Q=Math.max(1,x.width>>G),ce=Math.max(1,x.height>>G);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,G,Re,Q,ce,x.depth,0,we,xe,null):t.texImage2D(ne,G,Re,Q,ce,0,we,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),oe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ne,U.__webglTexture,0,ge(x)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ne,U.__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(E,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let Z=x.depthTexture,ne=Z&&Z.isDepthTexture?Z.type:null,G=v(x.stencilBuffer,ne),we=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=ge(x);oe(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,G,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,G,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,G,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,E)}else{let Z=x.textures;for(let ne=0;ne<Z.length;ne++){let G=Z[ne],we=r.convert(G.format,G.colorSpace),xe=r.convert(G.type),Re=T(G.internalFormat,we,xe,G.colorSpace),Ae=ge(x);N&&oe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Re,x.width,x.height):oe(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Re,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Re,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);let ne=Z.__webglTexture,G=ge(x);if(x.depthTexture.format===Ts)oe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(x.depthTexture.format===Ws)oe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function He(E){let x=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",ne)};Z.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=Z}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let Z=E.texture.mipmaps;Z&&Z.length>0?Ce(x.__webglFramebuffer[0],E):Ce(x.__webglFramebuffer,E)}else if(N){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),Ie(x.__webglDepthbuffer[Z],E,!1);else{let ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,G)}}else{let Z=E.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ie(x.__webglDepthbuffer,E,!1);else{let ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,G)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(E,x,N){let Z=n.get(E);x!==void 0&&Me(Z.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&He(E)}function S(E){let x=E.texture,N=n.get(E),Z=n.get(x);E.addEventListener("dispose",A);let ne=E.textures,G=E.isWebGLCubeRenderTarget===!0,we=ne.length>1;if(we||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,o.memory.textures++),G){N.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[xe]=[];for(let Re=0;Re<x.mipmaps.length;Re++)N.__webglFramebuffer[xe][Re]=i.createFramebuffer()}else N.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let xe=0;xe<x.mipmaps.length;xe++)N.__webglFramebuffer[xe]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(we)for(let xe=0,Re=ne.length;xe<Re;xe++){let Ae=n.get(ne[xe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&oe(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let xe=0;xe<ne.length;xe++){let Re=ne[xe];N.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[xe]);let Ae=r.convert(Re.format,Re.colorSpace),U=r.convert(Re.type),Q=T(Re.internalFormat,Ae,U,Re.colorSpace,E.isXRRenderTarget===!0),ce=ge(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,N.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),De(i.TEXTURE_CUBE_MAP,x);for(let xe=0;xe<6;xe++)if(x.mipmaps&&x.mipmaps.length>0)for(let Re=0;Re<x.mipmaps.length;Re++)Me(N.__webglFramebuffer[xe][Re],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re);else Me(N.__webglFramebuffer[xe],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(x)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let xe=0,Re=ne.length;xe<Re;xe++){let Ae=ne[xe],U=n.get(Ae),Q=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,U.__webglTexture),De(Q,Ae),Me(N.__webglFramebuffer,E,Ae,i.COLOR_ATTACHMENT0+xe,Q,0),m(Ae)&&d(Q)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Z.__webglTexture),De(xe,x),x.mipmaps&&x.mipmaps.length>0)for(let Re=0;Re<x.mipmaps.length;Re++)Me(N.__webglFramebuffer[Re],E,x,i.COLOR_ATTACHMENT0,xe,Re);else Me(N.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,xe,0);m(x)&&d(xe),t.unbindTexture()}E.depthBuffer&&He(E)}function J(E){let x=E.textures;for(let N=0,Z=x.length;N<Z;N++){let ne=x[N];if(m(ne)){let G=w(E),we=n.get(ne).__webglTexture;t.bindTexture(G,we),d(G),t.unbindTexture()}}}let j=[],H=[];function W(E){if(E.samples>0){if(oe(E)===!1){let x=E.textures,N=E.width,Z=E.height,ne=i.COLOR_BUFFER_BIT,G=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(E),xe=x.length>1;if(xe)for(let Ae=0;Ae<x.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Re=E.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ae=0;Ae<x.length;Ae++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ae]);let U=n.get(x[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,N,Z,0,0,N,Z,ne,i.NEAREST),c===!0&&(j.length=0,H.length=0,j.push(i.COLOR_ATTACHMENT0+Ae),E.depthBuffer&&E.resolveDepthBuffer===!1&&(j.push(G),H.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ae=0;Ae<x.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ae]);let U=n.get(x[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ge(E){return Math.min(s.maxSamples,E.samples)}function oe(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function _e(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Oe(E,x){let N=E.colorSpace,Z=E.format,ne=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==Ui&&N!==ti&&(tt.getTransfer(N)===ot?(Z!==_n||ne!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function Ue(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=Y,this.setTextureCube=k,this.rebindTextures=et,this.setupRenderTarget=S,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=oe}function kp(i,e){function t(n,s=ti){let r,o=tt.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===r5)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===o5)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===i5)return i.BYTE;if(n===s5)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===go)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===a5)return i.ALPHA;if(n===l5)return i.RGB;if(n===_n)return i.RGBA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===Wr)return i.RED;if(n===yo)return i.RED_INTEGER;if(n===c5)return i.RG;if(n===vo)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===Gr||n===Xr||n===Yr||n===qr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===So||n===To||n===Eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===Ao||n===Co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===Ao)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Co)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ro||n===Po||n===Io||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Go||n===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===qo||n===Zo||n===Ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hp=`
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

}`,L5=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Et({vertexShader:Vp,fragmentShader:Hp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},D5=class extends Un{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new L5,d={},w=t.getContextAttributes(),T=null,v=null,R=[],P=[],A=new ue,I=null,y=new Jt;y.viewport=new lt;let M=new Jt;M.viewport=new lt;let C=[y,M],B=new no,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ae=R[ee];return ae===void 0&&(ae=new Ds,R[ee]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(ee){let ae=R[ee];return ae===void 0&&(ae=new Ds,R[ee]=ae),ae.getGripSpace()},this.getHand=function(ee){let ae=R[ee];return ae===void 0&&(ae=new Ds,R[ee]=ae),ae.getHandSpace()};function q(ee){let ae=P.indexOf(ee.inputSource);if(ae===-1)return;let Me=R[ae];Me!==void 0&&(Me.update(ee.inputSource,ee.frame,l||o),Me.dispatchEvent({type:ee.type,data:ee.inputSource}))}function X(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Y);for(let ee=0;ee<R.length;ee++){let ae=P[ee];ae!==null&&(P[ee]=null,R[ee].disconnect(ae))}z=null,V=null,m.reset();for(let ee in d)delete d[ee];e.setRenderTarget(T),p=null,f=null,u=null,s=null,v=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Y),w.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ie=null,Ce=null;w.depth&&(Ce=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=w.stencil?Ws:Ts,Ie=w.stencil?Hs:zn);let He={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new mn(f.textureWidth,f.textureHeight,{format:_n,type:ln,depthTexture:new zi(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new mn(p.framebufferWidth,p.framebufferHeight,{format:_n,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(ee){for(let ae=0;ae<ee.removed.length;ae++){let Me=ee.removed[ae],Ie=P.indexOf(Me);Ie>=0&&(P[Ie]=null,R[Ie].disconnect(Me))}for(let ae=0;ae<ee.added.length;ae++){let Me=ee.added[ae],Ie=P.indexOf(Me);if(Ie===-1){for(let He=0;He<R.length;He++)if(He>=P.length){P.push(Me),Ie=He;break}else if(P[He]===null){P[He]=Me,Ie=He;break}if(Ie===-1)break}let Ce=R[Ie];Ce&&Ce.connect(Me)}}let k=new D,le=new D;function re(ee,ae,Me){k.setFromMatrixPosition(ae.matrixWorld),le.setFromMatrixPosition(Me.matrixWorld);let Ie=k.distanceTo(le),Ce=ae.projectionMatrix.elements,He=Me.projectionMatrix.elements,et=Ce[14]/(Ce[10]-1),S=Ce[14]/(Ce[10]+1),J=(Ce[9]+1)/Ce[5],j=(Ce[9]-1)/Ce[5],H=(Ce[8]-1)/Ce[0],W=(He[8]+1)/He[0],ge=et*H,oe=et*W,_e=Ie/(-H+W),Oe=_e*-H;if(ae.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Oe),ee.translateZ(_e),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Ce[10]===-1)ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Ue=et+_e,E=S+_e,x=ge-Oe,N=oe+(Ie-Oe),Z=J*S/E*Ue,ne=j*S/E*Ue;ee.projectionMatrix.makePerspective(x,N,Z,ne,Ue,E),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ve(ee,ae){ae===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ae.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ae=ee.near,Me=ee.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),B.near=M.near=y.near=ae,B.far=M.far=y.far=Me,(z!==B.near||V!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),z=B.near,V=B.far),B.layers.mask=ee.layers.mask|6,y.layers.mask=B.layers.mask&3,M.layers.mask=B.layers.mask&5;let Ie=ee.parent,Ce=B.cameras;ve(B,Ie);for(let He=0;He<Ce.length;He++)ve(Ce[He],Ie);Ce.length===2?re(B,y,M):B.projectionMatrix.copy(y.projectionMatrix),De(ee,B,Ie)};function De(ee,ae,Me){Me===null?ee.matrix.copy(ae.matrixWorld):(ee.matrix.copy(Me.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ae.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Es*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ee){c=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(ee){return d[ee]};let Ne=null;function qe(ee,ae){if(h=ae.getViewerPose(l||o),g=ae,h!==null){let Me=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ie=!1;Me.length!==B.cameras.length&&(B.cameras.length=0,Ie=!0);for(let S=0;S<Me.length;S++){let J=Me[S],j=null;if(p!==null)j=p.getViewport(J);else{let W=u.getViewSubImage(f,J);j=W.viewport,S===0&&(e.setRenderTargetTextures(v,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(v))}let H=C[S];H===void 0&&(H=new Jt,H.layers.enable(S),H.viewport=new lt,C[S]=H),H.matrix.fromArray(J.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(J.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(j.x,j.y,j.width,j.height),S===0&&(B.matrix.copy(H.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ie===!0&&B.cameras.push(H)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let S=u.getDepthInformation(Me[0]);S&&S.isValid&&S.texture&&m.init(S,s.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let S=0;S<Me.length;S++){let J=Me[S].camera;if(J){let j=d[J];j||(j=new Ar,d[J]=j);let H=u.getCameraImage(J);j.sourceTexture=H}}}}for(let Me=0;Me<R.length;Me++){let Ie=P[Me],Ce=R[Me];Ie!==null&&Ce!==void 0&&Ce.update(Ie,ae,l||o)}Ne&&Ne(ee,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let Ge=new Qc;Ge.setAnimationLoop(qe),this.setAnimationLoop=function(ee){Ne=ee},this.dispose=function(){}}},Ji=new En,Wp=new it;function Gp(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,m5(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,T,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,w,T):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ot&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ot&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),T=w.envMap,v=w.envMapRotation;T&&(m.envMap.value=T,Ji.copy(v),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(Ji)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,w,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ot&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xp(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,T){let v=T.program;n.uniformBlockBinding(w,v)}function l(w,T){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(w,R);let P=e.render.frame;r[w.id]!==P&&(f(w),r[w.id]=P)}function h(w){let T=u();w.__bindingPointIndex=T;let v=i.createBuffer(),R=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let T=s[w.id],v=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let P=0,A=v.length;P<A;P++){let I=Array.isArray(v[P])?v[P]:[v[P]];for(let y=0,M=I.length;y<M;y++){let C=I[y];if(p(C,P,y,R)===!0){let B=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],V=0;for(let q=0;q<z.length;q++){let X=z[q],Y=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,B+V,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,V),V+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,T,v,R){let P=w.value,A=T+"_"+v;if(R[A]===void 0)return typeof P=="number"||typeof P=="boolean"?R[A]=P:R[A]=P.clone(),!0;{let I=R[A];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return R[A]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function g(w){let T=w.uniforms,v=0,R=16;for(let A=0,I=T.length;A<I;A++){let y=Array.isArray(T[A])?T[A]:[T[A]];for(let M=0,C=y.length;M<C;M++){let B=y[M],z=Array.isArray(B.value)?B.value:[B.value];for(let V=0,q=z.length;V<q;V++){let X=z[V],Y=_(X),k=v%R,le=k%Y.boundary,re=k+le;v+=le,re!==0&&R-re<Y.storage&&(v+=R-re),B.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=Y.storage}}}let P=v%R;return P>0&&(v+=R-P),w.__size=v,w.__cache={},this}function _(w){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function m(w){let T=w.target;T.removeEventListener("dispose",m);let v=o.indexOf(T.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var ea=class{constructor(e={}){let{canvas:t=vc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1;this._outputColorSpace=sn;let P=0,A=0,I=null,y=-1,M=null,C=new lt,B=new lt,z=null,V=new Ye(0),q=0,X=t.width,Y=t.height,k=1,le=null,re=null,ve=new lt(0,0,X,Y),De=new lt(0,0,X,Y),Ne=!1,qe=new gn,Ge=!1,ee=!1,ae=new it,Me=new D,Ie=new lt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function et(){return I===null?k:1}let S=n;function J(b,F){return t.getContext(b,F)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",he,!1),S===null){let F="webgl2";if(S=J(F,b),S===null)throw J(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let j,H,W,ge,oe,_e,Oe,Ue,E,x,N,Z,ne,G,we,xe,Re,Ae,U,Q,ce,me,ie,fe;function L(){j=new c1(S),j.init(),me=new kp(S,j),H=new n1(S,j,e,me),W=new Bp(S,j),H.reversedDepthBuffer&&f&&W.buffers.depth.setReversed(!0),ge=new d1(S),oe=new Ep,_e=new zp(S,j,W,oe,H,me,ge),Oe=new s1(v),Ue=new l1(v),E=new _u(S),ie=new e1(S,E),x=new h1(S,E,ge,ie),N=new p1(S,x,E,ge),U=new f1(S,H,_e),xe=new i1(oe),Z=new Tp(v,Oe,Ue,j,H,ie,xe),ne=new Gp(v,oe),G=new Ap,we=new Dp(j),Ae=new Qf(v,Oe,Ue,W,N,p,c),Re=new Fp(v,N,H),fe=new Xp(S,ge,H,W),Q=new t1(S,j,ge),ce=new u1(S,j,ge),ge.programs=Z.programs,v.capabilities=H,v.extensions=j,v.properties=oe,v.renderLists=G,v.shadowMap=Re,v.state=W,v.info=ge}L();let te=new D5(v,S);this.xr=te,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let b=j.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=j.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(b){b!==void 0&&(k=b,this.setSize(X,Y,!1))},this.getSize=function(b){return b.set(X,Y)},this.setSize=function(b,F,K=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,Y=F,t.width=Math.floor(b*k),t.height=Math.floor(F*k),K===!0&&(t.style.width=b+"px",t.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(X*k,Y*k).floor()},this.setDrawingBufferSize=function(b,F,K){X=b,Y=F,k=K,t.width=Math.floor(b*K),t.height=Math.floor(F*K),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,F,K,$){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,F,K,$),W.viewport(C.copy(ve).multiplyScalar(k).round())},this.getScissor=function(b){return b.copy(De)},this.setScissor=function(b,F,K,$){b.isVector4?De.set(b.x,b.y,b.z,b.w):De.set(b,F,K,$),W.scissor(B.copy(De).multiplyScalar(k).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(b){W.setScissorTest(Ne=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){re=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,K=!0){let $=0;if(b){let O=!1;if(I!==null){let ye=I.texture.format;O=ye===Mo||ye===vo||ye===yo}if(O){let ye=I.texture.type,Te=ye===ln||ye===zn||ye===ks||ye===Hs||ye===_o||ye===xo,Le=Ae.getClearColor(),Pe=Ae.getClearAlpha(),We=Le.r,Xe=Le.g,ke=Le.b;Te?(g[0]=We,g[1]=Xe,g[2]=ke,g[3]=Pe,S.clearBufferuiv(S.COLOR,0,g)):(_[0]=We,_[1]=Xe,_[2]=ke,_[3]=Pe,S.clearBufferiv(S.COLOR,0,_))}else $|=S.COLOR_BUFFER_BIT}F&&($|=S.DEPTH_BUFFER_BIT),K&&($|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ae.dispose(),G.dispose(),we.dispose(),oe.dispose(),Oe.dispose(),Ue.dispose(),N.dispose(),ie.dispose(),fe.dispose(),Z.dispose(),te.dispose(),te.removeEventListener("sessionstart",jt),te.removeEventListener("sessionend",Qs),Ln.stop()};function pe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let b=ge.autoReset,F=Re.enabled,K=Re.autoUpdate,$=Re.needsUpdate,O=Re.type;L(),ge.autoReset=b,Re.enabled=F,Re.autoUpdate=K,Re.needsUpdate=$,Re.type=O}function he(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function se(b){let F=b.target;F.removeEventListener("dispose",se),Ee(F)}function Ee(b){Be(b),oe.remove(b)}function Be(b){let F=oe.get(b).programs;F!==void 0&&(F.forEach(function(K){Z.releaseProgram(K)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,K,$,O,ye){F===null&&(F=Ce);let Te=O.isMesh&&O.matrixWorld.determinant()<0,Le=Xh(b,F,K,$,O);W.setMaterial($,Te);let Pe=K.index,We=1;if($.wireframe===!0){if(Pe=x.getWireframeAttribute(K),Pe===void 0)return;We=2}let Xe=K.drawRange,ke=K.attributes.position,Qe=Xe.start*We,at=(Xe.start+Xe.count)*We;ye!==null&&(Qe=Math.max(Qe,ye.start*We),at=Math.min(at,(ye.start+ye.count)*We)),Pe!==null?(Qe=Math.max(Qe,0),at=Math.min(at,Pe.count)):ke!=null&&(Qe=Math.max(Qe,0),at=Math.min(at,ke.count));let bt=at-Qe;if(bt<0||bt===1/0)return;ie.setup(O,$,Le,K,Pe);let ft,ht=Q;if(Pe!==null&&(ft=E.get(Pe),ht=ce,ht.setIndex(ft)),O.isMesh)$.wireframe===!0?(W.setLineWidth($.wireframeLinewidth*et()),ht.setMode(S.LINES)):ht.setMode(S.TRIANGLES);else if(O.isLine){let Ve=$.linewidth;Ve===void 0&&(Ve=1),W.setLineWidth(Ve*et()),O.isLineSegments?ht.setMode(S.LINES):O.isLineLoop?ht.setMode(S.LINE_LOOP):ht.setMode(S.LINE_STRIP)}else O.isPoints?ht.setMode(S.POINTS):O.isSprite&&ht.setMode(S.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))ht.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ve=O._multiDrawStarts,_t=O._multiDrawCounts,nt=O._multiDrawCount,Qt=Pe?E.get(Pe).bytesPerElement:1,rs=oe.get($).currentProgram.getUniforms();for(let en=0;en<nt;en++)rs.setValue(S,"_gl_DrawID",en),ht.render(Ve[en]/Qt,_t[en])}else if(O.isInstancedMesh)ht.renderInstances(Qe,bt,O.count);else if(K.isInstancedBufferGeometry){let Ve=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,_t=Math.min(K.instanceCount,Ve);ht.renderInstances(Qe,bt,_t)}else ht.render(Qe,bt)};function je(b,F,K){b.transparent===!0&&b.side===Ht&&b.forceSinglePass===!1?(b.side=Ot,b.needsUpdate=!0,s0(b,F,K),b.side=rn,b.needsUpdate=!0,s0(b,F,K),b.side=Ht):s0(b,F,K)}this.compile=function(b,F,K=null){K===null&&(K=b),d=we.get(K),d.init(F),T.push(d),K.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),b!==K&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let $=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ye=O.material;if(ye)if(Array.isArray(ye))for(let Te=0;Te<ye.length;Te++){let Le=ye[Te];je(Le,K,O),$.add(Le)}else je(ye,K,O),$.add(ye)}),d=T.pop(),$},this.compileAsync=function(b,F,K=null){let $=this.compile(b,F,K);return new Promise(O=>{function ye(){if($.forEach(function(Te){oe.get(Te).currentProgram.isReady()&&$.delete(Te)}),$.size===0){O(b);return}setTimeout(ye,10)}j.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ze=null;function Mt(b){ze&&ze(b)}function jt(){Ln.stop()}function Qs(){Ln.start()}let Ln=new Qc;Ln.setAnimationLoop(Mt),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(b){ze=b,te.setAnimationLoop(b),b===null?Ln.stop():Ln.start()},te.addEventListener("sessionstart",jt),te.addEventListener("sessionend",Qs),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(F),F=te.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,F,I),d=we.get(b,T.length),d.init(F),T.push(d),ae.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),qe.setFromProjectionMatrix(ae,bn,F.reversedDepth),ee=this.localClippingEnabled,Ge=xe.init(this.clippingPlanes,ee),m=G.get(b,w.length),m.init(),w.push(m),te.enabled===!0&&te.isPresenting===!0){let ye=v.xr.getDepthSensingMesh();ye!==null&&da(ye,F,-1/0,v.sortObjects)}da(b,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(le,re),He=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,He&&Ae.addToRenderList(m,b),this.info.render.frame++,Ge===!0&&xe.beginShadows();let K=d.state.shadowsArray;Re.render(K,b,F),Ge===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,O=m.transmissive;if(d.setupLights(),F.isArrayCamera){let ye=F.cameras;if(O.length>0)for(let Te=0,Le=ye.length;Te<Le;Te++){let Pe=ye[Te];nl($,O,b,Pe)}He&&Ae.render(b);for(let Te=0,Le=ye.length;Te<Le;Te++){let Pe=ye[Te];tl(m,b,Pe,Pe.viewport)}}else O.length>0&&nl($,O,b,F),He&&Ae.render(b),tl(m,b,F);I!==null&&A===0&&(_e.updateMultisampleRenderTarget(I),_e.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(v,b,F),ie.resetDefaultState(),y=-1,M=null,T.pop(),T.length>0?(d=T[T.length-1],Ge===!0&&xe.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function da(b,F,K,$){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||qe.intersectsSprite(b)){$&&Ie.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ae);let Te=N.update(b),Le=b.material;Le.visible&&m.push(b,Te,Le,K,Ie.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||qe.intersectsObject(b))){let Te=N.update(b),Le=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ie.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ie.copy(Te.boundingSphere.center)),Ie.applyMatrix4(b.matrixWorld).applyMatrix4(ae)),Array.isArray(Le)){let Pe=Te.groups;for(let We=0,Xe=Pe.length;We<Xe;We++){let ke=Pe[We],Qe=Le[ke.materialIndex];Qe&&Qe.visible&&m.push(b,Te,Qe,K,Ie.z,ke)}}else Le.visible&&m.push(b,Te,Le,K,Ie.z,null)}}let ye=b.children;for(let Te=0,Le=ye.length;Te<Le;Te++)da(ye[Te],F,K,$)}function tl(b,F,K,$){let O=b.opaque,ye=b.transmissive,Te=b.transparent;d.setupLightsView(K),Ge===!0&&xe.setGlobalState(v.clippingPlanes,K),$&&W.viewport(C.copy($)),O.length>0&&i0(O,F,K),ye.length>0&&i0(ye,F,K),Te.length>0&&i0(Te,F,K),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function nl(b,F,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new mn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Vs:ln,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let ye=d.state.transmissionRenderTarget[$.id],Te=$.viewport||C;ye.setSize(Te.z*v.transmissionResolutionScale,Te.w*v.transmissionResolutionScale);let Le=v.getRenderTarget(),Pe=v.getActiveCubeFace(),We=v.getActiveMipmapLevel();v.setRenderTarget(ye),v.getClearColor(V),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),He&&Ae.render(K);let Xe=v.toneMapping;v.toneMapping=ei;let ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),Ge===!0&&xe.setGlobalState(v.clippingPlanes,$),i0(b,K,$),_e.updateMultisampleRenderTarget(ye),_e.updateRenderTargetMipmap(ye),j.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let at=0,bt=F.length;at<bt;at++){let ft=F[at],ht=ft.object,Ve=ft.geometry,_t=ft.material,nt=ft.group;if(_t.side===Ht&&ht.layers.test($.layers)){let Qt=_t.side;_t.side=Ot,_t.needsUpdate=!0,il(ht,K,$,Ve,_t,nt),_t.side=Qt,_t.needsUpdate=!0,Qe=!0}}Qe===!0&&(_e.updateMultisampleRenderTarget(ye),_e.updateRenderTargetMipmap(ye))}v.setRenderTarget(Le,Pe,We),v.setClearColor(V,q),ke!==void 0&&($.viewport=ke),v.toneMapping=Xe}function i0(b,F,K){let $=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ye=b.length;O<ye;O++){let Te=b[O],Le=Te.object,Pe=Te.geometry,We=Te.group,Xe=Te.material;Xe.allowOverride===!0&&$!==null&&(Xe=$),Le.layers.test(K.layers)&&il(Le,F,K,Pe,Xe,We)}}function il(b,F,K,$,O,ye){b.onBeforeRender(v,F,K,$,O,ye),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(v,F,K,$,b,ye),O.transparent===!0&&O.side===Ht&&O.forceSinglePass===!1?(O.side=Ot,O.needsUpdate=!0,v.renderBufferDirect(K,F,$,O,b,ye),O.side=rn,O.needsUpdate=!0,v.renderBufferDirect(K,F,$,O,b,ye),O.side=Ht):v.renderBufferDirect(K,F,$,O,b,ye),b.onAfterRender(v,F,K,$,O,ye)}function s0(b,F,K){F.isScene!==!0&&(F=Ce);let $=oe.get(b),O=d.state.lights,ye=d.state.shadowsArray,Te=O.state.version,Le=Z.getParameters(b,O.state,ye,F,K),Pe=Z.getProgramCacheKey(Le),We=$.programs;$.environment=b.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(b.isMeshStandardMaterial?Ue:Oe).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,We===void 0&&(b.addEventListener("dispose",se),We=new Map,$.programs=We);let Xe=We.get(Pe);if(Xe!==void 0){if($.currentProgram===Xe&&$.lightsStateVersion===Te)return rl(b,Le),Xe}else Le.uniforms=Z.getUniforms(b),b.onBeforeCompile(Le,v),Xe=Z.acquireProgram(Le,Pe),We.set(Pe,Xe),$.uniforms=Le.uniforms;let ke=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=xe.uniform),rl(b,Le),$.needsLights=qh(b),$.lightsStateVersion=Te,$.needsLights&&(ke.ambientLightColor.value=O.state.ambient,ke.lightProbe.value=O.state.probe,ke.directionalLights.value=O.state.directional,ke.directionalLightShadows.value=O.state.directionalShadow,ke.spotLights.value=O.state.spot,ke.spotLightShadows.value=O.state.spotShadow,ke.rectAreaLights.value=O.state.rectArea,ke.ltc_1.value=O.state.rectAreaLTC1,ke.ltc_2.value=O.state.rectAreaLTC2,ke.pointLights.value=O.state.point,ke.pointLightShadows.value=O.state.pointShadow,ke.hemisphereLights.value=O.state.hemi,ke.directionalShadowMap.value=O.state.directionalShadowMap,ke.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ke.spotShadowMap.value=O.state.spotShadowMap,ke.spotLightMatrix.value=O.state.spotLightMatrix,ke.spotLightMap.value=O.state.spotLightMap,ke.pointShadowMap.value=O.state.pointShadowMap,ke.pointShadowMatrix.value=O.state.pointShadowMatrix),$.currentProgram=Xe,$.uniformsList=null,Xe}function sl(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Ys.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function rl(b,F){let K=oe.get(b);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function Xh(b,F,K,$,O){F.isScene!==!0&&(F=Ce),_e.resetTextureUnits();let ye=F.fog,Te=$.isMeshStandardMaterial?F.environment:null,Le=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ui,Pe=($.isMeshStandardMaterial?Ue:Oe).get($.envMap||Te),We=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Xe=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ke=!!K.morphAttributes.position,Qe=!!K.morphAttributes.normal,at=!!K.morphAttributes.color,bt=ei;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=v.toneMapping);let ft=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ht=ft!==void 0?ft.length:0,Ve=oe.get($),_t=d.state.lights;if(Ge===!0&&(ee===!0||b!==M)){let Xt=b===M&&$.id===y;xe.setState($,b,Xt)}let nt=!1;$.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==_t.state.version||Ve.outputColorSpace!==Le||O.isBatchedMesh&&Ve.batching===!1||!O.isBatchedMesh&&Ve.batching===!0||O.isBatchedMesh&&Ve.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ve.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ve.instancing===!1||!O.isInstancedMesh&&Ve.instancing===!0||O.isSkinnedMesh&&Ve.skinning===!1||!O.isSkinnedMesh&&Ve.skinning===!0||O.isInstancedMesh&&Ve.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ve.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ve.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ve.instancingMorph===!1&&O.morphTexture!==null||Ve.envMap!==Pe||$.fog===!0&&Ve.fog!==ye||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==xe.numPlanes||Ve.numIntersection!==xe.numIntersection)||Ve.vertexAlphas!==We||Ve.vertexTangents!==Xe||Ve.morphTargets!==ke||Ve.morphNormals!==Qe||Ve.morphColors!==at||Ve.toneMapping!==bt||Ve.morphTargetsCount!==ht)&&(nt=!0):(nt=!0,Ve.__version=$.version);let Qt=Ve.currentProgram;nt===!0&&(Qt=s0($,F,O));let rs=!1,en=!1,er=!1,xt=Qt.getUniforms(),hn=Ve.uniforms;if(W.useProgram(Qt.program)&&(rs=!0,en=!0,er=!0),$.id!==y&&(y=$.id,en=!0),rs||M!==b){W.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),xt.setValue(S,"projectionMatrix",b.projectionMatrix),xt.setValue(S,"viewMatrix",b.matrixWorldInverse);let Kt=xt.map.cameraPosition;Kt!==void 0&&Kt.setValue(S,Me.setFromMatrixPosition(b.matrixWorld)),H.logarithmicDepthBuffer&&xt.setValue(S,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xt.setValue(S,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,en=!0,er=!0)}if(O.isSkinnedMesh){xt.setOptional(S,O,"bindMatrix"),xt.setOptional(S,O,"bindMatrixInverse");let Xt=O.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),xt.setValue(S,"boneTexture",Xt.boneTexture,_e))}O.isBatchedMesh&&(xt.setOptional(S,O,"batchingTexture"),xt.setValue(S,"batchingTexture",O._matricesTexture,_e),xt.setOptional(S,O,"batchingIdTexture"),xt.setValue(S,"batchingIdTexture",O._indirectTexture,_e),xt.setOptional(S,O,"batchingColorTexture"),O._colorsTexture!==null&&xt.setValue(S,"batchingColorTexture",O._colorsTexture,_e));let un=K.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&U.update(O,K,Qt),(en||Ve.receiveShadow!==O.receiveShadow)&&(Ve.receiveShadow=O.receiveShadow,xt.setValue(S,"receiveShadow",O.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(hn.envMap.value=Pe,hn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&(hn.envMapIntensity.value=F.environmentIntensity),en&&(xt.setValue(S,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&Yh(hn,er),ye&&$.fog===!0&&ne.refreshFogUniforms(hn,ye),ne.refreshMaterialUniforms(hn,$,k,Y,d.state.transmissionRenderTarget[b.id]),Ys.upload(S,sl(Ve),hn,_e)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ys.upload(S,sl(Ve),hn,_e),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xt.setValue(S,"center",O.center),xt.setValue(S,"modelViewMatrix",O.modelViewMatrix),xt.setValue(S,"normalMatrix",O.normalMatrix),xt.setValue(S,"modelMatrix",O.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Xt=$.uniformsGroups;for(let Kt=0,fa=Xt.length;Kt<fa;Kt++){let Ei=Xt[Kt];fe.update(Ei,Qt),fe.bind(Ei,Qt)}}return Qt}function Yh(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function qh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,F,K){let $=oe.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),oe.get(b.texture).__webglTexture=F,oe.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let K=oe.get(b);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0};let Zh=S.createFramebuffer();this.setRenderTarget=function(b,F=0,K=0){I=b,P=F,A=K;let $=!0,O=null,ye=!1,Te=!1;if(b){let Pe=oe.get(b);if(Pe.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(S.FRAMEBUFFER,null),$=!1;else if(Pe.__webglFramebuffer===void 0)_e.setupRenderTarget(b);else if(Pe.__hasExternalTextures)_e.rebindTextures(b,oe.get(b.texture).__webglTexture,oe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ke=b.depthTexture;if(Pe.__boundDepthTexture!==ke){if(ke!==null&&oe.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(b)}}let We=b.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Te=!0);let Xe=oe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[F])?O=Xe[F][K]:O=Xe[F],ye=!0):b.samples>0&&_e.useMultisampledRTT(b)===!1?O=oe.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?O=Xe[K]:O=Xe,C.copy(b.viewport),B.copy(b.scissor),z=b.scissorTest}else C.copy(ve).multiplyScalar(k).floor(),B.copy(De).multiplyScalar(k).floor(),z=Ne;if(K!==0&&(O=Zh),W.bindFramebuffer(S.FRAMEBUFFER,O)&&$&&W.drawBuffers(b,O),W.viewport(C),W.scissor(B),W.setScissorTest(z),ye){let Pe=oe.get(b.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pe.__webglTexture,K)}else if(Te){let Pe=F;for(let We=0;We<b.textures.length;We++){let Xe=oe.get(b.textures[We]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+We,Xe.__webglTexture,K,Pe)}}else if(b!==null&&K!==0){let Pe=oe.get(b.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Pe.__webglTexture,K)}y=-1},this.readRenderTargetPixels=function(b,F,K,$,O,ye,Te,Le=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe){W.bindFramebuffer(S.FRAMEBUFFER,Pe);try{let We=b.textures[Le],Xe=We.format,ke=We.type;if(!H.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-$&&K>=0&&K<=b.height-O&&(b.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Le),S.readPixels(F,K,$,O,me.convert(Xe),me.convert(ke),ye))}finally{let We=I!==null?oe.get(I).__webglFramebuffer:null;W.bindFramebuffer(S.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(b,F,K,$,O,ye,Te,Le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe)if(F>=0&&F<=b.width-$&&K>=0&&K<=b.height-O){W.bindFramebuffer(S.FRAMEBUFFER,Pe);let We=b.textures[Le],Xe=We.format,ke=We.type;if(!H.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Qe),S.bufferData(S.PIXEL_PACK_BUFFER,ye.byteLength,S.STREAM_READ),b.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Le),S.readPixels(F,K,$,O,me.convert(Xe),me.convert(ke),0);let at=I!==null?oe.get(I).__webglFramebuffer:null;W.bindFramebuffer(S.FRAMEBUFFER,at);let bt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Mc(S,bt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Qe),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,ye),S.deleteBuffer(Qe),S.deleteSync(bt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,K=0){let $=Math.pow(2,-K),O=Math.floor(b.image.width*$),ye=Math.floor(b.image.height*$),Te=F!==null?F.x:0,Le=F!==null?F.y:0;_e.setTexture2D(b,0),S.copyTexSubImage2D(S.TEXTURE_2D,K,0,0,Te,Le,O,ye),W.unbindTexture()};let Kh=S.createFramebuffer(),Jh=S.createFramebuffer();this.copyTextureToTexture=function(b,F,K=null,$=null,O=0,ye=null){ye===null&&(O!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=O,O=0):ye=0);let Te,Le,Pe,We,Xe,ke,Qe,at,bt,ft=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(K!==null)Te=K.max.x-K.min.x,Le=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,We=K.min.x,Xe=K.min.y,ke=K.isBox3?K.min.z:0;else{let un=Math.pow(2,-O);Te=Math.floor(ft.width*un),Le=Math.floor(ft.height*un),b.isDataArrayTexture?Pe=ft.depth:b.isData3DTexture?Pe=Math.floor(ft.depth*un):Pe=1,We=0,Xe=0,ke=0}$!==null?(Qe=$.x,at=$.y,bt=$.z):(Qe=0,at=0,bt=0);let ht=me.convert(F.format),Ve=me.convert(F.type),_t;F.isData3DTexture?(_e.setTexture3D(F,0),_t=S.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(_e.setTexture2DArray(F,0),_t=S.TEXTURE_2D_ARRAY):(_e.setTexture2D(F,0),_t=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,F.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,F.unpackAlignment);let nt=S.getParameter(S.UNPACK_ROW_LENGTH),Qt=S.getParameter(S.UNPACK_IMAGE_HEIGHT),rs=S.getParameter(S.UNPACK_SKIP_PIXELS),en=S.getParameter(S.UNPACK_SKIP_ROWS),er=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,ft.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ft.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,We),S.pixelStorei(S.UNPACK_SKIP_ROWS,Xe),S.pixelStorei(S.UNPACK_SKIP_IMAGES,ke);let xt=b.isDataArrayTexture||b.isData3DTexture,hn=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let un=oe.get(b),Xt=oe.get(F),Kt=oe.get(un.__renderTarget),fa=oe.get(Xt.__renderTarget);W.bindFramebuffer(S.READ_FRAMEBUFFER,Kt.__webglFramebuffer),W.bindFramebuffer(S.DRAW_FRAMEBUFFER,fa.__webglFramebuffer);for(let Ei=0;Ei<Pe;Ei++)xt&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,oe.get(b).__webglTexture,O,ke+Ei),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,oe.get(F).__webglTexture,ye,bt+Ei)),S.blitFramebuffer(We,Xe,Te,Le,Qe,at,Te,Le,S.DEPTH_BUFFER_BIT,S.NEAREST);W.bindFramebuffer(S.READ_FRAMEBUFFER,null),W.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||oe.has(b)){let un=oe.get(b),Xt=oe.get(F);W.bindFramebuffer(S.READ_FRAMEBUFFER,Kh),W.bindFramebuffer(S.DRAW_FRAMEBUFFER,Jh);for(let Kt=0;Kt<Pe;Kt++)xt?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,un.__webglTexture,O,ke+Kt):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,un.__webglTexture,O),hn?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Xt.__webglTexture,ye,bt+Kt):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Xt.__webglTexture,ye),O!==0?S.blitFramebuffer(We,Xe,Te,Le,Qe,at,Te,Le,S.COLOR_BUFFER_BIT,S.NEAREST):hn?S.copyTexSubImage3D(_t,ye,Qe,at,bt+Kt,We,Xe,Te,Le):S.copyTexSubImage2D(_t,ye,Qe,at,We,Xe,Te,Le);W.bindFramebuffer(S.READ_FRAMEBUFFER,null),W.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else hn?b.isDataTexture||b.isData3DTexture?S.texSubImage3D(_t,ye,Qe,at,bt,Te,Le,Pe,ht,Ve,ft.data):F.isCompressedArrayTexture?S.compressedTexSubImage3D(_t,ye,Qe,at,bt,Te,Le,Pe,ht,ft.data):S.texSubImage3D(_t,ye,Qe,at,bt,Te,Le,Pe,ht,Ve,ft):b.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,ye,Qe,at,Te,Le,ht,Ve,ft.data):b.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,ye,Qe,at,ft.width,ft.height,ht,ft.data):S.texSubImage2D(S.TEXTURE_2D,ye,Qe,at,Te,Le,ht,Ve,ft);S.pixelStorei(S.UNPACK_ROW_LENGTH,nt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Qt),S.pixelStorei(S.UNPACK_SKIP_PIXELS,rs),S.pixelStorei(S.UNPACK_SKIP_ROWS,en),S.pixelStorei(S.UNPACK_SKIP_IMAGES,er),ye===0&&F.generateMipmaps&&S.generateMipmap(_t),W.unbindTexture()},this.initRenderTarget=function(b){oe.get(b).__webglFramebuffer===void 0&&_e.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?_e.setTextureCube(b,0):b.isData3DTexture?_e.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?_e.setTexture2DArray(b,0):_e.setTexture2D(b,0),W.unbindTexture()},this.resetState=function(){P=0,A=0,I=null,W.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var sh={type:"change"},F5={type:"start"},oh={type:"end"},na=new Ni,rh=new fn,Yp=Math.cos(70*Cn.DEG2RAD),It=new D,$t=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},N5=1e-6,Zs=class extends kr{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nn.ROTATE,MIDDLE:Nn.DOLLY,RIGHT:Nn.PAN},this.touches={ONE:Fn.ROTATE,TWO:Fn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new pn,this._lastTargetPosition=new D,this._quat=new pn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bs,this._sphericalDelta=new Bs,this._scale=1,this._panOffset=new D,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new D,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Zp.bind(this),this._onPointerDown=qp.bind(this),this._onPointerUp=Kp.bind(this),this._onContextMenu=nm.bind(this),this._onMouseWheel=jp.bind(this),this._onKeyDown=Qp.bind(this),this._onTouchStart=em.bind(this),this._onTouchMove=tm.bind(this),this._onMouseDown=Jp.bind(this),this._onMouseMove=$p.bind(this),this._interceptControlDown=im.bind(this),this._interceptControlUp=sm.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(sh),this.update(),this.state=ct.NONE}update(e=null){let t=this.object.position;It.copy(t).sub(this.target),It.applyQuaternion(this._quat),this._spherical.setFromVector3(It),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=$t:n>Math.PI&&(n-=$t),s<-Math.PI?s+=$t:s>Math.PI&&(s-=$t),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(It.setFromSpherical(this._spherical),It.applyQuaternion(this._quatInverse),t.copy(this.target).add(It),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=It.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=It.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(na.origin.copy(this.object.position),na.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(na.direction))<Yp?this.object.lookAt(this.target):(rh.setFromNormalAndCoplanarPoint(this.object.up,this.target),na.intersectPlane(rh,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>N5||8*(1-this._lastQuaternion.dot(this.object.quaternion))>N5||this._lastTargetPosition.distanceToSquared(this.target)>N5?(this.dispatchEvent(sh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$t/60*this.autoRotateSpeed*e:$t/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){It.setFromMatrixColumn(t,0),It.multiplyScalar(-e),this._panOffset.add(It)}_panUp(e,t){this.screenSpacePanning===!0?It.setFromMatrixColumn(t,1):(It.setFromMatrixColumn(t,0),It.crossVectors(this.object.up,It)),It.multiplyScalar(e),this._panOffset.add(It)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;It.copy(s).sub(this.target);let r=It.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function qp(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Zp(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Kp(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(oh),this.state=ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Jp(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ct.DOLLY;break;case Nn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}break;case Nn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(F5)}function $p(i){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function jp(i){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(i.preventDefault(),this.dispatchEvent(F5),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(oh))}function Qp(i){this.enabled!==!1&&this._handleKeyDown(i)}function em(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ct.TOUCH_ROTATE;break;case Fn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case Fn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ct.TOUCH_DOLLY_PAN;break;case Fn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(F5)}function tm(i){switch(this._trackPointer(i),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ct.NONE}}function nm(i){this.enabled!==!1&&i.preventDefault()}function im(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sm(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Mi={plates:[{node:"PHOTO_FOUR_MIRROR_BOARD",m:[[1,0,0,2250],[0,7549790126404332e-23,1,514.986572265625],[0,-1,7549790126404332e-23,600],[0,0,0,1]],lo:[0,0,-12],hi:[400,600,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575]]},{node:"PHOTO_SPEC_LIFT_BOARD",m:[[7549790126404332e-23,-7549790126404332e-23,-1,1825],[1,-14610056261045272e-31,7549790126404332e-23,878.5],[-716093850883226e-29,-1,7549790126404332e-23,650],[0,0,0,1]],lo:[0,0,-12],hi:[110,220,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200]]},{node:"PUMP_LOW_BOARD",m:[[1,0,0,1137.5],[0,7549790126404332e-23,1,73.73657989501953],[0,-1,7549790126404332e-23,275],[0,0,0,1]],lo:[0,0,-12],hi:[275,275,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[50,25],[50,50],[50,100],[50,125],[50,150],[50,175],[50,200],[50,250],[50,275],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[225,25],[225,50],[225,100],[225,125],[225,150],[225,175],[225,200],[225,250],[225,275],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250]]},{node:"PHOTO_SPEC_BOARD",m:[[1,0,0,1110],[0,1,0,695],[0,0,1,430],[0,0,0,1]],lo:[-120,0,-12],hi:[590,905,0],holes:[[575,25],[550,25],[525,25],[500,25],[475,25],[450,25],[425,25],[400,25],[375,25],[350,25],[325,25],[300,25],[275,25],[250,25],[225,25],[200,25],[175,25],[150,25],[125,25],[100,25],[75,25],[50,25],[25,25],[575,50],[550,50],[525,50],[500,50],[475,50],[450,50],[425,50],[400,50],[375,50],[350,50],[325,50],[300,50],[275,50],[250,50],[225,50],[200,50],[175,50],[150,50],[125,50],[100,50],[75,50],[50,50],[25,50],[575,75],[550,75],[525,75],[500,75],[475,75],[450,75],[425,75],[400,75],[375,75],[350,75],[325,75],[300,75],[275,75],[250,75],[225,75],[200,75],[175,75],[150,75],[125,75],[100,75],[75,75],[50,75],[25,75],[575,100],[550,100],[525,100],[500,100],[475,100],[450,100],[425,100],[400,100],[375,100],[350,100],[325,100],[300,100],[275,100],[250,100],[225,100],[200,100],[175,100],[150,100],[125,100],[100,100],[75,100],[50,100],[25,100],[575,125],[550,125],[525,125],[500,125],[475,125],[450,125],[425,125],[400,125],[375,125],[350,125],[325,125],[300,125],[275,125],[250,125],[225,125],[200,125],[175,125],[150,125],[125,125],[100,125],[75,125],[50,125],[25,125],[575,150],[550,150],[525,150],[500,150],[475,150],[450,150],[425,150],[400,150],[375,150],[350,150],[325,150],[300,150],[275,150],[250,150],[225,150],[200,150],[175,150],[150,150],[125,150],[100,150],[75,150],[50,150],[25,150],[575,175],[550,175],[525,175],[500,175],[475,175],[450,175],[425,175],[400,175],[375,175],[350,175],[325,175],[300,175],[275,175],[250,175],[225,175],[200,175],[175,175],[150,175],[125,175],[100,175],[75,175],[50,175],[25,175],[575,200],[550,200],[525,200],[500,200],[475,200],[450,200],[425,200],[400,200],[375,200],[350,200],[325,200],[300,200],[275,200],[250,200],[225,200],[200,200],[175,200],[150,200],[125,200],[100,200],[75,200],[50,200],[25,200],[575,225],[550,225],[525,225],[500,225],[475,225],[450,225],[425,225],[400,225],[375,225],[350,225],[325,225],[300,225],[275,225],[250,225],[225,225],[200,225],[175,225],[150,225],[125,225],[100,225],[75,225],[50,225],[25,225],[575,250],[550,250],[525,250],[500,250],[475,250],[450,250],[425,250],[400,250],[375,250],[350,250],[325,250],[300,250],[275,250],[250,250],[225,250],[200,250],[175,250],[150,250],[125,250],[100,250],[75,250],[50,250],[25,250],[575,275],[550,275],[525,275],[500,275],[475,275],[450,275],[425,275],[400,275],[375,275],[350,275],[325,275],[300,275],[275,275],[250,275],[225,275],[200,275],[175,275],[150,275],[125,275],[100,275],[75,275],[50,275],[25,275],[575,300],[550,300],[525,300],[500,300],[475,300],[450,300],[425,300],[400,300],[375,300],[350,300],[325,300],[300,300],[275,300],[250,300],[225,300],[200,300],[175,300],[150,300],[125,300],[100,300],[75,300],[50,300],[25,300],[575,325],[550,325],[525,325],[500,325],[475,325],[450,325],[425,325],[400,325],[375,325],[350,325],[325,325],[300,325],[275,325],[250,325],[225,325],[200,325],[175,325],[150,325],[125,325],[100,325],[75,325],[50,325],[25,325],[575,350],[550,350],[525,350],[500,350],[475,350],[450,350],[425,350],[400,350],[375,350],[350,350],[325,350],[300,350],[275,350],[250,350],[225,350],[200,350],[175,350],[150,350],[125,350],[100,350],[75,350],[50,350],[25,350],[575,375],[550,375],[525,375],[500,375],[475,375],[450,375],[425,375],[400,375],[375,375],[350,375],[325,375],[300,375],[275,375],[250,375],[225,375],[200,375],[175,375],[150,375],[125,375],[100,375],[75,375],[50,375],[25,375],[575,400],[550,400],[525,400],[500,400],[475,400],[450,400],[425,400],[400,400],[375,400],[350,400],[325,400],[300,400],[275,400],[250,400],[225,400],[200,400],[175,400],[150,400],[125,400],[100,400],[75,400],[50,400],[25,400],[575,425],[550,425],[525,425],[500,425],[475,425],[450,425],[425,425],[400,425],[375,425],[350,425],[325,425],[300,425],[275,425],[250,425],[225,425],[200,425],[175,425],[150,425],[125,425],[100,425],[75,425],[50,425],[25,425],[575,450],[550,450],[525,450],[500,450],[475,450],[450,450],[425,450],[400,450],[375,450],[350,450],[325,450],[300,450],[275,450],[250,450],[225,450],[200,450],[175,450],[150,450],[125,450],[100,450],[75,450],[50,450],[25,450],[575,475],[550,475],[525,475],[500,475],[475,475],[450,475],[425,475],[400,475],[375,475],[350,475],[325,475],[300,475],[275,475],[250,475],[225,475],[200,475],[175,475],[150,475],[125,475],[100,475],[75,475],[50,475],[25,475],[575,500],[550,500],[525,500],[500,500],[475,500],[450,500],[425,500],[400,500],[375,500],[350,500],[325,500],[300,500],[275,500],[250,500],[225,500],[200,500],[175,500],[150,500],[125,500],[100,500],[75,500],[50,500],[25,500],[575,525],[550,525],[525,525],[500,525],[475,525],[450,525],[425,525],[400,525],[375,525],[350,525],[325,525],[300,525],[275,525],[250,525],[225,525],[200,525],[175,525],[150,525],[125,525],[100,525],[75,525],[50,525],[25,525],[575,550],[550,550],[525,550],[500,550],[475,550],[450,550],[425,550],[400,550],[375,550],[350,550],[325,550],[300,550],[275,550],[250,550],[225,550],[200,550],[175,550],[150,550],[125,550],[100,550],[75,550],[50,550],[25,550],[575,575],[550,575],[525,575],[500,575],[475,575],[450,575],[425,575],[400,575],[375,575],[350,575],[325,575],[300,575],[275,575],[250,575],[225,575],[200,575],[175,575],[150,575],[125,575],[100,575],[75,575],[50,575],[25,575],[575,600],[550,600],[525,600],[500,600],[475,600],[450,600],[425,600],[400,600],[375,600],[350,600],[325,600],[300,600],[275,600],[250,600],[225,600],[200,600],[175,600],[150,600],[125,600],[100,600],[75,600],[50,600],[25,600],[575,625],[550,625],[525,625],[500,625],[475,625],[450,625],[425,625],[400,625],[375,625],[350,625],[325,625],[300,625],[275,625],[250,625],[225,625],[200,625],[175,625],[150,625],[125,625],[100,625],[75,625],[50,625],[25,625],[575,650],[550,650],[525,650],[500,650],[475,650],[450,650],[425,650],[400,650],[375,650],[350,650],[325,650],[300,650],[275,650],[250,650],[225,650],[200,650],[175,650],[150,650],[125,650],[100,650],[75,650],[50,650],[25,650],[0,650],[-25,650],[-50,650],[-75,650],[-100,650],[575,675],[550,675],[525,675],[500,675],[475,675],[450,675],[425,675],[400,675],[375,675],[350,675],[325,675],[300,675],[275,675],[250,675],[225,675],[200,675],[175,675],[150,675],[125,675],[100,675],[75,675],[50,675],[25,675],[0,675],[-25,675],[-50,675],[-75,675],[-100,675],[575,700],[550,700],[525,700],[500,700],[475,700],[450,700],[425,700],[400,700],[375,700],[350,700],[325,700],[300,700],[275,700],[250,700],[225,700],[200,700],[175,700],[150,700],[125,700],[100,700],[75,700],[50,700],[25,700],[0,700],[-25,700],[-50,700],[-75,700],[-100,700],[575,725],[550,725],[525,725],[500,725],[475,725],[450,725],[425,725],[400,725],[375,725],[350,725],[325,725],[300,725],[275,725],[250,725],[225,725],[200,725],[175,725],[150,725],[125,725],[100,725],[75,725],[50,725],[25,725],[0,725],[-25,725],[-50,725],[-75,725],[-100,725],[575,750],[550,750],[525,750],[500,750],[475,750],[450,750],[425,750],[400,750],[375,750],[350,750],[325,750],[300,750],[275,750],[250,750],[225,750],[200,750],[175,750],[150,750],[125,750],[100,750],[75,750],[50,750],[25,750],[0,750],[-25,750],[-50,750],[-75,750],[-100,750],[575,775],[550,775],[525,775],[500,775],[475,775],[450,775],[425,775],[400,775],[375,775],[350,775],[325,775],[300,775],[275,775],[250,775],[225,775],[200,775],[175,775],[150,775],[125,775],[100,775],[75,775],[50,775],[25,775],[0,775],[-25,775],[-50,775],[-75,775],[-100,775],[575,800],[550,800],[525,800],[500,800],[475,800],[450,800],[425,800],[400,800],[375,800],[350,800],[325,800],[300,800],[275,800],[250,800],[225,800],[200,800],[175,800],[150,800],[125,800],[100,800],[75,800],[50,800],[25,800],[0,800],[-25,800],[-50,800],[-75,800],[-100,800],[575,825],[550,825],[525,825],[500,825],[475,825],[450,825],[425,825],[400,825],[375,825],[350,825],[325,825],[300,825],[275,825],[250,825],[225,825],[200,825],[175,825],[150,825],[125,825],[100,825],[75,825],[50,825],[25,825],[0,825],[-25,825],[-50,825],[-75,825],[-100,825],[575,850],[550,850],[525,850],[500,850],[475,850],[450,850],[425,850],[400,850],[375,850],[350,850],[325,850],[300,850],[275,850],[250,850],[225,850],[200,850],[175,850],[150,850],[125,850],[100,850],[75,850],[50,850],[25,850],[0,850],[-25,850],[-50,850],[-75,850],[-100,850],[575,875],[550,875],[525,875],[500,875],[475,875],[450,875],[425,875],[400,875],[375,875],[350,875],[325,875],[300,875],[275,875],[250,875],[225,875],[200,875],[175,875],[150,875],[125,875],[100,875],[75,875],[50,875],[25,875],[0,875],[-25,875],[-50,875],[-75,875],[-100,875],[575,900],[550,900],[525,900],[500,900],[475,900],[450,900],[425,900],[400,900],[375,900],[350,900],[325,900],[300,900],[275,900],[250,900],[225,900],[200,900],[175,900],[150,900],[125,900],[100,900],[75,900],[50,900],[25,900],[0,900],[-25,900],[-50,900],[-75,900],[-100,900]]},{node:"PHOTO_MAIN_BOARD",m:[[1,0,0,1700],[0,1,0,700],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[790,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[675,600],[675,625],[675,650],[675,675],[675,700],[675,725],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[700,600],[700,625],[700,650],[700,675],[700,700],[700,725],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[725,600],[725,625],[725,650],[725,675],[725,700],[725,725],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[750,600],[750,625],[750,650],[750,675],[750,700],[750,725],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[775,600],[775,625],[775,650],[775,675],[775,700],[775,725]]},{node:"NEW_UPPER_EXT_0",m:[[1,0,0,2490],[0,1,0,700],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[35,350,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350]]},{node:"NEW_UPPER_EXT_1",m:[[1,0,0,2490],[0,1,0,1050],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[110,650,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650]]},{node:"NEW_UPPER_EXT_2",m:[[1,0,0,1700],[0,1,0,1440],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[790,260,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250]]},{node:"CW_LIFT_BOARD",m:[[-1,-13512732489415614e-31,-15099580252808664e-23,2325.000244140625],[15099580252808664e-23,-7549790126404332e-23,-1,1860.013671875],[-10048592410634785e-30,-1,7549790126404332e-23,600],[0,0,0,1]],lo:[0,0,-12],hi:[400,600,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575]]},{node:"TABLE_CW_EXT_0",m:[[1,0,0,0],[0,1,0,1480],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[2340,595,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[800,25],[800,50],[800,75],[800,100],[800,125],[800,150],[800,175],[800,200],[800,225],[800,250],[800,275],[800,300],[800,325],[800,350],[800,375],[800,400],[800,425],[800,450],[800,475],[800,500],[800,525],[800,550],[800,575],[825,25],[825,50],[825,75],[825,100],[825,125],[825,150],[825,175],[825,200],[825,225],[825,250],[825,275],[825,300],[825,325],[825,350],[825,375],[825,400],[825,425],[825,450],[825,475],[825,500],[825,525],[825,550],[825,575],[850,25],[850,50],[850,75],[850,100],[850,125],[850,150],[850,175],[850,200],[850,225],[850,250],[850,275],[850,300],[850,325],[850,350],[850,375],[850,400],[850,425],[850,450],[850,475],[850,500],[850,525],[850,550],[850,575],[875,25],[875,50],[875,75],[875,100],[875,125],[875,150],[875,175],[875,200],[875,225],[875,250],[875,275],[875,300],[875,325],[875,350],[875,375],[875,400],[875,425],[875,450],[875,475],[875,500],[875,525],[875,550],[875,575],[900,25],[900,50],[900,75],[900,100],[900,125],[900,150],[900,175],[900,200],[900,225],[900,250],[900,275],[900,300],[900,325],[900,350],[900,375],[900,400],[900,425],[900,450],[900,475],[900,500],[900,525],[900,550],[900,575],[925,25],[925,50],[925,75],[925,100],[925,125],[925,150],[925,175],[925,200],[925,225],[925,250],[925,275],[925,300],[925,325],[925,350],[925,375],[925,400],[925,425],[925,450],[925,475],[925,500],[925,525],[925,550],[925,575],[950,25],[950,50],[950,75],[950,100],[950,125],[950,150],[950,175],[950,200],[950,225],[950,250],[950,275],[950,300],[950,325],[950,350],[950,375],[950,400],[950,425],[950,450],[950,475],[950,500],[950,525],[950,550],[950,575],[975,25],[975,50],[975,75],[975,100],[975,125],[975,150],[975,175],[975,200],[975,225],[975,250],[975,275],[975,300],[975,325],[975,350],[975,375],[975,400],[975,425],[975,450],[975,475],[975,500],[975,525],[975,550],[975,575],[1e3,25],[1e3,50],[1e3,75],[1e3,100],[1e3,125],[1e3,150],[1e3,175],[1e3,200],[1e3,225],[1e3,250],[1e3,275],[1e3,300],[1e3,325],[1e3,350],[1e3,375],[1e3,400],[1e3,425],[1e3,450],[1e3,475],[1e3,500],[1e3,525],[1e3,550],[1e3,575],[1025,25],[1025,50],[1025,75],[1025,100],[1025,125],[1025,150],[1025,175],[1025,200],[1025,225],[1025,250],[1025,275],[1025,300],[1025,325],[1025,350],[1025,375],[1025,400],[1025,425],[1025,450],[1025,475],[1025,500],[1025,525],[1025,550],[1025,575],[1050,25],[1050,50],[1050,75],[1050,100],[1050,125],[1050,150],[1050,175],[1050,200],[1050,225],[1050,250],[1050,275],[1050,300],[1050,325],[1050,350],[1050,375],[1050,400],[1050,425],[1050,450],[1050,475],[1050,500],[1050,525],[1050,550],[1050,575],[1075,25],[1075,50],[1075,75],[1075,100],[1075,125],[1075,150],[1075,175],[1075,200],[1075,225],[1075,250],[1075,275],[1075,300],[1075,325],[1075,350],[1075,375],[1075,400],[1075,425],[1075,450],[1075,475],[1075,500],[1075,525],[1075,550],[1075,575],[1100,25],[1100,50],[1100,75],[1100,100],[1100,125],[1100,150],[1100,175],[1100,200],[1100,225],[1100,250],[1100,275],[1100,300],[1100,325],[1100,350],[1100,375],[1100,400],[1100,425],[1100,450],[1100,475],[1100,500],[1100,525],[1100,550],[1100,575],[1125,25],[1125,50],[1125,75],[1125,100],[1125,125],[1125,150],[1125,175],[1125,200],[1125,225],[1125,250],[1125,275],[1125,300],[1125,325],[1125,350],[1125,375],[1125,400],[1125,425],[1125,450],[1125,475],[1125,500],[1125,525],[1125,550],[1125,575],[1150,25],[1150,50],[1150,75],[1150,100],[1150,125],[1150,150],[1150,175],[1150,200],[1150,225],[1150,250],[1150,275],[1150,300],[1150,325],[1150,350],[1150,375],[1150,400],[1150,425],[1150,450],[1150,475],[1150,500],[1150,525],[1150,550],[1150,575],[1175,25],[1175,50],[1175,75],[1175,100],[1175,125],[1175,150],[1175,175],[1175,200],[1175,225],[1175,250],[1175,275],[1175,300],[1175,325],[1175,350],[1175,375],[1175,400],[1175,425],[1175,450],[1175,475],[1175,500],[1175,525],[1175,550],[1175,575],[1200,25],[1200,50],[1200,75],[1200,100],[1200,125],[1200,150],[1200,175],[1200,200],[1200,225],[1200,250],[1200,275],[1200,300],[1200,325],[1200,350],[1200,375],[1200,400],[1200,425],[1200,450],[1200,475],[1200,500],[1200,525],[1200,550],[1200,575],[1225,25],[1225,50],[1225,75],[1225,100],[1225,125],[1225,150],[1225,175],[1225,200],[1225,225],[1225,250],[1225,275],[1225,300],[1225,325],[1225,350],[1225,375],[1225,400],[1225,425],[1225,450],[1225,475],[1225,500],[1225,525],[1225,550],[1225,575],[1250,25],[1250,50],[1250,75],[1250,100],[1250,125],[1250,150],[1250,175],[1250,200],[1250,225],[1250,250],[1250,275],[1250,300],[1250,325],[1250,350],[1250,375],[1250,400],[1250,425],[1250,450],[1250,475],[1250,500],[1250,525],[1250,550],[1250,575],[1275,25],[1275,50],[1275,75],[1275,100],[1275,125],[1275,150],[1275,175],[1275,200],[1275,225],[1275,250],[1275,275],[1275,300],[1275,325],[1275,350],[1275,375],[1275,400],[1275,425],[1275,450],[1275,475],[1275,500],[1275,525],[1275,550],[1275,575],[1300,25],[1300,50],[1300,75],[1300,100],[1300,125],[1300,150],[1300,175],[1300,200],[1300,225],[1300,250],[1300,275],[1300,300],[1300,325],[1300,350],[1300,375],[1300,400],[1300,425],[1300,450],[1300,475],[1300,500],[1300,525],[1300,550],[1300,575],[1325,25],[1325,50],[1325,75],[1325,100],[1325,125],[1325,150],[1325,175],[1325,200],[1325,225],[1325,250],[1325,275],[1325,300],[1325,325],[1325,350],[1325,375],[1325,400],[1325,425],[1325,450],[1325,475],[1325,500],[1325,525],[1325,550],[1325,575],[1350,25],[1350,50],[1350,75],[1350,100],[1350,125],[1350,150],[1350,175],[1350,200],[1350,225],[1350,250],[1350,275],[1350,300],[1350,325],[1350,350],[1350,375],[1350,400],[1350,425],[1350,450],[1350,475],[1350,500],[1350,525],[1350,550],[1350,575],[1375,25],[1375,50],[1375,75],[1375,100],[1375,125],[1375,150],[1375,175],[1375,200],[1375,225],[1375,250],[1375,275],[1375,300],[1375,325],[1375,350],[1375,375],[1375,400],[1375,425],[1375,450],[1375,475],[1375,500],[1375,525],[1375,550],[1375,575],[1400,25],[1400,50],[1400,75],[1400,100],[1400,125],[1400,150],[1400,175],[1400,200],[1400,225],[1400,250],[1400,275],[1400,300],[1400,325],[1400,350],[1400,375],[1400,400],[1400,425],[1400,450],[1400,475],[1400,500],[1400,525],[1400,550],[1400,575],[1425,25],[1425,50],[1425,75],[1425,100],[1425,125],[1425,150],[1425,175],[1425,200],[1425,225],[1425,250],[1425,275],[1425,300],[1425,325],[1425,350],[1425,375],[1425,400],[1425,425],[1425,450],[1425,475],[1425,500],[1425,525],[1425,550],[1425,575],[1450,25],[1450,50],[1450,75],[1450,100],[1450,125],[1450,150],[1450,175],[1450,200],[1450,225],[1450,250],[1450,275],[1450,300],[1450,325],[1450,350],[1450,375],[1450,400],[1450,425],[1450,450],[1450,475],[1450,500],[1450,525],[1450,550],[1450,575],[1475,25],[1475,50],[1475,75],[1475,100],[1475,125],[1475,150],[1475,175],[1475,200],[1475,225],[1475,250],[1475,275],[1475,300],[1475,325],[1475,350],[1475,375],[1475,400],[1475,425],[1475,450],[1475,475],[1475,500],[1475,525],[1475,550],[1475,575],[1500,25],[1500,50],[1500,75],[1500,100],[1500,125],[1500,150],[1500,175],[1500,200],[1500,225],[1500,250],[1500,275],[1500,300],[1500,325],[1500,350],[1500,375],[1500,400],[1500,425],[1500,450],[1500,475],[1500,500],[1500,525],[1500,550],[1500,575],[1525,25],[1525,50],[1525,75],[1525,100],[1525,125],[1525,150],[1525,175],[1525,200],[1525,225],[1525,250],[1525,275],[1525,300],[1525,325],[1525,350],[1525,375],[1525,400],[1525,425],[1525,450],[1525,475],[1525,500],[1525,525],[1525,550],[1525,575],[1550,25],[1550,50],[1550,75],[1550,100],[1550,125],[1550,150],[1550,175],[1550,200],[1550,225],[1550,250],[1550,275],[1550,300],[1550,325],[1550,350],[1550,375],[1550,400],[1550,425],[1550,450],[1550,475],[1550,500],[1550,525],[1550,550],[1550,575],[1575,25],[1575,50],[1575,75],[1575,100],[1575,125],[1575,150],[1575,175],[1575,200],[1575,225],[1575,250],[1575,275],[1575,300],[1575,325],[1575,350],[1575,375],[1575,400],[1575,425],[1575,450],[1575,475],[1575,500],[1575,525],[1575,550],[1575,575],[1600,25],[1600,50],[1600,75],[1600,100],[1600,125],[1600,150],[1600,175],[1600,200],[1600,225],[1600,250],[1600,275],[1600,300],[1600,325],[1600,350],[1600,375],[1600,400],[1600,425],[1600,450],[1600,475],[1600,500],[1600,525],[1600,550],[1600,575],[1625,25],[1625,50],[1625,75],[1625,100],[1625,125],[1625,150],[1625,175],[1625,200],[1625,225],[1625,250],[1625,275],[1625,300],[1625,325],[1625,350],[1625,375],[1625,400],[1625,425],[1625,450],[1625,475],[1625,500],[1625,525],[1625,550],[1625,575],[1650,25],[1650,50],[1650,75],[1650,100],[1650,125],[1650,150],[1650,175],[1650,200],[1650,225],[1650,250],[1650,275],[1650,300],[1650,325],[1650,350],[1650,375],[1650,400],[1650,425],[1650,450],[1650,475],[1650,500],[1650,525],[1650,550],[1650,575],[1675,25],[1675,50],[1675,75],[1675,100],[1675,125],[1675,150],[1675,175],[1675,200],[1675,225],[1675,250],[1675,275],[1675,300],[1675,325],[1675,350],[1675,375],[1675,400],[1675,425],[1675,450],[1675,475],[1675,500],[1675,525],[1675,550],[1675,575],[1700,25],[1700,50],[1700,75],[1700,100],[1700,125],[1700,150],[1700,175],[1700,200],[1700,225],[1700,250],[1700,275],[1700,300],[1700,325],[1700,350],[1700,375],[1700,400],[1700,425],[1700,450],[1700,475],[1700,500],[1700,525],[1700,550],[1700,575],[1725,25],[1725,50],[1725,75],[1725,100],[1725,125],[1725,150],[1725,175],[1725,200],[1725,225],[1725,250],[1725,275],[1725,300],[1725,325],[1725,350],[1725,375],[1725,400],[1725,425],[1725,450],[1725,475],[1725,500],[1725,525],[1725,550],[1725,575],[1750,25],[1750,50],[1750,75],[1750,100],[1750,125],[1750,150],[1750,175],[1750,200],[1750,225],[1750,250],[1750,275],[1750,300],[1750,325],[1750,350],[1750,375],[1750,400],[1750,425],[1750,450],[1750,475],[1750,500],[1750,525],[1750,550],[1750,575],[1775,25],[1775,50],[1775,75],[1775,100],[1775,125],[1775,150],[1775,175],[1775,200],[1775,225],[1775,250],[1775,275],[1775,300],[1775,325],[1775,350],[1775,375],[1775,400],[1775,425],[1775,450],[1775,475],[1775,500],[1775,525],[1775,550],[1775,575],[1800,25],[1800,50],[1800,75],[1800,100],[1800,125],[1800,150],[1800,175],[1800,200],[1800,225],[1800,250],[1800,275],[1800,300],[1800,325],[1800,350],[1800,375],[1800,400],[1800,425],[1800,450],[1800,475],[1800,500],[1800,525],[1800,550],[1800,575],[1825,25],[1825,50],[1825,75],[1825,100],[1825,125],[1825,150],[1825,175],[1825,200],[1825,225],[1825,250],[1825,275],[1825,300],[1825,325],[1825,350],[1825,375],[1825,400],[1825,425],[1825,450],[1825,475],[1825,500],[1825,525],[1825,550],[1825,575],[1850,25],[1850,50],[1850,75],[1850,100],[1850,125],[1850,150],[1850,175],[1850,200],[1850,225],[1850,250],[1850,275],[1850,300],[1850,325],[1850,350],[1850,375],[1850,400],[1850,425],[1850,450],[1850,475],[1850,500],[1850,525],[1850,550],[1850,575],[1875,25],[1875,50],[1875,75],[1875,100],[1875,125],[1875,150],[1875,175],[1875,200],[1875,225],[1875,250],[1875,275],[1875,300],[1875,325],[1875,350],[1875,375],[1875,400],[1875,425],[1875,450],[1875,475],[1875,500],[1875,525],[1875,550],[1875,575],[1900,25],[1900,50],[1900,75],[1900,100],[1900,125],[1900,150],[1900,175],[1900,200],[1900,225],[1900,250],[1900,275],[1900,300],[1900,325],[1900,350],[1900,375],[1900,400],[1900,425],[1900,450],[1900,475],[1900,500],[1900,525],[1900,550],[1900,575],[1925,25],[1925,50],[1925,75],[1925,100],[1925,125],[1925,150],[1925,175],[1925,200],[1925,225],[1925,250],[1925,275],[1925,300],[1925,325],[1925,350],[1925,375],[1925,400],[1925,425],[1925,450],[1925,475],[1925,500],[1925,525],[1925,550],[1925,575],[1950,25],[1950,50],[1950,75],[1950,100],[1950,125],[1950,150],[1950,175],[1950,200],[1950,225],[1950,250],[1950,275],[1950,300],[1950,325],[1950,350],[1950,375],[1950,400],[1950,425],[1950,450],[1950,475],[1950,500],[1950,525],[1950,550],[1950,575],[1975,25],[1975,50],[1975,75],[1975,100],[1975,125],[1975,150],[1975,175],[1975,200],[1975,225],[1975,250],[1975,275],[1975,300],[1975,325],[1975,350],[1975,375],[1975,400],[1975,425],[1975,450],[1975,475],[1975,500],[1975,525],[1975,550],[1975,575],[2e3,25],[2e3,50],[2e3,75],[2e3,100],[2e3,125],[2e3,150],[2e3,175],[2e3,200],[2e3,225],[2e3,250],[2e3,275],[2e3,300],[2e3,325],[2e3,350],[2e3,375],[2e3,400],[2e3,425],[2e3,450],[2e3,475],[2e3,500],[2e3,525],[2e3,550],[2e3,575],[2025,25],[2025,50],[2025,75],[2025,100],[2025,125],[2025,150],[2025,175],[2025,200],[2025,225],[2025,250],[2025,275],[2025,300],[2025,325],[2025,350],[2025,375],[2025,400],[2025,425],[2025,450],[2025,475],[2025,500],[2025,525],[2025,550],[2025,575],[2050,25],[2050,50],[2050,75],[2050,100],[2050,125],[2050,150],[2050,175],[2050,200],[2050,225],[2050,250],[2050,275],[2050,300],[2050,325],[2050,350],[2050,375],[2050,400],[2050,425],[2050,450],[2050,475],[2050,500],[2050,525],[2050,550],[2050,575],[2075,25],[2075,50],[2075,75],[2075,100],[2075,125],[2075,150],[2075,175],[2075,200],[2075,225],[2075,250],[2075,275],[2075,300],[2075,325],[2075,350],[2075,375],[2075,400],[2075,425],[2075,450],[2075,475],[2075,500],[2075,525],[2075,550],[2075,575],[2100,25],[2100,50],[2100,75],[2100,100],[2100,125],[2100,150],[2100,175],[2100,200],[2100,225],[2100,250],[2100,275],[2100,300],[2100,325],[2100,350],[2100,375],[2100,400],[2100,425],[2100,450],[2100,475],[2100,500],[2100,525],[2100,550],[2100,575],[2125,25],[2125,50],[2125,75],[2125,100],[2125,125],[2125,150],[2125,175],[2125,200],[2125,225],[2125,250],[2125,275],[2125,300],[2125,325],[2125,350],[2125,375],[2125,400],[2125,425],[2125,450],[2125,475],[2125,500],[2125,525],[2125,550],[2125,575],[2150,25],[2150,50],[2150,75],[2150,100],[2150,125],[2150,150],[2150,175],[2150,200],[2150,225],[2150,250],[2150,275],[2150,300],[2150,325],[2150,350],[2150,375],[2150,400],[2150,425],[2150,450],[2150,475],[2150,500],[2150,525],[2150,550],[2150,575],[2175,25],[2175,50],[2175,75],[2175,100],[2175,125],[2175,150],[2175,175],[2175,200],[2175,225],[2175,250],[2175,275],[2175,300],[2175,325],[2175,350],[2175,375],[2175,400],[2175,425],[2175,450],[2175,475],[2175,500],[2175,525],[2175,550],[2175,575],[2200,25],[2200,50],[2200,75],[2200,100],[2200,125],[2200,150],[2200,175],[2200,200],[2200,225],[2200,250],[2200,275],[2200,300],[2200,325],[2200,350],[2200,375],[2200,400],[2200,425],[2200,450],[2200,475],[2200,500],[2200,525],[2200,550],[2200,575],[2225,25],[2225,50],[2225,75],[2225,100],[2225,125],[2225,150],[2225,175],[2225,200],[2225,225],[2225,250],[2225,275],[2225,300],[2225,325],[2225,350],[2225,375],[2225,400],[2225,425],[2225,450],[2225,475],[2225,500],[2225,525],[2225,550],[2225,575],[2250,25],[2250,50],[2250,75],[2250,100],[2250,125],[2250,150],[2250,175],[2250,200],[2250,225],[2250,250],[2250,275],[2250,300],[2250,325],[2250,350],[2250,375],[2250,400],[2250,425],[2250,450],[2250,475],[2250,500],[2250,525],[2250,550],[2250,575],[2275,25],[2275,50],[2275,75],[2275,100],[2275,125],[2275,150],[2275,175],[2275,200],[2275,225],[2275,250],[2275,275],[2275,300],[2275,325],[2275,350],[2275,375],[2275,400],[2275,425],[2275,450],[2275,475],[2275,500],[2275,525],[2275,550],[2275,575],[2300,25],[2300,50],[2300,75],[2300,100],[2300,125],[2300,150],[2300,175],[2300,200],[2300,225],[2300,250],[2300,275],[2300,300],[2300,325],[2300,350],[2300,375],[2300,400],[2300,425],[2300,450],[2300,475],[2300,500],[2300,525],[2300,550],[2300,575],[2325,25],[2325,50],[2325,75],[2325,100],[2325,125],[2325,150],[2325,175],[2325,200],[2325,225],[2325,250],[2325,275],[2325,300],[2325,325],[2325,350],[2325,375],[2325,400],[2325,425],[2325,450],[2325,475],[2325,500],[2325,525],[2325,550],[2325,575]]},{node:"TABLE_CW_EXT_1",m:[[1,0,0,2340],[0,1,0,1480],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[660,595,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575]]},{node:"CRYO_EXT",m:[[1,0,0,2525],[0,1,0,600],[0,0,1,430],[0,0,0,1]],lo:[0,0,-12],hi:[470,445,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425]]},{node:"TABLE",m:[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[2340,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[675,600],[675,625],[675,650],[675,675],[675,700],[675,725],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[700,600],[700,625],[700,650],[700,675],[700,700],[700,725],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[725,600],[725,625],[725,650],[725,675],[725,700],[725,725],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[750,600],[750,625],[750,650],[750,675],[750,700],[750,725],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[775,600],[775,625],[775,650],[775,675],[775,700],[775,725],[800,25],[800,50],[800,75],[800,100],[800,125],[800,150],[800,175],[800,200],[800,225],[800,250],[800,275],[800,300],[800,325],[800,350],[800,375],[800,400],[800,425],[800,450],[800,475],[800,500],[800,525],[800,550],[800,575],[800,600],[800,625],[800,650],[800,675],[800,700],[800,725],[825,25],[825,50],[825,75],[825,100],[825,125],[825,150],[825,175],[825,200],[825,225],[825,250],[825,275],[825,300],[825,325],[825,350],[825,375],[825,400],[825,425],[825,450],[825,475],[825,500],[825,525],[825,550],[825,575],[825,600],[825,625],[825,650],[825,675],[825,700],[825,725],[850,25],[850,50],[850,75],[850,100],[850,125],[850,150],[850,175],[850,200],[850,225],[850,250],[850,275],[850,300],[850,325],[850,350],[850,375],[850,400],[850,425],[850,450],[850,475],[850,500],[850,525],[850,550],[850,575],[850,600],[850,625],[850,650],[850,675],[850,700],[850,725],[875,25],[875,50],[875,75],[875,100],[875,125],[875,150],[875,175],[875,200],[875,225],[875,250],[875,275],[875,300],[875,325],[875,350],[875,375],[875,400],[875,425],[875,450],[875,475],[875,500],[875,525],[875,550],[875,575],[875,600],[875,625],[875,650],[875,675],[875,700],[875,725],[900,25],[900,50],[900,75],[900,100],[900,125],[900,150],[900,175],[900,200],[900,225],[900,250],[900,275],[900,300],[900,325],[900,350],[900,375],[900,400],[900,425],[900,450],[900,475],[900,500],[900,525],[900,550],[900,575],[900,600],[900,625],[900,650],[900,675],[900,700],[900,725],[925,25],[925,50],[925,75],[925,100],[925,125],[925,150],[925,175],[925,200],[925,225],[925,250],[925,275],[925,300],[925,325],[925,350],[925,375],[925,400],[925,425],[925,450],[925,475],[925,500],[925,525],[925,550],[925,575],[925,600],[925,625],[925,650],[925,675],[925,700],[925,725],[950,25],[950,50],[950,75],[950,100],[950,125],[950,150],[950,175],[950,200],[950,225],[950,250],[950,275],[950,300],[950,325],[950,350],[950,375],[950,400],[950,425],[950,450],[950,475],[950,500],[950,525],[950,550],[950,575],[950,600],[950,625],[950,650],[950,675],[950,700],[950,725],[975,25],[975,50],[975,75],[975,100],[975,125],[975,150],[975,175],[975,200],[975,225],[975,250],[975,275],[975,300],[975,325],[975,350],[975,375],[975,400],[975,425],[975,450],[975,475],[975,500],[975,525],[975,550],[975,575],[975,600],[975,625],[975,650],[975,675],[975,700],[975,725],[1e3,25],[1e3,50],[1e3,75],[1e3,100],[1e3,125],[1e3,150],[1e3,175],[1e3,200],[1e3,225],[1e3,250],[1e3,275],[1e3,300],[1e3,325],[1e3,350],[1e3,375],[1e3,400],[1e3,425],[1e3,450],[1e3,475],[1e3,500],[1e3,525],[1e3,550],[1e3,575],[1e3,600],[1e3,625],[1e3,650],[1e3,675],[1e3,700],[1e3,725],[1025,25],[1025,50],[1025,75],[1025,100],[1025,125],[1025,150],[1025,175],[1025,200],[1025,225],[1025,250],[1025,275],[1025,300],[1025,325],[1025,350],[1025,375],[1025,400],[1025,425],[1025,450],[1025,475],[1025,500],[1025,525],[1025,550],[1025,575],[1025,600],[1025,625],[1025,650],[1025,675],[1025,700],[1025,725],[1050,25],[1050,50],[1050,75],[1050,100],[1050,125],[1050,150],[1050,175],[1050,200],[1050,225],[1050,250],[1050,275],[1050,300],[1050,325],[1050,350],[1050,375],[1050,400],[1050,425],[1050,450],[1050,475],[1050,500],[1050,525],[1050,550],[1050,575],[1050,600],[1050,625],[1050,650],[1050,675],[1050,700],[1050,725],[1075,25],[1075,50],[1075,75],[1075,100],[1075,125],[1075,150],[1075,175],[1075,200],[1075,225],[1075,250],[1075,275],[1075,300],[1075,325],[1075,350],[1075,375],[1075,400],[1075,425],[1075,450],[1075,475],[1075,500],[1075,525],[1075,550],[1075,575],[1075,600],[1075,625],[1075,650],[1075,675],[1075,700],[1075,725],[1100,25],[1100,50],[1100,75],[1100,100],[1100,125],[1100,150],[1100,175],[1100,200],[1100,225],[1100,250],[1100,275],[1100,300],[1100,325],[1100,350],[1100,375],[1100,400],[1100,425],[1100,450],[1100,475],[1100,500],[1100,525],[1100,550],[1100,575],[1100,600],[1100,625],[1100,650],[1100,675],[1100,700],[1100,725],[1125,25],[1125,50],[1125,75],[1125,100],[1125,125],[1125,150],[1125,175],[1125,200],[1125,225],[1125,250],[1125,275],[1125,300],[1125,325],[1125,350],[1125,375],[1125,400],[1125,425],[1125,450],[1125,475],[1125,500],[1125,525],[1125,550],[1125,575],[1125,600],[1125,625],[1125,650],[1125,675],[1125,700],[1125,725],[1150,25],[1150,50],[1150,75],[1150,100],[1150,125],[1150,150],[1150,175],[1150,200],[1150,225],[1150,250],[1150,275],[1150,300],[1150,325],[1150,350],[1150,375],[1150,400],[1150,425],[1150,450],[1150,475],[1150,500],[1150,525],[1150,550],[1150,575],[1150,600],[1150,625],[1150,650],[1150,675],[1150,700],[1150,725],[1175,25],[1175,50],[1175,75],[1175,100],[1175,125],[1175,150],[1175,175],[1175,200],[1175,225],[1175,250],[1175,275],[1175,300],[1175,325],[1175,350],[1175,375],[1175,400],[1175,425],[1175,450],[1175,475],[1175,500],[1175,525],[1175,550],[1175,575],[1175,600],[1175,625],[1175,650],[1175,675],[1175,700],[1175,725],[1200,25],[1200,50],[1200,75],[1200,100],[1200,125],[1200,150],[1200,175],[1200,200],[1200,225],[1200,250],[1200,275],[1200,300],[1200,325],[1200,350],[1200,375],[1200,400],[1200,425],[1200,450],[1200,475],[1200,500],[1200,525],[1200,550],[1200,575],[1200,600],[1200,625],[1200,650],[1200,675],[1200,700],[1200,725],[1225,25],[1225,50],[1225,75],[1225,100],[1225,125],[1225,150],[1225,175],[1225,200],[1225,225],[1225,250],[1225,275],[1225,300],[1225,325],[1225,350],[1225,375],[1225,400],[1225,425],[1225,450],[1225,475],[1225,500],[1225,525],[1225,550],[1225,575],[1225,600],[1225,625],[1225,650],[1225,675],[1225,700],[1225,725],[1250,25],[1250,50],[1250,75],[1250,100],[1250,125],[1250,150],[1250,175],[1250,200],[1250,225],[1250,250],[1250,275],[1250,300],[1250,325],[1250,350],[1250,375],[1250,400],[1250,425],[1250,450],[1250,475],[1250,500],[1250,525],[1250,550],[1250,575],[1250,600],[1250,625],[1250,650],[1250,675],[1250,700],[1250,725],[1275,25],[1275,50],[1275,75],[1275,100],[1275,125],[1275,150],[1275,175],[1275,200],[1275,225],[1275,250],[1275,275],[1275,300],[1275,325],[1275,350],[1275,375],[1275,400],[1275,425],[1275,450],[1275,475],[1275,500],[1275,525],[1275,550],[1275,575],[1275,600],[1275,625],[1275,650],[1275,675],[1275,700],[1275,725],[1300,25],[1300,50],[1300,75],[1300,100],[1300,125],[1300,150],[1300,175],[1300,200],[1300,225],[1300,250],[1300,275],[1300,300],[1300,325],[1300,350],[1300,375],[1300,400],[1300,425],[1300,450],[1300,475],[1300,500],[1300,525],[1300,550],[1300,575],[1300,600],[1300,625],[1300,650],[1300,675],[1300,700],[1300,725],[1325,25],[1325,50],[1325,75],[1325,100],[1325,125],[1325,150],[1325,175],[1325,200],[1325,225],[1325,250],[1325,275],[1325,300],[1325,325],[1325,350],[1325,375],[1325,400],[1325,425],[1325,450],[1325,475],[1325,500],[1325,525],[1325,550],[1325,575],[1325,600],[1325,625],[1325,650],[1325,675],[1325,700],[1325,725],[1350,25],[1350,50],[1350,75],[1350,100],[1350,125],[1350,150],[1350,175],[1350,200],[1350,225],[1350,250],[1350,275],[1350,300],[1350,325],[1350,350],[1350,375],[1350,400],[1350,425],[1350,450],[1350,475],[1350,500],[1350,525],[1350,550],[1350,575],[1350,600],[1350,625],[1350,650],[1350,675],[1350,700],[1350,725],[1375,25],[1375,50],[1375,75],[1375,100],[1375,125],[1375,150],[1375,175],[1375,200],[1375,225],[1375,250],[1375,275],[1375,300],[1375,325],[1375,350],[1375,375],[1375,400],[1375,425],[1375,450],[1375,475],[1375,500],[1375,525],[1375,550],[1375,575],[1375,600],[1375,625],[1375,650],[1375,675],[1375,700],[1375,725],[1400,25],[1400,50],[1400,75],[1400,100],[1400,125],[1400,150],[1400,175],[1400,200],[1400,225],[1400,250],[1400,275],[1400,300],[1400,325],[1400,350],[1400,375],[1400,400],[1400,425],[1400,450],[1400,475],[1400,500],[1400,525],[1400,550],[1400,575],[1400,600],[1400,625],[1400,650],[1400,675],[1400,700],[1400,725],[1425,25],[1425,50],[1425,75],[1425,100],[1425,125],[1425,150],[1425,175],[1425,200],[1425,225],[1425,250],[1425,275],[1425,300],[1425,325],[1425,350],[1425,375],[1425,400],[1425,425],[1425,450],[1425,475],[1425,500],[1425,525],[1425,550],[1425,575],[1425,600],[1425,625],[1425,650],[1425,675],[1425,700],[1425,725],[1450,25],[1450,50],[1450,75],[1450,100],[1450,125],[1450,150],[1450,175],[1450,200],[1450,225],[1450,250],[1450,275],[1450,300],[1450,325],[1450,350],[1450,375],[1450,400],[1450,425],[1450,450],[1450,475],[1450,500],[1450,525],[1450,550],[1450,575],[1450,600],[1450,625],[1450,650],[1450,675],[1450,700],[1450,725],[1475,25],[1475,50],[1475,75],[1475,100],[1475,125],[1475,150],[1475,175],[1475,200],[1475,225],[1475,250],[1475,275],[1475,300],[1475,325],[1475,350],[1475,375],[1475,400],[1475,425],[1475,450],[1475,475],[1475,500],[1475,525],[1475,550],[1475,575],[1475,600],[1475,625],[1475,650],[1475,675],[1475,700],[1475,725],[1500,25],[1500,50],[1500,75],[1500,100],[1500,125],[1500,150],[1500,175],[1500,200],[1500,225],[1500,250],[1500,275],[1500,300],[1500,325],[1500,350],[1500,375],[1500,400],[1500,425],[1500,450],[1500,475],[1500,500],[1500,525],[1500,550],[1500,575],[1500,600],[1500,625],[1500,650],[1500,675],[1500,700],[1500,725],[1525,25],[1525,50],[1525,75],[1525,100],[1525,125],[1525,150],[1525,175],[1525,200],[1525,225],[1525,250],[1525,275],[1525,300],[1525,325],[1525,350],[1525,375],[1525,400],[1525,425],[1525,450],[1525,475],[1525,500],[1525,525],[1525,550],[1525,575],[1525,600],[1525,625],[1525,650],[1525,675],[1525,700],[1525,725],[1550,25],[1550,50],[1550,75],[1550,100],[1550,125],[1550,150],[1550,175],[1550,200],[1550,225],[1550,250],[1550,275],[1550,300],[1550,325],[1550,350],[1550,375],[1550,400],[1550,425],[1550,450],[1550,475],[1550,500],[1550,525],[1550,550],[1550,575],[1550,600],[1550,625],[1550,650],[1550,675],[1550,700],[1550,725],[1575,25],[1575,50],[1575,75],[1575,100],[1575,125],[1575,150],[1575,175],[1575,200],[1575,225],[1575,250],[1575,275],[1575,300],[1575,325],[1575,350],[1575,375],[1575,400],[1575,425],[1575,450],[1575,475],[1575,500],[1575,525],[1575,550],[1575,575],[1575,600],[1575,625],[1575,650],[1575,675],[1575,700],[1575,725],[1600,25],[1600,50],[1600,75],[1600,100],[1600,125],[1600,150],[1600,175],[1600,200],[1600,225],[1600,250],[1600,275],[1600,300],[1600,325],[1600,350],[1600,375],[1600,400],[1600,425],[1600,450],[1600,475],[1600,500],[1600,525],[1600,550],[1600,575],[1600,600],[1600,625],[1600,650],[1600,675],[1600,700],[1600,725],[1625,25],[1625,50],[1625,75],[1625,100],[1625,125],[1625,150],[1625,175],[1625,200],[1625,225],[1625,250],[1625,275],[1625,300],[1625,325],[1625,350],[1625,375],[1625,400],[1625,425],[1625,450],[1625,475],[1625,500],[1625,525],[1625,550],[1625,575],[1625,600],[1625,625],[1625,650],[1625,675],[1625,700],[1625,725],[1650,25],[1650,50],[1650,75],[1650,100],[1650,125],[1650,150],[1650,175],[1650,200],[1650,225],[1650,250],[1650,275],[1650,300],[1650,325],[1650,350],[1650,375],[1650,400],[1650,425],[1650,450],[1650,475],[1650,500],[1650,525],[1650,550],[1650,575],[1650,600],[1650,625],[1650,650],[1650,675],[1650,700],[1650,725],[1675,25],[1675,50],[1675,75],[1675,100],[1675,125],[1675,150],[1675,175],[1675,200],[1675,225],[1675,250],[1675,275],[1675,300],[1675,325],[1675,350],[1675,375],[1675,400],[1675,425],[1675,450],[1675,475],[1675,500],[1675,525],[1675,550],[1675,575],[1675,600],[1675,625],[1675,650],[1675,675],[1675,700],[1675,725],[1700,25],[1700,50],[1700,75],[1700,100],[1700,125],[1700,150],[1700,175],[1700,200],[1700,225],[1700,250],[1700,275],[1700,300],[1700,325],[1700,350],[1700,375],[1700,400],[1700,425],[1700,450],[1700,475],[1700,500],[1700,525],[1700,550],[1700,575],[1700,600],[1700,625],[1700,650],[1700,675],[1700,700],[1700,725],[1725,25],[1725,50],[1725,75],[1725,100],[1725,125],[1725,150],[1725,175],[1725,200],[1725,225],[1725,250],[1725,275],[1725,300],[1725,325],[1725,350],[1725,375],[1725,400],[1725,425],[1725,450],[1725,475],[1725,500],[1725,525],[1725,550],[1725,575],[1725,600],[1725,625],[1725,650],[1725,675],[1725,700],[1725,725],[1750,25],[1750,50],[1750,75],[1750,100],[1750,125],[1750,150],[1750,175],[1750,200],[1750,225],[1750,250],[1750,275],[1750,300],[1750,325],[1750,350],[1750,375],[1750,400],[1750,425],[1750,450],[1750,475],[1750,500],[1750,525],[1750,550],[1750,575],[1750,600],[1750,625],[1750,650],[1750,675],[1750,700],[1750,725],[1775,25],[1775,50],[1775,75],[1775,100],[1775,125],[1775,150],[1775,175],[1775,200],[1775,225],[1775,250],[1775,275],[1775,300],[1775,325],[1775,350],[1775,375],[1775,400],[1775,425],[1775,450],[1775,475],[1775,500],[1775,525],[1775,550],[1775,575],[1775,600],[1775,625],[1775,650],[1775,675],[1775,700],[1775,725],[1800,25],[1800,50],[1800,75],[1800,100],[1800,125],[1800,150],[1800,175],[1800,200],[1800,225],[1800,250],[1800,275],[1800,300],[1800,325],[1800,350],[1800,375],[1800,400],[1800,425],[1800,450],[1800,475],[1800,500],[1800,525],[1800,550],[1800,575],[1800,600],[1800,625],[1800,650],[1800,675],[1800,700],[1800,725],[1825,25],[1825,50],[1825,75],[1825,100],[1825,125],[1825,150],[1825,175],[1825,200],[1825,225],[1825,250],[1825,275],[1825,300],[1825,325],[1825,350],[1825,375],[1825,400],[1825,425],[1825,450],[1825,475],[1825,500],[1825,525],[1825,550],[1825,575],[1825,600],[1825,625],[1825,650],[1825,675],[1825,700],[1825,725],[1850,25],[1850,50],[1850,75],[1850,100],[1850,125],[1850,150],[1850,175],[1850,200],[1850,225],[1850,250],[1850,275],[1850,300],[1850,325],[1850,350],[1850,375],[1850,400],[1850,425],[1850,450],[1850,475],[1850,500],[1850,525],[1850,550],[1850,575],[1850,600],[1850,625],[1850,650],[1850,675],[1850,700],[1850,725],[1875,25],[1875,50],[1875,75],[1875,100],[1875,125],[1875,150],[1875,175],[1875,200],[1875,225],[1875,250],[1875,275],[1875,300],[1875,325],[1875,350],[1875,375],[1875,400],[1875,425],[1875,450],[1875,475],[1875,500],[1875,525],[1875,550],[1875,575],[1875,600],[1875,625],[1875,650],[1875,675],[1875,700],[1875,725],[1900,25],[1900,50],[1900,75],[1900,100],[1900,125],[1900,150],[1900,175],[1900,200],[1900,225],[1900,250],[1900,275],[1900,300],[1900,325],[1900,350],[1900,375],[1900,400],[1900,425],[1900,450],[1900,475],[1900,500],[1900,525],[1900,550],[1900,575],[1900,600],[1900,625],[1900,650],[1900,675],[1900,700],[1900,725],[1925,25],[1925,50],[1925,75],[1925,100],[1925,125],[1925,150],[1925,175],[1925,200],[1925,225],[1925,250],[1925,275],[1925,300],[1925,325],[1925,350],[1925,375],[1925,400],[1925,425],[1925,450],[1925,475],[1925,500],[1925,525],[1925,550],[1925,575],[1925,600],[1925,625],[1925,650],[1925,675],[1925,700],[1925,725],[1950,25],[1950,50],[1950,75],[1950,100],[1950,125],[1950,150],[1950,175],[1950,200],[1950,225],[1950,250],[1950,275],[1950,300],[1950,325],[1950,350],[1950,375],[1950,400],[1950,425],[1950,450],[1950,475],[1950,500],[1950,525],[1950,550],[1950,575],[1950,600],[1950,625],[1950,650],[1950,675],[1950,700],[1950,725],[1975,25],[1975,50],[1975,75],[1975,100],[1975,125],[1975,150],[1975,175],[1975,200],[1975,225],[1975,250],[1975,275],[1975,300],[1975,325],[1975,350],[1975,375],[1975,400],[1975,425],[1975,450],[1975,475],[1975,500],[1975,525],[1975,550],[1975,575],[1975,600],[1975,625],[1975,650],[1975,675],[1975,700],[1975,725],[2e3,25],[2e3,50],[2e3,75],[2e3,100],[2e3,125],[2e3,150],[2e3,175],[2e3,200],[2e3,225],[2e3,250],[2e3,275],[2e3,300],[2e3,325],[2e3,350],[2e3,375],[2e3,400],[2e3,425],[2e3,450],[2e3,475],[2e3,500],[2e3,525],[2e3,550],[2e3,575],[2e3,600],[2e3,625],[2e3,650],[2e3,675],[2e3,700],[2e3,725],[2025,25],[2025,50],[2025,75],[2025,100],[2025,125],[2025,150],[2025,175],[2025,200],[2025,225],[2025,250],[2025,275],[2025,300],[2025,325],[2025,350],[2025,375],[2025,400],[2025,425],[2025,450],[2025,475],[2025,500],[2025,525],[2025,550],[2025,575],[2025,600],[2025,625],[2025,650],[2025,675],[2025,700],[2025,725],[2050,25],[2050,50],[2050,75],[2050,100],[2050,125],[2050,150],[2050,175],[2050,200],[2050,225],[2050,250],[2050,275],[2050,300],[2050,325],[2050,350],[2050,375],[2050,400],[2050,425],[2050,450],[2050,475],[2050,500],[2050,525],[2050,550],[2050,575],[2050,600],[2050,625],[2050,650],[2050,675],[2050,700],[2050,725],[2075,25],[2075,50],[2075,75],[2075,100],[2075,125],[2075,150],[2075,175],[2075,200],[2075,225],[2075,250],[2075,275],[2075,300],[2075,325],[2075,350],[2075,375],[2075,400],[2075,425],[2075,450],[2075,475],[2075,500],[2075,525],[2075,550],[2075,575],[2075,600],[2075,625],[2075,650],[2075,675],[2075,700],[2075,725],[2100,25],[2100,50],[2100,75],[2100,100],[2100,125],[2100,150],[2100,175],[2100,200],[2100,225],[2100,250],[2100,275],[2100,300],[2100,325],[2100,350],[2100,375],[2100,400],[2100,425],[2100,450],[2100,475],[2100,500],[2100,525],[2100,550],[2100,575],[2100,600],[2100,625],[2100,650],[2100,675],[2100,700],[2100,725],[2125,25],[2125,50],[2125,75],[2125,100],[2125,125],[2125,150],[2125,175],[2125,200],[2125,225],[2125,250],[2125,275],[2125,300],[2125,325],[2125,350],[2125,375],[2125,400],[2125,425],[2125,450],[2125,475],[2125,500],[2125,525],[2125,550],[2125,575],[2125,600],[2125,625],[2125,650],[2125,675],[2125,700],[2125,725],[2150,25],[2150,50],[2150,75],[2150,100],[2150,125],[2150,150],[2150,175],[2150,200],[2150,225],[2150,250],[2150,275],[2150,300],[2150,325],[2150,350],[2150,375],[2150,400],[2150,425],[2150,450],[2150,475],[2150,500],[2150,525],[2150,550],[2150,575],[2150,600],[2150,625],[2150,650],[2150,675],[2150,700],[2150,725],[2175,25],[2175,50],[2175,75],[2175,100],[2175,125],[2175,150],[2175,175],[2175,200],[2175,225],[2175,250],[2175,275],[2175,300],[2175,325],[2175,350],[2175,375],[2175,400],[2175,425],[2175,450],[2175,475],[2175,500],[2175,525],[2175,550],[2175,575],[2175,600],[2175,625],[2175,650],[2175,675],[2175,700],[2175,725],[2200,25],[2200,50],[2200,75],[2200,100],[2200,125],[2200,150],[2200,175],[2200,200],[2200,225],[2200,250],[2200,275],[2200,300],[2200,325],[2200,350],[2200,375],[2200,400],[2200,425],[2200,450],[2200,475],[2200,500],[2200,525],[2200,550],[2200,575],[2200,600],[2200,625],[2200,650],[2200,675],[2200,700],[2200,725],[2225,25],[2225,50],[2225,75],[2225,100],[2225,125],[2225,150],[2225,175],[2225,200],[2225,225],[2225,250],[2225,275],[2225,300],[2225,325],[2225,350],[2225,375],[2225,400],[2225,425],[2225,450],[2225,475],[2225,500],[2225,525],[2225,550],[2225,575],[2225,600],[2225,625],[2225,650],[2225,675],[2225,700],[2225,725],[2250,25],[2250,50],[2250,75],[2250,100],[2250,125],[2250,150],[2250,175],[2250,200],[2250,225],[2250,250],[2250,275],[2250,300],[2250,325],[2250,350],[2250,375],[2250,400],[2250,425],[2250,450],[2250,475],[2250,500],[2250,525],[2250,550],[2250,575],[2250,600],[2250,625],[2250,650],[2250,675],[2250,700],[2250,725],[2275,25],[2275,50],[2275,75],[2275,100],[2275,125],[2275,150],[2275,175],[2275,200],[2275,225],[2275,250],[2275,275],[2275,300],[2275,325],[2275,350],[2275,375],[2275,400],[2275,425],[2275,450],[2275,475],[2275,500],[2275,525],[2275,550],[2275,575],[2275,600],[2275,625],[2275,650],[2275,675],[2275,700],[2275,725],[2300,25],[2300,50],[2300,75],[2300,100],[2300,125],[2300,150],[2300,175],[2300,200],[2300,225],[2300,250],[2300,275],[2300,300],[2300,325],[2300,350],[2300,375],[2300,400],[2300,425],[2300,450],[2300,475],[2300,500],[2300,525],[2300,550],[2300,575],[2300,600],[2300,625],[2300,650],[2300,675],[2300,700],[2300,725],[2325,25],[2325,50],[2325,75],[2325,100],[2325,125],[2325,150],[2325,175],[2325,200],[2325,225],[2325,250],[2325,275],[2325,300],[2325,325],[2325,350],[2325,375],[2325,400],[2325,425],[2325,450],[2325,475],[2325,500],[2325,525],[2325,550],[2325,575],[2325,600],[2325,625],[2325,650],[2325,675],[2325,700],[2325,725]]},{node:"TABLE",m:[[1,0,0,0],[0,1,0,740],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[2340,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725],[675,25],[675,50],[675,75],[675,100],[675,125],[675,150],[675,175],[675,200],[675,225],[675,250],[675,275],[675,300],[675,325],[675,350],[675,375],[675,400],[675,425],[675,450],[675,475],[675,500],[675,525],[675,550],[675,575],[675,600],[675,625],[675,650],[675,675],[675,700],[675,725],[700,25],[700,50],[700,75],[700,100],[700,125],[700,150],[700,175],[700,200],[700,225],[700,250],[700,275],[700,300],[700,325],[700,350],[700,375],[700,400],[700,425],[700,450],[700,475],[700,500],[700,525],[700,550],[700,575],[700,600],[700,625],[700,650],[700,675],[700,700],[700,725],[725,25],[725,50],[725,75],[725,100],[725,125],[725,150],[725,175],[725,200],[725,225],[725,250],[725,275],[725,300],[725,325],[725,350],[725,375],[725,400],[725,425],[725,450],[725,475],[725,500],[725,525],[725,550],[725,575],[725,600],[725,625],[725,650],[725,675],[725,700],[725,725],[750,25],[750,50],[750,75],[750,100],[750,125],[750,150],[750,175],[750,200],[750,225],[750,250],[750,275],[750,300],[750,325],[750,350],[750,375],[750,400],[750,425],[750,450],[750,475],[750,500],[750,525],[750,550],[750,575],[750,600],[750,625],[750,650],[750,675],[750,700],[750,725],[775,25],[775,50],[775,75],[775,100],[775,125],[775,150],[775,175],[775,200],[775,225],[775,250],[775,275],[775,300],[775,325],[775,350],[775,375],[775,400],[775,425],[775,450],[775,475],[775,500],[775,525],[775,550],[775,575],[775,600],[775,625],[775,650],[775,675],[775,700],[775,725],[800,25],[800,50],[800,75],[800,100],[800,125],[800,150],[800,175],[800,200],[800,225],[800,250],[800,275],[800,300],[800,325],[800,350],[800,375],[800,400],[800,425],[800,450],[800,475],[800,500],[800,525],[800,550],[800,575],[800,600],[800,625],[800,650],[800,675],[800,700],[800,725],[825,25],[825,50],[825,75],[825,100],[825,125],[825,150],[825,175],[825,200],[825,225],[825,250],[825,275],[825,300],[825,325],[825,350],[825,375],[825,400],[825,425],[825,450],[825,475],[825,500],[825,525],[825,550],[825,575],[825,600],[825,625],[825,650],[825,675],[825,700],[825,725],[850,25],[850,50],[850,75],[850,100],[850,125],[850,150],[850,175],[850,200],[850,225],[850,250],[850,275],[850,300],[850,325],[850,350],[850,375],[850,400],[850,425],[850,450],[850,475],[850,500],[850,525],[850,550],[850,575],[850,600],[850,625],[850,650],[850,675],[850,700],[850,725],[875,25],[875,50],[875,75],[875,100],[875,125],[875,150],[875,175],[875,200],[875,225],[875,250],[875,275],[875,300],[875,325],[875,350],[875,375],[875,400],[875,425],[875,450],[875,475],[875,500],[875,525],[875,550],[875,575],[875,600],[875,625],[875,650],[875,675],[875,700],[875,725],[900,25],[900,50],[900,75],[900,100],[900,125],[900,150],[900,175],[900,200],[900,225],[900,250],[900,275],[900,300],[900,325],[900,350],[900,375],[900,400],[900,425],[900,450],[900,475],[900,500],[900,525],[900,550],[900,575],[900,600],[900,625],[900,650],[900,675],[900,700],[900,725],[925,25],[925,50],[925,75],[925,100],[925,125],[925,150],[925,175],[925,200],[925,225],[925,250],[925,275],[925,300],[925,325],[925,350],[925,375],[925,400],[925,425],[925,450],[925,475],[925,500],[925,525],[925,550],[925,575],[925,600],[925,625],[925,650],[925,675],[925,700],[925,725],[950,25],[950,50],[950,75],[950,100],[950,125],[950,150],[950,175],[950,200],[950,225],[950,250],[950,275],[950,300],[950,325],[950,350],[950,375],[950,400],[950,425],[950,450],[950,475],[950,500],[950,525],[950,550],[950,575],[950,600],[950,625],[950,650],[950,675],[950,700],[950,725],[975,25],[975,50],[975,75],[975,100],[975,125],[975,150],[975,175],[975,200],[975,225],[975,250],[975,275],[975,300],[975,325],[975,350],[975,375],[975,400],[975,425],[975,450],[975,475],[975,500],[975,525],[975,550],[975,575],[975,600],[975,625],[975,650],[975,675],[975,700],[975,725],[1e3,25],[1e3,50],[1e3,75],[1e3,100],[1e3,125],[1e3,150],[1e3,175],[1e3,200],[1e3,225],[1e3,250],[1e3,275],[1e3,300],[1e3,325],[1e3,350],[1e3,375],[1e3,400],[1e3,425],[1e3,450],[1e3,475],[1e3,500],[1e3,525],[1e3,550],[1e3,575],[1e3,600],[1e3,625],[1e3,650],[1e3,675],[1e3,700],[1e3,725],[1025,25],[1025,50],[1025,75],[1025,100],[1025,125],[1025,150],[1025,175],[1025,200],[1025,225],[1025,250],[1025,275],[1025,300],[1025,325],[1025,350],[1025,375],[1025,400],[1025,425],[1025,450],[1025,475],[1025,500],[1025,525],[1025,550],[1025,575],[1025,600],[1025,625],[1025,650],[1025,675],[1025,700],[1025,725],[1050,25],[1050,50],[1050,75],[1050,100],[1050,125],[1050,150],[1050,175],[1050,200],[1050,225],[1050,250],[1050,275],[1050,300],[1050,325],[1050,350],[1050,375],[1050,400],[1050,425],[1050,450],[1050,475],[1050,500],[1050,525],[1050,550],[1050,575],[1050,600],[1050,625],[1050,650],[1050,675],[1050,700],[1050,725],[1075,25],[1075,50],[1075,75],[1075,100],[1075,125],[1075,150],[1075,175],[1075,200],[1075,225],[1075,250],[1075,275],[1075,300],[1075,325],[1075,350],[1075,375],[1075,400],[1075,425],[1075,450],[1075,475],[1075,500],[1075,525],[1075,550],[1075,575],[1075,600],[1075,625],[1075,650],[1075,675],[1075,700],[1075,725],[1100,25],[1100,50],[1100,75],[1100,100],[1100,125],[1100,150],[1100,175],[1100,200],[1100,225],[1100,250],[1100,275],[1100,300],[1100,325],[1100,350],[1100,375],[1100,400],[1100,425],[1100,450],[1100,475],[1100,500],[1100,525],[1100,550],[1100,575],[1100,600],[1100,625],[1100,650],[1100,675],[1100,700],[1100,725],[1125,25],[1125,50],[1125,75],[1125,100],[1125,125],[1125,150],[1125,175],[1125,200],[1125,225],[1125,250],[1125,275],[1125,300],[1125,325],[1125,350],[1125,375],[1125,400],[1125,425],[1125,450],[1125,475],[1125,500],[1125,525],[1125,550],[1125,575],[1125,600],[1125,625],[1125,650],[1125,675],[1125,700],[1125,725],[1150,25],[1150,50],[1150,75],[1150,100],[1150,125],[1150,150],[1150,175],[1150,200],[1150,225],[1150,250],[1150,275],[1150,300],[1150,325],[1150,350],[1150,375],[1150,400],[1150,425],[1150,450],[1150,475],[1150,500],[1150,525],[1150,550],[1150,575],[1150,600],[1150,625],[1150,650],[1150,675],[1150,700],[1150,725],[1175,25],[1175,50],[1175,75],[1175,100],[1175,125],[1175,150],[1175,175],[1175,200],[1175,225],[1175,250],[1175,275],[1175,300],[1175,325],[1175,350],[1175,375],[1175,400],[1175,425],[1175,450],[1175,475],[1175,500],[1175,525],[1175,550],[1175,575],[1175,600],[1175,625],[1175,650],[1175,675],[1175,700],[1175,725],[1200,25],[1200,50],[1200,75],[1200,100],[1200,125],[1200,150],[1200,175],[1200,200],[1200,225],[1200,250],[1200,275],[1200,300],[1200,325],[1200,350],[1200,375],[1200,400],[1200,425],[1200,450],[1200,475],[1200,500],[1200,525],[1200,550],[1200,575],[1200,600],[1200,625],[1200,650],[1200,675],[1200,700],[1200,725],[1225,25],[1225,50],[1225,75],[1225,100],[1225,125],[1225,150],[1225,175],[1225,200],[1225,225],[1225,250],[1225,275],[1225,300],[1225,325],[1225,350],[1225,375],[1225,400],[1225,425],[1225,450],[1225,475],[1225,500],[1225,525],[1225,550],[1225,575],[1225,600],[1225,625],[1225,650],[1225,675],[1225,700],[1225,725],[1250,25],[1250,50],[1250,75],[1250,100],[1250,125],[1250,150],[1250,175],[1250,200],[1250,225],[1250,250],[1250,275],[1250,300],[1250,325],[1250,350],[1250,375],[1250,400],[1250,425],[1250,450],[1250,475],[1250,500],[1250,525],[1250,550],[1250,575],[1250,600],[1250,625],[1250,650],[1250,675],[1250,700],[1250,725],[1275,25],[1275,50],[1275,75],[1275,100],[1275,125],[1275,150],[1275,175],[1275,200],[1275,225],[1275,250],[1275,275],[1275,300],[1275,325],[1275,350],[1275,375],[1275,400],[1275,425],[1275,450],[1275,475],[1275,500],[1275,525],[1275,550],[1275,575],[1275,600],[1275,625],[1275,650],[1275,675],[1275,700],[1275,725],[1300,25],[1300,50],[1300,75],[1300,100],[1300,125],[1300,150],[1300,175],[1300,200],[1300,225],[1300,250],[1300,275],[1300,300],[1300,325],[1300,350],[1300,375],[1300,400],[1300,425],[1300,450],[1300,475],[1300,500],[1300,525],[1300,550],[1300,575],[1300,600],[1300,625],[1300,650],[1300,675],[1300,700],[1300,725],[1325,25],[1325,50],[1325,75],[1325,100],[1325,125],[1325,150],[1325,175],[1325,200],[1325,225],[1325,250],[1325,275],[1325,300],[1325,325],[1325,350],[1325,375],[1325,400],[1325,425],[1325,450],[1325,475],[1325,500],[1325,525],[1325,550],[1325,575],[1325,600],[1325,625],[1325,650],[1325,675],[1325,700],[1325,725],[1350,25],[1350,50],[1350,75],[1350,100],[1350,125],[1350,150],[1350,175],[1350,200],[1350,225],[1350,250],[1350,275],[1350,300],[1350,325],[1350,350],[1350,375],[1350,400],[1350,425],[1350,450],[1350,475],[1350,500],[1350,525],[1350,550],[1350,575],[1350,600],[1350,625],[1350,650],[1350,675],[1350,700],[1350,725],[1375,25],[1375,50],[1375,75],[1375,100],[1375,125],[1375,150],[1375,175],[1375,200],[1375,225],[1375,250],[1375,275],[1375,300],[1375,325],[1375,350],[1375,375],[1375,400],[1375,425],[1375,450],[1375,475],[1375,500],[1375,525],[1375,550],[1375,575],[1375,600],[1375,625],[1375,650],[1375,675],[1375,700],[1375,725],[1400,25],[1400,50],[1400,75],[1400,100],[1400,125],[1400,150],[1400,175],[1400,200],[1400,225],[1400,250],[1400,275],[1400,300],[1400,325],[1400,350],[1400,375],[1400,400],[1400,425],[1400,450],[1400,475],[1400,500],[1400,525],[1400,550],[1400,575],[1400,600],[1400,625],[1400,650],[1400,675],[1400,700],[1400,725],[1425,25],[1425,50],[1425,75],[1425,100],[1425,125],[1425,150],[1425,175],[1425,200],[1425,225],[1425,250],[1425,275],[1425,300],[1425,325],[1425,350],[1425,375],[1425,400],[1425,425],[1425,450],[1425,475],[1425,500],[1425,525],[1425,550],[1425,575],[1425,600],[1425,625],[1425,650],[1425,675],[1425,700],[1425,725],[1450,25],[1450,50],[1450,75],[1450,100],[1450,125],[1450,150],[1450,175],[1450,200],[1450,225],[1450,250],[1450,275],[1450,300],[1450,325],[1450,350],[1450,375],[1450,400],[1450,425],[1450,450],[1450,475],[1450,500],[1450,525],[1450,550],[1450,575],[1450,600],[1450,625],[1450,650],[1450,675],[1450,700],[1450,725],[1475,25],[1475,50],[1475,75],[1475,100],[1475,125],[1475,150],[1475,175],[1475,200],[1475,225],[1475,250],[1475,275],[1475,300],[1475,325],[1475,350],[1475,375],[1475,400],[1475,425],[1475,450],[1475,475],[1475,500],[1475,525],[1475,550],[1475,575],[1475,600],[1475,625],[1475,650],[1475,675],[1475,700],[1475,725],[1500,25],[1500,50],[1500,75],[1500,100],[1500,125],[1500,150],[1500,175],[1500,200],[1500,225],[1500,250],[1500,275],[1500,300],[1500,325],[1500,350],[1500,375],[1500,400],[1500,425],[1500,450],[1500,475],[1500,500],[1500,525],[1500,550],[1500,575],[1500,600],[1500,625],[1500,650],[1500,675],[1500,700],[1500,725],[1525,25],[1525,50],[1525,75],[1525,100],[1525,125],[1525,150],[1525,175],[1525,200],[1525,225],[1525,250],[1525,275],[1525,300],[1525,325],[1525,350],[1525,375],[1525,400],[1525,425],[1525,450],[1525,475],[1525,500],[1525,525],[1525,550],[1525,575],[1525,600],[1525,625],[1525,650],[1525,675],[1525,700],[1525,725],[1550,25],[1550,50],[1550,75],[1550,100],[1550,125],[1550,150],[1550,175],[1550,200],[1550,225],[1550,250],[1550,275],[1550,300],[1550,325],[1550,350],[1550,375],[1550,400],[1550,425],[1550,450],[1550,475],[1550,500],[1550,525],[1550,550],[1550,575],[1550,600],[1550,625],[1550,650],[1550,675],[1550,700],[1550,725],[1575,25],[1575,50],[1575,75],[1575,100],[1575,125],[1575,150],[1575,175],[1575,200],[1575,225],[1575,250],[1575,275],[1575,300],[1575,325],[1575,350],[1575,375],[1575,400],[1575,425],[1575,450],[1575,475],[1575,500],[1575,525],[1575,550],[1575,575],[1575,600],[1575,625],[1575,650],[1575,675],[1575,700],[1575,725],[1600,25],[1600,50],[1600,75],[1600,100],[1600,125],[1600,150],[1600,175],[1600,200],[1600,225],[1600,250],[1600,275],[1600,300],[1600,325],[1600,350],[1600,375],[1600,400],[1600,425],[1600,450],[1600,475],[1600,500],[1600,525],[1600,550],[1600,575],[1600,600],[1600,625],[1600,650],[1600,675],[1600,700],[1600,725],[1625,25],[1625,50],[1625,75],[1625,100],[1625,125],[1625,150],[1625,175],[1625,200],[1625,225],[1625,250],[1625,275],[1625,300],[1625,325],[1625,350],[1625,375],[1625,400],[1625,425],[1625,450],[1625,475],[1625,500],[1625,525],[1625,550],[1625,575],[1625,600],[1625,625],[1625,650],[1625,675],[1625,700],[1625,725],[1650,25],[1650,50],[1650,75],[1650,100],[1650,125],[1650,150],[1650,175],[1650,200],[1650,225],[1650,250],[1650,275],[1650,300],[1650,325],[1650,350],[1650,375],[1650,400],[1650,425],[1650,450],[1650,475],[1650,500],[1650,525],[1650,550],[1650,575],[1650,600],[1650,625],[1650,650],[1650,675],[1650,700],[1650,725],[1675,25],[1675,50],[1675,75],[1675,100],[1675,125],[1675,150],[1675,175],[1675,200],[1675,225],[1675,250],[1675,275],[1675,300],[1675,325],[1675,350],[1675,375],[1675,400],[1675,425],[1675,450],[1675,475],[1675,500],[1675,525],[1675,550],[1675,575],[1675,600],[1675,625],[1675,650],[1675,675],[1675,700],[1675,725],[1700,25],[1700,50],[1700,75],[1700,100],[1700,125],[1700,150],[1700,175],[1700,200],[1700,225],[1700,250],[1700,275],[1700,300],[1700,325],[1700,350],[1700,375],[1700,400],[1700,425],[1700,450],[1700,475],[1700,500],[1700,525],[1700,550],[1700,575],[1700,600],[1700,625],[1700,650],[1700,675],[1700,700],[1700,725],[1725,25],[1725,50],[1725,75],[1725,100],[1725,125],[1725,150],[1725,175],[1725,200],[1725,225],[1725,250],[1725,275],[1725,300],[1725,325],[1725,350],[1725,375],[1725,400],[1725,425],[1725,450],[1725,475],[1725,500],[1725,525],[1725,550],[1725,575],[1725,600],[1725,625],[1725,650],[1725,675],[1725,700],[1725,725],[1750,25],[1750,50],[1750,75],[1750,100],[1750,125],[1750,150],[1750,175],[1750,200],[1750,225],[1750,250],[1750,275],[1750,300],[1750,325],[1750,350],[1750,375],[1750,400],[1750,425],[1750,450],[1750,475],[1750,500],[1750,525],[1750,550],[1750,575],[1750,600],[1750,625],[1750,650],[1750,675],[1750,700],[1750,725],[1775,25],[1775,50],[1775,75],[1775,100],[1775,125],[1775,150],[1775,175],[1775,200],[1775,225],[1775,250],[1775,275],[1775,300],[1775,325],[1775,350],[1775,375],[1775,400],[1775,425],[1775,450],[1775,475],[1775,500],[1775,525],[1775,550],[1775,575],[1775,600],[1775,625],[1775,650],[1775,675],[1775,700],[1775,725],[1800,25],[1800,50],[1800,75],[1800,100],[1800,125],[1800,150],[1800,175],[1800,200],[1800,225],[1800,250],[1800,275],[1800,300],[1800,325],[1800,350],[1800,375],[1800,400],[1800,425],[1800,450],[1800,475],[1800,500],[1800,525],[1800,550],[1800,575],[1800,600],[1800,625],[1800,650],[1800,675],[1800,700],[1800,725],[1825,25],[1825,50],[1825,75],[1825,100],[1825,125],[1825,150],[1825,175],[1825,200],[1825,225],[1825,250],[1825,275],[1825,300],[1825,325],[1825,350],[1825,375],[1825,400],[1825,425],[1825,450],[1825,475],[1825,500],[1825,525],[1825,550],[1825,575],[1825,600],[1825,625],[1825,650],[1825,675],[1825,700],[1825,725],[1850,25],[1850,50],[1850,75],[1850,100],[1850,125],[1850,150],[1850,175],[1850,200],[1850,225],[1850,250],[1850,275],[1850,300],[1850,325],[1850,350],[1850,375],[1850,400],[1850,425],[1850,450],[1850,475],[1850,500],[1850,525],[1850,550],[1850,575],[1850,600],[1850,625],[1850,650],[1850,675],[1850,700],[1850,725],[1875,25],[1875,50],[1875,75],[1875,100],[1875,125],[1875,150],[1875,175],[1875,200],[1875,225],[1875,250],[1875,275],[1875,300],[1875,325],[1875,350],[1875,375],[1875,400],[1875,425],[1875,450],[1875,475],[1875,500],[1875,525],[1875,550],[1875,575],[1875,600],[1875,625],[1875,650],[1875,675],[1875,700],[1875,725],[1900,25],[1900,50],[1900,75],[1900,100],[1900,125],[1900,150],[1900,175],[1900,200],[1900,225],[1900,250],[1900,275],[1900,300],[1900,325],[1900,350],[1900,375],[1900,400],[1900,425],[1900,450],[1900,475],[1900,500],[1900,525],[1900,550],[1900,575],[1900,600],[1900,625],[1900,650],[1900,675],[1900,700],[1900,725],[1925,25],[1925,50],[1925,75],[1925,100],[1925,125],[1925,150],[1925,175],[1925,200],[1925,225],[1925,250],[1925,275],[1925,300],[1925,325],[1925,350],[1925,375],[1925,400],[1925,425],[1925,450],[1925,475],[1925,500],[1925,525],[1925,550],[1925,575],[1925,600],[1925,625],[1925,650],[1925,675],[1925,700],[1925,725],[1950,25],[1950,50],[1950,75],[1950,100],[1950,125],[1950,150],[1950,175],[1950,200],[1950,225],[1950,250],[1950,275],[1950,300],[1950,325],[1950,350],[1950,375],[1950,400],[1950,425],[1950,450],[1950,475],[1950,500],[1950,525],[1950,550],[1950,575],[1950,600],[1950,625],[1950,650],[1950,675],[1950,700],[1950,725],[1975,25],[1975,50],[1975,75],[1975,100],[1975,125],[1975,150],[1975,175],[1975,200],[1975,225],[1975,250],[1975,275],[1975,300],[1975,325],[1975,350],[1975,375],[1975,400],[1975,425],[1975,450],[1975,475],[1975,500],[1975,525],[1975,550],[1975,575],[1975,600],[1975,625],[1975,650],[1975,675],[1975,700],[1975,725],[2e3,25],[2e3,50],[2e3,75],[2e3,100],[2e3,125],[2e3,150],[2e3,175],[2e3,200],[2e3,225],[2e3,250],[2e3,275],[2e3,300],[2e3,325],[2e3,350],[2e3,375],[2e3,400],[2e3,425],[2e3,450],[2e3,475],[2e3,500],[2e3,525],[2e3,550],[2e3,575],[2e3,600],[2e3,625],[2e3,650],[2e3,675],[2e3,700],[2e3,725],[2025,25],[2025,50],[2025,75],[2025,100],[2025,125],[2025,150],[2025,175],[2025,200],[2025,225],[2025,250],[2025,275],[2025,300],[2025,325],[2025,350],[2025,375],[2025,400],[2025,425],[2025,450],[2025,475],[2025,500],[2025,525],[2025,550],[2025,575],[2025,600],[2025,625],[2025,650],[2025,675],[2025,700],[2025,725],[2050,25],[2050,50],[2050,75],[2050,100],[2050,125],[2050,150],[2050,175],[2050,200],[2050,225],[2050,250],[2050,275],[2050,300],[2050,325],[2050,350],[2050,375],[2050,400],[2050,425],[2050,450],[2050,475],[2050,500],[2050,525],[2050,550],[2050,575],[2050,600],[2050,625],[2050,650],[2050,675],[2050,700],[2050,725],[2075,25],[2075,50],[2075,75],[2075,100],[2075,125],[2075,150],[2075,175],[2075,200],[2075,225],[2075,250],[2075,275],[2075,300],[2075,325],[2075,350],[2075,375],[2075,400],[2075,425],[2075,450],[2075,475],[2075,500],[2075,525],[2075,550],[2075,575],[2075,600],[2075,625],[2075,650],[2075,675],[2075,700],[2075,725],[2100,25],[2100,50],[2100,75],[2100,100],[2100,125],[2100,150],[2100,175],[2100,200],[2100,225],[2100,250],[2100,275],[2100,300],[2100,325],[2100,350],[2100,375],[2100,400],[2100,425],[2100,450],[2100,475],[2100,500],[2100,525],[2100,550],[2100,575],[2100,600],[2100,625],[2100,650],[2100,675],[2100,700],[2100,725],[2125,25],[2125,50],[2125,75],[2125,100],[2125,125],[2125,150],[2125,175],[2125,200],[2125,225],[2125,250],[2125,275],[2125,300],[2125,325],[2125,350],[2125,375],[2125,400],[2125,425],[2125,450],[2125,475],[2125,500],[2125,525],[2125,550],[2125,575],[2125,600],[2125,625],[2125,650],[2125,675],[2125,700],[2125,725],[2150,25],[2150,50],[2150,75],[2150,100],[2150,125],[2150,150],[2150,175],[2150,200],[2150,225],[2150,250],[2150,275],[2150,300],[2150,325],[2150,350],[2150,375],[2150,400],[2150,425],[2150,450],[2150,475],[2150,500],[2150,525],[2150,550],[2150,575],[2150,600],[2150,625],[2150,650],[2150,675],[2150,700],[2150,725],[2175,25],[2175,50],[2175,75],[2175,100],[2175,125],[2175,150],[2175,175],[2175,200],[2175,225],[2175,250],[2175,275],[2175,300],[2175,325],[2175,350],[2175,375],[2175,400],[2175,425],[2175,450],[2175,475],[2175,500],[2175,525],[2175,550],[2175,575],[2175,600],[2175,625],[2175,650],[2175,675],[2175,700],[2175,725],[2200,25],[2200,50],[2200,75],[2200,100],[2200,125],[2200,150],[2200,175],[2200,200],[2200,225],[2200,250],[2200,275],[2200,300],[2200,325],[2200,350],[2200,375],[2200,400],[2200,425],[2200,450],[2200,475],[2200,500],[2200,525],[2200,550],[2200,575],[2200,600],[2200,625],[2200,650],[2200,675],[2200,700],[2200,725],[2225,25],[2225,50],[2225,75],[2225,100],[2225,125],[2225,150],[2225,175],[2225,200],[2225,225],[2225,250],[2225,275],[2225,300],[2225,325],[2225,350],[2225,375],[2225,400],[2225,425],[2225,450],[2225,475],[2225,500],[2225,525],[2225,550],[2225,575],[2225,600],[2225,625],[2225,650],[2225,675],[2225,700],[2225,725],[2250,25],[2250,50],[2250,75],[2250,100],[2250,125],[2250,150],[2250,175],[2250,200],[2250,225],[2250,250],[2250,275],[2250,300],[2250,325],[2250,350],[2250,375],[2250,400],[2250,425],[2250,450],[2250,475],[2250,500],[2250,525],[2250,550],[2250,575],[2250,600],[2250,625],[2250,650],[2250,675],[2250,700],[2250,725],[2275,25],[2275,50],[2275,75],[2275,100],[2275,125],[2275,150],[2275,175],[2275,200],[2275,225],[2275,250],[2275,275],[2275,300],[2275,325],[2275,350],[2275,375],[2275,400],[2275,425],[2275,450],[2275,475],[2275,500],[2275,525],[2275,550],[2275,575],[2275,600],[2275,625],[2275,650],[2275,675],[2275,700],[2275,725],[2300,25],[2300,50],[2300,75],[2300,100],[2300,125],[2300,150],[2300,175],[2300,200],[2300,225],[2300,250],[2300,275],[2300,300],[2300,325],[2300,350],[2300,375],[2300,400],[2300,425],[2300,450],[2300,475],[2300,500],[2300,525],[2300,550],[2300,575],[2300,600],[2300,625],[2300,650],[2300,675],[2300,700],[2300,725],[2325,25],[2325,50],[2325,75],[2325,100],[2325,125],[2325,150],[2325,175],[2325,200],[2325,225],[2325,250],[2325,275],[2325,300],[2325,325],[2325,350],[2325,375],[2325,400],[2325,425],[2325,450],[2325,475],[2325,500],[2325,525],[2325,550],[2325,575],[2325,600],[2325,625],[2325,650],[2325,675],[2325,700],[2325,725]]},{node:"TABLE",m:[[1,0,0,2340],[0,1,0,0],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[660,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725]]},{node:"TABLE",m:[[1,0,0,2340],[0,1,0,740],[0,0,1,0],[0,0,0,1]],lo:[0,0,-50],hi:[660,740,0],holes:[[25,25],[25,50],[25,75],[25,100],[25,125],[25,150],[25,175],[25,200],[25,225],[25,250],[25,275],[25,300],[25,325],[25,350],[25,375],[25,400],[25,425],[25,450],[25,475],[25,500],[25,525],[25,550],[25,575],[25,600],[25,625],[25,650],[25,675],[25,700],[25,725],[50,25],[50,50],[50,75],[50,100],[50,125],[50,150],[50,175],[50,200],[50,225],[50,250],[50,275],[50,300],[50,325],[50,350],[50,375],[50,400],[50,425],[50,450],[50,475],[50,500],[50,525],[50,550],[50,575],[50,600],[50,625],[50,650],[50,675],[50,700],[50,725],[75,25],[75,50],[75,75],[75,100],[75,125],[75,150],[75,175],[75,200],[75,225],[75,250],[75,275],[75,300],[75,325],[75,350],[75,375],[75,400],[75,425],[75,450],[75,475],[75,500],[75,525],[75,550],[75,575],[75,600],[75,625],[75,650],[75,675],[75,700],[75,725],[100,25],[100,50],[100,75],[100,100],[100,125],[100,150],[100,175],[100,200],[100,225],[100,250],[100,275],[100,300],[100,325],[100,350],[100,375],[100,400],[100,425],[100,450],[100,475],[100,500],[100,525],[100,550],[100,575],[100,600],[100,625],[100,650],[100,675],[100,700],[100,725],[125,25],[125,50],[125,75],[125,100],[125,125],[125,150],[125,175],[125,200],[125,225],[125,250],[125,275],[125,300],[125,325],[125,350],[125,375],[125,400],[125,425],[125,450],[125,475],[125,500],[125,525],[125,550],[125,575],[125,600],[125,625],[125,650],[125,675],[125,700],[125,725],[150,25],[150,50],[150,75],[150,100],[150,125],[150,150],[150,175],[150,200],[150,225],[150,250],[150,275],[150,300],[150,325],[150,350],[150,375],[150,400],[150,425],[150,450],[150,475],[150,500],[150,525],[150,550],[150,575],[150,600],[150,625],[150,650],[150,675],[150,700],[150,725],[175,25],[175,50],[175,75],[175,100],[175,125],[175,150],[175,175],[175,200],[175,225],[175,250],[175,275],[175,300],[175,325],[175,350],[175,375],[175,400],[175,425],[175,450],[175,475],[175,500],[175,525],[175,550],[175,575],[175,600],[175,625],[175,650],[175,675],[175,700],[175,725],[200,25],[200,50],[200,75],[200,100],[200,125],[200,150],[200,175],[200,200],[200,225],[200,250],[200,275],[200,300],[200,325],[200,350],[200,375],[200,400],[200,425],[200,450],[200,475],[200,500],[200,525],[200,550],[200,575],[200,600],[200,625],[200,650],[200,675],[200,700],[200,725],[225,25],[225,50],[225,75],[225,100],[225,125],[225,150],[225,175],[225,200],[225,225],[225,250],[225,275],[225,300],[225,325],[225,350],[225,375],[225,400],[225,425],[225,450],[225,475],[225,500],[225,525],[225,550],[225,575],[225,600],[225,625],[225,650],[225,675],[225,700],[225,725],[250,25],[250,50],[250,75],[250,100],[250,125],[250,150],[250,175],[250,200],[250,225],[250,250],[250,275],[250,300],[250,325],[250,350],[250,375],[250,400],[250,425],[250,450],[250,475],[250,500],[250,525],[250,550],[250,575],[250,600],[250,625],[250,650],[250,675],[250,700],[250,725],[275,25],[275,50],[275,75],[275,100],[275,125],[275,150],[275,175],[275,200],[275,225],[275,250],[275,275],[275,300],[275,325],[275,350],[275,375],[275,400],[275,425],[275,450],[275,475],[275,500],[275,525],[275,550],[275,575],[275,600],[275,625],[275,650],[275,675],[275,700],[275,725],[300,25],[300,50],[300,75],[300,100],[300,125],[300,150],[300,175],[300,200],[300,225],[300,250],[300,275],[300,300],[300,325],[300,350],[300,375],[300,400],[300,425],[300,450],[300,475],[300,500],[300,525],[300,550],[300,575],[300,600],[300,625],[300,650],[300,675],[300,700],[300,725],[325,25],[325,50],[325,75],[325,100],[325,125],[325,150],[325,175],[325,200],[325,225],[325,250],[325,275],[325,300],[325,325],[325,350],[325,375],[325,400],[325,425],[325,450],[325,475],[325,500],[325,525],[325,550],[325,575],[325,600],[325,625],[325,650],[325,675],[325,700],[325,725],[350,25],[350,50],[350,75],[350,100],[350,125],[350,150],[350,175],[350,200],[350,225],[350,250],[350,275],[350,300],[350,325],[350,350],[350,375],[350,400],[350,425],[350,450],[350,475],[350,500],[350,525],[350,550],[350,575],[350,600],[350,625],[350,650],[350,675],[350,700],[350,725],[375,25],[375,50],[375,75],[375,100],[375,125],[375,150],[375,175],[375,200],[375,225],[375,250],[375,275],[375,300],[375,325],[375,350],[375,375],[375,400],[375,425],[375,450],[375,475],[375,500],[375,525],[375,550],[375,575],[375,600],[375,625],[375,650],[375,675],[375,700],[375,725],[400,25],[400,50],[400,75],[400,100],[400,125],[400,150],[400,175],[400,200],[400,225],[400,250],[400,275],[400,300],[400,325],[400,350],[400,375],[400,400],[400,425],[400,450],[400,475],[400,500],[400,525],[400,550],[400,575],[400,600],[400,625],[400,650],[400,675],[400,700],[400,725],[425,25],[425,50],[425,75],[425,100],[425,125],[425,150],[425,175],[425,200],[425,225],[425,250],[425,275],[425,300],[425,325],[425,350],[425,375],[425,400],[425,425],[425,450],[425,475],[425,500],[425,525],[425,550],[425,575],[425,600],[425,625],[425,650],[425,675],[425,700],[425,725],[450,25],[450,50],[450,75],[450,100],[450,125],[450,150],[450,175],[450,200],[450,225],[450,250],[450,275],[450,300],[450,325],[450,350],[450,375],[450,400],[450,425],[450,450],[450,475],[450,500],[450,525],[450,550],[450,575],[450,600],[450,625],[450,650],[450,675],[450,700],[450,725],[475,25],[475,50],[475,75],[475,100],[475,125],[475,150],[475,175],[475,200],[475,225],[475,250],[475,275],[475,300],[475,325],[475,350],[475,375],[475,400],[475,425],[475,450],[475,475],[475,500],[475,525],[475,550],[475,575],[475,600],[475,625],[475,650],[475,675],[475,700],[475,725],[500,25],[500,50],[500,75],[500,100],[500,125],[500,150],[500,175],[500,200],[500,225],[500,250],[500,275],[500,300],[500,325],[500,350],[500,375],[500,400],[500,425],[500,450],[500,475],[500,500],[500,525],[500,550],[500,575],[500,600],[500,625],[500,650],[500,675],[500,700],[500,725],[525,25],[525,50],[525,75],[525,100],[525,125],[525,150],[525,175],[525,200],[525,225],[525,250],[525,275],[525,300],[525,325],[525,350],[525,375],[525,400],[525,425],[525,450],[525,475],[525,500],[525,525],[525,550],[525,575],[525,600],[525,625],[525,650],[525,675],[525,700],[525,725],[550,25],[550,50],[550,75],[550,100],[550,125],[550,150],[550,175],[550,200],[550,225],[550,250],[550,275],[550,300],[550,325],[550,350],[550,375],[550,400],[550,425],[550,450],[550,475],[550,500],[550,525],[550,550],[550,575],[550,600],[550,625],[550,650],[550,675],[550,700],[550,725],[575,25],[575,50],[575,75],[575,100],[575,125],[575,150],[575,175],[575,200],[575,225],[575,250],[575,275],[575,300],[575,325],[575,350],[575,375],[575,400],[575,425],[575,450],[575,475],[575,500],[575,525],[575,550],[575,575],[575,600],[575,625],[575,650],[575,675],[575,700],[575,725],[600,25],[600,50],[600,75],[600,100],[600,125],[600,150],[600,175],[600,200],[600,225],[600,250],[600,275],[600,300],[600,325],[600,350],[600,375],[600,400],[600,425],[600,450],[600,475],[600,500],[600,525],[600,550],[600,575],[600,600],[600,625],[600,650],[600,675],[600,700],[600,725],[625,25],[625,50],[625,75],[625,100],[625,125],[625,150],[625,175],[625,200],[625,225],[625,250],[625,275],[625,300],[625,325],[625,350],[625,375],[625,400],[625,425],[625,450],[625,475],[625,500],[625,525],[625,550],[625,575],[625,600],[625,625],[625,650],[625,675],[625,700],[625,725],[650,25],[650,50],[650,75],[650,100],[650,125],[650,150],[650,175],[650,200],[650,225],[650,250],[650,275],[650,300],[650,325],[650,350],[650,375],[650,400],[650,425],[650,450],[650,475],[650,500],[650,525],[650,550],[650,575],[650,600],[650,625],[650,650],[650,675],[650,700],[650,725]]}],origins:{OPA:[900,458.75,115],LASER:[800,900,135],KCB2:[2800,824.99994,535],ND:[1723.65002,443.75,135],CHOP:[1810.00012,575,135],YAG:[1208.7,1286.25,135],SPEC:[1518.49988,844,586],SPEC_EXIT:[1330.49988,754,586],BS_PM:[1723.65002,480,135],BS_QD:[2675,950,535],BS_SRC:[1152,900,135],CCD2:[1330.49988,714,586],COMB:[2107.5,650,135],COMMON_L1:[2320,650,135],DL1:[1200,330,135],DL2:[1200,370,135],F1:[2375,650,135],F2:[2375,650,535],F3:[2475,650,135],F4:[2475,650,535],G1:[2675,650,535],L_P1:[1760,575,135],L_P2:[1927.94995,488.75,135],L_RET1:[2500,950,535],L_RET2:[2350,950,535],L_RET3:[2275,950,535],L_SPEC:[1595,844,586],L_W:[1112.1,1286.25,135],PH:[1690,900.00012,586],PM_TURN:[1865,480,135],POWER:[1865,250,135],R01:[1022.80005,458.75,115],R02:[1022.80005,208.75,115],R03:[1625,208.75,135],R04:[1625,330,135],R05:[1723.65002,370,135],R06:[1723.65002,575,135],R07:[1927.94995,575,135],R08:[1927.95,380,135],R09:[2107.5,380,135],SIG_FOLD:[2075,1250,535],SIG_LIFT_HIGH:[1689.99988,969,586],SIG_LIFT_LOW:[1689.99988,969,535],SL:[1552.5,844,586],SRC_M1:[1898.45,650,135],W01:[1152,990,135],W02:[960.9,990,135],W03:[1426.05,1093.75,135],W04:[960.9,1110,135],W05:[1426.05,1172.5,135],W06:[960.9,1188.75,135],W07:[960.9,1286.25,135],W08:[1516.35,1008.75,135],W09:[1370.4,1008.75,135],W10:[1370.4,931.25,135],W11:[1898.45,780,135],CURVE1:[1516.35,1286.25,135],CURVE2:[1819.8,931.25,135],CURVE3:[1370.4,780,135],AP_W1:[1516.35,1123.75,135],AP_W2:[1525,931.25,135],AP_W3:[1511.1,780,135],AP_W4:[1989.14819,650,135],AP_P1:[1494.3,208.75,135],AP_P2:[2019.3,380,135],U_W_PLATE:[1764.43604,780,135],U_P_PLATE:[1397.98596,208.75,135],P_F1:[1225,208.75,115],P_F2:[1225,208.75,195],P_F3:[1325,208.75,195],P_F4:[1325,208.75,135],COMMON_ND15:[2155,650,135],COMMON_AP:[2210,650,135],COMMON_AP2:[2265,650,135],L_RET4:[2175,950,535],L_SCAN1:[2075,1025,535],L_SCAN2:[2075,1100,535],SIG_FOLD2:[1689.99988,1250,535],SPEC_FOLD:[1690,844,586],CRYO_EXT:[2800,825,418],GALVO_IN:[2104,950,535],GALVO_OUT:[2075,979,535],CRYO_FOLD1:[2800,949.99994,535],U_W_BAR:[1898.44995,705,135],PROBE_OUT:[1152,961,135],PUMP_OUT:[956,458.75,115],OPA_INPUT:[887,500,135],CW_LIFT_LOW:[2200,1725,135],CW_LIFT_HIGH:[2200,1725,535],CW_L1:[1250,1435,135],CW_L2:[1375,1435,135],IM_L1:[2320,1425,535],IM_L2:[2360,1425,535],IM_L3:[2395,1425,535],IM_CAM_L1:[2325,1600,535],IM_CAM_L2:[2385,1600,535],CW_M1:[1600,1435,135],CW_M2:[1600,1085,135],CW_M3:[1850,1085,135],CW_M4:[1850,1435,135],CW_M5:[2200,1435,135],CW_UPPER_M:[2200,1175,535],IM_CAM_M:[2425,1600,535],IM_COUPLER:[2425,950,535],IM_ILLUM_BS:[2425,1425,535],CW_FLIP_BS:[2075,1175,535],CW_FW:[1975,1435,135],CW_ND:[2100,1435,135],CW_LASER:[1100,1435,135],IM_WHITE_SOURCE:[2280,1425,535],IM_CAMERA:[2254.94995,1600,535],SPEC_SIDE:[1205.5,844,586],SIDE_DETECTOR:[1194.93994,844,586],SPEC_SHUTTER:[1571.5,844,586],CW_A1:[2174,1175,535],CW_A2:[2138,1175,535],PM_IRIS:[1865,337,135]},cameras:{NM_01_Survey:{matrix:[[.8441087007522583,-.2621982991695404,.46768853068351746,4460],[.536172091960907,.41278505325317383,-.7362934350967407,-3650],[39681648189571206e-24,.8722732067108154,.48901885747909546,3150],[0,0,0,1]],width:4090}},ports:{OPA:[1,0,0],LASER:[1,0,0],KCB2:[30908619663705394e-24,.7071067690849304,-.7071067690849304],ND:[0,1,0],CHOP:[-1,7549790126404332e-23,0],YAG:[1,0,0],SPEC:[1,0,0],SPEC_EXIT:[-7549790126404332e-23,-1,0],BS_PM:[.7071067690849304,-.7071067690849304,0],BS_QD:[-.7071067690849304,.7071067690849304,0],BS_SRC:[.7071069478988647,-.7071065902709961,0],CCD2:[7549790126404332e-23,1,0],COMB:[.7071067094802856,-.7071068286895752,0],COMMON_L1:[1,0,0],DL1:[.7071067094802856,.7071067690849304,0],DL2:[.7071067094802856,-.7071067690849304,0],F1:[-.7071067690849304,0,.7071067690849304],F2:[.12218325585126877,0,-.9925075173377991],F3:[-.12218325585126877,0,.9925075173377991],F4:[.7071067690849304,0,-.7071067690849304],G1:[-.7071067690849304,.7071068286895752,0],L_P1:[1,6357302595461078e-23,0],L_P2:[0,-1,0],L_RET1:[1,0,0],L_RET2:[1,0,0],L_RET3:[1,0,0],L_SPEC:[-1,7549790126404332e-23,0],L_W:[1,0,0],PH:[0,-1,0],PM_TURN:[-.7071067690849304,-.7071067690849304,0],POWER:[0,1,0],R01:[-.7071067094802856,-.7071067690849304,0],R02:[.70710688829422,.7071066498756409,0],R03:[-.7071066498756409,.70710688829422,0],R04:[-.70710688829422,-.7071066498756409,0],R05:[-.7071066498756409,.70710688829422,0],R06:[.7071066498756409,-.70710688829422,0],R07:[-.7071067690849304,-.7071067094802856,0],R08:[.7071067094802856,.7071067690849304,0],R09:[-.7071067094802856,.7071067690849304,0],SIG_FOLD:[-.7071068286895752,-.7071067094802856,0],SIG_LIFT_HIGH:[-5338507591545749e-23,-.7071067690849304,-.7071067690849304],SIG_LIFT_LOW:[5338507591545749e-23,.7071067690849304,.7071067690849304],SL:[-1,7549790126404332e-23,0],SRC_M1:[.70710688829422,.7071066498756409,0],W01:[-.7071067094802856,-.7071067094802856,0],W02:[.9939860105514526,.10950691252946854,0],W03:[-.9957464337348938,-.09213576465845108,0],W04:[.9987838864326477,.049302197992801666,0],W05:[-.9987838268280029,-.04930272698402405,0],W06:[.7193447947502136,.6946532130241394,0],W07:[.7071068286895752,-.7071067094802856,0],W08:[-.7071067690849304,.7071067690849304,0],W09:[.7071067690849304,-.7071067094802856,0],W10:[.7071068286895752,.7071067094802856,0],W11:[-.7071068286895752,-.7071067094802856,0],CURVE1:[-.7071067094802856,-.7071067690849304,0],CURVE2:[-.986854076385498,-.1616138517856598,0],CURVE3:[.9868539571762085,.16161394119262695,0],AP_W1:[-4371138828673793e-23,-1,0],AP_W2:[1,0,0],AP_W3:[1,0,0],AP_W4:[1,0,0],AP_P1:[1,0,0],AP_P2:[1,0,0],U_W_PLATE:[1,0,0],U_P_PLATE:[1,0,0],P_F1:[-.7071067690849304,0,.7071067690849304],P_F2:[.7071067690849304,0,-.7071067690849304],P_F3:[-.7071067690849304,0,-.7071067690849304],P_F4:[.7071067690849304,0,.7071067690849304],COMMON_ND15:[1,0,0],COMMON_AP:[1,0,0],COMMON_AP2:[1,0,0],L_RET4:[1,0,0],L_SCAN1:[4371138828673793e-23,1,0],L_SCAN2:[4371138828673793e-23,1,0],SIG_FOLD2:[.7071066498756409,-.70710688829422,0],SPEC_FOLD:[-.7071067690849304,.7071067690849304,0],CRYO_EXT:[0,0,1],GALVO_IN:[1,0,0],GALVO_OUT:[0,1,0],CRYO_FOLD1:[-.7071068286895752,-.7071067094802856,0],U_W_BAR:[-4371138828673793e-23,-1,0],PROBE_OUT:[0,1,0],PUMP_OUT:[1,0,0],OPA_INPUT:[0,-1,0],CW_LIFT_LOW:[0,-.7071067690849304,.7071067690849304],CW_LIFT_HIGH:[0,-.7071067690849304,-.7071067690849304],CW_L1:[1,0,0],CW_L2:[1,0,0],IM_L1:[1,-9482846508035436e-24,0],IM_L2:[1,-9482846508035436e-24,0],IM_L3:[1,-9482846508035436e-24,0],IM_CAM_L1:[1,-9482846508035436e-24,0],IM_CAM_L2:[1,-9482846508035436e-24,0],CW_M1:[.7071067690849304,.7071067690849304,0],CW_M2:[-.7071067690849304,-.7071067690849304,0],CW_M3:[.7071067690849304,-.7071067690849304,0],CW_M4:[-.7071067690849304,.7071067690849304,0],CW_M5:[.7071067690849304,-.7071067690849304,0],CW_UPPER_M:[.7071067690849304,-.7071067690849304,0],IM_CAM_M:[.7071067690849304,.7071067690849304,0],IM_COUPLER:[-.7071067690849304,-.7071067690849304,0],IM_ILLUM_BS:[.7071067690849304,.7071067690849304,0],CW_FLIP_BS:[-.7071067690849304,.7071067690849304,0],CW_FW:[1,0,0],CW_ND:[1,0,0],CW_LASER:[1,0,0],IM_WHITE_SOURCE:[1,0,0],IM_CAMERA:[1,0,0],SPEC_SIDE:[-1,0,0],SIDE_DETECTOR:[1,0,0],SPEC_SHUTTER:[1,0,0],CW_A1:[-1,0,0],CW_A2:[-1,0,0],PM_IRIS:[0,-1,0]},routes:[{family:"pump",ids:["PUMP_OUT","R01","R02","P_F1","P_F2","P_F3","P_F4","U_P_PLATE","AP_P1","R03","R04","DL1","DL2","R05","ND","BS_PM","R06","L_P1","CHOP","R07","L_P2","R08","AP_P2","R09","COMB"],points:[[956,458.75,115],[1022.80005,458.75,115],[1022.80005,208.75,115],[1225,208.75,115],[1225,208.75,195],[1325,208.75,195],[1325,208.75,135],[1397.98596,208.75,135],[1494.30005,208.75,135],[1625,208.75,135],[1625,330,135],[1200,330,135],[1200,370,135],[1723.65002,370,135],[1723.65002,443.75,135],[1723.65002,480,135],[1723.65002,575,135],[1760,575,135],[1810.00012,575,135],[1927.94995,575,135],[1927.94995,488.75,135],[1927.94995,380,135],[2019.30005,380,135],[2107.5,380,135],[2107.5,650,135]]},{family:"power_monitor",ids:["BS_PM","PM_TURN","PM_IRIS","POWER"],points:[[1723.65002,480,135],[1865,480,135],[1865,337,135],[1865,250,135]]},{family:"fundamental",ids:["PROBE_OUT","W01","W02","W03","W04","W05","W06","W07","L_W","YAG"],points:[[1152,961,135],[1152,990,135],[960.90002,990,135],[1426.05005,1093.75,135],[960.90002,1110,135],[1426.05005,1172.5,135],[960.90002,1188.75,135],[960.90002,1286.25,135],[1112.09998,1286.25,135],[1208.69995,1286.25,135]]},{family:"probe",ids:["YAG","CURVE1","AP_W1","W08","W09","W10","AP_W2","CURVE2","CURVE3","AP_W3","U_W_PLATE","W11","U_W_BAR","SRC_M1","AP_W4","COMB"],points:[[1208.69995,1286.25,135],[1516.34998,1286.25,135],[1516.34998,1123.75,135],[1516.34998,1008.75,135],[1370.40002,1008.75,135],[1370.40002,931.25,135],[1525,931.25,135],[1819.80005,931.25,135],[1370.40002,780,135],[1511.09998,780,135],[1764.43604,780,135],[1898.44995,780,135],[1898.44995,705,135],[1898.44995,650,135],[1989.14819,650,135],[2107.5,650,135]]},{family:"common_red_white",ids:["COMB","COMMON_ND15","COMMON_AP","COMMON_AP2","COMMON_L1","F1","F2","F3","F4","G1","BS_QD","CRYO_FOLD1","KCB2","CRYO_EXT"],points:[[2107.5,650,135],[2155,650,135],[2210,650,135],[2265,650,135],[2320,650,135],[2375,650,135],[2375,650,535],[2475,650,135],[2475,650,535],[2675,650,535],[2675,950,535],[2800,949.99994,535],[2800,824.99994,535],[2800,825,418]]},{family:"collection",ids:["CRYO_EXT","KCB2","CRYO_FOLD1","BS_QD","L_RET1","IM_COUPLER","L_RET2","L_RET3","L_RET4","GALVO_IN"],points:[[2800,825,418],[2800,824.99994,535],[2800,949.99994,535],[2675,950,535],[2500,950,535],[2425,950,535],[2350,950,535],[2275,950,535],[2175,950,535],[2104,950,535]]},{family:"collection",ids:["GALVO_OUT","L_SCAN1","L_SCAN2","SIG_FOLD","SIG_FOLD2","SIG_LIFT_LOW","SIG_LIFT_HIGH","PH","SPEC_FOLD","L_SPEC","SL","SPEC"],points:[[2075,979,535],[2075,1025,535],[2075,1100,535],[2075,1250,535],[1689.99988,1250,535],[1690,969,535],[1690,969,586],[1690,900.00012,586],[1690,844,586],[1595,844,586],[1552.5,844,586],[1518.49988,844,586]]},{family:"collection",ids:["SPEC_EXIT","CCD2"],points:[[1330.4998779296875,754,586],[1330.4998779296875,714,586]]},{family:"collection",ids:["SPEC_SIDE","SIDE_DETECTOR"],points:[[1205.5,844,586],[1194.93994140625,844,586]]},{family:"cw_pl_660",ids:["CW_LASER","CW_L1","CW_L2","CW_M1","CW_M2","CW_M3","CW_M4","CW_FW","CW_ND","CW_M5","CW_LIFT_LOW","CW_LIFT_HIGH","CW_UPPER_M","CW_A1","CW_A2","CW_FLIP_BS","L_SCAN2","L_SCAN1","GALVO_OUT"],points:[[1100,1435,135],[1250,1435,135],[1375,1435,135],[1600,1435,135],[1600,1085,135],[1850,1085,135],[1850,1435,135],[1975,1435,135],[2100,1435,135],[2200,1435,135],[2200,1725,135],[2200,1725,535],[2200,1175,535],[2174,1175,535],[2138,1175,535],[2075,1175,535],[2075,1100,535],[2075,1025,535],[2075,979,535]]},{family:"cw_pl_660",ids:["GALVO_IN","L_RET4","L_RET3","L_RET2","IM_COUPLER","L_RET1","BS_QD","CRYO_FOLD1","KCB2","CRYO_EXT"],points:[[2104,950,535],[2175,950,535],[2275,950,535],[2350,950,535],[2425,950,535],[2500,950,535],[2675,950,535],[2800,949.9999389648438,535],[2800,824.9999389648438,535],[2800,825,418]]},{family:"collection",ids:["GALVO_OUT","L_SCAN1","L_SCAN2","CW_FLIP_BS","SIG_FOLD","SIG_FOLD2","SIG_LIFT_LOW","SIG_LIFT_HIGH","PH","SPEC_FOLD","L_SPEC","SL","SPEC"],points:[[2075,979,535],[2075,1025,535],[2075,1100,535],[2075,1175,535],[2075,1250,535],[1689.9998779296875,1250,535],[1690,969,535],[1690,969,586],[1690,900.0001220703125,586],[1690,844,586],[1595,844,586],[1552.5,844,586],[1518.4998779296875,844,586]]},{family:"white_illumination",ids:["IM_WHITE_SOURCE","IM_L1","IM_L2","IM_L3","IM_ILLUM_BS","IM_COUPLER","L_RET1","BS_QD","CRYO_FOLD1","KCB2","CRYO_EXT"],points:[[2280,1425,535],[2320,1425,535],[2360,1425,535],[2395,1425,535],[2425,1425,535],[2425,950,535],[2500,950,535],[2675,950,535],[2800,949.9999389648438,535],[2800,824.9999389648438,535],[2800,825,418]]},{family:"white_imaging_return",ids:["CRYO_EXT","KCB2","CRYO_FOLD1","BS_QD","L_RET1","IM_COUPLER","IM_ILLUM_BS","IM_CAM_M","IM_CAM_L2","IM_CAM_L1","IM_CAMERA"],points:[[2800,825,418],[2800,824.9999389648438,535],[2800,949.9999389648438,535],[2675,950,535],[2500,950,535],[2425,950,535],[2425,1425,535],[2425,1600,535],[2385,1600,535],[2325,1600,535],[2254.949951171875,1600,535]]}],layers:{upper:"upper",lift:"lift",F1:"lift",F2:"lift",F3:"lift",F4:"lift",SIG_LIFT_LOW:"upper",SIG_LIFT_HIGH:"upper",CURVE1:"lower",CURVE2:"lower",CURVE3:"lower",AP_W1:"lower",AP_W2:"lower",AP_W3:"lower",AP_W4:"lower",AP_P1:"lower",AP_P2:"lower",U_W_PLATE:"lower",U_P_PLATE:"lower",P_F1:"lower",P_F2:"lower",P_F3:"lower",P_F4:"lower",BS_SRC:"lower",COMB:"lower",OPA:"lower",lower:"lower",BS_PM:"lower",BS_QD:"upper",COMMON_ND15:"lower",COMMON_AP:"lower",COMMON_AP2:"lower",L_RET4:"upper",L_SCAN1:"upper",L_SCAN2:"upper",SIG_FOLD2:"upper",SPEC_FOLD:"upper",CRYO_EXT:"lift",CRYO_FOLD1:"upper",KCB2:"upper",SPEC:"upper",L_RET1:"upper",L_RET2:"upper",L_RET3:"upper",GALVO:"upper",U_W_BAR:"lower",OPA_INPUT:"lower",CW_LIFT_LOW:"lift",CW_LIFT_HIGH:"lift",CW_L1:"lower",CW_L2:"lower",IM_L1:"upper",IM_L2:"upper",IM_L3:"upper",IM_CAM_L1:"upper",IM_CAM_L2:"upper",CW_M1:"lower",CW_M2:"lower",CW_M3:"lower",CW_M4:"lower",CW_M5:"lower",CW_UPPER_M:"upper",IM_CAM_M:"upper",IM_COUPLER:"upper",IM_ILLUM_BS:"upper",CW_FLIP_BS:"upper",insert:"upper",CW_FW:"lower",CW_ND:"lower",CW_LASER:"lower",IM_WHITE_SOURCE:"upper",IM_CAMERA:"upper",SIDE_DETECTOR:"upper",SL:"upper",SPEC_SHUTTER:"upper",CW_A1:"upper",CW_A2:"upper",PH:"upper",L_W:"lower",L_SPEC:"upper",L_P1:"lower",L_P2:"lower",LASER:"lower",YAG:"lower",PM_IRIS:"lower",POWER:"lower",ND:"lower",DELAY_STAGE:"lower",CHOP:"lower",DL1:"lower",DL2:"lower",PM_TURN:"lower",R01:"lower",R02:"lower",R03:"lower",R04:"lower",R05:"lower",R06:"lower",R07:"lower",R08:"lower",R09:"lower",SRC_M1:"lower",W01:"lower",W02:"lower",W03:"lower",W04:"lower",W05:"lower",W06:"lower",W07:"lower",W08:"lower",W09:"lower",W10:"lower",W11:"lower",COMMON_L1:"lower",G1:"upper",CCD2:"upper",SIG_FOLD:"upper",blade:"upper"},closed:[1571.800048828125,844,586],finishes:[["CAMERA_REFERENCE_RECEIVER",[.014999999664723873,.02199999988079071,.02500000037252903],0,.20000000298023224],["CONTROLLED_DARK_housing__grey_lid",[.14000000059604645,.15000000596046448,.1599999964237213],.3499999940395355,.6000000238418579],["CONTROLLED_DARK_housing__grey_lid",[.14000000059604645,.15000000596046448,.1599999964237213],.3499999940395355,.6000000238418579],["CW_VARIABLE_ND_REFERENCE",[.09000000357627869,.10999999940395355,.10000000149011612],0,.15000000596046448],["HEX_A2_broached_reference",[.3199999928474426,.3400000035762787,.36000001430511475],1,.47999998927116394],["HEX_A2_satin_reference",[.3199999928474426,.3400000035762787,.36000001430511475],1,.3199999928474426],["LP_housing_red",[.30000001192092896,.009999999776482582,.017999999225139618],.3799999952316284,.3199999928474426],["LP_black_anodized",[.03500000014901161,.04500000178813934,.05999999865889549],.550000011920929,.30000001192092896],["LP_detector",[.03500000014901161,.017999999225139618,.032999999821186066],.30000001192092896,.25],["LP_enclosure_grey",[.2199999988079071,.27000001072883606,.3199999928474426],.699999988079071,.3799999952316284],["LP_modeled_polymer",[.04500000178813934,.052000001072883606,.057999998331069946],0,.550000011920929],["LP_optical_glass",[.36000001430511475,.5199999809265137,.5600000023841858],0,.11999999731779099],["LP_print",[.7200000286102295,.7300000190734863,.7200000286102295],0,.550000011920929],["LP_reflective_coating",[.7300000190734863,.7699999809265137,.800000011920929],.9599999785423279,.05999999865889549],["LP_satin_stainless",[.46000000834465027,.5199999809265137,.5899999737739563],.8799999952316284,.23000000417232513],["LP_warm_BE1",[.4000000059604645,.25999999046325684,.10000000149011612],.8199999928474426,.3100000023841858],["NEW_REFERENCE_OPTICAL_GLASS",[.20000000298023224,.3199999928474426,.36000001430511475],0,.07999999821186066],["NM \u2022 camera black",[.008999999612569809,.012000000104308128,.017999999225139618],.23999999463558197,.46000000834465027],["NM \u2022 gradient glass | display only",[.1599999964237213,.15000000596046448,.14499999582767487],0,.08799999952316284],["NM \u2022 machined steel",[.3700000047683716,.4000000059604645,.4399999976158142],.8399999737739563,.27000001072883606],["NM \u2022 natural anodized",[.47999998927116394,.5,.5299999713897705],.6800000071525574,.3700000047683716],["NM \u2022 oxide extrusion",[.026000000536441803,.03400000184774399,.04800000041723251],.6200000047683716,.3199999928474426],["NM \u2022 viewing target",[.1599999964237213,.027000000700354576,.017000000923871994],.18000000715255737,.5199999809265137],["PM_ND15_UNCONFIRMED_INSERT",[.10000000149011612,.07999999821186066,.054999999701976776],0,.11999999731779099],["PROBE_PASSIVE_ND_UNKNOWN",[.09000000357627869,.09000000357627869,.09000000357627869],0,.11999999731779099],["REVIEW_housing_textured_black",[.03799999877810478,.04100000113248825,.04500000178813934],.2800000011920929,.5199999809265137],["REVIEW_housing_textured_black",[.04500000178813934,.04899999871850014,.052000001072883606],.30000001192092896,.46000000834465027],["fixture_YAG",[.36000001430511475,.5199999809265137,.5600000023841858],0,.11999999731779099],["resource_hp_black_anodized_mount",[.05000000074505806,.06199999898672104,.07800000160932541],.47999998927116394,.36000001430511475],["resource_hp_black_anodized_mount.001",[.05000000074505806,.06199999898672104,.07800000160932541],.47999998927116394,.36000001430511475],["resource_hp_satin_silver_metal.005",[.6200000047683716,.6399999856948853,.6399999856948853],.9200000166893005,.20000000298023224]]};var bi={F1:{name:"F1",lo:[2326.051025578496,508.98660648725445,80.62457186291817],hi:[2422.180699126533,676.4146467722522,151.61362224314922],count:110968,indices:368118,bytes:552153,ib:130768,offset:0,id:0},F2:{name:"F2",lo:[2322.697541104798,508.9865232259656,496.182403113251],hi:[2399.249878021249,676.4147071296921,579.004850833918],count:110968,indices:368118,bytes:536723,ib:130770,offset:0,id:1},F3:{name:"F3",lo:[2450.750122939578,508.98663783542196,90.99514759016063],hi:[2523.4438734079117,676.4148296531324,176.99630850938627],count:110968,indices:368118,bytes:536765,ib:130768,offset:0,id:2},F4:{name:"F4",lo:[2427.819300254509,508.9863547726145,505.1283908025424],hi:[2525.121044852349,676.4147721958337,582.4133239880636],count:110968,indices:368118,bytes:550459,ib:130768,offset:0,id:3},SIG_LIFT_LOW:{name:"SIG_LIFT_LOW",lo:[1663.5703484147245,925.1975876382626,490.1783942715567],hi:[1831.0000702614004,1006.4778710585489,582.1534741610789],count:63835,indices:203502,bytes:313568,ib:71735,offset:0,id:4},SIG_LIFT_HIGH:{name:"SIG_LIFT_HIGH",lo:[1663.5702802563467,929.3437465480205,568.9996378842989],hi:[1831.0003595586466,1012.8022353030651,651.2951041826442],count:63835,indices:203502,bytes:314609,ib:71735,offset:0,id:5},CURVE1:{name:"CURVE1",lo:[1477.5645612865396,1240.1565322320125,-6],hi:[1561.1716096004702,1330.0521957447945,161.42942810058594],count:65399,indices:212364,bytes:320875,ib:74757,offset:0,id:6},CURVE2:{name:"CURVE2",lo:[1814.4068774447546,906.9784445382381,-6],hi:[1902.49093767695,962.6767101707068,161.42942810058594],count:65399,indices:212364,bytes:316609,ib:74757,offset:0,id:7},CURVE3:{name:"CURVE3",lo:[1329.283776145789,748.5732927957341,-6],hi:[1393.6575775345377,841.3117760748901,161.42942810058594],count:65399,indices:212364,bytes:313664,ib:74757,offset:0,id:8},AP_W1:{name:"AP_W1",lo:[1494.5059354747643,1056.178475984958,-6],hi:[1542.8882170879679,1139.6218624729545,165.2260018821661],count:75137,indices:233832,bytes:321873,ib:82094,offset:0,id:9},AP_W2:{name:"AP_W2",lo:[1465.111915351461,887.6204194932379,-6],hi:[1540.871862411499,954.7259355237517,165.226001656903],count:75137,indices:233832,bytes:319668,ib:82094,offset:0,id:10},AP_W3:{name:"AP_W3",lo:[1481.6851112340191,758.1560210347778,-6],hi:[1529.3022271224545,846.7271818022664,165.226001656903],count:75137,indices:233832,bytes:322892,ib:82094,offset:0,id:11},AP_W4:{name:"AP_W4",lo:[1984.8810358754765,594.7645752315839,-6],hi:[2053.278628115928,673.4759355237517,157.59206006690596],count:109285,indices:338574,bytes:464977,ib:117923,offset:0,id:12},AP_P1:{name:"AP_P1",lo:[1478.428186416626,186.90599051719965,-6],hi:[1556.8521442486363,247.93981286839517,165.226001656903],count:75137,indices:233832,bytes:320427,ib:82094,offset:0,id:13},AP_P2:{name:"AP_P2",lo:[2003.428186416626,358.15599051719965,-6],hi:[2088.1414129448726,403.47593552375173,165.226001656903],count:75137,indices:233832,bytes:322273,ib:82094,offset:0,id:14},U_W_PLATE:{name:"U_W_PLATE",lo:[1699.2783356970485,761.6477497253672,-6],hi:[1783.171911239624,804.7332715606171,150.22465335581157],count:64489,indices:211578,bytes:289955,ib:74465,offset:0,id:15},U_P_PLATE:{name:"U_P_PLATE",lo:[1382.6990152112342,139.24482615434408,-6],hi:[1419.0534475643499,232.22587448859545,150.22465335581157],count:64262,indices:210216,bytes:291818,ib:73956,offset:0,id:16},P_F1:{name:"P_F1",lo:[1208.1172213349182,67.73664138732701,67.58691997053533],hi:[1272.1806991265332,235.1646467722522,173.18097449804577],count:110968,indices:368118,bytes:552101,ib:130768,offset:0,id:17},P_F2:{name:"P_F2",lo:[1155.09275305031,67.7364838807099,178.38659324601386],hi:[1241.8830283305776,235.1647071296921,251.79641316574953],count:110968,indices:368118,bytes:548806,ib:130770,offset:0,id:18},P_F3:{name:"P_F3",lo:[1308.3865604608377,67.73662157367542,178.11709711859893],hi:[1372.4132654843959,235.16482965313247,275.7888379079852],count:110968,indices:368118,bytes:548635,ib:130768,offset:0,id:19},P_F4:{name:"P_F4",lo:[1261.3920839562843,67.73640812960875,87.81927580394083],hi:[1341.6134470811799,235.16477219583354,176.54025326548742],count:110968,indices:368118,bytes:551075,ib:130768,offset:0,id:20},BS_SRC:{name:"BS_SRC",lo:[916.999998949107,840,-6],hi:[1220,961.0000011324685,178.5],count:105317,indices:347826,bytes:488605,ib:123254,offset:0,id:21},COMB:{name:"COMB",lo:[2058.8700076395635,631.6801850189879,-6],hi:[2159.0827759186486,698.3487061124955,161.41357802408993],count:96005,indices:319854,bytes:475260,ib:113509,offset:0,id:22},OPA:{name:"OPA",lo:[54.999977340129476,279.99987540655366,0],hi:[956.0000009272586,620.0001245934463,196],count:25354,indices:78324,bytes:97249,ib:27781,offset:0,id:23},BS_PM:{name:"BS_PM",lo:[1654.9332104750015,461.9495953227238,-5.999999642372131],hi:[1741.9698295362975,543.9343769912111,161.4134523431316],count:96453,indices:321198,bytes:478561,ib:113990,offset:0,id:24},BS_QD:{name:"BS_QD",lo:[2626.370011212072,896.4943110351414,424],hi:[2693.050089827193,998.3488262291808,561.4135910147634],count:96389,indices:321006,bytes:469617,ib:113804,offset:0,id:25},COMMON_ND15:{name:"COMMON_ND15",lo:[2138.6947141854907,634.125,-5.999999642372131],hi:[2202.4058966988705,707.1604978420346,150.88658142089844],count:56630,indices:181146,bytes:252480,ib:63681,offset:0,id:26},COMMON_AP:{name:"COMMON_AP",lo:[2177.317137164857,584.4341507561458,-6],hi:[2228.023561444881,673.4759355237517,165.226001656903],count:75201,indices:234024,bytes:322636,ib:82160,offset:0,id:27},COMMON_AP2:{name:"COMMON_AP2",lo:[2236,599.0000600577683,-6],hi:[2294,683,165.226001656903],count:55434,indices:175998,bytes:243505,ib:62508,offset:0,id:28},L_RET4:{name:"L_RET4",lo:[2138.7516872070555,893.5820202913128,424],hi:[2203.219509591265,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:275846,ib:79499,offset:0,id:29},L_SCAN1:{name:"L_SCAN1",lo:[2022.0624021579133,1009.1281374894196,424.00000035762787],hi:[2090.875,1077.2093316383925,550.8865814208984],count:47406,indices:151914,bytes:208841,ib:53448,offset:0,id:30},L_SCAN2:{name:"L_SCAN2",lo:[2022.0628940088645,1084.1281374894197,424],hi:[2090.875,1152.209943932723,550.8865814208984],count:47406,indices:151914,bytes:208829,ib:53448,offset:0,id:31},SIG_FOLD2:{name:"SIG_FOLD2",lo:[1646.1120320326763,1191.0335601190632,423.99998474121094],hi:[1707.3035060968596,1294.9070982152025,561.4294281005859],count:65013,indices:206970,bytes:312590,ib:72785,offset:0,id:32},SPEC_FOLD:{name:"SPEC_FOLD",lo:[1633.8449531710144,799.0927872054449,423.99998474121094],hi:[1733.8878675005903,860.914595643686,612.4294281005859],count:65028,indices:206994,bytes:309691,ib:72883,offset:0,id:33},CRYO_EXT:{name:"CRYO_EXT",lo:[2520,580,-6],hi:[3e3,1070,424],count:27854,indices:85626,bytes:111566,ib:30220,offset:0,id:34},CRYO_FOLD1:{name:"CRYO_FOLD1",lo:[2761.9001469789314,911.8998358142834,424],hi:[2842.3738996649226,1007.1520948740235,573.1000060918843],count:110842,indices:376281,bytes:543166,ib:134763,offset:0,id:35},KCB2:{name:"KCB2",lo:[2761.9001009984863,782.6157676845685,430],hi:[2838.1001095572824,914.4398538399416,577.3737282148734],count:142492,indices:482937,bytes:708652,ib:172402,offset:0,id:36},SPEC:{name:"SPEC",lo:[1202.739991471339,748.9999918968373,430],hi:[1518.4998829985896,1318.2000492761256,652.2750244140625],count:12390,indices:40035,bytes:54493,ib:14298,offset:0,id:37},L_RET1:{name:"L_RET1",lo:[2461.7382894796533,880.7139045574277,423.99998474121094],hi:[2507.398780822754,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:278914,ib:79498,offset:0,id:38},L_RET2:{name:"L_RET2",lo:[2313.752062689795,893.5817506844978,423.99998474121094],hi:[2378.219942322412,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:275937,ib:79498,offset:0,id:39},L_RET3:{name:"L_RET3",lo:[2238.751870206812,893.5820490900805,424],hi:[2303.2199526683253,977.9400005007495,562.9308815002441],count:63496,indices:221874,bytes:275905,ib:79498,offset:0,id:40},GALVO:{name:"GALVO",lo:[2038,913,424],hi:[2127.000001050893,1002.0000012834644,561],count:9348,indices:28236,bytes:44637,ib:9774,offset:0,id:41},U_W_BAR:{name:"U_W_BAR",lo:[1842.4342957056724,688.9566720907969,-5.999999642372131],hi:[1921.9259477864928,753.8174214072424,150.88658142089844],count:56630,indices:181146,bytes:251300,ib:63681,offset:0,id:42},OPA_INPUT:{name:"OPA_INPUT",lo:[850,425,-6],hi:[950,920.75,178.5],count:13688,indices:41712,bytes:61035,ib:14632,offset:0,id:43},CW_LIFT_LOW:{name:"CW_LIFT_LOW",lo:[2173.967313167787,1708.1179343437668,87.54843181683691],hi:[2246.1629769414553,1866.0134583917006,199.76432214733563],count:112442,indices:372462,bytes:555289,ib:132309,offset:0,id:44},CW_LIFT_HIGH:{name:"CW_LIFT_HIGH",lo:[2173.5875866062192,1708.1177962120046,473.4650526125779],hi:[2250.13151854214,1866.0138668575682,582.4515260425037],count:112520,indices:372687,bytes:555949,ib:132411,offset:0,id:45},CW_L1:{name:"CW_L1",lo:[1193.483665010379,1386.788492864198,-6],hi:[1265.871862411499,1458.475996558908,150.88658142089844],count:56630,indices:181146,bytes:251119,ib:63681,offset:0,id:46},CW_L2:{name:"CW_L2",lo:[1318.4834193679999,1386.7887543175748,-6],hi:[1390.871862411499,1458.475996558908,150.88658142089844],count:56630,indices:181146,bytes:251176,ib:63681,offset:0,id:47},IM_L1:{name:"IM_L1",lo:[2301.6301764810196,1409.125,423.99998474121094],hi:[2338.5960083561367,1494.098509783973,550.8865814208984],count:47406,indices:151914,bytes:212945,ib:53449,offset:0,id:48},IM_L2:{name:"IM_L2",lo:[2337.4806583378886,1356.5117580870992,423.99998474121094],hi:[2378.3818648202696,1448.4823015167835,550.8865814208984],count:47406,indices:151914,bytes:211356,ib:53449,offset:0,id:49},IM_L3:{name:"IM_L3",lo:[2378.3820833932004,1409.125,423.99998474121094],hi:[2440.5611838995883,1483.5508615330782,550.8865814208984],count:47662,indices:152682,bytes:210197,ib:53705,offset:0,id:50},IM_CAM_L1:{name:"IM_CAM_L1",lo:[2306.81494390877,1530.489723118038,423.99998474121094],hi:[2343.15584676042,1623.4823015167835,550.8865814208984],count:47406,indices:151914,bytes:212195,ib:53449,offset:0,id:51},IM_CAM_L2:{name:"IM_CAM_L2",lo:[2357.681210254432,1532.6407935503612,423.99998474121094],hi:[2403.284443505878,1623.4823015167835,550.8865814208984],count:47406,indices:151914,bytes:211198,ib:53449,offset:0,id:52},CW_M1:{name:"CW_M1",lo:[1583.0853203134193,1417.6964958274111,-5.999999642372131],hi:[1673.3630023952644,1482.808064345416,161.42942810058594],count:64949,indices:206778,bytes:321290,ib:72840,offset:0,id:53},CW_M2:{name:"CW_M2",lo:[1555.0929546673865,1041.1121348120041,-6],hi:[1616.914769068835,1140.7159141791847,161.42942810058594],count:64949,indices:206778,bytes:320471,ib:72840,offset:0,id:54},CW_M3:{name:"CW_M3",lo:[1832.6965698580848,1040.0927194507942,-6],hi:[1893.888044692868,1140.8992280746775,161.42942810058594],count:64949,indices:206778,bytes:320627,ib:72840,offset:0,id:55},CW_M4:{name:"CW_M4",lo:[1776.4032994454792,1418.0853203134193,-6],hi:[1867.3033821022764,1482.3380885408037,161.42942810058594],count:64949,indices:206778,bytes:321171,ib:72840,offset:0,id:56},CW_M5:{name:"CW_M5",lo:[2182.6966419644878,1390.0926040999761,-6],hi:[2243.8881116412153,1490.899412447381,161.42942810058594],count:64949,indices:206778,bytes:320672,ib:72840,offset:0,id:57},CW_UPPER_M:{name:"CW_UPPER_M",lo:[2182.6962603504644,1130.0926673396707,424.00000035762787],hi:[2277.7554407455755,1191.914480237083,561.4294281005859],count:64949,indices:206778,bytes:312990,ib:72719,offset:0,id:58},IM_CAM_M:{name:"IM_CAM_M",lo:[2408.085482234699,1572.65674920247,423.99998474121094],hi:[2498.5379470079242,1643.8879057758702,561.4294281005859],count:64949,indices:206778,bytes:312374,ib:72720,offset:0,id:59},IM_COUPLER:{name:"IM_COUPLER",lo:[2376.3828219756883,901.6390680107197,423.9998016357422],hi:[2443.050651868375,1002.4300586756301,561.4134962284996],count:96389,indices:321006,bytes:472013,ib:113804,offset:0,id:60},IM_ILLUM_BS:{name:"IM_ILLUM_BS",lo:[2406.680125752677,1371.6399426475805,423.9998016357422],hi:[2473.348643123712,1473.6297446473031,561.4135926346983],count:96389,indices:321006,bytes:468446,ib:113804,offset:0,id:61},CW_FLIP_BS:{name:"CW_FLIP_BS",lo:[2040.99468273146,1128.4711708838415,423.99981689453125],hi:[2125.619472692716,1216.6136490977974,523.9046824552373],count:151145,indices:599298,bytes:768091,ib:219556,offset:0,id:62},insert:{name:"insert",lo:[2026.6388864390733,1156.9497159523814,423.99981689453125],hi:[2125.619472692716,1223.617542868354,561.4132541694439],count:151145,indices:599298,bytes:796389,ib:219556,offset:0,id:63},CW_FW:{name:"CW_FW",lo:[1922.887939453125,1345.2020263671875,-6],hi:[2012.887939453125,1455.2020263671875,183.58321352858502],count:102901,indices:445068,bytes:557175,ib:166254,offset:0,id:64},CW_ND:{name:"CW_ND",lo:[2043.1817124741065,1335.7356642580235,-6.00018310546875],hi:[2114.69330550988,1516.959503473427,153.0339967922885],count:225896,indices:723060,bytes:984132,ib:254366,offset:0,id:65},CW_LASER:{name:"CW_LASER",lo:[1010,1380,-6],hi:[1123.0000005069014,1490,156],count:6218,indices:18462,bytes:28020,ib:6482,offset:0,id:66},IM_WHITE_SOURCE:{name:"IM_WHITE_SOURCE",lo:[2200,1370,423.99998474121094],hi:[2300,1480,555],count:4490,indices:13290,bytes:20955,ib:4728,offset:0,id:67},IM_CAMERA:{name:"IM_CAMERA",lo:[2234.7056723277774,1576.5176991484627,423.9998016357422],hi:[2276.416080378961,1668.3261419432747,558.621999907141],count:237462,indices:828696,bytes:1067655,ib:294922,offset:0,id:68},SIDE_DETECTOR:{name:"SIDE_DETECTOR",lo:[1035.5196531348608,784.9449996074014,526.9449996074014],hi:[1215.4999953777026,903.0550003925986,645.0550003925986],count:16498,indices:49551,bytes:74012,ib:17056,offset:0,id:69},SL:{name:"SL",lo:[1500.5,807,538.375],hi:[1566.6242340672136,881,633.625],count:14749,indices:47022,bytes:65947,ib:16709,offset:0,id:70},SPEC_SHUTTER:{name:"SPEC_SHUTTER",lo:[1556.4999998743378,807,538.375],hi:[1577.5000247955322,881,633.625],count:10072,indices:30510,bytes:44689,ib:10811,offset:0,id:71},CW_A1:{name:"CW_A1",lo:[2150.517697090438,1153.156082069934,424.00001513957886],hi:[2192.154937759023,1244.5087002429063,565.2260169156921],count:74758,indices:232788,bytes:322263,ib:81649,offset:0,id:72},CW_A2:{name:"CW_A2",lo:[2100.0938736739226,1111.7739891373894,424.00001513957886],hi:[2155.5985266273365,1196.869483999979,565.2260169156921],count:74758,indices:232788,bytes:320930,ib:81649,offset:0,id:73},PH:{name:"PH",lo:[1666.5178949190517,881.8150305914394,423.9999544620569],hi:[1759.5105633695275,918.1559330121095,616.2260171409552],count:74773,indices:232812,bytes:322196,ib:81747,offset:0,id:74},L_W:{name:"L_W",lo:[1057.0999752273976,1231.2499995621122,-6],hi:[1141.0999755859375,1324.25,150.22465335581157],count:37919,indices:140412,bytes:171082,ib:49973,offset:0,id:75},L_SPEC:{name:"L_SPEC",lo:[1543.9999996414601,806,423.99998474121094],hi:[1666.0000009025316,912.3313126122157,610.5000115839682],count:62405,indices:195282,bytes:263594,ib:68375,offset:0,id:76},L_P1:{name:"L_P1",lo:[1727.3176176259285,509.4339717208759,-6],hi:[1778.0237304886696,598.4759355237517,150.22465335581157],count:52260,indices:181248,bytes:227110,ib:63530,offset:0,id:77},L_P2:{name:"L_P2",lo:[1912.0748291015625,446.90617231617944,-5.999999284744263],hi:[1988.9751238391182,505.90331348194377,150.2246537029306],count:52260,indices:181248,bytes:225021,ib:63530,offset:0,id:78},LASER:{name:"LASER",lo:[251.99997026920568,844.9999702692057,0],hi:[917.0000038027761,1345.0000297307943,246],count:10488,indices:33468,bytes:45469,ib:11860,offset:0,id:79},YAG:{name:"YAG",lo:[1152.8521924962192,1270.2451137327032,-6],hi:[1232.1822984349753,1335.266423703884,147.50000017484555],count:45362,indices:142020,bytes:194656,ib:49618,offset:0,id:80},PM_IRIS:{name:"PM_IRIS",lo:[1798.0759311036318,308.20773353299865,-6],hi:[1888.4759966146178,355.2297112226406,165.2260018821661],count:74709,indices:232620,bytes:320745,ib:81681,offset:0,id:81},POWER:{name:"POWER",lo:[1795.5282660115026,230.0673711027148,-6],hi:[1888.4821031224753,266.4684317706426,150.23317872521295],count:67940,indices:217026,bytes:304015,ib:76302,offset:0,id:82},ND:{name:"ND",lo:[1594,399.9999995219473,-6],hi:[1906,470,147.50000013589622],count:318378,indices:1055232,bytes:1351524,ib:367486,offset:0,id:83},DELAY_STAGE:{name:"DELAY_STAGE",lo:[1035,288,-6.000000238418579],hi:[1525,412,44.45000019073486],count:16448,indices:48708,bytes:68928,ib:17190,offset:0,id:84},CHOP:{name:"CHOP",lo:[1784.9999811650116,515.000051617662,-6.399999976158142],hi:[1875.831832704212,635.0000704526504,150.79986337965295],count:309123,indices:941046,bytes:1371771,ib:319624,offset:0,id:85},DL1:{name:"DL1",lo:[1155.0512222640386,286.07038445253465,38.45000648498535],hi:[1245.3229763475701,369.4146630793721,161.42942810058594],count:64373,indices:205062,bytes:308812,ib:72106,offset:0,id:86},DL2:{name:"DL2",lo:[1129.532885187665,337.20616033014994,38.450002670288086],hi:[1217.2619761995747,414.94877773596136,161.42942810058594],count:64373,indices:205062,bytes:309859,ib:72106,offset:0,id:87},PM_TURN:{name:"PM_TURN",lo:[1848.126995322069,462.7381172774303,-6],hi:[1909.948811227554,559.6118731662311,161.42942810058594],count:64373,indices:205062,bytes:317787,ib:72227,offset:0,id:88},R01:{name:"R01",lo:[1005.927189228245,441.4881108266163,-6],hi:[1101.74486493672,502.67957611588827,141.42942810058594],count:64373,indices:205062,bytes:319285,ib:72227,offset:0,id:89},R02:{name:"R02",lo:[952.1967370096863,155.9705447744882,-6],hi:[1039.6730850327394,226.01181812300547,141.42942810058594],count:64373,indices:205062,bytes:318846,ib:72227,offset:0,id:90},R03:{name:"R03",lo:[1576.9909958586195,163.8011634334207,-6],hi:[1668.9296060336778,244.81561989028023,161.42942810058594],count:64373,indices:205062,bytes:315578,ib:72227,offset:0,id:91},R04:{name:"R04",lo:[1608.1271278871454,308.3896747422616,-6],hi:[1701.0489547295774,373.9295437105195,161.42942810058594],count:64373,indices:205062,bytes:317940,ib:72227,offset:0,id:92},R05:{name:"R05",lo:[1706.3881702848003,325.05113071130427,-6],hi:[1799.7112735866929,391.49706793211317,161.42942810058594],count:64373,indices:205062,bytes:317722,ib:72227,offset:0,id:93},R06:{name:"R06",lo:[1679.7204304701763,558.1270423359456,-6],hi:[1740.9119045343596,651.4189111531623,161.42942810058594],count:64373,indices:205062,bytes:318612,ib:72227,offset:0,id:94},R07:{name:"R07",lo:[1908.3495162855252,557.7382996154679,-5.999999642372131],hi:[1972.8985000799348,651.7341843261629,161.42942810058594],count:64373,indices:205062,bytes:317729,ib:72227,offset:0,id:95},R08:{name:"R08",lo:[1848.6925159445036,336.0702587816256,-6],hi:[1944.823156807609,397.2617277271106,161.42942810058594],count:64373,indices:205062,bytes:318212,ib:72227,offset:0,id:96},R09:{name:"R09",lo:[2090.2381458707378,335.0512832991949,-6],hi:[2171.6327262444283,420.96363110889433,161.42942810058594],count:64373,indices:205062,bytes:316375,ib:72227,offset:0,id:97},SRC_M1:{name:"SRC_M1",lo:[1853.6284074999387,573.4552786412278,-6],hi:[1915.4502151596926,667.389137458943,161.42942810058594],count:64949,indices:206778,bytes:321091,ib:72840,offset:0,id:98},W01:{name:"W01",lo:[1134.999808551208,972.6109050920172,-6],hi:[1227.3408273817295,1033.8023769624726,161.42942810058594],count:64949,indices:206778,bytes:321696,ib:72840,offset:0,id:99},W02:{name:"W02",lo:[920.8702918495023,960.2637615076111,-6],hi:[1000.4363168978678,1040.0274766795264,161.42942810058594],count:64949,indices:206778,bytes:310196,ib:72840,offset:0,id:100},W03:{name:"W03",lo:[1371.06650946534,1069.2593616271786,-6],hi:[1465.6942258041156,1122.9064429932896,161.42942810058594],count:64949,indices:206778,bytes:311985,ib:72840,offset:0,id:101},W04:{name:"W04",lo:[922.254977518028,1082.3063697167656,-6],hi:[997.4176268575993,1163.76133511318,161.42942810058594],count:64949,indices:206778,bytes:307208,ib:72840,offset:0,id:102},W05:{name:"W05",lo:[1421.7828349027595,1147.5418275780576,-6],hi:[1464.8452795069556,1241.2226322709794,161.42942810058594],count:64949,indices:206778,bytes:310856,ib:72840,offset:0,id:103},W06:{name:"W06",lo:[915.9441464889446,1145.078447869797,-6],hi:[994.4961763125596,1238.7677142318626,161.42942810058594],count:64949,indices:206778,bytes:318680,ib:72840,offset:0,id:104},W07:{name:"W07",lo:[917.0978453842486,1269.2496759861315,-5.999999642372131],hi:[978.289318025304,1365.7164659276282,161.42942810058594],count:64949,indices:206778,bytes:321178,ib:72840,offset:0,id:105},W08:{name:"W08",lo:[1479.2994740246868,941.3194116119557,-6],hi:[1560.1522071617126,1025.7503582102318,161.42942810058594],count:64949,indices:206778,bytes:319601,ib:72840,offset:0,id:106},W09:{name:"W09",lo:[1299.0342588724134,991.749553915819,-6],hi:[1387.789318025304,1059.9547168310214,161.42942810058594],count:64949,indices:206778,bytes:320638,ib:72840,offset:0,id:107},W10:{name:"W10",lo:[1297.493605284938,887.4475840307541,-6],hi:[1387.4004258071163,959.7490627823397,161.42942810058594],count:64949,indices:206778,bytes:319964,ib:72840,offset:0,id:108},W11:{name:"W11",lo:[1881.4498817933954,762.6109661271735,-5.999999642372131],hi:[1977.9342560003206,823.8024379976289,161.42942810058594],count:64949,indices:206778,bytes:321170,ib:72840,offset:0,id:109},COMMON_L1:{name:"COMMON_L1",lo:[2301.6186343271406,634.125,-6],hi:[2342.519821651006,718.4885659301817,150.88658142089844],count:56694,indices:181338,bytes:256109,ib:63747,offset:0,id:110},G1:{name:"G1",lo:[2657.1745282569977,605.0929101856575,424],hi:[2718.8881667631804,707.1394846855935,561.4294281005859],count:64949,indices:206778,bytes:321954,ib:72719,offset:0,id:111},CCD2:{name:"CCD2",lo:[1225.4998779296875,539,491],hi:[1440.4998908002628,749.0000065838199,870.238881295018],count:7456,indices:22404,bytes:34238,ib:7720,offset:0,id:112},SIG_FOLD:{name:"SIG_FOLD",lo:[2058.0850761727943,1232.6963737570986,424.00000035762787],hi:[2119.90688756617,1327.7553085480097,561.4294281005859],count:64949,indices:206778,bytes:313002,ib:72719,offset:0,id:113}};function ah(i,e,t,n,s,r){let o=[],a=0,c=()=>{},l="",h=0,u=0,f=0,p=new Map,g=new Set,_=[],m={downloads:0,cancelled:0,evicted:0};function d(){clearTimeout(u);let A=o.filter(I=>!e.has(I)&&!g.has(I));if(A.length&&performance.now()-h<360){r(""),u=setTimeout(d,370);return}r(A.length?"Detail \xB7 "+(o.length-A.length-g.size)+" / "+o.length:g.size?"Some details are unavailable. The overview is still active.":"",g.size>0&&!A.length)}function w(){let A=0;for(let I of e.keys())A+=i[I].indices/3;for(let[I,y]of e){if(e.size<=22&&A<=27e5)break;o.includes(I)||(A-=i[I].indices/3,n.remove(y),y.traverse(M=>M.geometry.dispose()),e.delete(I),m.evicted++)}}async function T(A){let I=new AbortController;p.set(A,I);let y=setTimeout(()=>I.abort(),18e3);try{let M=await fetch("./hd/"+A+".bin",{signal:I.signal,priority:A===l?"high":"low"});if(!M.ok)throw Error("HTTP "+M.status);let C=await M.arrayBuffer();if(clearTimeout(y),p.get(A)!==I)return;let B=await t(C,[i[A]]),z=B.children[0];if(p.get(A)!==I||!o.includes(A)){z.traverse(q=>q.geometry.dispose());return}z.visible=!1,m.downloads++,n.add(z),e.set(A,z),w();let V=()=>{f=0,s(!0),c()};A===l?(clearTimeout(f),V()):f||(f=setTimeout(V,75))}catch(M){p.get(A)===I&&(g.add(A),console.warn("HD "+A+": "+M.message))}finally{clearTimeout(y),p.get(A)===I&&(p.delete(A),d(),v())}}function v(){if(!document.hidden)for(;_.length&&p.size<2;){let A=_[0];if(A!==l&&p.has(l))return;_.shift(),!p.has(A)&&!e.has(A)&&!g.has(A)&&T(A)}}function R(A,I,y){if(c=y,I===l&&A.length===o.length&&A.every(C=>o.includes(C)))return;clearTimeout(a),_.length=0,(l!==I||!o.length)&&(h=performance.now()),l=I,o=A;for(let C of g)o.includes(C)||g.delete(C);for(let[C,B]of p)(!o.includes(C)||l&&!e.has(l)&&C!==l)&&(p.delete(C),B.abort(),m.cancelled++);for(let C of o)if(e.has(C)){let B=e.get(C);e.delete(C),e.set(C,B)}s(),l&&!e.has(l)&&!p.has(l)&&(_.push(l),v());let M=()=>{a=0,_.push(...o.filter(C=>!e.has(C)&&!p.has(C))),v(),d()};A.some(C=>!e.has(C)&&C!==l)&&(a=setTimeout(M,145)),d()}function P(){g.clear(),_.push(...o),v(),d()}return document.addEventListener("visibilitychange",v),{schedule:R,retry:P,used:A=>o.includes(A),stats:()=>({...m,requested:o,hd:o.filter(A=>e.has(A)),busy:!!(a||f||p.size||_.length),bad:[...g],cache:e.size,cachedTriangles:[...e.keys()].reduce((A,I)=>A+i[I].indices/3,0)})}}function lh(i,e,t,n,s){let r=[],o=1,a=!1,c,l=0,h=0,u=!1,f=d=>{t.remove(d),d.traverse(w=>w.geometry.dispose())},p=d=>!i.has(d)||i.get(d).userData.level<o;async function g(){if(a||u||document.hidden)return;let d=r.filter(p);if(!d.length)return;let w=o;a=!0;let T=setTimeout(()=>s("Loading fine detail\u2026"),440);try{let v=await e(null,{cpu:!0,selected:d,level:w});l++;for(let R of v.children.slice()){if(!r.includes(R.name)){f(R);continue}let P=i.get(R.name);P&&f(P),R.userData.level=w,R.visible=!1,t.add(R),i.set(R.name,R)}for(let[R,P]of i){if(i.size<=22)break;r.includes(R)||(f(P),i.delete(R),h++)}n(!0),c()}catch(v){u=r.some(p),console.warn("Detail load failed:",v.message)}finally{clearTimeout(T),a=!1,s(u?"Some details are unavailable. The bench is still interactive.":"",u),u||g()}}function _(d,w,T,v){c=T;let R=v>18?2:1;r.length===d.length&&d.every(P=>r.includes(P))&&R===o||(r=d,o=R,(!r.length||!r.some(p)||u&&!a)&&(u=!1,s("")),n(),g())}function m(){u=!1,s(""),g()}return document.addEventListener("visibilitychange",g),window.addEventListener("online",()=>{u&&m()}),{schedule:_,used:d=>r.includes(d),retry:m,stats:()=>({requested:r,hd:r.filter(d=>i.has(d)),downloads:l,evicted:h,busy:a,bad:u?r.filter(p):[],cache:i.size,detailLevels:r.map(d=>i.get(d)?.userData.level||0),cachedTriangles:[...i.values()].reduce((d,w)=>d+w.geometry.index.count/3,0)})}}var{origins:uh,ports:am}=Mi,O5=i=>Mi.finishes.findIndex(e=>e[0]===i),lm=O5("LP_optical_glass"),ch=O5("LP_reflective_coating"),cm=new Set("L_P1 L_P2 L_W COMMON_L1 L_RET1 L_RET2 L_RET3 L_RET4 L_SCAN1 L_SCAN2 L_SPEC CW_L1 CW_L2 IM_L1 IM_L2 IM_L3 IM_CAM_L1 IM_CAM_L2".split(" ")),hm={U_W_BAR:["PROBE_PASSIVE_ND_UNKNOWN",5204079,.43],COMMON_ND15:["PM_ND15_UNCONFIRMED_INSERT",6381160,.48],CW_FW:["CW_VARIABLE_ND_REFERENCE",8090493,.38],CW_ND:["CW_VARIABLE_ND_REFERENCE",5530999,.39],ND:["NM \u2022 gradient glass | display only",4281451,.42],U_P_PLATE:["LP_optical_glass",13599344,.35],U_W_PLATE:["LP_optical_glass",5545915,.36]},um=new Set(["BS_SRC","COMB","BS_PM","BS_QD","IM_COUPLER","IM_ILLUM_BS","CW_FLIP_BS","insert"]),Ks=new Map,hh=(...i)=>new D(...i),dm=`
 varying vec3 wp,wn;
 void main(){
  wp=position;wn=normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fm=`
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
 `;function pm(i,e,t){let n=uh[i==="insert"?"CW_FLIP_BS":i],s=am[i==="insert"?"CW_FLIP_BS":i],r={axis:{value:hh(...s)},center:{value:hh(...n)},tint:{value:new Ye(t?.[1]??7715027).convertLinearToSRGB()},opacity:{value:t?.[2]??.25},ramp:{value:i==="ND"?1:i==="CW_ND"?2:0},backdrop:{value:null},hasProbe:{value:0}},o=fm+(e?`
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
  float density=ramp==1.?clamp(.5+p.x/70.,0.,1.):ramp==2.?smoothstep(-25.,25.,p.y):.5;
  vec3 reflectance=studio(reflect(-v,n),p);
  vec3 c=mix(tint*(.54+.74*density),reflectance,.17+.46*grazing);
  float a=clamp(opacity+(.5-density)*.58+.34*grazing,.12,.81);
  if(abs(dot(axis,n))<.55){c=mix(c,vec3(.61,.82,.88),.6);a=.68;}
  gl_FragColor=vec4(c,a);
 }`);return new Et({uniforms:r,vertexShader:dm,fragmentShader:o,transparent:!e,side:e?Ht:rn,depthWrite:e,forceSinglePass:!0})}function dh(i,e,t,n,s){let r=cm.has(i),o=r?["LP_optical_glass",8767208,i.startsWith("L_RET")?.12:.22]:hm[i],a=s.includes(ch);if(!o&&!a&&!um.has(i))return{ib:e};let c=o?O5(o[0]):lm,l=[],h=[];for(let d=0;d<e.length;d+=3){let w=s[e[d]];(w===c||a&&w===ch?h:l).push(e[d],e[d+1],e[d+2])}if(!h.length)throw Error("Missing optical faces: "+i);Ks.has(i)||Ks.set(i,pm(i,a,o));let u=new Ft,f=new Map,p=[],g=[],_=h.map(d=>{if(!f.has(d)){f.set(d,f.size);for(let w=0;w<3;w++)p.push(t[3*d+w]),g.push(n[3*d+w])}return f.get(d)});u.setIndex(_),u.setAttribute("position",new Ct(p,3)),u.setAttribute("normal",new Fi(g,3,!0));let m=new St(u,Ks.get(i));return m.name=i,m.userData.finish=a?"mirror":r?"lens":o?"filter":"splitter",{ib:Uint32Array.from(l),optic:m}}function fh(i,e,t,n,s){let r="",o=new Map,a=0;function c(){if(clearTimeout(a),a=0,r){let h=Ks.get(r).uniforms;h.hasProbe.value=0,h.backdrop.value=null}r="";for(let h of o.values())h.dispose();o.clear()}function l(h,u){clearTimeout(a),a=0;let f=Ks.get(h);if(!f||f.transparent||r===h)return;let p=g=>{if(r){let _=Ks.get(r).uniforms;_.hasProbe.value=0,_.backdrop.value=null}r=h,f.uniforms.backdrop.value=g.texture,f.uniforms.hasProbe.value=1,n.capture?.(g),n.invalidate(),u()};if(o.has(h)){p(o.get(h));return}a=setTimeout(()=>{if(a=0,document.hidden||i.getContext().isContextLost())return;let g=new Ls(s?256:384,{generateMipmaps:!0,minFilter:Bn}),_=new Is(1,520,g);_.position.fromArray(uh[h]);let m=[],d=i.autoClear,w=i.shadowMap.needsUpdate;try{for(let T of t.children){if(!T.visible)continue;let v=T.geometry.boundingSphere;(T.name===h||v&&v.center.clone().applyMatrix4(T.matrixWorld).distanceTo(_.position)>v.radius+295)&&(m.push(T),T.visible=!1)}i.autoClear=!0,i.shadowMap.needsUpdate=!1,_.update(i,e)}finally{i.autoClear=d,i.shadowMap.needsUpdate=w;for(let T of m)T.visible=!0;i.setRenderTarget(null)}if(o.set(h,g),p(g),o.size>4){let T=o.keys().next().value;o.get(T).dispose(),o.delete(T)}},300)}return i.domElement.addEventListener("webglcontextlost",c),{select:l,release:c,cancel:()=>{clearTimeout(a),a=0},active:()=>r}}function B5(i,e){return new Et({uniforms:{pal:{value:i},selected:{value:e?1:0}},side:rn,vertexShader:`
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
   }`,fragmentShader:"varying vec3 rgb;void main(){gl_FragColor=vec4(rgb,1.);}"})}var Kr;function ph(i,e,t,n,s,r){if(!Kr){let c=document.createElement("canvas");c.width=c.height=192;let l=c.getContext("2d");l.fillStyle="#808080",l.fillRect(0,0,192,192);for(let[h,u,f]of[[3.3,0,"#adadad"],[3,0,"#272727"],[2.35,-.44,"#111111"]])l.fillStyle=f,l.beginPath(),l.arc(96,96+u*7.68,h*7.68,0,2*Math.PI),l.fill();Kr=new Bi(c),Kr.wrapS=Kr.wrapT=Ss}let o=new Et({uniforms:{mask:{value:i},bore:{value:Kr},rect:{value:new lt(e,t,n,s)},base:{value:r?new D(.269,.328,.39):new D(.142,.182,.226)}},vertexShader:`uniform vec4 rect;varying vec2 cell;
   void main(){cell=(uv*rect.zw+rect.xy)/25.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D mask,bore;uniform vec4 rect;uniform vec3 base;varying vec2 cell;
   void main(){
    float occ=texelFetch(mask,ivec2(floor(cell+.5)-floor(rect.xy/25.)),0).r;
    float t=texture2D(bore,cell+.5).r;
    gl_FragColor=vec4(base*mix(1.,t*2.,occ),1.);
   }`}),a=new Et({uniforms:{tint:{value:new Ye(r?725532:264206)}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}"});return[o,a]}function mh(i,e,t,n){let s=new Oi,r=new wn(-1,1,1,-1,0,2),o=Math.min(i.capabilities.maxSamples,4),a=new mn(1,1,{depthTexture:new zi(1,1,zn),samples:o,generateMipmaps:!1,minFilter:Ut,magFilter:Ut}),c=i.getContext(),l=c.getParameter(c.SAMPLES),h=Math.min(i.capabilities.maxTextureSize,c.getParameter(c.MAX_RENDERBUFFER_SIZE)),u=l>=o&&l>0,warm=n,seen=t.clone(),stay=0,due=[],f=new gn,p=new it,g=[],_={value:null},m={value:null},d={value:new ue},w=new St(new Hi(2,2),new Et({uniforms:{color:_,offset:d},depthTest:!1,depthWrite:!1,blending:An,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D color;uniform vec2 offset;void main(){gl_FragColor=texelFetch(color,ivec2(gl_FragCoord.xy+offset),0);}"}));w.frustumCulled=!1,s.add(w),i.autoClear=!1;let T=new ue,v=t.clone(),R=new D,P=t.clone(),A=!0,I=0,y=0,M=0,C=!1,B=()=>{A=!0};function z(Y){Y.traverse(k=>{if(!k.material)return;let le=k.material;if(u){let re=le.clone();le.isShaderMaterial&&(re.uniforms=le.uniforms),k.userData.live=re,le.addEventListener("dispose",()=>re.dispose())}le.depthTest=!1,le.onBeforeCompile=re=>{re.uniforms.occluders=m,re.uniforms.cropOrigin=d,re.fragmentShader=`uniform sampler2D occluders; uniform vec2 cropOrigin;
`+re.fragmentShader.replace(/void\s+main\s*\(\s*\)\s*\{/,ve=>ve+"if(gl_FragCoord.z>texelFetch(occluders,ivec2(gl_FragCoord.xy+cropOrigin),0).r+0.00000035)discard;")}})}function V(Y){if(!Y.material)return;let k=Y.material;Y.material=Y.userData.live,Y.userData.live=k,Y.isSprite&&(Y.material.opacity=k.opacity)}function q(Y,k){if(n||!i.shadowMap.needsUpdate){Y.updateMatrixWorld(),f.setFromProjectionMatrix(p.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse));for(let le of e.children)if(le.isGroup)for(let re of le.children)!re.visible||!re.geometry.boundingBox||Array.isArray(re.material)||f.intersectsBox(re.geometry.boundingBox)||(g.push(re),re.visible=!1)}i.setRenderTarget(k),i.setClearColor(0,0),i.clear();try{i.render(e,Y)}finally{for(let le of g)le.visible=!0;g.length=0}y=i.info.render.triangles,I++}function X(Y,k,le){i.getDrawingBufferSize(T);let re=T.x,ve=T.y,De=!A&&t.zoom===v.zoom&&1-Math.abs(t.quaternion.dot(v.quaternion))<1e-12,Ne=!1,qe=t;if(De){R.subVectors(t.position,v.position).applyQuaternion(t.quaternion.clone().invert());let Ge=Math.round(R.x*t.zoom*re/(t.right-t.left)),ee=Math.round(R.y*t.zoom*ve/(t.top-t.bottom)),ae=(a.width-re)/2,Me=(a.height-ve)/2;Ne=Math.abs(Ge)<=ae&&Math.abs(ee)<=Me&&Math.abs(R.z)<1e-5,Ne&&(d.value.set(ae+Ge,Me+ee),M++,(Ge||ee||!t.position.equals(v.position))&&(P.copy(t),P.position.copy(v.position),P.translateX(Ge*(t.right-t.left)/(re*t.zoom)),P.translateY(ee*(t.top-t.bottom)/(ve*t.zoom)),qe=P))}if(seen.zoom===t.zoom&&seen.position.equals(t.position)&&seen.quaternion.equals(t.quaternion)?stay++:(stay=0,seen.copy(t)),C=u&&warm&&(n&&I===0||k&&!(n&&le)&&stay<3)&&!Ne,C){if(q(t,null),Y.visible){Y.traverse(V);try{i.render(Y,t)}finally{Y.traverse(V)}}return}if(!Ne){let Ge=n&&Math.max(re,ve)*1.2+2<=h?.1:0,ee=2*Math.round(re*Ge/2),ae=2*Math.round(ve*Ge/2);a.setSize(re+2*ee,ve+2*ae),v.copy(t),v.left*=a.width/re,v.right*=a.width/re,v.top*=a.height/ve,v.bottom*=a.height/ve,v.updateProjectionMatrix(),q(v,a),i.setRenderTarget(null),d.value.set(ee,ae),_.value=a.texture,m.value=a.depthTexture,A=!1}i.render(s,r),Y.visible&&i.render(Y,qe)}return{draw:(Y,k,le)=>{if(X(Y,k,le),!n){let re=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0);re&&(due.push([re,performance.now()]),c.flush())}},behind(){for(;due.length&&(c.isContextLost()||performance.now()-due[0][1]>1e3||c.getSyncParameter(due[0][0],c.SYNC_STATUS)===c.SIGNALED);)c.deleteSync(due.shift()[0]);return due.length>1},attach:z,invalidate:B,warmUp:async(Y,k)=>{if(!u||warm)return;let le=new Sn;for(let re of k)le.add(new St(new Ft,re));Y.traverse(V);let re=[i.compileAsync(Y,t)];Y.traverse(V);re.push(i.compileAsync(e,t),i.compileAsync(le,t,e));try{await Promise.all(re);warm=!0}catch{}},info:()=>({warm,direct:u,live:C,hits:M,staticDraws:I,staticTriangles:y,buffer:T.toArray(),samples:C?l:o})}}var z5=402653184,gh=z5-4096;async function _h(i,e,t,n,s,r){let o=await fetch("./tiles.wasm?v=44");if(!o.ok)throw Error("Tile renderer unavailable");let a=await WebAssembly.compile(await o.arrayBuffer()),c=new WebAssembly.Memory({initial:z5/65536,maximum:z5/65536,shared:!0}),{ptr:l}=new WebAssembly.Instance(a,{env:{memory:c}}).exports,h=Math.min(12,Math.max(Math.min(4,navigator.hardwareConcurrency),navigator.hardwareConcurrency-3)),u=[],f=new Int32Array(c.buffer,gh,16),p=c.buffer,g=new Uint32Array(p,l(0)),_=new Float32Array(p,l(0)),m=new Uint32Array(p,l(1)),d=new Float32Array(p,l(1)),w=new Uint32Array(p,l(2)),T=new Float32Array(p,l(3)),v=new Int8Array(p,l(3)),R=new Uint32Array(p,l(4)),P=new Uint8ClampedArray(p,l(5)),A=new Float32Array(p,l(6)),I=document.createElement("canvas"),y=i.domElement;I.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",I.hidden=!0,I.setAttribute("aria-hidden","true");let M=I.getContext("2d",{willReadFrequently:!0});y.after(I);let C=0,B=!1,z=!1,V=!1,q=null,X=null,Y=0,k=0,le=[],re=[],ve,De=0,Ne=null,qe=!1;function Ge(){V=!1,I.hidden=!0,y.style.opacity=""}function ee(U){if(!z){console.warn("Parallel camera unavailable",U?.message||U),z=!0,Ge();for(let Q of u)Q.terminate();window.dispatchEvent(new Event("resize"))}}function ae(){if(B=!1,clearTimeout(k),z)return;if(!q||qe){if(qe=!1,V){V=!1;try{Ae()}catch(L){ee(L)}}return}if(g[8]){ee("geometry bin full");return}let U=performance.now(),Q=U-ve,ce=q,me=g[150]*38e5*4,ie=g[0],fe=g[1];if(V){V=!1;try{Ae()}catch(L){ee(L);return}}(!X||X.width!==ie||X.height!==fe)&&(I.width=ie,I.height=fe,X=M.createImageData(ie,fe)),X.data.set(P.subarray(me,me+ie*fe*4)),M.putImageData(X,0,0),I.hidden=!1,y.style.opacity="0",le=ce,Y++,De=performance.now(),re.push([Q,De-U,f[6]/1e3,f[7]/1e3,f[8]/1e3,f[9]/1e3]),location.hostname==="127.0.0.1"&&window.traceCamera&&window.traceCamera(De,ce,Y),re.length>300&&re.shift()}let Me;try{let U=Promise.all(Array.from({length:h},(Q,ce)=>new Promise((me,ie)=>{let fe=new Worker("./bands.js?v=44");u.push(fe),fe.onmessage=L=>{L.data==="ready"?me():L.data?.error?ie(Error(L.data.error)):L.data===C&&ae()},fe.onerror=L=>{ie(L),ee(L)},fe.postMessage({module:a,memory:c,id:ce,count:h,control:gh})})));await Promise.race([U,new Promise((Q,ce)=>{Me=setTimeout(()=>ce(Error("Worker start timeout")),4e3)})])}catch(U){for(let Q of u)Q.terminate();throw I.remove(),U}finally{clearTimeout(Me)}g[3]=h,n.forEach((U,Q)=>_.set(U.toArray(),22+Q*4));let Ie=0,Ce=0,He=0,et,S=new Map,J=[],j=new it,H=new D,W=new Uint8Array(p,l(8)),oe=r[0].material[0].uniforms.bore.value.image.getContext("2d").getImageData(0,0,192,192).data;for(let U=0;U<36864;U++)W[U]=oe[U*4];for(let U=192,Q=0;U>=4;U>>=1){for(let ce=0;ce<U/2;ce++)for(let me=0;me<U/2;me++){let ie=Q+2*ce*U+me*2;W[Q+U*U+ce*(U>>1)+me]=W[ie]+W[ie+1]+W[ie+U]+W[ie+U+1]+2>>2}Q+=U*U}function _e(U,Q,ce=0){let me=U.geometry,ie=me.attributes.position.array,fe=me.attributes.normal.array,L=me.attributes.kind?.array,te=me.index?.array,pe=me.groups[ce],be=pe?.start||0,he=pe?.count??te.length,se=He++,Ee=se*32,Be=Ie,je=Ce;if(Be+ie.length/3>=1536e3||je+he>=4608e3||se>=1024)throw Error("geometry capacity");m.set([Be,ie.length/3,je,he,Q,1,0,0],Ee),d[Ee+30]=d[Ee+31]=0,ce||S.set(U,se),J.push(U);for(let ze=0;ze<ie.length;ze+=3){let Mt=Ie++*4;Q>=3?(H.fromArray(ie,ze).applyMatrix4(U.matrix),T[Mt]=H.x,T[Mt+1]=H.y,T[Mt+2]=H.z):(T[Mt]=ie[ze],T[Mt+1]=ie[ze+1],T[Mt+2]=ie[ze+2],v[Mt*4+12]=fe[ze],v[Mt*4+13]=fe[ze+1],v[Mt*4+14]=fe[ze+2],v[Mt*4+15]=L?.[ze/3]||0)}for(let ze=be;ze<be+he;ze++)R[Ce++]=Be+(te?te[ze]:ze);if(Q===3||Q===4){let{mask:ze,base:Mt,rect:jt}=U.material[0].uniforms,Qs=r.indexOf(U);if(m[Ee+6]=+(Mt.value.x>.2),Q===3){me.boundingBox||me.computeBoundingBox();let Ln=ze.value.image;new Uint8Array(p,l(7)+Qs*8192,8192).set(Ln.data),d.set([Qs,Math.floor(jt.value.x/25),Math.floor(jt.value.y/25),Ln.width],Ee+14)}}else if(Q){let ze=U.material.uniforms;d.set([...ze.axis.value,...ze.center.value,...ze.tint.value.toArray(),ze.opacity.value,ze.ramp.value],Ee+8)}return se}function Oe(U){let Q=_e(U,0);for(let ce of U.children)_e(ce,ce.userData.slide?0:ce.userData.finish==="mirror"?1:2);return Q}for(let U of t.children)r.includes(U)?(_e(U,3),_e(U,4,1)):Oe(U);et={vertices:Ie,indices:Ce,size:He};let Ue=new it,E=new gn,x=new D,N,Z=[],ne;function G(U,Q){if(!U.visible||!U.isMesh||U.geometry.boundingBox&&!Array.isArray(U.material)&&!E.intersectsBox(U.geometry.boundingBox))return;let ce=32*Q,me=m[ce+4];if(U.name==="ND"&&(d[ce+30]=U.position.x,me===2&&(d[ce+11]=U.material.uniforms.center.value.x+U.position.x)),!me)m[ce+6]=+(U.material===s);else if(me===3){Ue.copy(U.matrix).invert().multiply(e.matrixWorld);let fe=Ue.elements,L=e.zoom*i.getPixelRatio();if(Math.abs(fe[10])<1e-6)return;let te=fe[14]-(fe[10]<0?U.geometry.boundingBox.min.z:0),pe=(fe[0]-fe[8]*fe[2]/fe[10])/25/L,be=-(fe[4]-fe[8]*fe[6]/fe[10])/25/L,he=(fe[1]-fe[9]*fe[2]/fe[10])/25/L,se=-(fe[5]-fe[9]*fe[6]/fe[10])/25/L;d.set([pe,be,(fe[12]-fe[8]*te/fe[10])/25-pe*(g[0]-1)*.5-be*(g[1]-1)*.5,he,se,(fe[13]-fe[9]*te/fe[10])/25-he*(g[0]-1)*.5-se*(g[1]-1)*.5],ce+8);let Be=192>>Math.max(0,Math.min(5,Math.round(Math.log2(192*Math.max(Math.hypot(pe,he),Math.hypot(be,se))))));d.set([Be,4*(36864-Be*Be)/3,.135+.97/Be],ce+18)}else me===1&&(m[ce+7]=+(U.material.uniforms.hasProbe.value&&Ne===U.material.uniforms.backdrop.value));me===2&&!U.geometry.boundingSphere&&U.geometry.computeBoundingSphere();let ie=U.geometry.boundingSphere?.center;if(ie&&(d[ce+31]=ie.x*_[18]+ie.y*_[19]+ie.z*_[20]),Z.push(ce),!me)for(let fe of U.children)G(fe,S.get(fe));me===3&&Z.push(ce+32)}function we(U,Q,ce=!1){for(let me of Z){if(U===2&&m[me+4]===2!==ce)continue;let ie=m[me+U],fe=m[me+U+1];for(let L=0;L<fe;L+=Q){if(ne>=4096)throw Error("job capacity");let te=ne++*4;w[te]=ie+L,w[te+1]=Math.min(Q,fe-L),w[te+2]=me/32}}}let xe=U=>d[U+31];function Re(){let U=N.children[0],Q=U.geometry.attributes,ce=U.material.uniforms,me=i.getPixelRatio(),ie=x,fe=H;if(g[4]=0,_[5]=ce.time.value,!N.visible)return;function L(te){let pe=te.x*_[18]+te.y*_[19]+te.z*_[20];te.applyMatrix4(j),te.x=(1+te.x)*.5*g[0],te.y=(1-te.y)*.5*g[1],te.z=pe}for(let te=0;te<Q.position.count;te+=6){if(ie.fromBufferAttribute(Q.position,te),fe.fromBufferAttribute(Q.destination,te),ce.upper.value&&Math.max(ie.z,fe.z)<417.9)continue;let pe=Q.segment.getX(te),be=Q.segment.getY(te),he=Q.retrace.getX(te),se=Q.retrace.getX(te+1);if(ce.upper.value&&Math.min(ie.z,fe.z)<417.9){let je=(417.9-ie.z)/(fe.z-ie.z);ie.z<417.9?(ie.lerp(fe,je),pe+=(be-pe)*je,he+=(se-he)*je):(fe.lerp(ie,1-je),be=pe+(be-pe)*je,se=he+(se-he)*je)}L(ie),L(fe);let Ee=Math.hypot(fe.x-ie.x,fe.y-ie.y);if(Ee<1e-4)continue;let Be=g[4]++*16;A.set([ie.x,ie.y,ie.z,fe.x-ie.x,fe.y-ie.y,fe.z-ie.z,Ee,6.5*me*ce.size.value,Q.tint.getX(te),Q.tint.getY(te),Q.tint.getZ(te),pe,be,he,se,Q.atten.getX(te)?ce.transmission.value:1],Be)}for(let te of N.children)if(te.isSprite&&te.visible){ie.copy(te.position),L(ie);let pe=te.material.color;A.set([ie.x,ie.y,ie.z,0,0,0,0,te.scale.x*e.zoom*me*.5,pe.r,pe.g,pe.b,0,0,99,99,te.material.opacity],g[4]++*16)}}function Ae(){if(B=!0,ve=performance.now(),g[0]=y.width,g[1]=y.height,g[0]>4608||g[1]>4032||g[0]*g[1]>38e5)throw Error("viewport capacity");let U=e.matrixWorldInverse.elements,Q=e.zoom*i.getPixelRatio();if(_.set([U[0]*Q,U[4]*Q,U[8]*Q,U[12]*Q+g[0]/2,-U[1]*Q,-U[5]*Q,-U[9]*Q,-U[13]*Q+g[1]/2,U[2],U[6],U[10],1/(Q*Q)],10),j.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),E.setFromProjectionMatrix(j),q=[...e.position.toArray(),...e.quaternion.toArray(),e.zoom],He>et.size+48||Ie>92e4||Ce>27e5){for(let ce=et.size;ce<He;ce++)S.delete(J[ce]);({size:He,vertices:Ie,indices:Ce}=et),J.length=He}Z.length=0;for(let ce of t.children)ce.visible&&G(ce,S.get(ce)??Oe(ce));Z.sort((ce,me)=>m[ce+4]-m[me+4]||(m[ce+4]===2?1:-1)*(xe(ce)-xe(me))),ne=0,we(0,1800),g[2]=ne,f[4]=ne,we(2,3072),f[3]=ne-g[2],g[151]=f[3],we(2,3072,!0),g[152]=ne-g[2],Re(),g[150]=C&1,g[6]=g[7]=g[8]=0,f[1]=f[2]=f[5]=0,Atomics.store(f,0,++C),Atomics.notify(f,0),k=setTimeout(()=>ee("frame timed out"),1800)}return{prime(U){if(!B&&!z&&!C){N=U,qe=!0;try{Ae()}catch(Q){ee(Q)}}},draw(U){if(z)return!1;if(N=U,B)V=!0;else try{Ae()}catch(Q){return ee(Q),!1}return!0},capture(U){if(z)return;let Q=new Uint8Array(256*256*4);for(let ce=0;ce<6;ce++)i.readRenderTargetPixels(U,0,0,256,256,Q,ce),new Uint8Array(p,l(9)+ce*Q.length,Q.length).set(Q);Ne=U.texture},hide(){Ge(),q=null},info:()=>({parallel:!z,tileCount:h,completed:Y,completedPose:le,paintTime:De,tilesVisible:!I.hidden,renderMs:re.at(-1),tileBusy:B})}}var xh={"10047":[[0,5399],[6155,6183],[6474,7169],[9962,10047]],"23665":[[0,12224],[14718,14830],[15922,17120],[23580,23665]],"36431":[[0,21551],[23087,23183],[24397,24493],[25165,26938],[36346,36431]],"59164":[[0,32994],[35296,35408],[37548,37660],[38940,41540],[59079,59164]],"318378":[[0,236025],[243711,243823],[257073,257185],[268145,278485],[318293,318378]]};var dt=(...i)=>new D(...i),{origins:Hn,routes:yh,cameras:vh,ports:W5,layers:$r,closed:Mh}=Mi,G5=bi,Js=Mi.finishes.map(([i,e,t,n])=>new lt(...e,t)),gm=Mi.finishes.map(([i,e,t,n])=>new ue(n,i.includes("gradient glass")?2:/glass|YAG/i.test(i)?1:/reflective/.test(i)?3:0)),_m=i=>i.node.startsWith("TABLE")||i.node==="PUMP_LOW_BOARD"?"lower":i.node.includes("FOUR_MIRROR")||i.node==="CW_LIFT_BOARD"?"lift":"upper";function bh(i=!1){let e=new Wi({side:Ht,shadowSide:Ot,shininess:52,specular:3425366});return e.onBeforeCompile=t=>{t.vertexShader=`attribute float kind; varying float surface; varying vec3 wp;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 surface=kind;wp=position;`),t.uniforms.pal={value:Js},t.uniforms.gloss={value:gm},t.uniforms.selected={value:i?1:0},t.fragmentShader=`uniform float selected; varying float surface; varying vec3 wp; uniform vec4 pal[${Js.length}];uniform vec2 gloss[${Js.length}];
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
  `)},H5(e)}function H5(i){let e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},i}var ia=bh(),k5=bh(!0),es,xm=0,Jr=new Map;function ym(i,e){es||(es=new Worker("./decode.js?v=44"),es.onmessage=({data:{key:s,result:r,error:o}})=>{let a=Jr.get(s);Jr.delete(s),o?a.reject(new Error(o)):a.resolve(r)},es.onerror=()=>{for(let s of Jr.values())s.reject(new Error("Cannot load mesh decoder"));Jr.clear(),es.terminate(),es=null});let t=++xm,n=i?.buffer||i;return new Promise((s,r)=>{Jr.set(t,{resolve:s,reject:r}),es.postMessage({key:t,bytes:n,rows:e},n?[n]:[])})}async function V5(i,e){let t=await ym(i,e),n=new Sn;function s({name:r,ib:o,pos:a,norm:c,kinds:l,open:h}){let u=new Ft,f=dh(r,o,a,c,l),p=f.ib;if(h?.length){let m=[],d=0;for(let T=0;T<p.length&&d<h.length;T+=3){let v=p[T];for(;d<h.length&&v>=h[d][1];)d++;d<h.length&&v>=h[d][0]&&m.push(v,p[T+2],p[T+1])}let w=new Uint32Array(p.length+m.length);w.set(p),w.set(m,p.length),p=w}let g;if(r==="ND"){let m=new Uint8Array(l.length);for(let[y,M]of xh[l.length])m.fill(1,y,M);let d=[],w=[];for(let y=0;y<p.length;y+=3){let M=p[y],C=p[y+1],B=p[y+2];if(m[M]!==m[C]||m[M]!==m[B])throw Error("Invalid ND partition");(m[M]?w:d).push(M,C,B)}p=Uint32Array.from(d);let T=new Map,v=[],R=[],P=[],A=w.map(y=>{if(!T.has(y)){T.set(y,T.size),P.push(l[y]);for(let M=0;M<3;M++)v.push(a[y*3+M]),R.push(c[y*3+M])}return T.get(y)}),I=new Ft;I.setIndex(A),I.setAttribute("position",new Ct(v,3)),I.setAttribute("normal",new Fi(R,3,!0)),I.setAttribute("kind",new yr(P,1)),g=new St(I,ia),g.name=r,g.castShadow=!0,g.receiveShadow=!0,g.userData.slide=!0}h&&l.length<65536&&(p=new Uint16Array(p)),u.setIndex(new Tt(p,1)),u.setAttribute("position",new Tt(a,3)),u.setAttribute("normal",new Tt(c,3,!0)),u.setAttribute("kind",new Tt(l,1));let _=new St(u,ia);_.name=r,_.castShadow=!0,_.receiveShadow=!0,f.optic&&_.add(f.optic),n.add(_),g&&_.add(g),h&&(u.computeBoundingBox(),_.matrixAutoUpdate=!1)}return t.forEach(s),n}function vm(i,e){let[t,n,s]=i.lo,[r,o]=i.hi,a=r-t,c=o-n,l=[[t,n],[r,n],[r,o],[t,o]];i.node==="PHOTO_SPEC_BOARD"&&(l=[[5,0],[r,n],[r,o],[t,o],[t,640],[5,640]]);let h=new Fs(l.map(([I,y])=>new ue(I,y)));if(i.node==="CRYO_EXT"){let I=new ki;I.absarc(275,225,37,0,Math.PI*2,!0),h.holes.push(I)}let u=new Nr(h,{depth:-s,bevelEnabled:!1,curveSegments:32});u.translate(0,0,s);let f=u.getAttribute("position"),p=u.getAttribute("uv");for(let I=0;I<f.count;I++)p.setXY(I,(f.getX(I)-t)/a,(f.getY(I)-n)/c);let g=i.node.startsWith("TABLE"),_=Math.floor(t/25),m=Math.floor(n/25),d=Math.ceil(r/25)-_+1,w=Math.ceil(o/25)-m+1,T=new Uint8Array(d*w);for(let[I,y]of i.holes)I<t+3||I>r-3||y<n+3||y>o-3||(T[(y/25-m)*d+(I/25-_)]=255);let v=new wr(T,d,w,Wr,ln);v.needsUpdate=!0;let R=new Wi({color:g?4543328:2436665,map:v,specular:2108214,shininess:24}),P=new Wi({color:g?3622229:2173752});R.onBeforeCompile=I=>{I.uniforms.rect={value:new lt(t,n,a,c)},I.fragmentShader=`uniform vec4 rect;
`+I.fragmentShader.replace("#include <map_fragment>",`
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
  `)};let A=new St(u,e?ph(v,t,n,a,c,g):[H5(R),H5(P)]);return A.matrixAutoUpdate=!1,A.matrix.set(...i.m.flat()),A.receiveShadow=!0,A.castShadow=!g,A.name=_m(i),A.userData.cover=i.node==="CRYO_EXT",A}async function Sh(i,e,t){let n=document.createElement("canvas"),s=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s)throw Error("WebGL unavailable");let r=new ea({canvas:n,context:s,alpha:!0}),o=r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info"),c=a?o.getParameter(a.UNMASKED_RENDERER_WEBGL):"",l=!c||/Basic Render|SwiftShader|llvmpipe|WARP|software|softpipe|lavapipe|swrast/i.test(c);l&&(ia=B5(Js,!1),k5=B5(Js,!0));let h=await fetch(l?"./lod0.bin":"./base.bin",{signal:AbortSignal.timeout?.(6e4)});if(!h.ok)throw Error("HTTP "+h.status);let u=h.headers.has("content-encoding")?0:Number(h.headers.get("content-length")),f=u>0&&h.body?new Uint8Array(u):new Uint8Array(await h.arrayBuffer());if(u>0&&h.body){let S=0,J=-1,j=h.body.getReader();for(;;){let{value:H,done:W}=await j.read();if(W)break;f.set(H,S),S+=H.length,(S===u||S/u-J>.015)&&(J=S/u,t(J))}if(S!==u)throw Error("incomplete bench")}r.shadowMap.enabled=!l,r.shadowMap.type=io,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let p=r.domElement;p.setAttribute("aria-label","Pump\u2013probe optical bench. Drag to rotate, pinch or scroll to zoom, and click a component to inspect it."),i.append(p);let g=new Oi,_=new wn(-1,1,1,-1,1,19e3);_.up.set(0,0,1),_.position.set(3e3,-5200,3700);let m=new Zs(_,p);m.enableDamping=!1,m.rotateSpeed=.72,m.zoomSpeed=1.04,m.maxPolarAngle=Math.PI*.493,m.minPolarAngle=.008,m.screenSpacePanning=!0,m.zoomToCursor=!0;let d=new Br(14938879,6516872,1.04);d.position.set(0,0,1),g.add(d);let w=new Xi(16774111,2.32),T=new Xi(10406911,1.92),v=new Xi(16763068,.5);w.castShadow=!0,w.shadow.mapSize.setScalar(2048),w.shadow.bias=-38e-5,w.shadow.normalBias=.4,T.position.set(100,120,96),v.position.set(120,-45,26),g.add(w,w.target,T,v);let R=await V5(f,l?{cpu:!0,level:0}:null),P=R.children.slice();g.add(R);let A=Mi.plates.map(S=>vm(S,l));R.add(...A);let I=new Map,y=mh(r,g,_,l);if(l&&self.crossOriginIsolated&&navigator.hardwareConcurrency>=2&&!(navigator.deviceMemory<4)&&location.search!=="?legacy")try{let S=await _h(r,_,R,Js,k5,A);y.parallel=!0;let J=y.draw,j=y.info;y.draw=(H,W,ge)=>{W&&!ge&&S.draw(H)||(S.hide(),J(H,W,ge),S.prime(H))},y.capture=S.capture,y.info=()=>({...j(),...S.info()})}catch(S){console.warn("Using standard camera",S)}let M=l?lh(I,V5,R,qe,e):ah(bi,I,V5,R,qe,e),C=fh(r,g,R,y,l),B="both",z=2,V="",q="",X="",Y=P.filter(S=>S.children[0]?.userData.finish==="mirror").map(S=>S.name),k=P.find(S=>S.name==="ND"),le=0;function re(S){for(let J of S.children)J.position.x=le,J.userData.slide&&(J.material=S.material),J.updateMatrixWorld(!0)}function ve(S){let J=70*(.5-S);J!==le&&(le=J,re(k),I.has("ND")&&re(I.get("ND")),r.shadowMap.needsUpdate=!0,y.invalidate())}let De=S=>S==="insert"?"CW_FLIP_BS":S==="blade"?"SPEC_SHUTTER":S;function Ne(S){return S==="blade"&&z<4||S==="insert"&&z!==1||S==="CW_FLIP_BS"&&z===1?!1:V?De(S)===V:B==="both"||$r[S]==="lift"||$r[S]===B}function qe(S=!1){y.invalidate(),S&&(r.shadowMap.needsUpdate=!0);for(let J of P){let j=J.name,H=I.get(j),W=H&&M.used(j);J.material=De(j)===X?k5:ia,H&&(H.material=J.material),j==="ND"&&(re(J),H&&re(H)),J.visible=Ne(j)&&!W,H&&(H.visible=Ne(j)&&!!W)}for(let J of A)J.visible=!V&&(B==="both"||J.name==="lift"||J.name===B||J.userData.cover)}let Ge=[],ee="",ae=!1,Me=null;function Ie(S,J,j,H,W,ge){let oe=J==="CW_FLIP_BS"&&z===1?"insert":J,_e=ee!==oe,Oe=[],Ue=dt();if(ae=ge||S<(ae?1230:1100),ae||oe)for(let ne of P){let G=ne.name;if(!bi[G]||!Ne(G))continue;if(G===oe){Oe.push([G,-100]);continue}if(!ae)continue;let we=ne.geometry.boundingSphere;Ue.copy(we.center).project(_);let xe=Math.max(0,Math.abs(Ue.x)-1.12)*(_.right-_.left)/2/_.zoom,Re=Math.max(0,Math.abs(Ue.y)-1.12)*(_.top-_.bottom)/2/_.zoom;if(xe*xe+Re*Re>we.radius*we.radius||H&&(!l||S>640))continue;Hn[G]&&G!=="CW_FLIP_BS"&&Ue.fromArray(Hn[G]).project(_);let Ae=Math.hypot(Ue.x,Ue.y),U=oe&&Hn[oe]&&Hn[G]?dt(...Hn[G]).distanceTo(dt(...Hn[oe])):1/0,Q=Ge.includes(G)&&!_e,ce=Math.max(Math.abs(Ue.x),Math.abs(Ue.y))<=1.06;(Ae<1.46||Q&&Ae<2.05||U<135)&&Oe.push([G,(ce?-1.25:0)+(U<135?-.9:0)+(Q?-.55:0)+Ae])}let E=[],x=114e4,N=ne=>{!bi[ne]||!Ne(ne)||E.includes(ne)||(l?E.length>=16:E.length>=12||bi[ne].indices/3>x)||(E.push(ne),x-=bi[ne].indices/3)};if(oe&&N(oe),ge&&!H)for(let ne of["ND","BS_PM","PM_IRIS","POWER","PM_TURN","R05","R06"])N(ne);Me||(Me=dt()),W||Me.copy(m.target);let Z=Me.distanceTo(m.target)>S*.12;(H||W&&!Z)&&ae&&!V&&Ge.forEach(N);for(let[ne]of Oe.sort((G,we)=>G[1]-we[1]))N(ne);if(Ge=E,ee=oe,M.schedule(E,oe,j,_.zoom*r.getPixelRatio()),(W||H)&&C.cancel(),!W&&!H&&!V&&S<720){let ne=E.find(G=>Y.includes(G));ne&&C.select(ne,j)}}_.frustum=new gn;for(let S of P)S.geometry.computeBoundingSphere(),S.geometry.boundingBox||S.geometry.computeBoundingBox();function Ce(S,J,j,H,W){(B!==S||z!==J||V!==j||X!==W)&&C.release(),B=S,z=J,V=j,X=W,qe();let ge=[B,z,j,H?.join()].join("/");if(ge===q)return;q=ge;let oe=H?Math.max(320,H[3]||0):2580;w.target.position.fromArray(H||[1500,1010,0]),w.position.copy(w.target.position).addScaledVector(dt(-.49,-.58,1.2),oe),Object.assign(w.shadow.camera,{left:-oe,right:oe,bottom:-oe,top:oe,near:1,far:4*oe}),w.shadow.camera.updateProjectionMatrix(),w.shadow.normalBias=H?.58:1.8,r.shadowMap.needsUpdate=!0}let He=new zr;function et(S,J){He.setFromCamera(new ue(S,J),_);let j=[];for(let W of P)Ne(W.name)&&He.ray.intersectsBox(W.geometry.boundingBox)&&j.push(W);for(let W of A)W.visible&&j.push(W);let H=He.intersectObjects(j,!0)[0];for(let W of["PM_IRIS","PH","COMMON_AP","COMMON_AP2","AP_P1","AP_P2","AP_W1","AP_W2","AP_W3","AP_W4","CW_A1","CW_A2"]){if(!Ne(W))continue;let ge=dt(...Hn[W]),oe=dt(...W5[W]),_e=oe.dot(He.ray.direction);if(Math.abs(_e)<.01)continue;let Oe=oe.dot(ge.clone().sub(He.ray.origin))/_e;if(Oe>0&&(!H||Oe<H.distance)&&He.ray.at(Oe,dt()).distanceTo(ge)<11)return W}return H&&bi[De(H.object.name)]?De(H.object.name):""}return{renderer:r,canvas:p,cam:_,controls:m,pick:et,show:Ce,lod:Ie,view:y,software:l,backend:c,retry:M.retry,setTransmission:ve,stats:()=>({...M.stats(),...y.info(),software:l,backend:c,mirror:C.active(),mirrorCount:Y.length,drawnHD:[...I].filter(([S,J])=>J.visible).map(([S])=>S),glass:P.filter(S=>S.children[0]?.userData.finish==="filter").map(S=>S.name),ndX:(I.get("ND")?.visible?I.get("ND"):k).children.map(S=>S.position.x),lenses:P.filter(S=>S.children[0]?.userData.finish==="lens").map(S=>S.name),visible:P.filter(S=>Ne(S.name)).map(S=>S.name)})}}var[ra,jr,X5,Th,Mm,Eh,sa,bm,Sm,Tm,Em,wh,wm,Ah]=yh,ii={bench:16,cw:16,white:10,detail:6.8},q5={bench:[["Pump","#ff6653"],["Monitor","#ffba57"],["Seed","#ffe276"],["Probe","#72eda2"],["Common","#ffbbc9"],["Signal","#58daff"]],detail:[["Pump","#ff6653"],["Monitor","#ffba57"]],cw:[["CW","#c592ff"],["Signal","#58daff"]],white:[["Illumination","#fff4df"],["Imaging","#abacff"]]};function ni(i){return i.reduce((e,t,n)=>n?e+dt(...t).distanceTo(dt(...i[n-1])):0,0)}function Am(i,e,t){return e*ni(i.points.slice(0,i.ids.indexOf(t)+1))/ni(i.points)}var Y5={points:[[1539,370,135],...ra.points.slice(13,17),[1758,575,135]],ids:["","R05","ND","BS_PM","R06",""]};function Cm(i,e){let t=l=>q5[i][l][1],n=(l,h)=>{let u=Am(l,h,"BS_PM");return[[l,0,h,t(0)],[jr,u,u+h*ni(jr.points)/ni(l.points),t(1)]]};if(i==="detail")return n(Y5,3.8);if(i==="white")return[[wm,0,4.5,t(0)],[Ah,4.9,9.3,t(1)]];let s=7*ni(X5.points)/(ni(X5.points)+ni(Th.points)),r=i==="cw",o=r?[[Tm,0,6.1,t(0)],[Em,6.35,10.5,t(0)]]:[...n(ra,7),[X5,0,s,t(2)],[Th,s,7,t(3)],[Mm,7,10.5,t(4)]],a=t(r?1:5),c=e>=4?{family:sa.family,ids:sa.ids.slice(0,-2).concat("SPEC_SHUTTER"),points:sa.points.slice(0,-2).concat([Mh])}:r?wh:sa;return o.push([Eh,10.94,13,a],[c,13.24,15.1,a]),e<4&&o.push([e===3?Sm:bm,15.34,15.69,a]),o}function Ch(i,e){let t=Cm(i,e),n={},s=[],r=i==="white"?0:ii[i],o=[],a=[],c=[],l=[],h=[],u=[],f=[],p=new Map;for(let[y,M,C]of t){if(![Eh,wh,Ah].includes(y))continue;let B=ni(y.points)/(C-M),z=M;for(let V=1;V<y.ids.length;V++){let q=z+dt(...y.points[V-1]).distanceTo(dt(...y.points[V]))/B;p.set(y.ids[V]+">"+y.ids[V-1],[q,z]),z=q}}for(let[y,M,C,B]of t){let z=M,V=y.points,q=[z],X=ni(V)/(C-M);for(let Y=1;Y<V.length;Y++){let k=V[Y-1],le=V[Y],re=z+dt(...k).distanceTo(dt(...le))/X;n[y.ids[Y-1]]??=z,n[y.ids[Y]]??=re,["F4","CW_LIFT_HIGH"].includes(y.ids[Y])&&(r=re);let ve=new Ye(B),De=p.get(y.ids[Y-1]+">"+y.ids[Y]);for(let[Ne,qe]of[[0,-1],[1,-1],[1,1],[0,-1],[1,1],[0,1]])o.push(...k),a.push(...le),h.push(Ne,qe),c.push(z,re),l.push(...ve.toArray()),u.push(De?.[Ne]??99),f.push(y===jr||y===Y5&&Y>2||y===ra&&Y>14?1:0);q.push(re),z=re}s.push({pts:V.map(Y=>dt(...Y)),span:q})}let g=new Ft;g.setAttribute("atten",new Ct(f,1));for(let[y,M,C]of[["position",o,3],["destination",a,3],["segment",c,2],["tint",l,3],["corners",h,2],["retrace",u,1]])g.setAttribute(y,new Ct(M,C));let _={view:{value:new ue(1,1)},time:{value:0},size:{value:i==="detail"?1.25:1},sweep:{value:1}};_.transmission={value:1},_.upper={value:0};let m=new Et({transparent:!0,depthWrite:!1,depthTest:!0,blending:zs,premultipliedAlpha:!0,side:Ht,forceSinglePass:!0,uniforms:_,vertexShader:`attribute vec3 destination,tint;
 attribute vec2 segment,corners;
 attribute float retrace;
 attribute float atten;varying float attenuated;
 uniform vec2 view;
 uniform float size;
 varying float worldZ,dist,phase,replacedAt;varying vec3 hue;
 void main(){
  vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(destination,1.);
  vec2 d=(b.xy/b.w-a.xy/a.w)*view;d/=max(length(d),.00001);
  vec4 p=mix(a,b,corners.x);
  p.xy+=vec2(-d.y,d.x)*corners.y*size*13./view*p.w;
  worldZ=mix(position.z,destination.z,corners.x);gl_Position=p;phase=mix(segment.x,segment.y,corners.x);dist=corners.y;hue=tint;replacedAt=retrace;attenuated=atten;
 }`,fragmentShader:`uniform float upper,time,sweep;
 uniform float transmission;varying float attenuated;
 varying float worldZ,dist,phase,replacedAt;varying vec3 hue;
 void main(){
  if(upper>.5&&worldZ<417.9)discard;
  float passed=time-phase;
  if((sweep>.5&&passed<0.)||time>=replacedAt)discard;
  float f=abs(dist),core=1.-smoothstep(.06,.21,f);
  float glow=exp(-f*4.9)*(1.-smoothstep(.74,1.,f));
  float tip=sweep*exp(-abs(passed)*17.);
  float tail=sweep*exp(-abs(passed)*4.);
  vec3 col=hue*(core*.94+glow*(.85+tail*1.25)) + vec3(1.)*core*(.28+tip*.8);
  float energy=mix(1.,transmission,attenuated);
  gl_FragColor=vec4(col*energy,clamp((core+glow)*energy,0.,1.));
 }`}),d=new St(g,m);d.renderOrder=5,d.frustumCulled=!1;let w=new Sn;w.add(d);let T=document.createElement("canvas");T.width=T.height=96;let v=T.getContext("2d"),R=v.createRadialGradient(48,48,0,48,48,48);for(let[y,M]of[[0,1],[.09,1],[.2,.68],[.5,.18],[1,0]])R.addColorStop(y,"rgba(255,255,255,"+M+")");v.fillStyle=R,v.fillRect(0,0,96,96);let P=new Bi(T),A=t.map(([y,M,C,B])=>{let z=new Er(new Us({map:P,color:B,transparent:!0,depthWrite:!1,blending:zs}));return z.renderOrder=7,w.add(z),z});function I(y,M,C,B,z,V,q){q==="lower"&&(y=Math.min(y,r)),w.visible=M&&y>0,_.view.value.set(C,B),_.time.value=y,_.transmission.value=V,_.upper.value=q==="upper"?1:0,_.size.value=Math.min(1.55,.94+z.zoom*.1),A.forEach((X,Y)=>{let{pts:k,span:le}=s[Y],re=t[Y][0],ve=le.findIndex((De,Ne)=>Ne&&De>=y);if(X.visible=!1,!(y<le[0]||q==="lower"&&y===r)){if(ve>0)X.position.lerpVectors(k[ve-1],k[ve],(y-le[ve-1])/(le[ve]-le[ve-1]));else if(Y===t.length-1||re===jr&&i==="detail"||re.ids.at(-1)==="CRYO_EXT"&&y<t[Y+1][1])X.position.copy(k.at(-1));else return;X.material.opacity=re===jr||(re===ra||re===Y5)&&y>n.ND?V:1,X.visible=q!=="upper"||X.position.z>=418,X.scale.setScalar(Math.min(100,36/z.zoom))}})}return{grp:w,update:I,timesAt:n,lowerEnd:r,segments:o.length/18,dispose(){w.removeFromParent(),g.dispose(),m.dispose(),P.dispose(),A.forEach(y=>y.material.dispose())}}}var Rn={},Wn;function Fe(i,e,t,n=""){Rn[i]={id:i,name:e,what:t,family:Wn,alias:n}}function si(i,e,t,n){i.split(" ").forEach((s,r)=>Fe(s,e+" "+(r+1),t[r],n))}function ut(i,e,t="Turning mirror"){Fe(i,t+" \xB7 "+i,"Steers the beam toward "+e+".","mirror fold")}Wn="Source";Fe("LASER","Femtosecond laser","The laser supplies ultrafast pulses. One branch generates the white-light probe; the other drives the optical parametric amplifier.","femtosecond source");Fe("BS_SRC","Source beam splitter","Inside the cover, a splitter divides the laser output between the probe arm and the amplifier. The animation starts at the external ports.");Fe("OPA_INPUT","Amplifier input","The covered path delivers fundamental pulses to the optical parametric amplifier. The internal path is omitted.");Fe("OPA","Optical parametric amplifier","The amplifier produces tunable pump pulses. They leave through the side port and travel toward R01.","pump");Wn="Pump";ut("R01","R02 at the first vertical board");ut("R02","the lower mirror P_F1");si("P_F1 P_F2 P_F3 P_F4","Height adjustment mirror",["Lifts the pump from the amplifier output.","Turns the beam horizontally at the top of the short board.","Turns the elevated beam back down.","Returns the beam to the horizontal level with the remaining optics on this deck."],"fold mirror");Fe("U_P_PLATE","Long-pass filter","Passes the longer-wavelength part of the pump and suppresses wavelengths below the cutoff.","LP");Fe("AP_P1","Pump entrance iris","Defines the pump aperture before the delay line.","aperture");ut("R03","the delay line entrance mirror R04");ut("R04","DL1 on the moving carriage");Fe("DELAY_STAGE","Delay stage","Moving both mirrors together changes the round-trip distance and therefore the arrival time of the pump relative to the probe.","delay line translation");ut("DL1","DL2 on the same carriage to fold the delay path","Delay mirror");ut("DL2","R05 along a path parallel to the incoming beam but in the opposite direction","Delay mirror");ut("R05","the variable neutral-density filter");Fe("ND","Variable ND filter","Move the graded glass across the fixed pump beam. Its darker end reduces the light reaching both the sample and the power sensor.","neutral density motor");Fe("BS_PM","Monitor beam splitter","The transmitted pump continues to R06. The reflected fraction turns through 90\xB0 into the power monitor.");Wn="Monitor";ut("PM_TURN","the independent iris in front of the power sensor","Monitor mirror");Fe("PM_IRIS","Monitor iris","This separate aperture limits the beam reaching the sensor. The sensor behind it measures power.","aperture");Fe("POWER","Power sensor","The monitor beam terminates at the active area. The model shows a reference housing.","power meter");Wn="Pump";ut("R06","L_P1 before the optical chopper");Fe("L_P1","Pre-chopper lens","Concentrates the pump at the opening in the chopper wheel.");Fe("CHOP","Optical chopper","The rotating blades periodically interrupt the pump, modulating its intensity for synchronous detection.");ut("R07","the lens after the chopper");Fe("L_P2","Post-chopper lens","Works with the first lens to shape the beam leaving the chopper.");ut("R08","the last pump iris before the combiner");Fe("AP_P2","Pump alignment iris","Helps align the pump with the final mirror and beam combiner.","aperture");ut("R09","the combiner where pump and probe meet");Wn="Probe";for(let i=1;i<=7;i++)ut("W0"+i,i===7?"the focusing lens before the YAG crystal":"W0"+(i+1)+" along the folded fundamental path","Fundamental mirror");Fe("L_W","Continuum focusing lens","Focuses the ultrafast pulses from the source splitter into the YAG crystal.");Fe("YAG","YAG crystal","The focused pulses generate a broadband white-light probe. Green identifies its path in the model.","continuum");Fe("CURVE1","Collection mirror","Collects the diverging white light from the crystal and sends it toward the first probe iris.","curved");Fe("AP_W1","Probe iris 1","Limits the white light collected after the YAG crystal.","aperture");ut("W08","W09 in the probe arm");ut("W09","the next turning mirror W10");ut("W10","the second probe iris and the curved mirrors");Fe("AP_W2","Probe iris 2","Defines the beam entering the pair of shaping mirrors.","aperture");Fe("CURVE2","Beam shaping mirror 1","Reflects the probe toward CURVE3. Together the curved surfaces reshape the beam.");Fe("CURVE3","Beam shaping mirror 2","Sends the shaped probe through the iris toward the short-pass filter.","curved");Fe("AP_W3","Probe iris 3","Limits the probe after the shaping mirrors.","aperture");Fe("U_W_PLATE","Short-pass filter","Selects the short-wavelength part of the probe and suppresses wavelengths above the cutoff.","SP");ut("W11","the passive probe attenuator");Fe("U_W_BAR","Probe ND filter","Attenuates the probe independently of the motorized pump filter. Its optical density has not been confirmed.","neutral density");ut("SRC_M1","the last probe iris before the combiner");Fe("AP_W4","Probe iris 4","Sets the probe aperture before the two arms meet.");Wn="Common";Fe("COMB","Beam combiner","Transmits the probe and reflects the pump onto a common axis.","merge dichroic");Fe("COMMON_ND15","Common ND15 filter","Attenuates both beams before they pass through the shared irises.","neutral density");si("COMMON_AP COMMON_AP2","Shared iris",["Sets the aperture for the combined beams.","Together with the first iris, checks alignment along the shared axis."],"aperture");Fe("COMMON_L1","Common-path lens","Shapes the combined beams before they reach the vertical mirror board.");si("F1 F2 F3 F4","Lift mirror",["Directs the combined beams up the tall vertical board.","Folds the rising path diagonally down to F3.","Turns the beams upward for the second climb.","Turns the beams horizontally toward G1 on the upper deck."],"fold mirror");ut("G1","the beam splitter at the cryostat");Fe("BS_QD","Cryostat beam splitter","Reflects the incoming beams toward the sample and transmits returning light into the collection path.");ut("CRYO_FOLD1","the cage mirror above the cryostat. The signal retraces this segment");Fe("KCB2","Cage mirror","Turns the horizontal path down into the cryostat. Returning light passes through the same interface.");Fe("CRYO_EXT","Cryostat","Light enters from above. The model stops at the external port and resumes there with the returning signal.","sample cryostage");Wn="Signal";Fe("L_RET1","Collection lens","Receives light transmitted by the cryostat splitter. The microscope also uses this part of the path.");Fe("IM_COUPLER","Imaging coupler","Couples in the separate white-light imaging arm. The spectroscopy signal continues along the main axis to L_RET2.");si("L_RET2 L_RET3 L_RET4","Relay lens",["Receives the signal after the imaging coupler.","Relays the beam between L_RET2 and L_RET4.","Delivers the collected light to the input of the scanning mirrors."],"collection");Fe("GALVO","XY scanning mirrors","The galvanometers steer light by reflection to map the sample plane. The model shows their external ports, with no transmitted imaging branch.","mapping galvo");si("L_SCAN1 L_SCAN2","Scan lens",["Receives light from the reflective scanner output.","Relays the scanned beam toward the spectrometer arm."],"scan");ut("SIG_FOLD","the second turning mirror on the upper deck");ut("SIG_FOLD2","the short vertical board near the spectrometer");Fe("SIG_LIFT_LOW","Lower relay mirror","Raises the signal directly from the upper optical axis to the next mirror.","lift");Fe("SIG_LIFT_HIGH","Upper relay mirror","Turns the beam horizontally at the entrance height of the spectrometer.","lift");Fe("PH","Spectrometer iris","Defines the aperture of the signal approaching the entrance optics.");ut("SPEC_FOLD","the focusing assembly in front of the spectrometer");Fe("L_SPEC","Slit focusing lens","Focuses the collected signal onto the entrance slit.");Fe("SPEC_SHUTTER","Entrance shutter","Controls the light reaching the slit. When closed, the animation stops at the shutter blade.");Fe("SL","Entrance slit","The slit width affects how much light enters the instrument and how well it can separate nearby wavelengths.");Fe("SPEC","Spectrometer","Separates light by wavelength. The model shows the external ports and routes the signal to one detector at a time.");Fe("CCD2","Rear detector","Receives the spectrum from the rear output port. The side port is inactive in this configuration.","camera CCD");Fe("SIDE_DETECTOR","Side detector","Proposed mounting position for an alternate detector at the side port.","camera CCD");Wn="CW";Fe("CW_LASER","CW laser","Provides continuous excitation. In CW mode, the beam travels through the scanner to the sample.","PL");si("CW_L1 CW_L2","CW lens",["Shapes the light from the continuous-wave source.","Works with the first lens to deliver the beam to the turning mirrors."],"CW");for(let i=1;i<=4;i++)ut("CW_M"+i,i===4?"the six-position filter wheel":"CW_M"+(i+1)+" in the continuous-wave arm");Fe("CW_FW","Filter wheel","Selects a filter by rotating one of six positions into the CW beam.");Fe("CW_ND","CW variable ND filter","Adjusts the continuous excitation independently of the pump attenuator.","neutral density");ut("CW_M5","the lower CW lift mirror");Fe("CW_LIFT_LOW","Lower CW lift mirror","Reflects the continuous-wave beam vertically up from the lower deck.");Fe("CW_LIFT_HIGH","Upper CW lift mirror","Reflects the rising beam toward the upper turning mirror.");ut("CW_UPPER_M","the pair of alignment irises");si("CW_A1 CW_A2","CW alignment iris",["Defines the beam position after the lift mirrors.","Checks alignment before the flip-in splitter."],"iris");Fe("CW_FLIP_BS","Flip-in beam splitter","In CW mode the splitter directs excitation into the scan optics. It retracts for pump\u2013probe measurements.");Wn="Imaging";Fe("IM_WHITE_SOURCE","White-light illuminator","Illuminates the sample for imaging. This source is separate from the white light generated in the YAG crystal.");si("IM_L1 IM_L2 IM_L3","Illumination lens",["Collects light from the illuminator.","Shapes the beam between the first and third lenses.","Delivers the illumination to the beam splitter."],"illumination");Fe("IM_ILLUM_BS","Illumination splitter","Routes illumination toward the coupler and separates the returning image for the camera.");ut("IM_CAM_M","the camera optics");si("IM_CAM_L2 IM_CAM_L1","Camera lens",["Receives the image from the turning mirror.","Directs the image onto the camera sensor."],"image");Fe("IM_CAMERA","Imaging camera","Records the sample image under separate white-light illumination. This branch bypasses the scanning mirrors.");var Ih="./bench.webp",de=i=>document.getElementById(i),Gn=Object.keys(Rn),Lh=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#'+i+'I"/></svg>';for(let i of document.querySelectorAll("[data-i]"))i.innerHTML=Lh(i.dataset.i),i.setAttribute("aria-label",i.title);var Dh={Pump:"#ff8978",Monitor:"#ffba57",Probe:"#72eda2",Common:"#ffbbc9",Signal:"#58daff",Source:"#ffe276",CW:"#c592ff",Imaging:"#abacff"},Uh=matchMedia("(prefers-reduced-motion: reduce)").matches,js=de("seek"),Z5=de("stage"),Rh=de("rate"),Rm=vh.NM_01_Survey.matrix.slice(0,3).map(i=>i[2]),K5={both:[[1510,961,105],Rm,3970,1940],lower:[[1522,927,64],[.1,-1,2.7],3500,2020],upper:[[2045,1090,485],[.27,-1,2.15],2490,1360],merge:[[2340,657,291],[-.79,.8,.69],1160,784],end:[[1630,935,520],[.58,-1,1.1],1290,770],detail:[[1756,424,84],[-.57,-1,1.19],608,445],imaging:[[2460,1185,495],[.38,-1,2.1],1340,970]},Ke,ci,mt="bench",is=2,Ti="both",Zt="both",st="",Gt=!1,J5="",Nh=!1,gt=0,Lt=0,At=16,ua=1,vt=!1,Xn=!0,j5=!0,ss=.82,la=0,In=0,Fh=0,ts=0,Bt=null,e0=!0,oi=!0,Qr=!1,t0="",n0=!1,Oh="",ns=!1,$s=0,ha=60,ca=0,Pn=!1,Ph=-1,cn=null,$5=!1;function Bh(){ha=Number(de("fps").value)||(Ke.software||matchMedia("(pointer:coarse)").matches?60:120);let i=Ke.backend.match(/(?:RTX|GTX|Radeon|Arc)\s+[\w -]+/i)?.[0]?.trim();de("renderMode").textContent=(Ke.software?"Software rendering":i||"WebGL 2")+" \xB7 "+ha+" fps limit",$s=0}function Pm(i,e){de("transfer").hidden=!i,de("transfer").firstElementChild.textContent=i,de("retry").hidden=!e}var Im=new it;function zh(i){let e=G5[i==="CW_FLIP_BS"&&is===1?"insert":i],t=e.lo.map((p,g)=>(p+e.hi[g])/2),n=Hn[i]?.slice()||t.slice(),s=W5[i]||[.6,-1,0],[r,o]=s,a=[r-.33*o,o+.33*r,.56],c=188,l=152;if(Math.hypot(r,o)<.3&&(a=[.74,-1,.72]),/^F[1-4]$|^P_F|^CW_LIFT/.test(i)&&(a=[r*.8,i.startsWith("CW")?-1:1,.58]),/^SIG_LIFT/.test(i)&&(a=[-1,-.65,.65]),/^LASER$|^OPA$|^CRYO_EXT$|^SPEC$|^SIDE_DETECTOR$|^CCD2$|^DELAY_STAGE$|^CW_LASER$|^IM_CAMERA$|^OPA_INPUT$/.test(i)){n=t,a=[.58,-1,.85];let p=e.hi.map((g,_)=>g-e.lo[_]);c=Math.max(...p)*1.55,l=(p[2]+.55*Math.max(...p))*1.28}else n[2]-=10;let h={U_W_BAR:[[1898.45,705,129],[.56,-1,.59],151,105],DELAY_STAGE:[[1252,350,62],[-.29,.67,1.45],664,368],GALVO:[[2082,953,517],[1,.62,.76],293,191],ND:[[1741,434,106],[-.38,-1,.62],438,254],BS_PM:[[1726,477,124],[.73,-1,1.42],176,135],POWER:[[1865,254,114],[-.78,1,.61],193,156],PM_IRIS:[[1865,337,123],[-.69,.94,.63],170,127],PM_TURN:[[1865,480,125],[-1,-.81,.64],147,108],R06:[[1724,575,127],[.6,-1,.94],134,100],CHOP:[[1810,575,100],[-1,.38,.58],250,181],CW_LASER:[[1060,1435,128],[.8,-1,.69],251,174],OPA_INPUT:[[887,690,124],[.62,-1,.77],539,358],IM_CAMERA:[[2256,1600,530],[1,-.56,.53],172,139],CW_FLIP_BS:[is===1?[2075,1175,520]:[2087,1162,481],[.86,-1,1.3],209,153],BS_SRC:[[1152,900,110],[.68,-1,.93],369,234],KCB2:[[2800,838,530],[1,-.6,1],243,179],SL:[[1552,844,584],[1,-1,.7],215,146],SPEC_SHUTTER:[[1571,844,584],[.53,-1,1],166,138],L_SPEC:[[1595,844,567],[.35,-1,.62],220,190],CW_FW:[[1975,1435,106],[-1,-.53,.57],256,207]},u={SIG_LIFT_LOW:[-.12,1,.57],AP_P2:[-.84,-.78,.83],COMB:[.64,-1,1.51],SIDE_DETECTOR:[-1,-.45,.84],IM_CAM_L2:[-.7,-1,.94],SL:[.05,-1,.75],W01:[-1,-.23,.81],SPEC_FOLD:[-.31,1,.92],L_RET3:[.63,-1,.94],SPEC_SHUTTER:[.18,-1,.82],CW_A1:[.64,1,.9],PH:[.72,1,.83],R06:[.41,-1,.96]},f=h[i]||[n,a,c,l];return i.startsWith("COMMON_")?f[1]=[-.88,.85,.98]:i.startsWith("IM_L")?f[1]=[-.66,-1,.98]:u[i]&&(f[1]=u[i]),f}function kh(i,e,t){let{cam:n,controls:s}=Ke;s.target.copy(i),n.position.copy(i).addScaledVector(e,5400),n.zoom=gt/t,n.updateProjectionMatrix(),s.update(),e0=!0,oi=!0}function Lm(i,e=!1){let{cam:t,controls:n}=Ke,s=gt/Lt<.78,[r,o,a,c]=s&&i===K5.both?[[1500,980,140],[1,-.13,1.46],2680,3240]:i,l=dt(...o).normalize(),h=de("bar").offsetHeight+(st&&Lt>535?Math.max(100,de("info").offsetHeight)+14:0)+32,u=Math.max(a,c*gt/Math.max(104,Lt-h-40)),f=dt().crossVectors(l,dt().crossVectors(dt(0,0,1),l)).normalize(),p=dt(...r).addScaledVector(f,-u/gt*((h-40)*.44+(i===K5.both&&!s?34:0)));if(st&&Lt<=535&&p.addScaledVector(dt().crossVectors(dt(0,0,1),l).normalize(),-u*.16),Bt=null,cn=null,n0=!1,Pn=!1,clearTimeout(ca),e||Uh||Ke.software&&Zt==="follow")kh(p,l,u);else{let g=n.target.clone(),_=t.position.clone().sub(g).normalize(),m=gt/t.zoom;Bt={at:p,eye:l,width:u,a:g,e:_,startWidth:m,start:performance.now(),ms:Zt==="follow"?Cn.clamp(550/ua,160,670):515}}zt()}function Vh(){return mt==="white"?"imaging":mt==="detail"?"detail":mt==="cw"?At<ci.lowerEnd?"lower":At<14?"upper":"end":At<6.82?"lower":At<ci.lowerEnd?"merge":At<14?"upper":"end"}function ai(i=!1){let e=Zt==="follow"?Vh():Zt,t=st?zh(st):K5[e];if(Gt&&st){let n=G5[st==="CW_FLIP_BS"&&is===1?"insert":st],s=Math.hypot(...n.hi.map((r,o)=>r-n.lo[o]))*1.07;t=[n.lo.map((r,o)=>(r+n.hi[o])/2),t[1],s,s]}st?Ti=$r[st]==="lift"?/^(F1|F3|CW_LIFT_LOW)$/.test(st)?"lower":"both":$r[st]:Ti=e==="lower"||e==="detail"||e==="merge"?"lower":e==="both"?"both":"upper",vt&&el()&&(vt=!1,In=0,li()),J5=e,Ke.show(Ti,is,Gt?st:"",st?[...t[0],t[2]]:null,st),Lm(t,i)}function Hh(){if(!Ke)return;let i=Math.min(gt,Lt);if(gt=Z5.clientWidth,Lt=Z5.clientHeight,!gt||!Lt)return;let{renderer:e,cam:t,controls:n}=Ke;e.setDrawingBufferSize(gt,Lt,Math.min(devicePixelRatio,2,Math.sqrt((Ke.software?375e4:58e5)/(gt*Lt)))),Ke.canvas.style.width=gt+"px",Ke.canvas.style.height=Lt+"px",Ke.view.invalidate(),Object.assign(t,{left:-gt/2,right:gt/2,top:Lt/2,bottom:-Lt/2}),t.updateProjectionMatrix(),n.minZoom=gt/Math.max(6800,3600*gt/Lt),n.maxZoom=gt/Math.min(63,70*gt/Lt),n0&&i?(t.zoom=Cn.clamp(t.zoom*Math.min(gt,Lt)/i,n.minZoom,n.maxZoom),t.updateProjectionMatrix(),n.update(),oi=!0,zt()):ai(!0)}function li(){de("play").innerHTML=Lh(vt?"pause":"play"),de("play").setAttribute("aria-label",vt?"Pause":"Play");for(let[i,e]of Object.entries({power:Xn,solo:Gt,views:!de("menu").hidden,search:!de("find").hidden}))de(i).setAttribute("aria-pressed",String(e));de("legend").style.opacity=Xn?1:.39,de("config").hidden=mt!=="bench",de("angles").querySelector("[value=lower]").disabled=mt==="white",de("angles").querySelector("[value=upper]").disabled=mt==="detail";for(let i of document.querySelectorAll(".options button"))i.classList.toggle("active",i.value===mt||i.value===Zt&&!st);js.max=ii[mt],de("trans").style.setProperty("--p",ss*100+"%"),de("percent").textContent=Math.round(ss*100)+"%"}function Q5(){is=mt==="cw"?1:mt==="bench"?2+ +(de("port").value==="side")+2*Number(de("shutter").checked):2,ci?.dispose(),ci=Ch(mt,is),Ke.view.attach(ci.grp),de("legend").innerHTML=q5[mt].map(([i,e])=>'<span style="--light:'+e+'">'+i+"</span>").join(""),t0="",li()}function zt(){e0=!0,!ts&&!ns&&!document.hidden&&(ts=requestAnimationFrame(Dm))}function Wh(i,e){let{cam:t,controls:n}=Ke,s=i.clone().unproject(t);t.zoom=Cn.clamp(t.zoom*e,n.minZoom,n.maxZoom),t.updateProjectionMatrix();let r=s.sub(i.clone().unproject(t));t.position.add(r),n.target.add(r),n.update(),oi=!0}function Dm(i){if(ts=0,!Nh||ns||document.hidden)return;if(e0&&Ke.view.behind()){ts=requestAnimationFrame(Dm);return}if((vt&&In||Bt||Pn)&&i+.35<$s){zt();return}let e=1e3/ha;if($s=(i-$s>e||$s-i>.35?i:$s)+e,vt&&(At+=In?Math.min(500,i-In)*ua/1e3:0,At>=ii[mt]&&(j5?At%=ii[mt]:(vt=!1,At=ii[mt],li())),e0=!0),In=vt?i:0,Zt==="follow"&&!st&&Vh()!==J5&&ai(),cn){let r=Cn.clamp((i-cn.start)/100,0,1),o=cn.delta*(1-r)*(1-r);Wh(cn.point,Math.exp(cn.left-o)),cn.left=o,r===1&&(cn=null)}let t=!!Bt;if(Bt){let{a:r,at:o,e:a,eye:c,width:l,startWidth:h,start:u,ms:f}=Bt,p=Cn.clamp((i-u)/f,0,1);p=p*p*(3-2*p);let g=l/h,_=Math.abs(1-g)<.001?p:(1-Math.pow(g,p))/(1-g);kh(r.clone().lerp(o,_),a.clone().lerp(c,p).normalize(),h*Math.pow(g,p)),p>=1&&(Bt=null)}if(!e0)return;let{cam:n,view:s}=Ke;if(n.updateMatrixWorld(),oi&&(n.frustum.setFromProjectionMatrix(Im.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),Ke.lod(gt/n.zoom,st,zt,!!Bt,Pn,mt==="detail"&&!st&&!n0&&J5==="detail"),oi=!1),ci.update(At,Xn&&!Gt,gt,Lt,n,Math.sqrt(ss),Ti),s.draw(ci.grp,Pn||!!Bt||t&&s.parallel,Pn&&$5&&!cn),la++,Fh=i,s.parallel&&t&&!Bt&&setTimeout(()=>{!Bt&&!Pn&&!vt&&zt()},150),la===1&&(performance.mark("bench-ready"),Ke.software||(window.requestIdleCallback||setTimeout)(()=>s.warmUp(ci.grp,[k5])),Ke.software)){let r=()=>{la===1&&!Pn&&!Bt&&!vt&&!ns&&zt()};window.requestIdleCallback?window.requestIdleCallback(r,{timeout:550}):setTimeout(r,320)}if(t0===""||vt&&i-t0>=60||!vt&&Math.abs(Number(js.value)-At)>.005){t0=i,js.value=At,js.style.setProperty("--p",At/ii[mt]*100+"%");let r=At.toFixed(1)+" / "+ii[mt]+" s";r!==Ph&&(de("time").textContent=r,Ph=r)}e0=!1,(vt||Bt||cn)&&zt()}function ri(i=""){de("return").hidden=!!i,i!=="find"&&document.activeElement===de("query")&&de("query").blur(),de("find").hidden=i!=="find",de("menu").hidden=i!=="menu",de("info").hidden=!st||!!i,i==="find"&&(de("query").value="",Gh(),de("query").focus()),li()}function Gh(){let i=de("query").value.toLowerCase().trim(),e=Gn.filter(n=>Object.values(Rn[n]).join(" ").toLowerCase().includes(i)),t=e.findIndex(n=>n.toLowerCase()===i);t>0&&e.unshift(e.splice(t,1)[0]),de("count").textContent=e.length+" / "+Gn.length,de("results").innerHTML=e.map(n=>'<button data-id="'+n+'"><span class="dot" style="--light:'+Dh[Rn[n].family]+'"></span>'+Rn[n].name+"<small>"+n+"</small></button>").join("")||"<p>No matching components</p>",de("results").scrollTop=0}function oa(i){if(!i||!Rn[i])return;st||(Oh=Zt,Gt=!1),Zt==="follow"&&(Zt="both"),st=i;let e=Rn[i];de("name").textContent=e.name,de("tag").textContent=e.name.includes(" \xB7 "+i)?"":i,de("what").textContent=e.what,de("mark").style.setProperty("--light",Dh[e.family]),de("atten").hidden=i!=="ND",de("hover").hidden=!0,ri(),ai()}function Si(i){st="",Gt=!1,Zt=i||Oh||"both",ri(),ai()}function Um(i){mt=i,Q5(),At=0,vt=Xn,In=0,Si(mt==="detail"?"detail":mt==="white"?"upper":"follow")}function el(){return mt==="detail"&&Ti==="upper"||mt==="white"&&Ti==="lower"}function aa(i=!1){ri(),Gt&&(Gt=!1,ai()),i||At>=ii[mt]-.03?(At=0,vt=!0,Xn=!0,!st&&Zt==="both"&&!n0&&(Zt="follow")):(vt=!vt,Xn=!0),vt&&el()&&Si("follow"),In=0,li(),zt()}function Nm(){let{cam:i,canvas:e,controls:t}=Ke,n=null,s=-1/0,r="",o=0,a=h=>Ke.pick(h.clientX/gt*2-1,1-h.clientY/Lt*2);function c(){Bt=null,n0=!0,oi=!0,Pn=!0,clearTimeout(ca),n||l(),Zt==="follow"&&(Zt=Ti),zt()}function l(){clearTimeout(ca),ca=setTimeout(()=>{Pn=!1,oi=!0,zt()},200)}t.addEventListener("change",()=>{n&&!Bt&&(Ke.view.parallel?c():(Pn=!0,clearTimeout(ca))),oi=!0,zt()}),t.addEventListener("start",()=>{de("hover").hidden=!0}),e.addEventListener("wheel",h=>{if(!h.deltaY)return;$5=!1,c();let u=h.deltaY*(h.deltaMode===1?16:h.deltaMode===2?100:1),f=!Uh&&!h.ctrlKey&&Math.abs(u)>=48;if(!n&&!f){cn=null;return}h.preventDefault(),h.stopImmediatePropagation(),de("hover").hidden=!0,n&&(Qr=!0);let p=dt(2*h.clientX/gt-1,1-2*h.clientY/Lt,0),g=Math.log(.95)*t.zoomSpeed*u*.01,_=(cn?.left||0)+g,m=f?_*.65:0;Wh(p,Math.exp(_-m)),cn=m?{point:p,start:performance.now(),left:m,delta:m}:null},{passive:!1,capture:!0}),e.addEventListener("pointerdown",h=>{if($5=h.button===2||h.button===0&&(h.ctrlKey||h.metaKey||h.shiftKey),!de("menu").hidden||!de("find").hidden){ri(),n=null;return}Qr=!h.isPrimary,n=[h.clientX,h.clientY]}),e.addEventListener("pointermove",h=>{if(n){(Qr||Math.hypot(h.clientX-n[0],h.clientY-n[1])>4)&&(Qr=!0,c());return}if(h.pointerType!=="mouse"||Bt||h.buttons||h.timeStamp-s<33)return;s=h.timeStamp;let u=a(h),f=de("hover");e.style.cursor=u?"pointer":"grab",f.hidden=!u,u&&(r!==u&&(r=u,f.textContent=Rn[u].name,o=f.offsetWidth),f.style.left=Math.max(3,Math.min(h.clientX+14,gt-o-6))+"px",f.style.top=Math.max(3,h.clientY-36)+"px")}),e.addEventListener("pointerleave",()=>{de("hover").hidden=!0}),e.addEventListener("pointercancel",()=>{n=null,l()}),e.addEventListener("pointerup",h=>{if(!n)return;if(n=null,Qr||h.button!==0){l();return}Pn&&l();let u=a(h);u?oa(u):st&&Si()}),de("fps").onchange=Bh,de("retry").onclick=Ke.retry,de("play").onclick=()=>aa(),de("replay").onclick=()=>aa(!0),de("power").onclick=()=>{Xn=!Xn,Xn?At===0&&!el()&&(vt=!0):vt=!1,Gt&&(Gt=!1,ai()),In=0,li(),zt()},Rh.onchange=()=>ua=Number(Rh.value),js.oninput=()=>{vt=!1,In=0,At=Number(js.value),t0="",Gt&&(Gt=!1,ai()),li(),zt()},de("trans").oninput=()=>{ss=Number(de("trans").value)/100,Ke.view.parallel&&(Pn=!0,l()),Ke.setTransmission(ss),li(),zt()},de("views").onclick=()=>ri(de("menu").hidden?"menu":""),de("search").onclick=()=>ri(de("find").hidden?"find":""),de("query").oninput=Gh,de("results").onclick=h=>oa(h.target.closest("button")?.dataset.id),de("angles").onclick=h=>{h.target.value&&Si(h.target.value)},de("modes").onclick=h=>{h.target.value&&Um(h.target.value)},de("loop").onchange=()=>j5=de("loop").checked,de("port").onchange=de("shutter").onchange=()=>{Q5(),ai(!0)},de("home").onclick=()=>Si("both"),de("close").onclick=()=>Si();for(let h of document.querySelectorAll("[data-hide]"))h.onclick=()=>ri();de("solo").onclick=()=>{Gt=!Gt,Gt&&(vt=!1),li(),ai()},de("next").onclick=()=>oa(Gn[(Gn.indexOf(st)+1)%Gn.length]),de("prev").onclick=()=>oa(Gn[(Gn.indexOf(st)+Gn.length-1)%Gn.length]),de("dock").addEventListener("click",h=>{h.detail>0&&h.target.closest("button")?.blur()}),de("full").hidden=!document.fullscreenEnabled,de("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),window.addEventListener("keydown",h=>{if(!(h.ctrlKey||h.metaKey||h.altKey||h.isComposing)){if(h.key==="Escape"){!de("menu").hidden||!de("find").hidden?ri():Si(st?null:"both");return}if(h.target===de("query")){h.key==="Enter"&&de("results").querySelector("button")?.click();return}h.key==="/"&&(h.preventDefault(),ri("find")),h.code==="KeyR"&&aa(!0),h.code==="KeyL"&&de("power").click(),h.code==="KeyH"&&Si("both"),h.code==="Space"&&!h.target.matches("button,select,input[type=checkbox]")&&(h.preventDefault(),h.repeat||aa())}}),document.addEventListener("visibilitychange",()=>{In=0,document.hidden?(cancelAnimationFrame(ts),ts=0):zt()}),window.addEventListener("resize",Hh),e.addEventListener("webglcontextlost",h=>{h.preventDefault(),ns=!0,In=0,cancelAnimationFrame(ts),ts=0,de("load").hidden=!1,de("load").textContent="Restoring the scene\u2026",setTimeout(()=>{ns&&(de("load").innerHTML="Graphics interrupted. <button>Reload</button>",de("load").querySelector("button").onclick=()=>location.reload())},5500)}),e.addEventListener("webglcontextrestored",()=>{ns=!1,de("load").hidden=!0,Ke.renderer.shadowMap.needsUpdate=!0,Ke.view.invalidate(),oi=!0,zt()})}function Fm(){let i=de("load");i.className="flat",i.removeAttribute("role"),i.innerHTML='<div id="figure"><img alt="Pump\u2013probe bench overview" draggable="false" src="'+Ih+'"></div><section class="glass"><div class="row"><strong>Bench overview</strong><button id="fit">Fit</button></div><p>3D is unavailable. Drag to pan, scroll or pinch to zoom.</p><select aria-label="Component guide" id="guide"></select><p id="description"></p><a href="./about.html">Model notes</a></section>';let e=i.querySelector("img"),t=de("guide"),n=de("figure");for(let o of Gn){let a=Rn[o].name;t.add(new Option(a.endsWith(" \xB7 "+o)?a:a+" \xB7 "+o,o))}t.onchange=()=>de("description").textContent=Rn[t.value].what,t.onchange();let s=new wn(-1,1,1,-1,1,10);s.position.z=2;let r=new Zs(s,n);r.enableRotate=!1,r.zoomToCursor=!0,r.minZoom=1,r.maxZoom=6,r.mouseButtons.LEFT=Nn.PAN,r.touches.ONE=Fn.PAN,r.addEventListener("change",()=>{let o=Cn.clamp(-s.position.x*s.zoom,1-s.zoom,s.zoom-1),a=Cn.clamp(s.position.y*s.zoom,1-s.zoom,s.zoom-1);s.position.x=r.target.x=-o/s.zoom,s.position.y=r.target.y=a/s.zoom,e.style.transform="translate("+o*50+"%,"+a*50+"%) scale("+s.zoom+")"}),de("fit").onclick=()=>r.reset()}async function Om(){try{if(Ke=await Sh(Z5,Pm,i=>{de("progress").hidden=!1,de("progress").value=i,de("loadText").textContent=i===1?"Preparing the scene\u2026":"Loading the optical bench \xB7 "+Math.floor(i*100)+"%"}),Bh(),Ke.setTransmission(ss),de("dock").hidden=!1,Q5(),Nm(),Hh(),Nh=!0,de("load").hidden=!0,zt(),location.hostname!=="127.0.0.1"&&location.hostname!=="localhost")return;window.focusProbe=()=>{let[i,e,t]=zh(st)[0],n=["OPA","LASER","SPEC","CCD2","SIDE_DETECTOR","CW_LASER","OPA_INPUT","IM_CAMERA","CW_FLIP_BS","CRYO_EXT","CHOP"].includes(st)?[i,e,t]:Hn[st]||[i,e,t],s=dt(...n).project(Ke.cam);return[Ke.pick(s.x,s.y),Math.round(gt*(1+s.x)/2),Math.round(Lt*(1-s.y)/2)]},window.benchStats=()=>({mode:mt,focus:st,angle:Zt,layer:Ti,frame:is,solo:Gt,t:At,speed:ua,playing:vt,on:Xn,tr:ss,loop:j5,draws:la,tick:Fh,cap:ha,lost:ns,interacting:Pn,pose:[...Ke.cam.position.toArray(),...Ke.controls.target.toArray(),Ke.cam.zoom],transition:!!Bt,segments:ci.segments,lights:ci.grp.visible,zoom:Ke.cam.zoom,azimuth:Ke.controls.getAzimuthalAngle(),pixels:[Ke.canvas.width,Ke.canvas.height],triangles:Ke.renderer.info.render.triangles,calls:Ke.renderer.info.render.calls,...Ke.renderer.info.memory,programs:Ke.renderer.info.programs.length,...Ke.stats()})}catch(i){if(i.message==="WebGL unavailable"){Fm();return}console.error(i),de("dock").hidden=!0,de("load").hidden=!1,de("load").innerHTML='<img alt="Pump\u2013probe bench overview" src="'+Ih+'"><span id="errorText"></span><button>Reload</button><a href="./about.html">Read the model notes</a>',de("errorText").textContent="Unable to load the 3D scene. Check your connection and try again.",de("load").querySelector("button").onclick=()=>location.reload()}}location.protocol!=="file:"&&Om();})();
