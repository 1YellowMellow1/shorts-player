const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./robot-0kfCzu1l.js","./saugroboter-Br_zPFCc.js","./saugroboter-BP--vONf.css"])))=>i.map(i=>d[i]);
import{C as xt,c as to,i as Jc,a as Kc,g as $c,d as Qc,s as jc,b as Ma,_ as th}from"./saugroboter-Br_zPFCc.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xr="188",eh=0,_a=1,nh=2,es=1,ih=2,Qi=3,ri=0,en=1,Te=2,Ci=0,ns=1,wa=2,Sa=3,ba=4,sh=5,Ai=100,oh=101,rh=102,ah=103,lh=104,ch=200,hh=201,dh=202,fh=203,Gl=204,Bl=205,uh=206,ph=207,mh=208,gh=209,xh=210,vh=211,Mh=212,_h=213,wh=214,Qo=0,jo=1,tr=2,rs=3,er=4,nr=5,ir=6,sr=7,zl=0,Sh=1,bh=2,Fn=0,Hl=1,Vl=2,Wl=3,Xl=4,Yl=5,ql=6,Yr=7,Zl=300,Zn=301,ai=302,qs=303,Zs=304,or=1e3,Dn=1001,rr=1002,Fe=1003,fo=1004,ya=1005,tn=1006,yh=1007,Li=1008,on=1009,Jl=1010,Kl=1011,as=1012,qr=1013,yn=1014,rn=1015,Tn=1016,Zr=1017,Jr=1018,Di=1020,$l=35902,Ql=35899,jl=1021,tc=1022,wn=1023,Gn=1026,Ln=1027,Kr=1028,$r=1029,li=1030,Qr=1031,jr=1033,Js=33776,Ks=33777,$s=33778,Qs=33779,ar=35840,lr=35841,cr=35842,hr=35843,dr=36196,fr=37492,ur=37496,pr=37488,mr=37489,eo=37490,gr=37491,xr=37808,vr=37809,Mr=37810,_r=37811,wr=37812,Sr=37813,br=37814,yr=37815,Tr=37816,Er=37817,Ar=37818,Rr=37819,Pr=37820,Cr=37821,Ir=36492,Lr=36494,Dr=36495,Ur=36283,Nr=36284,no=36285,Fr=36286,Th=3200,Or=0,Eh=1,Yn="",Oe="srgb",io="srgb-linear",so="linear",ye="srgb",uo=7680,Ah=519,Rh=512,Ph=513,Ch=514,ec=515,Ih=516,Lh=517,nc=518,ic=519,Dh=35044,Ri=35048,Ta="300 es",mn=2e3,ls=2001;function Uh(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function oo(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Nh(){const o=oo("canvas");return o.style.display="block",o}const Ea={};function Aa(...o){const t="THREE."+o.shift();console.log(t,...o)}function sc(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=o[1];e&&e.isStackTrace?o[0]+=" "+e.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function se(...o){o=sc(o);const t="THREE."+o.shift();{const e=o[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...o)}}function _e(...o){o=sc(o);const t="THREE."+o.shift();{const e=o[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...o)}}function Un(...o){const t=o.join(" ");t in Ea||(Ea[t]=!0,se(...o))}function Fh(o,t,e){return new Promise(function(n,s){function i(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:n()}}setTimeout(i,e)})}const Oh={[Qo]:Qo,[tr]:ir,[er]:er,[rs]:nr,[jo]:jo,[ir]:tr,[sr]:sr,[nr]:rs};class di{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const i=s.indexOf(e);i!==-1&&s.splice(i,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let i=0,r=s.length;i<r;i++)s[i].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],po=Math.PI/180,kr=180/Math.PI;function ki(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[o&255]+Xe[o>>8&255]+Xe[o>>16&255]+Xe[o>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function fe(o,t,e){return Math.max(t,Math.min(e,o))}function kh(o,t){return(o%t+t)%t}function mo(o,t,e){return(1-e)*o+e*t}function Gr(o){return Math.pow(2,Math.floor(Math.log2(o)))}function ta(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gh(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const e=ta(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/e,-1)}function Bh(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const e=ta(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*e)}class Dt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),i=this.x-t.x,r=this.y-t.y;return this.x=i*n-r*s+t.x,this.y=i*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,i,r,l){let c=n[s+0],a=n[s+1],f=n[s+2],h=n[s+3],u=i[r+0],d=i[r+1],p=i[r+2],g=i[r+3];if(h!==g||c!==u||a!==d||f!==p){let m=c*u+a*d+f*p+h*g;m<0&&(u=-u,d=-d,p=-p,g=-g,m=-m);let x=1-l;if(m<.9995){const _=Math.acos(m),w=Math.sin(_);x=Math.sin(x*_)/w,l=Math.sin(l*_)/w,c=c*x+u*l,a=a*x+d*l,f=f*x+p*l,h=h*x+g*l}else{c=c*x+u*l,a=a*x+d*l,f=f*x+p*l,h=h*x+g*l;const _=1/Math.sqrt(c*c+a*a+f*f+h*h);c*=_,a*=_,f*=_,h*=_}}t[e]=c,t[e+1]=a,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,i,r){const l=n[s],c=n[s+1],a=n[s+2],f=n[s+3],h=i[r],u=i[r+1],d=i[r+2],p=i[r+3];return t[e]=l*p+f*h+c*d-a*u,t[e+1]=c*p+f*u+a*h-l*d,t[e+2]=a*p+f*d+l*u-c*h,t[e+3]=f*p-l*h-c*u-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,i=t._z,r=t._order,l=Math.cos,c=Math.sin,a=l(n/2),f=l(s/2),h=l(i/2),u=c(n/2),d=c(s/2),p=c(i/2);switch(r){case"XYZ":this._x=u*f*h+a*d*p,this._y=a*d*h-u*f*p,this._z=a*f*p+u*d*h,this._w=a*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+a*d*p,this._y=a*d*h-u*f*p,this._z=a*f*p-u*d*h,this._w=a*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-a*d*p,this._y=a*d*h+u*f*p,this._z=a*f*p+u*d*h,this._w=a*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-a*d*p,this._y=a*d*h+u*f*p,this._z=a*f*p-u*d*h,this._w=a*f*h+u*d*p;break;case"YZX":this._x=u*f*h+a*d*p,this._y=a*d*h+u*f*p,this._z=a*f*p-u*d*h,this._w=a*f*h-u*d*p;break;case"XZY":this._x=u*f*h-a*d*p,this._y=a*d*h-u*f*p,this._z=a*f*p+u*d*h,this._w=a*f*h+u*d*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],i=e[8],r=e[1],l=e[5],c=e[9],a=e[2],f=e[6],h=e[10],u=n+l+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(i-a)*d,this._z=(r-s)*d}else if(n>l&&n>h){const d=2*Math.sqrt(1+n-l-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(i+a)/d}else if(l>h){const d=2*Math.sqrt(1+l-n-h);this._w=(i-a)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+h-n-l);this._w=(r-s)/d,this._x=(i+a)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,i=t._z,r=t._w,l=e._x,c=e._y,a=e._z,f=e._w;return this._x=n*f+r*l+s*a-i*c,this._y=s*f+r*c+i*l-n*a,this._z=i*f+r*a+n*c-s*l,this._w=r*f-n*l-s*c-i*a,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,i=t._z,r=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,i=-i,r=-r,l=-l);let c=1-e;if(l<.9995){const a=Math.acos(l),f=Math.sin(a);c=Math.sin(c*a)/f,e=Math.sin(e*a)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+i*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+i*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ra.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ra.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6]*s,this.y=i[1]*e+i[4]*n+i[7]*s,this.z=i[2]*e+i[5]*n+i[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,i=t.elements,r=1/(i[3]*e+i[7]*n+i[11]*s+i[15]);return this.x=(i[0]*e+i[4]*n+i[8]*s+i[12])*r,this.y=(i[1]*e+i[5]*n+i[9]*s+i[13])*r,this.z=(i[2]*e+i[6]*n+i[10]*s+i[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,i=t.x,r=t.y,l=t.z,c=t.w,a=2*(r*s-l*n),f=2*(l*e-i*s),h=2*(i*n-r*e);return this.x=e+c*a+r*h-l*f,this.y=n+c*f+l*a-i*h,this.z=s+c*h+i*f-r*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[4]*n+i[8]*s,this.y=i[1]*e+i[5]*n+i[9]*s,this.z=i[2]*e+i[6]*n+i[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,i=t.z,r=e.x,l=e.y,c=e.z;return this.x=s*c-i*l,this.y=i*r-n*c,this.z=n*l-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const go=new X,Ra=new Gi;class ae{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,i,r,l,c,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,i,r,l,c,a)}set(t,e,n,s,i,r,l,c,a){const f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=i,f[5]=c,f[6]=n,f[7]=r,f[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,i=this.elements,r=n[0],l=n[3],c=n[6],a=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],g=s[0],m=s[3],x=s[6],_=s[1],w=s[4],S=s[7],A=s[2],y=s[5],M=s[8];return i[0]=r*g+l*_+c*A,i[3]=r*m+l*w+c*y,i[6]=r*x+l*S+c*M,i[1]=a*g+f*_+h*A,i[4]=a*m+f*w+h*y,i[7]=a*x+f*S+h*M,i[2]=u*g+d*_+p*A,i[5]=u*m+d*w+p*y,i[8]=u*x+d*S+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],l=t[5],c=t[6],a=t[7],f=t[8];return e*r*f-e*l*a-n*i*f+n*l*c+s*i*a-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],l=t[5],c=t[6],a=t[7],f=t[8],h=f*r-l*a,u=l*c-f*i,d=a*i-r*c,p=e*h+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=h*g,t[1]=(s*a-f*n)*g,t[2]=(l*n-s*r)*g,t[3]=u*g,t[4]=(f*e-s*c)*g,t[5]=(s*i-l*e)*g,t[6]=d*g,t[7]=(n*c-a*e)*g,t[8]=(r*e-n*i)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,i,r,l){const c=Math.cos(i),a=Math.sin(i);return this.set(n*c,n*a,-n*(c*r+a*l)+r+t,-s*a,s*c,-s*(-a*r+c*l)+l+e,0,0,1),this}scale(t,e){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xo.makeScale(t,e)),this}rotate(t){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xo.makeRotation(-t)),this}translate(t,e){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xo=new ae,Pa=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ca=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zh(){const o={enabled:!0,workingColorSpace:io,spaces:{},convert:function(s,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===ye&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[i].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b))),s},workingToColorSpace:function(s,i){return this.convert(s,this.workingColorSpace,i)},colorSpaceToWorking:function(s,i){return this.convert(s,i,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,i=this.workingColorSpace){return s.fromArray(this.spaces[i].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,i,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[i].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[io]:{primaries:t,whitePoint:n,transfer:so,toXYZ:Pa,fromXYZ:Ca,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Pa,fromXYZ:Ca,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),o}const ge=zh();function On(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ii(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let pi;class Hh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pi===void 0&&(pi=oo("canvas")),pi.width=t.width,pi.height=t.height;const s=pi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),i=s.data;for(let r=0;r<i.length;r++)i[r]=On(i[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vh=0;class ea{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let r=0,l=s.length;r<l;r++)s[r].isDataTexture?i.push(vo(s[r].image)):i.push(vo(s[r]))}else i=vo(s);n.url=i}return e||(t.images[this.uuid]=n),n}}function vo(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Hh.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}let Wh=0;const Mo=new X;class qe extends di{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=Dn,s=Dn,i=tn,r=Li,l=wn,c=on,a=qe.DEFAULT_ANISOTROPY,f=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=ki(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=i,this.minFilter=r,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mo).x}get height(){return this.source.getSize(Mo).y}get depth(){return this.source.getSize(Mo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case rr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case rr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Zl;qe.DEFAULT_ANISOTROPY=1;class De{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,i=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*i,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*i,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*i,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=fe(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,i;const c=t.elements,a=c[0],f=c[4],h=c[8],u=c[1],d=c[5],p=c[9],g=c[2],m=c[6],x=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+g)<.1&&Math.abs(p+m)<.1&&Math.abs(a+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(a+1)/2,S=(d+1)/2,A=(x+1)/2,y=(f+u)/4,M=(h+g)/4,T=(p+m)/4;return w>S&&w>A?w<.01?(n=0,s=.707106781,i=.707106781):(n=Math.sqrt(w),s=y/n,i=M/n):S>A?S<.01?(n=.707106781,s=0,i=.707106781):(s=Math.sqrt(S),n=y/s,i=T/s):A<.01?(n=.707106781,s=.707106781,i=0):(i=Math.sqrt(A),n=M/i,s=T/i),this.set(n,s,i,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-g)*(h-g)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-g)/_,this.z=(u-f)/_,this.w=Math.acos((a+d+x-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xh extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];const s=n.count;for(let i=0;i<s;i++)this.textures[i]=new qe({width:t,height:e,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++){const l=this.textures[i],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ea(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Xh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class oc extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yh extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Pe{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,i,r,l,c,a,f,h,u,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,i,r,l,c,a,f,h,u,d,p,g,m)}set(t,e,n,s,i,r,l,c,a,f,h,u,d,p,g,m){const x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=i,x[5]=r,x[9]=l,x[13]=c,x[2]=a,x[6]=f,x[10]=h,x[14]=u,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),i=1/mi.setFromMatrixColumn(t,1).length(),r=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*i,e[5]=n[5]*i,e[6]=n[6]*i,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,i=t.z,r=Math.cos(n),l=Math.sin(n),c=Math.cos(s),a=Math.sin(s),f=Math.cos(i),h=Math.sin(i);if(t.order==="XYZ"){const u=r*f,d=r*h,p=l*f,g=l*h;e[0]=c*f,e[4]=-c*h,e[8]=a,e[1]=d+p*a,e[5]=u-g*a,e[9]=-l*c,e[2]=g-u*a,e[6]=p+d*a,e[10]=r*c}else if(t.order==="YXZ"){const u=c*f,d=c*h,p=a*f,g=a*h;e[0]=u+g*l,e[4]=p*l-d,e[8]=r*a,e[1]=r*h,e[5]=r*f,e[9]=-l,e[2]=d*l-p,e[6]=g+u*l,e[10]=r*c}else if(t.order==="ZXY"){const u=c*f,d=c*h,p=a*f,g=a*h;e[0]=u-g*l,e[4]=-r*h,e[8]=p+d*l,e[1]=d+p*l,e[5]=r*f,e[9]=g-u*l,e[2]=-r*a,e[6]=l,e[10]=r*c}else if(t.order==="ZYX"){const u=r*f,d=r*h,p=l*f,g=l*h;e[0]=c*f,e[4]=p*a-d,e[8]=u*a+g,e[1]=c*h,e[5]=g*a+u,e[9]=d*a-p,e[2]=-a,e[6]=l*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,d=r*a,p=l*c,g=l*a;e[0]=c*f,e[4]=g-u*h,e[8]=p*h+d,e[1]=h,e[5]=r*f,e[9]=-l*f,e[2]=-a*f,e[6]=d*h+p,e[10]=u-g*h}else if(t.order==="XZY"){const u=r*c,d=r*a,p=l*c,g=l*a;e[0]=c*f,e[4]=-h,e[8]=a*f,e[1]=u*h+g,e[5]=r*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=l*f,e[10]=g*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qh,t,Zh)}lookAt(t,e,n){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),zn.crossVectors(n,nn),zn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),zn.crossVectors(n,nn)),zn.normalize(),vs.crossVectors(nn,zn),s[0]=zn.x,s[4]=vs.x,s[8]=nn.x,s[1]=zn.y,s[5]=vs.y,s[9]=nn.y,s[2]=zn.z,s[6]=vs.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,i=this.elements,r=n[0],l=n[4],c=n[8],a=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],g=n[6],m=n[10],x=n[14],_=n[3],w=n[7],S=n[11],A=n[15],y=s[0],M=s[4],T=s[8],C=s[12],P=s[1],L=s[5],F=s[9],I=s[13],N=s[2],k=s[6],H=s[10],D=s[14],q=s[3],G=s[7],U=s[11],tt=s[15];return i[0]=r*y+l*P+c*N+a*q,i[4]=r*M+l*L+c*k+a*G,i[8]=r*T+l*F+c*H+a*U,i[12]=r*C+l*I+c*D+a*tt,i[1]=f*y+h*P+u*N+d*q,i[5]=f*M+h*L+u*k+d*G,i[9]=f*T+h*F+u*H+d*U,i[13]=f*C+h*I+u*D+d*tt,i[2]=p*y+g*P+m*N+x*q,i[6]=p*M+g*L+m*k+x*G,i[10]=p*T+g*F+m*H+x*U,i[14]=p*C+g*I+m*D+x*tt,i[3]=_*y+w*P+S*N+A*q,i[7]=_*M+w*L+S*k+A*G,i[11]=_*T+w*F+S*H+A*U,i[15]=_*C+w*I+S*D+A*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],i=t[12],r=t[1],l=t[5],c=t[9],a=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],g=t[7],m=t[11],x=t[15],_=c*d-a*u,w=l*d-a*h,S=l*u-c*h,A=r*d-a*f,y=r*u-c*f,M=r*h-l*f;return e*(g*_-m*w+x*S)-n*(p*_-m*A+x*y)+s*(p*w-g*A+x*M)-i*(p*S-g*y+m*M)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],i=t[1],r=t[5],l=t[9],c=t[2],a=t[6],f=t[10];return e*(r*f-l*a)-n*(i*f-l*c)+s*(i*a-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],l=t[5],c=t[6],a=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],g=t[13],m=t[14],x=t[15],_=e*l-n*r,w=e*c-s*r,S=e*a-i*r,A=n*c-s*l,y=n*a-i*l,M=s*a-i*c,T=f*g-h*p,C=f*m-u*p,P=f*x-d*p,L=h*m-u*g,F=h*x-d*g,I=u*x-d*m,N=_*I-w*F+S*L+A*P-y*C+M*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/N;return t[0]=(l*I-c*F+a*L)*k,t[1]=(s*F-n*I-i*L)*k,t[2]=(g*M-m*y+x*A)*k,t[3]=(u*y-h*M-d*A)*k,t[4]=(c*P-r*I-a*C)*k,t[5]=(e*I-s*P+i*C)*k,t[6]=(m*S-p*M-x*w)*k,t[7]=(f*M-u*S+d*w)*k,t[8]=(r*F-l*P+a*T)*k,t[9]=(n*P-e*F-i*T)*k,t[10]=(p*y-g*S+x*_)*k,t[11]=(h*S-f*y-d*_)*k,t[12]=(l*C-r*L-c*T)*k,t[13]=(e*L-n*C+s*T)*k,t[14]=(g*w-p*A-m*_)*k,t[15]=(f*A-h*w+u*_)*k,this}scale(t){const e=this.elements,n=t.x,s=t.y,i=t.z;return e[0]*=n,e[4]*=s,e[8]*=i,e[1]*=n,e[5]*=s,e[9]*=i,e[2]*=n,e[6]*=s,e[10]*=i,e[3]*=n,e[7]*=s,e[11]*=i,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),i=1-n,r=t.x,l=t.y,c=t.z,a=i*r,f=i*l;return this.set(a*r+n,a*l-s*c,a*c+s*l,0,a*l+s*c,f*l+n,f*c-s*r,0,a*c-s*l,f*c+s*r,i*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,i,r){return this.set(1,n,i,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,i=e._x,r=e._y,l=e._z,c=e._w,a=i+i,f=r+r,h=l+l,u=i*a,d=i*f,p=i*h,g=r*f,m=r*h,x=l*h,_=c*a,w=c*f,S=c*h,A=n.x,y=n.y,M=n.z;return s[0]=(1-(g+x))*A,s[1]=(d+S)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(d-S)*y,s[5]=(1-(u+x))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(p+w)*M,s[9]=(m-_)*M,s[10]=(1-(u+g))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const i=this.determinantAffine();if(i===0)return n.set(1,1,1),e.identity(),this;let r=mi.set(s[0],s[1],s[2]).length();const l=mi.set(s[4],s[5],s[6]).length(),c=mi.set(s[8],s[9],s[10]).length();i<0&&(r=-r),hn.copy(this);const a=1/r,f=1/l,h=1/c;return hn.elements[0]*=a,hn.elements[1]*=a,hn.elements[2]*=a,hn.elements[4]*=f,hn.elements[5]*=f,hn.elements[6]*=f,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,e.setFromRotationMatrix(hn),n.x=r,n.y=l,n.z=c,this}makePerspective(t,e,n,s,i,r,l=mn,c=!1){const a=this.elements,f=2*i/(e-t),h=2*i/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(c)p=i/(r-i),g=r*i/(r-i);else if(l===mn)p=-(r+i)/(r-i),g=-2*r*i/(r-i);else if(l===ls)p=-r/(r-i),g=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=f,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=h,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=g,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,i,r,l=mn,c=!1){const a=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,g;if(c)p=1/(r-i),g=r/(r-i);else if(l===mn)p=-2/(r-i),g=-(r+i)/(r-i);else if(l===ls)p=-1/(r-i),g=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=f,a[4]=0,a[8]=0,a[12]=u,a[1]=0,a[5]=h,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=p,a[14]=g,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mi=new X,hn=new Pe,qh=new X(0,0,0),Zh=new X(1,1,1),zn=new X,vs=new X,nn=new X,Ia=new Pe,La=new Gi;class Jn{constructor(t=0,e=0,n=0,s=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,i=s[0],r=s[4],l=s[8],c=s[1],a=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(u,a),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-h,i),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(c,i));break;case"ZYX":this._y=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,i)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,a),this._y=Math.atan2(-h,i)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,a),this._y=Math.atan2(l,i)):(this._x=Math.atan2(-f,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ia.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ia,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return La.setFromEuler(this),this.setFromQuaternion(La,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class rc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jh=0;const Da=new X,gi=new Gi,An=new Pe,Ms=new X,Wi=new X,Kh=new X,$h=new Gi,Ua=new X(1,0,0),Na=new X(0,1,0),Fa=new X(0,0,1),Oa={type:"added"},Qh={type:"removed"},xi={type:"childadded",child:null},_o={type:"childremoved",child:null};let wo=!0,So=!0;class je extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new X,e=new Jn,n=new Gi,s=new X(1,1,1);function i(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(i),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ae}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=wo,this.matrixWorldAutoUpdate=So,this.matrixWorldNeedsUpdate=!1,this.layers=new rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Ua,t)}rotateY(t){return this.rotateOnAxis(Na,t)}rotateZ(t){return this.rotateOnAxis(Fa,t)}translateOnAxis(t,e){return Da.copy(t).applyQuaternion(this.quaternion),this.position.add(Da.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ua,t)}translateY(t){return this.translateOnAxis(Na,t)}translateZ(t){return this.translateOnAxis(Fa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ms.copy(t):Ms.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Wi,Ms,this.up):An.lookAt(Ms,Wi,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(An),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oa),xi.child=t,this.dispatchEvent(xi),xi.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qh),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oa),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,t,Kh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,$h,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,i=this.matrix.elements;i[12]+=e-i[0]*e-i[4]*n-i[8]*s,i[13]+=n-i[1]*e-i[5]*n-i[9]*s,i[14]+=s-i[2]*e-i[6]*n-i[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function i(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let a=0,f=c.length;a<f;a++){const h=c[a];i(t.shapes,h)}else i(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(i(t.materials,this.material[c]));s.material=l}else s.material=i(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(i(t.animations,c))}}if(e){const l=r(t.geometries),c=r(t.materials),a=r(t.textures),f=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),p=r(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),a.length>0&&(n.textures=a),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(l){const c=[];for(const a in l){const f=l[a];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So=t}}je.DEFAULT_UP=new X(0,1,0);class vt extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jh={type:"move"};class bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,i=null,r=null;const l=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){r=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),x=this._getHandJoint(a,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}const f=a.joints["index-finger-tip"],h=a.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;a.inputState.pinching&&u>d+p?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&u<=d-p&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,n),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&i!==null&&(s=i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(jh)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=i!==null),a!==null&&(a.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},ti={h:0,s:0,l:0};function yo(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=kh(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=yo(r,i,t+1/3),this.g=yo(r,i,t),this.b=yo(r,i,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(i){i!==void 0&&parseFloat(i)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let i;const r=s[1],l=s[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,e);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const i=s[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(i,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=ac[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ge.workingToColorSpace(Ye.copy(this),t),Math.round(fe(Ye.r*255,0,255))*65536+Math.round(fe(Ye.g*255,0,255))*256+Math.round(fe(Ye.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Ye.copy(this),e);const n=Ye.r,s=Ye.g,i=Ye.b,r=Math.max(n,s,i),l=Math.min(n,s,i);let c,a;const f=(l+r)/2;if(l===r)c=0,a=0;else{const h=r-l;switch(a=f<=.5?h/(r+l):h/(2-r-l),r){case n:c=(s-i)/h+(s<i?6:0);break;case s:c=(i-n)/h+2;break;case i:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=a,t.l=f,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Oe){ge.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,n=Ye.g,s=Ye.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(dn),this.setHSL(dn.h+t,dn.s+e,dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(dn),t.getHSL(ti),dn.s===0&&(dn.h=ti.h),ti.s===0&&(ti.h=dn.h);const n=mo(dn.h,ti.h,e),s=mo(dn.s,ti.s,e),i=mo(dn.l,ti.l,e);return this.setHSL(n,s,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,i=t.elements;return this.r=i[0]*e+i[3]*n+i[6]*s,this.g=i[1]*e+i[4]*n+i[7]*s,this.b=i[2]*e+i[5]*n+i[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Jt;Jt.NAMES=ac;class td extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const fn=new X,Rn=new X,To=new X,Pn=new X,vi=new X,Mi=new X,ka=new X,Eo=new X,Ao=new X,Ro=new X,Po=new De,Co=new De,Io=new De;class qn{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);const i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(t,e,n,s,i){fn.subVectors(s,e),Rn.subVectors(n,e),To.subVectors(t,e);const r=fn.dot(fn),l=fn.dot(Rn),c=fn.dot(To),a=Rn.dot(Rn),f=Rn.dot(To),h=r*a-l*l;if(h===0)return i.set(0,0,0),null;const u=1/h,d=(a*c-l*f)*u,p=(r*f-l*c)*u;return i.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,s,i,r,l,c){return this.getBarycoord(t,e,n,s,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(i,Pn.x),c.addScaledVector(r,Pn.y),c.addScaledVector(l,Pn.z),c)}static getInterpolatedAttribute(t,e,n,s,i,r){return Po.setScalar(0),Co.setScalar(0),Io.setScalar(0),Po.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Io.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Po,i.x),r.addScaledVector(Co,i.y),r.addScaledVector(Io,i.z),r}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),Rn.subVectors(t,e),fn.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),fn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,i){return qn.getInterpolation(t,this.a,this.b,this.c,e,n,s,i)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,i=this.c;let r,l;vi.subVectors(s,n),Mi.subVectors(i,n),Eo.subVectors(t,n);const c=vi.dot(Eo),a=Mi.dot(Eo);if(c<=0&&a<=0)return e.copy(n);Ao.subVectors(t,s);const f=vi.dot(Ao),h=Mi.dot(Ao);if(f>=0&&h<=f)return e.copy(s);const u=c*h-f*a;if(u<=0&&c>=0&&f<=0&&c-f>0)return r=c/(c-f),e.copy(n).addScaledVector(vi,r);Ro.subVectors(t,i);const d=vi.dot(Ro),p=Mi.dot(Ro);if(p>=0&&d<=p)return e.copy(i);const g=d*a-c*p;if(g<=0&&a>=0&&p<=0)return l=a/(a-p),e.copy(n).addScaledVector(Mi,l);const m=f*p-d*h;if(m<=0&&h-f>=0&&d-p>=0)return ka.subVectors(i,s),l=(h-f)/(h-f+(d-p)),e.copy(s).addScaledVector(ka,l);const x=1/(m+g+u);return r=g*x,l=u*x,e.copy(n).addScaledVector(vi,r).addScaledVector(Mi,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class fi{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const i=n.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,l=i.count;r<l;r++)t.isMesh===!0?t.getVertexPosition(r,un):un.fromBufferAttribute(i,r),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)),_s.applyMatrix4(t.matrixWorld),this.union(_s)}const s=t.children;for(let i=0,r=s.length;i<r;i++)this.expandByObject(s[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xi),ws.subVectors(this.max,Xi),_i.subVectors(t.a,Xi),wi.subVectors(t.b,Xi),Si.subVectors(t.c,Xi),!Lo(ed,_i,wi,Si,ws)))return!1;Hn.subVectors(wi,_i),Vn.subVectors(Si,wi),ei.subVectors(_i,Si);let e=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-ei.z,ei.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,ei.z,0,-ei.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-ei.y,ei.x,0];return Lo(e,_i,wi,Si,ws)?(Ss.crossVectors(Hn,Vn),e=[Ss.x,Ss.y,Ss.z],Lo(e,_i,wi,Si,ws)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Cn=[new X,new X,new X,new X,new X,new X,new X,new X],un=new X,_s=new fi,_i=new X,wi=new X,Si=new X,Hn=new X,Vn=new X,ei=new X,Xi=new X,ws=new X,Ss=new X,ni=new X,ed=[1,0,0,0,1,0,0,0,1];function Lo(o,t,e,n,s){for(let i=0,r=o.length-3;i<=r;i+=3){ni.fromArray(o,i);const l=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),c=t.dot(ni),a=e.dot(ni),f=n.dot(ni);if(Math.max(-Math.max(c,a,f),Math.min(c,a,f))>l)return!1}return!0}const ke=new X,bs=new Dt;let nd=0;class kn extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?ta(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bs.fromBufferAttribute(this,e),bs.applyMatrix3(t),this.setXY(e,bs.x,bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bh(t,this.array)}}class lc extends kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class cc extends kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Me extends kn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const id=new fi,Yi=new X,Do=new X;class us{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):id.setFromPoints(t).getCenter(n);let s=0;for(let i=0,r=t.length;i<r;i++)s=Math.max(s,n.distanceToSquared(t[i]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);const e=Yi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Do.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(Do)),this.expandByPoint(Yi.copy(t.center).sub(Do))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let sd=0;const an=new Pe,Uo=new je,bi=new X,sn=new fi,qi=new fi,xn=new X,ys=new X,Ts=new X;class Ze extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uh(t)?cc:lc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const i=new ae().getNormalMatrix(t);n.applyNormalMatrix(i),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Uo.lookAt(t),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,i=t.length;s<i;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Me(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const i=t[s];e.setXYZ(s,i.x,i.y,i.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const i=e[n];sn.setFromBufferAttribute(i),this.morphTargetsRelative?(ys.addVectors(this.boundingBox.min,sn.min),Ts.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ys),this.boundingBox.expandByPoint(Ts)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const l=e[i];qi.setFromBufferAttribute(l),this.morphTargetsRelative?(ys.addVectors(sn.min,qi.min),Ts.addVectors(sn.max,qi.max),sn.expandByPoint(ys),sn.expandByPoint(Ts)):(sn.expandByPoint(qi.min),sn.expandByPoint(qi.max))}sn.getCenter(n);let s=0;for(let i=0,r=t.count;i<r;i++)xn.fromBufferAttribute(t,i),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let i=0,r=e.length;i<r;i++){const l=e[i],c=this.morphTargetsRelative;for(let a=0,f=l.count;a<f;a++)xn.fromBufferAttribute(l,a),c&&(bi.fromBufferAttribute(t,a),xn.add(bi)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,i=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const l=[],c=[],a=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new X,c[C]=new X;const f=new X,h=new X,u=new X,d=new Dt,p=new Dt,g=new Dt,m=new X,x=new X;function _(C,P,L){a[C]=a[P]=a[L]=1,f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,L),d.fromBufferAttribute(i,C),p.fromBufferAttribute(i,P),g.fromBufferAttribute(i,L),h.sub(f),u.sub(f),p.sub(d),g.sub(d);const F=1/(p.x*g.y-g.x*p.y);isFinite(F)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(F),x.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(F),l[C].add(m),l[P].add(m),l[L].add(m),c[C].add(x),c[P].add(x),c[L].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,P=w.length;C<P;++C){const L=w[C],F=L.start,I=L.count;for(let N=F,k=Math.min(t.count,F+I);N<k;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const S=new X,A=new X,y=new X,M=new X;function T(C){y.fromBufferAttribute(s,C),M.copy(y);const P=l[C];S.copy(P),S.sub(y.multiplyScalar(y.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(M.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(M,S).normalize()),A.crossVectors(M,P);const F=A.dot(c[C])<0?-1:1;r.setXYZW(C,S.x,S.y,S.z,F)}for(let C=0,P=n.count;C<P;++C)a[C]&&T(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new X,i=new X,r=new X,l=new X,c=new X,a=new X,f=new X,h=new X;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),f.subVectors(r,i),h.subVectors(s,i),f.cross(h),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),a.fromBufferAttribute(n,m),l.add(f),c.add(f),a.add(f),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,a.x,a.y,a.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),i.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),f.subVectors(r,i),h.subVectors(s,i),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(l,c){const a=l.array,f=l.itemSize,h=l.normalized,u=new a.constructor(c.length*f);let d=0,p=0;for(let g=0,m=c.length;g<m;g++){l.isInterleavedBufferAttribute?d=c[g]*l.data.stride+l.offset:d=c[g]*f;for(let x=0;x<f;x++)u[p++]=a[d++]}return new kn(u,f,h)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ze,n=this.index.array,s=this.attributes;for(const l in s){const c=s[l],a=t(c,n);e.setAttribute(l,a)}const i=this.morphAttributes;for(const l in i){const c=[],a=i[l];for(let f=0,h=a.length;f<h;f++){const u=a[f],d=t(u,n);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,c=r.length;l<c;l++){const a=r[l];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const a=n[c];t.data.attributes[c]=a.toJSON(t.data)}const s={};let i=!1;for(const c in this.morphAttributes){const a=this.morphAttributes[c],f=[];for(let h=0,u=a.length;h<u;h++){const d=a[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,i=!0)}i&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const a in s){const f=s[a];this.setAttribute(a,f.clone(e))}const i=t.morphAttributes;for(const a in i){const f=[],h=i[a];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[a]=f}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let a=0,f=r.length;a<f;a++){const h=r[a];this.addGroup(h.start,h.count,h.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const No=new X,od=new X,rd=new ae;class Xn{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=No.subVectors(n,e).cross(od.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(No),i=this.normal.dot(s);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rd.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),i=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ad=0;class ps extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=ns,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Bl,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(i){const r=[];for(const l in i){const c=i[l];delete c.metadata,r.push(c)}return r}if(e){const i=s(t.textures),r=s(t.images);i.length>0&&(n.textures=i),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let i=0;i!==s;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const In=new X,Fo=new X,Es=new X,As=new X;class ld{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fo.copy(t).add(e).multiplyScalar(.5),Es.copy(e).sub(t).normalize(),As.copy(this.origin).sub(Fo);const i=t.distanceTo(e)*.5,r=-this.direction.dot(Es),l=As.dot(this.direction),c=-As.dot(Es),a=As.lengthSq(),f=Math.abs(1-r*r);let h,u,d,p;if(f>0)if(h=r*c-l,u=r*l-c,p=i*f,h>=0)if(u>=-p)if(u<=p){const g=1/f;h*=g,u*=g,d=h*(h+r*u+2*l)+u*(r*h+u+2*c)+a}else u=i,h=Math.max(0,-(r*u+l)),d=-h*h+u*(u+2*c)+a;else u=-i,h=Math.max(0,-(r*u+l)),d=-h*h+u*(u+2*c)+a;else u<=-p?(h=Math.max(0,-(-r*i+l)),u=h>0?-i:Math.min(Math.max(-i,-c),i),d=-h*h+u*(u+2*c)+a):u<=p?(h=0,u=Math.min(Math.max(-i,-c),i),d=u*(u+2*c)+a):(h=Math.max(0,-(r*i+l)),u=h>0?i:Math.min(Math.max(-i,-c),i),d=-h*h+u*(u+2*c)+a);else u=r>0?-i:i,h=Math.max(0,-(r*u+l)),d=-h*h+u*(u+2*c)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fo).addScaledVector(Es,u),d}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,i=t.radius*t.radius;if(s>i)return null;const r=Math.sqrt(i-s),l=n-r,c=n+r;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,i,r,l,c;const a=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return a>=0?(n=(t.min.x-u.x)*a,s=(t.max.x-u.x)*a):(n=(t.max.x-u.x)*a,s=(t.min.x-u.x)*a),f>=0?(i=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(i=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),n>r||i>s||((i>n||isNaN(n))&&(n=i),(r<s||isNaN(s))&&(s=r),h>=0?(l=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(l=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,i){const r=this.origin,l=this.direction,c=l.x,a=l.y,f=l.z,h=t.x-r.x,u=t.y-r.y,d=t.z-r.z,p=e.x-r.x,g=e.y-r.y,m=e.z-r.z,x=n.x-r.x,_=n.y-r.y,w=n.z-r.z,S=Math.abs(c),A=Math.abs(a),y=Math.abs(f);let M,T,C,P,L,F,I,N,k,H,D,q;if(S>=A&&S>=y?(C=c,F=h,k=p,q=x,c>=0?(M=a,T=f,P=u,L=d,I=g,N=m,H=_,D=w):(M=f,T=a,P=d,L=u,I=m,N=g,H=w,D=_)):A>=y?(C=a,F=u,k=g,q=_,a>=0?(M=f,T=c,P=d,L=h,I=m,N=p,H=w,D=x):(M=c,T=f,P=h,L=d,I=p,N=m,H=x,D=w)):(C=f,F=d,k=m,q=w,f>=0?(M=c,T=a,P=h,L=u,I=p,N=g,H=x,D=_):(M=a,T=c,P=u,L=h,I=g,N=p,H=_,D=x)),C===0)return null;const G=M/C,U=T/C,tt=1/C,it=P-G*F,Rt=L-U*F,$=I-G*k,ft=N-U*k,wt=H-G*q,gt=D-U*q,at=wt*ft-gt*$,kt=it*gt-Rt*wt,ee=$*Rt-ft*it;if(s){if(at<0||kt<0||ee<0)return null}else if((at<0||kt<0||ee<0)&&(at>0||kt>0||ee>0))return null;const ut=at+kt+ee;if(ut===0)return null;const nt=tt*(at*F+kt*k+ee*q);return(ut>0?nt<0:nt>0)?null:this.at(nt/ut,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ga=new Pe,ii=new ld,Rs=new us,Ba=new X,Ps=new X,Cs=new X,Is=new X,za=new X,Ha=new X,Va=new X,Ls=new Dt,Ds=new Dt,Us=new Dt,Oo=new De,Ns=new De,Wa=new X,Fs=new X;class v extends je{constructor(t=new Ze,e=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){const l=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=i}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,i=s.attributes[t],r=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(i,e);const c=this.morphTargetInfluences;if(r&&c){Ns.setScalar(0);for(let a=0,f=r.length;a<f;a++){const h=c[a];h!==0&&(Oo.fromBufferAttribute(r[a],e),l?Ns.addScaledVector(Oo,h):Ns.addScaledVector(Oo.sub(n),h))}n.add(Ns)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(i),ii.copy(t.ray).recast(t.near),!(Rs.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Rs,Ba)===null||ii.origin.distanceToSquared(Ba)>(t.far-t.near)**2))&&(Ga.copy(i).invert(),ii.copy(t.ray).applyMatrix4(Ga),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s;const i=this.geometry,r=this.material,l=i.index,c=i.attributes.position,a=i.attributes.uv,f=i.attributes.uv1,h=i.attributes.normal,u=i.groups,d=i.drawRange;if(l!==null)if(Array.isArray(r))for(let p=0,g=u.length;p<g;p++){const m=u[p],x=r[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=_,A=w;S<A;S+=3){const y=l.getX(S),M=l.getX(S+1),T=l.getX(S+2);s=Os(this,x,t,n,a,f,h,y,M,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){const _=l.getX(m),w=l.getX(m+1),S=l.getX(m+2);s=Os(this,r,t,n,a,f,h,_,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,g=u.length;p<g;p++){const m=u[p],x=r[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=_,A=w;S<A;S+=3){const y=S,M=S+1,T=S+2;s=Os(this,x,t,n,a,f,h,y,M,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){const _=m,w=m+1,S=m+2;s=Os(this,r,t,n,a,f,h,_,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function cd(o,t,e,n,s,i,r,l){let c;if(t.side===en?c=n.intersectTriangle(r,i,s,!0,l):c=n.intersectTriangle(s,i,r,t.side===ri,l),c===null)return null;Fs.copy(l),Fs.applyMatrix4(o.matrixWorld);const a=e.ray.origin.distanceTo(Fs);return a<e.near||a>e.far?null:{distance:a,point:Fs.clone(),object:o}}function Os(o,t,e,n,s,i,r,l,c,a){o.getVertexAttribute("position",l,Ps),o.getVertexAttribute("position",c,Cs),o.getVertexAttribute("position",a,Is);const f=cd(o,t,e,n,Ps,Cs,Is,Wa);if(f){const h=new X;qn.getBarycoord(Wa,Ps,Cs,Is,h),s&&(o.getVertexAttribute("uv",l,Ls),o.getVertexAttribute("uv",c,Ds),o.getVertexAttribute("uv",a,Us),f.uv=new Dt().addScaledVector(Ls,h.x).addScaledVector(Ds,h.y).addScaledVector(Us,h.z)),i&&(o.getVertexAttribute("uv1",l,Ls),o.getVertexAttribute("uv1",c,Ds),o.getVertexAttribute("uv1",a,Us),f.uv1=new Dt().addScaledVector(Ls,h.x).addScaledVector(Ds,h.y).addScaledVector(Us,h.z)),r&&(o.getVertexAttribute("normal",l,za),o.getVertexAttribute("normal",c,Ha),o.getVertexAttribute("normal",a,Va),f.normal=new X().addScaledVector(za,h.x).addScaledVector(Ha,h.y).addScaledVector(Va,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a:l,b:c,c:a,normal:new X,materialIndex:0};qn.getNormal(Ps,Cs,Is,u.normal),f.face=u,f.barycoord=h}return f}class hc extends qe{constructor(t=null,e=1,n=1,s,i,r,l,c,a=Fe,f=Fe,h,u){super(null,r,l,c,a,f,s,i,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xa extends kn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const yi=new Pe,Ya=new Pe,ks=[],qa=new fi,hd=new Pe,Zi=new v,Ji=new us;class Pi extends v{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),qa.copy(t.boundingBox).applyMatrix4(yi),this.boundingBox.union(qa)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),Ji.copy(t.boundingSphere).applyMatrix4(yi),this.boundingSphere.union(Ji)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,i=n.length+1,r=t*i+1;for(let l=0;l<n.length;l++)n[l]=s[r+l]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Zi.geometry=this.geometry,Zi.material=this.material,Zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ji.copy(this.boundingSphere),Ji.applyMatrix4(n),t.ray.intersectsSphere(Ji)!==!1))for(let i=0;i<s;i++){this.getMatrixAt(i,yi),Ya.multiplyMatrices(n,yi),Zi.matrixWorld=Ya,Zi.raycast(t,ks);for(let r=0,l=ks.length;r<l;r++){const c=ks[r];c.instanceId=i,c.object=this,e.push(c)}ks.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(s*this.count),s,this.count,Kr,rn));const i=this.morphTexture.source.data.data;let r=0;for(let a=0;a<n.length;a++)r+=n[a];const l=this.geometry.morphTargetsRelative?1:1-r,c=s*t;return i[c]=l,i.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const si=new us,dd=new Dt(.5,.5),Gs=new X;class cs{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,i=new Xn,r=new Xn){this.planes=[t,e,n,s,i,r]}set(t,e,n,s,i,r){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(i),l[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){const s=this.planes,i=t.elements,r=i[0],l=i[1],c=i[2],a=i[3],f=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],m=i[10],x=i[11],_=i[12],w=i[13],S=i[14],A=i[15];if(s[0].setComponents(a-r,d-f,x-p,A-_).normalize(),s[1].setComponents(a+r,d+f,x+p,A+_).normalize(),s[2].setComponents(a+l,d+h,x+g,A+w).normalize(),s[3].setComponents(a-l,d-h,x-g,A-w).normalize(),n)s[4].setComponents(c,u,m,S).normalize(),s[5].setComponents(a-c,d-u,x-m,A-S).normalize();else if(s[4].setComponents(a-c,d-u,x-m,A-S).normalize(),e===mn)s[5].setComponents(a+c,d+u,x+m,A+S).normalize();else if(e===ls)s[5].setComponents(c,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){si.center.set(0,0,0);const e=dd.distanceTo(t.center);return si.radius=.7071067811865476+e,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Gs.x=s.normal.x>0?t.max.x:t.min.x,Gs.y=s.normal.y>0?t.max.y:t.min.y,Gs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Za=new Pe;class na{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const i=e[s];Za.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(Za,i.coordinateSystem,i.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new na().copy(this)}}class dc extends qe{constructor(t=[],e=Zn,n,s,i,r,l,c,a,f){super(t,e,n,s,i,r,l,c,a,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kn extends qe{constructor(t,e,n,s,i,r,l,c,a){super(t,e,n,s,i,r,l,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ui extends qe{constructor(t,e,n=yn,s,i,r,l=Fe,c=Fe,a,f=Gn,h=1){if(f!==Gn&&f!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,i,r,l,c,f,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ea(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class fc extends Ui{constructor(t,e=yn,n=Zn,s,i,r=Fe,l=Fe,c,a=Gn){const f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,i,r,l,c,a),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class uc extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Zt extends Ze{constructor(t=1,e=1,n=1,s=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:i,depthSegments:r};const l=this;s=Math.floor(s),i=Math.floor(i),r=Math.floor(r);const c=[],a=[],f=[],h=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,r,i,0),p("z","y","x",1,-1,n,e,-t,r,i,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,i,4),p("x","y","z",-1,-1,t,e,-n,s,i,5),this.setIndex(c),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(h,2));function p(g,m,x,_,w,S,A,y,M,T,C){const P=S/M,L=A/T,F=S/2,I=A/2,N=y/2,k=M+1,H=T+1;let D=0,q=0;const G=new X;for(let U=0;U<H;U++){const tt=U*L-I;for(let it=0;it<k;it++){const Rt=it*P-F;G[g]=Rt*_,G[m]=tt*w,G[x]=N,a.push(G.x,G.y,G.z),G[g]=0,G[m]=0,G[x]=y>0?1:-1,f.push(G.x,G.y,G.z),h.push(it/M),h.push(1-U/T),D+=1}}for(let U=0;U<T;U++)for(let tt=0;tt<M;tt++){const it=u+tt+k*U,Rt=u+tt+k*(U+1),$=u+(tt+1)+k*(U+1),ft=u+(tt+1)+k*U;c.push(it,Rt,ft),c.push(Rt,$,ft),q+=6}l.addGroup(d,q,C),d+=q,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class is extends Ze{constructor(t=1,e=1,n=4,s=8,i=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:i},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),i=Math.max(1,Math.floor(i));const r=[],l=[],c=[],a=[],f=e/2,h=Math.PI/2*t,u=e,d=2*h+u,p=n*2+i,g=s+1,m=new X,x=new X;for(let _=0;_<=p;_++){let w=0,S=0,A=0,y=0;if(_<=n){const C=_/n,P=C*Math.PI/2;S=-f-t*Math.cos(P),A=t*Math.sin(P),y=-t*Math.cos(P),w=C*h}else if(_<=n+i){const C=(_-n)/i;S=-f+C*e,A=t,y=0,w=h+C*u}else{const C=(_-n-i)/n,P=C*Math.PI/2;S=f+t*Math.sin(P),A=t*Math.cos(P),y=t*Math.sin(P),w=h+u+C*h}const M=Math.max(0,Math.min(1,w/d));let T=0;_===0?T=-.5/s:_===p&&(T=.5/s);for(let C=0;C<=s;C++){const P=C/s,L=P*Math.PI*2,F=Math.sin(L),I=Math.cos(L);x.x=-A*I,x.y=S,x.z=A*F,l.push(x.x,x.y,x.z),m.set(-A*I,y,A*F),m.normalize(),c.push(m.x,m.y,m.z),a.push(P+T,M)}if(_>0){const C=(_-1)*g;for(let P=0;P<s;P++){const L=C+P,F=C+P+1,I=_*g+P,N=_*g+P+1;r.push(L,F,I),r.push(F,N,I)}}}this.setIndex(r),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ia extends Ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const i=[],r=[],l=[],c=[],a=new X,f=new Dt;r.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const d=n+h/e*s;a.x=t*Math.cos(d),a.y=t*Math.sin(d),r.push(a.x,a.y,a.z),l.push(0,0,1),f.x=(r[u]/t+1)/2,f.y=(r[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)i.push(h,h+1,0);this.setIndex(i),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ct extends Ze{constructor(t=1,e=1,n=1,s=32,i=1,r=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:i,openEnded:r,thetaStart:l,thetaLength:c};const a=this;s=Math.floor(s),i=Math.floor(i);const f=[],h=[],u=[],d=[];let p=0;const g=[],m=n/2;let x=0;_(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(d,2));function _(){const S=new X,A=new X;let y=0;const M=(e-t)/n;for(let T=0;T<=i;T++){const C=[],P=T/i,L=P*(e-t)+t;for(let F=0;F<=s;F++){const I=F/s,N=I*c+l,k=Math.sin(N),H=Math.cos(N);A.x=L*k,A.y=-P*n+m,A.z=L*H,h.push(A.x,A.y,A.z),S.set(k,M,H).normalize(),u.push(S.x,S.y,S.z),d.push(I,1-P),C.push(p++)}g.push(C)}for(let T=0;T<s;T++)for(let C=0;C<i;C++){const P=g[C][T],L=g[C+1][T],F=g[C+1][T+1],I=g[C][T+1];(t>0||C!==0)&&(f.push(P,L,I),y+=3),(e>0||C!==i-1)&&(f.push(L,F,I),y+=3)}a.addGroup(x,y,0),x+=y}function w(S){const A=p,y=new Dt,M=new X;let T=0;const C=S===!0?t:e,P=S===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*P,0),u.push(0,P,0),d.push(.5,.5),p++;const L=p;for(let F=0;F<=s;F++){const N=F/s*c+l,k=Math.cos(N),H=Math.sin(N);M.x=C*H,M.y=m*P,M.z=C*k,h.push(M.x,M.y,M.z),u.push(0,P,0),y.x=k*.5+.5,y.y=H*.5*P+.5,d.push(y.x,y.y),p++}for(let F=0;F<s;F++){const I=A+F,N=L+F;S===!0?f.push(N,N+1,I):f.push(N+1,N,I),T+=3}a.addGroup(x,T,S===!0?1:2),x+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ct(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yt extends ct{constructor(t=1,e=1,n=32,s=1,i=!1,r=0,l=Math.PI*2){super(0,t,e,n,s,i,r,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:i,thetaStart:r,thetaLength:l}}static fromJSON(t){return new Yt(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),i=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),i+=n.distanceTo(s),e.push(i),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const i=n.length;let r;e?r=e:r=t*n[i-1];let l=0,c=i-1,a;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),a=n[s]-r,a<0)l=s+1;else if(a>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(i-1);const f=n[s],u=n[s+1]-f,d=(r-f)/u;return(s+d)/(i-1)}getTangent(t,e){let s=t-1e-4,i=t+1e-4;s<0&&(s=0),i>1&&(i=1);const r=this.getPoint(s),l=this.getPoint(i),c=e||(r.isVector2?new Dt:new X);return c.copy(l).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new X,s=[],i=[],r=[],l=new X,c=new Pe;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new X)}i[0]=new X,r[0]=new X;let a=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=a&&(a=f,n.set(1,0,0)),h<=a&&(a=h,n.set(0,1,0)),u<=a&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),i[0].crossVectors(s[0],l),r[0].crossVectors(s[0],i[0]);for(let d=1;d<=t;d++){if(i[d]=i[d-1].clone(),r[d]=r[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();const p=Math.acos(fe(s[d-1].dot(s[d]),-1,1));i[d].applyMatrix4(c.makeRotationAxis(l,p))}r[d].crossVectors(s[d],i[d])}if(e===!0){let d=Math.acos(fe(i[0].dot(i[t]),-1,1));d/=t,s[0].dot(l.crossVectors(i[0],i[t]))>0&&(d=-d);for(let p=1;p<=t;p++)i[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),r[p].crossVectors(s[p],i[p])}return{tangents:s,normals:i,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class sa extends En{constructor(t=0,e=0,n=1,s=1,i=0,r=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=i,this.aEndAngle=r,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new Dt){const n=e,s=Math.PI*2;let i=this.aEndAngle-this.aStartAngle;const r=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=s;for(;i>s;)i-=s;i<Number.EPSILON&&(r?i=0:i=s),this.aClockwise===!0&&!r&&(i===s?i=-s:i=i-s);const l=this.aStartAngle+t*i;let c=this.aX+this.xRadius*Math.cos(l),a=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=a-this.aY;c=u*f-d*h+this.aX,a=u*h+d*f+this.aY}return n.set(c,a)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fd extends sa{constructor(t,e,n,s,i,r){super(t,e,n,n,s,i,r),this.isArcCurve=!0,this.type="ArcCurve"}}function oa(){let o=0,t=0,e=0,n=0;function s(i,r,l,c){o=i,t=l,e=-3*i+3*r-2*l-c,n=2*i-2*r+l+c}return{initCatmullRom:function(i,r,l,c,a){s(r,l,a*(l-i),a*(c-r))},initNonuniformCatmullRom:function(i,r,l,c,a,f,h){let u=(r-i)/a-(l-i)/(a+f)+(l-r)/f,d=(l-r)/f-(c-r)/(f+h)+(c-l)/h;u*=f,d*=f,s(r,l,u,d)},calc:function(i){const r=i*i,l=r*i;return o+t*i+e*r+n*l}}}const Ja=new X,Ka=new X,ko=new oa,Go=new oa,Bo=new oa;class ud extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){const n=e,s=this.points,i=s.length,r=(i-(this.closed?0:1))*t;let l=Math.floor(r),c=r-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/i)+1)*i:c===0&&l===i-1&&(l=i-2,c=1);let a,f;this.closed||l>0?a=s[(l-1)%i]:(Ka.subVectors(s[0],s[1]).add(s[0]),a=Ka);const h=s[l%i],u=s[(l+1)%i];if(this.closed||l+2<i?f=s[(l+2)%i]:(Ja.subVectors(s[i-1],s[i-2]).add(s[i-1]),f=Ja),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(a.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),ko.initNonuniformCatmullRom(a.x,h.x,u.x,f.x,p,g,m),Go.initNonuniformCatmullRom(a.y,h.y,u.y,f.y,p,g,m),Bo.initNonuniformCatmullRom(a.z,h.z,u.z,f.z,p,g,m)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(a.x,h.x,u.x,f.x,this.tension),Go.initCatmullRom(a.y,h.y,u.y,f.y,this.tension),Bo.initCatmullRom(a.z,h.z,u.z,f.z,this.tension));return n.set(ko.calc(c),Go.calc(c),Bo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $a(o,t,e,n,s){const i=(n-t)*.5,r=(s-e)*.5,l=o*o,c=o*l;return(2*e-2*n+i+r)*c+(-3*e+3*n-2*i-r)*l+i*o+e}function pd(o,t){const e=1-o;return e*e*t}function md(o,t){return 2*(1-o)*o*t}function gd(o,t){return o*o*t}function ss(o,t,e,n){return pd(o,t)+md(o,e)+gd(o,n)}function xd(o,t){const e=1-o;return e*e*e*t}function vd(o,t){const e=1-o;return 3*e*e*o*t}function Md(o,t){return 3*(1-o)*o*o*t}function _d(o,t){return o*o*o*t}function os(o,t,e,n,s){return xd(o,t)+vd(o,e)+Md(o,n)+_d(o,s)}class pc extends En{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){const n=e,s=this.v0,i=this.v1,r=this.v2,l=this.v3;return n.set(os(t,s.x,i.x,r.x,l.x),os(t,s.y,i.y,r.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wd extends En{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){const n=e,s=this.v0,i=this.v1,r=this.v2,l=this.v3;return n.set(os(t,s.x,i.x,r.x,l.x),os(t,s.y,i.y,r.y,l.y),os(t,s.z,i.z,r.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mc extends En{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sd extends En{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gc extends En{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){const n=e,s=this.v0,i=this.v1,r=this.v2;return n.set(ss(t,s.x,i.x,r.x),ss(t,s.y,i.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bd extends En{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){const n=e,s=this.v0,i=this.v1,r=this.v2;return n.set(ss(t,s.x,i.x,r.x),ss(t,s.y,i.y,r.y),ss(t,s.z,i.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xc extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){const n=e,s=this.points,i=(s.length-1)*t,r=Math.floor(i),l=i-r,c=s[r===0?r:r-1],a=s[r],f=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set($a(l,c.x,a.x,f.x,h.x),$a(l,c.y,a.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}}var Br=Object.freeze({__proto__:null,ArcCurve:fd,CatmullRomCurve3:ud,CubicBezierCurve:pc,CubicBezierCurve3:wd,EllipseCurve:sa,LineCurve:mc,LineCurve3:Sd,QuadraticBezierCurve:gc,QuadraticBezierCurve3:bd,SplineCurve:xc});class yd extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Br[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let i=0;for(;i<s.length;){if(s[i]>=n){const r=s[i]-n,l=this.curves[i],c=l.getLength(),a=c===0?0:1-r/c;return l.getPointAt(a,e)}i++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,i=this.curves;s<i.length;s++){const r=i[s],l=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(l);for(let a=0;a<c.length;a++){const f=c[a];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Br[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Qa extends yd{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new mc(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const i=new gc(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(i),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,i,r){const l=new pc(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(i,r));return this.curves.push(l),this.currentPoint.set(i,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new xc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,i,r){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,i,r),this}absarc(t,e,n,s,i,r){return this.absellipse(t,e,n,n,s,i,r),this}ellipse(t,e,n,s,i,r,l,c){const a=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+a,e+f,n,s,i,r,l,c),this}absellipse(t,e,n,s,i,r,l,c){const a=new sa(t,e,n,s,i,r,l,c);if(this.curves.length>0){const h=a.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(a);const f=a.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class oi extends Qa{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Qa().fromJSON(s))}return this}}function Td(o,t,e=2){const n=t&&t.length,s=n?t[0]*e:o.length;let i=vc(o,0,s,e,!0);const r=[];if(!i||i.next===i.prev)return r;let l,c,a;if(n&&(i=Cd(o,t,i,e)),o.length>80*e){l=o[0],c=o[1];let f=l,h=c;for(let u=e;u<s;u+=e){const d=o[u],p=o[u+1];d<l&&(l=d),p<c&&(c=p),d>f&&(f=d),p>h&&(h=p)}a=Math.max(f-l,h-c),a=a!==0?32767/a:0}return hs(i,r,e,l,c,a,0),r}function vc(o,t,e,n,s){let i;if(s===zd(o,t,e,n)>0)for(let r=t;r<e;r+=n)i=ja(r/n|0,o[r],o[r+1],i);else for(let r=e-n;r>=t;r-=n)i=ja(r/n|0,o[r],o[r+1],i);return i&&Ni(i,i.next)&&(fs(i),i=i.next),i}function ci(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(Ni(e,e.next)||Ue(e.prev,e,e.next)===0)){if(fs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hs(o,t,e,n,s,i,r){if(!o)return;!r&&i&&Nd(o,n,s,i);let l=o;for(;o.prev!==o.next;){const c=o.prev,a=o.next;if(i?Ad(o,n,s,i):Ed(o)){t.push(c.i,o.i,a.i),fs(o),o=a.next,l=a.next;continue}if(o=a,o===l){r?r===1?(o=Rd(ci(o),t),hs(o,t,e,n,s,i,2)):r===2&&Pd(o,t,e,n,s,i):hs(ci(o),t,e,n,s,i,1);break}}}function Ed(o){const t=o.prev,e=o,n=o.next;if(Ue(t,e,n)>=0)return!1;const s=t.x,i=e.x,r=n.x,l=t.y,c=e.y,a=n.y,f=Math.min(s,i,r),h=Math.min(l,c,a),u=Math.max(s,i,r),d=Math.max(l,c,a);let p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&ji(s,l,i,c,r,a,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ad(o,t,e,n){const s=o.prev,i=o,r=o.next;if(Ue(s,i,r)>=0)return!1;const l=s.x,c=i.x,a=r.x,f=s.y,h=i.y,u=r.y,d=Math.min(l,c,a),p=Math.min(f,h,u),g=Math.max(l,c,a),m=Math.max(f,h,u),x=zr(d,p,t,e,n),_=zr(g,m,t,e,n);let w=o.prevZ,S=o.nextZ;for(;w&&w.z>=x&&S&&S.z<=_;){if(w.x>=d&&w.x<=g&&w.y>=p&&w.y<=m&&w!==s&&w!==r&&ji(l,f,c,h,a,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=d&&S.x<=g&&S.y>=p&&S.y<=m&&S!==s&&S!==r&&ji(l,f,c,h,a,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=x;){if(w.x>=d&&w.x<=g&&w.y>=p&&w.y<=m&&w!==s&&w!==r&&ji(l,f,c,h,a,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=g&&S.y>=p&&S.y<=m&&S!==s&&S!==r&&ji(l,f,c,h,a,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Rd(o,t){let e=o;do{const n=e.prev,s=e.next.next;!Ni(n,s)&&_c(n,e,e.next,s)&&ds(n,s)&&ds(s,n)&&(t.push(n.i,e.i,s.i),fs(e),fs(e.next),e=o=s),e=e.next}while(e!==o);return ci(e)}function Pd(o,t,e,n,s,i){let r=o;do{let l=r.next.next;for(;l!==r.prev;){if(r.i!==l.i&&kd(r,l)){let c=wc(r,l);r=ci(r,r.next),c=ci(c,c.next),hs(r,t,e,n,s,i,0),hs(c,t,e,n,s,i,0);return}l=l.next}r=r.next}while(r!==o)}function Cd(o,t,e,n){const s=[];for(let i=0,r=t.length;i<r;i++){const l=t[i]*n,c=i<r-1?t[i+1]*n:o.length,a=vc(o,l,c,n,!1);a===a.next&&(a.steiner=!0),s.push(Od(a))}s.sort(Id);for(let i=0;i<s.length;i++)e=Ld(s[i],e);return e}function Id(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){const n=(o.next.y-o.y)/(o.next.x-o.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ld(o,t){const e=Dd(o,t);if(!e)return t;const n=wc(e,o);return ci(n,n.next),ci(e,e.next)}function Dd(o,t){let e=t;const n=o.x,s=o.y;let i=-1/0,r;if(Ni(o,e))return e;do{if(Ni(o,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>i&&(i=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;const l=r,c=r.x,a=r.y;let f=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Mc(s<a?n:i,s,c,a,s<a?i:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);ds(e,o)&&(h<f||h===f&&(e.x>r.x||e.x===r.x&&Ud(r,e)))&&(r=e,f=h)}e=e.next}while(e!==l);return r}function Ud(o,t){return Ue(o.prev,o,t.prev)<0&&Ue(t.next,o,o.next)<0}function Nd(o,t,e,n){let s=o;do s.z===0&&(s.z=zr(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==o);s.prevZ.nextZ=null,s.prevZ=null,Fd(s)}function Fd(o){let t,e=1;do{let n=o,s;o=null;let i=null;for(t=0;n;){t++;let r=n,l=0;for(let a=0;a<e&&(l++,r=r.nextZ,!!r);a++);let c=e;for(;l>0||c>0&&r;)l!==0&&(c===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,l--):(s=r,r=r.nextZ,c--),i?i.nextZ=s:o=s,s.prevZ=i,i=s;n=r}i.nextZ=null,e*=2}while(t>1);return o}function zr(o,t,e,n,s){return o=(o-e)*s|0,t=(t-n)*s|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function Od(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function Mc(o,t,e,n,s,i,r,l){return(s-r)*(t-l)>=(o-r)*(i-l)&&(o-r)*(n-l)>=(e-r)*(t-l)&&(e-r)*(i-l)>=(s-r)*(n-l)}function ji(o,t,e,n,s,i,r,l){return!(o===r&&t===l)&&Mc(o,t,e,n,s,i,r,l)}function kd(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!Gd(o,t)&&(ds(o,t)&&ds(t,o)&&Bd(o,t)&&(Ue(o.prev,o,t.prev)||Ue(o,t.prev,t))||Ni(o,t)&&Ue(o.prev,o,o.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function Ni(o,t){return o.x===t.x&&o.y===t.y}function _c(o,t,e,n){const s=zs(Ue(o,t,e)),i=zs(Ue(o,t,n)),r=zs(Ue(e,n,o)),l=zs(Ue(e,n,t));return!!(s!==i&&r!==l||s===0&&Bs(o,e,t)||i===0&&Bs(o,n,t)||r===0&&Bs(e,o,n)||l===0&&Bs(e,t,n))}function Bs(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function zs(o){return o>0?1:o<0?-1:0}function Gd(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&_c(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function ds(o,t){return Ue(o.prev,o,o.next)<0?Ue(o,t,o.next)>=0&&Ue(o,o.prev,t)>=0:Ue(o,t,o.prev)<0||Ue(o,o.next,t)<0}function Bd(o,t){let e=o,n=!1;const s=(o.x+t.x)/2,i=(o.y+t.y)/2;do e.y>i!=e.next.y>i&&e.next.y!==e.y&&s<(e.next.x-e.x)*(i-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function wc(o,t){const e=Hr(o.i,o.x,o.y),n=Hr(t.i,t.x,t.y),s=o.next,i=t.prev;return o.next=t,t.prev=o,e.next=s,s.prev=e,n.next=e,e.prev=n,i.next=n,n.prev=i,n}function ja(o,t,e,n){const s=Hr(o,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fs(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Hr(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zd(o,t,e,n){let s=0;for(let i=t,r=e-n;i<e;i+=n)s+=(o[r]-o[i])*(o[i+1]+o[r+1]),r=i;return s}class Hd{static triangulate(t,e,n=2){return Td(t,e,n)}}class Nn{static area(t){const e=t.length;let n=0;for(let s=e-1,i=0;i<e;s=i++)n+=t[s].x*t[i].y-t[i].x*t[s].y;return n*.5}static isClockWise(t){return Nn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],i=[];tl(t),el(n,t);let r=t.length;e.forEach(tl);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,el(n,e[c]);const l=Hd.triangulate(n,s);for(let c=0;c<l.length;c+=3)i.push(l.slice(c,c+3));return i}}function tl(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function el(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class Fi extends Ze{constructor(t=new oi([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],i=[];for(let l=0,c=t.length;l<c;l++){const a=t[l];r(a)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(i,2)),this.computeVertexNormals();function r(l){const c=[],a=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Vd;let w,S=!1,A,y,M,T;if(x){w=x.getSpacedPoints(f),S=!0,u=!1;const Z=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(f,Z),y=new X,M=new X,T=new X}u||(m=0,d=0,p=0,g=0);const C=l.extractPoints(a);let P=C.shape;const L=C.holes;!Nn.isClockWise(P)&&(P=P.reverse());for(let Z=0,mt=L.length;Z<mt;Z++){const pt=L[Z];Nn.isClockWise(pt)&&(L[Z]=pt.reverse())}function I(Z){const pt=10000000000000001e-36;let Lt=Z[0];for(let At=1;At<=Z.length;At++){const Qt=At%Z.length,Ht=Z[Qt],re=Ht.x-Lt.x,le=Ht.y-Lt.y,he=re*re+le*le,B=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Lt.x),Math.abs(Lt.y)),Ae=pt*B*B;if(he<=Ae){Z.splice(Qt,1),At--;continue}Lt=Ht}}I(P),L.forEach(I);const N=L.length,k=P;for(let Z=0;Z<N;Z++){const mt=L[Z];P=P.concat(mt)}function H(Z,mt,pt){return mt||_e("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(mt,pt)}const D=P.length;function q(Z,mt,pt){let Lt,At,Qt;const Ht=Z.x-mt.x,re=Z.y-mt.y,le=pt.x-Z.x,he=pt.y-Z.y,B=Ht*Ht+re*re,Ae=Ht*he-re*le;if(Math.abs(Ae)>Number.EPSILON){const ie=Math.sqrt(B),xe=Math.sqrt(le*le+he*he),Tt=mt.x-re/ie,be=mt.y+Ht/ie,yt=pt.x-he/xe,Ot=pt.y+le/xe,R=((yt-Tt)*he-(Ot-be)*le)/(Ht*he-re*le);Lt=Tt+Ht*R-Z.x,At=be+re*R-Z.y;const b=Lt*Lt+At*At;if(b<=2)return new Dt(Lt,At);Qt=Math.sqrt(b/2)}else{let ie=!1;Ht>Number.EPSILON?le>Number.EPSILON&&(ie=!0):Ht<-Number.EPSILON?le<-Number.EPSILON&&(ie=!0):Math.sign(re)===Math.sign(he)&&(ie=!0),ie?(Lt=-re,At=Ht,Qt=Math.sqrt(B)):(Lt=Ht,At=re,Qt=Math.sqrt(B/2))}return new Dt(Lt/Qt,At/Qt)}const G=[];for(let Z=0,mt=k.length,pt=mt-1,Lt=Z+1;Z<mt;Z++,pt++,Lt++)pt===mt&&(pt=0),Lt===mt&&(Lt=0),G[Z]=q(k[Z],k[pt],k[Lt]);const U=[];let tt,it=G.concat();for(let Z=0,mt=N;Z<mt;Z++){const pt=L[Z];tt=[];for(let Lt=0,At=pt.length,Qt=At-1,Ht=Lt+1;Lt<At;Lt++,Qt++,Ht++)Qt===At&&(Qt=0),Ht===At&&(Ht=0),tt[Lt]=q(pt[Lt],pt[Qt],pt[Ht]);U.push(tt),it=it.concat(tt)}let Rt;if(m===0)Rt=Nn.triangulateShape(k,L);else{const Z=[],mt=[];for(let pt=0;pt<m;pt++){const Lt=pt/m,At=d*Math.cos(Lt*Math.PI/2),Qt=p*Math.sin(Lt*Math.PI/2)+g;for(let Ht=0,re=k.length;Ht<re;Ht++){const le=H(k[Ht],G[Ht],Qt);kt(le.x,le.y,-At),Lt===0&&Z.push(le)}for(let Ht=0,re=N;Ht<re;Ht++){const le=L[Ht];tt=U[Ht];const he=[];for(let B=0,Ae=le.length;B<Ae;B++){const ie=H(le[B],tt[B],Qt);kt(ie.x,ie.y,-At),Lt===0&&he.push(ie)}Lt===0&&mt.push(he)}}Rt=Nn.triangulateShape(Z,mt)}const $=Rt.length,ft=p+g;for(let Z=0;Z<D;Z++){const mt=u?H(P[Z],it[Z],ft):P[Z];S?(M.copy(A.normals[0]).multiplyScalar(mt.x),y.copy(A.binormals[0]).multiplyScalar(mt.y),T.copy(w[0]).add(M).add(y),kt(T.x,T.y,T.z)):kt(mt.x,mt.y,0)}for(let Z=1;Z<=f;Z++)for(let mt=0;mt<D;mt++){const pt=u?H(P[mt],it[mt],ft):P[mt];S?(M.copy(A.normals[Z]).multiplyScalar(pt.x),y.copy(A.binormals[Z]).multiplyScalar(pt.y),T.copy(w[Z]).add(M).add(y),kt(T.x,T.y,T.z)):kt(pt.x,pt.y,h/f*Z)}for(let Z=m-1;Z>=0;Z--){const mt=Z/m,pt=d*Math.cos(mt*Math.PI/2),Lt=p*Math.sin(mt*Math.PI/2)+g;for(let At=0,Qt=k.length;At<Qt;At++){const Ht=H(k[At],G[At],Lt);kt(Ht.x,Ht.y,h+pt)}for(let At=0,Qt=L.length;At<Qt;At++){const Ht=L[At];tt=U[At];for(let re=0,le=Ht.length;re<le;re++){const he=H(Ht[re],tt[re],Lt);S?kt(he.x,he.y+w[f-1].y,w[f-1].x+pt):kt(he.x,he.y,h+pt)}}}wt(),gt();function wt(){const Z=s.length/3;if(u){let mt=0,pt=D*mt;for(let Lt=0;Lt<$;Lt++){const At=Rt[Lt];ee(At[2]+pt,At[1]+pt,At[0]+pt)}mt=f+m*2,pt=D*mt;for(let Lt=0;Lt<$;Lt++){const At=Rt[Lt];ee(At[0]+pt,At[1]+pt,At[2]+pt)}}else{for(let mt=0;mt<$;mt++){const pt=Rt[mt];ee(pt[2],pt[1],pt[0])}for(let mt=0;mt<$;mt++){const pt=Rt[mt];ee(pt[0]+D*f,pt[1]+D*f,pt[2]+D*f)}}n.addGroup(Z,s.length/3-Z,0)}function gt(){const Z=s.length/3;let mt=0;at(k,mt),mt+=k.length;for(let pt=0,Lt=L.length;pt<Lt;pt++){const At=L[pt];at(At,mt),mt+=At.length}n.addGroup(Z,s.length/3-Z,1)}function at(Z,mt){let pt=Z.length;for(;--pt>=0;){const Lt=pt;let At=pt-1;At<0&&(At=Z.length-1);for(let Qt=0,Ht=f+m*2;Qt<Ht;Qt++){const re=D*Qt,le=D*(Qt+1),he=mt+Lt+re,B=mt+At+re,Ae=mt+At+le,ie=mt+Lt+le;ut(he,B,Ae,ie)}}}function kt(Z,mt,pt){c.push(Z),c.push(mt),c.push(pt)}function ee(Z,mt,pt){nt(Z),nt(mt),nt(pt);const Lt=s.length/3,At=_.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);bt(At[0]),bt(At[1]),bt(At[2])}function ut(Z,mt,pt,Lt){nt(Z),nt(mt),nt(Lt),nt(mt),nt(pt),nt(Lt);const At=s.length/3,Qt=_.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);bt(Qt[0]),bt(Qt[1]),bt(Qt[3]),bt(Qt[1]),bt(Qt[2]),bt(Qt[3])}function nt(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function bt(Z){i.push(Z.x),i.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wd(e,n,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const l=e[t.shapes[i]];n.push(l)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Br[s.type]().fromJSON(s)),new Fi(n,t.options)}}const Vd={generateTopUV:function(o,t,e,n,s){const i=t[e*3],r=t[e*3+1],l=t[n*3],c=t[n*3+1],a=t[s*3],f=t[s*3+1];return[new Dt(i,r),new Dt(l,c),new Dt(a,f)]},generateSideWallUV:function(o,t,e,n,s,i){const r=t[e*3],l=t[e*3+1],c=t[e*3+2],a=t[n*3],f=t[n*3+1],h=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],g=t[i*3],m=t[i*3+1],x=t[i*3+2];return Math.abs(l-f)<Math.abs(r-a)?[new Dt(r,1-c),new Dt(a,1-h),new Dt(u,1-p),new Dt(g,1-x)]:[new Dt(l,1-c),new Dt(f,1-h),new Dt(d,1-p),new Dt(m,1-x)]}};function Wd(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,s=o.length;n<s;n++){const i=o[n];e.shapes.push(i.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Qe extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const i=t/2,r=e/2,l=Math.floor(n),c=Math.floor(s),a=l+1,f=c+1,h=t/l,u=e/c,d=[],p=[],g=[],m=[];for(let x=0;x<f;x++){const _=x*u-r;for(let w=0;w<a;w++){const S=w*h-i;p.push(S,-_,0),g.push(0,0,1),m.push(w/l),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let _=0;_<l;_++){const w=_+a*x,S=_+a*(x+1),A=_+1+a*(x+1),y=_+1+a*x;d.push(w,S,y),d.push(S,A,y)}this.setIndex(d),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ee extends Ze{constructor(t=.5,e=1,n=32,s=1,i=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:i,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const l=[],c=[],a=[],f=[];let h=t;const u=(e-t)/s,d=new X,p=new Dt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const x=i+m/n*r;d.x=h*Math.cos(x),d.y=h*Math.sin(x),c.push(d.x,d.y,d.z),a.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,f.push(p.x,p.y)}h+=u}for(let g=0;g<s;g++){const m=g*(n+1);for(let x=0;x<n;x++){const _=x+m,w=_,S=_+n+1,A=_+n+2,y=_+1;l.push(w,S,y),l.push(S,A,y)}}this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(a,3)),this.setAttribute("uv",new Me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ra extends Ze{constructor(t=new oi([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],i=[],r=[];let l=0,c=0;if(Array.isArray(t)===!1)a(t);else for(let f=0;f<t.length;f++)a(t[f]),this.addGroup(l,c,f),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(i,3)),this.setAttribute("uv",new Me(r,2));function a(f){const h=s.length/3,u=f.extractPoints(e);let d=u.shape;const p=u.holes;Nn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=p.length;m<x;m++){const _=p[m];Nn.isClockWise(_)===!0&&(p[m]=_.reverse())}const g=Nn.triangulateShape(d,p);for(let m=0,x=p.length;m<x;m++){const _=p[m];d=d.concat(_)}for(let m=0,x=d.length;m<x;m++){const _=d[m];s.push(_.x,_.y,0),i.push(0,0,1),r.push(_.x,_.y)}for(let m=0,x=g.length;m<x;m++){const _=g[m],w=_[0]+h,S=_[1]+h,A=_[2]+h;n.push(w,S,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Xd(e,t)}static fromJSON(t,e){const n=[];for(let s=0,i=t.shapes.length;s<i;s++){const r=e[t.shapes[s]];n.push(r)}return new ra(n,t.curveSegments)}}function Xd(o,t){if(t.shapes=[],Array.isArray(o))for(let e=0,n=o.length;e<n;e++){const s=o[e];t.shapes.push(s.uuid)}else t.shapes.push(o.uuid);return t}class Et extends Ze{constructor(t=1,e=32,n=16,s=0,i=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:i,thetaStart:r,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+l,Math.PI);let a=0;const f=[],h=new X,u=new X,d=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){const _=[],w=x/n,S=r+w*l,A=t*Math.cos(S),y=Math.sqrt(t*t-A*A);let M=0;x===0&&r===0?M=.5/e:x===n&&c===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){const C=T/e,P=s+C*i;h.x=-y*Math.cos(P),h.y=A,h.z=y*Math.sin(P),p.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),m.push(C+M,1-w),_.push(a++)}f.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){const w=f[x][_+1],S=f[x][_],A=f[x+1][_],y=f[x+1][_+1];(x!==0||r>0)&&d.push(w,S,y),(x!==n-1||c<Math.PI)&&d.push(S,A,y)}this.setIndex(d),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Et(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class me extends Ze{constructor(t=1,e=.4,n=12,s=48,i=Math.PI*2,r=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:i,thetaStart:r,thetaLength:l},n=Math.floor(n),s=Math.floor(s);const c=[],a=[],f=[],h=[],u=new X,d=new X,p=new X;for(let g=0;g<=n;g++){const m=r+g/n*l;for(let x=0;x<=s;x++){const _=x/s*i;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),f.push(p.x,p.y,p.z),h.push(x/s),h.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=s;m++){const x=(s+1)*g+m-1,_=(s+1)*(g-1)+m-1,w=(s+1)*(g-1)+m,S=(s+1)*g+m;c.push(x,_,S),c.push(_,w,S)}this.setIndex(c),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Oi(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const s=o[e][n];if(nl(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(nl(s[0])){const i=[];for(let r=0,l=s.length;r<l;r++)i[r]=s[r].clone();t[e][n]=i}else t[e][n]=s.slice();else t[e][n]=s}}return t}function $e(o){const t={};for(let e=0;e<o.length;e++){const n=Oi(o[e]);for(const s in n)t[s]=n[s]}return t}function nl(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function Yd(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function Sc(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const qd={clone:Oi,merge:$e};var Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=Yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Kd extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class z extends ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $d extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qd extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class bc extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class jd extends bc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const zo=new Pe,il=new X,sl=new X;class t0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;il.setFromMatrixPosition(t.matrixWorld),e.position.copy(il),sl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zo,t.coordinateSystem,t.reversedDepth);const i=this._frameExtents,r=s?s.z/i.x:1,l=s?s.w/i.y:1,c=s?s.x/i.x:0,a=s?s.y/i.y:0;t.coordinateSystem===ls||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*l,0,.5*l+a,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*l,0,.5*l+a,0,0,.5,.5,0,0,0,1),e.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hs=new X,Vs=new Gi,vn=new X;class yc extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hs,Vs,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hs,Vs,vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Hs,Vs,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hs,Vs,vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Wn=new X,ol=new Dt,rl=new Dt;class pn extends yc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,ol,rl),e.subVectors(rl,ol)}setViewOffset(t,e,n,s,i,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,i=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,a=r.fullHeight;i+=r.offsetX*s/c,e-=r.offsetY*n/a,s*=r.width/c,n*=r.height/a}const l=this.filmOffset;l!==0&&(i+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Tc extends yc{constructor(t=-1,e=1,n=1,s=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let i=n-t,r=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const a=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=a*this.view.offsetX,r=i+a*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(i,r,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class e0 extends t0{constructor(){super(new Tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class n0 extends bc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new e0}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ti=-90,Ei=1;class aa extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(Ti,Ei,t,e);s.layers=this.layers,this.add(s);const i=new pn(Ti,Ei,t,e);i.layers=this.layers,this.add(i);const r=new pn(Ti,Ei,t,e);r.layers=this.layers,this.add(r);const l=new pn(Ti,Ei,t,e);l.layers=this.layers,this.add(l);const c=new pn(Ti,Ei,t,e);c.layers=this.layers,this.add(c);const a=new pn(Ti,Ei,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,i,r,l,c]=e;for(const a of e)this.remove(a);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[i,r,l,c,a,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,i),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class i0 extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function al(o,t,e,n){const s=s0(n);switch(e){case jl:return o*t;case Kr:return o*t/s.components*s.byteLength;case $r:return o*t/s.components*s.byteLength;case li:return o*t*2/s.components*s.byteLength;case Qr:return o*t*2/s.components*s.byteLength;case tc:return o*t*3/s.components*s.byteLength;case wn:return o*t*4/s.components*s.byteLength;case jr:return o*t*4/s.components*s.byteLength;case Js:case Ks:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case $s:case Qs:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case lr:case hr:return Math.max(o,16)*Math.max(t,8)/4;case ar:case cr:return Math.max(o,8)*Math.max(t,8)/2;case dr:case fr:case pr:case mr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case ur:case eo:case gr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case xr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case vr:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Mr:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case _r:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case wr:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Sr:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case br:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case yr:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Tr:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Er:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Ar:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Rr:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Pr:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Cr:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Ir:case Lr:case Dr:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Ur:case Nr:return Math.ceil(o/4)*Math.ceil(t/4)*8;case no:case Fr:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(o){switch(o){case on:case Jl:return{byteLength:1,components:1};case as:case Kl:case Tn:return{byteLength:2,components:1};case Zr:case Jr:return{byteLength:2,components:4};case yn:case qr:case rn:return{byteLength:4,components:1};case $l:case Ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xr}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xr);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ec(){let o=null,t=!1,e=null,n=null;function s(i,r){n=o.requestAnimationFrame(s),e(i,r)}return{start:function(){t!==!0&&e!==null&&o!==null&&(n=o.requestAnimationFrame(s),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){o=i}}}function o0(o){const t=new WeakMap;function e(c,a){const f=c.array,h=c.usage,u=f.byteLength,d=o.createBuffer();o.bindBuffer(a,d),o.bufferData(a,f,h),c.onUploadCallback();let p;if(f instanceof Float32Array)p=o.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=o.HALF_FLOAT;else if(f instanceof Uint16Array)p=o.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=o.SHORT;else if(f instanceof Uint32Array)p=o.UNSIGNED_INT;else if(f instanceof Int32Array)p=o.INT;else if(f instanceof Int8Array)p=o.BYTE;else if(f instanceof Uint8Array)p=o.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,a,f){const h=a.array,u=a.updateRanges;if(o.bindBuffer(f,c),u.length===0)o.bufferSubData(f,0,h);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){const g=u[d],m=u[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const m=u[p];o.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(c,a){return c.start-a.start}function i(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const a=t.get(c);a&&(o.deleteBuffer(a.buffer),t.delete(c))}function l(c,a){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const f=t.get(c);if(f===void 0)t.set(c,e(c,a));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,a),f.version=c.version}}return{get:i,remove:r,update:l}}var r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ANISOTROPY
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nf=`PhysicalMaterial material;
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
#endif`,sf=`uniform sampler2D dfgLUT;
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
}`,of=`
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
#endif`,rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gf=`#if defined( USE_POINTS_UV )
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
#endif`,xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_f=`#if defined( USE_MORPHCOLORS )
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
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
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
#endif`,bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pf=`#ifdef USE_NORMALMAP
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
#endif`,Cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,If=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xf=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$f=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tu=`#ifdef USE_TRANSMISSION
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
#endif`,eu=`#ifdef USE_TRANSMISSION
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
#endif`,nu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ou=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ru=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,au=`uniform sampler2D t2D;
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
}`,lu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cu=`uniform float backgroundBlurriness;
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
}`,hu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,du=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fu=`#include <common>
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
}`,uu=`#if DEPTH_PACKING == 3200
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
}`,pu=`#define DISTANCE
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
}`,mu=`#define DISTANCE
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
}`,gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vu=`uniform float scale;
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
}`,Mu=`uniform vec3 diffuse;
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
}`,_u=`#include <common>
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
}`,wu=`uniform vec3 diffuse;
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
}`,Su=`#define LAMBERT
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
}`,bu=`#define LAMBERT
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
}`,yu=`#define MATCAP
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
}`,Tu=`#define MATCAP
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
}`,Eu=`#define NORMAL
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
}`,Au=`#define NORMAL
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
}`,Ru=`#define PHONG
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
}`,Pu=`#define PHONG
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
}`,Cu=`#define STANDARD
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
}`,Iu=`#define STANDARD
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
}`,Lu=`#define TOON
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
}`,Du=`#define TOON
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
}`,Uu=`uniform float size;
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
}`,Nu=`uniform vec3 diffuse;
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
}`,Fu=`#include <common>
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
}`,Ou=`uniform vec3 color;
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
}`,ku=`uniform float rotation;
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
}`,Gu=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:r0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:u0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:M0,bumpmap_pars_fragment:_0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:y0,color_fragment:T0,color_pars_fragment:E0,color_pars_vertex:A0,color_vertex:R0,common:P0,defaultnormal_vertex:C0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:U0,colorspace_fragment:N0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:k0,envmap_pars_fragment:G0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:$0,envmap_vertex:z0,fog_vertex:H0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:q0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:K0,lights_toon_fragment:Q0,lights_toon_pars_fragment:j0,lights_phong_fragment:tf,lights_phong_pars_fragment:ef,lights_physical_fragment:nf,lights_physical_pars_fragment:sf,lights_fragment_begin:of,lights_fragment_maps:rf,lights_fragment_end:af,lightprobes_pars_fragment:lf,logdepthbuf_fragment:cf,logdepthbuf_pars_fragment:hf,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:ff,map_fragment:uf,map_pars_fragment:pf,map_particle_fragment:mf,map_particle_pars_fragment:gf,metalnessmap_fragment:xf,metalnessmap_pars_fragment:vf,morphinstance_vertex:Mf,morphcolor_vertex:_f,morphnormal_vertex:wf,morphtarget_pars_vertex:Sf,morphtarget_vertex:bf,normal_fragment_begin:yf,normal_fragment_maps:Tf,normal_pars_fragment:Ef,normal_pars_vertex:Af,normal_vertex:Rf,normalmap_pars_fragment:Pf,clearcoat_normal_fragment_begin:Cf,clearcoat_normal_fragment_maps:If,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:Df,opaque_fragment:Uf,packing:Nf,premultiplied_alpha_fragment:Ff,project_vertex:Of,dithering_fragment:kf,dithering_pars_fragment:Gf,roughnessmap_fragment:Bf,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:Hf,shadowmap_pars_vertex:Vf,shadowmap_vertex:Wf,shadowmask_pars_fragment:Xf,skinbase_vertex:Yf,skinning_pars_vertex:qf,skinning_vertex:Zf,skinnormal_vertex:Jf,specularmap_fragment:Kf,specularmap_pars_fragment:$f,tonemapping_fragment:Qf,tonemapping_pars_fragment:jf,transmission_fragment:tu,transmission_pars_fragment:eu,uv_pars_fragment:nu,uv_pars_vertex:iu,uv_vertex:su,worldpos_vertex:ou,background_vert:ru,background_frag:au,backgroundCube_vert:lu,backgroundCube_frag:cu,cube_vert:hu,cube_frag:du,depth_vert:fu,depth_frag:uu,distance_vert:pu,distance_frag:mu,equirect_vert:gu,equirect_frag:xu,linedashed_vert:vu,linedashed_frag:Mu,meshbasic_vert:_u,meshbasic_frag:wu,meshlambert_vert:Su,meshlambert_frag:bu,meshmatcap_vert:yu,meshmatcap_frag:Tu,meshnormal_vert:Eu,meshnormal_frag:Au,meshphong_vert:Ru,meshphong_frag:Pu,meshphysical_vert:Cu,meshphysical_frag:Iu,meshtoon_vert:Lu,meshtoon_frag:Du,points_vert:Uu,points_frag:Nu,shadow_vert:Fu,shadow_frag:Ou,sprite_vert:ku,sprite_frag:Gu};class la extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zt(5,5,5),i=new hi({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ci});i.uniforms.tEquirect.value=e;const r=new v(s,i),l=e.minFilter;return e.minFilter===Li&&(e.minFilter=tn),new aa(1,10,this).update(t,r),e.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(i)}}class Ac{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new aa(1,10,null),this._boxMesh=new v(new Zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Zn||t.mapping===ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ll(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,i=this._cubeCamera;s.material=n,i.renderTarget=t,i.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),i.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ro(o,t,e){return new la(o,{minFilter:Li,generateMipmaps:t,type:Tn,colorSpace:io,depthBuffer:e})}function Bi(o,t,e){return new hi({name:o,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:en,blending:Ci,depthTest:!1,depthWrite:!1})}function ll(o){return Bi(o+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cl(o){return Bi(o+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Bu=256,hl=256,zu=512;class Hu{constructor(t){this._cubeMapGenerator=new Ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,i=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Gr(6/i),16),Bu),l=Math.min(2*r,hl),c=2/l,a=2/r,f=Math.max(Math.sqrt(Math.max(i*i-a*a/3-c*c/6,0)),.25*a);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=ro(r,!1,!1),n.texture.minFilter=tn);const h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Vu());const u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/l),u.sourceSize.value=l,u.radius.value=r>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Zn||t.mapping===ai?e[0].width||e[0].image.width:e.width/8,i=Math.min(Math.max(Gr(s),hl),zu);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ro(i,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Vu(){return Bi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Bt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},_n={basic:{uniforms:$e([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:$e([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:$e([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:$e([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:$e([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:$e([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:$e([Bt.points,Bt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:$e([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:$e([Bt.common,Bt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:$e([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:$e([Bt.sprite,Bt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:$e([Bt.common,Bt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:$e([Bt.lights,Bt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};_n.physical={uniforms:$e([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Ws={r:0,b:0,g:0},Wu=new Pe,Rc=new ae;Rc.set(-1,0,0,0,1,0,0,0,1);function Xu(o,t,e,n,s,i){const r=new Jt(0);let l=s===!0?0:1,c,a,f=null,h=0,u=null,d=new WeakMap,p=null;function g(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const M=y.mapping;(M===Zn||M===ai||M===qs||M===Zs)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(A):y=t.get(y)}return y}function m(A){const y=A.background;let M=d.get(A);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},d.set(A,M));const T=A.backgroundBlurriness;if(M.texture!==y||M.version!==y.pmremVersion||M.blurriness!==T){const C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Hu(o)),M.renderTarget=p.fromTexture(y,T,M.renderTarget),M.texture!==y&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),y.addEventListener("dispose",M.onTextureDispose),M.texture=y),M.version=y.pmremVersion,M.blurriness=T}return M.renderTarget.texture}function x(A){let y=!1;const M=g(A);M===null?w(r,l):M&&M.isColor&&(w(M,1),y=!0);const T=o.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,i):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,i),(o.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function _(A,y){const M=g(y);M&&M.isCubeTexture?(a===void 0&&(a=new v(new Zt(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Oi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(T,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=M,a.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(Wu.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(Rc),a.material.toneMapped=ge.getTransfer(M.colorSpace)!==ye,(f!==M||h!==M.version||u!==o.toneMapping)&&(a.material.needsUpdate=!0,f=M,h=M.version,u=o.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new v(new Qe(2,2),new hi({name:"BackgroundMaterial",uniforms:Oi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ge.getTransfer(M.colorSpace)!==ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||u!==o.toneMapping)&&(c.material.needsUpdate=!0,f=M,h=M.version,u=o.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function w(A,y){A.getRGB(Ws,Sc(o)),e.buffers.color.setClear(Ws.r,Ws.g,Ws.b,y,i)}function S(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(A,y=1){r.set(A),l=y,w(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,w(r,l)},render:x,addToRenderList:_,dispose:S}}function Yu(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},s=u(null);let i=s,r=!1;function l(L,F,I,N,k){let H=!1;const D=h(L,N,I,F);i!==D&&(i=D,a(i.object)),H=d(L,N,I,k),H&&p(L,N,I,k),k!==null&&t.update(k,o.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,S(L,F,I,N),k!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return o.createVertexArray()}function a(L){return o.bindVertexArray(L)}function f(L){return o.deleteVertexArray(L)}function h(L,F,I,N){const k=N.wireframe===!0;let H=n[F.id];H===void 0&&(H={},n[F.id]=H);const D=L.isInstancedMesh===!0?L.id:0;let q=H[D];q===void 0&&(q={},H[D]=q);let G=q[I.id];G===void 0&&(G={},q[I.id]=G);let U=G[k];return U===void 0&&(U=u(c()),G[k]=U),U}function u(L){const F=[],I=[],N=[];for(let k=0;k<e;k++)F[k]=0,I[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,F,I,N){const k=i.attributes,H=F.attributes;let D=0;const q=I.getAttributes();for(const G in q)if(q[G].location>=0){const tt=k[G];let it=H[G];if(it===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),tt===void 0||tt.attribute!==it||it&&tt.data!==it.data)return!0;D++}return i.attributesNum!==D||i.index!==N}function p(L,F,I,N){const k={},H=F.attributes;let D=0;const q=I.getAttributes();for(const G in q)if(q[G].location>=0){let tt=H[G];tt===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor));const it={};it.attribute=tt,tt&&tt.data&&(it.data=tt.data),k[G]=it,D++}i.attributes=k,i.attributesNum=D,i.index=N}function g(){const L=i.newAttributes;for(let F=0,I=L.length;F<I;F++)L[F]=0}function m(L){x(L,0)}function x(L,F){const I=i.newAttributes,N=i.enabledAttributes,k=i.attributeDivisors;I[L]=1,N[L]===0&&(o.enableVertexAttribArray(L),N[L]=1),k[L]!==F&&(o.vertexAttribDivisor(L,F),k[L]=F)}function _(){const L=i.newAttributes,F=i.enabledAttributes;for(let I=0,N=F.length;I<N;I++)F[I]!==L[I]&&(o.disableVertexAttribArray(I),F[I]=0)}function w(L,F,I,N,k,H,D){D===!0?o.vertexAttribIPointer(L,F,I,k,H):o.vertexAttribPointer(L,F,I,N,k,H)}function S(L,F,I,N){g();const k=N.attributes,H=I.getAttributes(),D=F.defaultAttributeValues;for(const q in H){const G=H[q];if(G.location>=0){let U=k[q];if(U===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(U=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(U=L.instanceColor)),U!==void 0){const tt=U.normalized,it=U.itemSize,Rt=t.get(U);if(Rt===void 0)continue;const $=Rt.buffer,ft=Rt.type,wt=Rt.bytesPerElement,gt=ft===o.INT||ft===o.UNSIGNED_INT||U.gpuType===qr;if(U.isInterleavedBufferAttribute){const at=U.data,kt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,ee=U.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)x(G.location+ut,at.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut);o.bindBuffer(o.ARRAY_BUFFER,$);for(let ut=0;ut<G.locationSize;ut++)w(G.location+ut,it/G.locationSize,ft,tt,kt*wt,(ee+it/G.locationSize*ut)*wt,gt)}else{if(U.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)x(G.location+at,U.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let at=0;at<G.locationSize;at++)m(G.location+at);o.bindBuffer(o.ARRAY_BUFFER,$);for(let at=0;at<G.locationSize;at++)w(G.location+at,it/G.locationSize,ft,tt,it*wt,it/G.locationSize*at*wt,gt)}}else if(D!==void 0){const tt=D[q];if(tt!==void 0)switch(tt.length){case 2:o.vertexAttrib2fv(G.location,tt);break;case 3:o.vertexAttrib3fv(G.location,tt);break;case 4:o.vertexAttrib4fv(G.location,tt);break;default:o.vertexAttrib1fv(G.location,tt)}}}}_()}function A(){C();for(const L in n){const F=n[L];for(const I in F){const N=F[I];for(const k in N){const H=N[k];for(const D in H)f(H[D].object),delete H[D];delete N[k]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;const F=n[L.id];for(const I in F){const N=F[I];for(const k in N){const H=N[k];for(const D in H)f(H[D].object),delete H[D];delete N[k]}}delete n[L.id]}function M(L){for(const F in n){const I=n[F];for(const N in I){const k=I[N];if(k[L.id]===void 0)continue;const H=k[L.id];for(const D in H)f(H[D].object),delete H[D];delete k[L.id]}}}function T(L){for(const F in n){const I=n[F],N=L.isInstancedMesh===!0?L.id:0,k=I[N];if(k!==void 0){for(const H in k){const D=k[H];for(const q in D)f(D[q].object),delete D[q];delete k[H]}delete I[N],Object.keys(I).length===0&&delete n[F]}}}function C(){P(),r=!0,i!==s&&(i=s,a(i.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:M,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function qu(o,t,e){let n;function s(c){n=c}function i(c,a){o.drawArrays(n,c,a),e.update(a,n,1)}function r(c,a,f){f!==0&&(o.drawArraysInstanced(n,c,a,f),e.update(a,n,f))}function l(c,a,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,a,0,f);let u=0;for(let d=0;d<f;d++)u+=a[d];e.update(u,n,1)}this.setMode=s,this.render=i,this.renderInstances=r,this.renderMultiDraw=l}function Zu(o,t,e,n){let s;function i(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==wn&&n.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){const T=M===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==on&&M!==rn&&!T&&n.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp";const f=c(a);f!==a&&(se("WebGLRenderer:",a,"not supported, using",f,"instead."),a=f);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),_=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),w=o.getParameter(o.MAX_VARYING_VECTORS),S=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),A=o.getParameter(o.MAX_SAMPLES),y=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:y}}function Ju(o){const t=this;let e=null,n=0,s=!1,i=!1;const r=new Xn,l=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){i=!0,f(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const p=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,x=o.get(h);if(!s||p===null||p.length===0||i&&!m)i?f(null):a();else{const _=i?0:n,w=_*4;let S=x.clippingState||null;c.value=S,S=f(p,u,w,d);for(let A=0;A!==w;++A)S[A]=e[A];x.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,p){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=c.value,p!==!0||m===null){const x=d+g*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,S=d;w!==g;++w,S+=4)r.copy(h[w]).applyMatrix4(_,l),r.normal.toArray(m,S),m[S+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}const dl=256,Ku=3,$u=20,Pc=256,Cc=16,Qu=3,ju=new X,tp=new Jt;class ao{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,i={}){const{size:r=256,position:l=ju}=i,c=this._renderer;this._setSize(r);const a=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor(tp));const m=new aa(n,s,f);return m.position.copy(l),m.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,t.background=g,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dl,Gr(t))}_fromTexture(t,e){t.mapping===Zn||t.mapping===ai?this._setSize(t.image.length===0?dl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=ro(t,!1,!1),n=Math.log2(t)-Ku;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ro(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ep(),this._integrationMaterial=np());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(e/Cc);for(let r=0;r<=n;r++){const l=ao.lodToRoughness(r,n);if(r>n-Qu)i.roughness.value=l,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const c=l>0?Math.log2(e)+.5*Math.log2(6/(Pc*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ip());const n=this._blurMaterial,s=n.uniforms,i=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=i.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(i,0,n)}}function ep(){return Bi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pc}u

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
	`)}function np(){return Bi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cc}},`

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
	`)}function ip(){return Bi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$u}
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
	`)}function sp(o){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?r(u):i(u)}function i(u){if(u&&u.isTexture){const d=u.mapping;if(d===qs||d===Zs)if(t.has(u)){const p=t.get(u).texture;return l(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const g=new la(p.height);return g.fromEquirectangularTexture(o,u),t.set(u,g),u.addEventListener("dispose",a),l(g.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,p=d===qs||d===Zs,g=d===Zn||d===ai;if(p||g){let m=e.get(u);const x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new ao(o)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return p&&_&&_.height>0||g&&_&&c(_)?(n===null&&(n=new ao(o)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function l(u,d){return d===qs?u.mapping=Zn:d===Zs&&(u.mapping=ai),u}function c(u){let d=0;const p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p}function a(u){const d=u.target;d.removeEventListener("dispose",a);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(u){const d=u.target;d.removeEventListener("dispose",f);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function op(o){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=o.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Un("WebGLRenderer: "+n+" extension not supported."),s}}}function rp(o,t,e,n){const s={},i=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function l(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],r.unregister(p);const g=i.get(p);g&&(t.remove(g),i.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",l),s[g.id]=new WeakRef(g),r.register(g,g.id,g),e.memory.geometries++),g}function f(p){const g=p.attributes;for(const m in g)t.update(g[m],o.ARRAY_BUFFER)}function h(p){const g=p.index,m=p.attributes.position;let x=0;if(m===void 0)return;const _=g!==null?g.count:m.count-1,w=m.count>=65535?cc:lc,S=new w(Math.ceil(_/3)*6,1),A=S.array;if(g!==null){const M=g.array;x=g.version;for(let T=0,C=0;T<_;T+=3){const P=M[T+0],L=M[T+1],F=M[T+2];A[C++]=P,A[C++]=L,A[C++]=L,A[C++]=F,A[C++]=F,A[C++]=P}}else{x=m.version;for(let M=0,T=0;M<_;M+=3){const C=M+0,P=M+1,L=M+2;A[T++]=C,A[T++]=P,A[T++]=P,A[T++]=L,A[T++]=L,A[T++]=C}}S.version=x;const y=i.get(p);y&&t.remove(y),i.set(p,S)}function u(p){const g=i.get(p);if(g){const m=p.index;m!==null&&g.version<m.version&&h(p)}else h(p);return i.get(p)}function d(){for(const p in s){const g=s[p].deref();g!==void 0&&c(g)}}return{get:a,update:f,getWireframeAttribute:u,dispose:d}}function ap(o,t,e){let n;function s(h){n=h}let i,r;function l(h){i=h.type,r=h.bytesPerElement}function c(h,u){o.drawElements(n,u,i,h*r),e.update(u,n,1)}function a(h,u,d){d!==0&&(o.drawElementsInstanced(n,u,i,h*r,d),e.update(u,n,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,i,h,0,d);let g=0;for(let m=0;m<d;m++)g+=u[m];e.update(g,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=a,this.renderMultiDraw=f}function lp(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(i,r,l){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=l*(i/3);break;case o.LINES:e.lines+=l*(i/2);break;case o.LINE_STRIP:e.lines+=l*(i-1);break;case o.LINE_LOOP:e.lines+=l*i;break;case o.POINTS:e.points+=l*i;break;default:_e("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cp(o,t,e){const n=new WeakMap,s=new De;function i(r,l,c){const a=r.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(l);if(u===void 0||u.count!==h){let C=function(){M.dispose(),n.delete(l),l.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],_=l.morphAttributes.color||[];let w=0;d===!0&&(w=1),p===!0&&(w=2),g===!0&&(w=3);let S=l.attributes.position.count*w,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const y=new Float32Array(S*A*4*h),M=new oc(y,S,A,h);M.type=rn,M.needsUpdate=!0;const T=w*4;for(let P=0;P<h;P++){const L=m[P],F=x[P],I=_[P],N=S*A*4*P;for(let k=0;k<L.count;k++){const H=k*T;d===!0&&(s.fromBufferAttribute(L,k),y[N+H+0]=s.x,y[N+H+1]=s.y,y[N+H+2]=s.z,y[N+H+3]=0),p===!0&&(s.fromBufferAttribute(F,k),y[N+H+4]=s.x,y[N+H+5]=s.y,y[N+H+6]=s.z,y[N+H+7]=0),g===!0&&(s.fromBufferAttribute(I,k),y[N+H+8]=s.x,y[N+H+9]=s.y,y[N+H+10]=s.z,y[N+H+11]=I.itemSize===4?s.w:1)}}u={count:h,texture:M,size:new Dt(S,A)},n.set(l,u),l.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let d=0;for(let g=0;g<a.length;g++)d+=a[g];const p=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(o,"morphTargetBaseInfluence",p),c.getUniforms().setValue(o,"morphTargetInfluences",a)}c.getUniforms().setValue(o,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(o,"morphTargetsTextureSize",u.size)}return{update:i}}function hp(o,t,e,n,s){let i=new WeakMap;function r(a){const f=s.render.frame,h=a.geometry,u=t.get(a,h);if(i.get(u)!==f&&(t.update(u),i.set(u,f)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),i.get(a)!==f&&(e.update(a.instanceMatrix,o.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,o.ARRAY_BUFFER),i.set(a,f))),a.isSkinnedMesh){const d=a.skeleton;i.get(d)!==f&&(d.update(),i.set(d,f))}return u}function l(){i=new WeakMap}function c(a){const f=a.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:l}}const dp={[Hl]:"LINEAR_TONE_MAPPING",[Vl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Yr]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function fp(o,t,e,n,s,i){const r=new Sn(t,e,{type:o,depthBuffer:s,stencilBuffer:i,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,a=null;const f=new Ze;f.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Me([0,2,0,0,2,0],2));const h=new Kd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new v(f,h),d=new Tc(-1,1,1,-1,0,1);let p=null,g=null,m=!1,x,_=null,w=[],S=!1,A=performance.now();this.setSize=function(y,M){r.setSize(y,M),l!==null&&l.setSize(y,M),c!==null&&c.setSize(y,M);for(let T=0;T<w.length;T++){const C=w[T];C.setSize&&C.setSize(y,M)}},this.setEffects=function(y){w=y,S=w.length>0&&w[0].isRenderPass===!0;const M=r.width,T=r.height;w.length>0&&l===null&&(l=new Sn(M,T,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),c=new Sn(M,T,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&w.some(P=>P.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&a===null&&(a=new Ui(M,T),i===!0&&(a.format=Ln,a.type=Di)),r.dispose(),r.depthTexture=C?a:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let P=0;P<w.length;P++){const L=w[P];L.setSize&&L.setSize(M,T),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(a)}},this.begin=function(y,M){if(m||y.toneMapping===Fn&&w.length===0)return!1;if(_=M,M!==null){const T=M.width,C=M.height;(r.width!==T||r.height!==C)&&this.setSize(T,C)}return S===!1&&y.setRenderTarget(r),x=y.toneMapping,y.toneMapping=Fn,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=x,m=!0;const M=performance.now(),T=(M-A)/1e3;A=M;let C=r,P=l;for(let L=0;L<w.length;L++){const F=w[L];F.enabled!==!1&&(F.render(y,P,C,T),F.needsSwap!==!1&&(C=P,P=P===l?c:l))}if(p!==y.outputColorSpace||g!==y.toneMapping){p=y.outputColorSpace,g=y.toneMapping,h.defines={},ge.getTransfer(p)===ye&&(h.defines.SRGB_TRANSFER="");const L=dp[g];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(_),y.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),f.dispose(),h.dispose()}}const Ic=new qe,Lc=new Ui(1,1),Dc=new fc(1),Uc=new oc,Nc=new Yh,Fc=new dc,fl=[],ul=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function zi(o,t,e){const n=o[0];if(n<=0||n>0)return o;const s=t*e;let i=fl[s];if(i===void 0&&(i=new Float32Array(s),fl[s]=i),t!==0){n.toArray(i,0);for(let r=1,l=0;r!==t;++r)l+=e,o[r].toArray(i,l)}return i}function Be(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function ze(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function lo(o,t){let e=ul[t];e===void 0&&(e=new Int32Array(t),ul[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function up(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function pp(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;o.uniform2fv(this.addr,t),ze(e,t)}}function mp(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;o.uniform3fv(this.addr,t),ze(e,t)}}function gp(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;o.uniform4fv(this.addr,t),ze(e,t)}}function xp(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;gl.set(n),o.uniformMatrix2fv(this.addr,!1,gl),ze(e,n)}}function vp(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;ml.set(n),o.uniformMatrix3fv(this.addr,!1,ml),ze(e,n)}}function Mp(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;pl.set(n),o.uniformMatrix4fv(this.addr,!1,pl),ze(e,n)}}function _p(o,t){const e=this.cache;t=Number(t),e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function wp(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;o.uniform2iv(this.addr,t),ze(e,t)}}function Sp(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;o.uniform3iv(this.addr,t),ze(e,t)}}function bp(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;o.uniform4iv(this.addr,t),ze(e,t)}}function yp(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Tp(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;o.uniform2uiv(this.addr,t),ze(e,t)}}function Ep(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;o.uniform3uiv(this.addr,t),ze(e,t)}}function Ap(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;o.uniform4uiv(this.addr,t),ze(e,t)}}function co(o){return o.version===0&&(o.compareFunction=ic,o.needsUpdate=!0),o}function Rp(o,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(o.uniform1i(this.addr,s),n[0]=s);let i;this.type===o.SAMPLER_2D_SHADOW?i=co(Lc):i=Ic,e.setTexture2D(t||i,s)}function Pp(o,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(o.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nc,s)}function Cp(o,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(o.uniform1i(this.addr,s),n[0]=s);let i;this.type===o.SAMPLER_CUBE_SHADOW?i=co(Dc):i=Fc,e.setTextureCube(t||i,s)}function Ip(o,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(o.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uc,s)}function Lp(o){switch(o){case 5126:return up;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return xp;case 35675:return vp;case 35676:return Mp;case 5124:case 35670:return _p;case 35667:case 35671:return wp;case 35668:case 35672:return Sp;case 35669:case 35673:return bp;case 5125:return yp;case 36294:return Tp;case 36295:return Ep;case 36296:return Ap;case 35678:case 36198:case 36298:case 36306:case 35682:return Rp;case 35679:case 36299:case 36307:return Pp;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Ip}}function Dp(o,t){o.uniform1fv(this.addr,t)}function Up(o,t){const e=zi(t,this.size,2);o.uniform2fv(this.addr,e)}function Np(o,t){const e=zi(t,this.size,3);o.uniform3fv(this.addr,e)}function Fp(o,t){const e=zi(t,this.size,4);o.uniform4fv(this.addr,e)}function Op(o,t){const e=zi(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function kp(o,t){const e=zi(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function Gp(o,t){const e=zi(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function Bp(o,t){o.uniform1iv(this.addr,t)}function zp(o,t){o.uniform2iv(this.addr,t)}function Hp(o,t){o.uniform3iv(this.addr,t)}function Vp(o,t){o.uniform4iv(this.addr,t)}function Wp(o,t){o.uniform1uiv(this.addr,t)}function Xp(o,t){o.uniform2uiv(this.addr,t)}function Yp(o,t){o.uniform3uiv(this.addr,t)}function qp(o,t){o.uniform4uiv(this.addr,t)}function Zp(o,t,e){const n=this.cache,s=t.length,i=lo(e,s);Be(n,i)||(o.uniform1iv(this.addr,i),ze(n,i));let r;this.type===o.SAMPLER_2D_SHADOW?r=co(Lc):r=Ic;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||r,i[l])}function Jp(o,t,e){const n=this.cache,s=t.length,i=lo(e,s);Be(n,i)||(o.uniform1iv(this.addr,i),ze(n,i));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Nc,i[r])}function Kp(o,t,e){const n=this.cache,s=t.length,i=lo(e,s);Be(n,i)||(o.uniform1iv(this.addr,i),ze(n,i));let r;this.type===o.SAMPLER_CUBE_SHADOW?r=co(Dc):r=Fc;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||r,i[l])}function $p(o,t,e){const n=this.cache,s=t.length,i=lo(e,s);Be(n,i)||(o.uniform1iv(this.addr,i),ze(n,i));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Uc,i[r])}function Qp(o){switch(o){case 5126:return Dp;case 35664:return Up;case 35665:return Np;case 35666:return Fp;case 35674:return Op;case 35675:return kp;case 35676:return Gp;case 5124:case 35670:return Bp;case 35667:case 35671:return zp;case 35668:case 35672:return Hp;case 35669:case 35673:return Vp;case 5125:return Wp;case 36294:return Xp;case 36295:return Yp;case 36296:return qp;case 35678:case 36198:case 36298:case 36306:case 35682:return Zp;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return $p}}class jp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lp(e.type)}}class tm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qp(e.type)}}class em{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let i=0,r=s.length;i!==r;++i){const l=s[i];l.setValue(t,e[l.id],n)}}}const Ho=/(\w+)(\])?(\[|\.)?/g;function xl(o,t){o.seq.push(t),o.map[t.id]=t}function nm(o,t,e){const n=o.name,s=n.length;for(Ho.lastIndex=0;;){const i=Ho.exec(n),r=Ho.lastIndex;let l=i[1];const c=i[2]==="]",a=i[3];if(c&&(l=l|0),a===void 0||a==="["&&r+2===s){xl(e,a===void 0?new jp(l,o,t):new tm(l,o,t));break}else{let h=e.map[l];h===void 0&&(h=new em(l),xl(e,h)),e=h}}}class js{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const l=t.getActiveUniform(e,r),c=t.getUniformLocation(e,l.name);nm(l,c,this)}const s=[],i=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):i.push(r);s.length>0&&(this.seq=s.concat(i))}setValue(t,e,n,s){const i=this.map[e];i!==void 0&&i.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let i=0,r=e.length;i!==r;++i){const l=e[i],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,i=t.length;s!==i;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function vl(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const im=37297;let sm=0;function om(o,t){const e=o.split(`
`),n=[],s=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let r=s;r<i;r++){const l=r+1;n.push(`${l===t?">":" "} ${l}: ${e[r]}`)}return n.join(`
`)}const Ml=new ae;function rm(o){ge._getMatrix(Ml,ge.workingColorSpace,o);const t=`mat3( ${Ml.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(o)){case so:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function _l(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),i=(o.getShaderInfoLog(t)||"").trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const l=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+om(o.getShaderSource(t),l)}else return i}function am(o,t){const e=rm(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const lm={[Hl]:"Linear",[Vl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[ql]:"AgX",[Yr]:"Neutral",[Yl]:"Custom"};function cm(o,t){const e=lm[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xs=new X;function hm(){ge.getLuminanceCoefficients(Xs);const o=Xs.x.toFixed(4),t=Xs.y.toFixed(4),e=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dm(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)}function fm(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function um(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const i=o.getActiveAttrib(t,s),r=i.name;let l=1;i.type===o.FLOAT_MAT2&&(l=2),i.type===o.FLOAT_MAT3&&(l=3),i.type===o.FLOAT_MAT4&&(l=4),e[r]={type:i.type,location:o.getAttribLocation(t,r),locationSize:l}}return e}function ts(o){return o!==""}function wl(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sl(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vr(o){return o.replace(pm,mm)}function mm(o,t){const e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vr(e)}const gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bl(o){return o.replace(gm,xm)}function xm(o,t,e,n){let s="";for(let i=parseInt(t);i<parseInt(e);i++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function yl(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const vm={[es]:"SHADOWMAP_TYPE_PCF",[Qi]:"SHADOWMAP_TYPE_VSM"};function Mm(o){return vm[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _m={[ai]:"ENVMAP_MODE_REFRACTION"};function wm(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":_m[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sm={[zl]:"ENVMAP_BLENDING_MULTIPLY",[Sh]:"ENVMAP_BLENDING_MIX",[bh]:"ENVMAP_BLENDING_ADD"};function bm(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":Sm[o.combine]||"ENVMAP_BLENDING_NONE"}function ym(o,t,e,n){const s=o.getContext(),i=e.defines;let r=e.vertexShader,l=e.fragmentShader;const c=Mm(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=wm(e),h=bm(e),u=dm(e),d=fm(i),p=s.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ts).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ts).join(`
`),m.length>0&&(m+=`
`)):(g=[yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),m=[yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?ce.tonemapping_pars_fragment:"",e.toneMapping!==Fn?cm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,am("linearToOutputTexel",e.outputColorSpace),hm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ts).join(`
`)),r=Vr(r),r=wl(r,e),r=Sl(r,e),l=Vr(l),l=wl(l,e),l=Sl(l,e),r=bl(r),l=bl(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ta?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ta?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=x+g+r,w=x+m+l,S=vl(s,s.VERTEX_SHADER,_),A=vl(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(P){if(o.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(A)||"",N=L.trim(),k=F.trim(),H=I.trim();let D=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,p,S,A);else{const G=_l(s,S,"vertex"),U=_l(s,A,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+G+`
`+U)}else N!==""?se("WebGLProgram: Program Info Log:",N):(k===""||H==="")&&(q=!1);q&&(P.diagnostics={runnable:D,programLog:N,vertexShader:{log:k,prefix:g},fragmentShader:{log:H,prefix:m}})}s.deleteShader(S),s.deleteShader(A),M=new js(s,p),T=um(s,p)}let M;this.getUniforms=function(){return M===void 0&&y(this),M};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,im)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sm++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=A,this}let Tm=0;class Em{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Am(t),e.set(t,n)),n}}class Am{constructor(t){this.id=Tm++,this.code=t,this.usedTimes=0}}function Rm(o){return o===li||o===eo||o===no}function Pm(o,t,e,n,s,i){const r=new rc,l=new Em,c=new Set,a=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,T,C,P,L,F){const I=P.fog,N=L.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,D=t.get(M.envMap||k,H),q=u[M.type];let G=n.precision;M.precision!==null&&(G=n.getMaxPrecision(M.precision),G!==M.precision&&se("WebGLProgram.getParameters:",M.precision,"not supported, using",G,"instead."));const U=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,tt=U!==void 0?U.length:0;let it=0;N.morphAttributes.position!==void 0&&(it=1),N.morphAttributes.normal!==void 0&&(it=2),N.morphAttributes.color!==void 0&&(it=3);let Rt,$,ft,wt;if(q){const Ft=_n[q];Rt=Ft.vertexShader,$=Ft.fragmentShader}else{Rt=M.vertexShader,$=M.fragmentShader;const Ft=l.getVertexShaderStage(M),oe=l.getFragmentShaderStage(M);l.update(M,Ft,oe),ft=Ft.id,wt=oe.id}const gt=o.getRenderTarget(),at=o.state.buffers.depth.getReversed(),kt=L.isInstancedMesh===!0,ee=L.isBatchedMesh===!0,ut=!!M.map,nt=!!M.matcap,bt=!!D,Z=bt&&D.isPMREMTexture===!0,mt=!!M.aoMap,pt=!!M.lightMap,Lt=!!M.bumpMap&&M.wireframe===!1,At=!!M.normalMap,Qt=!!M.displacementMap,Ht=!!M.emissiveMap,re=!!M.metalnessMap,le=!!M.roughnessMap,he=M.anisotropy>0,B=M.clearcoat>0,Ae=M.diffuseRoughness>0,ie=M.dispersion>0,xe=M.retroreflectivity>0,Tt=M.iridescence>0,be=M.sheen>0,yt=M.transmission>0,Ot=he&&!!M.anisotropyMap,R=B&&!!M.clearcoatMap,b=B&&!!M.clearcoatNormalMap,V=B&&!!M.clearcoatRoughnessMap,ht=Ae&&!!M.diffuseRoughnessMap,lt=Tt&&!!M.iridescenceMap,Pt=Tt&&!!M.iridescenceThicknessMap,Ct=be&&!!M.sheenColorMap,st=be&&!!M.sheenRoughnessMap,rt=!!M.specularMap,It=!!M.specularColorMap,Vt=!!M.specularIntensityMap,O=yt&&!!M.transmissionMap,J=yt&&!!M.thicknessMap,ot=!!M.gradientMap,_t=!!M.alphaMap,St=M.alphaTest>0,Mt=!!M.alphaHash,Gt=!!M.extensions;let dt=Fn;M.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(dt=o.toneMapping);const te=Z?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,qt={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:Rt,fragmentShader:$,defines:M.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:G,batching:ee,batchingColor:ee&&L._colorsTexture!==null,instancing:kt,instancingColor:kt&&L.instanceColor!==null,instancingMorph:kt&&L.morphTexture!==null,outputColorSpace:gt===null?o.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ut,matcap:nt,envMap:bt,envMapMode:bt&&D.mapping,envMapPMREM:Z,envMapMaxLod:Z?te.length-1:null,envMapSize:Z?te[0].width:null,aoMap:mt,lightMap:pt,bumpMap:Lt,normalMap:At,displacementMap:Qt,emissiveMap:Ht,normalMapObjectSpace:At&&M.normalMapType===Eh,normalMapTangentSpace:At&&M.normalMapType===Or,packedNormalMap:At&&M.normalMapType===Or&&Rm(M.normalMap.format),metalnessMap:re,roughnessMap:le,anisotropy:he,anisotropyMap:Ot,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:Ae,diffuseRoughnessMap:ht,dispersion:ie,retroreflection:xe,iridescence:Tt,iridescenceMap:lt,iridescenceThicknessMap:Pt,sheen:be,sheenColorMap:Ct,sheenRoughnessMap:st,specularMap:rt,specularColorMap:It,specularIntensityMap:Vt,transmission:yt,transmissionMap:O,thicknessMap:J,gradientMap:ot,opaque:M.transparent===!1&&M.blending===ns&&M.alphaToCoverage===!1,alphaMap:_t,alphaTest:St,alphaHash:Mt,combine:M.combine,mapUv:ut&&d(M.map.channel),aoMapUv:mt&&d(M.aoMap.channel),lightMapUv:pt&&d(M.lightMap.channel),bumpMapUv:Lt&&d(M.bumpMap.channel),normalMapUv:At&&d(M.normalMap.channel),displacementMapUv:Qt&&d(M.displacementMap.channel),emissiveMapUv:Ht&&d(M.emissiveMap.channel),metalnessMapUv:re&&d(M.metalnessMap.channel),roughnessMapUv:le&&d(M.roughnessMap.channel),anisotropyMapUv:Ot&&d(M.anisotropyMap.channel),clearcoatMapUv:R&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:st&&d(M.sheenRoughnessMap.channel),specularMapUv:rt&&d(M.specularMap.channel),specularColorMapUv:It&&d(M.specularColorMap.channel),specularIntensityMapUv:Vt&&d(M.specularIntensityMap.channel),transmissionMapUv:O&&d(M.transmissionMap.channel),thicknessMapUv:J&&d(M.thicknessMap.channel),alphaMapUv:_t&&d(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(At||he),vertexNormals:!!N.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(ut||_t),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||N.attributes.normal===void 0&&At===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:at,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:it,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&C.length>0,shadowMapType:o.shadowMap.type,toneMapping:dt,decodeVideoTexture:ut&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:Ht&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Te,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Gt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&M.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function g(M){const T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)T.push(C),T.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(m(T,M),x(T,M)),T.push(M.customProgramCacheKey),T.join()}function m(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapPMREM),M.push(T.envMapMaxLod),M.push(T.envMapSize),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.diffuseRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbeGrids),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function x(M,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function _(M){const T=u[M.type];let C;if(T){const P=_n[T];C=qd.clone(P.uniforms)}else C=M.uniforms;return C}function w(M,T){let C=f.get(T);return C!==void 0?++C.usedTimes:(C=new ym(o,T,M,s),a.push(C),f.set(T,C)),C}function S(M){if(--M.usedTimes===0){const T=a.indexOf(M);a[T]=a[a.length-1],a.pop(),f.delete(M.cacheKey),M.destroy()}}function A(M){l.remove(M)}function y(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:a,dispose:y}}function Cm(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let l=o.get(r);return l===void 0&&(l={},o.set(r,l)),l}function n(r){o.delete(r)}function s(r,l,c){o.get(r)[l]=c}function i(){o=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:i}}function Im(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function Tl(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function El(){const o=[];let t=0;const e=[],n=[],s=[];function i(){t=0,e.length=0,n.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,p,g,m,x){let _=o[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:r(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:x},o[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=r(u),_.groupOrder=g,_.renderOrder=u.renderOrder,_.z=m,_.group=x),t++,_}function c(u,d,p,g,m,x,_){_.reversedDepth===!0&&(m=-m);const w=l(u,d,p,g,m,x);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function a(u,d,p,g,m,x){const _=l(u,d,p,g,m,x);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function f(u,d){e.length>1&&e.sort(u||Im),n.length>1&&n.sort(d||Tl),s.length>1&&s.sort(d||Tl)}function h(){for(let u=t,d=o.length;u<d;u++){const p=o[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:i,push:c,unshift:a,finish:h,sort:f}}function Lm(){let o=new WeakMap;function t(n,s){const i=o.get(n);let r;return i===void 0?(r=new El,o.set(n,[r])):s>=i.length?(r=new El,i.push(r)):r=i[s],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function Dm(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Jt};break;case"SpotLight":e={position:new X,direction:new X,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new X,halfWidth:new X,halfHeight:new X};break}return o[t.id]=e,e}}}function Um(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let Nm=0;function Fm(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function Om(o){const t=new Dm,e=Um(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,i=new Pe,r=new Pe;function l(a){let f=0,h=0,u=0,d=0,p=0,g=0,m=0,x=0,_=0,w=0,S=0,A=0,y=0,M=0,T=0,C=0;a.sort(Fm);for(let L=0,F=a.length;L<F;L++){const I=a[L],N=I.color,k=I.intensity,H=I.distance;let D=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===li?D=I.shadow.map.texture:D=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=N.r*k,h+=N.g*k,u+=N.b*k;else if(I.isSunLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const G=I.shadow,U=e.get(I);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=U,n.sunShadowMap[p]=D;const tt=G.getViewportCount();for(let it=0;it<tt;it++)n.sunShadowMatrix[g+it]=G.getMatrix(it),n.sunShadowCascade[g+it]=G._cascadeData[it];g+=tt,p++}n.sun[d]=q,d++}else if(I.isDirectionalLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const G=I.shadow,U=e.get(I);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=D,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=q,m++}else if(I.isSpotLight){const q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(N).multiplyScalar(k),q.distance=H,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[_]=q;const G=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,G.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[_]=G.matrix,I.castShadow){const U=e.get(I);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=D,M++}_++}else if(I.isRectAreaLight){const q=t.get(I);q.color.copy(N).multiplyScalar(k),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=q,w++}else if(I.isPointLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){const G=I.shadow,U=e.get(I);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,U.shadowCameraNear=G.camera.near,U.shadowCameraFar=G.camera.far,n.pointShadow[x]=U,n.pointShadowMap[x]=D,n.pointShadowMatrix[x]=I.shadow.matrix,y++}n.point[x]=q,x++}else if(I.isHemisphereLight){const q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(k),q.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[S]=q,S++}}w>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==w||P.hemiLength!==S||P.numSunShadows!==p||P.numDirectionalShadows!==A||P.numPointShadows!==y||P.numSpotShadows!==M||P.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,P.sunLength=d,P.directionalLength=m,P.pointLength=x,P.spotLength=_,P.rectAreaLength=w,P.hemiLength=S,P.numSunShadows=p,P.numDirectionalShadows=A,P.numPointShadows=y,P.numSpotShadows=M,P.numSpotMaps=T,n.version=Nm++)}function c(a,f){let h=0,u=0,d=0,p=0,g=0,m=0;const x=f.matrixWorldInverse;for(let _=0,w=a.length;_<w;_++){const S=a[_];if(S.isSunLight){const A=n.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),h++}else if(S.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),u++}else if(S.isSpotLight){const A=n.spot[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),p++}else if(S.isRectAreaLight){const A=n.rectArea[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),r.identity(),i.copy(S.matrixWorld),i.premultiply(x),r.extractRotation(i),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:l,setupView:c,state:n}}function Al(o){const t=new Om(o),e=[],n=[],s=[];function i(h){f.camera=h,e.length=0,n.length=0,s.length=0}function r(h){h.isLightProbeGrid?s.push(h):e.push(h)}function l(h){n.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function a(h){t.setupView(e,h)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:f,setupLights:c,setupLightsView:a,pushLight:r,pushShadow:l}}function km(o){let t=new WeakMap;function e(s,i=0){const r=t.get(s);let l;return r===void 0?(l=new Al(o),t.set(s,[l])):i>=r.length?(l=new Al(o),r.push(l)):l=r[i],l}function n(){t=new WeakMap}return{get:e,dispose:n}}const Gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bm=`uniform sampler2D shadow_pass;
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
}`,zm=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Hm=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Rl=new Pe,Ki=new X,Vo=new X;function Vm(o,t,e){let n=new cs;const s=new Dt,i=new Dt,r=new De,l=new $d,c=new Qd,a={},f=e.maxTextureSize,h={[ri]:en,[en]:ri,[Te]:Te},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Gm,fragmentShader:Bm}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ze;p.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new v(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let x=this.type;this.render=function(y,M,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===ih&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);const C=o.getRenderTarget(),P=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),F=o.state;F.setBlending(Ci),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const I=x!==this.type;I&&M.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=y.length;N<k;N++){const H=y[N],D=H.shadow;if(D===void 0){se("WebGLShadowMap:",H,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const q=D.getFrameExtents();s.multiply(q),i.copy(D.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(i.x=Math.floor(f/q.x),s.x=i.x*q.x,D.mapSize.x=i.x),s.y>f&&(i.y=Math.floor(f/q.y),s.y=i.y*q.y,D.mapSize.y=i.y));const G=o.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||I===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Qi){if(H.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Sn(s.x,s.y,{format:li,type:Tn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),D.map.texture.name=H.name+".shadowMap",D.map.depthTexture=new Ui(s.x,s.y,rn),D.map.depthTexture.name=H.name+".shadowMapDepth",D.map.depthTexture.format=Gn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe}else H.isPointLight?(D.map=new la(s.x),D.map.depthTexture=new fc(s.x,yn)):(D.map=new Sn(s.x,s.y),D.map.depthTexture=new Ui(s.x,s.y,yn)),D.map.depthTexture.name=H.name+".shadowMap",D.map.depthTexture.format=Gn,this.type===es?(D.map.depthTexture.compareFunction=G?nc:ec,D.map.depthTexture.minFilter=tn,D.map.depthTexture.magFilter=tn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);const U=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();H.isPointLight!==!0&&D.updateMatrices(H,T);const tt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:T.layers;for(let it=0;it<U;it++){const Rt=D.getCamera(it);if(H.isPointLight){const $=D.camera,ft=D.matrix,wt=H.distance||$.far;wt!==$.far&&($.far=wt,$.updateProjectionMatrix()),Ki.setFromMatrixPosition(H.matrixWorld),$.position.copy(Ki),Vo.copy($.position),Vo.add(zm[it]),$.up.copy(Hm[it]),$.lookAt(Vo),$.updateMatrixWorld(),ft.makeTranslation(-Ki.x,-Ki.y,-Ki.z),Rl.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Rl,$.coordinateSystem,$.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)o.setRenderTarget(D.map,it),o.clear();else{it===0&&(o.setRenderTarget(D.map),o.clear());const $=D.getViewport(it);r.set(i.x*$.x,i.y*$.y,i.x*$.z,i.y*$.w),F.viewport(r)}n=D.getFrustum(it),S(M,T,Rt,H,tt,this.type)}D.isPointLightShadow!==!0&&this.type===Qi&&_(D,T),D.needsUpdate=!1}x=this.type,m.needsUpdate=!1,o.setRenderTarget(C,P,L)};function _(y,M){const T=t.update(g);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Sn(s.x,s.y,{format:li,type:Tn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,o.setRenderTarget(y.mapPass),o.clear(),o.renderBufferDirect(M,null,T,u,g,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,o.setRenderTarget(y.map),o.clear(),o.renderBufferDirect(M,null,T,d,g,null)}function w(y,M,T,C){let P=null;const L=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)P=L;else if(P=T.isPointLight===!0?c:l,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const F=P.uuid,I=M.uuid;let N=a[F];N===void 0&&(N={},a[F]=N);let k=N[I];k===void 0&&(k=P.clone(),N[I]=k,M.addEventListener("dispose",A)),P=k}if(P.visible=M.visible,P.wireframe=M.wireframe,C===Qi?P.side=M.shadowSide!==null?M.shadowSide:M.side:P.side=M.shadowSide!==null?M.shadowSide:h[M.side],P.alphaMap=M.alphaMap,P.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,P.map=M.map,P.clipShadows=M.clipShadows,P.clippingPlanes=M.clippingPlanes,P.clipIntersection=M.clipIntersection,P.displacementMap=M.displacementMap,P.displacementScale=M.displacementScale,P.displacementBias=M.displacementBias,P.wireframeLinewidth=M.wireframeLinewidth,P.linewidth=M.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const F=o.properties.get(P);F.light=T}return P}function S(y,M,T,C,P,L){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Qi)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);const N=t.update(y),k=y.material;if(Array.isArray(k)){const H=N.groups;for(let D=0,q=H.length;D<q;D++){const G=H[D],U=k[G.materialIndex];if(U&&U.visible){const tt=w(y,U,C,L);y.onBeforeShadow(o,y,M,T,N,tt,G),o.renderBufferDirect(T,null,N,tt,y,G),y.onAfterShadow(o,y,M,T,N,tt,G)}}}else if(k.visible){const H=w(y,k,C,L);y.onBeforeShadow(o,y,M,T,N,H,null),o.renderBufferDirect(T,null,N,H,y,null),y.onAfterShadow(o,y,M,T,N,H,null)}}const I=y.children;for(let N=0,k=I.length;N<k;N++)S(I[N],M,T,C,P,L)}function A(y){y.target.removeEventListener("dispose",A);for(const T in a){const C=a[T],P=y.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function Wm(o,t){function e(){let O=!1;const J=new De;let ot=null;const _t=new De(0,0,0,0);return{setMask:function(St){ot!==St&&!O&&(o.colorMask(St,St,St,St),ot=St)},setLocked:function(St){O=St},setClear:function(St,Mt,Gt,dt,te){te===!0&&(St*=dt,Mt*=dt,Gt*=dt),J.set(St,Mt,Gt,dt),_t.equals(J)===!1&&(o.clearColor(St,Mt,Gt,dt),_t.copy(J))},reset:function(){O=!1,ot=null,_t.set(-1,0,0,0)}}}function n(){let O=!1,J=!1,ot=null,_t=null,St=null;return{setReversed:function(Mt){if(J!==Mt){const Gt=t.get("EXT_clip_control");Mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),J=Mt;const dt=St;St=null,this.setClear(dt)}},getReversed:function(){return J},setTest:function(Mt){Mt?at(o.DEPTH_TEST):kt(o.DEPTH_TEST)},setMask:function(Mt){ot!==Mt&&!O&&(o.depthMask(Mt),ot=Mt)},setFunc:function(Mt){if(J&&(Mt=Oh[Mt]),_t!==Mt){switch(Mt){case Qo:o.depthFunc(o.NEVER);break;case jo:o.depthFunc(o.ALWAYS);break;case tr:o.depthFunc(o.LESS);break;case rs:o.depthFunc(o.LEQUAL);break;case er:o.depthFunc(o.EQUAL);break;case nr:o.depthFunc(o.GEQUAL);break;case ir:o.depthFunc(o.GREATER);break;case sr:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Mt}},setLocked:function(Mt){O=Mt},setClear:function(Mt){St!==Mt&&(St=Mt,J&&(Mt=1-Mt),o.clearDepth(Mt))},reset:function(){O=!1,ot=null,_t=null,St=null,J=!1}}}function s(){let O=!1,J=null,ot=null,_t=null,St=null,Mt=null,Gt=null,dt=null,te=null;return{setTest:function(qt){O||(qt?at(o.STENCIL_TEST):kt(o.STENCIL_TEST))},setMask:function(qt){J!==qt&&!O&&(o.stencilMask(qt),J=qt)},setFunc:function(qt,Ft,oe){(ot!==qt||_t!==Ft||St!==oe)&&(o.stencilFunc(qt,Ft,oe),ot=qt,_t=Ft,St=oe)},setOp:function(qt,Ft,oe){(Mt!==qt||Gt!==Ft||dt!==oe)&&(o.stencilOp(qt,Ft,oe),Mt=qt,Gt=Ft,dt=oe)},setLocked:function(qt){O=qt},setClear:function(qt){te!==qt&&(o.clearStencil(qt),te=qt)},reset:function(){O=!1,J=null,ot=null,_t=null,St=null,Mt=null,Gt=null,dt=null,te=null}}}const i=new e,r=new n,l=new s;let c={};const a=new WeakMap;let f={},h={},u={},d=new WeakMap,p=[],g=null,m=!1,x=null,_=null,w=null,S=null,A=null,y=null,M=null,T=new Jt(0,0,0),C=0,P=!1,L=null,F=null,I=null,N=null,k=null;const H=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,q=0;const G=o.getParameter(o.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=q>=2);let U=null,tt={};const it=o.getParameter(o.SCISSOR_BOX),Rt=o.getParameter(o.VIEWPORT),$=new De().fromArray(it),ft=new De().fromArray(Rt);function wt(O,J,ot,_t){const St=new Uint8Array(4),Mt=o.createTexture();o.bindTexture(O,Mt),o.texParameteri(O,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(O,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Gt=0;Gt<ot;Gt++)O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY?o.texImage3D(J,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,St):o.texImage2D(J+Gt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,St);return Mt}const gt={};gt[o.TEXTURE_2D]=wt(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=wt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=wt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=wt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),l.setClear(0),at(o.DEPTH_TEST),r.setFunc(rs),At(!1),Qt(_a),at(o.CULL_FACE),pt(Ci);function at(O){f[O]!==!0&&(o.enable(O),f[O]=!0)}function kt(O){f[O]!==!1&&(o.disable(O),f[O]=!1)}function ee(O,J){return O===o.FRAMEBUFFER?u[o.DRAW_FRAMEBUFFER]===J&&u[o.READ_FRAMEBUFFER]===J?!1:(o.bindFramebuffer(o.FRAMEBUFFER,J),u[o.DRAW_FRAMEBUFFER]=J,u[o.READ_FRAMEBUFFER]=J,!0):u[O]===J?!1:(o.bindFramebuffer(O,J),u[O]=J,!0)}function ut(O){return O===o.FRAMEBUFFER&&(O=o.DRAW_FRAMEBUFFER),u[O]||null}function nt(O,J){let ot=p,_t=!1;if(O){ot=d.get(J),ot===void 0&&(ot=[],d.set(J,ot));const St=O.textures;if(ot.length!==St.length||ot[0]!==o.COLOR_ATTACHMENT0){for(let Mt=0,Gt=St.length;Mt<Gt;Mt++)ot[Mt]=o.COLOR_ATTACHMENT0+Mt;ot.length=St.length,_t=!0}}else ot[0]!==o.BACK&&(ot[0]=o.BACK,_t=!0);_t&&o.drawBuffers(ot)}function bt(O){return g!==O?(o.useProgram(O),g=O,!0):!1}const Z={[Ai]:o.FUNC_ADD,[oh]:o.FUNC_SUBTRACT,[rh]:o.FUNC_REVERSE_SUBTRACT};Z[ah]=o.MIN,Z[lh]=o.MAX;const mt={[ch]:o.ZERO,[hh]:o.ONE,[dh]:o.SRC_COLOR,[Gl]:o.SRC_ALPHA,[xh]:o.SRC_ALPHA_SATURATE,[mh]:o.DST_COLOR,[uh]:o.DST_ALPHA,[fh]:o.ONE_MINUS_SRC_COLOR,[Bl]:o.ONE_MINUS_SRC_ALPHA,[gh]:o.ONE_MINUS_DST_COLOR,[ph]:o.ONE_MINUS_DST_ALPHA,[vh]:o.CONSTANT_COLOR,[Mh]:o.ONE_MINUS_CONSTANT_COLOR,[_h]:o.CONSTANT_ALPHA,[wh]:o.ONE_MINUS_CONSTANT_ALPHA};function pt(O,J,ot,_t,St,Mt,Gt,dt,te,qt){if(O===Ci){m===!0&&(kt(o.BLEND),m=!1);return}if(m===!1&&(at(o.BLEND),m=!0),O!==sh){if(O!==x||qt!==P){if((_!==Ai||A!==Ai)&&(o.blendEquation(o.FUNC_ADD),_=Ai,A=Ai),qt)switch(O){case ns:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case wa:o.blendFunc(o.ONE,o.ONE);break;case Sa:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ba:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:_e("WebGLState: Invalid blending: ",O);break}else switch(O){case ns:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case wa:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Sa:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ba:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",O);break}w=null,S=null,y=null,M=null,T.set(0,0,0),C=0,x=O,P=qt}return}St=St||J,Mt=Mt||ot,Gt=Gt||_t,(J!==_||St!==A)&&(o.blendEquationSeparate(Z[J],Z[St]),_=J,A=St),(ot!==w||_t!==S||Mt!==y||Gt!==M)&&(o.blendFuncSeparate(mt[ot],mt[_t],mt[Mt],mt[Gt]),w=ot,S=_t,y=Mt,M=Gt),(dt.equals(T)===!1||te!==C)&&(o.blendColor(dt.r,dt.g,dt.b,te),T.copy(dt),C=te),x=O,P=!1}function Lt(O,J){O.side===Te?kt(o.CULL_FACE):at(o.CULL_FACE);let ot=O.side===en;J&&(ot=!ot),At(ot),O.blending===ns&&O.transparent===!1?pt(Ci):pt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),i.setMask(O.colorWrite);const _t=O.stencilWrite;l.setTest(_t),_t&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?at(o.SAMPLE_ALPHA_TO_COVERAGE):kt(o.SAMPLE_ALPHA_TO_COVERAGE)}function At(O){L!==O&&(O?o.frontFace(o.CW):o.frontFace(o.CCW),L=O)}function Qt(O){O!==eh?(at(o.CULL_FACE),O!==F&&(O===_a?o.cullFace(o.BACK):O===nh?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):kt(o.CULL_FACE),F=O}function Ht(O){O!==I&&(D&&o.lineWidth(O),I=O)}function re(O,J,ot){O?(at(o.POLYGON_OFFSET_FILL),(N!==J||k!==ot)&&(N=J,k=ot,r.getReversed()&&(J=-J,ot=-ot),o.polygonOffset(J,ot))):kt(o.POLYGON_OFFSET_FILL)}function le(O){O?at(o.SCISSOR_TEST):kt(o.SCISSOR_TEST)}function he(O){O===void 0&&(O=o.TEXTURE0+H-1),U!==O&&(o.activeTexture(O),U=O)}function B(O,J,ot){ot===void 0&&(U===null?ot=o.TEXTURE0+H-1:ot=U);let _t=tt[ot];_t===void 0&&(_t={type:void 0,texture:void 0},tt[ot]=_t),(_t.type!==O||_t.texture!==J)&&(U!==ot&&(o.activeTexture(ot),U=ot),o.bindTexture(O,J||gt[O]),_t.type=O,_t.texture=J)}function Ae(){const O=tt[U];O!==void 0&&O.type!==void 0&&(o.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ie(){try{o.compressedTexImage2D(...arguments)}catch(O){_e("WebGLState:",O)}}function xe(){try{o.compressedTexImage3D(...arguments)}catch(O){_e("WebGLState:",O)}}function Tt(){try{o.texSubImage2D(...arguments)}catch(O){_e("WebGLState:",O)}}function be(){try{o.texSubImage3D(...arguments)}catch(O){_e("WebGLState:",O)}}function yt(){try{o.compressedTexSubImage2D(...arguments)}catch(O){_e("WebGLState:",O)}}function Ot(){try{o.compressedTexSubImage3D(...arguments)}catch(O){_e("WebGLState:",O)}}function R(){try{o.texStorage2D(...arguments)}catch(O){_e("WebGLState:",O)}}function b(){try{o.texStorage3D(...arguments)}catch(O){_e("WebGLState:",O)}}function V(){try{o.texImage2D(...arguments)}catch(O){_e("WebGLState:",O)}}function ht(){try{o.texImage3D(...arguments)}catch(O){_e("WebGLState:",O)}}function lt(O){return h[O]!==void 0?h[O]:o.getParameter(O)}function Pt(O,J){h[O]!==J&&(o.pixelStorei(O,J),h[O]=J)}function Ct(O){$.equals(O)===!1&&(o.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function st(O){ft.equals(O)===!1&&(o.viewport(O.x,O.y,O.z,O.w),ft.copy(O))}function rt(O,J){let ot=a.get(J);ot===void 0&&(ot=new WeakMap,a.set(J,ot));let _t=ot.get(O);_t===void 0&&(_t=o.getUniformBlockIndex(J,O.name),o.uniformBlockBinding(J,_t,_t),ot.set(O,_t))}function It(O,J,ot){const St=a.get(J).get(O);c[St]!==ot&&(o.bindBufferBase(o.UNIFORM_BUFFER,St,ot),c[St]=ot)}function Vt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),f={},h={},U=null,tt={},u={},c={},d=new WeakMap,p=[],g=null,m=!1,x=null,_=null,w=null,S=null,A=null,y=null,M=null,T=new Jt(0,0,0),C=0,P=!1,L=null,F=null,I=null,N=null,k=null,$.set(0,0,o.canvas.width,o.canvas.height),ft.set(0,0,o.canvas.width,o.canvas.height),i.reset(),r.reset(),l.reset()}return{buffers:{color:i,depth:r,stencil:l},enable:at,disable:kt,bindFramebuffer:ee,getBoundFramebuffer:ut,drawBuffers:nt,useProgram:bt,setBlending:pt,setMaterial:Lt,setFlipSided:At,setCullFace:Qt,setLineWidth:Ht,setPolygonOffset:re,setScissorTest:le,activeTexture:he,bindTexture:B,unbindTexture:Ae,compressedTexImage2D:ie,compressedTexImage3D:xe,texImage2D:V,texImage3D:ht,pixelStorei:Pt,getParameter:lt,updateUBOMapping:rt,uniformBlockBinding:It,texStorage2D:R,texStorage3D:b,texSubImage2D:Tt,texSubImage3D:be,compressedTexSubImage2D:yt,compressedTexSubImage3D:Ot,scissor:Ct,viewport:st,reset:Vt}}function Xm(o,t,e,n,s,i,r){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Dt,f=new WeakMap,h=new Set;let u;const d=new WeakMap,p=new Set,g=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,b){return m?new OffscreenCanvas(R,b):oo("canvas")}function _(R,b,V){let ht=1;const lt=Ot(R);if((lt.width>V||lt.height>V)&&(ht=V/Math.max(lt.width,lt.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Pt=Math.floor(ht*lt.width),Ct=Math.floor(ht*lt.height);u===void 0&&(u=x(Pt,Ct));const st=b?x(Pt,Ct):u;return st.width=Pt,st.height=Ct,st.getContext("2d").drawImage(R,0,0,Pt,Ct),se("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Pt+"x"+Ct+")."),st}else return"data"in R&&se("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),R;return R}function w(R){return R.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){o.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?o.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(R,b,V,ht,lt,Pt=!1){if(R!==null){if(o[R]!==void 0)return o[R];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ct;ht&&(Ct=t.get("EXT_texture_norm16"),Ct||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=b;if(b===o.RED&&(V===o.FLOAT&&(st=o.R32F),V===o.HALF_FLOAT&&(st=o.R16F),V===o.UNSIGNED_BYTE&&(st=o.R8),V===o.UNSIGNED_SHORT&&Ct&&(st=Ct.R16_EXT),V===o.SHORT&&Ct&&(st=Ct.R16_SNORM_EXT)),b===o.RED_INTEGER&&(V===o.UNSIGNED_BYTE&&(st=o.R8UI),V===o.UNSIGNED_SHORT&&(st=o.R16UI),V===o.UNSIGNED_INT&&(st=o.R32UI),V===o.BYTE&&(st=o.R8I),V===o.SHORT&&(st=o.R16I),V===o.INT&&(st=o.R32I)),b===o.RG&&(V===o.FLOAT&&(st=o.RG32F),V===o.HALF_FLOAT&&(st=o.RG16F),V===o.UNSIGNED_BYTE&&(st=o.RG8),V===o.UNSIGNED_SHORT&&Ct&&(st=Ct.RG16_EXT),V===o.SHORT&&Ct&&(st=Ct.RG16_SNORM_EXT)),b===o.RG_INTEGER&&(V===o.UNSIGNED_BYTE&&(st=o.RG8UI),V===o.UNSIGNED_SHORT&&(st=o.RG16UI),V===o.UNSIGNED_INT&&(st=o.RG32UI),V===o.BYTE&&(st=o.RG8I),V===o.SHORT&&(st=o.RG16I),V===o.INT&&(st=o.RG32I)),b===o.RGB_INTEGER&&(V===o.UNSIGNED_BYTE&&(st=o.RGB8UI),V===o.UNSIGNED_SHORT&&(st=o.RGB16UI),V===o.UNSIGNED_INT&&(st=o.RGB32UI),V===o.BYTE&&(st=o.RGB8I),V===o.SHORT&&(st=o.RGB16I),V===o.INT&&(st=o.RGB32I)),b===o.RGBA_INTEGER&&(V===o.UNSIGNED_BYTE&&(st=o.RGBA8UI),V===o.UNSIGNED_SHORT&&(st=o.RGBA16UI),V===o.UNSIGNED_INT&&(st=o.RGBA32UI),V===o.BYTE&&(st=o.RGBA8I),V===o.SHORT&&(st=o.RGBA16I),V===o.INT&&(st=o.RGBA32I)),b===o.RGB&&(V===o.UNSIGNED_SHORT&&Ct&&(st=Ct.RGB16_EXT),V===o.SHORT&&Ct&&(st=Ct.RGB16_SNORM_EXT),V===o.UNSIGNED_INT_5_9_9_9_REV&&(st=o.RGB9_E5),V===o.UNSIGNED_INT_10F_11F_11F_REV&&(st=o.R11F_G11F_B10F)),b===o.RGBA){const rt=Pt?so:ge.getTransfer(lt);V===o.FLOAT&&(st=o.RGBA32F),V===o.HALF_FLOAT&&(st=o.RGBA16F),V===o.UNSIGNED_BYTE&&(st=rt===ye?o.SRGB8_ALPHA8:o.RGBA8),V===o.UNSIGNED_SHORT&&Ct&&(st=Ct.RGBA16_EXT),V===o.SHORT&&Ct&&(st=Ct.RGBA16_SNORM_EXT),V===o.UNSIGNED_SHORT_4_4_4_4&&(st=o.RGBA4),V===o.UNSIGNED_SHORT_5_5_5_1&&(st=o.RGB5_A1)}return(st===o.R16F||st===o.R32F||st===o.RG16F||st===o.RG32F||st===o.RGBA16F||st===o.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function M(R,b){let V;return R?b===null||b===yn||b===Di?V=o.DEPTH24_STENCIL8:b===rn?V=o.DEPTH32F_STENCIL8:b===as&&(V=o.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yn||b===Di?V=o.DEPTH_COMPONENT24:b===rn?V=o.DEPTH_COMPONENT32F:b===as&&(V=o.DEPTH_COMPONENT16),V}function T(R,b){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==tn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){const b=new WeakRef(R);n.get(R).__ref=b,p.add(b),g.register(R,b,b)}function P(R){const b=n.get(R).__ref;b!==void 0&&(p.delete(b),g.unregister(b))}function L(R){I(R.target)}function F(R){N(R.target)}function I(R){R.removeEventListener("dispose",L),P(R),H(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&h.delete(R)}function N(R){R.removeEventListener("dispose",F),P(R),q(R)}function k(){for(const R of p){const b=R.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):I(b))}p.clear(),h.clear()}function H(R){const b=n.get(R);if(b.__webglInit===void 0)return;const V=R.source,ht=d.get(V);if(ht){const lt=ht[b.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&D(R),Object.keys(ht).length===0&&d.delete(V)}n.remove(R)}function D(R){const b=n.get(R);o.deleteTexture(b.__webglTexture);const V=R.source,ht=d.get(V);delete ht[b.__cacheKey],r.memory.textures--}function q(R){const b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();const V=R.depthTexture;if(V&&V.renderTarget===R&&I(V),R.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(b.__webglFramebuffer[lt]))for(let Pt=0;Pt<b.__webglFramebuffer[lt].length;Pt++)o.deleteFramebuffer(b.__webglFramebuffer[lt][Pt]);else o.deleteFramebuffer(b.__webglFramebuffer[lt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[lt])}else{if(Array.isArray(b.__webglFramebuffer))for(let lt=0;lt<b.__webglFramebuffer.length;lt++)o.deleteFramebuffer(b.__webglFramebuffer[lt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let lt=0;lt<b.__webglColorRenderbuffer.length;lt++)b.__webglColorRenderbuffer[lt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[lt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ht=R.textures;for(let lt=0,Pt=ht.length;lt<Pt;lt++){const Ct=n.get(ht[lt]);Ct.__webglTexture&&(o.deleteTexture(Ct.__webglTexture),r.memory.textures--),n.remove(ht[lt])}n.remove(R)}let G=0;function U(){G=0}function tt(){return G}function it(R){G=R}function Rt(){const R=G;return R>=s.maxTextures&&se("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function $(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ft(R,b){const V=n.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const ht=R.image;if(ht===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,V.__webglTexture,o.TEXTURE0+b)}function wt(R,b){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){pt(V,R,b);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(o.TEXTURE_2D_ARRAY,V.__webglTexture,o.TEXTURE0+b)}function gt(R,b){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){pt(V,R,b);return}e.bindTexture(o.TEXTURE_3D,V.__webglTexture,o.TEXTURE0+b)}function at(R,b){const V=n.get(R);if(R.version>0&&V.__version!==R.version){Lt(V,R,b);return}e.bindTexture(o.TEXTURE_CUBE_MAP,V.__webglTexture,o.TEXTURE0+b)}const kt={[or]:o.REPEAT,[Dn]:o.CLAMP_TO_EDGE,[rr]:o.MIRRORED_REPEAT},ee={[Fe]:o.NEAREST,[fo]:o.NEAREST_MIPMAP_NEAREST,[ya]:o.NEAREST_MIPMAP_LINEAR,[tn]:o.LINEAR,[yh]:o.LINEAR_MIPMAP_NEAREST,[Li]:o.LINEAR_MIPMAP_LINEAR},ut={[Rh]:o.NEVER,[ic]:o.ALWAYS,[Ph]:o.LESS,[ec]:o.LEQUAL,[Ch]:o.EQUAL,[nc]:o.GEQUAL,[Ih]:o.GREATER,[Lh]:o.NOTEQUAL};function nt(R,b){let V=b.magFilter,ht=b.minFilter;if(b.type===rn&&b.format!==Gn&&b.format!==Ln&&t.has("OES_texture_float_linear")===!1&&((V!==Fe||ht!==Fe&&ht!==fo)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Fe,ht=ht!==Fe&&ht!==tn&&b.mipmaps.length>0?fo:Fe),o.texParameteri(R,o.TEXTURE_WRAP_S,kt[b.wrapS]),o.texParameteri(R,o.TEXTURE_WRAP_T,kt[b.wrapT]),(R===o.TEXTURE_3D||R===o.TEXTURE_2D_ARRAY)&&o.texParameteri(R,o.TEXTURE_WRAP_R,kt[b.wrapR]),o.texParameteri(R,o.TEXTURE_MAG_FILTER,ee[V]),o.texParameteri(R,o.TEXTURE_MIN_FILTER,ee[ht]),b.compareFunction&&(o.texParameteri(R,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(R,o.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fe||b.minFilter!==ya&&b.minFilter!==Li||b.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const lt=t.get("EXT_texture_filter_anisotropic");o.texParameterf(R,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function bt(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",L),C(b));const ht=b.source;let lt=d.get(ht);lt===void 0&&(lt={},d.set(ht,lt));const Pt=$(b);if(Pt!==R.__cacheKey){lt[Pt]===void 0&&(lt[Pt]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,V=!0),lt[Pt].usedTimes++;const Ct=lt[R.__cacheKey];Ct!==void 0&&(lt[R.__cacheKey].usedTimes--,Ct.usedTimes===0&&D(b)),R.__cacheKey=Pt,R.__webglTexture=lt[Pt].texture}return V}function Z(R,b,V){return Math.floor(Math.floor(R/V)/b)}function mt(R,b,V,ht){const Pt=R.updateRanges;if(Pt.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,V,ht,b.data);else{Pt.sort((Vt,O)=>Vt.start-O.start);let Ct=0;for(let Vt=1;Vt<Pt.length;Vt++){const O=Pt[Ct],J=Pt[Vt],ot=O.start+O.count,_t=Z(J.start,b.width,4),St=Z(O.start,b.width,4);J.start<=ot+1&&_t===St&&Z(J.start+J.count-1,b.width,4)===_t?O.count=Math.max(O.count,J.start+J.count-O.start):(++Ct,Pt[Ct]=J)}Pt.length=Ct+1;const st=e.getParameter(o.UNPACK_ROW_LENGTH),rt=e.getParameter(o.UNPACK_SKIP_PIXELS),It=e.getParameter(o.UNPACK_SKIP_ROWS);e.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let Vt=0,O=Pt.length;Vt<O;Vt++){const J=Pt[Vt],ot=Math.floor(J.start/4),_t=Math.ceil(J.count/4),St=ot%b.width,Mt=Math.floor(ot/b.width),Gt=_t,dt=1;e.pixelStorei(o.UNPACK_SKIP_PIXELS,St),e.pixelStorei(o.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(o.TEXTURE_2D,0,St,Mt,Gt,dt,V,ht,b.data)}R.clearUpdateRanges(),e.pixelStorei(o.UNPACK_ROW_LENGTH,st),e.pixelStorei(o.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(o.UNPACK_SKIP_ROWS,It)}}function pt(R,b,V){let ht=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=o.TEXTURE_3D);const lt=bt(R,b),Pt=b.source;e.bindTexture(ht,R.__webglTexture,o.TEXTURE0+V);const Ct=n.get(Pt);if(Pt.version!==Ct.__version||lt===!0){if(e.activeTexture(o.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const dt=ge.getPrimaries(ge.workingColorSpace),te=b.colorSpace===Yn?null:ge.getPrimaries(b.colorSpace),qt=b.colorSpace===Yn||dt===te?o.NONE:o.BROWSER_DEFAULT_WEBGL;e.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment);let rt=_(b.image,!1,s.maxTextureSize);rt=yt(b,rt);const It=i.convert(b.format,b.colorSpace),Vt=i.convert(b.type);let O=y(b.internalFormat,It,Vt,b.normalized,b.colorSpace,b.isVideoTexture);nt(ht,b);let J;const ot=b.mipmaps,_t=b.isVideoTexture!==!0,St=Ct.__version===void 0||lt===!0,Mt=Pt.dataReady,Gt=T(b,rt);if(b.isDepthTexture)O=M(b.format===Ln,b.type),St&&(_t?e.texStorage2D(o.TEXTURE_2D,1,O,rt.width,rt.height):e.texImage2D(o.TEXTURE_2D,0,O,rt.width,rt.height,0,It,Vt,null));else if(b.isDataTexture)if(ot.length>0){_t&&St&&e.texStorage2D(o.TEXTURE_2D,Gt,O,ot[0].width,ot[0].height);for(let dt=0,te=ot.length;dt<te;dt++)J=ot[dt],_t?Mt&&e.texSubImage2D(o.TEXTURE_2D,dt,0,0,J.width,J.height,It,Vt,J.data):e.texImage2D(o.TEXTURE_2D,dt,O,J.width,J.height,0,It,Vt,J.data);b.generateMipmaps=!1}else _t?(St&&e.texStorage2D(o.TEXTURE_2D,Gt,O,rt.width,rt.height),Mt&&mt(b,rt,It,Vt)):e.texImage2D(o.TEXTURE_2D,0,O,rt.width,rt.height,0,It,Vt,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){_t&&St&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,O,ot[0].width,ot[0].height,rt.depth);for(let dt=0,te=ot.length;dt<te;dt++)if(J=ot[dt],b.format!==wn)if(It!==null)if(_t){if(Mt)if(b.layerUpdates.size>0){const qt=al(J.width,J.height,b.format,b.type);for(const Ft of b.layerUpdates){const oe=J.data.subarray(Ft*qt/J.data.BYTES_PER_ELEMENT,(Ft+1)*qt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,Ft,J.width,J.height,1,It,oe)}}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,J.width,J.height,rt.depth,It,J.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,dt,O,J.width,J.height,rt.depth,0,J.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Mt&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,J.width,J.height,rt.depth,It,Vt,J.data):e.texImage3D(o.TEXTURE_2D_ARRAY,dt,O,J.width,J.height,rt.depth,0,It,Vt,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{_t&&St&&e.texStorage2D(o.TEXTURE_2D,Gt,O,ot[0].width,ot[0].height);for(let dt=0,te=ot.length;dt<te;dt++)J=ot[dt],b.format!==wn?It!==null?_t?Mt&&e.compressedTexSubImage2D(o.TEXTURE_2D,dt,0,0,J.width,J.height,It,J.data):e.compressedTexImage2D(o.TEXTURE_2D,dt,O,J.width,J.height,0,J.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Mt&&e.texSubImage2D(o.TEXTURE_2D,dt,0,0,J.width,J.height,It,Vt,J.data):e.texImage2D(o.TEXTURE_2D,dt,O,J.width,J.height,0,It,Vt,J.data)}else if(b.isDataArrayTexture)if(_t){if(St&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,O,rt.width,rt.height,rt.depth),Mt)if(b.layerUpdates.size>0){const dt=al(rt.width,rt.height,b.format,b.type);for(const te of b.layerUpdates){const qt=rt.data.subarray(te*dt/rt.data.BYTES_PER_ELEMENT,(te+1)*dt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,te,rt.width,rt.height,1,It,Vt,qt)}b.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,It,Vt,rt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,O,rt.width,rt.height,rt.depth,0,It,Vt,rt.data);else if(b.isData3DTexture)_t?(St&&e.texStorage3D(o.TEXTURE_3D,Gt,O,rt.width,rt.height,rt.depth),Mt&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,It,Vt,rt.data)):e.texImage3D(o.TEXTURE_3D,0,O,rt.width,rt.height,rt.depth,0,It,Vt,rt.data);else if(b.isFramebufferTexture){if(St)if(_t)e.texStorage2D(o.TEXTURE_2D,Gt,O,rt.width,rt.height);else{let dt=rt.width,te=rt.height;for(let qt=0;qt<Gt;qt++)e.texImage2D(o.TEXTURE_2D,qt,O,dt,te,0,It,Vt,null),dt>>=1,te>>=1}}else if(b.isHTMLTexture){if(typeof o.texElementSubImage2D=="function"){const dt=o.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==dt){dt.appendChild(rt),h.add(b),dt.onpaint=oe=>{const Ie=oe.changedElements;for(const Je of h)Ie.includes(Je.image)&&(Je.needsUpdate=!0)},dt.requestPaint();return}let te;try{te=dt.getElementImageDefaultSize(rt)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;dt.requestPaint();return}const qt=Math.ceil(te.width),Ft=Math.ceil(te.height);if(qt===0||Ft===0)return;(St||R.__width!==qt||R.__height!==Ft)&&(e.texImage2D(o.TEXTURE_2D,0,o.RGBA8,qt,Ft,0,o.RGBA,o.UNSIGNED_BYTE,null),R.__width=qt,R.__height=Ft),o.texElementSubImage2D(o.TEXTURE_2D,0,0,0,rt,{width:qt,height:Ft}),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(ot.length>0){if(_t&&St){const dt=Ot(ot[0]);e.texStorage2D(o.TEXTURE_2D,Gt,O,dt.width,dt.height)}for(let dt=0,te=ot.length;dt<te;dt++)J=ot[dt],_t?Mt&&e.texSubImage2D(o.TEXTURE_2D,dt,0,0,It,Vt,J):e.texImage2D(o.TEXTURE_2D,dt,O,It,Vt,J);b.generateMipmaps=!1}else if(_t){if(St){const dt=Ot(rt);e.texStorage2D(o.TEXTURE_2D,Gt,O,dt.width,dt.height)}Mt&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,It,Vt,rt)}else e.texImage2D(o.TEXTURE_2D,0,O,It,Vt,rt);w(b)&&b.mipmapsAutoUpdate===!0&&S(ht),Ct.__version=Pt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Lt(R,b,V){if(b.image.length!==6)return;const ht=bt(R,b),lt=b.source;e.bindTexture(o.TEXTURE_CUBE_MAP,R.__webglTexture,o.TEXTURE0+V);const Pt=n.get(lt);if(lt.version!==Pt.__version||ht===!0){e.activeTexture(o.TEXTURE0+V);const Ct=ge.getPrimaries(ge.workingColorSpace),st=b.colorSpace===Yn?null:ge.getPrimaries(b.colorSpace),rt=b.colorSpace===Yn||Ct===st?o.NONE:o.BROWSER_DEFAULT_WEBGL;e.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);const It=b.isCompressedTexture||b.image[0].isCompressedTexture,Vt=b.image[0]&&b.image[0].isDataTexture,O=[];for(let Ft=0;Ft<6;Ft++)!It&&!Vt?O[Ft]=_(b.image[Ft],!0,s.maxCubemapSize):O[Ft]=Vt?b.image[Ft].image:b.image[Ft],O[Ft]=yt(b,O[Ft]);const J=O[0],ot=i.convert(b.format,b.colorSpace),_t=i.convert(b.type);let St=y(b.internalFormat,ot,_t,b.normalized,b.colorSpace);const Mt=b.isVideoTexture!==!0,Gt=Pt.__version===void 0||ht===!0,dt=lt.dataReady;let te=T(b,J);nt(o.TEXTURE_CUBE_MAP,b);let qt;if(b.isDepthTexture){if(St=M(b.format===Ln,b.type),Gt)if(Mt)e.texStorage2D(o.TEXTURE_CUBE_MAP,1,St,J.width,J.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,St,J.width,J.height,0,ot,_t,null)}else if(It){Mt&&Gt&&e.texStorage2D(o.TEXTURE_CUBE_MAP,te,St,J.width,J.height);for(let Ft=0;Ft<6;Ft++){qt=O[Ft].mipmaps;for(let oe=0;oe<qt.length;oe++){const Ie=qt[oe];b.format!==wn?ot!==null?Mt?dt&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,0,0,Ie.width,Ie.height,ot,Ie.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,St,Ie.width,Ie.height,0,Ie.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?dt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,0,0,Ie.width,Ie.height,ot,_t,Ie.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,St,Ie.width,Ie.height,0,ot,_t,Ie.data)}}}else{if(qt=b.mipmaps,Mt&&Gt){qt.length>0&&te++;const Ft=Ot(O[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,te,St,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Vt){Mt?dt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,O[Ft].width,O[Ft].height,ot,_t,O[Ft].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,St,O[Ft].width,O[Ft].height,0,ot,_t,O[Ft].data);for(let oe=0;oe<qt.length;oe++){const Je=qt[oe].image[Ft].image;Mt?dt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,0,0,Je.width,Je.height,ot,_t,Je.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,St,Je.width,Je.height,0,ot,_t,Je.data)}}else{Mt?dt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,ot,_t,O[Ft]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,St,ot,_t,O[Ft]);for(let oe=0;oe<qt.length;oe++){const Ie=qt[oe];Mt?dt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,0,0,ot,_t,Ie.image[Ft]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,St,ot,_t,Ie.image[Ft])}}}w(b)&&b.mipmapsAutoUpdate===!0&&S(o.TEXTURE_CUBE_MAP),Pt.__version=lt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function At(R,b,V,ht,lt,Pt){const Ct=i.convert(V.format,V.colorSpace),st=i.convert(V.type),rt=y(V.internalFormat,Ct,st,V.normalized,V.colorSpace),It=n.get(b),Vt=n.get(V);if(Vt.__renderTarget=b,!It.__hasExternalTextures){const O=Math.max(1,b.width>>Pt),J=Math.max(1,b.height>>Pt);lt===o.TEXTURE_3D||lt===o.TEXTURE_2D_ARRAY?e.texImage3D(lt,Pt,rt,O,J,b.depth,0,Ct,st,null):e.texImage2D(lt,Pt,rt,O,J,0,Ct,st,null)}e.bindFramebuffer(o.FRAMEBUFFER,R),Tt(b)?l.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,lt,Vt.__webglTexture,0,xe(b)):(lt===o.TEXTURE_2D||lt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ht,lt,Vt.__webglTexture,Pt),e.bindFramebuffer(o.FRAMEBUFFER,null)}function Qt(R,b,V){if(o.bindRenderbuffer(o.RENDERBUFFER,R),b.depthBuffer){const ht=b.depthTexture,lt=ht&&ht.isDepthTexture?ht.type:null,Pt=M(b.stencilBuffer,lt),Ct=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Tt(b)?l.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,xe(b),Pt,b.width,b.height):V?o.renderbufferStorageMultisample(o.RENDERBUFFER,xe(b),Pt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ct,o.RENDERBUFFER,R)}else{const ht=b.textures;for(let lt=0;lt<ht.length;lt++){const Pt=ht[lt],Ct=i.convert(Pt.format,Pt.colorSpace),st=i.convert(Pt.type),rt=y(Pt.internalFormat,Ct,st,Pt.normalized,Pt.colorSpace);Tt(b)?l.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,xe(b),rt,b.width,b.height):V?o.renderbufferStorageMultisample(o.RENDERBUFFER,xe(b),rt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,rt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ht(R,b,V){const ht=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(o.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const lt=n.get(b.depthTexture);lt.__renderTarget=b;const Pt=ht?b.depthTexture.image[0]:b.depthTexture.image;(!lt.__webglTexture||Pt.width!==b.width||Pt.height!==b.height)&&(Pt.width=b.width,Pt.height=b.height,b.depthTexture.needsUpdate=!0),ht?at(b.depthTexture,0):ft(b.depthTexture,0);const Ct=lt.__webglTexture,st=xe(b),rt=ht?o.TEXTURE_CUBE_MAP_POSITIVE_X+V:o.TEXTURE_2D,It=b.depthTexture.format===Ln?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(b.depthTexture.format===Gn)Tt(b)?l.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,It,rt,Ct,0,st):o.framebufferTexture2D(o.FRAMEBUFFER,It,rt,Ct,0);else if(b.depthTexture.format===Ln)Tt(b)?l.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,It,rt,Ct,0,st):o.framebufferTexture2D(o.FRAMEBUFFER,It,rt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(R){const b=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const ht=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){const lt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",lt)};ht.addEventListener("dispose",lt),b.__depthDisposeCallback=lt}b.__boundDepthTexture=ht}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ht=0;ht<6;ht++)Ht(b.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?Ht(b.__webglFramebuffer[0],R,0):Ht(b.__webglFramebuffer,R,0);else if(V){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=o.createRenderbuffer(),Qt(b.__webglDepthbuffer[ht],R,!1);else{const lt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=b.__webglDepthbuffer[ht];o.bindRenderbuffer(o.RENDERBUFFER,Pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,lt,o.RENDERBUFFER,Pt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),Qt(b.__webglDepthbuffer,R,!1);else{const lt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,lt,o.RENDERBUFFER,Pt)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function le(R,b,V){const ht=n.get(R);b!==void 0&&At(ht.__webglFramebuffer,R,R.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),V!==void 0&&re(R)}function he(R){const b=R.texture,V=n.get(R),ht=n.get(b);R.addEventListener("dispose",F),C(R);const lt=R.textures,Pt=R.isWebGLCubeRenderTarget===!0,Ct=lt.length>1;if(Ct||(ht.__webglTexture===void 0&&(ht.__webglTexture=o.createTexture()),ht.__version=b.version,r.memory.textures++),Pt){V.__webglFramebuffer=[];for(let st=0;st<6;st++)if(b.mipmaps.length>0){V.__webglFramebuffer[st]=[];for(let rt=0;rt<b.mipmaps.length;rt++)V.__webglFramebuffer[st][rt]=o.createFramebuffer()}else V.__webglFramebuffer[st]=o.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let st=0;st<b.mipmaps.length;st++)V.__webglFramebuffer[st]=o.createFramebuffer()}else V.__webglFramebuffer=o.createFramebuffer();if(Ct)for(let st=0,rt=lt.length;st<rt;st++){const It=n.get(lt[st]);It.__webglTexture===void 0&&(It.__webglTexture=o.createTexture(),r.memory.textures++)}if(R.samples>0&&Tt(R)===!1){V.__webglMultisampledFramebuffer=o.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let st=0;st<lt.length;st++){const rt=lt[st];V.__webglColorRenderbuffer[st]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,V.__webglColorRenderbuffer[st]);const It=i.convert(rt.format,rt.colorSpace),Vt=i.convert(rt.type),O=y(rt.internalFormat,It,Vt,rt.normalized,rt.colorSpace,R.isXRRenderTarget===!0),J=xe(R);o.renderbufferStorageMultisample(o.RENDERBUFFER,J,O,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+st,o.RENDERBUFFER,V.__webglColorRenderbuffer[st])}o.bindRenderbuffer(o.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=o.createRenderbuffer(),Qt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(o.TEXTURE_CUBE_MAP,ht.__webglTexture),nt(o.TEXTURE_CUBE_MAP,b);for(let st=0;st<6;st++)if(b.mipmaps.length>0)for(let rt=0;rt<b.mipmaps.length;rt++)At(V.__webglFramebuffer[st][rt],R,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else At(V.__webglFramebuffer[st],R,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);w(b)?S(o.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let st=0,rt=lt.length;st<rt;st++){const It=lt[st],Vt=n.get(It);let O=o.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(O,Vt.__webglTexture),nt(O,It),At(V.__webglFramebuffer,R,It,o.COLOR_ATTACHMENT0+st,O,0),w(It)&&S(O)}e.unbindTexture()}else{let st=o.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(st,ht.__webglTexture),nt(st,b),b.mipmaps.length>0)for(let rt=0;rt<b.mipmaps.length;rt++)At(V.__webglFramebuffer[rt],R,b,o.COLOR_ATTACHMENT0,st,rt);else At(V.__webglFramebuffer,R,b,o.COLOR_ATTACHMENT0,st,0);w(b)?S(st):b.mipmaps.length>0&&o.texParameteri(st,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&re(R)}function B(R){const b=R.textures;for(let V=0,ht=b.length;V<ht;V++){const lt=b[V];if(w(lt)&&lt.mipmapsAutoUpdate===!0){const Pt=A(R),Ct=n.get(lt).__webglTexture;e.bindTexture(Pt,Ct),S(Pt),e.unbindTexture()}}}const Ae=[];function ie(R){if(R.samples>0){if(Tt(R)===!1){const b=R.textures,V=R.width,ht=R.height;let lt=o.COLOR_BUFFER_BIT;const Pt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=n.get(R),st=b.length>1;if(st)for(let It=0;It<b.length;It++)e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let It=0;It<b.length;It++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(lt|=o.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(lt|=o.STENCIL_BUFFER_BIT)),st){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ct.__webglColorRenderbuffer[It]);const Vt=n.get(b[It]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Vt,0)}o.blitFramebuffer(0,0,V,ht,0,0,V,ht,lt,o.NEAREST),c===!0&&(Ae.length=0,Ae.push(o.COLOR_ATTACHMENT0+It),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ae.push(Pt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),st)for(let It=0;It<b.length;It++){e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,Ct.__webglColorRenderbuffer[It]);const Vt=n.get(b[It]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,Vt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const b=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function xe(R){return Math.min(s.maxSamples,R.samples)}function Tt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function be(R){const b=r.render.frame;f.get(R)!==b&&(f.set(R,b),R.update())}function yt(R,b){const V=R.colorSpace,ht=R.format,lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==io&&V!==Yn&&(ge.getTransfer(V)===ye?(ht!==wn||lt!==on)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",V)),b}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(a.width=R.naturalWidth||R.width,a.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(a.width=R.displayWidth,a.height=R.displayHeight):(a.width=R.width,a.height=R.height),a}this.allocateTextureUnit=Rt,this.resetTextureUnits=U,this.getTextureUnits=tt,this.setTextureUnits=it,this.setTexture2D=ft,this.setTexture2DArray=wt,this.setTexture3D=gt,this.setTextureCube=at,this.rebindTextures=le,this.setupRenderTarget=he,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Tt,this.dispose=k}function Ym(o,t){function e(n,s=Yn){let i;const r=ge.getTransfer(s);if(n===on)return o.UNSIGNED_BYTE;if(n===Zr)return o.UNSIGNED_SHORT_4_4_4_4;if(n===Jr)return o.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return o.BYTE;if(n===Kl)return o.SHORT;if(n===as)return o.UNSIGNED_SHORT;if(n===qr)return o.INT;if(n===yn)return o.UNSIGNED_INT;if(n===rn)return o.FLOAT;if(n===Tn)return o.HALF_FLOAT;if(n===jl)return o.ALPHA;if(n===tc)return o.RGB;if(n===wn)return o.RGBA;if(n===Gn)return o.DEPTH_COMPONENT;if(n===Ln)return o.DEPTH_STENCIL;if(n===Kr)return o.RED;if(n===$r)return o.RED_INTEGER;if(n===li)return o.RG;if(n===Qr)return o.RG_INTEGER;if(n===jr)return o.RGBA_INTEGER;if(n===Js||n===Ks||n===$s||n===Qs)if(r===ye)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(n===Js)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(n===Js)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ar||n===lr||n===cr||n===hr)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(n===ar)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lr)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cr)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hr)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dr||n===fr||n===ur||n===pr||n===mr||n===eo||n===gr)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(n===dr||n===fr)return r===ye?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===ur)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===pr)return i.COMPRESSED_R11_EAC;if(n===mr)return i.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return i.COMPRESSED_RG11_EAC;if(n===gr)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xr||n===vr||n===Mr||n===_r||n===wr||n===Sr||n===br||n===yr||n===Tr||n===Er||n===Ar||n===Rr||n===Pr||n===Cr)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(n===xr)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vr)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mr)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_r)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wr)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sr)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===br)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yr)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tr)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Er)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ar)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rr)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pr)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cr)return r===ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ir||n===Lr||n===Dr)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(n===Ir)return r===ye?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lr)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dr)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ur||n===Nr||n===no||n===Fr)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(n===Ur)return i.COMPRESSED_RED_RGTC1_EXT;if(n===Nr)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fr)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const qm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zm=`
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

}`;class Jm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new uc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new hi({vertexShader:qm,fragmentShader:Zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new v(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Km extends di{constructor(t,e){super();const n=this;let s=null,i=1,r=null,l="local-floor",c=1,a=null,f=null,h=null,u=null,d=null,p=null;const g=typeof XRWebGLBinding<"u",m=new Jm,x={},_=e.getContextAttributes();let w=null,S=null;const A=[],y=[],M=new Dt;let T=null,C=null;const P=new pn;P.viewport=new De;const L=new pn;L.viewport=new De;const F=[P,L],I=new i0;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ft=A[$];return ft===void 0&&(ft=new bo,A[$]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function($){let ft=A[$];return ft===void 0&&(ft=new bo,A[$]=ft),ft.getGripSpace()},this.getHand=function($){let ft=A[$];return ft===void 0&&(ft=new bo,A[$]=ft),ft.getHandSpace()};function H($){const ft=y.indexOf($.inputSource);if(ft===-1)return;const wt=A[ft];wt!==void 0&&(wt.update($.inputSource,$.frame,a||r),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",q);for(let $=0;$<A.length;$++){const ft=y[$];ft!==null&&(y[$]=null,A[$].disconnect(ft))}N=null,k=null,m.reset();for(const $ in x)delete x[$];if(t.setRenderTarget(w),d=null,u=null,h=null,s=null,S=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(M.width,M.height,!1),C!==null){const $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){i=$,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||r},this.setReferenceSpace=function($){a=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",D),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(M),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,gt=null,at=null;_.depth&&(at=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Ln:Gn,gt=_.stencil?Di:yn);const kt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:i};h=this.getBinding(),u=h.createProjectionLayer(kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Sn(u.textureWidth,u.textureHeight,{format:wn,type:on,depthTexture:new Ui(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Sn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),a=null,r=await s.requestReferenceSpace(l),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q($){for(let ft=0;ft<$.removed.length;ft++){const wt=$.removed[ft],gt=y.indexOf(wt);gt>=0&&(y[gt]=null,A[gt].disconnect(wt))}for(let ft=0;ft<$.added.length;ft++){const wt=$.added[ft];let gt=y.indexOf(wt);if(gt===-1){for(let kt=0;kt<A.length;kt++)if(kt>=y.length){y.push(wt),gt=kt;break}else if(y[kt]===null){y[kt]=wt,gt=kt;break}if(gt===-1)break}const at=A[gt];at&&at.connect(wt)}}function G($,ft){ft===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ft.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ft=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),I.near=L.near=P.near=ft,I.far=L.far=P.far=wt,(N!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,k=I.far),I.layers.mask=$.layers.mask|6,P.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;const gt=$.parent,at=I.cameras;G(I,gt);for(let kt=0;kt<at.length;kt++)G(at[kt],gt);I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),U($,I,gt)};function U($,ft,wt){wt===null?$.matrix.copy(ft.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ft.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=kr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return x[$]};let tt=null;function it($,ft){if(f=ft.getViewerPose(a||r),p=ft,f!==null){const wt=f.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let gt=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,gt=!0);for(let ut=0;ut<wt.length;ut++){const nt=wt[ut];let bt=null;if(d!==null)bt=d.getViewport(nt);else{const mt=h.getViewSubImage(u,nt);bt=mt.viewport,ut===0&&(t.setRenderTargetTextures(S,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(S))}let Z=F[ut];Z===void 0&&(Z=new pn,Z.layers.enable(ut),Z.viewport=new De,F[ut]=Z),Z.matrix.fromArray(nt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(nt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(bt.x,bt.y,bt.width,bt.height),ut===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),gt===!0&&I.cameras.push(Z)}const at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const ut=h.getDepthInformation(wt[0]);ut&&ut.isValid&&ut.texture&&m.init(ut,s.renderState)}if(at&&at.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let ut=0;ut<wt.length;ut++){const nt=wt[ut].camera;if(nt){let bt=x[nt];bt||(bt=new uc,x[nt]=bt);const Z=h.getCameraImage(nt);bt.sourceTexture=Z}}}}for(let wt=0;wt<A.length;wt++){const gt=y[wt],at=A[wt];gt!==null&&at!==void 0&&at.update(gt,ft,a||r)}tt&&tt($,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}const Rt=new Ec;Rt.setAnimationLoop(it),this.setAnimationLoop=function($){tt=$},this.dispose=function(){}}}const $m=new Pe,Oc=new ae;Oc.set(-1,0,0,0,1,0,0,0,1);function Qm(o,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Sc(o)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,_,w,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?i(m,x):x.isMeshLambertMaterial?(i(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(i(m,x),h(m,x)):x.isMeshPhongMaterial?(i(m,x),f(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(i(m,x),u(m,x),x.isMeshPhysicalMaterial&&d(m,x,S)):x.isMeshMatcapMaterial?(i(m,x),p(m,x)):x.isMeshDepthMaterial?i(m,x):x.isMeshDistanceMaterial?(i(m,x),g(m,x)):x.isMeshNormalMaterial?i(m,x):x.isLineBasicMaterial?(r(m,x),x.isLineDashedMaterial&&l(m,x)):x.isPointsMaterial?c(m,x,_,w):x.isSpriteMaterial?a(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function i(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===en&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===en&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);const _=t.get(x),w=_.envMap,S=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4($m.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Oc),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function r(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function l(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,_,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function f(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function h(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,_){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===en&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){const _=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jm(o,t,e,n){let s={},i={};function r(_,w){const S=w.program;n.uniformBlockBinding(_,S,s[_.id])}function l(_,w){let S=s[_.id];S===void 0&&(p(_),S=c(_),s[_.id]=S,_.addEventListener("dispose",m));const A=w.program;n.updateUBOMapping(_,A);const y=t.render.frame;i[_.id]!==y&&(a(_),i[_.id]=y)}function c(_){const w=o.createBuffer(),S=_.__size,A=_.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,S,A),o.bindBuffer(o.UNIFORM_BUFFER,null),w}function a(_){const w=s[_.id],S=_.uniforms,A=_.__cache;o.bindBuffer(o.UNIFORM_BUFFER,w);for(let y=0,M=S.length;y<M;y++){const T=S[y];if(Array.isArray(T))for(let C=0,P=T.length;C<P;C++)f(T[C],y,C,A);else f(T,y,0,A)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(_,w,S,A){if(u(_,w,S,A)===!0){const y=_.__offset,M=_.value;if(Array.isArray(M)){let T=0;for(let C=0;C<M.length;C++){const P=M[C],L=g(P,!0);h(P,_.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,_.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,y,_.__data)}}function h(_,w,S){typeof _=="number"||typeof _=="boolean"?w[S]=_:_.isMatrix3?(w[S]=_.elements[0],w[S+1]=_.elements[1],w[S+2]=_.elements[2],w[S+3]=0,w[S+4]=_.elements[3],w[S+5]=_.elements[4],w[S+6]=_.elements[5],w[S+7]=0,w[S+8]=_.elements[6],w[S+9]=_.elements[7],w[S+10]=_.elements[8],w[S+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-S),S):_.toArray(w,S)}function u(_,w,S,A){const y=_.value,M=w+"_"+S;if(Array.isArray(y)){A[M]===void 0&&(A[M]=[]);const T=A[M];let C=!1;for(let P=0;P<y.length;P++)d(y[P],T,P)===!0&&(C=!0);return C}return d(y,A,M)}function d(_,w,S){if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:ArrayBuffer.isView(_)?w[S]=_.slice():w[S]=_.clone(),!0;{const A=w[S];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){const w=_.uniforms;let S=0;const A=16;for(let M=0,T=w.length;M<T;M++){const C=Array.isArray(w[M])?w[M]:[w[M]];for(let P=0,L=C.length;P<L;P++){const F=C[P],I=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(w[M])||Array.isArray(F.value);let k=S;for(let D=0,q=I.length;D<q;D++){const G=I[D],U=g(G,N),tt=S%A,it=tt%U.boundary,Rt=tt+it;S+=it,Rt!==0&&A-Rt<U.storage&&(S+=A-Rt),D===0&&(k=S),S+=U.storage}const H=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new H((S-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}const y=S%A;return y>0&&(S+=A-y),_.__size=S,_.__cache={},this}function g(_,w){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):se("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){const w=_.target;w.removeEventListener("dispose",m),o.deleteBuffer(s[w.id]),delete s[w.id],delete i[w.id]}function x(){for(const _ in s)o.deleteBuffer(s[_]);s={},i={}}return{bind:r,update:l,dispose:x}}const tg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mn=null;function eg(){return Mn===null&&(Mn=new hc(tg,16,16,li,Tn),Mn.name="DFG_LUT",Mn.minFilter=tn,Mn.magFilter=tn,Mn.wrapS=Dn,Mn.wrapT=Dn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}class ng{constructor(t={}){const{canvas:e=Nh(),context:n=null,depth:s=!0,stencil:i=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=on}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=d,m=new Set([jr,Qr,$r]),x=new Set([on,yn,as,Di,Zr,Jr]),_=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const M=[],T=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let L=!1,F=null,I=null,N=null,k=null;this._outputColorSpace=Oe;let H=0,D=0,q=null,G=-1,U=null;const tt=new De,it=new De;let Rt=null;const $=new Jt(0);let ft=0,wt=e.width,gt=e.height,at=1,kt=null,ee=null;const ut=new De(0,0,wt,gt),nt=new De(0,0,wt,gt);let bt=!1;const Z=new cs,mt=new na;let pt=!1,Lt=!1;const At=new Pe,Qt=new X,Ht=new De,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function he(){return q===null?at:1}let B=n;function Ae(E,W){return e.getContext(E,W)}let ie,xe,Tt,be,yt,Ot,R,b,V,ht,lt,Pt,Ct,st,rt,It,Vt,O,J,ot,_t,St,Mt;try{const E={alpha:!0,depth:s,stencil:i,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xr}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),B===null){const W="webgl2";if(B=Ae(W,E),B===null)throw Ae(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(E){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),_e("WebGLRenderer: "+E.message),E}function Gt(){ie=new op(B),ie.init(),_t=new Ym(B,ie),xe=new Zu(B,ie,t,_t),Tt=new Wm(B,ie),xe.reversedDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),I=B.createFramebuffer(),N=B.createFramebuffer(),k=B.createFramebuffer(),be=new lp(B),yt=new Cm,Ot=new Xm(B,ie,Tt,yt,xe,_t,be),R=new sp(P),b=new o0(B),St=new Yu(B,b),V=new rp(B,b,be,St),ht=new hp(B,V,b,St,be),O=new cp(B,xe,Ot),rt=new Ju(yt),lt=new Pm(P,R,ie,xe,St,rt),Pt=new Qm(P,yt),Ct=new Lm,st=new km(ie),Vt=new Xu(P,R,Tt,ht,p,c),It=new Vm(P,ht,xe),Mt=new jm(B,be,xe,Tt),J=new qu(B,ie,be),ot=new ap(B,ie,be),be.programs=lt.programs,P.capabilities=xe,P.extensions=ie,P.properties=yt,P.renderLists=Ct,P.shadowMap=It,P.state=Tt,P.info=be}g!==on&&(C=new fp(g,e.width,e.height,l,s,i));const dt=new Km(P,B);this.xr=dt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(E){E===void 0||E===at||(at=E,this.setSize(wt,gt,!1))},this.getSize=function(E){return E.set(wt,gt)},this.setSize=function(E,W,et=!0){if(dt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,gt=W,e.width=Math.floor(E*at),e.height=Math.floor(W*at),et===!0&&(e.style.width=E+"px",e.style.height=W+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(wt*at,gt*at).floor()},this.setDrawingBufferSize=function(E,W,et){wt=E,gt=W,at=et,e.width=Math.floor(E*et),e.height=Math.floor(W*et),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,W)},this.setEffects=function(E){if(g===on){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let W=0;W<E.length;W++)if(E[W].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,W,et,K){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,W,et,K),Tt.viewport(tt.copy(ut).multiplyScalar(he()).round())},this.getScissor=function(E){return E.copy(nt)},this.setScissor=function(E,W,et,K){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,W,et,K),Tt.scissor(it.copy(nt).multiplyScalar(he()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(E){Tt.setScissorTest(bt=E)},this.setOpaqueSort=function(E){kt=E},this.setTransparentSort=function(E){ee=E},this.getClearColor=function(E){return E.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,et=!0){let K=0;if(E){let Q=!1;if(q!==null){const Ut=q.texture.format;Q=m.has(Ut)}if(Q){const Ut=q.texture.type,Wt=x.has(Ut),Nt=Vt.getClearColor(),zt=Vt.getClearAlpha(),jt=Nt.r,ne=Nt.g,ue=Nt.b;Wt?(_[0]=jt,_[1]=ne,_[2]=ue,_[3]=zt,B.clearBufferuiv(B.COLOR,0,_)):(w[0]=jt,w[1]=ne,w[2]=ue,w[3]=zt,B.clearBufferiv(B.COLOR,0,w))}else K|=B.COLOR_BUFFER_BIT}W&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),C!==null&&C.dispose(),Vt.dispose(),Ct.dispose(),st.dispose(),Ot.dispose(),yt.dispose(),R.dispose(),ht.dispose(),V.dispose(),St.dispose(),Mt.dispose(),lt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",ca),dt.removeEventListener("sessionend",ha),$n.stop()};function te(E){E.preventDefault(),Aa("WebGLRenderer: Context Lost."),L=!0}function qt(){Aa("WebGLRenderer: Context Restored."),L=!1;const E=be.autoReset,W=It.enabled,et=It.autoUpdate,K=It.needsUpdate,Q=It.type;Gt(),be.autoReset=E,It.enabled=W,It.autoUpdate=et,It.needsUpdate=K,It.type=Q}function Ft(E){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function oe(E){const W=E.target;W.removeEventListener("dispose",oe),Ie(W)}function Ie(E){Je(E),yt.remove(E)}function Je(E){const W=yt.get(E).programs;W!==void 0&&(W.forEach(function(et){lt.releaseProgram(et)}),(E.isShaderMaterial||E.isNodeMaterial)&&lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,et,K,Q,Ut){W===null&&(W=re);const Wt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Nt=Yc(E,W,et,K,Q);Tt.setMaterial(K,Wt);let zt=et.index,jt=1;if(K.wireframe===!0){if(zt=V.getWireframeAttribute(et),zt===void 0)return;jt=2}const ne=et.drawRange,ue=et.attributes.position;let Kt=ne.start*jt,de=(ne.start+ne.count)*jt;Ut!==null&&(Kt=Math.max(Kt,Ut.start*jt),de=Math.min(de,(Ut.start+Ut.count)*jt)),zt!==null?(Kt=Math.max(Kt,0),de=Math.min(de,zt.count)):ue!=null&&(Kt=Math.max(Kt,0),de=Math.min(de,ue.count));const Ne=de-Kt;if(Ne<0||Ne===1/0)return;St.setup(Q,K,Nt,et,zt);let Ce,Re=J;if(zt!==null&&(Ce=b.get(zt),Re=ot,Re.setIndex(Ce)),Q.isMesh)K.wireframe===!0?(Tt.setLineWidth(K.wireframeLinewidth*he()),Re.setMode(B.LINES)):Re.setMode(B.TRIANGLES);else if(Q.isLine){let Ve=K.linewidth;Ve===void 0&&(Ve=1),Tt.setLineWidth(Ve*he()),Q.isLineSegments?Re.setMode(B.LINES):Q.isLineLoop?Re.setMode(B.LINE_LOOP):Re.setMode(B.LINE_STRIP)}else Q.isPoints?Re.setMode(B.POINTS):Q.isSprite&&Re.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Re.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Ve=Q._multiDrawStarts,Xt=Q._multiDrawCounts,Ke=Q._multiDrawCount,we=zt?b.get(zt).bytesPerElement:1,Qn=yt.get(K).currentProgram.getUniforms();for(let We=0;We<Ke;We++)Qn.setValue(B,"_gl_DrawID",We),Re.render(Ve[We]/we,Xt[We])}else if(Q.isInstancedMesh)Re.renderInstances(Kt,Ne,Q.count);else if(et.isInstancedBufferGeometry){const Ve=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Xt=Math.min(et.instanceCount,Ve);Re.renderInstances(Kt,Ne,Xt)}else Re.render(Kt,Ne)};function Hi(E,W,et,K){F!==null&&E.isNodeMaterial&&F.setObject(K,E),pt===!0&&rt.setState(E,et,!1),E.transparent===!0&&E.side===Te&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Vi(E,W,K),E.side=ri,E.needsUpdate=!0,Vi(E,W,K),E.side=Te):Vi(E,W,K)}this.compile=function(E,W,et=null){et===null&&(et=E),F!==null&&F.renderStart(E,W,et),y=st.get(et),y.init(W),T.push(y),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),E!==et&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights(),F!==null&&F.updateLights(y.state.lightsArray),Lt=this.localClippingEnabled,pt=rt.init(this.clippingPlanes,Lt),pt===!0&&rt.setGlobalState(this.clippingPlanes,W),F!==null&&It.render(y.state.shadowsArray,et,W);const K=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ut=Q.material;if(Ut)if(Array.isArray(Ut))for(let Wt=0;Wt<Ut.length;Wt++){const Nt=Ut[Wt];Hi(Nt,et,W,Q),K.add(Nt)}else Hi(Ut,et,W,Q),K.add(Ut)}),y=T.pop(),F!==null&&F.renderEnd(),K},this.compileAsync=function(E,W,et=null){const K=this.compile(E,W,et);return new Promise(Q=>{function Ut(){if(K.forEach(function(Wt){const zt=yt.get(Wt).currentProgram;(zt===void 0||zt.isReady())&&K.delete(Wt)}),K.size===0){Q(E);return}setTimeout(Ut,10)}ie.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let ui=null;function ms(E){ui&&ui(E)}function ca(){$n.stop()}function ha(){$n.start()}const $n=new Ec;$n.setAnimationLoop(ms),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(E){ui=E,dt.setAnimationLoop(E),E===null?$n.stop():$n.start()},dt.addEventListener("sessionstart",ca),dt.addEventListener("sessionend",ha),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(E,W);const et=dt.enabled===!0&&dt.isPresenting===!0,K=C!==null&&(q===null||et)&&C.begin(P,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(W),W=dt.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,W,q),y=st.get(E,T.length),y.init(W),y.state.textureUnits=Ot.getTextureUnits(),T.push(y),At.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?mt.setFromArrayCamera(W):Z.setFromProjectionMatrix(At,mn,W.reversedDepth),Lt=this.localClippingEnabled,pt=rt.init(this.clippingPlanes,Lt),A=Ct.get(E,M.length),A.init(),M.push(A),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){const Wt=P.xr.getDepthSensingMesh();Wt!==null&&ho(Wt,W,-1/0,P.sortObjects)}ho(E,W,0,P.sortObjects),A.finish(),F!==null&&F.updateLights(y.state.lightsArray),P.sortObjects===!0&&A.sort(kt,ee),le=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,le&&Vt.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),pt===!0&&rt.beginShadows();const Q=y.state.shadowsArray;if(It.render(Q,E,W),pt===!0&&rt.endShadows(),(K&&C.hasRenderPass())===!1){const Wt=A.opaque,Nt=A.transmissive;if(y.setupLights(),W.isArrayCamera){const zt=W.cameras;if(Nt.length>0)for(let jt=0,ne=zt.length;jt<ne;jt++){const ue=zt[jt];fa(Wt,Nt,E,ue)}le&&Vt.render(E);for(let jt=0,ne=zt.length;jt<ne;jt++){const ue=zt[jt];da(A,E,ue,ue.viewport)}}else Nt.length>0&&fa(Wt,Nt,E,W),le&&Vt.render(E),da(A,E,W)}q!==null&&D===0&&(Ot.updateMultisampleRenderTarget(q),Ot.updateRenderTargetMipmap(q)),K&&C.end(P),E.isScene===!0&&E.onAfterRender(P,E,W),St.resetDefaultState(),G=-1,U=null,T.pop(),T.length>0?(y=T[T.length-1],Ot.setTextureUnits(y.state.textureUnits),pt===!0&&rt.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,M.pop(),M.length>0?A=M[M.length-1]:A=null,F!==null&&F.renderEnd()};function ho(E,W,et,K){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)et=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){const Wt=W.isArrayCamera?mt:Z;if(!E.frustumCulled||E.intersectsFrustum(Wt)){K&&Ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);const Nt=ht.update(E),zt=E.material;zt.visible&&A.push(E,Nt,zt,et,Ht.z,null,W)}}else if(E.isMesh||E.isLine||E.isPoints){const Wt=W.isArrayCamera?mt:Z;if(!E.frustumCulled||E.intersectsFrustum(Wt)){const Nt=ht.update(E),zt=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ht.copy(E.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Ht.copy(Nt.boundingSphere.center)),Ht.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(zt)){const jt=Nt.groups;for(let ne=0,ue=jt.length;ne<ue;ne++){const Kt=jt[ne],de=zt[Kt.materialIndex];de&&de.visible&&A.push(E,Nt,de,et,Ht.z,Kt,W)}}else zt.visible&&A.push(E,Nt,zt,et,Ht.z,null,W)}}}const Ut=E.children;for(let Wt=0,Nt=Ut.length;Wt<Nt;Wt++)ho(Ut[Wt],W,et,K)}function da(E,W,et,K){const{opaque:Q,transmissive:Ut,transparent:Wt}=E;y.setupLightsView(et),pt===!0&&rt.setGlobalState(P.clippingPlanes,et),K&&Tt.viewport(tt.copy(K)),Q.length>0&&gs(Q,W,et),Ut.length>0&&gs(Ut,W,et),Wt.length>0&&gs(Wt,W,et),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function fa(E,W,et,K){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){const Kt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new Sn(1,1,{generateMipmaps:!0,type:Kt?Tn:on,minFilter:Li,samples:Math.max(4,xe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}const Ut=y.state.transmissionRenderTarget[K.id],Wt=K.viewport||tt;Ut.setSize(Wt.z*P.transmissionResolutionScale,Wt.w*P.transmissionResolutionScale);const Nt=P.getRenderTarget(),zt=P.getActiveCubeFace(),jt=P.getActiveMipmapLevel();P.setRenderTarget(Ut),P.getClearColor($),ft=P.getClearAlpha(),ft<1&&P.setClearColor(16777215,.5),P.clear(),le&&Vt.render(et);const ne=P.toneMapping;P.toneMapping=Fn;const ue=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),pt===!0&&rt.setGlobalState(P.clippingPlanes,K),gs(E,et,K),Ot.updateMultisampleRenderTarget(Ut),Ot.updateRenderTargetMipmap(Ut),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let de=0,Ne=W.length;de<Ne;de++){const Ce=W[de],{object:Re,geometry:Ve,material:Xt,group:Ke}=Ce;if(Xt.side===Te&&Re.layers.test(K.layers)){const we=Xt.side;Xt.side=en,Xt.needsUpdate=!0,ua(Re,et,K,Ve,Xt,Ke),Xt.side=we,Xt.needsUpdate=!0,Kt=!0}}Kt===!0&&(Ot.updateMultisampleRenderTarget(Ut),Ot.updateRenderTargetMipmap(Ut))}P.setRenderTarget(Nt,zt,jt),P.setClearColor($,ft),ue!==void 0&&(K.viewport=ue),P.toneMapping=ne}function gs(E,W,et){const K=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,Ut=E.length;Q<Ut;Q++){const Wt=E[Q],{object:Nt,geometry:zt,group:jt}=Wt;let ne=Wt.material;ne.allowOverride===!0&&K!==null&&(ne=K),Nt.layers.test(et.layers)&&ua(Nt,W,et,zt,ne,jt)}}function ua(E,W,et,K,Q,Ut){F!==null&&Q.isNodeMaterial&&F.setObject(E,Q),E.onBeforeRender(P,W,et,K,Q,Ut),E.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(P,W,et,K,E,Ut),Q.transparent===!0&&Q.side===Te&&Q.forceSinglePass===!1?(Q.side=en,Q.needsUpdate=!0,P.renderBufferDirect(et,W,K,Q,E,Ut),Q.side=ri,Q.needsUpdate=!0,P.renderBufferDirect(et,W,K,Q,E,Ut),Q.side=Te):P.renderBufferDirect(et,W,K,Q,E,Ut),E.onAfterRender(P,W,et,K,Q,Ut)}function pa(E){let W=0;for(const et of E)et.texture!==null&&W++;return W}function Vi(E,W,et){W.isScene!==!0&&(W=re);const K=yt.get(E),Q=y.state.lights,Ut=y.state.shadowsArray,Wt=Q.state.version,Nt=lt.getParameters(E,Q.state,Ut,W,et,y.state.lightProbeGridArray),zt=lt.getProgramCacheKey(Nt);let jt=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;const ne=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=R.get(E.envMap||K.environment,ne),K.envMapRotation=K.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,jt===void 0&&(E.addEventListener("dispose",oe),jt=new Map,K.programs=jt,K.programVariants=new Map);let ue=jt.get(zt);if(ue!==void 0){if(K.currentProgram===ue&&K.lightsStateVersion===Wt)return ga(E,Nt),ue}else Nt.uniforms=lt.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,et,Nt),E.onBeforeCompile(Nt,P),ue=lt.acquireProgram(Nt,zt),jt.set(zt,ue),K.uniforms=Nt.uniforms;const Kt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Kt.clippingPlanes=rt.uniform),ga(E,Nt),K.needsLights=Zc(E),K.lightsStateVersion=Wt,K.needsLights&&(Kt.ambientLightColor.value=Q.state.ambient,Kt.sunLights.value=Q.state.sun,Kt.sunLightShadows.value=Q.state.sunShadow,Kt.directionalLights.value=Q.state.directional,Kt.directionalLightShadows.value=Q.state.directionalShadow,Kt.spotLights.value=Q.state.spot,Kt.spotLightShadows.value=Q.state.spotShadow,Kt.rectAreaLights.value=Q.state.rectArea,Kt.ltc_1.value=Q.state.rectAreaLTC1,Kt.ltc_2.value=Q.state.rectAreaLTC2,Kt.pointLights.value=Q.state.point,Kt.pointLightShadows.value=Q.state.pointShadow,Kt.hemisphereLights.value=Q.state.hemi,Kt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Kt.sunShadowCascade.value=Q.state.sunShadowCascade,Kt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Kt.spotLightMatrix.value=Q.state.spotLightMatrix,Kt.spotLightMap.value=Q.state.spotLightMap,Kt.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=pa(y.state.lightProbeGridArray),K.currentProgram=ue,K.uniformsList=null,ue}function Xc(E,W,et,K,Q){const Ut=yt.get(E),Wt=Ut.currentProgram.id+","+K+","+Q;let Nt=Ut.programVariants.get(Wt);return Nt===void 0?(Nt=Vi(E,W,et),Ut.programVariants.set(Wt,Nt)):(Ut.currentProgram=Nt,Ut.uniformsList=null,Ut.outputColorSpace=K,Ut.toneMapping=Q),Nt}function ma(E){if(E.uniformsList===null){const W=E.currentProgram.getUniforms();E.uniformsList=js.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function ga(E,W){const et=yt.get(E);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function Yc(E,W,et,K,Q){W.isScene!==!0&&(W=re),Ot.resetTextureUnits();const Ut=W.fog,Wt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,Nt=q===null?P.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ge.workingColorSpace,zt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,jt=R.get(K.envMap||Wt,zt),ne=K.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ue=!!et.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Kt=!!et.morphAttributes.position,de=!!et.morphAttributes.normal,Ne=!!et.morphAttributes.color;let Ce=Fn;K.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ce=P.toneMapping);const Re=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ve=Re!==void 0?Re.length:0,Xt=yt.get(K),Ke=y.state.lights;if(pt===!0&&(Lt===!0||E!==U)){const Le=E===U&&K.id===G;rt.setState(K,E,Le)}let we=!1,Qn=!1;K.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Ke.state.version||Q.isBatchedMesh&&Xt.batching===!1||!Q.isBatchedMesh&&Xt.batching===!0||Q.isBatchedMesh&&Xt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xt.instancing===!1||!Q.isInstancedMesh&&Xt.instancing===!0||Q.isSkinnedMesh&&Xt.skinning===!1||!Q.isSkinnedMesh&&Xt.skinning===!0||Q.isInstancedMesh&&Xt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xt.instancingMorph===!1&&Q.morphTexture!==null||Xt.envMap!==jt||K.fog===!0&&Xt.fog!==Ut||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==rt.numPlanes||Xt.numIntersection!==rt.numIntersection)||Xt.vertexAlphas!==ne||Xt.vertexTangents!==ue||Xt.morphTargets!==Kt||Xt.morphNormals!==de||Xt.morphColors!==Ne||Xt.morphTargetsCount!==Ve||Xt.numLightProbeGrids!==pa(y.state.lightProbeGridArray)?we=!0:(Xt.outputColorSpace!==Nt||Xt.toneMapping!==Ce)&&(Qn=!0):(we=!0,Xt.__version=K.version);let We=Xt.currentProgram;(we===!0||Qn===!0)&&(We=Qn===!0?Xc(K,W,Q,Nt,Ce):Vi(K,W,Q),F&&K.isNodeMaterial&&F.onUpdateProgram(K,We,Xt));let xs=!1,Bn=!1,jn=!1;const ve=We.getUniforms(),He=Xt.uniforms;if(Tt.useProgram(We.program)&&(xs=!0,Bn=!0,jn=!0),K.id!==G&&(G=K.id,Bn=!0),xs||U!==E){Tt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ve.setValue(B,"projectionMatrix",E.projectionMatrix),ve.setValue(B,"viewMatrix",E.matrixWorldInverse);const Ge=ve.map.cameraPosition;Ge!==void 0&&Ge.setValue(B,Qt.setFromMatrixPosition(E.matrixWorld)),xe.logarithmicDepthBuffer&&ve.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ve.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),U!==E&&(U=E,Bn=!0,jn=!0)}if(Xt.needsLights&&(Ke.state.sunShadowMap.length>0&&ve.setValue(B,"sunShadowMap",Ke.state.sunShadowMap,Ot),Ke.state.directionalShadowMap.length>0&&ve.setValue(B,"directionalShadowMap",Ke.state.directionalShadowMap,Ot),Ke.state.spotShadowMap.length>0&&ve.setValue(B,"spotShadowMap",Ke.state.spotShadowMap,Ot),Ke.state.pointShadowMap.length>0&&ve.setValue(B,"pointShadowMap",Ke.state.pointShadowMap,Ot)),Q.isSkinnedMesh){ve.setOptional(B,Q,"bindMatrix"),ve.setOptional(B,Q,"bindMatrixInverse");const Le=Q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ve.setValue(B,"boneTexture",Le.boneTexture,Ot))}Q.isBatchedMesh&&(ve.setOptional(B,Q,"batchingTexture"),ve.setValue(B,"batchingTexture",Q._matricesTexture,Ot),ve.setOptional(B,Q,"batchingIdTexture"),ve.setValue(B,"batchingIdTexture",Q._indirectTexture,Ot),ve.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ve.setValue(B,"batchingColorTexture",Q._colorsTexture,Ot));const cn=et.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&O.update(Q,et,We),(Bn||Xt.receiveShadow!==Q.receiveShadow)&&(Xt.receiveShadow=Q.receiveShadow,ve.setValue(B,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(He.envMapIntensity.value=W.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=eg()),Bn){if(ve.setValue(B,"toneMappingExposure",P.toneMappingExposure),Xt.needsLights&&qc(He,jn),Ut&&K.fog===!0&&Pt.refreshFogUniforms(He,Ut),Pt.refreshMaterialUniforms(He,K,at,gt,y.state.transmissionRenderTarget[E.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){const Le=S;let Ge=0;for(const gn of y.state.lightProbeGridArray)gn.texture!==null&&(Le.textures[Ge]=gn.texture,Le.min[Ge]=gn.boundingBox.min,Le.max[Ge]=gn.boundingBox.max,Le.resolution[Ge]=gn.resolution,Le.intensity[Ge]=gn.intensity,Ge++);for(const gn in Le)Le[gn].length=Ge;He.probesSH.value=Le.textures,He.probesMin.value=Le.min,He.probesMax.value=Le.max,He.probesResolution.value=Le.resolution,He.probesIntensity.value=Le.intensity}js.upload(B,ma(Xt),He,Ot)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(js.upload(B,ma(Xt),He,Ot),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ve.setValue(B,"center",Q.center),ve.setValue(B,"modelViewMatrix",Q.modelViewMatrix),ve.setValue(B,"normalMatrix",Q.normalMatrix),ve.setValue(B,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){const Le=K.uniformsGroups;for(let Ge=0,gn=Le.length;Ge<gn;Ge++){const va=Le[Ge];Mt.update(va,We),Mt.bind(va,We)}}return We}function qc(E,W){E.ambientLightColor.needsUpdate=W,E.sunLights.needsUpdate=W,E.sunLightShadows.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function Zc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,W,et){const K=yt.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),yt.get(E.texture).__webglTexture=W,yt.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:et,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){const et=yt.get(E);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,et=0){q=E,H=W,D=et;let K=null,Q=!1,Ut=!1;if(E){const Nt=yt.get(E);if(Nt.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(B.FRAMEBUFFER,Nt.__webglFramebuffer),tt.copy(E.viewport),it.copy(E.scissor),Rt=E.scissorTest,Tt.viewport(tt),Tt.scissor(it),Tt.setScissorTest(Rt),G=-1;return}else if(Nt.__webglFramebuffer===void 0)Ot.setupRenderTarget(E);else if(Nt.__hasExternalTextures)Ot.rebindTextures(E,yt.get(E.texture).__webglTexture,yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ne=E.depthTexture;if(Nt.__boundDepthTexture!==ne){if(ne!==null&&yt.has(ne)&&(E.width!==ne.image.width||E.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(E)}}const zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ut=!0);const jt=yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(jt[W])?K=jt[W][et]:K=jt[W],Q=!0):E.samples>0&&Ot.useMultisampledRTT(E)===!1?K=yt.get(E).__webglMultisampledFramebuffer:Array.isArray(jt)?K=jt[et]:K=jt,tt.copy(E.viewport),it.copy(E.scissor),Rt=E.scissorTest}else tt.copy(ut).multiplyScalar(at).round(),it.copy(nt).multiplyScalar(at).round(),Rt=bt;if(et!==0&&(K=I),Tt.bindFramebuffer(B.FRAMEBUFFER,K)&&Tt.drawBuffers(E,K),Tt.viewport(tt),Tt.scissor(it),Tt.setScissorTest(Rt),Q){const Nt=yt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Nt.__webglTexture,et)}else if(Ut){const Nt=W;for(let zt=0;zt<E.textures.length;zt++){const jt=yt.get(E.textures[zt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+zt,jt.__webglTexture,et,Nt)}}else if(E!==null&&et!==0){const Nt=yt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,et)}G=-1};function xa(E){const W=yt.get(E);return(W.__readFormat!==E.format||W.__readType!==E.type)&&(W.__readFormat=E.format,W.__readType=E.type,W.__formatReadable=xe.textureFormatReadable(E.format),W.__typeReadable=xe.textureTypeReadable(E.type)),W}this.readRenderTargetPixels=function(E,W,et,K,Q,Ut,Wt,Nt=0){if(!(E&&E.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Wt!==void 0&&(zt=zt[Wt]),Array.isArray(zt)&&(zt=zt[0]),zt){const jt=Tt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,zt);try{const ne=E.textures[Nt],ue=ne.format,Kt=ne.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Nt);const de=xa(ne);if(de.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-K&&et>=0&&et<=E.height-Q&&B.readPixels(W,et,K,Q,_t.convert(ue),_t.convert(Kt),Ut)}finally{Tt.bindFramebuffer(B.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(E,W,et,K,Q,Ut,Wt,Nt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Wt!==void 0&&(zt=zt[Wt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(W>=0&&W<=E.width-K&&et>=0&&et<=E.height-Q){const jt=Tt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,zt);const ne=E.textures[Nt],ue=ne.format,Kt=ne.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Nt);const de=xa(ne);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ne),B.bufferData(B.PIXEL_PACK_BUFFER,Ut.byteLength,B.STREAM_READ),B.readPixels(W,et,K,Q,_t.convert(ue),_t.convert(Kt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(B.READ_FRAMEBUFFER,jt);const Ce=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Fh(B,Ce,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ne),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ut),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ne),B.deleteSync(Ce),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,W=null,et=0){const K=Math.pow(2,-et),Q=Math.floor(E.image.width*K),Ut=Math.floor(E.image.height*K),Wt=W!==null?W.x:0,Nt=W!==null?W.y:0;Ot.setTexture2D(E,0),Tt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,et,0,0,Wt,Nt,Q,Ut),Tt.unbindTexture()},this.copyTextureToTexture=function(E,W,et=null,K=null,Q=0,Ut=0){let Wt,Nt,zt,jt,ne,ue,Kt,de,Ne;const Ce=E.isCompressedTexture?E.mipmaps[Ut]:E.image;if(et!==null)Wt=et.max.x-et.min.x,Nt=et.max.y-et.min.y,zt=et.isBox3?et.max.z-et.min.z:1,jt=et.min.x,ne=et.min.y,ue=et.isBox3?et.min.z:0;else{const ve=Math.pow(2,-Q);Wt=Math.floor(E.width*ve),Nt=Math.floor(E.height*ve),E.isDataArrayTexture?zt=Ce.depth:E.isData3DTexture?zt=Math.floor(Ce.depth*ve):zt=1,jt=0,ne=0,ue=0}K!==null?(Kt=K.x,de=K.y,Ne=K.z):(Kt=0,de=0,Ne=0);const Re=_t.convert(W.format),Ve=_t.convert(W.type);let Xt;W.isData3DTexture?(Ot.setTexture3D(W,0),Xt=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ot.setTexture2DArray(W,0),Xt=B.TEXTURE_2D_ARRAY):(Ot.setTexture2D(W,0),Xt=B.TEXTURE_2D),Tt.activeTexture(B.TEXTURE0),Tt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),Tt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Tt.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);const Ke=Tt.getParameter(B.UNPACK_ROW_LENGTH),we=Tt.getParameter(B.UNPACK_IMAGE_HEIGHT),Qn=Tt.getParameter(B.UNPACK_SKIP_PIXELS),We=Tt.getParameter(B.UNPACK_SKIP_ROWS),xs=Tt.getParameter(B.UNPACK_SKIP_IMAGES);Tt.pixelStorei(B.UNPACK_ROW_LENGTH,Ce.width),Tt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce.height),Tt.pixelStorei(B.UNPACK_SKIP_PIXELS,jt),Tt.pixelStorei(B.UNPACK_SKIP_ROWS,ne),Tt.pixelStorei(B.UNPACK_SKIP_IMAGES,ue);const Bn=E.isDataArrayTexture||E.isData3DTexture,jn=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){const ve=yt.get(E),He=yt.get(W),cn=yt.get(ve.__renderTarget),Le=yt.get(He.__renderTarget);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,cn.__webglFramebuffer),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ge=0;Ge<zt;Ge++)Bn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yt.get(E).__webglTexture,Q,ue+Ge),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yt.get(W).__webglTexture,Ut,Ne+Ge)),B.blitFramebuffer(jt,ne,jt+Wt,ne+Nt,Kt,de,Kt+Wt,de+Nt,B.DEPTH_BUFFER_BIT,B.NEAREST);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||yt.has(E)){const ve=yt.get(E),He=yt.get(W);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,N),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let cn=0;cn<zt;cn++)Bn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.__webglTexture,Q,ue+cn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,Q),jn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.__webglTexture,Ut,Ne+cn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,He.__webglTexture,Ut),Q!==0?B.blitFramebuffer(jt,ne,jt+Wt,ne+Nt,Kt,de,Kt+Wt,de+Nt,B.COLOR_BUFFER_BIT,B.NEAREST):jn?B.copyTexSubImage3D(Xt,Ut,Kt,de,Ne+cn,jt,ne,Wt,Nt):B.copyTexSubImage2D(Xt,Ut,Kt,de,jt,ne,Wt,Nt);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else jn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Xt,Ut,Kt,de,Ne,Wt,Nt,zt,Re,Ve,Ce.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Xt,Ut,Kt,de,Ne,Ce.width,Ce.height,zt,Re,Ce.data):B.texSubImage3D(Xt,Ut,Kt,de,Ne,Wt,Nt,zt,Re,Ve,Ce):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ut,Kt,de,Wt,Nt,Re,Ve,Ce.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ut,Kt,de,Ce.width,Ce.height,Re,Ce.data):B.texSubImage2D(B.TEXTURE_2D,Ut,Kt,de,Wt,Nt,Re,Ve,Ce);Tt.pixelStorei(B.UNPACK_ROW_LENGTH,Ke),Tt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we),Tt.pixelStorei(B.UNPACK_SKIP_PIXELS,Qn),Tt.pixelStorei(B.UNPACK_SKIP_ROWS,We),Tt.pixelStorei(B.UNPACK_SKIP_IMAGES,xs),Ut===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&B.generateMipmap(Xt),Tt.unbindTexture()},this.initRenderTarget=function(E){yt.get(E).__webglFramebuffer===void 0&&Ot.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ot.setTextureCube(E,0):E.isData3DTexture?Ot.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ot.setTexture2DArray(E,0):Ot.setTexture2D(E,0),Tt.unbindTexture()},this.resetState=function(){H=0,D=0,q=null,Tt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}const $i=new X;function ln(o,t,e,n,s,i){const r=2*Math.PI*s/4,l=Math.max(i-2*s,0),c=Math.PI/4;$i.copy(t),$i[n]=0,$i.normalize();const a=.5*r/(r+l),f=1-$i.angleTo(o)/c;return Math.sign($i[e])===1?f*a:l/(r+l)+a+a*(1-f)}class j extends Zt{constructor(t=1,e=1,n=1,s=2,i=.1){const r=s*2+1;if(i=Math.min(t/2,e/2,n/2,i),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:i},r===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new X,a=new X,f=new X(t,e,n).divideScalar(2).subScalar(i),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new X,m=.5/r;for(let x=0,_=0;x<h.length;x+=3,_+=2)switch(c.fromArray(h,x),a.copy(c),a.x-=Math.sign(a.x)*m,a.y-=Math.sign(a.y)*m,a.z-=Math.sign(a.z)*m,a.normalize(),h[x+0]=f.x*Math.sign(c.x)+a.x*i,h[x+1]=f.y*Math.sign(c.y)+a.y*i,h[x+2]=f.z*Math.sign(c.z)+a.z*i,u[x+0]=a.x,u[x+1]=a.y,u[x+2]=a.z,Math.floor(x/p)){case 0:g.set(1,0,0),d[_+0]=ln(g,a,"z","y",i,n),d[_+1]=1-ln(g,a,"y","z",i,e);break;case 1:g.set(-1,0,0),d[_+0]=1-ln(g,a,"z","y",i,n),d[_+1]=1-ln(g,a,"y","z",i,e);break;case 2:g.set(0,1,0),d[_+0]=1-ln(g,a,"x","z",i,t),d[_+1]=ln(g,a,"z","x",i,n);break;case 3:g.set(0,-1,0),d[_+0]=1-ln(g,a,"x","z",i,t),d[_+1]=1-ln(g,a,"z","x",i,n);break;case 4:g.set(0,0,1),d[_+0]=1-ln(g,a,"x","y",i,t),d[_+1]=1-ln(g,a,"y","x",i,e);break;case 5:g.set(0,0,-1),d[_+0]=ln(g,a,"x","y",i,t),d[_+1]=1-ln(g,a,"y","x",i,e);break}}static fromJSON(t){return new j(t.width,t.height,t.depth,t.segments,t.radius)}}function kc(o,t=!1){const e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),s=new Set(Object.keys(o[0].morphAttributes)),i={},r={},l=o[0].morphTargetsRelative,c=new Ze;c.morphTargetsRelative=l;let a=0;for(let f=0;f<o.length;++f){const h=o[f];let u=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;i[p]===void 0&&(i[p]=[]),i[p].push(h.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==o[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(a,p,f),a+=p}}if(e){let f=0;const h=[];for(let u=0;u<o.length;++u){const d=o[u].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+f);f+=o[u].attributes.position.count}c.setIndex(h)}for(const f in i){const h=Pl(i[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in r){const h=r[f][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<h;++u){const d=[];for(let g=0;g<r[f].length;++g)d.push(r[f][g][u]);const p=Pl(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}}return c}function Pl(o){let t,e,n,s=-1,i=0;for(let a=0;a<o.length;++a){const f=o[a];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=f.isInterleavedBufferAttribute?rn:f.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=f.count*e}const r=new t(i),l=new kn(r,e,n);let c=0;for(let a=0;a<o.length;++a){const f=o[a];if(f.isInterleavedBufferAttribute){const h=c/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){const g=f.getComponent(u,p);l.setComponent(u+h,p,g)}}else r.set(f.array,c);c+=f.count*e}return s!==void 0&&(l.gpuType=s),l}const ig=new Float64Array(1);new Int32Array(ig.buffer);function Gc(o){let t=o.geometry.clone();if(t.index){const e=t.toNonIndexed();t.dispose(),t=e}for(const e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&t.deleteAttribute(e);return t.getAttribute("normal")||t.computeVertexNormals(),t.applyMatrix4(o.matrixWorld),t}function Se(o){o.updateMatrixWorld(!0);const t=[],e=new Jt("#ffffff");if(o.traverse(s=>{if(!(s instanceof v)||!s.visible)return;const i=Gc(s),l=s.material?.color??e,c=i.getAttribute("position").count,a=new Float32Array(c*3);for(let f=0;f<c;f++)a[f*3]=l.r,a[f*3+1]=l.g,a[f*3+2]=l.b;i.setAttribute("color",new Me(a,3)),t.push(i)}),t.length===0)throw new Error("mergeColoredMeshes: keine sichtbaren Meshes gefunden");const n=kc(t,!1);for(const s of t)s.dispose();if(!n)throw new Error("mergeColoredMeshes: mergeGeometries fehlgeschlagen");return n}function Wr(o){o.updateMatrixWorld(!0);const t=[];if(o.traverse(n=>{n instanceof v&&n.visible&&t.push(Gc(n))}),t.length===0)throw new Error("mergeSingleColorMeshes: keine sichtbaren Meshes gefunden");const e=kc(t,!1);for(const n of t)n.dispose();if(!e)throw new Error("mergeSingleColorMeshes: mergeGeometries fehlgeschlagen");return e}const Y=xt.render3d.worldScale;function bn(o){return-o}function Bc(o,t){return t<=0?0:1-Math.exp(-Math.max(0,o)*t)}class pe{value;velocity=0;target;stiffness;damping;constructor(t,e=140,n=16){this.value=t,this.target=t,this.stiffness=e,this.damping=n}reset(t){this.value=t,this.target=t,this.velocity=0}impulse(t){this.velocity+=t}step(t){if(!Number.isFinite(t)||t<=0)return this.value;const e=Math.min(.1,t),n=1/120,s=Math.max(1,Math.ceil(e/n)),i=e/s;for(let r=0;r<s;r++){const l=-this.stiffness*(this.value-this.target)-this.damping*this.velocity;this.velocity+=l*i,this.value+=this.velocity*i}return(!Number.isFinite(this.value)||!Number.isFinite(this.velocity))&&this.reset(this.target),this.value}}class Wo{group=new vt;disposables=[];baseCanvas;liveCanvas;liveCtx;sandTex;texScale;roomWGame;roomHGame;themeId;lastX=-9999;lastY=-9999;lastUploadSec=-1;dirtyTrail=!1;foamMesh;dockProgressRing;dockFlapPivot;dockGlowMat;cabinetHighlightMat;cabinetMesh;dockRingGeo;lastDockProgress=-1;flapAngle=0;constructor(t,e){const n=t.width*Y,s=t.height*Y;this.roomWGame=t.width,this.roomHGame=t.height,this.themeId=t.themeId;const i=xt.render3d.palette,r=U=>(this.disposables.push(U),U),l=[],c=U=>(l.push(U),U);this.texScale=512/Math.max(t.width,t.height);const a=Math.max(1,Math.round(t.width*this.texScale)),f=Math.max(1,Math.round(t.height*this.texScale));this.baseCanvas=document.createElement("canvas"),this.baseCanvas.width=a,this.baseCanvas.height=f;const h=this.baseCanvas.getContext("2d");h.fillStyle=t.floorBase,h.fillRect(0,0,a,f),h.fillStyle="rgba(255, 250, 230, 0.22)";for(let U=20;U<f;U+=36)h.fillRect(0,U,a,8);this.drawNonSandSurface(h),this.liveCanvas=document.createElement("canvas"),this.liveCanvas.width=a,this.liveCanvas.height=f,this.liveCtx=this.liveCanvas.getContext("2d"),this.liveCtx.drawImage(this.baseCanvas,0,0),this.sandTex=r(new Kn(this.liveCanvas)),this.sandTex.colorSpace=Oe;const u=new v(r(new Qe(n,s)),r(new z({map:this.sandTex,roughness:.94,metalness:0})));u.rotation.x=-Math.PI*.5,u.position.set(n*.5,0,s*.5),u.receiveShadow=!0,this.group.add(u);const d=new v(r(new Qe(n+18,8)),r(new z({color:t.themeId==="hafen"?"#256180":i.seaBlue,roughness:.3})));d.rotation.x=-Math.PI*.5,d.position.set(n*.5,-.04,-4.1),this.group.add(d),this.foamMesh=new v(r(new Qe(n+12,.45)),r(new $t({color:i.seaFoam,transparent:!0,opacity:.85}))),this.foamMesh.rotation.x=-Math.PI*.5,this.foamMesh.position.set(n*.5,-.01,-.2),this.group.add(this.foamMesh);const p=new vt,g=c(new z({color:"#b08968"})),m=c(new z({color:"#d9c39b"})),x=c(new z({color:"#5c9c4a"}));for(let U=.4;U<s;U+=1.6)for(const tt of[-.22,n+.22]){const it=new v(c(new ct(.11,.13,.9,8)),g);it.position.set(tt,.45,U),p.add(it)}for(const U of[-.22,n+.22]){const tt=new v(c(new Zt(.06,.06,s)),m);tt.position.set(U,.68,s*.5),p.add(tt)}if(t.themeId==="sandstrand"){const U=new v(c(new me(.32,.11,8,14)),c(new z({color:"#e63946"})));U.position.set(n+.26,.72,s*.35),p.add(U)}else if(t.themeId==="promenade"){const U=new v(c(new j(2,1.3,.9,2,.06)),c(new z({color:"#f8fafc"})));U.position.set(n*.24,.65,-.75),p.add(U);const tt=new v(c(new j(2.2,.24,1.15,2,.05)),c(new z({color:"#e63946"})));tt.position.set(n*.24,1.36,-.68),p.add(tt)}else if(t.themeId==="duenen")for(const U of[n*.15,n*.4,n*.7,n*.88]){const tt=new v(c(new Et(.55,8,6)),x);tt.scale.set(1.2,.9,.7),tt.position.set(U,.38,-.6),p.add(tt)}else if(t.themeId==="hafen"){for(const tt of[n*.2,n*.5,n*.8]){const it=new v(c(new ct(.24,.3,.72,10)),c(new z({color:"#495057"})));it.position.set(tt,.36,-.45),p.add(it)}const U=new v(c(new Et(.45,10,8)),c(new z({color:"#e63946"})));U.position.set(n*.78,.25,-1.55),p.add(U)}else if(t.themeId==="piratenbucht"){const U=c(new z({color:"#6c757d"}));for(const[Rt,$,ft]of[[n*.16,-.78,.92],[n*.84,-.82,1.05]]){const wt=new v(c(new Et(ft,10,8)),U);wt.scale.set(1.25,.85,.9),wt.position.set(Rt,.48,$),p.add(wt)}const tt=new v(c(new ct(.06,.07,1.9,8)),g);tt.position.set(n*.5,.95,-.72),p.add(tt);const it=new v(c(new Zt(.76,.44,.04)),c(new z({color:"#2b2d42"})));it.position.set(n*.5+.38,1.66,-.72),p.add(it)}if(t.puddles.length>0){const U=c(new z({color:i.seaFoam})),tt=c(new z({color:"#2ab7ca"}));for(const it of t.puddles){const Rt=it.radius*Y,$=new v(c(new ct(Rt*1.08,Rt*1.12,.024,14)),U);$.position.set(it.x*Y,.012,it.y*Y),p.add($);const ft=new v(c(new ct(Rt*.94,Rt*.94,.032,14)),tt);ft.position.set(it.x*Y,.016,it.y*Y),p.add(ft)}}const _=t.dock.x*Y,w=t.dock.y*Y,S=xt.dock.radius*Y,A=new v(c(new ct(S*1.02,S*1.08,.16,20)),c(new z({color:i.boxWood})));A.position.set(_,.08,w),p.add(A);const y=new v(c(new ct(S*.78,S*.78,.19,18)),c(new z({color:"#19a7b8"})));y.position.set(_,.095,w),p.add(y);const M=new v(r(Se(p)),r(new z({vertexColors:!0,roughness:.88})));M.receiveShadow=!0,this.group.add(M);const T=new vt;T.position.set(_,0,w),this.dockGlowMat=r(new z({color:i.boxRim,emissive:i.boxRim,emissiveIntensity:.22,roughness:.45}));const C=new v(r(new me(S*1.04,.055,8,28)),this.dockGlowMat);C.rotation.x=Math.PI*.5,C.position.y=.08,T.add(C),this.dockRingGeo=new Ee(S*1.12,S*1.28,28,1,Math.PI*.5,.02),this.dockProgressRing=new v(this.dockRingGeo,r(new $t({color:"#ffd166",side:Te}))),this.dockProgressRing.rotation.x=-Math.PI*.5,this.dockProgressRing.position.y=.05,this.dockProgressRing.visible=!1,T.add(this.dockProgressRing),this.dockFlapPivot=new vt,this.dockFlapPivot.position.set(0,.14,-S*.78);const P=new v(r(new j(S*1.25,.08,.26,2,.03)),r(new z({color:"#ffd166"})));P.position.set(0,.04,.12),this.dockFlapPivot.add(P),T.add(this.dockFlapPivot),this.group.add(T);const L=t.cabinet.x*Y,F=t.cabinet.y*Y,I=xt.cat.cabinetRadius*Y,N=.68,k=new vt,H=new v(c(new j(I*2.05,N,I*1.5,3,.07)),c(new z({color:i.towerWood})));H.position.y=N*.5,k.add(H);const D=c(new z({color:i.towerRoof}));for(const U of[-I*.66,I*.66]){const tt=new v(c(new Zt(I*.42,N+.02,I*1.54)),D);tt.position.set(U,N*.5,0),k.add(tt)}const q=new v(c(new j(I*1.58,.14,I*1.12,3,.06)),c(new z({color:"#ffd166"})));q.position.y=N+.09,k.add(q),this.cabinetMesh=new v(r(Se(k)),r(new z({vertexColors:!0,roughness:.84}))),this.cabinetMesh.position.set(L,0,F),this.cabinetMesh.castShadow=e,this.cabinetMesh.receiveShadow=!0,this.group.add(this.cabinetMesh);for(const U of l)U.dispose();this.cabinetHighlightMat=r(new $t({color:"#ff9f1c",transparent:!0,opacity:0}));const G=new v(r(new me(xt.cat.pickupDistance*Y,.035,8,32)),this.cabinetHighlightMat);G.rotation.x=Math.PI*.5,G.position.set(L,.04,F),this.group.add(G)}drawNonSandSurface(t){if(this.themeId==="sandstrand"){const e=this.roomWGame*.26*this.texScale,n=this.roomHGame*.34*this.texScale,s=this.roomWGame*.48*this.texScale,i=this.roomHGame*.22*this.texScale;t.fillStyle="#e76f51",t.fillRect(e,n,s,i),t.fillStyle="#fffaf0";for(let r=e+12;r<e+s-6;r+=24)t.fillRect(r,n,10,i)}else if(this.themeId==="promenade"||this.themeId==="hafen"){const e=(this.themeId==="promenade"?this.roomWGame*.16:0)*this.texScale,n=(this.themeId==="promenade"?this.roomWGame*.68:this.roomWGame)*this.texScale,s=(this.themeId==="promenade"?this.roomHGame*.22:0)*this.texScale,i=(this.themeId==="promenade"?this.roomHGame*.56:this.roomHGame*.24)*this.texScale;t.fillStyle=this.themeId==="promenade"?"#d4b185":"#b39570",t.fillRect(e,s,n,i),t.strokeStyle="#9c7152",t.lineWidth=1.5;for(let r=s+12;r<s+i;r+=12)t.beginPath(),t.moveTo(e,r),t.lineTo(e+n,r),t.stroke()}}recordSandTrail(t,e,n,s,i){if(Math.hypot(t-this.lastX,e-this.lastY)>=4){const r=s*.62,l=-Math.sin(n)*r,c=Math.cos(n)*r;this.liveCtx.fillStyle="rgba(180, 140, 82, 0.42)";for(const a of[-1,1]){const f=Math.max(0,Math.min(this.roomWGame,t+l*a))*this.texScale,h=Math.max(0,Math.min(this.roomHGame,e+c*a))*this.texScale;this.liveCtx.beginPath(),this.liveCtx.arc(f,h,Math.max(1.8,s*.24*this.texScale),0,Math.PI*2),this.liveCtx.fill()}this.drawNonSandSurface(this.liveCtx),this.lastX=t,this.lastY=e,this.dirtyTrail=!0}this.dirtyTrail&&(this.lastUploadSec<0||i-this.lastUploadSec>=.05)&&(this.sandTex.needsUpdate=!0,this.dirtyTrail=!1,this.lastUploadSec=i)}resetTrail(){this.liveCtx.drawImage(this.baseCanvas,0,0),this.sandTex.needsUpdate=!0,this.lastX=-9999,this.lastY=-9999,this.dirtyTrail=!1,this.lastUploadSec=-1}setDynamicShadows(t){this.cabinetMesh.castShadow=t}getCabinetTopY(){return .68+.18}update(t,e,n,s,i,r){this.foamMesh.position.z=-.22+Math.sin(r*2.1)*.12,s>=1?(this.dockGlowMat.color.set("#e63946"),this.dockGlowMat.emissive.set("#e63946"),this.dockGlowMat.emissiveIntensity=.45):e?(this.dockGlowMat.color.set("#ffd166"),this.dockGlowMat.emissive.set("#ffd166"),this.dockGlowMat.emissiveIntensity=.6):(this.dockGlowMat.color.set(xt.render3d.palette.boxRim),this.dockGlowMat.emissive.set(xt.render3d.palette.boxRim),this.dockGlowMat.emissiveIntensity=s>=.5?.4:.2);const l=e?-1.15:0;if(this.flapAngle+=(l-this.flapAngle)*(1-Math.exp(-16*t)),this.dockFlapPivot.rotation.x=this.flapAngle,e&&n>.01){this.dockProgressRing.visible=!0;const c=Math.round(n*32)/32;if(c!==this.lastDockProgress){this.lastDockProgress=c;const a=xt.dock.radius*Y,f=new Ee(a*1.12,a*1.28,28,1,Math.PI*.5,Math.max(.02,c*Math.PI*2));this.dockProgressRing.geometry.dispose(),this.dockProgressRing.geometry=f,this.dockRingGeo=f}}else this.dockProgressRing.visible=!1,this.lastDockProgress=-1;this.cabinetHighlightMat.opacity=i?.5+Math.sin(r*3)*.2:0}dispose(){this.dockRingGeo.dispose();for(const t of this.disposables)t.dispose()}}function Cl(o,t,e,n=xt.render3d.fovDeg){const s=Math.min(o/520,t/760),i=xt.levels.cameraZoom[e-1]??1,r=Math.max(.5,Math.min(1.25,s*i)),c=o/r*Y,a=Math.max(.35,o/Math.max(1,t)),f=n*Math.PI/180,h=Math.tan(f*.5)*a;return c*.5/Math.max(.1,h)}function Xo(o,t,e,n){return o+(t-o)*Bc(e,n)}class sg{camera;target=new X(5,0,7);distance=12;shakeTimer=0;shakeMag=0;shakePrng=to(777);pitchRad;aspect=1;fovDeg;constructor(t,e){this.fovDeg=xt.render3d.fovDeg,this.pitchRad=xt.render3d.cameraPitchDeg*Math.PI/180,this.aspect=Math.max(.35,t/Math.max(1,e)),this.camera=new pn(this.fovDeg,this.aspect,.4,90),this.camera.rotation.order="YXZ",this.resize(t,e)}resize(t,e){this.aspect=Math.max(.35,t/Math.max(1,e)),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix()}addShake(t,e,n){n||(this.shakeTimer=Math.max(this.shakeTimer,t),this.shakeMag=Math.max(this.shakeMag,e))}computeClampedTarget(t,e,n,s,i){const r=this.fovDeg*Math.PI/180,l=Math.tan(r*.5)*i/Math.sin(this.pitchRad),c=Math.tan(r*.5)*i*this.aspect,a=l*2*xt.render3d.maxOutsideHeightRatio*.5,f=c*.12,h=Math.min(n*.5,c-f),u=Math.max(n*.5,n-c+f),d=Math.min(s*.5,l*.72-a),p=Math.max(s*.5,s-l*.85+a);return{x:Math.max(h,Math.min(u,t)),z:Math.max(d,Math.min(p,e))}}snap(t){const e=t.roomWidth*Y,n=t.roomHeight*Y,s=Cl(t.viewportWidth,t.viewportHeight,t.robotLevel,this.fovDeg);this.distance=s;const i=this.computeClampedTarget(t.robotX*Y,t.robotY*Y,e,n,this.distance);this.target.set(i.x,.1,i.z),this.shakeTimer=0,this.shakeMag=0,this.applyCameraTransform(0,0)}update(t,e){const n=e.roomWidth*Y,s=e.roomHeight*Y,i=Cl(e.viewportWidth,e.viewportHeight,e.robotLevel,this.fovDeg),r=e.reducedMotion?0:e.burstPullback*xt.render3d.burstCameraPullback,l=i+r;this.distance=Xo(this.distance,l,xt.render3d.cameraZoomK,t);const c=xt.render3d.lookAheadMaxUnits,a=e.reducedMotion?0:Math.max(-c,Math.min(c,e.robotVx*xt.render3d.lookAheadFactor)),f=e.reducedMotion?0:Math.max(-c,Math.min(c,e.robotVy*xt.render3d.lookAheadFactor)),h=this.computeClampedTarget((e.robotX+a)*Y,(e.robotY+f)*Y,n,s,this.distance);this.target.x=Xo(this.target.x,h.x,xt.render3d.cameraFollowK,t),this.target.z=Xo(this.target.z,h.z,xt.render3d.cameraFollowK,t),this.target.y=.1;let u=0,d=0;if(this.shakeTimer>0&&(this.shakeTimer=Math.max(0,this.shakeTimer-t),!e.reducedMotion)){const p=this.shakeMag*(this.shakeTimer/.35);u=(this.shakePrng.next()-.5)*p,d=(this.shakePrng.next()-.5)*p}this.applyCameraTransform(u,d)}applyCameraTransform(t,e){const n=Math.cos(this.pitchRad)*this.distance,s=Math.sin(this.pitchRad)*this.distance;this.camera.position.set(this.target.x+t,this.target.y+s+e*.6,this.target.z+n),this.camera.lookAt(this.target.x+t*.4,this.target.y,this.target.z)}}const og=[[-.42,0,-.36],[.42,0,-.36],[-.42,0,.4],[.42,0,.4],[-.42,1.15,-.36],[.42,1.15,-.36],[-.42,1.15,.4],[.42,1.15,.4]];class rg{group=new vt;bodyGroup=new vt;headGroup=new vt;torsoMesh;headMesh;earL;earR;lidL;lidR;pupilL;pupilR;mouthPanic;crownMesh;strawHatMesh;sunglassesMesh;beanieMesh;cowboyMesh;helmetMesh;pawFL;pawFR;tailSegs=[];bodyMat;stripeMat;bellyMat;earInnerMat;furSpikes;disposables=[];headYawSpring=new pe(0,120,14);earPitchSpring=new pe(0,160,13);bodyScaleYSpring=new pe(1,170,14);bodyYaw=0;bodyPitch=0;bodyRoll=0;hasInitYaw=!1;moodBlend={dozing:1,uneasy:0,panic:0,grumpy:0};blinkPrng=to(31337);nextBlinkTimer=2.2;blinkPhase=0;throwSwipeTimer=0;bumpTimer=0;levelUpTimer=0;chompTimer=0;gagPrng=to(42424);nextGagTimer=2.2;activeGag="none";gagTimer=0;gagDuration=1;tiltSign=1;lastScreenHeightPx=72;currentSkin="grau";vecTmp=new X;constructor(t,e){const n=R=>(this.disposables.push(R),R),s=[],i=R=>(s.push(R),R),r=xt.catSkins[t];this.currentSkin=t,this.bodyMat=n(new z({color:r.body,roughness:.88,metalness:0})),this.stripeMat=n(new z({color:r.stripe,roughness:.9,metalness:0})),this.bellyMat=n(new z({color:r.belly,roughness:.92,metalness:0})),this.earInnerMat=n(new z({color:r.earInner,roughness:.85,metalness:0}));const l=n(new $t({color:"#1a1514"})),c=n(new $t({color:"#2b211b"}));this.group.add(this.bodyGroup);const a=n(new Et(.32,16,12));this.torsoMesh=new v(a,this.bodyMat),this.torsoMesh.scale.set(1.05,.82,.92),this.torsoMesh.position.set(0,.24,0),this.torsoMesh.castShadow=e,this.bodyGroup.add(this.torsoMesh);const f=n(new Et(.22,12,10)),h=new v(f,this.bellyMat);h.position.set(.08,.22,.14),this.bodyGroup.add(h);const u=n(new Et(.11,10,8)),d=(R,b,V)=>{const ht=new v(u,this.bellyMat);return ht.scale.set(1.15,.72,1),ht.position.set(R,b,V),this.bodyGroup.add(ht),ht};this.pawFL=d(-.18,.08,.26),this.pawFR=d(.18,.08,.26),d(-.22,.07,-.18),d(.22,.07,-.18),this.furSpikes=new vt;const p=n(new Yt(.09,.24,5));for(let R=0;R<8;R++){const b=Math.PI*2*R/8,V=new v(p,this.stripeMat);V.position.set(Math.cos(b)*.3,.28,Math.sin(b)*.28),V.rotation.z=-Math.cos(b)*1.1,V.rotation.x=Math.sin(b)*1.1,this.furSpikes.add(V)}this.furSpikes.visible=!1,this.bodyGroup.add(this.furSpikes);const g=n(new is(.055,.14,4,8));let m=this.bodyGroup;for(let R=0;R<4;R++){const b=new vt;R===0?(b.position.set(0,.22,-.26),b.rotation.x=-.55):b.position.set(0,.17,0);const V=new v(g,R%2===0?this.bodyMat:this.stripeMat);V.position.y=.09,V.castShadow=!1,b.add(V),m.add(b),this.tailSegs.push(b),m=b}this.headGroup.position.set(0,.56,.12),this.bodyGroup.add(this.headGroup);const x=n(new Et(.38,18,14));this.headMesh=new v(x,this.bodyMat),this.headMesh.scale.set(1.12,.94,.98),this.headMesh.castShadow=e,this.headGroup.add(this.headMesh);const _=n(new is(.028,.12,3,6));for(const R of[-.11,0,.11]){const b=new v(_,this.stripeMat);b.position.set(R,.25,.28),b.rotation.x=-.55,this.headGroup.add(b)}const w=n(new Yt(.16,.34,4)),S=n(new Yt(.09,.22,4)),A=R=>{const b=new vt;b.position.set(R*.25,.26,.02);const V=new v(w,this.bodyMat);V.position.y=.12,V.rotation.y=Math.PI*.25,b.add(V);const ht=new v(S,this.earInnerMat);return ht.position.set(0,.11,.05),ht.rotation.y=Math.PI*.25,b.add(ht),b.rotation.z=-R*.34,this.headGroup.add(b),b};this.earL=A(-1),this.earR=A(1);const y=new vt,M=i(new z({color:"#ffd166"})),T=new v(i(new ct(.14,.12,.08,10)),M);T.position.y=.04,y.add(T);const C=i(new Yt(.042,.1,4));for(let R=0;R<5;R++){const b=Math.PI*2*R/5,V=new v(C,M);V.position.set(Math.cos(b)*.1,.12,Math.sin(b)*.1),y.add(V)}const P=n(Se(y)),L=n(new z({vertexColors:!0,roughness:.38,metalness:.32}));this.crownMesh=new v(P,L),this.crownMesh.position.set(.04,.36,.02),this.crownMesh.rotation.z=-.14,this.crownMesh.visible=!1,this.headGroup.add(this.crownMesh);const F=new vt,I=i(new z({color:"#f4d35e"})),N=i(new z({color:"#d62828"})),k=new v(i(new ct(.38,.39,.04,14)),I);k.position.y=.02,F.add(k);const H=new v(i(new ct(.18,.21,.16,12)),I);H.position.y=.11,F.add(H);const D=new v(i(new ct(.205,.215,.05,12)),N);D.position.y=.065,F.add(D),this.strawHatMesh=new v(n(Se(F)),n(new z({vertexColors:!0,roughness:.85,metalness:0}))),this.strawHatMesh.position.set(.05,.33,.02),this.strawHatMesh.rotation.z=-.16,this.strawHatMesh.visible=!1,this.headGroup.add(this.strawHatMesh);const q=new vt,G=i(new z({color:"#1e293b"})),U=i(new $t({color:"#fffaf0"}));for(const R of[-1,1]){const b=new v(i(new Et(.115,10,8)),G);b.scale.set(1.18,.85,.45),b.position.set(R*.155,0,0),q.add(b);const V=new v(i(new Et(.032,6,5)),U);V.scale.set(1.6,.6,.5),V.position.set(R*.155-.03,.03,.055),q.add(V)}const tt=new v(i(new ct(.022,.022,.16,6)),G);tt.rotation.z=Math.PI*.5,tt.position.set(0,.02,.01),q.add(tt),this.sunglassesMesh=new v(n(Se(q)),n(new z({vertexColors:!0,roughness:.22,metalness:.35}))),this.sunglassesMesh.position.set(0,.04,.36),this.sunglassesMesh.visible=!1,this.headGroup.add(this.sunglassesMesh);const it=new vt,Rt=new v(i(new Et(.29,12,10)),i(new z({color:"#e63946"})));Rt.scale.set(1.06,.88,1),Rt.position.set(0,.06,0),it.add(Rt);const $=new v(i(new ct(.31,.32,.1,14)),i(new z({color:"#fffaf0"})));$.position.set(0,-.02,0),it.add($);const ft=new v(i(new Et(.11,8,6)),i(new z({color:"#fffaf0"})));ft.position.set(0,.34,-.02),it.add(ft),this.beanieMesh=new v(n(Se(it)),n(new z({vertexColors:!0,roughness:.92}))),this.beanieMesh.position.set(.02,.31,.01),this.beanieMesh.rotation.z=-.1,this.beanieMesh.visible=!1,this.headGroup.add(this.beanieMesh);const wt=new vt,gt=i(new z({color:"#8b5e34"})),at=new v(i(new ct(.42,.42,.045,14)),gt);at.scale.set(1.12,1,.94),at.position.y=.02,wt.add(at);const kt=new v(i(new ct(.18,.23,.22,12)),gt);kt.position.y=.14,wt.add(kt);const ee=new v(i(new ct(.22,.235,.055,12)),i(new z({color:"#c1121f"})));ee.position.y=.07,wt.add(ee),this.cowboyMesh=new v(n(Se(wt)),n(new z({vertexColors:!0,roughness:.85}))),this.cowboyMesh.position.set(.02,.33,.01),this.cowboyMesh.rotation.z=-.12,this.cowboyMesh.visible=!1,this.headGroup.add(this.cowboyMesh);const ut=new v(n(new Et(.47,16,12)),n(new z({color:"#c8f2ff",transparent:!0,opacity:.28,roughness:.1,depthWrite:!1}))),nt=new v(n(new ct(.32,.34,.09,16)),n(new z({color:"#e2e8f0",roughness:.35})));nt.position.y=-.34,this.helmetMesh=ut,ut.add(nt),ut.position.set(0,.03,.02),ut.visible=!1,this.headGroup.add(ut);const bt=new vt,Z=i(new $t({color:"#fffdf7"})),mt=i(new $t({color:"#ffffff"})),pt=i(new $t({color:"#f28aa2"})),Lt=i(new $t({color:"#2b211b"})),At=i(new Et(.115,12,10)),Qt=i(new Et(.026,6,6));for(const R of[-1,1]){const b=new v(At,Z);b.scale.set(1,1.05,.65),b.position.set(R*.155,.04,.31),bt.add(b);const V=new v(Qt,mt);V.position.set(R*.155+.03,.078,.398),bt.add(V)}const Ht=new v(i(new Yt(.055,.06,3)),pt);Ht.rotation.x=Math.PI*.5,Ht.position.set(0,-.015,.375),bt.add(Ht);const re=i(new ct(.008,.006,.28,4));for(const R of[-1,1])for(const b of[-.14,.12]){const V=new v(re,Lt);V.rotation.z=Math.PI*.5+R*b,V.position.set(R*.34,-.03+b*.1,.28),bt.add(V)}const le=n(Se(bt)),he=n(new $t({vertexColors:!0}));this.headGroup.add(new v(le,he));const B=n(new Et(.062,10,8)),Ae=n(new Et(.128,12,10)),ie=n(new is(.014,.12,3,6)),xe=R=>{const b=new v(B,l);b.scale.set(1,1.05,.55),b.position.set(R*.155,.04,.368),this.headGroup.add(b);const V=new vt;V.position.set(R*.155,.04,.315);const ht=new v(Ae,this.bodyMat);ht.scale.set(1.06,1.08,.85),V.add(ht);const lt=new v(ie,c);return lt.rotation.z=Math.PI*.5,lt.position.set(0,-.012,.105),V.add(lt),this.headGroup.add(V),{pupil:b,lid:V}},Tt=xe(-1),be=xe(1);this.pupilL=Tt.pupil,this.pupilR=be.pupil,this.lidL=Tt.lid,this.lidR=be.lid;const yt=n(new Et(.065,8,8)),Ot=n(new $t({color:"#d94f5c"}));this.mouthPanic=new v(yt,Ot),this.mouthPanic.position.set(0,-.14,.34),this.mouthPanic.scale.set(1,.1,.5),this.headGroup.add(this.mouthPanic);for(const R of s)R.dispose()}setSkin(t){if(this.currentSkin===t)return;this.currentSkin=t;const e=xt.catSkins[t];this.bodyMat.color.set(e.body),this.stripeMat.color.set(e.stripe),this.bellyMat.color.set(e.belly),this.earInnerMat.color.set(e.earInner)}setDynamicShadows(t){this.torsoMesh.castShadow=t,this.headMesh.castShadow=t}triggerThrowSwipe(){this.throwSwipeTimer=.45}triggerLandingBounce(){this.bodyScaleYSpring.value=.68,this.bodyScaleYSpring.velocity=5.2}triggerBump(){this.bumpTimer=.42,this.bodyScaleYSpring.value=.78,this.bodyScaleYSpring.velocity=4.6,this.earPitchSpring.velocity=-6}triggerLevelUp(){this.levelUpTimer=.78,this.bodyScaleYSpring.value=.72,this.bodyScaleYSpring.velocity=6}triggerChomp(t){t<3||(this.chompTimer=.48,this.bodyScaleYSpring.velocity=Math.max(this.bodyScaleYSpring.velocity,3.2))}reset(){this.headYawSpring.reset(0),this.earPitchSpring.reset(0),this.bodyScaleYSpring.reset(1),this.bodyYaw=0,this.bodyPitch=0,this.bodyRoll=0,this.hasInitYaw=!1,this.throwSwipeTimer=0,this.bumpTimer=0,this.levelUpTimer=0,this.chompTimer=0,this.activeGag="none",this.gagTimer=0,this.gagDuration=1,this.nextGagTimer=2.2,this.blinkPhase=0}isAwakeForOverlay(){return this.bumpTimer>0||this.levelUpTimer>0||this.chompTimer>0||this.activeGag==="tilt"||this.activeGag==="groom"}getScreenHeightPx(){return this.lastScreenHeightPx}measureCoreScreenHeightPx(t,e){this.group.updateMatrixWorld(!0);let n=1/0,s=-1/0;for(const[i,r,l]of og)this.vecTmp.set(i,r,l).applyMatrix4(this.group.matrixWorld).project(t),this.vecTmp.y<n&&(n=this.vecTmp.y),this.vecTmp.y>s&&(s=this.vecTmp.y);return Math.max(0,(s-n)*.5*e)}update(t,e,n,s,i,r,l,c,a,f,h,u,d,p,g,m,x=!1,_=!1,w=0,S=0,A="house",y=0,M=0,T=0,C=0){if(this.bumpTimer>0&&(this.bumpTimer=Math.max(0,this.bumpTimer-t)),this.levelUpTimer>0&&(this.levelUpTimer=Math.max(0,this.levelUpTimer-t)),this.chompTimer>0&&(this.chompTimer=Math.max(0,this.chompTimer-t)),!(l==="robot"&&(r==="dozing"||r==="uneasy")&&!x&&T<=0&&C<=0&&this.bumpTimer<=0&&this.levelUpTimer<=0&&this.chompTimer<=0))this.activeGag="none",this.gagTimer=0;else if(this.activeGag!=="none")this.gagTimer-=t,this.gagTimer<=0&&(this.activeGag="none",this.gagTimer=0);else if(this.nextGagTimer-=t,this.nextGagTimer<=0){const yt=this.gagPrng.next();yt<.36?(this.activeGag="yawn",this.gagDuration=1.15):yt<.72?(this.activeGag="groom",this.gagDuration=1.15):(this.activeGag="tilt",this.gagDuration=.95,this.tiltSign=this.gagPrng.next()<.5?-1:1),this.gagTimer=this.gagDuration,this.nextGagTimer=2.8+this.gagPrng.next()*2.6}const L=T>0&&l==="robot",F=C>0&&l==="robot",I=this.bumpTimer>0&&l==="robot"?this.bumpTimer/.42:0,N=I>0?Math.sin(I*Math.PI):0,k=this.levelUpTimer>0&&l==="robot"?1-this.levelUpTimer/.78:-1,H=k>=0?Math.sin(k*Math.PI):0,D=this.chompTimer>0&&l==="robot"?1-this.chompTimer/.48:-1,q=this.activeGag!=="none"&&this.gagDuration>0?1-Math.max(0,this.gagTimer)/this.gagDuration:0,G=this.activeGag!=="none"?Math.sin(q*Math.PI):0;this.crownMesh.position.y=.36,this.crownMesh.rotation.z=-.14,this.strawHatMesh.position.y=.33,this.strawHatMesh.rotation.z=-.16,this.sunglassesMesh.position.y=.04,this.sunglassesMesh.rotation.z=0,this.beanieMesh.position.y=.31,this.beanieMesh.rotation.z=-.1,this.cowboyMesh.position.y=.33,this.cowboyMesh.rotation.z=-.12,this.helmetMesh.position.y=.03,this.helmetMesh.rotation.z=0,this.headGroup.rotation.x=0,this.headGroup.rotation.z=0,this.earL.rotation.z=.34,this.earR.rotation.z=-.34,this.pupilL.position.set(-.155,.04,.368),this.pupilR.position.set(.155,.04,.368),this.mouthPanic.scale.set(1,.1,.5);const U=1-Math.exp(-t/.15);this.moodBlend.dozing+=((r==="dozing"?1:0)-this.moodBlend.dozing)*U,this.moodBlend.uneasy+=((r==="uneasy"?1:0)-this.moodBlend.uneasy)*U,this.moodBlend.panic+=((r==="panic"?1:0)-this.moodBlend.panic)*U,this.moodBlend.grumpy+=((r==="grumpy"?1:0)-this.moodBlend.grumpy)*U,this.group.position.set(e,n,s);let it=.72*xt.render3d.catScaleFactor;const Rt=this.bodyScaleYSpring.step(t),$=1/Math.sqrt(Math.max(.55,Rt));if(this.group.scale.set(it*$,it*Rt,it*$),p>0&&d>0&&u){let yt=this.measureCoreScreenHeightPx(u,p);const Ot=h===1?64:56;yt>1&&yt<Ot&&(it*=Ot/yt,this.group.scale.set(it*$,it*Rt,it*$),yt=this.measureCoreScreenHeightPx(u,p)),this.lastScreenHeightPx=yt}const ft=h>=3&&l==="robot"&&r!=="grumpy";if(this.crownMesh.visible=ft&&A==="house",this.strawHatMesh.visible=ft&&A==="garden",this.sunglassesMesh.visible=ft&&A==="beach",this.beanieMesh.visible=ft&&A==="winter",this.cowboyMesh.visible=ft&&A==="farm",this.helmetMesh.visible=ft&&A==="space",ft&&k>=0){const yt=H*(m?.08:.38),Ot=m?0:Math.sin(k*Math.PI*3)*.22*H;this.crownMesh.position.y=.36+yt,this.crownMesh.rotation.z=-.14+Ot,this.strawHatMesh.position.y=.33+yt,this.strawHatMesh.rotation.z=-.16+Ot,this.sunglassesMesh.position.y=.04+yt*.65,this.sunglassesMesh.rotation.z=Ot*.6,this.beanieMesh.position.y=.31+yt,this.beanieMesh.rotation.z=-.1+Ot,this.cowboyMesh.position.y=.33+yt,this.cowboyMesh.rotation.z=-.12+Ot,this.helmetMesh.position.y=.03+yt*.55,this.helmetMesh.rotation.z=Ot*.4}const wt=1-Math.exp(-10*t),gt=yt=>{let Ot=yt;for(;Ot>Math.PI;)Ot-=Math.PI*2;for(;Ot<-Math.PI;)Ot+=Math.PI*2;return Ot},at=(yt,Ot,R)=>yt+gt(Ot-yt)*R;if(l==="flying")this.hasInitYaw=!0,m?(this.bodyPitch=at(this.bodyPitch,0,wt),this.bodyYaw=at(this.bodyYaw,0,wt),this.bodyRoll=at(this.bodyRoll,0,wt)):(this.bodyPitch=Math.sin(c*Math.PI)*.5,this.bodyYaw=c*Math.PI*2,this.bodyRoll=Math.sin(c*Math.PI*2)*.35);else if(l==="cabinet")this.hasInitYaw=!0,this.bodyPitch=at(this.bodyPitch,0,wt),this.bodyYaw=at(this.bodyYaw,Math.PI,wt),this.bodyRoll=at(this.bodyRoll,0,wt);else{const yt=bn(i)+Math.PI*.5,Ot=r==="panic"?.16:0,R=L?.24:0,b=m?0:Math.max(-.35,Math.min(.35,y)),V=m?0:Math.max(-.35,Math.min(.35,M));this.hasInitYaw?this.bodyYaw=at(this.bodyYaw,yt,wt):(this.bodyYaw=yt,this.hasInitYaw=!0),this.bodyPitch=at(this.bodyPitch,Ot+R+V*.65,wt),this.bodyRoll=at(this.bodyRoll,-b*.65,wt)}const kt=k>=0&&!m?k*Math.PI*2:0,ee=F&&!m?Math.sin(g*18)*.34:0;this.bodyGroup.rotation.set(this.bodyPitch,this.bodyYaw+kt,this.bodyRoll+ee);const ut=_?Math.hypot(w-e,S-s):1/0,nt=l==="robot"&&r!=="dozing"&&r!=="panic"&&_&&ut<3.8;let bt=0;if(r==="grumpy"&&l==="cabinet")bt=Math.PI-.55;else if(nt){const yt=Math.atan2(w-e,S-s),Ot=gt(yt-this.bodyYaw);bt=Math.max(-.65,Math.min(.65,Ot))}else r==="uneasy"&&(bt=Math.sin(g*3.5)*.2);this.headYawSpring.target=Math.max(-2.7,Math.min(2.7,bt)),this.headGroup.rotation.y=this.headYawSpring.step(t);const Z=Math.sin(g*2.8)*.035*this.moodBlend.dozing,mt=m?0:Math.sin(g*36)*.028*this.moodBlend.panic,pt=x&&l==="robot"&&!m?Math.sin(g*14)*.045:0,Lt=x&&l==="robot"&&!m?Math.abs(Math.sin(g*14))*.04:0,At=m?0:N*.22,Qt=k>=0?H*(m?.08:.42):0;this.bodyGroup.position.y=Lt+At+Qt,this.headGroup.position.set(mt,.56-this.moodBlend.dozing*.14+this.moodBlend.uneasy*.04+Z+pt,.12-this.moodBlend.dozing*.06),N>0&&(this.headGroup.rotation.x-=N*.28),F&&!m&&(this.headGroup.rotation.z+=Math.sin(g*18+.6)*.28),D>=0&&(this.headGroup.rotation.x+=Math.sin(D*Math.PI*2)*.22),this.activeGag==="yawn"?(this.headGroup.rotation.x=-.32*G,this.earL.rotation.z=.34+.2*G,this.earR.rotation.z=-.34-.2*G):this.activeGag==="groom"?(this.headGroup.rotation.z=-.22*G,this.earR.rotation.z=-.34-.18*G):this.activeGag==="tilt"&&(this.headGroup.rotation.z=this.tiltSign*.36*G),this.earPitchSpring.target=L?-.62:N>0?-.45:this.activeGag==="tilt"?.25:nt?.32:this.moodBlend.grumpy*-.45+this.moodBlend.panic*-.25+this.moodBlend.uneasy*.15+Math.sin(g*4.5)*.08*this.moodBlend.uneasy;const Ht=this.earPitchSpring.step(t);this.earL.rotation.x=Ht,this.earR.rotation.x=Ht*.9,this.nextBlinkTimer-=t,this.nextBlinkTimer<=0&&(this.blinkPhase=.15,this.nextBlinkTimer=2+this.blinkPrng.next()*3.2),this.blinkPhase>0&&(this.blinkPhase=Math.max(0,this.blinkPhase-t));const re=this.blinkPhase>0?Math.sin(this.blinkPhase/.15*Math.PI):0,le=L||F||N>0||k>=0||this.activeGag==="tilt";this.moodBlend.dozing>.5&&!nt&&!le||this.activeGag==="yawn"||re>.45?(this.lidL.visible=!0,this.lidR.visible=!0,this.lidL.position.y=.04,this.lidR.position.y=.04,this.lidL.rotation.x=0,this.lidR.rotation.x=0,this.lidL.scale.set(1,1,1),this.lidR.scale.set(1,1,1)):this.moodBlend.grumpy>.45?(this.lidL.visible=!0,this.lidR.visible=!0,this.lidL.position.y=.1,this.lidR.position.y=.1,this.lidL.rotation.x=-.35,this.lidR.rotation.x=-.35,this.lidL.scale.set(1,.58,.95),this.lidR.scale.set(1,.58,.95)):(this.lidL.visible=!1,this.lidR.visible=!1);const B=Math.max(.42,1-this.moodBlend.panic*.56);this.pupilL.scale.set(B,B*1.05,.55),this.pupilR.scale.set(B,B*1.05,.55),F&&!m&&(this.pupilL.position.x=-.155+Math.cos(g*14)*.028,this.pupilL.position.y=.04+Math.sin(g*14)*.024,this.pupilR.position.x=.155-Math.cos(g*14)*.028,this.pupilR.position.y=.04-Math.sin(g*14)*.024),this.activeGag==="yawn"&&G>.08?(this.mouthPanic.visible=!0,this.mouthPanic.scale.set(1.25*G,1.45*G,.55)):(this.mouthPanic.visible=this.moodBlend.panic>.25,this.mouthPanic.scale.set(1,Math.max(.05,this.moodBlend.panic*1.15),.5)),this.furSpikes.visible=this.moodBlend.panic>.25;const Ae=1+this.moodBlend.panic*.32,ie=L?24:3.2+this.moodBlend.uneasy*3.5+this.moodBlend.grumpy*7.5+this.moodBlend.panic*9+(D>=0?10:0),xe=L?.12:.16+this.moodBlend.grumpy*.28+this.moodBlend.panic*.22;for(let yt=0;yt<this.tailSegs.length;yt++){const Ot=this.tailSegs[yt];Ot.rotation.x=yt===0?L?-1.15:-.55:0,Ot.rotation.z=Math.sin(g*ie-yt*.7)*xe;const R=Ot.children[0];R instanceof v&&R.scale.set(Ae,1,Ae)}const Tt=l==="cabinet"&&f>0&&a<.75;this.throwSwipeTimer>0&&(this.throwSwipeTimer=Math.max(0,this.throwSwipeTimer-t));const be=Tt?.18*(1-a/.75):this.throwSwipeTimer>0?.22*(this.throwSwipeTimer/.45):0;if(r==="panic"&&l==="robot"){const yt=m?0:Math.sin(g*24)*.025;this.pawFL.position.set(-.22,.02+yt,.34),this.pawFR.position.set(.22,.02-yt,.34)}else if(l==="cabinet"&&(Tt||this.throwSwipeTimer>0))this.pawFL.position.set(-.26,.14,.34+be*1.4),this.pawFR.position.set(.18,.08,.26);else if(x&&l==="robot"&&!m){const yt=Math.sin(g*12);this.pawFL.position.set(-.18,.08+Math.max(0,yt)*.14,.3),this.pawFR.position.set(.18,.08+Math.max(0,-yt)*.14,.3)}else this.activeGag==="groom"?(this.pawFL.position.set(-.18,.08,.26),this.pawFR.position.set(.28,.52+Math.sin(q*Math.PI*6)*.07,.32)):(this.pawFL.position.set(-.18,.08,.26),this.pawFR.position.set(.18,.08,.26))}dispose(){for(const t of this.disposables)t.dispose()}}class Il{group=new vt;tiltGroup=new vt;bodyMesh;scoopPivot=new vt;wheels=[];sandFillMesh;lidPivot=new vt;lidRimMat;warningTriangle;boostRing;fillRingMesh;fillRingGeo;blobShadow;disposables=[];scaleSpring=new pe(1,210,15);fillSpring=new pe(0,160,14);scoopSpring=new pe(0,220,16);lidAngleSpring=new pe(0,190,14);tiltRollSpring=new pe(0,130,15);tiltPitchSpring=new pe(0,130,15);steerSpring=new pe(0,170,16);currentScale=1;currentLidLift=0;gulpTimer=0;deckJoltTimer=0;prevVx=0;prevVz=0;prevAngle=0;lastLevel=1;lastRingBucket=-1;colLow=new Jt("#19a7b8");colMid=new Jt("#f4a261");colHigh=new Jt("#e63946");colTmp=new Jt;constructor(t){const e=L=>(this.disposables.push(L),L),n=[],s=L=>(n.push(L),L),i=xt.render3d.palette;this.group.add(this.tiltGroup),this.blobShadow=new v(e(new ct(1.06,1.06,.01,22)),e(new $t({color:"#2b211b",transparent:!0,opacity:.22,depthWrite:!1}))),this.blobShadow.position.y=.012,this.blobShadow.visible=!t,this.group.add(this.blobShadow),this.boostRing=new v(e(new me(1.18,.05,8,28)),e(new $t({color:"#ffd166",transparent:!0,opacity:.85}))),this.boostRing.rotation.x=Math.PI*.5,this.boostRing.position.y=.08,this.boostRing.visible=!1,this.group.add(this.boostRing),this.fillRingGeo=new Ee(.95,1.08,28,1,Math.PI*.5,.01),this.fillRingMesh=new v(this.fillRingGeo,e(new $t({color:"#19a7b8",side:Te}))),this.fillRingMesh.rotation.x=-Math.PI*.5,this.fillRingMesh.position.y=.05,this.group.add(this.fillRingMesh);const r=e(new z({color:"#2b2d42",roughness:.9})),l=e(new z({color:"#ffd166",roughness:.45,metalness:.2})),c=(L,F,I,N,k)=>{const H=new vt;H.position.set(L,I,F);const D=new vt;H.add(D);const q=new v(e(new ct(I,I,N,16)),r);q.rotation.x=Math.PI*.5,q.castShadow=t,D.add(q);const G=new v(e(new ct(I*.48,I*.48,N+.02,10)),l);return G.rotation.x=Math.PI*.5,D.add(G),this.tiltGroup.add(H),{steerGroup:H,rollGroup:D,radius:I,isFront:k}};this.wheels.push(c(.46,-.78,.31,.28,!0),c(.46,.78,.31,.28,!0),c(-.52,-.82,.36,.32,!1),c(-.52,.82,.36,.32,!1));const a=new vt,f=s(new z({color:i.diggerYellow})),h=s(new z({color:i.diggerDark})),u=s(new z({color:"#fff4b8"})),d=new v(s(new j(1.56,.46,1.18,3,.12)),f);d.position.set(.02,.46,0),a.add(d);const p=new v(s(new j(.68,.34,.94,3,.1)),f);p.position.set(.48,.76,0),a.add(p);for(const L of[-.32,.32]){const F=new v(s(new Et(.11,8,6)),u);F.position.set(.84,.76,L),a.add(F)}const g=new v(s(new j(.56,.18,.62,2,.06)),h);g.position.set(.04,.76,0),a.add(g);const m=new v(s(new Zt(.1,.62,.1)),h);m.position.set(-.22,1,-.34),a.add(m);const x=new v(s(new Zt(.1,.62,.1)),h);x.position.set(-.22,1,.34),a.add(x);const _=new v(s(new Zt(.1,.1,.78)),h);_.position.set(-.22,1.28,0),a.add(_);const w=new v(s(new j(.62,.1,.98,2,.03)),h);w.position.set(-.56,.68,0),a.add(w),this.bodyMesh=new v(e(Se(a)),e(new z({vertexColors:!0,roughness:.48,metalness:.08}))),this.bodyMesh.castShadow=t,this.bodyMesh.receiveShadow=!0,this.tiltGroup.add(this.bodyMesh),this.scoopPivot.position.set(.76,.46,0);const S=e(new z({color:"#f4a261",roughness:.46,metalness:.12})),A=new v(e(new j(.46,.32,1.38,2,.07)),S);A.position.set(.32,-.1,0),A.castShadow=t,this.scoopPivot.add(A);const y=new v(e(new Zt(.12,.08,1.42)),e(new z({color:"#2b2d42",roughness:.55})));y.position.set(.54,-.22,0),this.scoopPivot.add(y),this.tiltGroup.add(this.scoopPivot);const M=e(new z({color:"#e0f7ff",transparent:!0,opacity:.35,roughness:.15,depthWrite:!1})),T=new v(e(new j(.58,.48,.94,2,.06)),M);T.position.set(-.56,.94,0),this.tiltGroup.add(T),this.sandFillMesh=new v(e(new j(.5,.42,.86,2,.06)),e(new z({color:"#f4d9a0",roughness:.92}))),this.sandFillMesh.position.set(-.56,.72,0),this.sandFillMesh.scale.y=.05,this.tiltGroup.add(this.sandFillMesh),this.lidPivot.position.set(-.28,1.18,0),this.lidRimMat=e(new z({color:"#19a7b8",roughness:.45}));const C=new v(e(new j(.62,.08,.98,2,.03)),this.lidRimMat);C.position.set(-.28,.04,0),this.lidPivot.add(C),this.tiltGroup.add(this.lidPivot),this.warningTriangle=new vt;const P=new v(e(new Yt(.28,.46,3)),e(new z({color:"#ffd166",roughness:.5})));P.position.y=.23,this.warningTriangle.add(P),this.warningTriangle.position.set(-.58,1.48,0),this.warningTriangle.visible=!1,this.tiltGroup.add(this.warningTriangle);for(const L of n)L.dispose()}getCatSeatPose(t){const e=t*Y*this.currentScale;return{localX:.06*e,localY:(1.12+this.currentLidLift*.04)*e,localZ:0,pitch:this.tiltPitchSpring.value,roll:this.tiltRollSpring.value}}getWheelDebugInfo(){return this.wheels.map(t=>({rollX:t.rollGroup.rotation.x,rollY:t.rollGroup.rotation.y,rollZ:t.rollGroup.rotation.z}))}setDynamicShadows(t){this.blobShadow.visible=!t,this.bodyMesh.castShadow=t;const e=this.scoopPivot.children[0];e instanceof v&&(e.castShadow=t);for(const n of this.wheels){const s=n.rollGroup.children[0];s instanceof v&&(s.castShadow=t)}}triggerGulp(){this.gulpTimer=.24,this.scoopSpring.velocity=7.5}triggerDeckJolt(){this.deckJoltTimer=.16,this.scoopSpring.velocity=10}triggerLevelUpSquash(){this.scaleSpring.value=.78,this.scaleSpring.velocity=5.4}triggerBurstReset(){this.lidAngleSpring.value=-1.2,this.lidAngleSpring.velocity=-4,this.fillSpring.value=0}reset(){this.scaleSpring.reset(1),this.fillSpring.reset(0),this.scoopSpring.reset(0),this.lidAngleSpring.reset(0),this.tiltRollSpring.reset(0),this.tiltPitchSpring.reset(0),this.steerSpring.reset(0),this.gulpTimer=0,this.deckJoltTimer=0,this.lastLevel=1,this.currentScale=1,this.currentLidLift=0,this.warningTriangle.visible=!1,this.boostRing.visible=!1,this.lastRingBucket=-1}update(t,e,n,s,i,r,l,c,a,f,h,u,d,p,g,m){c!==this.lastLevel&&(this.lastLevel=c,this.triggerLevelUpSquash()),this.group.position.set(e,0,n);const x=bn(s);this.group.rotation.y=x;const _=l*Y;this.currentScale=this.scaleSpring.step(t);const w=_*this.currentScale;this.tiltGroup.scale.setScalar(w),this.blobShadow.scale.setScalar(w*.96);const S=Math.hypot(i,r)*Y,A=i*Y,y=r*Y,M=t>.001?(A-this.prevVx)/t:0,T=t>.001?(y-this.prevVz)/t:0;this.prevVx=A,this.prevVz=y;let C=s-this.prevAngle;for(;C>Math.PI;)C-=Math.PI*2;for(;C<-Math.PI;)C+=Math.PI*2;this.prevAngle=s;const P=t>.001?C/t:0,L=S*t;this.steerSpring.target=Math.max(-.42,Math.min(.42,-P*.14));const F=this.steerSpring.step(t);for(const G of this.wheels)G.isFront&&(G.steerGroup.rotation.y=F),G.rollGroup.rotation.z-=L/Math.max(.05,G.radius*w),G.rollGroup.rotation.x=0,G.rollGroup.rotation.y=0;if(g)this.tiltPitchSpring.reset(0),this.tiltRollSpring.reset(0);else{const G=Math.cos(s),U=Math.sin(s),tt=M*G+T*U;this.tiltPitchSpring.target=Math.max(-.14,Math.min(.14,tt*.012)),this.tiltRollSpring.target=Math.max(-.17,Math.min(.17,P*S*.016)),this.tiltPitchSpring.step(t),this.tiltRollSpring.step(t)}const I=a>=1&&!g&&!f?Math.sin(p*42)*.025:0;this.tiltGroup.position.set(I,0,0),this.tiltGroup.rotation.set(this.tiltRollSpring.value,0,-this.tiltPitchSpring.value),this.gulpTimer>0&&(this.gulpTimer=Math.max(0,this.gulpTimer-t)),this.deckJoltTimer>0&&(this.deckJoltTimer=Math.max(0,this.deckJoltTimer-t)),this.scoopSpring.target=this.gulpTimer>0?.42:this.deckJoltTimer>0?.56:0,this.scoopPivot.rotation.z=this.scoopSpring.step(t);const N=u>0&&xt.burstSequence.totalVisualDuration-u<xt.burstSequence.silenceDuration;this.fillSpring.target=N?xt.render3d.burstBagPreInflate:Math.min(1.25,Math.max(0,a));const k=this.fillSpring.step(t),H=Math.max(.05,Math.min(1.32,k));if(this.sandFillMesh.scale.y=H,this.sandFillMesh.position.y=.72+H*.2,a>=1)this.colTmp.copy(this.colHigh),this.lidAngleSpring.target=h?-.9:g?-.12:-.18-Math.abs(Math.sin(p*22))*.24;else if(a>=.5){const G=(a-.5)/.5;this.colTmp.lerpColors(this.colMid,this.colHigh,G),this.lidAngleSpring.target=h?-.9:g?-.04:-Math.abs(Math.sin(p*12))*.1}else{const G=Math.min(1,a/.5);this.colTmp.lerpColors(this.colLow,this.colMid,G),this.lidAngleSpring.target=h?-.9:0}this.lidRimMat.color.copy(this.colTmp);const D=this.lidAngleSpring.step(t);this.lidPivot.rotation.z=D,this.currentLidLift=Math.max(0,-D),this.warningTriangle.visible=a>=1&&!f,this.boostRing.visible=d>0,this.boostRing.visible&&this.boostRing.scale.setScalar(w*(1+Math.sin(p*10)*.05));const q=Math.round(Math.min(1,Math.max(0,a))*32);if(q!==this.lastRingBucket){this.lastRingBucket=q;const G=Math.max(.01,q/32),U=new Ee(.95,1.08,28,1,Math.PI*.5,G*Math.PI*2);this.fillRingMesh.geometry.dispose(),this.fillRingMesh.geometry=U,this.fillRingGeo=U,this.fillRingMesh.material.color.copy(this.colTmp)}this.fillRingMesh.scale.setScalar(w*1.1)}dispose(){this.fillRingGeo.dispose();for(const t of this.disposables)t.dispose()}}class ag{group=new vt;maxParticles=140;pool=[];dustMesh;confettiMesh;shockwave;shockMat;prng=to(888777);dummy=new je;colorTmp=new Jt;disposables=[];shockwaveRadius=0;shockwaveAlpha=0;particleBudget=1;constructor(){const t=l=>(this.disposables.push(l),l);for(let l=0;l<this.maxParticles;l++)this.pool.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rot:0,vrot:0,size:.12,life:0,maxLife:.5,color:"#ffffff"});const e=t(new Et(.12,7,6)),n=t(new $t({color:"#fff8eb",transparent:!0,opacity:.85}));this.dustMesh=new Pi(e,n,this.maxParticles),this.dustMesh.instanceMatrix.setUsage(Ri),this.dustMesh.count=0,this.group.add(this.dustMesh);const s=t(new j(.32,.07,.22,1,.015)),i=t(new z({color:"#ffffff",roughness:.7}));this.confettiMesh=new Pi(s,i,this.maxParticles),this.confettiMesh.instanceMatrix.setUsage(Ri),this.confettiMesh.setColorAt(0,new Jt("#ffffff")),this.confettiMesh.count=0,this.group.add(this.confettiMesh);const r=t(new Ee(.7,1,32));this.shockMat=t(new $t({color:"#ffd166",transparent:!0,opacity:0,side:Te,depthWrite:!1})),this.shockwave=new v(r,this.shockMat),this.shockwave.rotation.x=-Math.PI*.5,this.shockwave.position.y=.08,this.shockwave.visible=!1,this.group.add(this.shockwave)}setParticleBudget(t){this.particleBudget=Math.max(.2,Math.min(1,t))}spawnDust(t,e,n,s,i,r=2,l=!1){const c=Math.max(1,Math.round(s*this.particleBudget*(l?.45:1)));let a=0;for(const f of this.pool){if(f.active)continue;const h=this.prng.next()*Math.PI*2,u=r*(.4+this.prng.next()*.8);if(f.active=!0,f.x=t,f.y=e,f.z=n,f.vx=Math.cos(h)*u,f.vy=1.2+this.prng.next()*2.2,f.vz=Math.sin(h)*u,f.rot=this.prng.next()*Math.PI,f.vrot=(this.prng.next()-.5)*9,f.size=.65+this.prng.next()*.85,f.life=0,f.maxLife=.35+this.prng.next()*.35,f.color=i,a+=1,a>=c)break}}spawnShredChips(t,e,n,s){const i=Math.round((s?4:9)*this.particleBudget);let r=0;for(const l of this.pool){if(l.active)continue;const c=(this.prng.next()-.5)*1.4,a=2.4+this.prng.next()*2.6;if(l.active=!0,l.x=t,l.y=.42,l.z=e,l.vx=Math.cos(c)*a,l.vy=2.6+this.prng.next()*2.1,l.vz=Math.sin(c)*a,l.rot=this.prng.next()*Math.PI*2,l.vrot=(this.prng.next()-.5)*14,l.size=.72+this.prng.next()*.45,l.life=0,l.maxLife=.48+this.prng.next()*.32,l.color=r%3===0?"#52b788":n,r+=1,r>=i)break}}spawnClothBurst(t,e,n,s="house"){const i=typeof s=="boolean"?s?"garden":"house":s;this.shockwave.position.set(t,.08,e),this.shockwaveRadius=.45,this.shockwaveAlpha=.96,this.shockwave.visible=!0;const r=Math.round((n?6:12)*this.particleBudget);let l=0;for(const h of this.pool){if(h.active)continue;const u=Math.PI*2*l/Math.max(1,r),d=2.4+this.prng.next()*1.4;if(h.active=!0,h.x=t+Math.cos(u)*.3,h.y=.22,h.z=e+Math.sin(u)*.3,h.vx=Math.cos(u)*d,h.vy=.85+this.prng.next()*.55,h.vz=Math.sin(u)*d,h.rot=0,h.vrot=0,h.size=1.6+this.prng.next()*.7,h.life=0,h.maxLife=.65+this.prng.next()*.35,h.color="#fff8eb",l+=1,l>=r)break}const c=i==="space"?["#72efdd","#b583e8","#ffd166","#4cc9f0","#e0aaff"]:i==="farm"?["#e9c46a","#388e3c","#f77f00","#c1121f","#ffd166"]:i==="winter"?["#f8fafc","#4ea8de","#8ecae6","#e63946","#ffd166"]:i==="beach"?["#f4d9a0","#19a7b8","#ff595e","#ffd166","#06d6a0"]:i==="garden"?["#52b788","#70e000","#ffd166","#e76f51","#d96b27"]:["#e63946","#ffd166","#2a9d8f","#4ea8de","#e76f51"],a=Math.round((n?14:32)*this.particleBudget);let f=0;for(const h of this.pool){if(h.active)continue;const u=Math.PI*2*f/Math.max(1,a)+(this.prng.next()-.5)*.4,d=2.6+this.prng.next()*3.4;if(h.active=!0,h.x=t,h.y=.65,h.z=e,h.vx=Math.cos(u)*d,h.vy=3.2+this.prng.next()*2.8,h.vz=Math.sin(u)*d,h.rot=this.prng.next()*Math.PI*2,h.vrot=(this.prng.next()-.5)*14,h.size=1+this.prng.next()*.9,h.life=0,h.maxLife=1+this.prng.next()*.5,h.color=c[f%c.length],f+=1,f>=a)break}}spawnEmptyStream(t,e,n,s,i){const r=["#d9a05b","#4ea8de","#e76f51","#ffd166","#52b788"],l=i?1:2;let c=0;for(const a of this.pool){if(a.active)continue;const f=n-t,h=s-e;if(a.active=!0,a.x=t+(this.prng.next()-.5)*.25,a.y=.48,a.z=e+(this.prng.next()-.5)*.25,a.vx=f*2.6+(this.prng.next()-.5)*.6,a.vy=1.8+this.prng.next()*.9,a.vz=h*2.6+(this.prng.next()-.5)*.6,a.rot=this.prng.next()*Math.PI,a.vrot=(this.prng.next()-.5)*10,a.size=.65+this.prng.next()*.3,a.life=0,a.maxLife=.35,a.color=r[Math.floor(this.prng.next()*r.length)%r.length],c+=1,c>=l)break}}spawnConfetti(t,e,n){const s=["#ffd166","#06d6a0","#ff70a6","#4ea8de","#e76f51"],i=Math.round((n?10:24)*this.particleBudget);let r=0;for(const l of this.pool){if(l.active)continue;const c=this.prng.next()*Math.PI*2,a=1.2+this.prng.next()*2.2;if(l.active=!0,l.x=t,l.y=.55,l.z=e,l.vx=Math.cos(c)*a,l.vy=3.4+this.prng.next()*2.6,l.vz=Math.sin(c)*a,l.rot=this.prng.next()*Math.PI,l.vrot=(this.prng.next()-.5)*12,l.size=.95+this.prng.next()*.6,l.life=0,l.maxLife=.85+this.prng.next()*.45,l.color=s[r%s.length],r+=1,r>=i)break}}reset(){for(const t of this.pool)t.active=!1;this.dustMesh.count=0,this.confettiMesh.count=0,this.shockwave.visible=!1,this.shockwaveAlpha=0}update(t){let e=0,n=0;for(const s of this.pool){if(!s.active)continue;if(s.life+=t,s.life>=s.maxLife){s.active=!1;continue}s.vy-=7.8*t,s.x+=s.vx*t,s.y=Math.max(.05,s.y+s.vy*t),s.z+=s.vz*t,s.vx*=.96,s.vz*=.96,s.rot+=s.vrot*t;const i=1-s.life/s.maxLife;this.dummy.position.set(s.x,s.y,s.z),this.dummy.rotation.set(s.rot,s.rot*.7,0),this.dummy.scale.setScalar(s.size*(.35+.65*i)),this.dummy.updateMatrix(),s.color==="#fff8eb"?(this.dustMesh.setMatrixAt(e,this.dummy.matrix),e+=1):(this.confettiMesh.setMatrixAt(n,this.dummy.matrix),this.colorTmp.set(s.color),this.confettiMesh.setColorAt(n,this.colorTmp),n+=1)}this.dustMesh.count=e,this.dustMesh.instanceMatrix.needsUpdate=!0,this.confettiMesh.count=n,this.confettiMesh.instanceMatrix.needsUpdate=!0,this.confettiMesh.instanceColor&&(this.confettiMesh.instanceColor.needsUpdate=!0),this.shockwaveAlpha>0&&(this.shockwaveRadius+=t*4.6,this.shockwaveAlpha=Math.max(0,this.shockwaveAlpha-t*.95),this.shockwave.scale.setScalar(this.shockwaveRadius),this.shockMat.opacity=this.shockwaveAlpha,this.shockwaveAlpha<=0&&(this.shockwave.visible=!1))}dispose(){for(const t of this.disposables)t.dispose()}}class Yo{group=new vt;disposables=[];baseCanvas;liveCanvas;liveCtx;farmTex;texScale;roomWGame;roomHGame;lastX=-9999;lastY=-9999;lastUploadSec=-1;dirtyTrail=!1;dockProgressRing;dockFlapPivot;dockGlowMat;cabinetHighlightMat;cabinetMesh;dockRingGeo;lastDockProgress=-1;flapAngle=0;constructor(t,e){const n=t.width*Y,s=t.height*Y;this.roomWGame=t.width,this.roomHGame=t.height;const i=xt.render3d.palette,r=U=>(this.disposables.push(U),U),l=[],c=U=>(l.push(U),U);this.texScale=512/Math.max(t.width,t.height);const a=Math.max(1,Math.round(t.width*this.texScale)),f=Math.max(1,Math.round(t.height*this.texScale));this.baseCanvas=document.createElement("canvas"),this.baseCanvas.width=a,this.baseCanvas.height=f;const h=this.baseCanvas.getContext("2d");h.fillStyle=t.floorBase,h.fillRect(0,0,a,f),h.save(),h.globalAlpha=.32,h.fillStyle=t.floorAccent;for(let U=0;U<f;U+=30)h.fillRect(0,U,a,12);h.restore(),this.liveCanvas=document.createElement("canvas"),this.liveCanvas.width=a,this.liveCanvas.height=f,this.liveCtx=this.liveCanvas.getContext("2d"),this.liveCtx.drawImage(this.baseCanvas,0,0),this.farmTex=r(new Kn(this.liveCanvas)),this.farmTex.colorSpace=Oe;const u=new v(r(new Qe(n,s)),r(new z({map:this.farmTex,roughness:.94})));u.rotation.x=-Math.PI*.5,u.position.set(n*.5,0,s*.5),u.receiveShadow=!0,this.group.add(u);const d=new vt,p=c(new z({color:"#d4b483"})),g=c(new z({color:"#a47148"})),m=c(new z({color:"#e9c46a"})),x=c(new z({color:"#ffb703"})),_=c(new z({color:"#52b788"})),w=new v(c(new j(n+.8,.24,.14,1,.03)),g);w.position.set(n*.5,.64,-.35),d.add(w);const S=new v(c(new j(n+.8,.2,.14,1,.03)),g);S.position.set(n*.5,.28,-.35),d.add(S);const A=Math.max(5,Math.floor(n/1.4));for(let U=0;U<=A;U++){const tt=U/A*n,it=new v(c(new j(.18,.92,.18,1,.03)),p);it.position.set(tt,.46,-.35),d.add(it)}for(const U of[-.35,n+.35]){const tt=new v(c(new j(.14,.22,s+.4,1,.03)),g);tt.position.set(U,.55,s*.5),d.add(tt)}for(let U=0;U<4;U++){const tt=1.2+U/3*(n-2.4),it=new v(c(new j(1.1,.64,.72,2,.1)),m);it.position.set(tt,.32,-1.15),d.add(it);const Rt=new v(c(new ct(.06,.06,1.15,6)),_);Rt.position.set(tt+.65,.58,-1.25),d.add(Rt);const $=new v(c(new Et(.24,7,6)),x);$.position.set(tt+.65,1.18,-1.25),d.add($)}const y=new v(r(Se(d)),r(new z({vertexColors:!0,roughness:.88})));if(y.receiveShadow=!0,this.group.add(y),t.puddles.length>0){const U=r(new z({color:"#7a5233",roughness:.32,transparent:!0,opacity:.82}));for(const tt of t.puddles){const it=tt.radius*Y,Rt=new v(r(new ct(it,it,.028,18)),U);Rt.position.set(tt.x*Y,.015,tt.y*Y),this.group.add(Rt)}}const M=t.dock.x*Y,T=t.dock.y*Y,C=xt.dock.radius*Y,P=new v(r(new ct(C,C*1.08,.14,24)),r(new z({color:"#b07d4f",roughness:.84})));P.position.set(M,.07,T),P.receiveShadow=!0,this.group.add(P),this.dockGlowMat=r(new z({color:i.siloGold,emissive:"#65a30d",emissiveIntensity:.22,roughness:.4}));const L=new v(r(new ct(C*1.08,C*1.08,.04,24)),this.dockGlowMat);L.position.set(M,.025,T),this.group.add(L),this.dockFlapPivot=new vt,this.dockFlapPivot.position.set(M,.16,T-C*.45);const F=new v(r(new j(C*1.1,.06,C*.72,2,.02)),r(new z({color:"#8d5b3a",roughness:.72})));F.position.set(0,0,C*.36),this.dockFlapPivot.add(F),this.group.add(this.dockFlapPivot),this.dockRingGeo=new Ee(C*1.12,C*1.28,28,1,Math.PI*.5,.02),this.dockProgressRing=new v(this.dockRingGeo,r(new $t({color:"#ffd166",side:Te}))),this.dockProgressRing.rotation.x=-Math.PI*.5,this.dockProgressRing.position.set(M,.05,T),this.dockProgressRing.visible=!1,this.group.add(this.dockProgressRing);const I=t.cabinet.x*Y,N=t.cabinet.y*Y,k=new vt,H=new v(c(new j(1.42,.62,1.18,3,.1)),c(new z({color:"#c1121f"})));H.position.y=.31,k.add(H);const D=new v(c(new j(1.54,.12,1.28,2,.05)),c(new z({color:"#e9c46a"})));D.position.y=.64,k.add(D);const q=new v(c(new j(.92,.16,.78,3,.07)),c(new z({color:"#52b788"})));q.position.y=.74,k.add(q),this.cabinetMesh=new v(r(Se(k)),r(new z({vertexColors:!0,roughness:.78}))),this.cabinetMesh.position.set(I,0,N),this.cabinetMesh.castShadow=e,this.cabinetMesh.receiveShadow=!0,this.group.add(this.cabinetMesh),this.cabinetHighlightMat=r(new $t({color:"#ffd166",transparent:!0,opacity:0,side:Te}));const G=new v(r(new Ee(.9,1.04,24)),this.cabinetHighlightMat);G.rotation.x=-Math.PI*.5,G.position.set(I,.04,N),this.group.add(G);for(const U of l)U.dispose()}recordFarmTrail(t,e,n,s,i){if(Math.hypot(t-this.lastX,e-this.lastY)>=4){const r=s*.6,l=-Math.sin(n)*r,c=Math.cos(n)*r;this.liveCtx.fillStyle="rgba(130, 94, 52, 0.36)";for(const a of[-1,1]){const f=Math.max(0,Math.min(this.roomWGame,t+l*a))*this.texScale,h=Math.max(0,Math.min(this.roomHGame,e+c*a))*this.texScale;this.liveCtx.beginPath(),this.liveCtx.arc(f,h,Math.max(2,s*.25*this.texScale),0,Math.PI*2),this.liveCtx.fill()}this.lastX=t,this.lastY=e,this.dirtyTrail=!0}this.dirtyTrail&&(this.lastUploadSec<0||i-this.lastUploadSec>=.05)&&(this.farmTex.needsUpdate=!0,this.dirtyTrail=!1,this.lastUploadSec=i)}resetTrail(){this.liveCtx.drawImage(this.baseCanvas,0,0),this.farmTex.needsUpdate=!0,this.lastX=-9999,this.lastY=-9999,this.dirtyTrail=!1,this.lastUploadSec=-1}setDynamicShadows(t){this.cabinetMesh.castShadow=t}getCabinetTopY(){return .68+.14}update(t,e,n,s,i,r){s>=1?(this.dockGlowMat.color.set("#e63946"),this.dockGlowMat.emissive.set("#e63946"),this.dockGlowMat.emissiveIntensity=.45):e?(this.dockGlowMat.color.set("#ffd166"),this.dockGlowMat.emissive.set("#ffd166"),this.dockGlowMat.emissiveIntensity=.6):(this.dockGlowMat.color.set(xt.render3d.palette.siloGold),this.dockGlowMat.emissive.set("#65a30d"),this.dockGlowMat.emissiveIntensity=s>=.5?.36:.2);const l=e?-1.15:0;if(this.flapAngle+=(l-this.flapAngle)*(1-Math.exp(-16*t)),this.dockFlapPivot.rotation.x=this.flapAngle,e&&n>.01){this.dockProgressRing.visible=!0;const c=Math.round(n*32)/32;if(c!==this.lastDockProgress){this.lastDockProgress=c;const a=xt.dock.radius*Y,f=new Ee(a*1.12,a*1.28,28,1,Math.PI*.5,Math.max(.02,c*Math.PI*2));this.dockProgressRing.geometry.dispose(),this.dockProgressRing.geometry=f,this.dockRingGeo=f}}else this.dockProgressRing.visible=!1,this.lastDockProgress=-1;this.cabinetHighlightMat.opacity=i?.5+Math.sin(r*3)*.2:0}dispose(){this.dockRingGeo.dispose();for(const t of this.disposables)t.dispose()}}class qo{group=new vt;disposables=[];baseCanvas;liveCanvas;liveCtx;grassTex;texScale;roomWGame;roomHGame;themeId;lastMowX=-9999;lastMowY=-9999;lastUploadSec=-1;dirtyTrail=!1;dockProgressRing;dockFlapPivot;dockGlowMat;cabinetHighlightMat;cabinetMesh;dockRingGeo;lastDockProgress=-1;flapAngle=0;constructor(t,e){const n=t.width*Y,s=t.height*Y;this.roomWGame=t.width,this.roomHGame=t.height,this.themeId=t.themeId;const i=xt.render3d.palette,r=ut=>(this.disposables.push(ut),ut),l=[],c=ut=>(l.push(ut),ut),a=512;this.texScale=a/Math.max(t.width,t.height);const f=Math.max(1,Math.round(t.width*this.texScale)),h=Math.max(1,Math.round(t.height*this.texScale));this.baseCanvas=document.createElement("canvas"),this.baseCanvas.width=f,this.baseCanvas.height=h;const u=this.baseCanvas.getContext("2d");u.fillStyle=t.floorBase,u.fillRect(0,0,f,h),u.fillStyle="rgba(255,255,255,0.065)";const d=90*this.texScale;for(let ut=0;ut<f;ut+=d*2)u.fillRect(ut,0,d,h);this.drawNonGrassSurface(u),this.liveCanvas=document.createElement("canvas"),this.liveCanvas.width=f,this.liveCanvas.height=h,this.liveCtx=this.liveCanvas.getContext("2d"),this.liveCtx.drawImage(this.baseCanvas,0,0),this.grassTex=r(new Kn(this.liveCanvas)),this.grassTex.colorSpace=Oe;const p=new v(r(new Qe(n,s)),r(new z({map:this.grassTex,roughness:.92,metalness:0})));p.rotation.x=-Math.PI*.5,p.position.set(n*.5,0,s*.5),p.receiveShadow=!0,this.group.add(p);const g=new vt,m=c(new z({color:i.fenceWood})),x=c(new z({color:i.fenceRail})),_=c(new z({color:i.hedgeDark})),w=new v(c(new j(n+.85,.34,s+.85,2,.08)),c(new z({color:"#6b8e4e"})));w.position.set(n*.5,-.18,s*.5),g.add(w);const S=c(new j(.28,1.15,.09,2,.03));for(let ut=.2;ut<=n-.1;ut+=.52){const nt=new v(S,m);nt.position.set(ut,.56,-.16),g.add(nt)}const A=new v(c(new Zt(n+.3,.12,.12)),x);A.position.set(n*.5,.42,-.22),g.add(A);const y=new v(c(new Zt(n+.3,.12,.12)),x);y.position.set(n*.5,.86,-.22),g.add(y);const M=c(new j(.09,1.15,.28,2,.03));for(let ut=.2;ut<=s-.1;ut+=.62){const nt=new v(M,m);nt.position.set(-.16,.56,ut),g.add(nt);const bt=new v(M,m);bt.position.set(n+.16,.56,ut),g.add(bt)}const T=c(new Zt(.12,.12,s));for(const ut of[-.22,n+.22]){const nt=new v(T,x);nt.position.set(ut,.62,s*.5),g.add(nt)}const C=c(new Et(.68,10,8));for(const ut of[n*.14,n*.38,n*.64,n*.88]){const nt=new v(C,_);nt.scale.set(1.3,.85,.72),nt.position.set(ut,.52,-.78),g.add(nt)}const P=new v(c(new ct(.07,.08,1.85,8)),x);P.position.set(n*.86,.92,-.58),g.add(P);const L=new v(c(new j(.45,.42,.38,2,.04)),c(new z({color:"#ffd166"})));if(L.position.set(n*.86,1.88,-.58),g.add(L),t.themeId==="vorgarten"){const ut=new v(c(new ct(.06,.06,1.15,8)),x);ut.position.set(n*.5,.57,-.45),g.add(ut);const nt=new v(c(new j(.55,.38,.36,2,.05)),c(new z({color:"#e63946"})));nt.position.set(n*.5,1.24,-.45),g.add(nt)}else if(t.themeId==="terrasse"){const ut=new v(c(new Zt(n,.03,.03)),c(new z({color:"#4a3222"})));ut.position.set(n*.5,1.65,-.1),g.add(ut);const nt=c(new Et(.11,8,6));for(let bt=0;bt<10;bt++){const Z=.6+(n-1.2)*bt/9,mt=new v(nt,c(new $t({color:bt%2===0?"#ffd166":"#fff8eb"})));mt.position.set(Z,1.56-Math.sin(bt/9*Math.PI)*.14,-.06),g.add(mt)}}else{const ut=new v(c(new ct(.07,.08,2,8)),x);ut.position.set(n*.28,1,-.65),g.add(ut);const nt=new v(c(new Zt(1.1,.1,.1)),x);nt.position.set(n*.28,1.48,-.65),g.add(nt);const bt=new v(c(new Et(.28,10,8)),c(new z({color:"#e9c46a"})));bt.position.set(n*.28,1.98,-.65),g.add(bt);const Z=new v(c(new ct(.26,.44,.28,10)),c(new z({color:"#9e4733"})));Z.position.set(n*.28,2.28,-.65),g.add(Z)}if(t.themeId==="obstwiese"){const ut=c(new z({color:"#b07d4f"}));for(const bt of[n*.18,n*.28]){const Z=new v(c(new j(.62,.48,.5,2,.04)),ut);Z.position.set(bt,.24,-.62),g.add(Z)}const nt=new v(c(new j(.55,.85,.55,2,.06)),c(new z({color:"#f4a261"})));nt.position.set(n*.72,.42,-.68),g.add(nt)}else if(t.themeId==="poolgarten"){const ut=new v(c(new Zt(n*.56,.18,1.35)),c(new z({color:"#4cc9f0"})));ut.position.set(n*.5,.09,-1.05),g.add(ut);const nt=new v(c(new j(n*.62,.24,1.55,2,.05)),c(new z({color:"#e9ecef"})));nt.position.set(n*.5,.02,-1.05),g.add(nt)}if(t.puddles.length>0){const ut=c(new z({color:t.themeId==="poolgarten"?"#4cc9f0":"#6f4e37"}));for(const nt of t.puddles){const bt=new v(c(new ct(nt.radius*Y,nt.radius*Y*1.06,.03,14)),ut);bt.position.set(nt.x*Y,.014,nt.y*Y),g.add(bt)}}const F=t.dock.x*Y,I=t.dock.y*Y,N=xt.dock.radius*Y,k=new v(c(new j(N*1.92,.16,N*1.92,2,.05)),c(new z({color:i.compostWood})));k.position.set(F,.08,I),g.add(k);const H=new v(c(new Zt(N*1.54,.08,N*1.54)),c(new z({color:"#4e342e"})));H.position.set(F,.135,I),g.add(H);const D=new v(c(new Et(.2,8,6)),c(new z({color:"#52b788"})));D.scale.set(1.25,.28,.72),D.position.set(F,.19,I),g.add(D);const q=new v(r(Se(g)),r(new z({vertexColors:!0,roughness:.88,metalness:.02})));q.receiveShadow=!0,q.castShadow=!1,this.group.add(q);const G=new vt;G.position.set(F,0,I),this.dockGlowMat=r(new z({color:i.compostRim,emissive:i.compostRim,emissiveIntensity:.22,roughness:.45}));const U=new v(r(new me(N*1.08,.048,8,28)),this.dockGlowMat);U.rotation.x=Math.PI*.5,U.position.y=.12,G.add(U),this.dockRingGeo=r(new Ee(N*1.12,N*1.28,28,1,Math.PI*.5,.001)),this.dockProgressRing=new v(this.dockRingGeo,r(new $t({color:"#70e000",side:Te,transparent:!0,opacity:.95}))),this.dockProgressRing.rotation.x=-Math.PI*.5,this.dockProgressRing.position.y=.1,this.dockProgressRing.visible=!1,G.add(this.dockProgressRing),this.dockFlapPivot=new vt,this.dockFlapPivot.position.set(0,.16,-N*.96);const tt=new v(r(new j(.76,.06,.24,2,.02)),r(new z({color:"#4caf50",roughness:.6})));tt.position.set(0,.02,.06),this.dockFlapPivot.add(tt),G.add(this.dockFlapPivot),this.group.add(G);const it=t.cabinet.x*Y,Rt=t.cabinet.y*Y,$=xt.cat.cabinetRadius*Y,ft=.68,wt=new vt,gt=new v(c(new j($*2.05,ft,$*1.5,3,.07)),c(new z({color:i.shedWood})));gt.position.y=ft*.5,wt.add(gt);const at=new v(c(new j($*2.2,.14,$*1.66,2,.04)),c(new z({color:i.shedRoof})));at.position.y=ft+.03,wt.add(at);const kt=new v(c(new j($*1.58,.14,$*1.12,3,.06)),c(new z({color:i.cabinetCushion})));kt.position.y=ft+.12,wt.add(kt),this.cabinetMesh=new v(r(Se(wt)),r(new z({vertexColors:!0,roughness:.84}))),this.cabinetMesh.position.set(it,0,Rt),this.cabinetMesh.castShadow=e,this.cabinetMesh.receiveShadow=!0,this.group.add(this.cabinetMesh);for(const ut of l)ut.dispose();this.cabinetHighlightMat=r(new $t({color:"#ff9f1c",transparent:!0,opacity:0}));const ee=new v(r(new me(xt.cat.pickupDistance*Y,.035,8,32)),this.cabinetHighlightMat);ee.rotation.x=Math.PI*.5,ee.position.set(it,.04,Rt),this.group.add(ee)}drawNonGrassSurface(t){if(this.themeId==="vorgarten")for(let e=0;e<6;e++){const n=(this.roomHGame-80-e*110)*this.texScale,s=(this.roomWGame*.5+Math.sin(e*.9)*90)*this.texScale;t.fillStyle="#e5dccb",t.strokeStyle="#9c8c79",t.lineWidth=2,t.beginPath(),t.ellipse(s,n,36*this.texScale,22*this.texScale,.1*e,0,Math.PI*2),t.fill(),t.stroke()}else if(this.themeId==="terrasse"){const e=this.roomWGame*.18*this.texScale,n=this.roomHGame*.28*this.texScale,s=this.roomWGame*.64*this.texScale,i=this.roomHGame*.34*this.texScale;t.fillStyle="#d8b78c",t.fillRect(e,n,s,i),t.strokeStyle="#b48d61",t.lineWidth=1.5;for(let r=n;r<n+i;r+=16)t.beginPath(),t.moveTo(e,r),t.lineTo(e+s,r),t.stroke();t.strokeStyle="#9c7152",t.lineWidth=3,t.strokeRect(e,n,s,i)}else if(this.themeId==="obstwiese")for(let e=0;e<6;e++){const n=(this.roomHGame-90-e*115)*this.texScale,s=(this.roomWGame*.5+Math.cos(e*.8)*110)*this.texScale;t.fillStyle="#d2b48c",t.beginPath(),t.ellipse(s,n,44*this.texScale,28*this.texScale,0,0,Math.PI*2),t.fill()}else if(this.themeId==="poolgarten"){const e=this.roomWGame*.14*this.texScale,n=this.roomHGame*.22*this.texScale,s=this.roomWGame*.72*this.texScale,i=this.roomHGame*.22*this.texScale;t.fillStyle="#e5e0d5",t.fillRect(e,n,s,i),t.strokeStyle="#c2bbb0",t.lineWidth=2,t.strokeRect(e,n,s,i)}else{const e=this.roomWGame*.16*this.texScale,n=this.roomHGame*.3*this.texScale,s=this.roomWGame*.68*this.texScale,i=this.roomHGame*.34*this.texScale;t.fillStyle="rgba(139,94,52,0.22)",t.fillRect(e,n,s,i),t.strokeStyle="#7f5539",t.lineWidth=4,t.strokeRect(e,n,s,i)}}recordMowTrail(t,e,n,s){if(Math.hypot(t-this.lastMowX,e-this.lastMowY)>=4){const i=Math.max(0,Math.min(this.roomWGame,t))*this.texScale,r=Math.max(0,Math.min(this.roomHGame,e))*this.texScale;this.liveCtx.fillStyle=xt.render3d.palette.grassMowed,this.liveCtx.beginPath(),this.liveCtx.arc(i,r,Math.max(2,n*1.02*this.texScale),0,Math.PI*2),this.liveCtx.fill(),this.drawNonGrassSurface(this.liveCtx),this.lastMowX=t,this.lastMowY=e,this.dirtyTrail=!0}this.dirtyTrail&&(this.lastUploadSec<0||s-this.lastUploadSec>=.05)&&(this.grassTex.needsUpdate=!0,this.dirtyTrail=!1,this.lastUploadSec=s)}resetTrail(){this.liveCtx.drawImage(this.baseCanvas,0,0),this.grassTex.needsUpdate=!0,this.lastMowX=-9999,this.lastMowY=-9999,this.dirtyTrail=!1,this.lastUploadSec=-1}setDynamicShadows(t){this.cabinetMesh.castShadow=t}getCabinetTopY(){return .68+.2}update(t,e,n,s,i,r){s>=1?(this.dockGlowMat.color.set("#e63946"),this.dockGlowMat.emissive.set("#e63946"),this.dockGlowMat.emissiveIntensity=.45):e?(this.dockGlowMat.color.set("#70e000"),this.dockGlowMat.emissive.set("#70e000"),this.dockGlowMat.emissiveIntensity=.65):(this.dockGlowMat.color.set(xt.render3d.palette.compostRim),this.dockGlowMat.emissive.set(xt.render3d.palette.compostRim),this.dockGlowMat.emissiveIntensity=s>=.5?.4:.2);const l=e?-1.15:0;if(this.flapAngle+=(l-this.flapAngle)*(1-Math.exp(-16*t)),this.dockFlapPivot.rotation.x=this.flapAngle,e&&n>.01){this.dockProgressRing.visible=!0;const c=Math.round(n*32)/32;if(c!==this.lastDockProgress){this.lastDockProgress=c;const a=xt.dock.radius*Y,f=new Ee(a*1.12,a*1.28,28,1,Math.PI*.5,Math.max(.02,c*Math.PI*2));this.dockProgressRing.geometry.dispose(),this.dockProgressRing.geometry=f,this.dockRingGeo=f}}else this.dockProgressRing.visible=!1,this.lastDockProgress=-1;this.cabinetHighlightMat.opacity=i?.5+Math.sin(r*3)*.2:0}dispose(){this.dockRingGeo.dispose();for(const t of this.disposables)t.dispose()}}function lg(o,t,e,n){const s=new vt,i=(u,d=.72,p=.04)=>n(new z({color:u,roughness:d,metalness:p})),r=u=>(u.castShadow=e,u.receiveShadow=!0,s.add(u),u),l=(u,d,p,g,m,x,_,w)=>{const S=r(new v(n(new j(u,d,p,2,g)),m));return S.position.set(x,_,w),S},c=(u,d,p,g,m,x,_,w=14)=>{const S=r(new v(n(new ct(u,d,p,w)),g));return S.position.set(m,x,_),S},a=(u,d,p,g,m)=>{const x=r(new v(n(new Et(u,9,7)),d));return x.position.set(p,g,m),x},f=(u,d,p,g,m,x)=>{const _=r(new v(n(new me(u,d,8,18)),p));return _.position.set(g,m,x),_},h=u=>{const d=i("#ffd166",.4,.35);c(.3,.26,.16,d,0,u,0,10);const p=n(new Yt(.1,.22,5));for(let g=0;g<5;g++){const m=Math.PI*2*g/5,x=new v(p,d);x.position.set(Math.cos(m)*.22,u+.16,Math.sin(m)*.22),s.add(x)}};switch(o){case"muschel":case"perlenmuschel":{a(.84,i(o==="perlenmuschel"?"#ffd166":t,.55),0,.3,0).scale.set(1.05,.48,.92),o==="perlenmuschel"&&a(.3,i("#fffaf0",.2,.25),0,.62,.14);break}case"seestern":{const u=i(t,.72);a(.34,u,0,.2,0).scale.set(1,.65,1);for(let d=0;d<5;d++){const p=Math.PI*2*d/5,g=r(new v(n(new Yt(.24,.92,6)),u));g.position.set(Math.cos(p)*.46,.18,Math.sin(p)*.46),g.rotation.z=-Math.PI*.5,g.rotation.y=-p}break}case"sandfoermchen":{c(.66,.84,.52,i(t,.52),0,.26,0,12),c(.38,.5,.26,i("#fffaf0",.55),0,.6,0,12);break}case"flipflop":{l(.86,.2,1.72,.09,i(t,.65),0,.1,0);const u=i("#ffd166",.6);l(.62,.12,.18,.05,u,0,.26,-.26);break}case"schwimmring":case"rettungsring":{const u=f(.66,.24,i(o==="rettungsring"?"#fffaf0":t,.45),0,.24,0);if(u.rotation.x=Math.PI*.5,o==="rettungsring"){const d=i("#e63946",.55);for(let p=0;p<4;p++){const g=Math.PI*p/2;l(.28,.52,.28,.06,d,Math.cos(g)*.66,.24,Math.sin(g)*.66)}}break}case"sandburg":{const u=i("#d9b372",.94);l(1.5,.68,1.38,.1,u,0,.34,0);for(const[p,g]of[[-.58,-.52],[.58,-.52],[-.58,.52],[.58,.52]])c(.26,.3,1.1,u,p,.55,g,10);c(.05,.05,.65,i("#5c4033",.8),0,1,0,6);const d=new v(n(new Yt(.18,.36,3)),i("#e63946",.7));d.rotation.z=-Math.PI*.5,d.position.set(.18,1.24,0),s.add(d);break}case"sonnenschirm_strand":{c(.08,.1,1.45,i("#8b5e34",.75),0,.72,0,8);const u=r(new v(n(new Yt(.95,.48,10)),i("#e63946",.68)));u.position.y=1.45;const d=a(.16,i("#fffaf0",.6),0,1.72,0);d.castShadow=!1;break}case"strandkorb":{l(1.56,.46,1.34,.1,i("#2a9d8f",.78),0,.23,0),l(1.52,1.22,.42,.12,i("#2a9d8f",.78),0,.88,-.46),l(1.32,.24,.92,.08,i("#fffaf0",.9),0,.54,.12),l(1.54,.22,1.22,.1,i("#f4a261",.75),0,1.42,-.06);break}case"surfbrett":{l(.84,.14,1.9,.07,i("#00b4d8",.38),0,.16,0).scale.set(1,1,1),l(.18,.16,1.72,.04,i("#ffd166",.45),0,.18,0);break}case"rettungsboot":{const u=l(1.9,.66,1.12,.28,i("#ff595e",.5),0,.36,0);u.castShadow=e,l(1.42,.38,.76,.14,i("#fffaf0",.6),0,.66,0),h(1.16);break}case"eiswaffel":{const u=r(new v(n(new Yt(.46,1.1,10)),i("#d4a373",.88)));u.rotation.x=Math.PI*.5,u.position.set(0,.36,.26),a(.46,i(t,.45),0,.46,-.42);break}case"kieselstein":{a(.8,i(t,.86),0,.28,0).scale.set(1.1,.46,.84);break}case"sonnenbrille_teil":{const u=i(t,.25,.3);l(.68,.4,.18,.08,u,-.42,.26,0),l(.68,.4,.18,.08,u,.42,.26,0),l(.32,.1,.12,.04,u,0,.32,0);break}case"kuehlbox":{l(1.68,.9,1.12,.12,i("#3a86ff",.45),0,.45,0),l(1.74,.24,1.18,.08,i("#fffaf0",.42),0,.96,0);break}case"luftmatratze":{l(1.06,.24,1.84,.12,i("#06d6a0",.48),0,.14,0),l(.88,.22,.36,.09,i("#ffd166",.5),0,.28,-.66);break}case"eiswagen":{l(1.82,1.15,1.24,.14,i("#fffaf0",.42),0,.72,0),l(1.74,.32,1.18,.08,i("#ff70a6",.48),0,1.22,0),a(.28,i("#ffd166",.45),0,1.56,0);const u=i("#2b2d42",.85);for(const[d,p]of[[-.58,-.64],[.58,-.64],[-.58,.64],[.58,.64]])c(.24,.24,.16,u,d,.24,p,10).rotation.x=Math.PI*.5;break}case"leuchtturm":{c(.56,.84,1.1,i("#f8fafc",.55),0,.55,0,16),c(.46,.58,.68,i("#e63946",.52),0,1.44,0,16),c(.42,.42,.38,i("#ffd166",.25),0,1.94,0,14),r(new v(n(new Yt(.52,.44,14)),i("#e63946",.5))).position.y=2.34,h(2.68);break}case"treibholz":{const u=c(.28,.34,1.72,i(t,.92),0,.26,0,9);u.rotation.z=Math.PI*.5;break}case"drachen":{const u=l(1.16,.1,1.16,.04,i(t,.62),0,.12,0);u.rotation.y=Math.PI*.25;break}case"picknickkorb":{l(1.62,.8,1.18,.12,i("#b07d4f",.85),0,.4,0),l(1.48,.16,.36,.04,i("#e63946",.8),0,.82,0);break}case"strandzelt":{a(.92,i("#4ea8de",.72),0,.1,0).scale.set(1,.88,.92);const d=l(.92,.72,.16,.06,i("#2b2d42",.9),0,.34,.72);d.castShadow=!1;break}case"katamaran":{const u=i("#f8fafc",.45);for(const d of[-.54,.54])l(.36,.36,1.78,.14,u,d,.24,0);l(1.1,.14,.96,.05,i("#00b4d8",.55),0,.38,0),c(.05,.06,1.65,i("#94a3b8",.4),0,1.15,-.1,8);break}case"strandhuette":{l(1.68,1.36,1.44,.1,i("#f4a261",.72),0,.68,0);const u=r(new v(n(new Yt(1.36,.78,4)),i("#e63946",.6)));u.position.y=1.72,u.rotation.y=Math.PI*.25,l(.56,.84,.08,.03,i("#fffaf0",.6),0,.44,.72),h(2.26);break}case"seilrolle":{c(.72,.72,.44,i(t,.9),0,.22,0,14),c(.26,.26,.48,i("#7f5539",.85),0,.24,0,10);break}case"boje_klein":{c(.6,.68,.86,i(t,.48),0,.43,0,14),c(.64,.64,.18,i("#fffaf0",.55),0,.46,0,14);break}case"fischkiste":{l(1.68,.66,1.18,.08,i("#5c9ead",.78),0,.33,0),a(.32,i("#a8dadc",.38),-.25,.7,0).scale.set(1.4,.45,.6);break}case"holzfass":{c(.66,.66,1.18,i("#7f4f24",.86),0,.59,0,14);for(const u of[.28,.88]){const d=f(.67,.06,i("#343a40",.4,.6),0,u,0);d.rotation.x=Math.PI*.5}break}case"poller":{c(.46,.58,.92,i("#495057",.5,.5),0,.46,0,14),c(.62,.58,.22,i("#343a40",.48,.55),0,.98,0,14);break}case"segelboot":{l(1.12,.46,1.72,.2,i("#e76f51",.5),0,.24,0),c(.06,.07,1.55,i("#6f4518",.8),0,1.1,0,8);const u=r(new v(n(new Yt(.62,1.28,3)),i("#fffaf0",.85)));u.position.set(.24,1.12,.08),u.scale.set(.2,1,1);break}case"hafenkran":{l(1.16,1.1,1.16,.1,i("#f7b801",.48),0,.55,0),l(.32,.34,1.88,.06,i("#e63946",.48),0,1.32,.12);break}case"fischkutter":{l(1.86,.72,1.18,.24,i("#457b9d",.52),0,.36,0),l(.84,.76,.84,.1,i("#fffaf0",.55),-.18,1.02,0),c(.14,.16,.52,i("#e63946",.55),.34,1.24,0,10),h(1.62);break}case"goldmuenze":{c(.8,.8,.2,i(t,.26,.65),0,.14,0,18),c(.5,.5,.06,i("#b07d16",.35,.55),0,.26,0,16);break}case"flaschenpost":{const u=c(.34,.36,1.32,i(t,.22),0,.34,0,12);u.rotation.x=Math.PI*.5,c(.18,.2,.36,i("#8b5e34",.88),0,.34,-.78,10).rotation.x=Math.PI*.5;break}case"kompass":{c(.78,.78,.22,i(t,.38,.45),0,.14,0,18),c(.58,.58,.08,i("#fffaf0",.5),0,.26,0,16),l(.16,.08,.66,.02,i("#e63946",.5),0,.31,-.1);break}case"fernrohr":{const u=c(.24,.34,1.78,i(t,.4,.4),0,.32,0,12);u.rotation.z=Math.PI*.5;for(const d of[-.36,.28]){const p=f(.32,.06,i("#ffd166",.3,.6),d,.32,0);p.rotation.y=Math.PI*.5}break}case"schatztruhe":{l(1.74,.82,1.18,.1,i("#6f4518",.76),0,.41,0);const u=c(.58,.58,1.74,i("#8b5e34",.74),0,.82,0,12);u.rotation.z=Math.PI*.5,u.scale.set(1,.58,1),l(.28,.28,.1,.04,i("#ffd166",.3,.6),0,.72,.62);break}case"kanone":{const u=c(.26,.38,1.66,i("#343a40",.42,.6),0,.58,0,14);u.rotation.x=Math.PI*.5;const d=i("#6f4518",.8);for(const p of[-.48,.48])c(.38,.38,.16,d,p,.38,0,12).rotation.z=Math.PI*.5;break}case"palme":{c(.24,.34,1.55,i("#8b5e34",.9),0,.78,0,10);const u=i("#386641",.82);for(let d=0;d<6;d++){const p=Math.PI*2*d/6,g=l(.95,.14,.38,.06,u,Math.cos(p)*.56,1.56,Math.sin(p)*.56);g.rotation.y=-p,g.rotation.z=-.25}break}case"anker":{const u=i("#4a5568",.45,.55);l(.26,.3,1.52,.08,u,0,.2,0),l(.96,.24,.24,.07,u,0,.2,-.44),l(1.16,.24,.26,.08,u,0,.2,.56);break}case"piratenschiff":{l(1.94,.78,1.18,.26,i("#582f0e",.75),0,.4,0),c(.08,.1,1.9,i("#6f4518",.8),0,1.48,0,8),l(.12,1,.96,.04,i("#fffaf0",.86),.18,1.58,0),l(.08,.36,.52,.02,i("#2b2d42",.7),.22,2.26,0),h(2.58);break}case"aufziehkrabbe":{const u=i("#e63946",.42,.2);a(.76,u,0,.42,0).scale.set(.92,.6,1.24);for(const p of[-.56,.56])a(.22,i("#fffdf7",.45),.52,.86,p*.6),a(.1,i("#1f1916",.4),.7,.88,p*.6),a(.32,u,.68,.38,p*1.15).scale.set(1.2,.72,.9);break}default:return null}return s}function cg(o,t,e,n){const s=new vt,i=(h,u=.72,d=.04)=>n(new z({color:h,roughness:u,metalness:d})),r=h=>(h.castShadow=e,h.receiveShadow=!0,s.add(h),h),l=(h,u,d,p,g,m,x,_)=>{const w=r(new v(n(new j(h,u,d,2,p)),g));return w.position.set(m,x,_),w},c=(h,u,d,p,g,m,x,_=12)=>{const w=r(new v(n(new ct(h,u,d,_)),p));return w.position.set(g,m,x),w},a=(h,u,d,p,g)=>{const m=r(new v(n(new Et(h,9,7)),u));return m.position.set(d,p,g),m},f=h=>{const u=i("#ffd166",.38,.35);c(.3,.26,.16,u,0,h,0,10);const d=n(new Yt(.1,.22,5));for(let p=0;p<5;p++){const g=Math.PI*2*p/5,m=new v(d,u);m.position.set(Math.cos(g)*.22,h+.16,Math.sin(g)*.22),s.add(m)}};switch(o){case"ei":a(.7,i(t,.52),0,.58,0).scale.set(.84,1.12,.84);break;case"maiskolben":{const h=r(new v(n(new ct(.32,.28,1.4,10)),i(t,.72)));h.rotation.z=Math.PI*.5,h.position.y=.34,r(new v(n(new j(.8,.18,.56,2,.08)),i("#52b788",.84))).position.set(-.34,.24,0);break}case"futtereimer":c(.68,.52,1.02,i(t,.55),0,.52,0),r(new v(n(new me(.62,.06,6,14,Math.PI)),i("#2b2d42"))).position.y=.96;break;case"gummistiefel":l(.56,1.06,.54,.14,i(t,.38),-.14,.62,0),l(1.06,.44,.54,.16,i(t,.38),.18,.28,0),l(1.12,.14,.56,.05,i("#2b2d42",.8),.18,.08,0);break;case"milchkanne":c(.5,.54,1.02,i("#cbd5e1",.32,.55),0,.52,0),c(.32,.42,.36,i("#94a3b8",.32,.55),0,1.18,0),c(.36,.36,.16,i("#e63946",.48),0,1.4,0);break;case"strohballen":l(1.56,.92,1.1,.14,i("#e9c46a",.94),0,.46,0),l(.14,.96,1.14,.04,i("#9c6644"),-.36,.46,0),l(.14,.96,1.14,.04,i("#9c6644"),.36,.46,0);break;case"holztrog":l(1.72,.56,1.02,.1,i("#8d5b3a",.84),0,.28,0),l(1.48,.18,.78,.05,i("#4cc9f0",.2),0,.54,0);break;case"zaun_kiste":l(1.54,1.04,1.18,.1,i("#b07d4f",.82),0,.52,0);break;case"pferdewagen":l(1.74,.64,1.18,.1,i("#9c6644",.82),0,.62,0);for(const h of[-.56,.56])for(const u of[-.62,.62]){const d=c(.28,.28,.16,i("#5c4033"),h,.28,u,10);d.rotation.x=Math.PI*.5}break;case"huehnerstall":{l(1.68,1,1.38,.1,i("#c85a3a",.82),0,.5,0);const h=r(new v(n(new Yt(1.36,.9,4)),i("#e9c46a",.9)));h.rotation.y=Math.PI*.25,h.position.y=1.44,l(.54,.62,.16,.08,i("#5c4033"),0,.32,.68),f(2.02);break}case"karotte":{const h=r(new v(n(new Yt(.36,1.48,8)),i(t,.72)));h.rotation.z=Math.PI*.5,h.position.y=.34,a(.26,i("#52b788",.86),-.78,.34,0);break}case"radieschen":a(.62,i(t,.62),0,.52,0),a(.28,i("#52b788",.85),0,1.18,0).scale.set(.8,1.2,.8);break;case"gemuesekiste":l(1.48,.64,1.12,.08,i(t,.84),0,.32,0),a(.26,i("#e63946"),-.34,.74,0),a(.26,i("#52b788"),0,.74,.12),a(.26,i("#f77f00"),.34,.74,-.06);break;case"kohlkopf":a(.76,i(t,.86),0,.62,0).scale.set(1.06,.86,1.02);break;case"vogelscheuche_klein":c(.12,.12,1.48,i("#7f5539"),0,.74,0,8),l(1.46,.24,.22,.08,i("#e76f51"),0,.92,0),a(.32,i("#e9c46a"),0,1.38,0),c(.46,.46,.18,i("#8d5b3a"),0,1.68,0);break;case"fruehbeet":l(1.7,.58,1.16,.1,i("#7f5539"),0,.29,0),l(1.52,.22,.98,.06,i("#bce6f5",.22),0,.64,0);break;case"feld_anhaenger":l(1.7,.64,1.24,.1,i("#388e3c",.52),0,.64,0),l(1.5,.32,1.06,.1,i("#e9c46a",.92),0,1.06,0);for(const h of[-.52,.52])for(const u of[-.66,.66]){const d=c(.3,.3,.2,i("#2b2d42"),h,.3,u,10);d.rotation.x=Math.PI*.5}break;case"bauerngarten_haus":{l(1.66,1.02,1.4,.1,i("#a66d4a",.84),0,.51,0);const h=r(new v(n(new Yt(1.36,.9,4)),i("#52b788",.82)));h.rotation.y=Math.PI*.25,h.position.y=1.44,l(.52,.62,.16,.08,i("#e9c46a"),0,.32,.68),f(2.02);break}case"weizenbuendel":c(.42,.48,1.38,i(t,.92),0,.69,0,10),c(.46,.46,.18,i("#e63946"),0,.72,0,10);break;case"mistgabel":l(1.42,.14,.16,.06,i("#9c6644"),-.1,.22,0),l(.18,.14,.88,.05,i("#778da9",.38,.5),.56,.22,0);for(const h of[-.34,0,.34])l(.52,.1,.1,.03,i("#778da9",.38,.5),.84,.22,h);break;case"holzwagenrad":{const h=r(new v(n(new me(.72,.14,8,16)),i("#8b5e34",.84)));h.rotation.x=Math.PI*.5,h.position.y=.2;break}case"futterkrippe":l(1.7,.56,.98,.1,i("#9c6644"),0,.28,0),l(1.48,.28,.78,.08,i("#e9c46a",.94),0,.62,0);break;case"heupresse":l(1.7,.88,1.24,.16,i("#2a9d8f",.5),0,.68,0),l(.68,.56,1,.08,i("#e9c46a",.92),-.4,.7,0);for(const h of[-.52,.52])for(const u of[-.66,.66]){const d=c(.28,.28,.22,i("#2b2d42"),h,.28,u,10);d.rotation.x=Math.PI*.5}break;case"rote_scheune":{l(1.76,1.12,1.46,.1,i("#c1121f",.72),0,.56,0);const h=r(new v(n(new Yt(1.44,.92,4)),i("#780000",.78)));h.rotation.y=Math.PI*.25,h.position.y=1.54,l(.68,.74,.16,.08,i("#e9c46a"),0,.38,.72),f(2.12);break}case"wollknauel":a(.74,i(t,.94),0,.64,0);break;case"kleeblatt":for(const[h,u]of[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]])a(.36,i(t,.85),h,.24,u).scale.set(1,.45,1);break;case"kuhglocke":l(.92,.88,.62,.14,i(t,.38,.4),0,.54,0),a(.18,i("#2b2d42"),0,.16,0);break;case"schaf_figur":a(.68,i("#f8fafc",.96),0,.58,0).scale.set(1.1,.9,.95),a(.34,i("#2b2d42",.8),.66,.74,0);for(const[h,u]of[[-.34,-.28],[.34,-.28],[-.34,.28],[.34,.28]])c(.1,.1,.4,i("#2b2d42"),h,.2,u,6);break;case"weidezaun":for(const h of[-.66,0,.66])l(.2,1.06,.2,.05,i("#8b5e34"),h,.53,0);l(1.76,.18,.14,.04,i("#b08968"),0,.78,0),l(1.76,.18,.14,.04,i("#b08968"),0,.36,0);break;case"wasserfass_wagen":{const h=c(.54,.54,1.48,i("#457b9d",.45,.2),0,.72,0,12);h.rotation.z=Math.PI*.5;for(const u of[-.48,.48])for(const d of[-.64,.64]){const p=c(.3,.3,.2,i("#2b2d42"),u,.3,d,10);p.rotation.x=Math.PI*.5}break}case"windmuehle":{c(.42,.72,1.72,i("#e9d8a6",.85),0,.86,0,12);const h=n(new j(.24,1.62,.08,1,.02)),u=i("#9c6644");r(new v(h,u)).position.set(0,1.24,.58);const p=r(new v(h,u));p.position.set(0,1.24,.58),p.rotation.z=Math.PI*.5,f(1.82);break}case"brezel":{const h=r(new v(n(new me(.58,.2,8,14)),i(t,.82)));h.rotation.x=Math.PI*.5,h.position.y=.22;break}case"marmeladenglas":c(.5,.5,.92,i(t,.28),0,.46,0,12),c(.54,.54,.22,i("#fffaf0",.65),0,.98,0,12);break;case"riesenkuerbis":a(.76,i("#f0711f",.78),0,.62,0).scale.set(1.12,.82,1.06),c(.12,.14,.34,i("#3f6e34"),0,1.28,0,8);break;case"festtisch":l(1.76,.22,1.04,.06,i("#c9a67f"),0,.78,0);for(const[h,u]of[[-.64,-.36],[.64,-.36],[-.64,.36],[.64,.36]])l(.16,.72,.16,.04,i("#8b5e34"),h,.36,u);break;case"maehdrescher":l(1.56,.82,1.18,.14,i("#d62828",.48),-.1,.74,0),l(.58,.46,.92,.08,i("#bfe7f6",.25),.28,1.24,0),l(.42,.36,1.66,.08,i("#ffd166",.45),.82,.32,0);for(const h of[-.54,.3])for(const u of[-.64,.64]){const d=c(.32,.32,.22,i("#2b2d42"),h,.32,u,10);d.rotation.x=Math.PI*.5}break;case"erntefest_zelt":{l(1.66,.98,1.4,.1,i("#e9d8a6",.9),0,.49,0);const h=r(new v(n(new Yt(1.42,.98,4)),i("#f4a261",.85)));h.rotation.y=Math.PI*.25,h.position.y=1.44,l(.56,.64,.16,.08,i("#c1121f"),0,.32,.68),f(2.04);break}case"hufeisen":{const h=r(new v(n(new me(.62,.18,8,14,Math.PI*1.45)),i("#ffb703",.35,.45)));h.rotation.x=Math.PI*.5,h.rotation.z=Math.PI*.78,h.position.y=.22;break}case"aufziehkueken":a(.68,i("#ffd166",.85),0,.62,0),r(new v(n(new Yt(.2,.4,6)),i("#f77f00"))).rotation.z=-Math.PI*.5,s.children[s.children.length-1].position.set(.72,.64,0),a(.18,i("#e63946"),0,1.32,0);break;default:return null}return s}function hg(o,t,e,n){const s=new vt,i=(l,c=.78,a=.04)=>n(new z({color:l,roughness:c,metalness:a})),r=l=>(l.castShadow=e,l.receiveShadow=!0,s.add(l),l);switch(o){case"loewenzahn":{const l=i("#386641",.9),c=n(new Et(.42,7,5));for(let h=0;h<4;h++){const u=h*Math.PI/2+.4,d=new v(c,l);d.scale.set(1.4,.25,.55),d.position.set(Math.cos(u)*.58,.14,Math.sin(u)*.58),d.rotation.y=-u,s.add(d)}const a=r(new v(n(new ct(.76,.5,.42,10)),i(t,.7)));a.position.y=.38;const f=new v(n(new Et(.32,8,6)),i("#f48c06",.8));return f.scale.set(1,.5,1),f.position.y=.6,s.add(f),s}case"gaensebluemchen":{const l=n(new Et(.34,7,5)),c=i(t,.82);for(let f=0;f<6;f++){const h=f*Math.PI/3,u=new v(l,c);u.scale.set(1.25,.32,.62),u.position.set(Math.cos(h)*.52,.24,Math.sin(h)*.52),u.rotation.y=-h,s.add(u)}const a=r(new v(n(new Et(.36,8,6)),i("#ffb703",.75)));return a.scale.set(1,.55,1),a.position.y=.3,s}case"laubhaufen":{const l=n(new Et(.55,8,6)),c=[t,"#e9c46a","#a44a3f"];for(let a=0;a<5;a++){const f=a*Math.PI*2/5,h=r(new v(l,i(c[a%c.length],.92)));h.scale.set(1.05,.42,.82),h.position.set(Math.cos(f)*.36,.2+a%2*.14,Math.sin(f)*.36)}return s}case"blumentopf":{const l=r(new v(n(new ct(.76,.54,.88,12)),i(t,.8)));l.position.y=.44;const c=new v(n(new ct(.66,.66,.1,10)),i("#5c4033",.95));c.position.y=.86,s.add(c);const a=new v(n(new Et(.32,8,6)),i("#ff70a6",.72));return a.position.y=1.15,s.add(a),s}case"giesskanne":{const l=r(new v(n(new ct(.58,.62,.9,12)),i("#2a9d8f",.55)));l.position.y=.45;const c=new v(n(new ct(.14,.08,.85,8)),i("#1f7a6e",.6));c.rotation.z=-.95,c.position.set(.68,.58,0),s.add(c);const a=new v(n(new me(.42,.08,6,12)),i("#ffd166",.6));return a.position.set(-.46,.62,0),s.add(a),s}case"gartenzwerg":{const l=r(new v(n(new ct(.44,.58,.78,10)),i("#3a86ff",.72)));l.position.y=.39;const c=new v(n(new Et(.34,8,6)),i("#fffdf7",.92));c.position.set(0,.72,.28),s.add(c);const a=new v(n(new Et(.36,10,8)),i("#f0c8a8",.8));a.position.y=.98,s.add(a);const f=r(new v(n(new Yt(.44,.95,10)),i("#d62828",.72)));return f.position.y=1.56,s}case"gartenbank":{const l=n(new Zt(.14,.58,.82)),c=i("#6f4e37",.82);for(const h of[-.74,.74])r(new v(l,c)).position.set(h,.29,0);const a=r(new v(n(new j(1.82,.16,.86,2,.05)),i("#c9936c",.76)));return a.position.y=.62,r(new v(n(new j(1.82,.66,.14,2,.04)),i("#a47148",.76))).position.set(0,1,-.36),s}case"hecke":{const l=r(new v(n(new j(1.82,1.18,1.18,3,.28)),i("#2d5a27",.92)));l.position.y=.59;const c=n(new Et(.34,8,6)),a=i("#52b788",.9),f=n(new Et(.13,6,5)),h=i("#ff70a6",.75);for(const[u,d]of[[-.5,.22],[.1,-.25],[.55,.15]]){const p=new v(c,a);p.position.set(u,1.1,d),s.add(p);const g=new v(f,h);g.position.set(u,1.15,d+.3),s.add(g)}return s}case"holzkarren":{const l=r(new v(n(new j(1.72,.78,1.24,2,.08)),i("#8b5e34",.82)));l.position.y=.62;const c=n(new ct(.32,.32,.18,12)),a=i("#2b211b",.85);for(const h of[-.66,.66]){const u=new v(c,a);u.rotation.x=Math.PI*.5,u.position.set(-.2,.32,h),s.add(u)}const f=new v(n(new Zt(.65,.12,.14)),i("#d4a373",.78));return f.position.set(1.02,.52,0),s.add(f),s}case"gartentor":{const l=n(new j(.32,1.85,.36,2,.06)),c=i("#8f5e3b",.78);for(const d of[-.82,.82])r(new v(l,c)).position.set(d,.925,0);const a=r(new v(n(new me(.82,.16,8,16,Math.PI)),i("#a47148",.76)));a.position.y=1.82;const f=new v(n(new j(1.38,1.22,.14,2,.04)),i("#d4a373",.78));f.position.y=.68,s.add(f);const h=i("#ffd166",.4,.32),u=new v(n(new ct(.3,.25,.18,10)),h);return u.position.y=2.86,s.add(u),s}case"tannenzapfen":{const l=r(new v(n(new Yt(.64,1.28,9)),i(t,.9)));l.position.y=.64;const c=new v(n(new me(.42,.12,6,10)),i("#a47148",.86));return c.rotation.x=Math.PI*.5,c.position.y=.46,s.add(c),s}case"apfel":{const l=r(new v(n(new Et(.76,10,8)),i(t,.55)));l.scale.set(1,.92,1),l.position.y=.66;const c=new v(n(new ct(.06,.06,.36,6)),i("#5c4033",.88));c.position.y=1.4,s.add(c);const a=new v(n(new Et(.24,6,5)),i("#386641",.8));return a.scale.set(1.4,.25,.7),a.position.set(.24,1.44,0),s.add(a),s}case"sandeimer":{const l=r(new v(n(new ct(.74,.56,.9,12)),i(t,.65)));l.position.y=.45;const c=new v(n(new ct(.66,.66,.08,10)),i("#f3e2c3",.95));c.position.y=.88,s.add(c);const a=new v(n(new Zt(.18,.95,.12)),i("#e63946",.65));return a.rotation.z=.4,a.position.set(.18,1.12,0),s.add(a),s}case"gartenstuhl":{const l=r(new v(n(new j(1.36,.18,1.24,2,.05)),i("#4ea8de",.62)));l.position.y=.72,r(new v(n(new j(1.36,.82,.16,2,.05)),i("#fffdf7",.68))).position.set(0,1.18,-.54);const a=n(new ct(.08,.08,.72,8)),f=i("#fffdf7",.7);for(const[h,u]of[[-.5,-.45],[.5,-.45],[-.5,.45],[.5,.45]]){const d=new v(a,f);d.position.set(h,.36,u),s.add(d)}return s}case"blumenkuebel":{const l=r(new v(n(new j(1.42,.86,1.42,2,.08)),i("#8b5e34",.82)));l.position.y=.43;const c=["#ff70a6","#ffd166","#f4a261","#a8dadc"],a=n(new Et(.32,8,6));for(let f=0;f<4;f++){const h=new v(a,i(c[f],.74));h.position.set(f%2===0?-.34:.34,1,f<2?-.34:.34),s.add(h)}return s}case"kugelgrill":{const l=n(new ct(.07,.07,.72,8)),c=i("#94a3b8",.45,.5);for(let h=0;h<3;h++){const u=h*Math.PI*2/3,d=new v(l,c);d.position.set(Math.cos(u)*.42,.36,Math.sin(u)*.42),s.add(d)}const a=r(new v(n(new Et(.84,12,10)),i("#2b2d42",.5,.25)));a.position.y=1;const f=new v(n(new j(.48,.16,.2,2,.05)),i("#e63946",.6));return f.position.y=1.88,s.add(f),s}case"sonnenschirm":{const l=new v(n(new ct(.08,.08,1.55,8)),i("#a47148",.75));l.position.y=.78,s.add(l);const c=r(new v(n(new Yt(1.18,.62,8)),i("#e76f51",.8)));c.position.y=1.62;const a=new v(n(new Et(.16,8,6)),i("#ffd166",.6));return a.position.y=1.98,s.add(a),s}case"hollywoodschaukel":{const l=i("#457b9d",.65),c=n(new Zt(.14,1.65,1.15));for(const h of[-.82,.82])r(new v(c,l)).position.set(h,.82,0);const a=r(new v(n(new j(1.42,.24,.76,2,.06)),i("#e9c46a",.8)));a.position.y=.64;const f=r(new v(n(new j(1.88,.18,1.24,2,.06)),i("#2a9d8f",.82)));return f.position.y=1.66,s}case"gartenpavillon":{const l=n(new ct(.09,.09,1.55,8)),c=i("#8f5e3b",.8);for(const[h,u]of[[-.78,-.78],[.78,-.78],[-.78,.78],[.78,.78]]){const d=new v(l,c);d.position.set(h,.78,u),s.add(d)}const a=r(new v(n(new Yt(1.38,.92,4)),i("#fffaf0",.86)));a.rotation.y=Math.PI*.25,a.position.y=1.98;const f=new v(n(new ct(.28,.24,.18,10)),i("#ffd166",.4,.3));return f.position.y=2.58,s.add(f),s}case"pilz":{const l=r(new v(n(new ct(.26,.34,.72,10)),i("#fff8eb",.9)));l.position.y=.36;const c=r(new v(n(new Et(.76,10,8,0,Math.PI*2,0,Math.PI*.58)),i(t,.72)));c.position.y=.68;const a=n(new Et(.14,6,5)),f=i("#fffdf7",.85);for(const[h,u]of[[-.3,.25],[.3,.2],[0,-.32],[.22,-.1]]){const d=new v(a,f);d.position.set(h,1.24,u),s.add(d)}return s}case"ast":{const l=r(new v(n(new ct(.16,.22,1.72,8)),i(t,.92)));l.rotation.z=Math.PI*.5,l.position.y=.26;const c=new v(n(new ct(.1,.14,.75,6)),i(t,.9));c.rotation.z=-.65,c.position.set(.32,.45,.22),s.add(c);const a=new v(n(new Et(.26,6,5)),i("#52b788",.8));return a.scale.set(1.3,.3,.7),a.position.set(.62,.66,.26),s.add(a),s}case"kuerbis":{const l=r(new v(n(new Et(.82,12,9)),i(t,.78)));l.scale.set(1.1,.78,1),l.position.y=.62;const c=new v(n(new ct(.12,.16,.34,6)),i("#386641",.85));return c.position.y=1.32,s.add(c),s}case"schubkarre":{const l=r(new v(n(new j(1.32,.56,1.08,2,.08)),i("#5c9ead",.65)));l.position.y=.58;const c=new v(n(new ct(.28,.28,.18,10)),i("#2b211b",.85));c.rotation.x=Math.PI*.5,c.position.set(.76,.28,0),s.add(c);const a=n(new Zt(.75,.1,.1)),f=i("#8b5e34",.8);for(const h of[-.36,.36]){const u=new v(a,f);u.position.set(-.85,.62,h),s.add(u)}return s}case"hochbeet":{const l=r(new v(n(new j(1.86,.84,1.24,2,.06)),i("#7f5539",.86)));l.position.y=.42;const c=new v(n(new Zt(1.62,.12,1.02)),i("#4e342e",.95));c.position.y=.82,s.add(c);const a=n(new Et(.24,7,5));for(const f of[-.46,0,.46]){const h=new v(a,i("#70e000",.8));h.position.set(f,.94,-.2),s.add(h);const u=new v(a,i("#f48c06",.78));u.scale.setScalar(.75),u.position.set(f,.92,.24),s.add(u)}return s}case"trampolin":{const l=r(new v(n(new me(.86,.18,8,18)),i("#3a86ff",.6)));l.rotation.x=Math.PI*.5,l.position.y=.56;const c=r(new v(n(new ct(.78,.78,.08,16)),i("#2b2d42",.82)));c.position.y=.54;const a=n(new ct(.06,.06,.54,6)),f=i("#94a3b8",.5);for(let h=0;h<6;h++){const u=h*Math.PI*2/6,d=new v(a,f);d.position.set(Math.cos(u)*.82,.27,Math.sin(u)*.82),s.add(d)}return s}case"gewaechshaus":{const l=r(new v(n(new j(1.86,.42,1.48,2,.05)),i("#8b5e34",.82)));l.position.y=.21;const c=r(new v(n(new Zt(1.74,1.05,1.36)),i("#a8dadc",.42,.1)));c.position.y=.92;const a=r(new v(n(new Yt(1.22,.68,4)),i("#bde0fe",.45,.1)));a.rotation.y=Math.PI*.25,a.scale.set(1.12,1,.9),a.position.y=1.78;const f=new v(n(new Zt(.14,1.06,1.42)),i("#fffdf7",.7));f.position.y=.92,s.add(f);const h=new v(n(new ct(.28,.24,.18,10)),i("#ffd166",.4,.3));return h.position.y=2.24,s.add(h),s}case"gartenhandschuh":{const l=r(new v(n(new j(.84,.26,.96,2,.08)),i("#ffd166",.8)));l.position.y=.22;const c=new v(n(new j(.86,.26,.34,2,.06)),i("#40916c",.82));c.position.set(0,.22,.42),s.add(c);const a=new v(n(new j(.32,.22,.42,2,.08)),i("#ffd166",.8));return a.position.set(.5,.22,.04),s.add(a),s}case"aufziehfrosch":{const l=r(new v(n(new Et(.82,12,9)),i("#52b788",.45,.25)));l.scale.set(1.15,.68,.95),l.position.y=.48;const c=n(new Et(.26,8,6)),a=n(new Et(.11,6,5)),f=i("#fffdf7",.5),h=i("#1a1514",.4);for(const p of[-.42,.42]){const g=new v(c,f);g.position.set(.45,.92,p),s.add(g);const m=new v(a,h);m.position.set(.65,.94,p),s.add(m)}const u=n(new Et(.32,8,6)),d=i("#40916c",.55);for(const p of[-.68,.68]){const g=new v(u,d);g.scale.set(1.2,.45,.72),g.position.set(-.48,.24,p),s.add(g)}return s}case"kirsche":{const l=i(t,.35);for(const f of[-.38,.38])r(new v(n(new Et(.42,10,8)),l)).position.set(f,.42,0);const c=new v(n(new ct(.06,.06,.88,6)),i("#3f6e34",.85));c.position.set(-.18,.96,0),c.rotation.z=-.38,s.add(c);const a=new v(n(new ct(.06,.06,.88,6)),i("#3f6e34",.85));return a.position.set(.18,.96,0),a.rotation.z=.38,s.add(a),s}case"obstkorb":{const l=r(new v(n(new ct(.84,.64,.72,14)),i("#b07d4f",.88)));l.position.y=.36;for(const[c,a,f]of[[-.26,.16,"#e63946"],[.28,-.14,"#8ac926"],[.04,.22,"#f4a261"]]){const h=new v(n(new Et(.28,8,6)),i(f,.45));h.position.set(c,.78,a),s.add(h)}return s}case"honigtopf":{const l=r(new v(n(new Et(.72,12,10)),i("#f4a261",.55)));l.scale.set(1,.86,1),l.position.y=.58;const c=new v(n(new ct(.46,.52,.2,12)),i("#ffd166",.3));return c.position.y=1.12,s.add(c),s}case"holzleiter":{const l=i("#a47148",.82);for(const c of[-.42,.42])r(new v(n(new j(.18,.18,1.82,2,.04)),l)).position.set(c,.14,0);for(const c of[-.62,-.2,.22,.62]){const a=new v(n(new j(.86,.12,.14,2,.03)),l);a.position.set(0,.14,c),s.add(a)}return s}case"heuballen":{const l=r(new v(n(new j(1.76,.96,1.24,3,.16)),i("#e9c46a",.95)));l.position.y=.48;const c=i("#a47148",.9);for(const a of[-.42,.42]){const f=new v(n(new j(.1,1,1.28,2,.02)),c);f.position.set(a,.48,0),s.add(f)}return s}case"traktor_anhaenger":{const l=r(new v(n(new j(1.78,.66,1.32,2,.08)),i("#e63946",.55)));l.position.y=.62;const c=new v(n(new j(1.52,.34,1.08,3,.12)),i("#f4b942",.95));c.position.y=1.02,s.add(c);const a=i("#2b2d42",.85);for(const[f,h]of[[-.55,-.68],[.55,-.68],[-.55,.68],[.55,.68]]){const u=new v(n(new ct(.28,.28,.18,12)),a);u.rotation.x=Math.PI*.5,u.position.set(f,.28,h),s.add(u)}return s}case"apfelbaum":{const l=r(new v(n(new ct(.26,.34,1.15,10)),i("#6f4518",.9)));l.position.y=.575;const c=r(new v(n(new Et(.95,12,10)),i("#386641",.86)));c.position.y=1.65;const a=i("#e63946",.45);for(const[h,u,d]of[[-.55,1.45,.68],[.5,1.75,.64],[.22,1.35,-.78],[-.36,1.98,-.45]]){const p=new v(n(new Et(.16,7,6)),a);p.position.set(h,u,d),s.add(p)}const f=new v(n(new ct(.28,.24,.2,8)),i("#ffd166",.35,.4));return f.position.y=2.66,s.add(f),s}case"eis_am_stiel":{r(new v(n(new j(.9,1.15,.38,3,.16)),i(t,.4))).position.set(0,.28,-.2);const c=new v(n(new j(.24,.2,.72,2,.06)),i("#d4a373",.8));return c.position.set(0,.22,.62),s.add(c),s}case"taucherbrille":{const l=r(new v(n(new j(1.66,.56,.72,3,.18)),i(t,.45)));l.position.y=.3;const c=i("#caf0f8",.2);for(const a of[-.38,.38]){const f=new v(n(new ct(.28,.28,.12,12)),c);f.rotation.x=Math.PI*.5,f.position.set(a,.3,.34),s.add(f)}return s}case"schwimmfluegel":{const l=i(t,.48);for(const c of[-.46,.46]){const a=r(new v(n(new Et(.46,10,8)),l));a.scale.set(.86,.76,1.25),a.position.set(c,.38,0)}return s}case"wasserball":{const l=r(new v(n(new Et(.82,14,10)),i("#fffaf0",.4)));l.position.y=.78;for(const[c,a]of[[0,t],[1.05,"#ffd166"],[2.1,"#e63946"]]){const f=new v(n(new me(.82,.09,6,16)),i(a,.4));f.position.y=.78,f.rotation.y=c,s.add(f)}return s}case"planschbecken":{const l=r(new v(n(new me(.76,.2,10,22)),i("#4cc9f0",.4)));l.rotation.x=Math.PI*.5,l.position.y=.24;const c=new v(n(new ct(.72,.72,.14,20)),i("#90e0ef",.2));return c.position.y=.14,s.add(c),s}case"liegestuhl":{const l=r(new v(n(new j(1.16,.18,1.76,2,.05)),i("#a47148",.78)));l.position.y=.32;const c=new v(n(new j(.96,.14,1.56,2,.05)),i("#e76f51",.85));c.position.y=.44,s.add(c);const a=new v(n(new j(.96,.62,.16,2,.05)),i("#e76f51",.85));return a.position.set(0,.72,-.68),a.rotation.x=-.35,s.add(a),s}case"gartendusche":{const l=r(new v(n(new ct(.68,.74,.14,16)),i("#94a3b8",.5)));l.position.y=.07,r(new v(n(new ct(.09,.1,1.85,10)),i("#64748b",.35,.5))).position.set(0,1,-.22);const a=new v(n(new ct(.24,.34,.18,12)),i("#48cae4",.3));return a.position.set(0,1.88,.12),s.add(a),s}case"whirlpool":{const l=r(new v(n(new ct(.92,.94,.78,20)),i("#6f4518",.8)));l.position.y=.39;const c=new v(n(new ct(.76,.76,.1,18)),i("#48cae4",.2));c.position.y=.74,s.add(c);const a=i("#eef9fb",.3);for(const[f,h]of[[-.28,-.22],[.24,.18],[0,-.32],[-.14,.34]]){const u=new v(n(new Et(.16,7,6)),a);u.position.set(f,.82,h),s.add(u)}return s}case"poolrutsche":{const l=r(new v(n(new j(.96,.26,1.72,3,.1)),i("#0096c7",.3)));l.position.set(0,.86,.12),l.rotation.x=.55,r(new v(n(new j(.92,1.48,.54,2,.08)),i("#ffd166",.5))).position.set(0,.74,-.62);const a=new v(n(new ct(.26,.22,.18,8)),i("#ffd166",.35,.4));return a.position.set(0,1.62,-.62),s.add(a),s}default:return null}}function dg(o,t,e,n){const s=new vt,i=(d,p=.72,g=.04)=>n(new z({color:d,roughness:p,metalness:g})),r=(d,p,g,m,x)=>{const _=new v(d,p);return _.position.set(g,m,x),_.castShadow=e,_.receiveShadow=!0,s.add(_),_},l=(d,p,g,m,x,_,w,S)=>r(n(new j(d,p,g,2,m)),x,_,w,S),c=(d,p,g,m,x,_,w)=>r(n(new Zt(d,p,g)),m,x,_,w),a=(d,p,g,m,x,_,w,S=14)=>r(n(new ct(d,p,g,S)),m,x,_,w),f=(d,p,g,m,x)=>r(n(new Et(d,9,7)),p,g,m,x),h=(d,p,g,m,x,_,w=Math.PI*2)=>r(n(new me(d,p,8,18,w)),g,m,x,_),u=d=>{const p=i("#ffd166",.42,.35);a(.32,.28,.16,p,0,d,0,12);const g=n(new Yt(.1,.24,5));for(let m=0;m<5;m++){const x=Math.PI*2*m/5;r(g,p,Math.cos(x)*.24,d+.16,Math.sin(x)*.24)}};switch(o){case"nudel":{const d=h(.55,.32,i(t,.68),0,.32,0,Math.PI*1.15);d.rotation.x=-Math.PI*.5;break}case"korken":{const d=a(.55,.62,1.4,i("#b07d4f",.95),0,.58,0);d.rotation.z=Math.PI*.5;const p=i("#8a5a35",.9);for(const g of[-.38,.38]){const m=h(.59,.05,p,g,.58,0);m.rotation.y=Math.PI*.5}break}case"tasse":{a(.95,.85,.1,i("#fffaf0",.5),0,.05,0,18);const d=i(t,.45);a(.66,.52,.86,d,0,.53,0,16),h(.3,.09,d,.72,.56,0),a(.55,.55,.04,i("#6d4c41",.35),0,.97,0,16);break}case"loeffel":{const d=i("#a8b2bd",.3,.55);l(1.3,.14,.24,.06,d,-.32,.12,0),f(.46,i("#d1d8e0",.25,.6),.62,.16,0).scale.set(1.05,.34,.78);break}case"topf":{const d=i("#6b7280",.35,.5);a(.76,.7,.8,d,0,.4,0,18);const p=h(.76,.07,i("#9ca3af",.3,.6),0,.8,0);p.rotation.x=Math.PI*.5,a(.66,.66,.04,i("#e07a5f",.5),0,.79,0,18);const g=i("#3d405b",.7);for(const m of[-.9,.9])l(.3,.14,.46,.06,g,m,.64,0);break}case"pflanze":{a(.6,.44,.72,i("#b56547",.85),0,.36,0,14),a(.54,.54,.04,i("#4e342e",.95),0,.73,0,14);const d=n(new Et(.4,8,6)),p=i("#74c69d",.82),g=i("#52b788",.82);for(let x=0;x<6;x++){const _=Math.PI*2*x/6,w=r(d,x%2===0?g:p,Math.cos(_)*.48,1,Math.sin(_)*.48);w.scale.set(1.35,.35,.7),w.rotation.set(0,-_,.45)}r(d,p,0,1.3,0).scale.set(.8,1.15,.8);break}case"hocker":{const d=i("#7a5233",.78),p=n(new ct(.11,.09,.9,10));for(let g=0;g<3;g++){const m=Math.PI*2*g/3+.5;r(p,d,Math.cos(m)*.55,.45,Math.sin(m)*.55)}a(.82,.82,.12,d,0,.9,0,18),a(.72,.84,.22,i("#b56576",.9),0,1.06,0,18);break}case"mikrowelle":{l(1.8,1.06,1.2,.1,i("#cbd5e1",.4,.25),0,.58,0),l(1.14,.74,.06,.02,i("#1e293b",.18,.3),-.24,.58,.61),l(.08,.66,.1,.03,i("#fffaf0",.5),.4,.58,.66);const d=i("#e76f51",.6);for(const p of[.34,.58,.82])f(.08,d,.66,p,.6);break}case"tisch":{const d=i("#9c6644",.76),p=n(new ct(.11,.09,.95,10));for(const[g,m]of[[-.72,-.52],[.72,-.52],[-.72,.52],[.72,.52]])r(p,d,g,.475,m);l(1.84,.18,1.42,.07,d,0,1.02,0),a(.46,.3,.2,i("#fffaf0",.5),0,1.2,0,16),f(.19,i("#e63946",.5),-.16,1.36,.04),f(.19,i("#f4b942",.5),.18,1.36,-.06),f(.17,i("#8ac926",.5),.02,1.38,.18);break}case"herd":{l(1.72,1.06,1.5,.08,i("#e2e8f0",.45,.2),0,.53,0),l(1.66,.1,1.44,.03,i("#475569",.35,.3),0,1.11,0);const d=i("#1e293b",.4),p=i("#e76f51",.55);for(const[m,x]of[[-.42,-.34],[.42,-.34],[-.42,.34],[.42,.34]]){a(.29,.29,.04,d,m,1.18,x,16);const _=h(.17,.035,p,m,1.21,x);_.rotation.x=Math.PI*.5}l(1.2,.52,.06,.02,i("#1e293b",.18,.3),0,.42,.76),l(1,.08,.1,.03,i("#94a3b8",.35,.6),0,.74,.79);const g=i("#334155",.6);for(const m of[-.54,-.18,.18,.54])f(.075,g,m,.93,.77);break}case"kuehlschrank":{const d=i("#7ec4cf",.4,.12);l(1.56,2.3,1.2,.18,d,0,1.15,0),c(1.5,.05,.02,i("#4a8d99",.6),0,1.45,.61);const p=i("#fffaf0",.35,.3);l(.1,.46,.12,.04,p,.56,1.82,.65),l(.1,.72,.12,.04,p,.56,.93,.65);for(const[g,m,x]of[[-.44,1.92,"#e63946"],[-.12,1.74,"#ffd166"],[-.34,1.12,"#52b788"]])l(.18,.18,.06,.03,i(x,.6),g,m,.63);u(2.4);break}case"popcorn":{const d=i(t,.9),p=n(new Et(.52,6,5));for(const[g,m,x,_]of[[-.32,.45,.1,1],[.34,.42,-.12,.92],[.04,.78,.14,.82],[.06,.38,.42,.7]])r(p,d,g,m,x).scale.set(_,_,_);f(.18,i("#e9b23f",.85),-.04,.45,-.46);break}case"muenze":{a(.82,.82,.2,i("#f4b942",.28,.6),0,.12,0,12),a(.56,.56,.06,i("#ffd166",.3,.55),0,.24,0,12);const d=h(.3,.05,i("#9c6e18",.5,.4),0,.28,0);d.rotation.x=Math.PI*.5;break}case"fernbedienung":{l(.82,.3,1.76,.12,i("#3a3a4a",.55),0,.17,0),a(.14,.14,.08,i("#e76f51",.5),0,.35,-.56,10);const d=i("#cbd5e1",.6);for(const p of[-.18,.14,.46])for(const g of[-.18,.18])l(.2,.08,.16,.03,d,g,.34,p);break}case"kissen":{const d=i(t,.95);l(1.56,.56,1.56,.26,d,0,.3,0),f(.18,i("#fff3e2",.8),0,.6,0).scale.set(1,.5,1);break}case"lampe":{a(.52,.6,.16,i("#8d5b4c",.7),0,.08,0,16),a(.08,.08,1.4,i("#a8b2bd",.35,.55),0,.82,0,10),a(.46,.84,.76,i("#ffd166",.6),0,1.72,0,18),a(.36,.36,.05,i("#fff9db",.3),0,2.11,0,16);break}case"sessel":{const d=i("#6d597a",.93),p=i("#4e342e",.8);for(const[g,m]of[[-.62,-.56],[.62,-.56],[-.62,.56],[.62,.56]])a(.09,.07,.2,p,g,.1,m,8);l(1.6,.46,1.46,.12,d,0,.42,0),l(1.6,1.1,.36,.16,d,0,1.12,-.56);for(const g of[-.66,.66])l(.34,.46,1.34,.14,d,g,.82,.04);l(.92,.22,.98,.1,i("#957dad",.95),0,.76,.16);break}case"fernseher":{l(1.84,.42,.9,.08,i("#8d5b4c",.75),0,.21,0),l(.3,.24,.2,.05,i("#1e293b",.6),0,.52,0),l(1.82,1.12,.22,.07,i("#334155",.45),0,1.18,0),l(1.64,.94,.04,.01,i("#1e293b",.16,.35),0,1.18,.12);const d=c(.16,.8,.02,i("#4a6fa5",.2,.2),-.46,1.18,.15);d.rotation.z=-.55;break}case"sofa":{const d=i("#3d5a80",.93),p=i("#5c7fa8",.95);l(1.88,.44,1.2,.12,d,0,.32,0),l(1.88,.86,.34,.15,d,0,.92,-.46);for(const m of[-.82,.82])l(.26,.42,1.18,.11,d,m,.72,0);for(const m of[-.35,.35])l(.66,.24,.8,.1,p,m,.62,.13);const g=l(.42,.4,.16,.07,i("#ffd166",.9),-.4,.95,-.2);g.rotation.z=.25;break}case"regal":{const d=i("#8d5b4c",.76);for(const g of[-.84,.84])l(.14,1.9,.72,.04,d,g,.95,0);l(1.8,1.9,.08,.02,i("#6d4437",.85),0,.95,-.34);for(const g of[.07,.68,1.29,1.9])l(1.82,.12,.74,.03,d,0,g,0);const p=["#457b9d","#e07a5f","#52b788","#f4b942","#e07a9a"].map(g=>i(g,.7));for(let g=0;g<3;g++)for(let m=0;m<5;m++){const x=.34+(m*7+g*3)%4*.045;c(.22,x,.46,p[(m+g*2)%p.length],-.6+m*.29,.13+g*.61+x*.5,.04)}break}case"klavier":{const d=i("#2b2d42",.22,.2);l(1.9,1.5,.72,.1,d,0,.75,-.3),l(1.9,.16,.5,.05,d,0,.72,.28);for(const m of[-.84,.84])l(.16,.7,.16,.05,d,m,.35,.44);l(1.66,.08,.36,.01,i("#fffdf7",.4),0,.84,.3);const p=i("#14141c",.35);for(let m=-3;m<=3;m++)c(.1,.06,.22,p,m*.22+.11,.9,.23);const g=l(.62,.4,.04,.01,i("#fff8eb",.85),0,1.2,.09);g.rotation.x=-.16,u(1.6);break}case"seife":{l(1.4,.46,.96,.2,i(t,.45),0,.24,0),f(.18,i("#e6f9fc",.25),.35,.56,-.15),f(.12,i("#e6f9fc",.25),.52,.62,.08);break}case"zahnbuerste":{l(1.6,.16,.22,.06,i(t,.48),-.05,.12,0),l(.42,.24,.2,.04,i("#fffaf0",.85),.58,.24,0);break}case"quietscheente":{const d=i(t,.42);f(.64,d,-.05,.48,0).scale.set(1.18,.8,.88),f(.4,d,.42,.96,0);const g=r(n(new Yt(.16,.36,8)),i("#f77f00",.5),.82,.94,0);g.rotation.z=-Math.PI*.5,f(.065,i("#1f1916",.4),.58,1.08,.22),f(.065,i("#1f1916",.4),.58,1.08,-.22);break}case"schwamm":{l(1.5,.54,1.06,.14,i(t,.95),0,.27,0);const d=i("#c99a2e",.96);for(const[p,g]of[[-.4,-.18],[.25,.22],[.42,-.2],[-.15,.28]])a(.11,.11,.04,d,p,.55,g,8);break}case"handtuchstapel":{l(1.58,.32,1.24,.13,i("#5fa8d3",.92),0,.16,0),l(1.5,.3,1.18,.13,i("#fffaf0",.92),0,.46,0),l(1.4,.28,1.1,.12,i("#88c9d4",.92),0,.74,0);break}case"waeschekorb":{a(.78,.58,1.05,i("#d4b48c",.85),0,.525,0,16);const d=h(.78,.07,i("#b08968",.82),0,1.05,0);d.rotation.x=Math.PI*.5,f(.32,i("#7ec4cf",.9),-.22,1.02,.08),f(.3,i("#f7a1b5",.9),.24,1.05,-.1),f(.24,i("#fffaf0",.9),0,1.12,.2);break}case"waschbecken":{a(.26,.32,.9,i("#e2e8f0",.38),0,.45,-.1,14);const d=l(1.66,.38,1.28,.18,i("#f8fafc",.3),0,.96,0);d.castShadow=e,a(.56,.42,.06,i("#90e0ef",.18),0,1.14,.04,16),l(.14,.34,.14,.05,i("#94a3b8",.25,.7),0,1.3,-.44),l(.12,.1,.34,.04,i("#cbd5e1",.25,.7),0,1.44,-.28);break}case"spiegelschrank":{l(1.64,1.46,.52,.09,i("#e2e8f0",.45),0,.73,-.1),l(1.42,1.22,.05,.02,i("#a8dadc",.15,.55),0,.74,.18);const d=c(.2,.98,.02,i("#fffaf0",.15),-.35,.74,.21);d.rotation.z=-.35,l(1.72,.1,.62,.03,i("#cbd5e1",.45),0,1.5,-.05);break}case"waschmaschine":{l(1.68,1.72,1.48,.12,i("#f1f5f9",.35,.1),0,.86,0),l(1.6,.24,.06,.02,i("#cbd5e1",.45),0,1.52,.74);const d=h(.48,.09,i("#94a3b8",.3,.55),0,.78,.75);d.rotation.x=0;const p=a(.42,.42,.06,i("#4ea8de",.2,.2),0,.78,.74,18);p.rotation.x=Math.PI*.5,a(.08,.08,.06,i("#e76f51",.5),.5,1.52,.79,10).rotation.x=Math.PI*.5;break}case"badewanne":{l(1.9,.76,1.18,.26,i("#f8fafc",.26),0,.48,0),l(1.62,.12,.88,.12,i("#7ad7ec",.18),0,.84,0);for(const[d,p]of[[-.68,-.38],[.68,-.38],[-.68,.38],[.68,.38]])f(.14,i("#ffd166",.35,.45),d,.12,p);for(const[d,p,g]of[[-.4,.1,.22],[.1,-.1,.26],[.45,.12,.2]])f(g,i("#eef9fb",.3),d,.96,p);u(1.26);break}case"murmel":{f(.76,i(t,.18,.25),0,.68,0),h(.54,.12,i("#fffaf0",.2),0,.68,0).rotation.set(.6,.4,0);break}case"wuerfel":{l(1.32,1.32,1.32,.2,i(t,.5),0,.66,0);const d=i("#2b211b",.6);for(const[p,g]of[[-.3,-.3],[0,0],[.3,.3]])f(.12,d,p,1.31,g);for(const[p,g]of[[-.28,.38],[.28,.92]])f(.12,d,p,g,.65);break}case"kreisel":{const d=r(n(new Yt(.78,.85,16)),i(t,.42),0,.44,0);d.rotation.x=Math.PI,a(.8,.8,.12,i("#ffd166",.45),0,.86,0,16),a(.14,.16,.42,i("#b07d4f",.65),0,1.12,0,10);break}case"schallplatte":{a(.92,.92,.08,i("#242636",.3,.2),0,.08,0,22),a(.32,.32,.1,i(t,.55),0,.09,0,16),a(.06,.06,.12,i("#fffaf0",.5),0,.09,0,8);break}case"koffer":{l(1.68,.88,1.12,.12,i("#9c6644",.72),0,.44,0);for(const p of[-.52,.52])l(.14,.92,1.16,.03,i("#6f4518",.8),p,.44,0);const d=h(.24,.055,i("#582f0e",.75),0,.9,0,Math.PI);d.rotation.x=0;break}case"laterne":{a(.56,.64,.18,i("#495057",.4,.6),0,.09,0,14),a(.46,.46,.86,i("#ffd166",.28),0,.6,0,14),r(n(new Yt(.66,.42,12)),i("#495057",.4,.6),0,1.24,0);const d=h(.18,.04,i("#343a40",.4,.6),0,1.54,0);d.rotation.y=0;break}case"truhe":{l(1.76,.76,1.16,.09,i("#7f4f24",.78),0,.38,0);const d=a(.58,.58,1.76,i("#9c6644",.76),0,.76,0,14);d.rotation.z=Math.PI*.5,d.scale.set(1,.62,1);for(const p of[-.62,.62])l(.12,.84,1.2,.03,i("#ffd166",.35,.5),p,.42,0);l(.24,.24,.1,.03,i("#ffd166",.3,.55),0,.68,.6);break}case"schaukelpferd":{const d=i("#bc6c25",.75);for(const p of[-.34,.34]){const g=h(.95,.08,i("#6f4518",.78),0,.94,p,Math.PI*.72);g.rotation.z=Math.PI*1.14}l(1.24,.52,.52,.2,d,0,.66,0),l(.42,.66,.4,.16,d,.46,1.06,0).rotation.z=-.35,l(.56,.34,.36,.14,d,.74,1.32,0),l(.56,.12,.58,.05,i("#e63946",.7),-.05,.95,0);break}case"kommode":{l(1.86,1.22,1.14,.09,i("#8b5e34",.74),0,.61,0),l(1.94,.12,1.22,.04,i("#6f4518",.74),0,1.25,0);const d=i("#ffd166",.35,.45);for(const p of[.34,.7,1.04])l(1.56,.24,.06,.02,i("#a47148",.72),0,p,.58),f(.065,d,-.35,p,.64),f(.065,d,.35,p,.64);break}case"standuhr":{l(1.36,2.38,.96,.1,i("#6f4518",.72),0,1.19,0),l(1.48,.24,1.08,.06,i("#582f0e",.74),0,.12,0),l(1.48,.22,1.08,.06,i("#582f0e",.74),0,2.3,0),a(.42,.42,.08,i("#fff8eb",.4),0,1.72,.48,18).rotation.x=Math.PI*.5,l(.05,.26,.03,.01,i("#2b211b",.5),0,1.82,.53),l(.22,.05,.03,.01,i("#2b211b",.5),.1,1.72,.53),l(.68,.76,.06,.02,i("#3d2b1f",.35),0,.78,.48),a(.14,.14,.06,i("#ffd166",.25,.6),0,.64,.52,12).rotation.x=Math.PI*.5,u(2.48);break}default:return null}return s}function fg(o,t,e,n){const s=new vt,i=(h,u=.6,d=.12)=>n(new z({color:h,roughness:u,metalness:d})),r=h=>(h.castShadow=e,h.receiveShadow=!0,s.add(h),h),l=(h,u,d,p,g,m,x,_)=>{const w=r(new v(n(new j(h,u,d,2,p)),g));return w.position.set(m,x,_),w},c=(h,u,d,p,g,m,x,_=12)=>{const w=r(new v(n(new ct(h,u,d,_)),p));return w.position.set(g,m,x),w},a=(h,u,d,p,g)=>{const m=r(new v(n(new Et(h,9,7)),u));return m.position.set(d,p,g),m},f=h=>{const u=i("#ffd166",.35,.38);c(.3,.26,.16,u,0,h,0,10);const d=n(new Yt(.1,.22,5));for(let p=0;p<5;p++){const g=Math.PI*2*p/5,m=new v(d,u);m.position.set(Math.cos(g)*.22,h+.16,Math.sin(g)*.22),s.add(m)}};switch(o){case"sternensplitter":case"sternenkristall":c(.84,.84,.28,i(o==="sternenkristall"?"#72efdd":t,.25,.3),0,.22,0,5),a(.28,i("#fffaf0",.2),0,.36,0);break;case"mondstein":a(.76,i(t,.9,.05),0,.56,0).scale.set(1.06,.8,.94);break;case"funkboje":a(.56,i(t,.42,.2),0,.54,0),c(.08,.08,.86,i("#2b2d42"),0,1.18,0,8),a(.18,i("#ffd166",.2),0,1.66,0);break;case"mondflagge":c(.08,.08,1.56,i("#cbd5e1"),-.46,.78,0,8),l(1.08,.62,.1,.04,i(t,.6),.08,1.2,0);break;case"satellit":a(.46,i("#dce4ef",.35,.4),0,.62,0),l(.68,.12,.58,.04,i("#3a86ff",.3),-.78,.62,0),l(.68,.12,.58,.04,i("#3a86ff",.3),.78,.62,0);break;case"raumkapsel":r(new v(n(new Yt(.78,1.48,10)),i("#f1f5f9",.4,.25))).position.y=.74,a(.24,i("#00b4d8",.2),0,.78,.44);break;case"teleskop":{c(.1,.1,.9,i("#2b2d42"),0,.45,0,8);const h=c(.28,.22,1.48,i("#457b9d",.4,.3),0,1.05,0,12);h.rotation.z=Math.PI*.35;break}case"mondbuggy_klein":l(1.52,.42,.96,.12,i("#dce4ef",.4,.3),0,.48,0),l(.68,.32,.74,.08,i("#00b4d8",.25),.1,.84,0);for(const h of[-.52,0,.52])for(const u of[-.54,.54]){const d=c(.22,.22,.16,i("#2b2d42"),h,.22,u,10);d.rotation.x=Math.PI*.5}break;case"mondbasis":{const h=r(new v(n(new Et(.92,12,8,0,Math.PI*2,0,Math.PI*.5)),i("#e2e8f0",.45,.2)));h.scale.set(1,.9,1),h.position.y=0,l(.56,.46,.34,.1,i("#00b4d8",.2),0,.24,.78);break}case"mondrakete":c(.46,.52,1.48,i("#f8fafc",.38,.25),0,.94,0,14),r(new v(n(new Yt(.46,.72,14)),i("#e63946",.42))).position.y=2.02;for(const h of[-.52,.52])l(.32,.56,.16,.06,i("#e63946"),h,.34,0);a(.24,i("#00b4d8",.2),0,1.12,.44),f(2.44);break;case"kaesewuerfel":l(1.26,.92,1.18,.14,i(t,.76),0,.46,0);break;case"kaeserad":c(.8,.8,.44,i(t,.78),0,.22,0,16);break;case"weltraum_snack":l(1.38,.56,.82,.18,i(t,.46),0,.32,0),l(.56,.6,.86,.06,i("#ffd166"),0,.32,0);break;case"kaeseturm":c(.7,.72,.46,i("#f4b942",.78),0,.23,0),c(.54,.56,.46,i("#ffd166",.78),0,.68,0),c(.38,.4,.42,i("#ffe066",.78),0,1.1,0);break;case"kaesekrater_pilz":c(.28,.32,.72,i("#fff8eb"),0,.36,0),a(.82,i("#f4a261",.72),0,.74,0).scale.set(1,.52,1);break;case"kaese_shuttle":{const h=r(new v(n(new Yt(.86,1.66,3)),i("#ffd166",.62)));h.rotation.z=-Math.PI*.5,h.position.y=.54,a(.28,i("#6d5ca3",.3),.1,.84,0);break}case"kaese_ufo":a(.92,i("#f4b942",.55),0,.42,0).scale.set(1,.36,1),a(.48,i("#72efdd",.2),0,.72,0),f(1.24);break;case"schraubenmutter":c(.76,.76,.38,i(t,.35,.55),0,.19,0,6);break;case"batteriezelle":c(.46,.46,1.14,i(t,.4,.25),0,.57,0),c(.24,.24,.24,i("#cbd5e1",.3,.5),0,1.24,0);break;case"solarpanel":l(1.74,.18,1.08,.06,i("#3a86ff",.25,.3),0,.56,0),c(.14,.18,.52,i("#94a3b8"),0,.26,0,8);break;case"roboter_arm":l(1.04,.36,.96,.1,i("#94a3b8"),0,.18,0),l(.32,.92,.32,.08,i("#f4a261"),0,.82,0),l(.76,.3,.46,.1,i("#2b2d42"),0,1.38,0);break;case"weltraum_dock":{const h=r(new v(n(new me(.72,.18,8,18)),i("#90e0ef",.35)));h.rotation.x=Math.PI*.5,h.position.y=.24;break}case"raumstation":a(.56,i("#cbd5e1",.35,.35),0,.86,0),l(1.88,.16,.62,.04,i("#3a86ff",.25,.35),0,.86,0),f(1.5);break;case"kristallsplitter":r(new v(n(new Yt(.52,1.48,6)),i(t,.2,.25))).position.y=.74;break;case"mini_meteor":a(.72,i(t,.92,.05),0,.58,0).scale.set(1.06,.86,.94);break;case"planetenring":{a(.52,i("#f4a261",.65),0,.68,0);const h=r(new v(n(new me(.84,.1,8,20)),i("#ffd166",.42)));h.rotation.x=Math.PI*.42,h.position.y=.68;break}case"riesenmeteorit":a(.84,i("#6c587a",.94,.04),0,.72,0).scale.set(1.05,.88,.98);break;case"asteroiden_bohrer":{l(1.16,.82,1.08,.16,i("#f77f00",.45),-.26,.56,0);const h=r(new v(n(new Yt(.46,.88,10)),i("#cbd5e1",.3,.55)));h.rotation.z=-Math.PI*.5,h.position.set(.68,.56,0);break}case"kometen_schiff":{const h=r(new v(n(new Yt(.78,1.72,10)),i("#4cc9f0",.35,.25)));h.rotation.z=-Math.PI*.5,h.position.y=.62,f(1.38);break}case"sternenstaub_ball":a(.74,i(t,.3,.2),0,.62,0);break;case"laser_spielzeug":l(1.32,.4,.42,.16,i(t,.4),-.1,.28,0),a(.24,i("#72efdd",.2),.68,.28,0);break;case"mini_ufo":a(.82,i("#72efdd",.35),0,.4,0).scale.set(1,.34,1),a(.44,i("#e0aaff",.2),0,.68,0);break;case"katzen_planet":a(.74,i("#ff9f1c",.65),0,.72,0),r(new v(n(new Yt(.24,.46,5)),i("#ff9f1c"))).position.set(-.42,1.38,0),r(new v(n(new Yt(.24,.46,5)),i("#ff9f1c"))).position.set(.42,1.38,0);break;case"katzen_kreuzer":l(1.74,.78,1.2,.3,i("#9b5de5",.42,.22),0,.62,0),l(.66,.38,.72,.12,i("#72efdd",.2),.18,1.12,0);break;case"galaxie_portal":{const h=r(new v(n(new me(.84,.2,10,22)),i("#7b2cbf",.3,.3)));h.position.y=.96,a(.56,i("#72efdd",.2),0,.96,0).scale.set(1,1,.28),f(2.04);break}case"aufziehalien":a(.76,i("#72efdd",.35),0,.36,0).scale.set(1,.36,1),a(.46,i("#52b788",.55),0,.76,0),a(.14,i("#2b2d42"),.24,.84,-.18),a(.14,i("#2b2d42"),.24,.84,.18);break;default:return null}return s}function ug(o,t,e,n){const s=new vt,i=(h,u=.72,d=.04)=>n(new z({color:h,roughness:u,metalness:d})),r=h=>(h.castShadow=e,h.receiveShadow=!0,s.add(h),h),l=(h,u,d,p,g,m,x,_)=>{const w=r(new v(n(new j(h,u,d,2,p)),g));return w.position.set(m,x,_),w},c=(h,u,d,p,g,m,x,_=12)=>{const w=r(new v(n(new ct(h,u,d,_)),p));return w.position.set(g,m,x),w},a=(h,u,d,p,g)=>{const m=r(new v(n(new Et(h,9,7)),u));return m.position.set(d,p,g),m},f=h=>{const u=i("#ffd166",.38,.35);c(.3,.26,.16,u,0,h,0,10);const d=n(new Yt(.1,.22,5));for(let p=0;p<5;p++){const g=Math.PI*2*p/5,m=new v(d,u);m.position.set(Math.cos(g)*.22,h+.16,Math.sin(g)*.22),s.add(m)}};switch(o){case"schneeball":a(.84,i(t,.92),0,.72,0).scale.set(1.04,.92,.98);break;case"eiszapfen":{const h=r(new v(n(new Yt(.46,1.55,8)),i(t,.25,.15)));h.rotation.x=Math.PI*.5,h.position.y=.42;break}case"faeustling_paar":case"wollfaeustling":{const h=i(o==="wollfaeustling"?"#ff595e":t,.9),u=i("#fffaf0",.94),d=(p,g,m)=>{const x=new vt;x.position.set(p,.22,g),x.rotation.y=m;const _=new v(n(new j(.76,.36,.96,2,.16)),h);x.add(_);const w=new v(n(new Et(.22,7,6)),h);w.position.set(.42,0,.12),x.add(w);const S=new v(n(new j(.8,.38,.26,2,.1)),u);S.position.set(0,0,-.46),x.add(S),s.add(x)};o==="wollfaeustling"?d(0,0,.15):(d(-.34,-.18,.25),d(.36,.2,-.25));break}case"wollmuetze":{a(.72,i(t,.92),0,.48,0).scale.set(1,.82,1);const h=r(new v(n(new me(.68,.2,8,16)),i("#fffaf0",.94)));h.rotation.x=Math.PI*.5,h.position.y=.2,a(.24,i("#fffaf0",.94),0,1.12,0);break}case"schneemann":a(.62,i("#f8fafc",.92),0,.54,0),a(.44,i("#f8fafc",.92),0,1.32,0),a(.1,i("#2b2d42"),-.16,1.4,.38),a(.1,i("#2b2d42"),.16,1.4,.38),r(new v(n(new Yt(.1,.38,6)),i("#f77f00"))).rotation.x=Math.PI*.5,s.children[s.children.length-1].position.set(0,1.28,.5),c(.42,.42,.18,i("#e63946"),0,1.72,0);break;case"holzschlitten":l(1.56,.16,.92,.06,i("#b07d4f"),0,.52,0);for(const h of[-.38,.38])l(1.78,.1,.1,.04,i("#2b2d42"),0,.12,h),l(.14,.36,.1,.03,i("#8b5e34"),-.45,.32,h),l(.14,.36,.1,.03,i("#8b5e34"),.45,.32,h);break;case"tannenbaum":{c(.18,.24,.5,i("#8b5e34"),0,.25,0,8);const h=i("#2d6a4f",.85),u=r(new v(n(new Yt(.88,.9,10)),h));u.position.y=.82;const d=r(new v(n(new Yt(.68,.85,10)),h));d.position.y=1.32;const p=r(new v(n(new Yt(.44,.68,10)),h));p.position.y=1.76,a(.16,i("#ffd166",.35,.35),0,2.15,0);break}case"schneefestung":l(1.72,.92,1.48,.12,i("#e3f2fd",.9),0,.46,0);for(const[h,u]of[[-.62,-.52],[.62,-.52],[-.62,.52],[.62,.52]])l(.42,1.34,.42,.08,i("#f8fafc",.92),h,.67,u);l(.56,.62,.16,.12,i("#457b9d"),0,.32,.72);break;case"pistenraupe":l(1.74,.46,1.34,.16,i("#2b2d42"),0,.26,0),l(1.36,.78,1.12,.14,i("#f77f00",.45),-.1,.82,0),l(.72,.48,1.02,.08,i("#bfe7f6",.25),.12,1.02,0),l(.24,.52,1.56,.06,i("#ffd166",.4),.86,.3,0);break;case"iglu_gross":{const h=r(new v(n(new Et(.95,12,8,0,Math.PI*2,0,Math.PI*.5)),i("#e3f2fd",.86)));h.scale.set(1,.96,1),h.position.y=0,l(.62,.64,.72,.18,i("#caf0f8",.88),0,.32,.78),l(.4,.46,.18,.12,i("#3d7fa3"),0,.24,1.1),f(1);break}case"tannenzweig":l(1.42,.16,.2,.06,i("#6f4e37"),0,.16,0);for(const[h,u]of[[-.36,.22],[.05,-.2],[.38,.18]])a(.32,i(t,.85),h,.24,u).scale.set(1.2,.4,.7);break;case"skibrille":l(1.58,.58,.82,.24,i("#2b2d42"),0,.32,0),l(1.42,.42,.22,.14,i(t,.2,.3),0,.32,.42);break;case"thermoskanne":c(.44,.44,1.32,i(t,.4,.25),0,.66,0),c(.4,.4,.34,i("#2b2d42",.55),0,1.44,0),c(.46,.46,.18,i("#fffaf0"),0,.7,0);break;case"snowboard":l(1.88,.16,.64,.08,i("#ff595e",.42),0,.12,0),l(.68,.18,.66,.04,i("#ffd166",.45),0,.14,0);break;case"skilift_sessel":l(1.48,.2,.72,.08,i("#f4a261"),0,.5,0),l(1.48,.78,.2,.08,i("#457b9d"),0,.9,-.32),c(.08,.08,.8,i("#2b2d42"),0,1.5,-.1,8);break;case"schneemobil":l(1.38,.32,.82,.12,i("#2b2d42"),-.18,.22,0),l(1.32,.56,.92,.16,i("#f4a261",.46),0,.64,0),l(.56,.32,.76,.08,i("#bfe7f6",.25),.24,1.04,0),l(.68,.1,.22,.04,i("#e63946"),.72,.1,-.44),l(.68,.1,.22,.04,i("#e63946"),.72,.1,.44);break;case"skihuette":{l(1.68,1.04,1.48,.1,i("#9c6644"),0,.52,0);const h=r(new v(n(new Yt(1.38,.94,4)),i("#f8fafc",.9)));h.rotation.y=Math.PI*.25,h.position.y=1.46,l(.52,.64,.16,.06,i("#5c4033"),0,.34,.72),f(2.04);break}case"plaetzchen":c(.76,.76,.28,i(t,.82),0,.14,0,8),a(.24,i("#e63946",.5),0,.32,0);break;case"zuckerstange":l(.32,.26,1.52,.12,i("#fffaf0"),-.1,.16,0),l(.34,.28,.28,.04,i(t),-.1,.16,-.4),l(.34,.28,.28,.04,i(t),-.1,.16,.18),l(.58,.26,.32,.12,i(t),.18,.16,-.62);break;case"lebkuchenmann":c(.38,.38,.28,i(t,.85),0,.18,-.44),l(.72,.28,.8,.12,i(t,.85),0,.18,.1),l(1.42,.26,.3,.1,i(t,.85),0,.18,-.02),a(.1,i("#e63946"),0,.34,0),a(.1,i("#e63946"),0,.34,.28);break;case"geschenkpaket":l(1.36,1.06,1.24,.12,i(t,.55),0,.54,0),l(.28,1.12,1.3,.04,i("#ffd166",.4),0,.55,0),l(1.42,1.12,.28,.04,i("#ffd166",.4),0,.55,0);break;case"nussknacker":c(.44,.46,.84,i("#c1121f"),0,.44,0),c(.38,.38,.48,i("#f4d3ba"),0,1.08,0),c(.42,.42,.44,i("#2b2d42"),0,1.54,0);break;case"weihnachtsstern":c(.84,.84,.32,i("#ffb703",.38,.3),0,.2,0,8),a(.3,i("#e63946"),0,.38,0);break;case"marktstand":l(1.64,.66,1.12,.08,i("#a47148"),0,.34,0),l(.14,1.1,.14,.03,i("#8b5e34"),-.7,.9,-.42),l(.14,1.1,.14,.03,i("#8b5e34"),.7,.9,-.42),l(1.86,.36,1.38,.1,i("#c1121f"),0,1.52,0);break;case"karussell":{c(.9,.9,.24,i("#e9c46a"),0,.12,0,14),c(.12,.12,1.24,i("#ffd166"),0,.74,0,8);const h=r(new v(n(new Yt(.96,.68,12)),i("#e63946")));h.position.y=1.6;break}case"lebkuchenhaus":{l(1.56,.96,1.38,.1,i("#a8643e",.86),0,.48,0);const h=r(new v(n(new Yt(1.32,.92,4)),i("#fffaf0",.92)));h.rotation.y=Math.PI*.25,h.position.y=1.4,l(.48,.62,.16,.12,i("#ffd166"),0,.32,.68),f(1.98);break}case"eiskristall":l(1.56,.24,.28,.08,i(t,.2,.25),0,.16,0),l(.28,.24,1.56,.08,i(t,.2,.25),0,.16,0),a(.28,i("#e0fbfc",.15),0,.22,0);break;case"schlittschuh":l(.56,.92,.62,.12,i(t,.55),-.14,.62,0),l(.98,.36,.56,.12,i(t,.55),.12,.34,0),l(1.24,.14,.1,.04,i("#94a3b8",.3,.5),.12,.08,0);break;case"eishockey_puck":c(.76,.76,.36,i(t,.7),0,.18,0,14);break;case"eisskulptur":l(1.12,.32,1.12,.08,i("#90e0ef",.3),0,.16,0),r(new v(n(new Yt(.58,1.38,6)),i("#caf0f8",.2,.2))).position.y=.98;break;case"eisbaer_figur":a(.62,i("#f8fafc",.88),0,.54,0).scale.set(1,.9,1.12),a(.42,i("#f8fafc",.88),0,1.08,.34),a(.14,i("#f8fafc"),-.32,1.4,.34),a(.14,i("#f8fafc"),.32,1.4,.34),a(.1,i("#2b2d42"),0,1.06,.74);break;case"eisbrecher":l(1.74,.62,1.08,.18,i("#e63946",.5),0,.34,0),l(.86,.64,.82,.08,i("#f8fafc"),-.1,.9,0),c(.18,.18,.54,i("#ffd166"),-.2,1.4,0);break;case"eisburg":l(1.64,1.06,1.42,.12,i("#a8dadc",.35),0,.53,0);for(const[h,u]of[[-.64,-.52],[.64,-.52],[-.64,.52],[.64,.52]])c(.28,.28,1.54,i("#caf0f8",.3),h,.78,u,10);l(.54,.62,.16,.12,i("#457b9d"),0,.32,.7),f(1.66);break;case"glocke":c(.32,.72,.92,i(t,.35,.4),0,.56,0,12),a(.22,i("#e07a5f"),0,.16,0);break;case"spielzeugsack":a(.74,i("#bc4749",.88),0,.66,0).scale.set(1,.95,.95),c(.34,.26,.26,i("#ffd166"),0,1.28,0,10);break;case"nordpol_schild":c(.16,.18,1.62,i("#d62828"),0,.81,0,10),l(1.48,.4,.14,.08,i("#fffaf0"),0,1.24,0),a(.22,i("#ffd166",.35),0,1.72,0);break;case"rentierschlitten":l(1.74,.66,1.18,.18,i("#9b2226",.48),0,.54,0),l(1.86,.14,.16,.06,i("#ffd166",.38,.35),0,.12,-.52),l(1.86,.14,.16,.06,i("#ffd166",.38,.35),0,.12,.52),l(.56,.42,.56,.08,i("#2a9d8f"),-.26,1,0),l(.46,.36,.48,.08,i("#ffb703"),.28,.96,0);break;case"nordpol_werkstatt":{l(1.72,1.08,1.44,.12,i("#c1121f"),0,.54,0);const h=r(new v(n(new Yt(1.4,.92,4)),i("#2d6a4f")));h.rotation.y=Math.PI*.25,h.position.y=1.48,l(.56,.64,.16,.1,i("#ffd166"),0,.32,.7),f(2.06);break}case"aufziehpinguin":a(.66,i("#2b2d42",.72),0,.62,0).scale.set(.95,1.1,.9),a(.48,i("#f8fafc",.85),.14,.58,0).scale.set(.75,.9,.85),r(new v(n(new Yt(.22,.44,6)),i("#f77f00"))).rotation.z=-Math.PI*.5,s.children[s.children.length-1].position.set(.68,.84,0);break;default:return null}return s}const zc={kruemel:["#d9a05b","#c98a4b","#e2b16e","#be7d3e"],baustein:["#e76f51","#2a9d8f","#f4b942","#4ea8de","#e07a9a"],socke_paar:["#5c9ead","#e07a5f","#6d597a","#52b788"],spielzeugauto:["#e63946","#457b9d","#f4b942","#52b788"],buch:["#457b9d","#e07a5f","#52b788","#8d6e63"],loewenzahn:["#ffd166","#ffb703","#ffe066","#f4b942"],gaensebluemchen:["#fffdf7","#ffe5ec","#fef3c7","#f1faee"],laubhaufen:["#d96b27","#e07a5f","#c85a3a","#e9a03b"],blumentopf:["#c85a3a","#b56576","#d97f6c","#a47148"],tannenzapfen:["#6f4e37","#5c4033","#7f5539","#8a5a44"],apfel:["#e63946","#d62828","#e76f51","#8ac926"],sandeimer:["#f4a261","#4ea8de","#e76f51","#ffd166"],pilz:["#d62828","#e63946","#c92a2a","#d96b27"],ast:["#6b4423","#5c4033","#7f5539","#8b5e34"],kuerbis:["#f0711f","#e76f51","#f48c06","#d96b27"],nudel:["#f2c14e","#f6cf6a","#e9b23f"],tasse:["#f8edeb","#e07a5f","#7ec4cf","#ffd166"],popcorn:["#fff3c4","#ffe8a3","#fffaf0"],kissen:["#e07a5f","#f4b942","#7ea19b","#b56576"],seife:["#f7a1b5","#ffd166","#90e0ef","#b8f2e6"],zahnbuerste:["#38bdf8","#f77f00","#e63946","#52b788"],quietscheente:["#ffd166","#ffb703","#ffe066"],schwamm:["#f4d35e","#e9c46a","#f7c548"],murmel:["#3a86ff","#ef476f","#06d6a0","#ffb703"],wuerfel:["#f8edeb","#ffe5ec","#e0f7ff","#fef3c7"],kreisel:["#e63946","#3a86ff","#52b788","#ffb703"],schallplatte:["#2b2d42","#e07a5f","#4ea8de","#ffd166"],kirsche:["#d62828","#c9184a","#e63946"],eis_am_stiel:["#ff70a6","#4cc9f0","#ffd166","#8ac926"],taucherbrille:["#00b4d8","#3a86ff","#ef476f","#06d6a0"],schwimmfluegel:["#ff9f1c","#ffd166","#ff70a6","#4cc9f0"],wasserball:["#3a86ff","#e63946","#ffd166","#06d6a0"],muschel:["#f4a2b8","#ffe5ec","#f9dcc4","#d8e2dc"],seestern:["#f07167","#ff9f1c","#ffd166","#ef476f"],sandfoermchen:["#3a86ff","#e63946","#ffd166","#06d6a0"],flipflop:["#06d6a0","#ff70a6","#3a86ff","#ffd166"],eiswaffel:["#f7a1c4","#ffd166","#90e0ef","#c7f9cc"],kieselstein:["#8d99ae","#a8b2bd","#6c757d","#adb5bd"],sonnenbrille_teil:["#2b2d42","#e63946","#3a86ff","#ff9f1c"],treibholz:["#8d6e63","#a47148","#b08968","#7f5539"],drachen:["#e76f51","#3a86ff","#ffd166","#ef476f"],seilrolle:["#c9a67f","#b08968","#d4a373"],boje_klein:["#e63946","#ff9f1c","#3a86ff"],goldmuenze:["#ffb703","#ffd166","#f4b942"],flaschenpost:["#76c893","#52b788","#90e0ef"],kompass:["#d4a373","#b08968","#c9a67f"],fernrohr:["#b08968","#a47148","#8b5e34"],schneeball:["#f8fbff","#e8f3ff","#dbeeff"],eiszapfen:["#8ecae6","#a8dadc","#72efdd","#90e0ef"],faeustling_paar:["#e63946","#457b9d","#2a9d8f","#f77f00"],wollmuetze:["#d62828","#3a86ff","#2a9d8f","#f4a261"],tannenzweig:["#2d6a4f","#40916c","#386641"],skibrille:["#00b4d8","#ff595e","#f77f00","#3a86ff"],thermoskanne:["#e07a5f","#457b9d","#2a9d8f","#d62828"],plaetzchen:["#d9a05b","#e6b873","#c88d48"],zuckerstange:["#e63946","#d62828","#ff595e"],lebkuchenmann:["#b56e3d","#9c5a31","#c77d46"],geschenkpaket:["#e63946","#3a86ff","#2a9d8f","#f4a261"],eiskristall:["#72efdd","#90e0ef","#48cae4","#caf0f8"],schlittschuh:["#f1f5f9","#ffd166","#ffafcc","#a8dadc"],eishockey_puck:["#2b2d42","#343a40","#495057"],glocke:["#ffb703","#ffd166","#f4b942"],ei:["#fff8eb","#f5e6cc","#e9f5db"],maiskolben:["#ffd166","#ffb703","#ffe066"],futtereimer:["#457b9d","#e63946","#2a9d8f","#f4a261"],gummistiefel:["#3a86ff","#e63946","#52b788","#ffd166"],karotte:["#f77f00","#ff8c00","#e76f51"],radieschen:["#e63946","#d62828","#ff4d6d"],gemuesekiste:["#a47148","#b07d4f","#9c6644"],kohlkopf:["#52b788","#74c69d","#40916c"],weizenbuendel:["#e9c46a","#f4d35e","#d4a373"],wollknauel:["#f4a2b8","#fffaf0","#a8dadc","#ffd166"],kleeblatt:["#40916c","#52b788","#2d6a4f"],kuhglocke:["#ffb703","#ffd166","#e9c46a"],brezel:["#b56e3d","#c77d46","#9c5a31"],marmeladenglas:["#e63946","#ff70a6","#f77f00","#7b2cbf"],sternensplitter:["#ffd166","#ffe066","#ffb703","#ffef9f"],mondstein:["#8d99ae","#a8b2bd","#7c859e","#b5bcd6"],funkboje:["#00b4d8","#4cc9f0","#3a86ff","#06d6a0"],mondflagge:["#e63946","#ff9f1c","#3a86ff","#06d6a0"],kaesewuerfel:["#ffd166","#f4b942","#ffdf6b"],kaeserad:["#f4b942","#ffd166","#e9a825"],weltraum_snack:["#ff70a6","#72efdd","#ffd166","#b583e8"],schraubenmutter:["#94a3b8","#cbd5e1","#64748b"],batteriezelle:["#06d6a0","#4cc9f0","#ffd166"],kristallsplitter:["#b583e8","#e0aaff","#72efdd","#ff70a6"],mini_meteor:["#7f6a93","#8d7a9f","#6c587a"],sternenstaub_ball:["#e0aaff","#90e0ef","#ffd166","#ffafcc"],laser_spielzeug:["#ff4d6d","#00b4d8","#ffd166"]},Hc="12ab34",pg=`#${Hc}`;function Zo(o,t){const e=zc[o];return!e||e.length===0?"#d97f6c":e[Math.abs(t)%e.length]}function Vc(o,t,e,n){const s=fg(o,t,e,n);if(s)return s;const i=cg(o,t,e,n);if(i)return i;const r=ug(o,t,e,n);if(r)return r;const l=lg(o,t,e,n);if(l)return l;const c=hg(o,t,e,n);if(c)return c;const a=dg(o,t,e,n);if(a)return a;const f=new vt,h=(d,p=.72,g=.04)=>n(new z({color:d,roughness:p,metalness:g})),u=(d,p=e)=>(d.castShadow=p,d.receiveShadow=!0,f.add(d),d);switch(o){case"kruemel":{const d=n(new Et(.95,10,8)),p=u(new v(d,h(t,.92)));p.scale.set(1.05,.56,.88),p.position.y=.45;const g=n(new Et(.28,7,6)),m=h("#4e342e",.65);for(const[x,_]of[[-.35,.15],[.32,-.22],[.08,.36]]){const w=new v(g,m);w.position.set(x,.82,_),f.add(w)}break}case"baustein":{const d=n(new j(1.65,.9,1.25,3,.16)),p=u(new v(d,h(t,.62)));p.position.y=.45;const g=n(new ct(.26,.28,.24,12)),m=h(t,.55);for(const x of[-.42,.42])u(new v(g,m)).position.set(x,.98,0);break}case"socke_paar":{const d=n(new j(.95,.38,.48,3,.16)),p=n(new ct(.23,.22,.22,10)),g=h(t,.92),m=h("#fffaf0",.94),x=h("#ffd166",.88);for(const[_,w,S]of[[-.18,-.24,.22],[.2,.24,-.28]]){const A=new vt;A.position.set(_,.2,w),A.rotation.y=S,A.add(u(new v(d,g)));const y=new v(p,m);y.rotation.z=Math.PI*.5,y.position.set(-.46,.04,0),A.add(y);const M=new v(p,x);M.rotation.z=Math.PI*.5,M.scale.set(1.02,.45,1.02),M.position.set(-.22,.04,0),A.add(M),f.add(A)}break}case"spielzeugauto":{const d=n(new j(1.82,.52,1.04,3,.14)),p=u(new v(d,h(t,.48,.08)));p.position.y=.42,u(new v(n(new j(.92,.48,.84,3,.14)),h("#bfe7f6",.35,.1))).position.set(-.1,.82,0);const m=n(new ct(.24,.24,.22,12)),x=h("#2b211b",.85);for(const S of[-.55,.55])for(const A of[-.52,.52]){const y=new v(m,x);y.rotation.x=Math.PI*.5,y.position.set(S,.24,A),f.add(y)}const _=n(new Et(.11,8,6)),w=n(new $t({color:"#fff4b8"}));for(const S of[-.28,.28]){const A=new v(_,w);A.position.set(.91,.44,S),f.add(A)}break}case"kuscheltier":{const d=h("#c9936c",.94),p=h("#f0d5b8",.92),g=h("#2b211b",.6),m=u(new v(n(new Et(.62,12,10)),d));m.scale.set(.95,1.05,.86),m.position.y=.62;const x=new v(n(new Et(.38,10,8)),p);x.position.set(0,.58,.34),x.scale.set(.9,1,.55),f.add(x),u(new v(n(new Et(.52,12,10)),d)).position.set(0,1.38,.08);const w=n(new Et(.2,8,6));for(const T of[-.36,.36])u(new v(w,d)).position.set(T,1.78,.04);const S=new v(n(new Et(.19,8,6)),p);S.position.set(0,1.28,.48),S.scale.set(1.15,.82,.72),f.add(S);const A=new v(n(new Et(.08,6,6)),g);A.position.set(0,1.32,.61),f.add(A);const y=n(new Et(.06,6,6));for(const T of[-.18,.18]){const C=new v(y,g);C.position.set(T,1.48,.52),f.add(C)}const M=n(new Et(.22,8,6));for(const T of[-1,1]){const C=u(new v(M,d));C.position.set(T*.56,.82,.24),C.scale.set(.85,.85,1.35);const P=u(new v(M,d));P.position.set(T*.36,.22,.44),P.scale.set(.95,.82,1.38)}break}case"buch":{const d=u(new v(n(new j(1.56,.38,1.22,2,.06)),h(t,.72)));d.position.y=.22;const p=new v(n(new Zt(1.42,.26,1.12)),h("#fff8e8",.9));p.position.set(.05,.22,.04),f.add(p);const g=new v(n(new Zt(.14,.04,.42)),h("#e63946",.75));g.position.set(.2,.26,.68),f.add(g);break}case"stuhl":{const d=h("#b07d4f",.74),p=h("#d97f6c",.85),g=n(new ct(.11,.09,.85,10));for(const[_,w]of[[-.58,-.58],[.58,-.58],[-.58,.58],[.58,.58]])u(new v(g,d)).position.set(_,.425,w);const m=u(new v(n(new j(1.45,.22,1.45,3,.07)),p));m.position.y=.88,u(new v(n(new j(1.45,.95,.2,3,.07)),d)).position.set(0,1.4,-.62);break}case"zelt":{const d=new oi;d.moveTo(-.88,0),d.lineTo(.88,0),d.lineTo(0,1.72),d.closePath(),u(new v(n(new Fi(d,{depth:1.56,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2})),h("#f4a261",.88))).position.set(0,0,-.78);const g=new oi;g.moveTo(-.38,0),g.lineTo(.38,0),g.lineTo(0,1),g.closePath();const m=new v(n(new Fi(g,{depth:.04,bevelEnabled:!1})),h("#4e342e",.95));m.position.set(0,.02,.8),f.add(m);const x=new v(n(new ct(.055,.055,2,8)),h("#a47148",.72));x.position.set(0,1,0),f.add(x);const _=new v(n(new Yt(.18,.42,3)),h("#e63946",.75));_.rotation.z=-Math.PI*.5,_.position.set(.22,1.88,0),f.add(_);break}case"bett":{const d=u(new v(n(new j(1.76,.46,1.88,3,.08)),h("#8d5b4c",.76)));d.position.y=.23,u(new v(n(new j(1.76,1.05,.22,3,.08)),h("#7a4d3f",.76))).position.set(0,.58,-.86),u(new v(n(new j(1.56,.28,1.64,3,.09)),h("#fff8eb",.92))).position.set(0,.52,.02),u(new v(n(new j(1.62,.32,1.12,4,.14)),h("#e07a5f",.9))).position.set(0,.68,.32);const x=n(new j(.62,.2,.4,3,.09)),_=h("#dceefb",.92);for(const w of[-.36,.36])u(new v(x,_)).position.set(w,.73,-.5);break}case"kleiderschrank":{const d=u(new v(n(new j(1.78,1.85,1.24,3,.08)),h("#8b5e34",.76)));d.position.y=.925;const p=n(new j(.8,1.56,.08,2,.03)),g=h("#a47148",.72);for(const A of[-1,1]){const y=new v(p,g);y.position.set(A*.43,.95,.63),f.add(y)}const m=n(new Et(.065,8,6)),x=h("#ffd166",.42,.35);for(const A of[-1,1]){const y=new v(m,x);y.position.set(A*.14,.98,.69),f.add(y)}const _=new v(n(new j(.42,.18,.26,3,.08)),h("#e63946",.9));_.position.set(.02,.72,.72),_.rotation.z=-.3,f.add(_);const w=new v(n(new ct(.32,.28,.16,12)),x);w.position.set(0,2.02,0),f.add(w);const S=n(new Yt(.1,.24,5));for(let A=0;A<5;A++){const y=Math.PI*2*A/5,M=new v(S,x);M.position.set(Math.cos(y)*.24,2.18,Math.sin(y)*.24),f.add(M)}break}case"spielzeugmaus":{const d=u(new v(n(new Et(.85,12,10)),h("#ff70a6",.78)));d.scale.set(1.2,.72,.85),d.position.y=.52;const p=n(new ct(.32,.32,.08,10)),g=h("#ffd166",.7);for(const x of[-.52,.52]){const _=new v(p,g);_.rotation.z=Math.PI*.35,_.position.set(.45,.95,x),f.add(_)}const m=new v(n(new ct(.08,.04,1.3,6)),h("#f28aa2",.8));m.rotation.z=Math.PI*.5,m.position.set(-1.35,.36,0),f.add(m);break}case"socke":{const d=u(new v(n(new j(1.1,.38,.52,3,.16)),h("#ffd166",.88)));d.position.y=.24;const p=new v(n(new ct(.24,.22,.22,10)),h("#e63946",.9));p.rotation.z=Math.PI*.5,p.position.set(-.5,.26,0),f.add(p);break}default:{const d=u(new v(n(new Et(.85,12,10)),h(t,.75)));d.position.y=.72;break}}return f}function Ys(o,t,e,n,s){const i=[],l=Vc(o,t,!1,h=>(i.push(h),h)),c=s(Se(l));for(const h of i)h.dispose();const a=s(new z({vertexColors:!0,roughness:e,metalness:n})),f=new v(c,a);return f.receiveShadow=!0,{mesh:f,material:a}}function mg(o){const t=[],n=Vc(o,pg,!1,c=>(t.push(c),c));n.updateMatrixWorld(!0);const s=new vt,i=new vt;if(n.traverse(c=>{if(!(c instanceof v))return;const f=c.material?.color?.getHexString()===Hc,h=new v(c.geometry,c.material);h.matrixAutoUpdate=!1,h.matrix.copy(c.matrixWorld),h.matrixWorld.copy(c.matrixWorld),f?s.add(h):i.add(h)}),s.children.length===0){const c=Se(i);for(const a of t)a.dispose();return{bodyGeo:c,detailGeo:null}}const r=Wr(s),l=i.children.length>0?Se(i):null;for(const c of t)c.dispose();return{bodyGeo:r,detailGeo:l}}const gg=new Set(["bett","kleiderschrank","zelt","holzkarren","gartentor","hollywoodschaukel","gartenpavillon","trampolin","gewaechshaus","mikrowelle","tisch","herd","kuehlschrank","sessel","fernseher","sofa","regal","klavier","waschmaschine","badewanne","kommode","standuhr","traktor_anhaenger","apfelbaum","whirlpool","poolrutsche","surfbrett","rettungsboot","eiswagen","leuchtturm","katamaran","strandhuette","hafenkran","fischkutter","anker","piratenschiff","pistenraupe","iglu_gross","schneemobil","skihuette","karussell","lebkuchenhaus","eisbrecher","eisburg","rentierschlitten","nordpol_werkstatt","pferdewagen","huehnerstall","feld_anhaenger","bauerngarten_haus","heupresse","rote_scheune","wasserfass_wagen","windmuehle","maehdrescher","erntefest_zelt","mondbasis","mondrakete","kaese_shuttle","kaese_ufo","weltraum_dock","raumstation","asteroiden_bohrer","kometen_schiff","katzen_kreuzer","galaxie_portal"]);class Ll{group=new vt;isGarden;isBeach;hasWindupKey;largeItems=new Map;pools=new Map;bounceMap=new Map;patchedItems=new Set;critterGroup=new vt;critterMesh;frogKey=null;patchMesh;sockGlowRing;disposables=[];frogHopTimer=0;dummy=new je;colorTmp=new Jt;constructor(t,e){this.isGarden=t.room.world==="garden",this.isBeach=t.room.world==="beach",this.hasWindupKey=t.room.world!=="house";const n=p=>(this.disposables.push(p),p),s=new Map;for(const p of t.room.items){const g=s.get(p.kind);g?(g.count+=1,g.maxSize=Math.max(g.maxSize,p.size)):s.set(p.kind,{count:1,maxSize:p.size})}for(const[p,g]of s.entries()){if(g.maxSize>=5)continue;const m=p in zc,x=g.maxSize===1?96:Math.max(24,g.count+8),_=e&&g.maxSize>=2;if(m){const{bodyGeo:w,detailGeo:S}=mg(p);n(w);const A=n(new z({color:"#ffffff",roughness:.76,metalness:.04})),y=new Pi(w,A,x);y.instanceMatrix.setUsage(Ri),y.castShadow=_,y.receiveShadow=!0,y.setColorAt(0,new Jt("#ffffff")),y.count=0,this.group.add(y);let M=null;S&&(n(S),M=new Pi(S,n(new z({vertexColors:!0,roughness:.78,metalness:.04})),x),M.instanceMatrix.setUsage(Ri),M.castShadow=!1,M.receiveShadow=!0,M.count=0,this.group.add(M)),this.pools.set(p,{body:y,detail:M,tinted:!0,canCastShadow:g.maxSize>=2,maxCount:x,count:0})}else{const{mesh:w}=Ys(p,"#e76f51",.82,.04,n),S=new Pi(w.geometry,w.material,x);S.instanceMatrix.setUsage(Ri),S.castShadow=_,S.receiveShadow=!0,S.count=0,this.group.add(S),this.pools.set(p,{body:S,detail:null,tinted:!1,canCastShadow:g.maxSize>=2,maxCount:x,count:0})}}const i=new vt,r=[],l=p=>(r.push(p),p),c=new v(l(new j(.92,.08,.34,1,.03)),l(new z({color:"#fff5e4"})));i.add(c);const a=new v(l(new Zt(.28,.1,.28)),l(new z({color:"#e76f51"})));i.add(a);const f=n(Se(i));for(const p of r)p.dispose();this.patchMesh=new Pi(f,n(new z({vertexColors:!0,roughness:.85})),96),this.patchMesh.instanceMatrix.setUsage(Ri),this.patchMesh.count=0,this.group.add(this.patchMesh);const h=t.room.world,u=h==="space"?"aufziehalien":h==="farm"?"aufziehkueken":h==="winter"?"aufziehpinguin":h==="beach"?"aufziehkrabbe":h==="garden"?"aufziehfrosch":"spielzeugmaus",d=h==="space"?"#72efdd":h==="farm"?"#ffd166":h==="winter"?"#2b2d42":h==="beach"?"#e63946":h==="garden"?"#52b788":"#ff70a6";this.critterMesh=Ys(u,d,.62,.12,n).mesh,this.critterMesh.castShadow=e,this.critterGroup.add(this.critterMesh),this.hasWindupKey&&(this.frogKey=new v(n(new j(.14,.56,.72,2,.05)),n(new z({color:"#ffd166",roughness:.35,metalness:.45}))),this.frogKey.position.set(-.18,1.15,0),this.critterGroup.add(this.frogKey)),this.group.add(this.critterGroup),this.sockGlowRing=new v(n(new me(.45,.045,6,18)),n(new $t({color:"#ffd166",transparent:!0,opacity:.72,side:Te}))),this.sockGlowRing.rotation.x=Math.PI*.5,this.sockGlowRing.visible=!1,this.group.add(this.sockGlowRing),this.syncLargeItems(t,e,n)}syncLargeItems(t,e,n){for(const s of t.room.items){if(this.pools.has(s.kind)||this.largeItems.has(s.id))continue;const i=Zo(s.kind,s.id),{mesh:r,material:l}=Ys(s.kind,i,.82,.04,n);r.castShadow=e&&s.size>=3,this.group.add(r),this.largeItems.set(s.id,{itemId:s.id,kind:s.kind,mesh:r,material:l,opacity:1,isTall:s.size>=4})}}triggerFrogHop(){this.frogHopTimer=.55}setDynamicShadows(t){for(const e of this.pools.values())e.body.castShadow=t&&e.canCastShadow;this.critterMesh.castShadow=t;for(const e of this.largeItems.values())e.mesh.castShadow=t&&e.isTall}reset(t,e){this.bounceMap.clear(),this.patchedItems.clear(),this.frogHopTimer=0,this.patchMesh.count=0;const n=new Set(t.room.items.map(i=>i.id));for(const[i,r]of this.largeItems.entries())n.has(i)?(r.opacity=1,r.material.transparent=!1,r.material.opacity=1,r.material.depthWrite=!0):r.mesh.visible=!1;for(const i of this.pools.values())i.count=0,i.body.count=0,i.detail&&(i.detail.count=0);const s=i=>(this.disposables.push(i),i);this.syncLargeItems(t,e,s)}triggerLevelUnlockPop(t,e,n){if(!n)for(const s of e.room.items){if(s.status!=="floor"||!(s.size===t||t>=xt.levels.maxLevel&&s.size===6))continue;let r=this.bounceMap.get(s.id);r||(r={y:0,vy:0,wasThrowing:!1},this.bounceMap.set(s.id,r)),r.vy=Math.max(r.vy,s.size>=4?1.85:2.35)}}update(t,e,n,s,i,r,l=!1){const c=w=>(this.disposables.push(w),w),a=e.robot,h=a.radius+xt.robot.suctionRadiusMargin+xt.render3d.suctionPreviewMargin,u=xt.render3d.suctionStretchMax,d=xt.render3d.smallItemVisualBoost;for(const w of this.pools.values())w.count=0;let p=0,g=0,m=0,x=!1;for(const w of e.room.items){const A=!(w.status==="throwing"&&w.throwProgress<=.001)&&(w.status==="floor"||w.status==="sucking"||w.status==="throwing");A&&w.hidesLostSock&&w.status==="floor"&&(g=w.x*Y,m=w.y*Y,x=!0);let y=this.bounceMap.get(w.id);y||(y={y:0,vy:0,wasThrowing:!1},this.bounceMap.set(w.id,y)),y.wasThrowing&&w.status==="floor"&&(y.vy=2.6,(this.isGarden||this.isBeach)&&this.patchedItems.add(w.id)),y.wasThrowing=w.status==="throwing",(y.y>0||y.vy!==0)&&(y.vy-=12.5*t,y.y+=y.vy*t,y.y<=0&&(y.y=0,y.vy=0));const M=n.items.get(w.id);let T=(M?.x??w.x)*Y,C=(M?.y??w.y)*Y,P=y.y,L=gg.has(w.kind)?0:bn(M?.rotation??w.rotation),F=0,I=0;const N=w.radius*Y*(w.size===1?d:1);let k=N,H=N,D=N;const q=Jc(w.size,a.level);if(w.status==="floor"&&w.cooldown<=0&&q){const gt=Math.hypot(w.x-a.x,w.y-a.y);if(gt<h+w.radius*.45&&gt>1){const at=1-Math.min(1,gt/(h+w.radius*.45));T+=(a.x-w.x)/gt*at*.08+Math.sin(i*38+w.id)*at*.025,C+=(a.y-w.y)/gt*at*.08}if(y.y===0&&y.vy===0){const at=Kc(w.id,w.size,i,l);P+=at.liftFactor*Math.min(.75,Math.max(.24,N*1.15)),k*=at.squashXZ,H*=at.squashY,D*=at.squashXZ}}else if(w.status==="sucking"){const gt=w.suctionProgress,at=(this.isGarden?.36:.2)*a.radius,kt=n.robotX+Math.cos(n.robotAngle)*at,ee=n.robotY+Math.sin(n.robotAngle)*at,ut=gt*gt,nt=w.suctionStartX+(kt-w.suctionStartX)*ut,bt=w.suctionStartY+(ee-w.suctionStartY)*ut;T=nt*Y,C=bt*Y,P+=Math.sin(gt*Math.PI)*(this.isGarden?.2:.55);const Z=Math.atan2(ee-w.suctionStartY,kt-w.suctionStartX);L=bn(Z),I=this.isGarden?gt*Math.PI*1.4:gt*.8;const mt=1+(u-1)*Math.sin(gt*Math.PI),pt=Math.max(.18,1-gt*.74);k=N*pt*mt,H=N*pt/Math.sqrt(mt),D=N*pt/Math.sqrt(mt)}else if(w.status==="throwing"){const gt=w.throwProgress;if(P+=Math.sin(gt*Math.PI)*1.65,L+=gt*Math.PI*4,F=gt*Math.PI*2,I=gt*Math.PI*1.5,this.isGarden&&gt<.32){const at=.25+gt/.32*.4;k*=at,H*=at,D*=at}else if(this.isGarden&&gt<.5){const at=.65+(gt-.32)/.18*.52;k*=at,H*=at,D*=at}}if((this.isGarden||this.isBeach)&&w.status==="floor"&&this.patchedItems.has(w.id)&&p<96){this.dummy.position.set(T,P+N*.78,C),this.dummy.rotation.set(0,.4,.2);const gt=Math.max(.16,Math.min(.42,N*.8));this.dummy.scale.set(gt,gt,gt),this.dummy.updateMatrix(),this.patchMesh.setMatrixAt(p,this.dummy.matrix),p+=1}const G=this.pools.get(w.kind);if(G){if(!A||G.count>=G.maxCount)continue;const gt=G.count;this.dummy.position.set(T,P,C),this.dummy.rotation.set(F,L,I),this.dummy.scale.set(k,H,D),this.dummy.updateMatrix(),G.body.setMatrixAt(gt,this.dummy.matrix),G.tinted&&(this.colorTmp.set(Zo(w.kind,w.id)),G.body.setColorAt(gt,this.colorTmp)),G.detail&&G.detail.setMatrixAt(gt,this.dummy.matrix),G.count+=1;continue}let U=this.largeItems.get(w.id);if(!U){const gt=Zo(w.kind,w.id),{mesh:at,material:kt}=Ys(w.kind,gt,.82,.04,c);at.castShadow=r&&w.size>=3,this.group.add(at),U={itemId:w.id,kind:w.kind,mesh:at,material:kt,opacity:1,isTall:w.size>=4},this.largeItems.set(w.id,U)}if(U.mesh.visible=A,!A)continue;U.mesh.position.set(T,P,C),U.mesh.rotation.set(F,L,I),U.mesh.scale.set(k,H,D);const tt=U.isTall&&C>n.robotY*Y-.2&&C<s,it=Math.abs(T-n.robotX*Y)<w.radius*Y+a.radius*Y*.65,Rt=C-n.robotY*Y<w.radius*Y+1.2,ft=tt&&it&&Rt&&w.status==="floor"?xt.render3d.occlusionOpacity:1,wt=Bc(1/xt.render3d.occlusionFadeTime*3,t);if(Math.abs(U.opacity-ft)>.005){U.opacity+=(ft-U.opacity)*wt;const gt=U.opacity<.99;U.material.transparent!==gt&&(U.material.transparent=gt),U.material.opacity=U.opacity,U.material.depthWrite=!gt}}for(const w of this.pools.values())w.body.count=w.count,w.body.instanceMatrix.needsUpdate=!0,w.body.instanceColor&&(w.body.instanceColor.needsUpdate=!0),w.detail&&(w.detail.count=w.count,w.detail.instanceMatrix.needsUpdate=!0);this.patchMesh.count=p,this.patchMesh.instanceMatrix.needsUpdate=!0,this.frogHopTimer>0&&(this.frogHopTimer=Math.max(0,this.frogHopTimer-t));const _=this.hasWindupKey&&!e.room.mouse.alive&&this.frogHopTimer>0;if(this.critterGroup.visible=e.room.mouse.alive||_,this.critterGroup.visible){const w=this.frogHopTimer>0?Math.sin(this.frogHopTimer/.55*Math.PI)*2.2:0;this.critterGroup.position.set(n.mouseX*Y,w,n.mouseY*Y),this.critterGroup.rotation.y=bn(n.mouseAngle);const S=e.room.mouse.radius*Y*1.15;this.critterGroup.scale.set(S,S,S),this.frogKey&&(this.frogKey.rotation.y=i*8)}if(this.sockGlowRing.visible=x,x){const w=1+Math.sin(i*4.2)*.14;this.sockGlowRing.position.set(g,.08,m),this.sockGlowRing.scale.set(w,w,1)}}dispose(){for(const t of this.disposables)t.dispose();this.largeItems.clear()}}class xg{sun;hemi;frustumSize=9.5;currentShadowSize=1024;offsetX=5.5;offsetY=11;offsetZ=4.2;constructor(t,e){this.hemi=new jd("#fff8eb","#d8b78f",.92),t.add(this.hemi),this.sun=new n0("#ffedd0",1.65),this.sun.position.set(this.offsetX,this.offsetY,this.offsetZ),this.sun.shadow.camera.near=2,this.sun.shadow.camera.far=32,this.sun.shadow.camera.left=-this.frustumSize,this.sun.shadow.camera.right=this.frustumSize,this.sun.shadow.camera.top=this.frustumSize,this.sun.shadow.camera.bottom=-this.frustumSize,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=2.4,t.add(this.sun),t.add(this.sun.target),this.applyQuality(e)}applyQuality(t){this.sun.castShadow=t.useDynamicShadows,t.useDynamicShadows&&t.shadowSize!==this.currentShadowSize?(this.currentShadowSize=t.shadowSize,this.sun.shadow.mapSize.set(t.shadowSize,t.shadowSize),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null):t.useDynamicShadows&&this.sun.shadow.mapSize.set(t.shadowSize,t.shadowSize)}followTarget(t,e){const n=this.frustumSize*2/Math.max(256,this.currentShadowSize),s=Math.round(t/n)*n,i=Math.round(e/n)*n;this.sun.target.position.set(s,0,i),this.sun.position.set(s+this.offsetX,this.offsetY,i+this.offsetZ)}dispose(){this.sun.shadow.map?.dispose()}}class Dl{group=new vt;tiltGroup=new vt;bodyMesh;bladeGroup=new vt;steeringWheelGroup=new vt;wheels=[];debrisMesh;overflowMesh;lidPivot=new vt;lidGroup=new vt;lidRimMat;warningTriangle;boostRing;fillRingMesh;fillRingGeo;blobShadow;disposables=[];scaleSpring=new pe(1,210,15);fillSpring=new pe(0,160,14);lidAngleSpring=new pe(0,190,14);tiltRollSpring=new pe(0,130,15);tiltPitchSpring=new pe(0,130,15);steerSpring=new pe(0,170,16);currentBladeSpeed=0;currentLidLift=0;currentScale=1;gulpTimer=0;deckJoltTimer=0;prevVx=0;prevVz=0;prevAngle=0;lastLevel=1;lastRingBucket=-1;colLow=new Jt("#4caf50");colMid=new Jt("#f4a261");colHigh=new Jt("#e63946");colTmp=new Jt;constructor(t){const e=nt=>(this.disposables.push(nt),nt),n=[],s=nt=>(n.push(nt),nt);this.group.add(this.tiltGroup),this.blobShadow=new v(e(new ct(1.12,1.12,.005,22)),e(new $t({color:"#1f2b14",transparent:!0,opacity:.25,depthWrite:!1}))),this.blobShadow.position.y=.008,this.blobShadow.visible=!t,this.group.add(this.blobShadow);const i=new vt,r=s(new z({color:xt.render3d.palette.mowerRed})),l=s(new z({color:xt.render3d.palette.mowerDark})),c=s(new z({color:"#475569"})),a=s(new z({color:"#333533"})),f=s(new z({color:"#fff4b8"})),h=s(new z({color:"#cbd5e1"})),u=new v(s(new ct(.62,.65,.14,18)),l);u.position.set(.08,.14,0),u.scale.set(.92,1,1.16),i.add(u);const d=new v(s(new j(.38,.18,.36,2,.04)),l);d.position.set(.08,.17,.68),d.rotation.x=.15,i.add(d);const p=new v(s(new j(1.42,.14,.78,2,.05)),c);p.position.set(-.02,.25,0),i.add(p);const g=new v(s(new j(.74,.28,.76,3,.1)),r);g.position.set(.46,.42,0),i.add(g);const m=new v(s(new j(.62,.14,.64,3,.07)),r);m.position.set(.5,.56,0),m.rotation.z=-.1,i.add(m);for(const nt of[-.56,.56]){const bt=new v(s(new j(.64,.12,.34,2,.05)),r);bt.position.set(-.46,.52,nt),i.add(bt)}const x=new v(s(new j(.08,.24,.52,2,.02)),l);x.position.set(.82,.41,0),i.add(x);const _=new v(s(new j(.1,.1,.88,2,.04)),h);_.position.set(.87,.24,0),i.add(_);const w=s(new Et(.085,8,6));for(const nt of[-.23,.23]){const bt=new v(w,f);bt.position.set(.83,.45,nt),i.add(bt)}const S=new v(s(new ct(.04,.045,.34,8)),l);S.position.set(.28,.62,0),S.rotation.z=.45,i.add(S);const A=new v(s(new j(.46,.12,.5,2,.05)),a);A.position.set(-.14,.41,0),i.add(A);const y=new v(s(new j(.1,.26,.46,2,.04)),a);y.position.set(-.34,.55,0),y.rotation.z=.14,i.add(y);const M=new v(s(new j(.56,.08,.94,2,.04)),l);M.position.set(-.76,.29,0),i.add(M);const T=new v(s(new Zt(.22,.08,.58)),c);T.position.set(-.46,.31,0),i.add(T),this.bodyMesh=new v(e(Se(i)),e(new z({vertexColors:!0,roughness:.46,metalness:.12}))),this.bodyMesh.castShadow=t,this.bodyMesh.receiveShadow=!0,this.tiltGroup.add(this.bodyMesh);const C=new vt,P=new v(s(new me(.16,.032,8,16)),l);C.add(P);const L=new v(s(new Zt(.28,.04,.04)),c);C.add(L);const F=new v(e(Se(C)),e(new z({vertexColors:!0,roughness:.55})));this.steeringWheelGroup.add(F),this.steeringWheelGroup.position.set(.2,.74,0),this.steeringWheelGroup.rotation.y=Math.PI*.5,this.steeringWheelGroup.rotation.x=-.45,this.tiltGroup.add(this.steeringWheelGroup);const I=(nt,bt)=>{const Z=new vt,mt=new v(s(new ct(nt,nt,bt,16)),s(new z({color:"#2b211b"})));mt.rotation.x=Math.PI*.5,Z.add(mt);const pt=new v(s(new ct(nt*.52,nt*.52,bt+.02,12)),s(new z({color:"#e2e8f0"})));pt.rotation.x=Math.PI*.5,Z.add(pt);const Lt=new v(s(new Zt(nt*.88,nt*.16,bt+.035)),s(new z({color:"#475569"})));Z.add(Lt);const At=new v(e(Se(Z)),e(new z({vertexColors:!0,roughness:.72,metalness:.12})));return At.castShadow=t,At},N=I(.28,.2),k=I(.19,.15),H=[{x:-.5,z:-.7,r:.28,front:!1},{x:-.5,z:.7,r:.28,front:!1},{x:.56,z:-.56,r:.19,front:!0},{x:.56,z:.56,r:.19,front:!0}];for(let nt=0;nt<H.length;nt++){const bt=H[nt],Z=new vt;Z.position.set(bt.x,bt.r,bt.z);const mt=new vt,pt=bt.front?k:N,Lt=nt<2?nt===0?N:new v(pt.geometry,pt.material):nt===2?k:new v(pt.geometry,pt.material);Lt.castShadow=t,mt.add(Lt),Z.add(mt),this.tiltGroup.add(Z),this.wheels.push({steerGroup:Z,rollGroup:mt,radius:bt.r,isFront:bt.front})}const D=e(new Zt(.98,.04,.12)),q=e(new z({color:"#e2e8f0",roughness:.3,metalness:.65})),G=new v(D,q),U=new v(D,q);U.rotation.y=Math.PI*.5,this.bladeGroup.add(G,U),this.bladeGroup.position.set(.08,.09,0),this.tiltGroup.add(this.bladeGroup),this.fillRingGeo=e(new Ee(.68,.78,24,1,Math.PI*.5,.01)),this.fillRingMesh=new v(this.fillRingGeo,e(new $t({color:"#4caf50",side:Te}))),this.fillRingMesh.rotation.x=-Math.PI*.5,this.fillRingMesh.position.set(.08,.22,0),this.tiltGroup.add(this.fillRingMesh);const tt=new vt,it=["#52b788","#70e000","#ffd166","#e76f51","#d96b27","#40916c"],Rt=s(new Et(.12,6,5)),$=s(new Zt(.15,.12,.14));for(let nt=0;nt<14;nt++){const bt=nt*2.39996%(Math.PI*2),Z=Math.cos(bt)*(nt===0?0:.11+nt%3*.05),mt=Math.sin(bt)*(nt===0?0:.16+nt%4*.06),pt=new v(nt%2===0?Rt:$,s(new z({color:it[nt%it.length]})));pt.position.set(Z,.07+nt*.025,mt),pt.rotation.set(nt*.4,nt*.8,nt*.25),tt.add(pt)}this.debrisMesh=new v(e(Se(tt)),e(new z({vertexColors:!0,roughness:.84}))),this.debrisMesh.position.set(-.76,.34,0),this.debrisMesh.castShadow=t,this.debrisMesh.visible=!1,this.tiltGroup.add(this.debrisMesh);const ft=new vt,wt=["#70e000","#ffd166","#e76f51"];for(let nt=0;nt<3;nt++){const bt=new v(s(new j(.18,.14,.16,2,.05)),s(new z({color:wt[nt]})));bt.position.set((nt-1)*.08,.05,(nt-1)*.26),bt.rotation.set(.25,nt*1.1,-.2),ft.add(bt)}this.overflowMesh=new v(e(Se(ft)),e(new z({vertexColors:!0,roughness:.82}))),this.overflowMesh.position.set(-.76,.72,0),this.overflowMesh.visible=!1,this.tiltGroup.add(this.overflowMesh);const gt=new v(e(new j(.54,.44,.9,2,.08)),e(new z({color:"#e6f7ed",transparent:!0,opacity:.34,roughness:.18,side:Te,depthWrite:!1})));gt.position.set(-.76,.54,0),gt.renderOrder=2,this.tiltGroup.add(gt),this.lidPivot.position.set(-.49,.76,0),this.lidGroup.position.set(-.27,0,0),this.lidPivot.add(this.lidGroup);const at=new v(e(new j(.54,.06,.9,2,.03)),e(new z({color:"#e8faf0",transparent:!0,opacity:.45,roughness:.2,depthWrite:!1})));at.renderOrder=3,this.lidGroup.add(at),this.lidRimMat=e(new z({color:"#4caf50",roughness:.45}));const kt=new v(e(new j(.58,.055,.94,2,.02)),this.lidRimMat);kt.position.y=-.01,this.lidGroup.add(kt),this.tiltGroup.add(this.lidPivot);for(const nt of n)nt.dispose();this.warningTriangle=new vt;const ee=new v(e(new Yt(.28,.46,3)),e(new z({color:"#ffd166",roughness:.5})));ee.position.y=.23,this.warningTriangle.add(ee);const ut=new v(e(new ct(.04,.04,.2,8)),e(new $t({color:"#2b211b"})));ut.position.set(0,.24,.12),this.warningTriangle.add(ut),this.warningTriangle.position.set(-.82,1.08,0),this.warningTriangle.visible=!1,this.tiltGroup.add(this.warningTriangle),this.boostRing=new v(e(new me(1.22,.06,8,26)),e(new $t({color:"#ffd166",transparent:!0,opacity:.75}))),this.boostRing.rotation.x=Math.PI*.5,this.boostRing.position.y=.06,this.boostRing.visible=!1,this.group.add(this.boostRing)}setDynamicShadows(t){this.blobShadow.visible=!t,this.bodyMesh.castShadow=t,this.debrisMesh.castShadow=t}triggerGulp(){this.gulpTimer=.24}triggerDeckJolt(){this.deckJoltTimer=.16}triggerLevelUpSquash(){this.scaleSpring.value=.74,this.scaleSpring.velocity=4.6}triggerBurstReset(){this.fillSpring.reset(0),this.gulpTimer=0}reset(){this.scaleSpring.reset(1),this.fillSpring.reset(0),this.lidAngleSpring.reset(0),this.tiltRollSpring.reset(0),this.tiltPitchSpring.reset(0),this.steerSpring.reset(0),this.currentBladeSpeed=0,this.currentLidLift=0,this.currentScale=1,this.gulpTimer=0,this.deckJoltTimer=0,this.lastRingBucket=-1,this.lastLevel=1;for(const t of this.wheels)t.steerGroup.rotation.y=0,t.rollGroup.rotation.z=0}getCatSeatPose(t){const e=t*Y*this.currentScale,n=-.14*e,s=Math.min(2.15,.48*e);return{localX:n,localY:s,localZ:0,pitch:this.tiltGroup.rotation.z,roll:this.tiltGroup.rotation.x}}getCatSeatY(t){return this.getCatSeatPose(t).localY}getWheelDebugInfo(){return this.wheels.map(t=>({steerY:t.steerGroup.rotation.y,rollZ:t.rollGroup.rotation.z,rollX:t.rollGroup.rotation.x,rollY:t.rollGroup.rotation.y,isFront:t.isFront}))}update(t,e,n,s,i,r,l,c,a,f,h,u,d,p,g,m=!0){c!==this.lastLevel&&(c>this.lastLevel&&this.triggerLevelUpSquash(),this.lastLevel=c);const x=l*Y,_=this.scaleSpring.step(t);this.currentScale=_;const w=x*_;let S=0,A=0;this.deckJoltTimer>0&&(this.deckJoltTimer=Math.max(0,this.deckJoltTimer-t),g||(S+=Math.sin(p*58)*.04)),a>=1&&!f&&!g&&(S+=Math.sin(p*40)*.028,A+=Math.cos(p*34)*.022),this.group.position.set(e+S,0,n+A),this.group.rotation.y=bn(s),this.tiltGroup.scale.set(w,w,w),this.blobShadow.scale.set(w*1.15,1,w*1.15);const y=i*Y,M=r*Y,T=Math.cos(s),C=Math.sin(s),P=y*T+M*C,L=Math.hypot(i,r),F=m&&!f?11+Math.min(1,L/300)*14:0;this.currentBladeSpeed+=(F-this.currentBladeSpeed)*(1-Math.exp(-8*t)),this.bladeGroup.rotation.y+=t*this.currentBladeSpeed;const I=t>.001?(y-this.prevVx)/t:0,N=t>.001?(M-this.prevVz)/t:0;this.prevVx=y,this.prevVz=M;const k=I*T+N*C;let H=s-this.prevAngle;for(;H>Math.PI;)H-=Math.PI*2;for(;H<-Math.PI;)H+=Math.PI*2;this.prevAngle=s;const D=t>.001?H/t:0,q=Math.max(-.42,Math.min(.42,-D*.14));this.steerSpring.target=q;const G=this.steerSpring.step(t);this.steeringWheelGroup.rotation.z=-G*1.8;const U=P*t;for(const Z of this.wheels)Z.rollGroup.rotation.z-=U/(Z.radius*Math.max(.5,w)),Z.isFront&&(Z.steerGroup.rotation.y=G);const tt=8*Math.PI/180,it=10*Math.PI/180;this.tiltPitchSpring.target=g?0:Math.max(-tt,Math.min(tt,-k*.012)),this.tiltRollSpring.target=g?0:Math.max(-it,Math.min(it,D*.045)),this.tiltGroup.rotation.z=this.tiltPitchSpring.step(t),this.tiltGroup.rotation.x=this.tiltRollSpring.step(t);let Rt=Math.min(1.25,a);const $=u>0?xt.burstSequence.totalVisualDuration-u:-1,ft=$>=0&&$<=xt.burstSequence.silenceDuration;ft?Rt=xt.render3d.burstBagPreInflate:h&&(Rt*=.65+.25*Math.sin(p*24)),this.fillSpring.target=Rt;const wt=ft?xt.render3d.burstBagPreInflate:this.fillSpring.step(t);let gt=0;this.gulpTimer>0&&(this.gulpTimer=Math.max(0,this.gulpTimer-t),gt=Math.sin(this.gulpTimer/.24*Math.PI)*.22,g||(this.debrisMesh.rotation.y+=t*5));const at=wt>.03&&(!f||ft);if(this.debrisMesh.visible=at,at){const Z=.88+Math.min(.2,wt*.14);this.debrisMesh.scale.set(Z,.22+wt*.82+gt*.45,Z)}const kt=ft?1.25:f?0:Math.max(0,Math.min(1,(a-.5)/.55));this.overflowMesh.visible=kt>.02,this.overflowMesh.visible&&this.overflowMesh.scale.set(.6+kt*.45,kt,.6+kt*.45);let ee=0,ut=0,nt=0;ft?(this.currentLidLift=.2,ee=-.35):f?(this.currentLidLift=0,ee=-1.75):a>=1?(this.currentLidLift=.08+(g?0:Math.abs(Math.sin(p*24))*.08),g||(ut=Math.sin(p*32)*.08,nt=Math.cos(p*28)*.07),ee=-.14):a>=.5?(this.currentLidLift=(a-.5)*.1,g||(nt=Math.sin(p*18)*.04),ee=-(a-.5)*.16):(this.currentLidLift=0,ee=0),this.lidAngleSpring.target=ee,this.lidPivot.position.set(-.49,.76+this.currentLidLift,0),this.lidPivot.rotation.z=this.lidAngleSpring.step(t),this.lidGroup.rotation.set(ut,0,nt),ft||a>=1?this.lidRimMat.color.copy(this.colHigh):f?this.lidRimMat.color.set("#64748b"):a<.5?(this.colTmp.copy(this.colLow).lerp(this.colMid,a*2),this.lidRimMat.color.copy(this.colTmp)):(this.colTmp.copy(this.colMid).lerp(this.colHigh,Math.min(1,(a-.5)*2)),this.lidRimMat.color.copy(this.colTmp));const bt=Math.round(Math.min(1,a)*24);if(bt!==this.lastRingBucket){this.lastRingBucket=bt;const Z=Math.max(.02,bt/24*Math.PI*2),mt=new Ee(.68,.78,24,1,Math.PI*.5,Z);this.fillRingMesh.geometry.dispose(),this.fillRingMesh.geometry=mt,this.fillRingGeo=mt,this.fillRingMesh.material.color.set(a>=1?"#ffffff":a>=.5?"#ffd166":"#70e000")}this.fillRingMesh.visible=bt>0&&!f,this.warningTriangle.visible=a>=1&&!f,this.warningTriangle.visible&&(this.warningTriangle.rotation.y=-this.group.rotation.y,this.warningTriangle.position.y=1.12+Math.sin(p*4)*.06),this.boostRing.visible=d>0,this.boostRing.visible&&this.boostRing.scale.setScalar(w*(1.05+Math.sin(p*8)*.05))}dispose(){this.fillRingGeo.dispose();for(const t of this.disposables)t.dispose()}}const Jo=["hoch","mittel","niedrig"];class vg{tier;windowElapsed=0;windowFrames=0;lastFps=60;warmupRemaining=1;locked=!1;constructor(t="hoch",e=!1){this.tier=t,this.locked=e}getTier(){return this.tier}getFps(){return Math.round(this.lastFps)}getPreset(){const t=xt.render3d.quality[this.tier];return{tier:this.tier,...t}}setTier(t,e=!0){this.tier=t,this.locked=e,this.windowElapsed=0,this.windowFrames=0}recordFrame(t,e){if(e||t<=0||t>.25)return!1;if(this.warmupRemaining>0)return this.warmupRemaining-=t,!1;if(this.windowElapsed+=t,this.windowFrames+=1,this.windowElapsed>=xt.render3d.qualityDowngradeWindowSec&&(this.lastFps=this.windowFrames/this.windowElapsed,this.windowElapsed=0,this.windowFrames=0,!this.locked&&this.lastFps<xt.render3d.qualityDowngradeFps)){const n=Jo.indexOf(this.tier);if(n>=0&&n<Jo.length-1)return this.tier=Jo[n+1],this.warmupRemaining=.8,!0}return!1}}function Mg(o){const t=xt.render3d.palette;return o==="kueche"?{wallBack:"#e3ede9",wallSide:"#d3e1dd",baseboard:"#5f7470",plinth:"#b9b2a2",rugOuter:"#a9c7c2",rugInner:"#7ea19b",floor:["#efe9dc","#d9d2c3","#c9c1b0"]}:o==="wohnzimmer"?{wallBack:"#efe0d6",wallSide:"#e2cfc3",baseboard:"#6d5446",plinth:"#a9825f",rugOuter:"#b39ab8",rugInner:"#8d6b94",floor:["#dcbf9a","#cfae87","#d6b892"]}:o==="badezimmer"?{wallBack:"#d8eef2",wallSide:"#c6e4ea",baseboard:"#4c8089",plinth:"#8dbbc3",rugOuter:"#88c9d4",rugInner:"#6bb4bd",floor:["#f2fbfc","#cde8ec","#a9d3d9"]}:o==="dachboden"?{wallBack:"#e6d3bd",wallSide:"#d7bfa3",baseboard:"#5c4132",plinth:"#8d6648",rugOuter:"#d48d9a",rugInner:"#b56576",floor:["#c9a67f","#b48d65","#c09a72"]}:{wallBack:t.wallBack,wallSide:t.wallSide,baseboard:t.baseboard,plinth:"#c4a482",rugOuter:t.rugOuter,rugInner:t.rugInner,floor:[t.floorA,t.floorB,t.floorC]}}function _g(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),i=128;for(let l=0;l<4;l++)for(let c=0;c<4;c++)s.fillStyle=(c+l)%2===0?e.floor[1]:e.floor[0],s.fillRect(c*i,l*i,i,i),s.fillStyle=e.floor[2],s.fillRect(c*i,l*i,i,3),s.fillRect(c*i,l*i,3,i);const r=new Kn(n);return r.colorSpace=Oe,r.wrapS=1e3,r.wrapT=1e3,r.repeat.set(o/2.96,t/2.96),r}function wg(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),i=e.floor,r=8,l=n.height/r;for(let a=0;a<r;a++){s.fillStyle=i[a%i.length],s.fillRect(0,a*l,n.width,l),s.fillStyle="rgba(122, 82, 51, 0.16)",s.fillRect(0,a*l,n.width,3);const f=(a*173+90)%420+46;s.fillRect(f,a*l,2.5,l)}const c=new Kn(n);return c.colorSpace=Oe,c.wrapS=1e3,c.wrapT=1e3,c.repeat.set(Math.max(1,o/5.5),Math.max(1,t/5.5)),c}function Ul(o){const t=document.createElement("canvas");t.width=256,t.height=192;const e=t.getContext("2d");o==="sun"?(e.fillStyle="#d7eef9",e.fillRect(0,0,256,192),e.fillStyle="#ffd166",e.beginPath(),e.arc(128,86,42,0,Math.PI*2),e.fill(),e.fillStyle="#8ecae6",e.fillRect(0,138,256,54),e.fillStyle="#fffaf0",e.beginPath(),e.arc(70,62,20,0,Math.PI*2),e.arc(92,56,24,0,Math.PI*2),e.arc(114,62,18,0,Math.PI*2),e.fill()):(e.fillStyle="#fdebd2",e.fillRect(0,0,256,192),e.fillStyle="#9ec1a3",e.beginPath(),e.moveTo(0,192),e.lineTo(86,78),e.lineTo(170,192),e.closePath(),e.fill(),e.fillStyle="#70a9a1",e.beginPath(),e.moveTo(92,192),e.lineTo(182,62),e.lineTo(256,192),e.closePath(),e.fill(),e.fillStyle="#fffaf0",e.beginPath(),e.moveTo(182,62),e.lineTo(156,98),e.lineTo(205,98),e.closePath(),e.fill());const n=new Kn(t);return n.colorSpace=Oe,n}class Sg{group=new vt;disposables=[];dockProgressRing;dockFlapPivot;dockBaseGlowMat;cabinetHighlightMat;cabinetMesh;dockRingGeo;lastDockProgress=-1;flapAngle=0;constructor(t,e){const n=t.width*Y,s=t.height*Y,i=3.1,r=.22,l=xt.render3d.palette,c=Mg(t.themeId),a=t.themeId==="kueche",f=t.themeId==="badezimmer",h=t.themeId==="dachboden",u=t.themeId==="wohnzimmer",d=J=>(this.disposables.push(J),J),p=[],g=J=>(p.push(J),J),m=d(a||f?_g(n,s,c):wg(n,s,c)),x=d(new Qe(n,s)),_=d(new z({map:m,roughness:.88,metalness:.02})),w=new v(x,_);w.rotation.x=-Math.PI*.5,w.position.set(n*.5,0,s*.5),w.receiveShadow=!0,this.group.add(w);const S=new vt,A=new v(g(new j(n+.72,.36,s+.72,2,.08)),g(new z({color:c.plinth,roughness:.9,metalness:0})));A.position.set(n*.5,-.19,s*.5),S.add(A);const y=n*.62,M=s*.36,T=new v(g(new j(y,.045,M,3,.02)),g(new z({color:c.rugOuter})));T.position.set(n*.5,.022,s*.5),S.add(T);const C=new v(g(new j(y-.34,.025,M-.34,3,.01)),g(new z({color:c.rugInner})));C.position.set(n*.5,.042,s*.5),S.add(C);const P=g(new z({color:c.wallBack})),L=g(new z({color:c.wallSide})),F=g(new z({color:c.baseboard})),I=new v(g(new Zt(n+r*2,i,r)),P);I.position.set(n*.5,i*.5,-r*.5),S.add(I);const N=g(new Zt(r,i,s)),k=new v(N,L);k.position.set(-r*.5,i*.5,s*.5),S.add(k);const H=new v(N,L);H.position.set(n+r*.5,i*.5,s*.5),S.add(H);const D=new v(g(new Zt(n,.2,.05)),F);D.position.set(n*.5,.1,.025),S.add(D);const q=g(new Zt(.05,.2,s)),G=new v(q,F);G.position.set(.025,.1,s*.5),S.add(G);const U=new v(q,F);U.position.set(n-.025,.1,s*.5),S.add(U);const tt=n*.5,it=1.72,Rt=g(new z({color:l.windowFrame})),$=g(new $t({color:l.skyBlue})),ft=new v(g(new j(2.3,1.5,.12,2,.03)),Rt);ft.position.set(tt,it,.04),S.add(ft);const wt=new v(g(new Qe(2,1.2)),$);wt.position.set(tt,it,.105),S.add(wt);const gt=new v(g(new Zt(2.05,.08,.05)),Rt);gt.position.set(tt,it,.11),S.add(gt);const at=new v(g(new Zt(.08,1.25,.05)),Rt);at.position.set(tt,it,.11),S.add(at);const kt=d(new Qe(2.5,2.2)),ee=d(new $t({color:l.sunPatch,transparent:!0,opacity:.24,depthWrite:!1})),ut=new v(kt,ee);ut.rotation.x=-Math.PI*.5,ut.position.set(tt-.55,.012,1.85),this.group.add(ut);const nt=new Map,bt=J=>{let ot=nt.get(J);return ot||(ot=g(new z({color:J})),nt.set(J,ot)),ot},Z=(J,ot,_t,St,Mt)=>{const Gt=new v(g(J),bt(ot));return Gt.position.set(_t,St,Mt),S.add(Gt),Gt};if(!a&&!f){Z(new j(1.15,.9,.08,2,.02),"#d4a373",n*.2,1.8,.03),Z(new j(1.15,.9,.08,2,.02),"#d4a373",n*.82,1.75,.03);const J=d(new Qe(.95,.7)),ot=new v(J,d(new $t({map:d(Ul("sun"))})));ot.position.set(n*.2,1.8,.075),this.group.add(ot);const _t=new v(J,d(new $t({map:d(Ul("mountain"))})));_t.position.set(n*.82,1.75,.075),this.group.add(_t)}if(a){const J=Math.floor(n/.42),ot=n/J;for(let Mt=0;Mt<J;Mt++)for(let Gt=0;Gt<2;Gt++){const dt=(Mt+Gt)%2===0?"#7ea19b":"#fffaf0";Z(new Zt(ot-.03,.32,.02),dt,ot*(Mt+.5),.38+Gt*.35,.012)}Z(new Zt(1.7,.09,.34),"#a47148",n*.2,1.55,.18),["#f2c14e","#e76f51","#8ac926","#f4ead5"].forEach((Mt,Gt)=>{const dt=n*.2-.6+Gt*.4;Z(new ct(.14,.15,.36,12),Mt,dt,1.78,.18),Z(new ct(.12,.12,.08,12),"#8d5b4c",dt,2,.18)});const St=n*.8;Z(new Zt(1.8,.05,.05),"#475569",St,2.3,.14),[.3,.36,.26].forEach((Mt,Gt)=>{const dt=St-.62+Gt*.62;Z(new Zt(.06,.4,.04),"#475569",dt,2.08,.13);const te=Z(new ct(Mt,Mt*.9,.1,18),"#3d405b",dt,1.88-Mt,.12);te.rotation.x=Math.PI*.5})}else if(u){Z(new Zt(3.3,.07,.07),"#6d5446",tt,2.6,.16);for(const _t of[-1,1])for(let St=0;St<3;St++){const Mt=tt+_t*(1.2+St*.17);Z(new ct(.1,.13,1.9,8),St%2===0?"#8d6b94":"#a98aad",Mt,1.62,.13)}const J=n*.67,ot=Z(new ct(.42,.42,.08,24),"#fff8ec",J,2.05,.06);ot.rotation.x=Math.PI*.5,Z(new me(.42,.05,8,24),"#6d5446",J,2.05,.11),Z(new Zt(.04,.26,.02),"#2b211b",J,2.16,.12),Z(new Zt(.2,.04,.02),"#2b211b",J+.09,2.05,.12)}else if(f){const J=Math.floor(n/.44),ot=n/J;for(let Mt=0;Mt<J;Mt++){const Gt=Mt%2===0?"#6bb4bd":"#fffaf0";Z(new Zt(ot-.03,.34,.02),Gt,ot*(Mt+.5),.45,.014)}Z(new Zt(1.7,.08,.08),"#4c8089",n*.2,1.9,.06),["#f7a1b5","#ffd166","#5fa8d3"].forEach((Mt,Gt)=>{Z(new j(.36,.72,.09,2,.03),Mt,n*.2-.5+Gt*.5,1.5,.1)});const _t=Z(new me(.45,.07,8,22),"#fff8ec",n*.8,1.85,.08);_t.rotation.x=0;const St=Z(new ct(.41,.41,.05,22),"#8ad4e0",n*.8,1.85,.05);St.rotation.x=Math.PI*.5}else if(h){for(const J of[.16,n-.16])Z(new Zt(.28,i,.28),"#5c4132",J,i*.5,.12);Z(new Zt(n,.24,.22),"#5c4132",n*.5,i-.14,.1),Z(new Zt(n*.55,.16,.14),"#7a5233",n*.24,2.45,.1),Z(new Zt(n*.55,.16,.14),"#7a5233",n*.76,2.45,.1)}else{const J=["#e76f51","#ffd166","#2ec4b6","#e07a5f","#7ec4cf"],ot=new oi;ot.moveTo(-.18,0),ot.lineTo(.18,0),ot.lineTo(0,-.34),ot.closePath();const _t=g(new Fi(ot,{depth:.025,bevelEnabled:!1}));Z(new Zt(n-.6,.022,.022),"#5c4033",n*.5,2.78,.14);const St=12;for(let Mt=0;Mt<St;Mt++){const Gt=.7+(n-1.4)*Mt/(St-1),dt=Math.sin(Mt/(St-1)*Math.PI)*.16,te=new v(_t,bt(J[Mt%J.length]));te.position.set(Gt,2.78-dt*.35,.12),S.add(te)}}if(t.puddles.length>0){const J=new vt,ot=new vt,_t=g(new z);for(const Gt of t.puddles){const dt=Gt.radius*Y,te=new oi,qt=14;for(let Ie=0;Ie<qt;Ie++){const Je=Math.PI*2*Ie/qt,Hi=1+.14*Math.sin(Je*3+Gt.seedOffset),ui=Math.cos(Je)*dt*Hi,ms=-Math.sin(Je)*dt*Hi*.85;Ie===0?te.moveTo(ui,ms):te.lineTo(ui,ms)}te.closePath();const Ft=new v(g(new ra(te)),_t);Ft.rotation.x=-Math.PI*.5,Ft.position.set(Gt.x*Y,.062,Gt.y*Y),J.add(Ft);const oe=new v(g(new ia(dt*.24,12)),_t);oe.rotation.x=-Math.PI*.5,oe.scale.set(1,.5,1),oe.position.set(Gt.x*Y-dt*.28,.066,Gt.y*Y-dt*.2),ot.add(oe)}const St=new v(d(Wr(J)),d(new z({color:"#4fb3e0",roughness:.12,metalness:.15,transparent:!0,opacity:.74})));St.receiveShadow=!0,this.group.add(St);const Mt=new v(d(Wr(ot)),d(new $t({color:"#ffffff",transparent:!0,opacity:.55,depthWrite:!1})));this.group.add(Mt)}const mt=t.dock.x*Y,pt=t.dock.y*Y,Lt=xt.dock.radius*Y,At=new v(g(new ct(Lt,Lt*1.12,.075,28)),g(new z({color:l.dockBase})));At.position.set(mt,.037,pt),S.add(At);const Qt=new oi;Qt.moveTo(.06,-.22),Qt.lineTo(-.14,.02),Qt.lineTo(.02,.02),Qt.lineTo(-.06,.24),Qt.lineTo(.14,-.02),Qt.lineTo(-.01,-.02),Qt.closePath();const Ht=new v(g(new Fi(Qt,{depth:.025,bevelEnabled:!1})),g(new z({color:l.dockRim})));Ht.rotation.x=Math.PI*.5,Ht.position.set(mt,.088,pt),S.add(Ht);const re=d(Se(S)),le=d(new z({vertexColors:!0,roughness:.86,metalness:.02})),he=new v(re,le);he.receiveShadow=!0,he.castShadow=!1,this.group.add(he);const B=new vt;B.position.set(mt,0,pt);const Ae=d(new me(Lt*1.02,.045,10,32));this.dockBaseGlowMat=d(new z({color:l.dockRim,emissive:l.dockRim,emissiveIntensity:.25,roughness:.4}));const ie=new v(Ae,this.dockBaseGlowMat);ie.rotation.x=Math.PI*.5,ie.position.y=.06,B.add(ie),this.dockRingGeo=d(new Ee(Lt*1.08,Lt*1.24,32,1,Math.PI*.5,.001));const xe=d(new $t({color:"#06d6a0",side:Te,transparent:!0,opacity:.95}));this.dockProgressRing=new v(this.dockRingGeo,xe),this.dockProgressRing.rotation.x=-Math.PI*.5,this.dockProgressRing.position.y=.05,this.dockProgressRing.visible=!1,B.add(this.dockProgressRing),this.dockFlapPivot=new vt,this.dockFlapPivot.position.set(0,.09,-Lt*.96);const Tt=d(new j(.68,.06,.24,2,.02)),be=d(new z({color:"#2a9d8f",roughness:.55,metalness:.08})),yt=new v(Tt,be);yt.position.set(0,.02,.05),this.dockFlapPivot.add(yt),B.add(this.dockFlapPivot),this.group.add(B);const Ot=t.cabinet.x*Y,R=t.cabinet.y*Y,b=xt.cat.cabinetRadius*Y,V=.72,ht=new vt,lt=new v(g(new j(b*2.05,V,b*1.5,3,.07)),g(new z({color:l.cabinetWood})));lt.position.y=V*.5,ht.add(lt);const Pt=new v(g(new j(b*1.72,.24,.05,2,.02)),g(new z({color:"#9c6644"})));Pt.position.set(0,V*.5,b*.76),ht.add(Pt);const Ct=new v(g(new ct(.055,.055,.06,12)),g(new z({color:"#ffd166"})));Ct.rotation.x=Math.PI*.5,Ct.position.set(0,V*.5,b*.8),ht.add(Ct);const st=new v(g(new j(b*1.65,.16,b*1.15,3,.07)),g(new z({color:l.cabinetCushion})));st.position.y=V+.06,ht.add(st);const rt=d(Se(ht)),It=d(new z({vertexColors:!0,roughness:.82,metalness:.02}));this.cabinetMesh=new v(rt,It),this.cabinetMesh.position.set(Ot,0,R),this.cabinetMesh.castShadow=e,this.cabinetMesh.receiveShadow=!0,this.group.add(this.cabinetMesh);for(const J of p)J.dispose();const Vt=d(new me(xt.cat.pickupDistance*Y,.035,8,36));this.cabinetHighlightMat=d(new $t({color:"#ff9f1c",transparent:!0,opacity:0}));const O=new v(Vt,this.cabinetHighlightMat);O.rotation.x=Math.PI*.5,O.position.set(Ot,.04,R),this.group.add(O)}setDynamicShadows(t){this.cabinetMesh.castShadow=t}getCabinetTopY(){return .72+.14}update(t,e,n,s,i,r){s>=1?(this.dockBaseGlowMat.color.set("#e63946"),this.dockBaseGlowMat.emissive.set("#e63946"),this.dockBaseGlowMat.emissiveIntensity=.45):e?(this.dockBaseGlowMat.color.set("#06d6a0"),this.dockBaseGlowMat.emissive.set("#06d6a0"),this.dockBaseGlowMat.emissiveIntensity=.65):(this.dockBaseGlowMat.color.set(xt.render3d.palette.dockRim),this.dockBaseGlowMat.emissive.set(xt.render3d.palette.dockRim),this.dockBaseGlowMat.emissiveIntensity=s>=.5?.4:.2);const l=e?-1.15:0;if(this.flapAngle+=(l-this.flapAngle)*(1-Math.exp(-16*t)),this.dockFlapPivot.rotation.x=this.flapAngle,e&&n>.01){this.dockProgressRing.visible=!0;const c=Math.round(n*32)/32;if(c!==this.lastDockProgress){this.lastDockProgress=c;const a=xt.dock.radius*Y,f=new Ee(a*1.08,a*1.24,32,1,Math.PI*.5,Math.max(.02,c*Math.PI*2));this.dockProgressRing.geometry.dispose(),this.dockProgressRing.geometry=f,this.dockRingGeo=f}}else this.dockProgressRing.visible=!1,this.lastDockProgress=-1;i?this.cabinetHighlightMat.opacity=.5+Math.sin(r*3)*.2:this.cabinetHighlightMat.opacity=0}dispose(){this.dockRingGeo.dispose();for(const t of this.disposables)t.dispose()}}class Nl{group=new vt;tiltGroup=new vt;bodyMesh;beamRing;wheels=[];dustFillMesh;lidPivot=new vt;lidRimMat;warningTriangle;boostRing;antennaGroup=new vt;fillRingMesh;fillRingGeo;blobShadow;disposables=[];scaleSpring=new pe(1,210,15);fillSpring=new pe(0,160,14);lidAngleSpring=new pe(0,190,14);tiltRollSpring=new pe(0,130,15);tiltPitchSpring=new pe(0,130,15);steerSpring=new pe(0,170,16);currentScale=1;currentLidLift=0;gulpTimer=0;deckJoltTimer=0;prevVx=0;prevVz=0;prevAngle=0;lastLevel=1;lastRingBucket=-1;colLow=new Jt("#00b4d8");colMid=new Jt("#f4a261");colHigh=new Jt("#e63946");colTmp=new Jt;constructor(t){const e=T=>(this.disposables.push(T),T),n=[],s=T=>(n.push(T),T),i=xt.render3d.palette;this.group.add(this.tiltGroup),this.blobShadow=new v(e(new ct(1.08,1.08,.01,22)),e(new $t({color:"#2b211b",transparent:!0,opacity:.22,depthWrite:!1}))),this.blobShadow.position.y=.012,this.blobShadow.visible=!t,this.group.add(this.blobShadow),this.boostRing=new v(e(new me(1.2,.05,8,28)),e(new $t({color:"#72efdd",transparent:!0,opacity:.85}))),this.boostRing.rotation.x=Math.PI*.5,this.boostRing.position.y=.08,this.boostRing.visible=!1,this.group.add(this.boostRing),this.fillRingGeo=new Ee(.95,1.08,28,1,Math.PI*.5,.01),this.fillRingMesh=new v(this.fillRingGeo,e(new $t({color:"#00b4d8",side:Te}))),this.fillRingMesh.rotation.x=-Math.PI*.5,this.fillRingMesh.position.y=.05,this.group.add(this.fillRingMesh);const r=e(new z({color:"#3b4252",roughness:.88})),l=e(new z({color:"#00b4d8",roughness:.35,metalness:.35})),c=(T,C,P,L,F)=>{const I=new vt;I.position.set(T,P,C);const N=new vt;I.add(N);const k=new v(e(new ct(P,P,L,14)),r);k.rotation.x=Math.PI*.5,k.castShadow=t,N.add(k);const H=new v(e(new ct(P*.48,P*.48,L+.02,10)),l);return H.rotation.x=Math.PI*.5,N.add(H),this.tiltGroup.add(I),{steerGroup:I,rollGroup:N,radius:P,isFront:F}};this.wheels.push(c(.58,-.82,.25,.22,!0),c(.58,.82,.25,.22,!0),c(0,-.84,.25,.22,!1),c(0,.84,.25,.22,!1),c(-.58,-.82,.25,.22,!1),c(-.58,.82,.25,.22,!1));const a=new vt,f=s(new z({color:i.roverSilver})),h=s(new z({color:i.roverCyan})),u=s(new z({color:"#2b2d42"})),d=s(new z({color:"#e0f7ff"})),p=new v(s(new j(1.66,.4,1.24,3,.14)),f);p.position.set(0,.46,0),a.add(p);const g=new v(s(new j(1.48,.16,1.28,2,.06)),h);g.position.set(.04,.56,0),a.add(g);const m=new v(s(new j(.58,.18,.62,2,.06)),u);m.position.set(.08,.74,0),a.add(m);for(const T of[-.34,.34]){const C=new v(s(new Et(.11,8,6)),d);C.position.set(.84,.52,T),a.add(C)}this.bodyMesh=new v(e(Se(a)),e(new z({vertexColors:!0,roughness:.38,metalness:.28}))),this.bodyMesh.castShadow=t,this.bodyMesh.receiveShadow=!0,this.tiltGroup.add(this.bodyMesh),this.antennaGroup.position.set(-.24,.68,-.44);const x=new v(e(new ct(.035,.035,.78,6)),e(new z({color:"#cbd5e1",metalness:.5})));x.position.y=.39,this.antennaGroup.add(x);const _=new v(e(new Et(.09,8,6)),e(new $t({color:"#ffd166"})));_.position.y=.82,this.antennaGroup.add(_),this.tiltGroup.add(this.antennaGroup),this.beamRing=new v(e(new me(.46,.07,8,20)),e(new $t({color:"#72efdd",transparent:!0,opacity:.85}))),this.beamRing.rotation.x=Math.PI*.5,this.beamRing.position.set(1.16,.24,0),this.tiltGroup.add(this.beamRing);const w=e(new z({color:"#e0aaff",transparent:!0,opacity:.34,roughness:.14,depthWrite:!1})),S=new v(e(new j(.58,.48,.94,3,.14)),w);S.position.set(-.56,.9,0),this.tiltGroup.add(S),this.dustFillMesh=new v(e(new j(.5,.42,.86,2,.08)),e(new z({color:"#72efdd",roughness:.45}))),this.dustFillMesh.position.set(-.56,.68,0),this.dustFillMesh.scale.y=.05,this.tiltGroup.add(this.dustFillMesh),this.lidPivot.position.set(-.28,1.14,0),this.lidRimMat=e(new z({color:"#00b4d8",roughness:.38}));const A=new v(e(new j(.62,.08,.98,2,.03)),this.lidRimMat);A.position.set(-.28,.04,0),this.lidPivot.add(A),this.tiltGroup.add(this.lidPivot),this.warningTriangle=new vt;const y=new v(e(new Yt(.24,.4,3)),e(new $t({color:"#ffd166"})));this.warningTriangle.add(y);const M=new v(e(new Yt(.29,.46,3)),e(new $t({color:"#e63946",side:Te})));M.position.z=-.02,this.warningTriangle.add(M),this.warningTriangle.position.set(0,2.02,0),this.warningTriangle.visible=!1,this.group.add(this.warningTriangle);for(const T of n)T.dispose()}getCatSeatPose(t){const e=t*Y*this.currentScale;return{localX:.08*e,localY:(.84+this.currentLidLift*.2)*e,localZ:0,pitch:this.tiltPitchSpring.value,roll:this.tiltRollSpring.value}}triggerGulp(){this.gulpTimer=.26,this.lidAngleSpring.velocity=Math.max(this.lidAngleSpring.velocity,3.2)}triggerDeckJolt(){this.deckJoltTimer=.16,this.tiltPitchSpring.velocity=-3.8}triggerLevelUpSquash(){this.scaleSpring.value=.72,this.scaleSpring.velocity=6.2}triggerBurstReset(){this.lidAngleSpring.value=1.25,this.lidAngleSpring.velocity=5.5,this.scaleSpring.value=.8,this.scaleSpring.velocity=4.4}setDynamicShadows(t){this.blobShadow.visible=!t,this.bodyMesh.castShadow=t;for(const e of this.wheels){const n=e.rollGroup.children[0];n instanceof v&&(n.castShadow=t)}}reset(){this.scaleSpring.reset(1),this.fillSpring.reset(0),this.lidAngleSpring.reset(0),this.tiltRollSpring.reset(0),this.tiltPitchSpring.reset(0),this.steerSpring.reset(0),this.gulpTimer=0,this.deckJoltTimer=0,this.prevVx=0,this.prevVz=0,this.prevAngle=0,this.lastLevel=1,this.lastRingBucket=-1,this.currentScale=1,this.currentLidLift=0,this.warningTriangle.visible=!1,this.boostRing.visible=!1}getWheelDebugInfo(){return this.wheels.map(t=>({rollX:t.rollGroup.rotation.x,rollY:t.rollGroup.rotation.y,rollZ:t.rollGroup.rotation.z}))}update(t,e,n,s,i,r,l,c,a,f,h,u,d,p,g,m){c!==this.lastLevel&&(this.lastLevel=c,this.triggerLevelUpSquash());const x=l*Y;this.currentScale=this.scaleSpring.step(t);const _=x*this.currentScale;this.group.position.set(e,0,n),this.tiltGroup.rotation.y=bn(s),this.gulpTimer>0&&(this.gulpTimer=Math.max(0,this.gulpTimer-t)),this.deckJoltTimer>0&&(this.deckJoltTimer=Math.max(0,this.deckJoltTimer-t));const w=i*Y,S=r*Y,A=Math.hypot(w,S),y=Math.cos(s),M=Math.sin(s),T=w*y+S*M;if(m&&t>1e-4){const q=Math.atan2(Math.sin(s-this.prevAngle),Math.cos(s-this.prevAngle))/t;this.steerSpring.target=Math.max(-.42,Math.min(.42,-q*.12)),this.tiltRollSpring.target=g?0:Math.max(-.14,Math.min(.14,q*.04));const G=((w-this.prevVx)*y+(S-this.prevVz)*M)/t;this.tiltPitchSpring.target=g?0:Math.max(-.11,Math.min(.11,-G*.009))}else this.steerSpring.target=0,this.tiltRollSpring.target=0,this.tiltPitchSpring.target=0;this.prevVx=w,this.prevVz=S,this.prevAngle=s,this.tiltGroup.rotation.x=this.tiltRollSpring.step(t),this.tiltGroup.rotation.z=this.tiltPitchSpring.step(t),this.tiltGroup.scale.set(_,_,_),this.blobShadow.scale.set(_,1,_);const C=this.steerSpring.step(t);for(const D of this.wheels)D.isFront&&(D.steerGroup.rotation.y=C),m&&A>.05&&(D.rollGroup.rotation.z-=T*t/(D.radius*_));const P=this.gulpTimer>0?1.32:g?1:1+Math.sin(p*6)*.08;this.beamRing.scale.set(P,P,1),this.antennaGroup.rotation.z=g?0:Math.sin(p*5)*.12+this.tiltGroup.rotation.z*.6;const L=Math.max(.05,Math.min(1.25,a));this.fillSpring.target=h?Math.max(.05,a*.5):L;const F=this.fillSpring.step(t),N=u>0&&xt.burstSequence.totalVisualDuration-u<xt.burstSequence.silenceDuration?xt.render3d.burstBagPreInflate:1;this.dustFillMesh.scale.y=Math.max(.05,F*N),this.dustFillMesh.position.y=.68+Math.min(.28,F*.2),this.currentLidLift=a>=1&&!g?Math.abs(Math.sin(p*24))*.14:0,this.lidAngleSpring.target=a>=1?.34:a>=.5?.1:0,this.lidPivot.rotation.z=this.lidAngleSpring.step(t)+this.currentLidLift,a>=1?this.colTmp.copy(this.colHigh):a>=.5?this.colTmp.copy(this.colMid):this.colTmp.copy(this.colLow),this.lidRimMat.color.copy(this.colTmp);const k=(a>=1||f)&&!g?Math.sin(p*52)*.03*_:0;this.tiltGroup.position.set(k,this.deckJoltTimer>0?.04*_:0,0);const H=Math.round(Math.max(0,Math.min(1,a))*32);if(H!==this.lastRingBucket){this.lastRingBucket=H;const D=Math.max(.02,H/32*Math.PI*2),q=new Ee(.95,1.08,28,1,Math.PI*.5,D);this.fillRingMesh.geometry.dispose(),this.fillRingMesh.geometry=q,this.fillRingGeo=q}this.fillRingMesh.scale.set(_,_,1),this.fillRingMesh.material.color.copy(this.colTmp),this.warningTriangle.visible=a>=1,a>=1&&this.warningTriangle.position.set(0,2.02*_+(g?0:Math.sin(p*8)*.08),0),this.boostRing.visible=d>0,d>0&&this.boostRing.scale.set(_,_,1)}dispose(){this.fillRingGeo.dispose();for(const t of this.disposables)t.dispose()}}class Fl{group=new vt;tiltGroup=new vt;bodyMesh;bladePivot=new vt;wheels=[];snowFillMesh;lidPivot=new vt;lidRimMat;warningTriangle;boostRing;beaconMat;fillRingMesh;fillRingGeo;blobShadow;disposables=[];scaleSpring=new pe(1,210,15);fillSpring=new pe(0,160,14);bladeSpring=new pe(0,220,16);lidAngleSpring=new pe(0,190,14);tiltRollSpring=new pe(0,130,15);tiltPitchSpring=new pe(0,130,15);steerSpring=new pe(0,170,16);currentScale=1;currentLidLift=0;gulpTimer=0;deckJoltTimer=0;prevVx=0;prevVz=0;prevAngle=0;lastLevel=1;lastRingBucket=-1;colLow=new Jt("#4ea8de");colMid=new Jt("#f4a261");colHigh=new Jt("#e63946");colTmp=new Jt;constructor(t){const e=F=>(this.disposables.push(F),F),n=[],s=F=>(n.push(F),F),i=xt.render3d.palette;this.group.add(this.tiltGroup),this.blobShadow=new v(e(new ct(1.08,1.08,.01,22)),e(new $t({color:"#2b211b",transparent:!0,opacity:.22,depthWrite:!1}))),this.blobShadow.position.y=.012,this.blobShadow.visible=!t,this.group.add(this.blobShadow),this.boostRing=new v(e(new me(1.2,.05,8,28)),e(new $t({color:"#ffd166",transparent:!0,opacity:.85}))),this.boostRing.rotation.x=Math.PI*.5,this.boostRing.position.y=.08,this.boostRing.visible=!1,this.group.add(this.boostRing),this.fillRingGeo=new Ee(.95,1.08,28,1,Math.PI*.5,.01),this.fillRingMesh=new v(this.fillRingGeo,e(new $t({color:"#4ea8de",side:Te}))),this.fillRingMesh.rotation.x=-Math.PI*.5,this.fillRingMesh.position.y=.05,this.group.add(this.fillRingMesh);const r=e(new z({color:"#2b2d42",roughness:.9})),l=e(new z({color:"#f77f00",roughness:.45,metalness:.15})),c=(F,I,N,k,H)=>{const D=new vt;D.position.set(F,N,I);const q=new vt;D.add(q);const G=new v(e(new ct(N,N,k,16)),r);G.rotation.x=Math.PI*.5,G.castShadow=t,q.add(G);const U=new v(e(new ct(N*.46,N*.46,k+.02,10)),l);return U.rotation.x=Math.PI*.5,q.add(U),this.tiltGroup.add(D),{steerGroup:D,rollGroup:q,radius:N,isFront:H}};this.wheels.push(c(.46,-.78,.32,.3,!0),c(.46,.78,.32,.3,!0),c(-.5,-.8,.34,.32,!1),c(-.5,.8,.34,.32,!1));const a=new vt,f=s(new z({color:i.plowOrange})),h=s(new z({color:i.plowDark})),u=s(new z({color:"#fff4b8"})),d=new v(s(new j(1.56,.48,1.2,3,.12)),f);d.position.set(.02,.46,0),a.add(d);const p=new v(s(new j(.68,.34,.96,3,.1)),f);p.position.set(.48,.76,0),a.add(p);for(const F of[-.32,.32]){const I=new v(s(new Et(.11,8,6)),u);I.position.set(.84,.76,F),a.add(I)}const g=new v(s(new j(.56,.18,.62,2,.06)),h);g.position.set(.04,.76,0),a.add(g);const m=new v(s(new Zt(.1,.62,.1)),h);m.position.set(-.22,1,-.34),a.add(m);const x=new v(s(new Zt(.1,.62,.1)),h);x.position.set(-.22,1,.34),a.add(x);const _=new v(s(new Zt(.1,.1,.78)),h);_.position.set(-.22,1.28,0),a.add(_);const w=new v(s(new j(.62,.1,.98,2,.03)),h);w.position.set(-.56,.68,0),a.add(w),this.bodyMesh=new v(e(Se(a)),e(new z({vertexColors:!0,roughness:.48,metalness:.08}))),this.bodyMesh.castShadow=t,this.bodyMesh.receiveShadow=!0,this.tiltGroup.add(this.bodyMesh),this.beaconMat=e(new $t({color:"#ffb703"}));const S=new v(e(new Et(.1,8,6)),this.beaconMat);S.position.set(-.22,1.38,0),this.tiltGroup.add(S),this.bladePivot.position.set(.76,.42,0);const A=new v(e(new j(.24,.44,1.62,2,.08)),e(new z({color:"#ffd166",roughness:.42,metalness:.18})));A.position.set(.28,-.06,0),A.castShadow=t,this.bladePivot.add(A);const y=e(new z({color:"#2b2d42",roughness:.6}));for(const F of[-.52,0,.52]){const I=new v(e(new Zt(.26,.4,.18)),y);I.position.set(.29,-.06,F),this.bladePivot.add(I)}this.tiltGroup.add(this.bladePivot);const M=e(new z({color:"#e0f2fe",transparent:!0,opacity:.36,roughness:.15,depthWrite:!1})),T=new v(e(new j(.58,.48,.94,2,.06)),M);T.position.set(-.56,.94,0),this.tiltGroup.add(T),this.snowFillMesh=new v(e(new j(.5,.42,.86,2,.06)),e(new z({color:"#f8fafc",roughness:.92}))),this.snowFillMesh.position.set(-.56,.72,0),this.snowFillMesh.scale.y=.05,this.tiltGroup.add(this.snowFillMesh),this.lidPivot.position.set(-.28,1.18,0),this.lidRimMat=e(new z({color:"#4ea8de",roughness:.45}));const C=new v(e(new j(.62,.08,.98,2,.03)),this.lidRimMat);C.position.set(-.28,.04,0),this.lidPivot.add(C),this.tiltGroup.add(this.lidPivot),this.warningTriangle=new vt;const P=new v(e(new Yt(.24,.4,3)),e(new $t({color:"#ffd166"})));this.warningTriangle.add(P);const L=new v(e(new Yt(.29,.46,3)),e(new $t({color:"#e63946",side:Te})));L.position.z=-.02,this.warningTriangle.add(L),this.warningTriangle.position.set(0,2.05,0),this.warningTriangle.visible=!1,this.group.add(this.warningTriangle);for(const F of n)F.dispose()}getCatSeatPose(t){const e=t*Y*this.currentScale;return{localX:.04*e,localY:(.86+this.currentLidLift*.2)*e,localZ:0,pitch:this.tiltPitchSpring.value,roll:this.tiltRollSpring.value}}triggerGulp(){this.gulpTimer=.26,this.bladeSpring.value=-.35,this.lidAngleSpring.velocity=Math.max(this.lidAngleSpring.velocity,3.2)}triggerDeckJolt(){this.deckJoltTimer=.16,this.tiltPitchSpring.velocity=-3.8}triggerLevelUpSquash(){this.scaleSpring.value=.72,this.scaleSpring.velocity=6.2}triggerBurstReset(){this.lidAngleSpring.value=1.25,this.lidAngleSpring.velocity=5.5,this.scaleSpring.value=.8,this.scaleSpring.velocity=4.4}setDynamicShadows(t){this.blobShadow.visible=!t,this.bodyMesh.castShadow=t,this.tiltGroup.traverse(e=>{e instanceof v&&e!==this.fillRingMesh&&e!==this.boostRing&&(e.parent===this.bladePivot||this.wheels.some(n=>n.rollGroup===e.parent))&&(e.castShadow=t)})}reset(){this.scaleSpring.reset(1),this.fillSpring.reset(0),this.bladeSpring.reset(0),this.lidAngleSpring.reset(0),this.tiltRollSpring.reset(0),this.tiltPitchSpring.reset(0),this.steerSpring.reset(0),this.gulpTimer=0,this.deckJoltTimer=0,this.prevVx=0,this.prevVz=0,this.prevAngle=0,this.lastLevel=1,this.lastRingBucket=-1,this.currentScale=1,this.currentLidLift=0,this.warningTriangle.visible=!1,this.boostRing.visible=!1}getWheelDebugInfo(){return this.wheels.map(t=>({rollX:t.rollGroup.rotation.x,rollY:t.rollGroup.rotation.y,rollZ:t.rollGroup.rotation.z}))}update(t,e,n,s,i,r,l,c,a,f,h,u,d,p,g,m){c!==this.lastLevel&&(this.lastLevel=c,this.triggerLevelUpSquash());const x=l*Y;this.currentScale=this.scaleSpring.step(t);const _=x*this.currentScale;this.group.position.set(e,0,n),this.tiltGroup.rotation.y=bn(s),this.gulpTimer>0&&(this.gulpTimer=Math.max(0,this.gulpTimer-t)),this.deckJoltTimer>0&&(this.deckJoltTimer=Math.max(0,this.deckJoltTimer-t));const w=i*Y,S=r*Y,A=Math.hypot(w,S),y=Math.cos(s),M=Math.sin(s),T=w*y+S*M;if(m&&t>1e-4){const D=Math.atan2(Math.sin(s-this.prevAngle),Math.cos(s-this.prevAngle))/t;this.steerSpring.target=Math.max(-.42,Math.min(.42,-D*.12)),this.tiltRollSpring.target=g?0:Math.max(-.14,Math.min(.14,D*.04));const q=((w-this.prevVx)*y+(S-this.prevVz)*M)/t;this.tiltPitchSpring.target=g?0:Math.max(-.11,Math.min(.11,-q*.009))}else this.steerSpring.target=0,this.tiltRollSpring.target=0,this.tiltPitchSpring.target=0;this.prevVx=w,this.prevVz=S,this.prevAngle=s,this.tiltGroup.rotation.x=this.tiltRollSpring.step(t),this.tiltGroup.rotation.z=this.tiltPitchSpring.step(t),this.tiltGroup.scale.set(_,_,_),this.blobShadow.scale.set(_,1,_);const C=this.steerSpring.step(t);for(const H of this.wheels)H.isFront&&(H.steerGroup.rotation.y=C),m&&A>.05&&(H.rollGroup.rotation.z-=T*t/(H.radius*_));this.bladeSpring.target=0,this.bladePivot.rotation.z=this.bladeSpring.step(t);const P=Math.max(.05,Math.min(1.25,a));this.fillSpring.target=h?Math.max(.05,a*.5):P;const L=this.fillSpring.step(t),I=u>0&&xt.burstSequence.totalVisualDuration-u<xt.burstSequence.silenceDuration?xt.render3d.burstBagPreInflate:1;this.snowFillMesh.scale.y=Math.max(.05,L*I),this.snowFillMesh.position.y=.72+Math.min(.28,L*.2),this.currentLidLift=a>=1&&!g?Math.abs(Math.sin(p*24))*.14:0,this.lidAngleSpring.target=a>=1?.34:a>=.5?.1:0,this.lidPivot.rotation.z=this.lidAngleSpring.step(t)+this.currentLidLift,a>=1?(this.colTmp.copy(this.colHigh),this.beaconMat.color.set(Math.sin(p*12)>0?"#e63946":"#ffd166")):a>=.5?(this.colTmp.copy(this.colMid),this.beaconMat.color.set("#ffb703")):(this.colTmp.copy(this.colLow),this.beaconMat.color.set("#4ea8de")),this.lidRimMat.color.copy(this.colTmp);const N=(a>=1||f)&&!g?Math.sin(p*52)*.03*_:0;this.tiltGroup.position.set(N,this.deckJoltTimer>0?.04*_:0,0);const k=Math.round(Math.max(0,Math.min(1,a))*32);if(k!==this.lastRingBucket){this.lastRingBucket=k;const H=Math.max(.02,k/32*Math.PI*2),D=new Ee(.95,1.08,28,1,Math.PI*.5,H);this.fillRingMesh.geometry.dispose(),this.fillRingMesh.geometry=D,this.fillRingGeo=D}this.fillRingMesh.scale.set(_,_,1),this.fillRingMesh.material.color.copy(this.colTmp),this.warningTriangle.visible=a>=1,a>=1&&this.warningTriangle.position.set(0,2.05*_+(g?0:Math.sin(p*8)*.08),0),this.boostRing.visible=d>0,d>0&&this.boostRing.scale.set(_,_,1)}dispose(){this.fillRingGeo.dispose();for(const t of this.disposables)t.dispose()}}class Ko{group=new vt;disposables=[];baseCanvas;liveCanvas;liveCtx;spaceTex;texScale;roomWGame;roomHGame;lastX=-9999;lastY=-9999;lastUploadSec=-1;dirtyTrail=!1;dockProgressRing;dockFlapPivot;dockGlowMat;cabinetHighlightMat;cabinetMesh;dockRingGeo;lastDockProgress=-1;flapAngle=0;constructor(t,e){const n=t.width*Y,s=t.height*Y;this.roomWGame=t.width,this.roomHGame=t.height;const i=xt.render3d.palette,r=U=>(this.disposables.push(U),U),l=[],c=U=>(l.push(U),U);this.texScale=512/Math.max(t.width,t.height);const a=Math.max(1,Math.round(t.width*this.texScale)),f=Math.max(1,Math.round(t.height*this.texScale));this.baseCanvas=document.createElement("canvas"),this.baseCanvas.width=a,this.baseCanvas.height=f;const h=this.baseCanvas.getContext("2d");h.fillStyle=t.floorBase,h.fillRect(0,0,a,f),h.fillStyle=t.floorAccent;for(let U=0;U<14;U++){const tt=(U*97+43)%a,it=(U*131+59)%f,Rt=12+U%4*7;h.beginPath(),h.arc(tt,it,Rt,0,Math.PI*2),h.fill()}this.liveCanvas=document.createElement("canvas"),this.liveCanvas.width=a,this.liveCanvas.height=f,this.liveCtx=this.liveCanvas.getContext("2d"),this.liveCtx.drawImage(this.baseCanvas,0,0),this.spaceTex=r(new Kn(this.liveCanvas)),this.spaceTex.colorSpace=Oe;const u=new v(r(new Qe(n,s)),r(new z({map:this.spaceTex,roughness:.9})));u.rotation.x=-Math.PI*.5,u.position.set(n*.5,0,s*.5),u.receiveShadow=!0,this.group.add(u);const d=new vt,p=c(new z({color:t.wallColor})),g=c(new z({color:"#72efdd"})),m=c(new z({color:t.themeId==="kaeseplanet"?"#ffd166":"#f4a261"})),x=c(new z({color:"#e0aaff"})),_=new v(c(new j(n+1.2,.42,.45,2,.14)),p);_.position.set(n*.5,.21,-.24),d.add(_);for(const U of[-.24,n+.24]){const tt=new v(c(new j(.45,.36,s+.8,2,.14)),p);tt.position.set(U,.18,s*.5),d.add(tt)}const w=new v(c(new Et(1.1,14,10)),m);w.position.set(n*.24,1.35,-2),d.add(w);const S=new v(c(new me(1.65,.12,6,22)),x);S.rotation.x=Math.PI*.42,S.position.set(n*.24,1.35,-2),d.add(S);const A=new v(c(new Et(.72,12,8)),g);A.position.set(n*.78,1.1,-1.8),d.add(A);const y=new v(r(Se(d)),r(new z({vertexColors:!0,roughness:.72})));if(y.receiveShadow=!0,this.group.add(y),t.puddles.length>0){const U=r(new z({color:"#72efdd",roughness:.18,transparent:!0,opacity:.76})),tt=r(new z({color:"#b583e8",roughness:.38}));for(const it of t.puddles){const Rt=it.radius*Y,$=new v(r(new ct(Rt,Rt,.03,18)),U);$.position.set(it.x*Y,.016,it.y*Y),this.group.add($);const ft=new v(r(new ct(Rt*1.08,Rt*1.08,.018,18)),tt);ft.position.set(it.x*Y,.008,it.y*Y),this.group.add(ft)}}const M=t.dock.x*Y,T=t.dock.y*Y,C=xt.dock.radius*Y,P=new v(r(new ct(C,C*1.08,.14,24)),r(new z({color:"#e2e8f0",roughness:.42,metalness:.25})));P.position.set(M,.07,T),P.receiveShadow=!0,this.group.add(P),this.dockGlowMat=r(new z({color:i.beamerPurple,emissive:i.beamerPurple,emissiveIntensity:.3,roughness:.3}));const L=new v(r(new ct(C*1.08,C*1.08,.04,24)),this.dockGlowMat);L.position.set(M,.025,T),this.group.add(L),this.dockFlapPivot=new vt,this.dockFlapPivot.position.set(M,.16,T-C*.45);const F=new v(r(new j(C*1.1,.06,C*.72,2,.02)),r(new z({color:"#00b4d8",roughness:.38})));F.position.set(0,0,C*.36),this.dockFlapPivot.add(F),this.group.add(this.dockFlapPivot),this.dockRingGeo=new Ee(C*1.12,C*1.28,28,1,Math.PI*.5,.02),this.dockProgressRing=new v(this.dockRingGeo,r(new $t({color:"#72efdd",side:Te}))),this.dockProgressRing.rotation.x=-Math.PI*.5,this.dockProgressRing.position.set(M,.05,T),this.dockProgressRing.visible=!1,this.group.add(this.dockProgressRing);const I=t.cabinet.x*Y,N=t.cabinet.y*Y,k=new vt,H=new v(c(new j(1.42,.62,1.18,3,.16)),c(new z({color:"#dce4ef"})));H.position.y=.31,k.add(H);const D=new v(c(new j(1.5,.12,1.24,2,.05)),c(new z({color:"#00b4d8"})));D.position.y=.64,k.add(D);const q=new v(c(new j(.92,.16,.78,3,.07)),c(new z({color:"#b583e8"})));q.position.y=.74,k.add(q),this.cabinetMesh=new v(r(Se(k)),r(new z({vertexColors:!0,roughness:.62,metalness:.14}))),this.cabinetMesh.position.set(I,0,N),this.cabinetMesh.castShadow=e,this.cabinetMesh.receiveShadow=!0,this.group.add(this.cabinetMesh),this.cabinetHighlightMat=r(new $t({color:"#72efdd",transparent:!0,opacity:0,side:Te}));const G=new v(r(new Ee(.9,1.04,24)),this.cabinetHighlightMat);G.rotation.x=-Math.PI*.5,G.position.set(I,.04,N),this.group.add(G);for(const U of l)U.dispose()}recordSpaceTrail(t,e,n,s){if(Math.hypot(t-this.lastX,e-this.lastY)>=4){this.liveCtx.fillStyle="rgba(114, 239, 221, 0.42)";const i=Math.max(0,Math.min(this.roomWGame,t))*this.texScale,r=Math.max(0,Math.min(this.roomHGame,e))*this.texScale;this.liveCtx.beginPath(),this.liveCtx.arc(i,r,Math.max(2.4,n*.65*this.texScale),0,Math.PI*2),this.liveCtx.fill(),this.lastX=t,this.lastY=e,this.dirtyTrail=!0}this.dirtyTrail&&(this.lastUploadSec<0||s-this.lastUploadSec>=.05)&&(this.spaceTex.needsUpdate=!0,this.dirtyTrail=!1,this.lastUploadSec=s)}resetTrail(){this.liveCtx.drawImage(this.baseCanvas,0,0),this.spaceTex.needsUpdate=!0,this.lastX=-9999,this.lastY=-9999,this.dirtyTrail=!1,this.lastUploadSec=-1}setDynamicShadows(t){this.cabinetMesh.castShadow=t}getCabinetTopY(){return .68+.14}update(t,e,n,s,i,r){s>=1?(this.dockGlowMat.color.set("#e63946"),this.dockGlowMat.emissive.set("#e63946"),this.dockGlowMat.emissiveIntensity=.45):e?(this.dockGlowMat.color.set("#72efdd"),this.dockGlowMat.emissive.set("#72efdd"),this.dockGlowMat.emissiveIntensity=.65):(this.dockGlowMat.color.set(xt.render3d.palette.beamerPurple),this.dockGlowMat.emissive.set(xt.render3d.palette.beamerPurple),this.dockGlowMat.emissiveIntensity=s>=.5?.42:.25);const l=e?-1.15:0;if(this.flapAngle+=(l-this.flapAngle)*(1-Math.exp(-16*t)),this.dockFlapPivot.rotation.x=this.flapAngle,e&&n>.01){this.dockProgressRing.visible=!0;const c=Math.round(n*32)/32;if(c!==this.lastDockProgress){this.lastDockProgress=c;const a=xt.dock.radius*Y,f=new Ee(a*1.12,a*1.28,28,1,Math.PI*.5,Math.max(.02,c*Math.PI*2));this.dockProgressRing.geometry.dispose(),this.dockProgressRing.geometry=f,this.dockRingGeo=f}}else this.dockProgressRing.visible=!1,this.lastDockProgress=-1;this.cabinetHighlightMat.opacity=i?.5+Math.sin(r*3)*.2:0}dispose(){this.dockRingGeo.dispose();for(const t of this.disposables)t.dispose()}}class Ol{group=new vt;tiltGroup=new vt;bodyMesh;forkPivot=new vt;wheels=[];harvestFillMesh;lidPivot=new vt;lidRimMat;warningTriangle;boostRing;fillRingMesh;fillRingGeo;blobShadow;disposables=[];scaleSpring=new pe(1,210,15);fillSpring=new pe(0,160,14);forkSpring=new pe(0,220,16);lidAngleSpring=new pe(0,190,14);tiltRollSpring=new pe(0,130,15);tiltPitchSpring=new pe(0,130,15);steerSpring=new pe(0,170,16);currentScale=1;currentLidLift=0;deckJoltTimer=0;prevVx=0;prevVz=0;prevAngle=0;lastLevel=1;lastRingBucket=-1;colLow=new Jt("#52b788");colMid=new Jt("#f4a261");colHigh=new Jt("#e63946");colTmp=new Jt;constructor(t){const e=C=>(this.disposables.push(C),C),n=[],s=C=>(n.push(C),C),i=xt.render3d.palette;this.group.add(this.tiltGroup),this.blobShadow=new v(e(new ct(1.08,1.08,.01,22)),e(new $t({color:"#2b211b",transparent:!0,opacity:.22,depthWrite:!1}))),this.blobShadow.position.y=.012,this.blobShadow.visible=!t,this.group.add(this.blobShadow),this.boostRing=new v(e(new me(1.2,.05,8,28)),e(new $t({color:"#ffd166",transparent:!0,opacity:.85}))),this.boostRing.rotation.x=Math.PI*.5,this.boostRing.position.y=.08,this.boostRing.visible=!1,this.group.add(this.boostRing),this.fillRingGeo=new Ee(.95,1.08,28,1,Math.PI*.5,.01),this.fillRingMesh=new v(this.fillRingGeo,e(new $t({color:"#52b788",side:Te}))),this.fillRingMesh.rotation.x=-Math.PI*.5,this.fillRingMesh.position.y=.05,this.group.add(this.fillRingMesh);const r=e(new z({color:"#2b2d42",roughness:.92})),l=e(new z({color:"#ffd166",roughness:.45,metalness:.18})),c=(C,P,L,F,I)=>{const N=new vt;N.position.set(C,L,P);const k=new vt;N.add(k);const H=new v(e(new ct(L,L,F,16)),r);H.rotation.x=Math.PI*.5,H.castShadow=t,k.add(H);const D=new v(e(new ct(L*.5,L*.5,F+.02,10)),l);return D.rotation.x=Math.PI*.5,k.add(D),this.tiltGroup.add(N),{steerGroup:N,rollGroup:k,radius:L,isFront:I}};this.wheels.push(c(.52,-.74,.28,.24,!0),c(.52,.74,.28,.24,!0),c(-.48,-.84,.46,.34,!1),c(-.48,.84,.46,.34,!1));const a=new vt,f=s(new z({color:i.tractorGreen})),h=s(new z({color:i.tractorDark})),u=s(new z({color:"#fff4b8"})),d=new v(s(new j(1.52,.42,1.04,3,.12)),f);d.position.set(.02,.48,0),a.add(d);const p=new v(s(new j(.76,.44,.84,3,.12)),f);p.position.set(.46,.82,0),a.add(p);const g=new v(s(new ct(.075,.085,.52,8)),h);g.position.set(.62,1.18,-.26),a.add(g);for(const C of[-.28,.28]){const P=new v(s(new Et(.11,8,6)),u);P.position.set(.86,.84,C),a.add(P)}const m=new v(s(new j(.54,.18,.58,2,.06)),h);m.position.set(0,.78,0),a.add(m);const x=new v(s(new j(.62,.1,.96,2,.03)),h);x.position.set(-.56,.7,0),a.add(x),this.bodyMesh=new v(e(Se(a)),e(new z({vertexColors:!0,roughness:.48,metalness:.08}))),this.bodyMesh.castShadow=t,this.bodyMesh.receiveShadow=!0,this.tiltGroup.add(this.bodyMesh),this.forkPivot.position.set(.78,.46,0);const _=e(new z({color:"#ffd166",roughness:.42,metalness:.18})),w=new v(e(new Zt(.16,.16,1.24)),_);w.position.set(.24,-.1,0),this.forkPivot.add(w);for(const C of[-.46,0,.46]){const P=new v(e(new j(.46,.08,.12,1,.02)),_);P.position.set(.48,-.14,C),this.forkPivot.add(P)}this.tiltGroup.add(this.forkPivot);const S=e(new z({color:"#fff5d6",transparent:!0,opacity:.34,roughness:.15,depthWrite:!1})),A=new v(e(new j(.58,.48,.92,2,.06)),S);A.position.set(-.56,.96,0),this.tiltGroup.add(A),this.harvestFillMesh=new v(e(new j(.5,.42,.84,2,.06)),e(new z({color:"#e9c46a",roughness:.94}))),this.harvestFillMesh.position.set(-.56,.74,0),this.harvestFillMesh.scale.y=.05,this.tiltGroup.add(this.harvestFillMesh),this.lidPivot.position.set(-.28,1.2,0),this.lidRimMat=e(new z({color:"#52b788",roughness:.45}));const y=new v(e(new j(.62,.08,.96,2,.03)),this.lidRimMat);y.position.set(-.28,.04,0),this.lidPivot.add(y),this.tiltGroup.add(this.lidPivot),this.warningTriangle=new vt;const M=new v(e(new Yt(.24,.4,3)),e(new $t({color:"#ffd166"})));this.warningTriangle.add(M);const T=new v(e(new Yt(.29,.46,3)),e(new $t({color:"#e63946",side:Te})));T.position.z=-.02,this.warningTriangle.add(T),this.warningTriangle.position.set(0,2.08,0),this.warningTriangle.visible=!1,this.group.add(this.warningTriangle);for(const C of n)C.dispose()}getCatSeatPose(t){const e=t*Y*this.currentScale;return{localX:0,localY:(.88+this.currentLidLift*.2)*e,localZ:0,pitch:this.tiltPitchSpring.value,roll:this.tiltRollSpring.value}}triggerGulp(){this.forkSpring.value=-.32,this.lidAngleSpring.velocity=Math.max(this.lidAngleSpring.velocity,3.2)}triggerDeckJolt(){this.deckJoltTimer=.16,this.tiltPitchSpring.velocity=-3.8}triggerLevelUpSquash(){this.scaleSpring.value=.72,this.scaleSpring.velocity=6.2}triggerBurstReset(){this.lidAngleSpring.value=1.25,this.lidAngleSpring.velocity=5.5,this.scaleSpring.value=.8,this.scaleSpring.velocity=4.4}setDynamicShadows(t){this.blobShadow.visible=!t,this.bodyMesh.castShadow=t;for(const e of this.wheels){const n=e.rollGroup.children[0];n instanceof v&&(n.castShadow=t)}}reset(){this.scaleSpring.reset(1),this.fillSpring.reset(0),this.forkSpring.reset(0),this.lidAngleSpring.reset(0),this.tiltRollSpring.reset(0),this.tiltPitchSpring.reset(0),this.steerSpring.reset(0),this.deckJoltTimer=0,this.prevVx=0,this.prevVz=0,this.prevAngle=0,this.lastLevel=1,this.lastRingBucket=-1,this.currentScale=1,this.currentLidLift=0,this.warningTriangle.visible=!1,this.boostRing.visible=!1}getWheelDebugInfo(){return this.wheels.map(t=>({rollX:t.rollGroup.rotation.x,rollY:t.rollGroup.rotation.y,rollZ:t.rollGroup.rotation.z}))}update(t,e,n,s,i,r,l,c,a,f,h,u,d,p,g,m){c!==this.lastLevel&&(this.lastLevel=c,this.triggerLevelUpSquash());const x=l*Y;this.currentScale=this.scaleSpring.step(t);const _=x*this.currentScale;this.group.position.set(e,0,n),this.tiltGroup.rotation.y=bn(s),this.deckJoltTimer>0&&(this.deckJoltTimer=Math.max(0,this.deckJoltTimer-t));const w=i*Y,S=r*Y,A=Math.hypot(w,S),y=Math.cos(s),M=Math.sin(s),T=w*y+S*M;if(m&&t>1e-4){const D=Math.atan2(Math.sin(s-this.prevAngle),Math.cos(s-this.prevAngle))/t;this.steerSpring.target=Math.max(-.42,Math.min(.42,-D*.12)),this.tiltRollSpring.target=g?0:Math.max(-.14,Math.min(.14,D*.04));const q=((w-this.prevVx)*y+(S-this.prevVz)*M)/t;this.tiltPitchSpring.target=g?0:Math.max(-.11,Math.min(.11,-q*.009))}else this.steerSpring.target=0,this.tiltRollSpring.target=0,this.tiltPitchSpring.target=0;this.prevVx=w,this.prevVz=S,this.prevAngle=s,this.tiltGroup.rotation.x=this.tiltRollSpring.step(t),this.tiltGroup.rotation.z=this.tiltPitchSpring.step(t),this.tiltGroup.scale.set(_,_,_),this.blobShadow.scale.set(_,1,_);const C=this.steerSpring.step(t);for(const H of this.wheels)H.isFront&&(H.steerGroup.rotation.y=C),m&&A>.05&&(H.rollGroup.rotation.z-=T*t/(H.radius*_));this.forkSpring.target=0,this.forkPivot.rotation.z=this.forkSpring.step(t);const P=Math.max(.05,Math.min(1.25,a));this.fillSpring.target=h?Math.max(.05,a*.5):P;const L=this.fillSpring.step(t),I=u>0&&xt.burstSequence.totalVisualDuration-u<xt.burstSequence.silenceDuration?xt.render3d.burstBagPreInflate:1;this.harvestFillMesh.scale.y=Math.max(.05,L*I),this.harvestFillMesh.position.y=.74+Math.min(.28,L*.2),this.currentLidLift=a>=1&&!g?Math.abs(Math.sin(p*24))*.14:0,this.lidAngleSpring.target=a>=1?.34:a>=.5?.1:0,this.lidPivot.rotation.z=this.lidAngleSpring.step(t)+this.currentLidLift,a>=1?this.colTmp.copy(this.colHigh):a>=.5?this.colTmp.copy(this.colMid):this.colTmp.copy(this.colLow),this.lidRimMat.color.copy(this.colTmp);const N=(a>=1||f)&&!g?Math.sin(p*52)*.03*_:0;this.tiltGroup.position.set(N,this.deckJoltTimer>0?.04*_:0,0);const k=Math.round(Math.max(0,Math.min(1,a))*32);if(k!==this.lastRingBucket){this.lastRingBucket=k;const H=Math.max(.02,k/32*Math.PI*2),D=new Ee(.95,1.08,28,1,Math.PI*.5,H);this.fillRingMesh.geometry.dispose(),this.fillRingMesh.geometry=D,this.fillRingGeo=D}this.fillRingMesh.scale.set(_,_,1),this.fillRingMesh.material.color.copy(this.colTmp),this.warningTriangle.visible=a>=1,a>=1&&this.warningTriangle.position.set(0,2.08*_+(g?0:Math.sin(p*8)*.08),0),this.boostRing.visible=d>0,d>0&&this.boostRing.scale.set(_,_,1)}dispose(){this.fillRingGeo.dispose();for(const t of this.disposables)t.dispose()}}class $o{group=new vt;disposables=[];baseCanvas;liveCanvas;liveCtx;snowTex;texScale;roomWGame;roomHGame;lastX=-9999;lastY=-9999;lastUploadSec=-1;dirtyTrail=!1;dockProgressRing;dockFlapPivot;dockGlowMat;cabinetHighlightMat;cabinetMesh;dockRingGeo;lastDockProgress=-1;flapAngle=0;constructor(t,e){const n=t.width*Y,s=t.height*Y;this.roomWGame=t.width,this.roomHGame=t.height;const i=xt.render3d.palette,r=D=>(this.disposables.push(D),D),l=[],c=D=>(l.push(D),D);this.texScale=512/Math.max(t.width,t.height);const a=Math.max(1,Math.round(t.width*this.texScale)),f=Math.max(1,Math.round(t.height*this.texScale));this.baseCanvas=document.createElement("canvas"),this.baseCanvas.width=a,this.baseCanvas.height=f;const h=this.baseCanvas.getContext("2d");h.fillStyle=t.floorBase,h.fillRect(0,0,a,f),h.save(),h.globalAlpha=.28,h.fillStyle=t.floorAccent;for(let D=18;D<f;D+=34)h.fillRect(0,D,a,12);h.restore(),this.liveCanvas=document.createElement("canvas"),this.liveCanvas.width=a,this.liveCanvas.height=f,this.liveCtx=this.liveCanvas.getContext("2d"),this.liveCtx.drawImage(this.baseCanvas,0,0),this.snowTex=r(new Kn(this.liveCanvas)),this.snowTex.colorSpace=Oe;const u=new v(r(new Qe(n,s)),r(new z({map:this.snowTex,roughness:.94})));u.rotation.x=-Math.PI*.5,u.position.set(n*.5,0,s*.5),u.receiveShadow=!0,this.group.add(u);const d=new vt,p=c(new z({color:"#dbeeff"})),g=c(new z({color:"#8b5e34"})),m=c(new z({color:t.themeId==="eissee"?"#5c9ead":"#2d6a4f"})),x=new v(c(new j(n+1.8,.72,.9,2,.3)),p);x.position.set(n*.5,.28,-.45),d.add(x);for(const D of[-.45,n+.45]){const q=new v(c(new j(.9,.65,s+1.2,2,.3)),p);q.position.set(D,.24,s*.5),d.add(q)}const _=Math.max(4,Math.floor(n/2.2));for(let D=0;D<=_;D++){const q=.8+D/_*(n-1.6),G=new v(c(new ct(.14,.18,.5,6)),g);G.position.set(q,.25,-1.25),d.add(G);const U=new v(c(new Yt(.65,1.35,7)),m);U.position.set(q,1.1,-1.25),d.add(U)}if(t.themeId==="weihnachtsmarkt"||t.themeId==="nordpol"){const D=c(new z({color:"#e63946"})),q=c(new z({color:"#ffd166"}));for(let G=0;G<4;G++){const U=n*(G+1)/5,tt=new v(c(new Et(.24,8,6)),G%2===0?D:q);tt.position.set(U,.85,-.5),d.add(tt)}}const w=new v(r(Se(d)),r(new z({vertexColors:!0,roughness:.88})));if(w.receiveShadow=!0,this.group.add(w),t.puddles.length>0){const D=r(new z({color:"#8ecae6",roughness:.15,metalness:.1,transparent:!0,opacity:.78})),q=r(new z({color:"#caf0f8",roughness:.35}));for(const G of t.puddles){const U=G.radius*Y,tt=new v(r(new ct(U,U,.03,18)),D);tt.position.set(G.x*Y,.016,G.y*Y),this.group.add(tt);const it=new v(r(new ct(U*1.08,U*1.08,.018,18)),q);it.position.set(G.x*Y,.008,G.y*Y),this.group.add(it)}}const S=t.dock.x*Y,A=t.dock.y*Y,y=xt.dock.radius*Y,M=new v(r(new ct(y,y*1.08,.14,24)),r(new z({color:"#e3f2fd",roughness:.82})));M.position.set(S,.07,A),M.receiveShadow=!0,this.group.add(M),this.dockGlowMat=r(new z({color:i.iglooBlue,emissive:i.iglooBlue,emissiveIntensity:.25,roughness:.35}));const T=new v(r(new ct(y*1.08,y*1.08,.04,24)),this.dockGlowMat);T.position.set(S,.025,A),this.group.add(T),this.dockFlapPivot=new vt,this.dockFlapPivot.position.set(S,.16,A-y*.45);const C=new v(r(new j(y*1.1,.06,y*.72,2,.02)),r(new z({color:"#457b9d",roughness:.5})));C.position.set(0,0,y*.36),this.dockFlapPivot.add(C),this.group.add(this.dockFlapPivot),this.dockRingGeo=new Ee(y*1.12,y*1.28,28,1,Math.PI*.5,.02),this.dockProgressRing=new v(this.dockRingGeo,r(new $t({color:"#ffd166",side:Te}))),this.dockProgressRing.rotation.x=-Math.PI*.5,this.dockProgressRing.position.set(S,.05,A),this.dockProgressRing.visible=!1,this.group.add(this.dockProgressRing);const P=t.cabinet.x*Y,L=t.cabinet.y*Y,F=new vt,I=new v(c(new j(1.42,.62,1.18,3,.1)),c(new z({color:"#a47148"})));I.position.y=.31,F.add(I);const N=new v(c(new j(1.52,.12,1.28,2,.05)),c(new z({color:"#f8fafc"})));N.position.y=.64,F.add(N);const k=new v(c(new j(.92,.16,.78,3,.07)),c(new z({color:"#e63946"})));k.position.y=.74,F.add(k),this.cabinetMesh=new v(r(Se(F)),r(new z({vertexColors:!0,roughness:.78}))),this.cabinetMesh.position.set(P,0,L),this.cabinetMesh.castShadow=e,this.cabinetMesh.receiveShadow=!0,this.group.add(this.cabinetMesh),this.cabinetHighlightMat=r(new $t({color:"#ffd166",transparent:!0,opacity:0,side:Te}));const H=new v(r(new Ee(.9,1.04,24)),this.cabinetHighlightMat);H.rotation.x=-Math.PI*.5,H.position.set(P,.04,L),this.group.add(H);for(const D of l)D.dispose()}recordSnowTrail(t,e,n,s){if(Math.hypot(t-this.lastX,e-this.lastY)>=4){this.liveCtx.fillStyle="rgba(170, 206, 238, 0.45)";const i=Math.max(0,Math.min(this.roomWGame,t))*this.texScale,r=Math.max(0,Math.min(this.roomHGame,e))*this.texScale;this.liveCtx.beginPath(),this.liveCtx.arc(i,r,Math.max(2.5,n*.85*this.texScale),0,Math.PI*2),this.liveCtx.fill(),this.lastX=t,this.lastY=e,this.dirtyTrail=!0}this.dirtyTrail&&(this.lastUploadSec<0||s-this.lastUploadSec>=.05)&&(this.snowTex.needsUpdate=!0,this.dirtyTrail=!1,this.lastUploadSec=s)}resetTrail(){this.liveCtx.drawImage(this.baseCanvas,0,0),this.snowTex.needsUpdate=!0,this.lastX=-9999,this.lastY=-9999,this.dirtyTrail=!1,this.lastUploadSec=-1}setDynamicShadows(t){this.cabinetMesh.castShadow=t}getCabinetTopY(){return .68+.14}update(t,e,n,s,i,r){s>=1?(this.dockGlowMat.color.set("#e63946"),this.dockGlowMat.emissive.set("#e63946"),this.dockGlowMat.emissiveIntensity=.45):e?(this.dockGlowMat.color.set("#ffd166"),this.dockGlowMat.emissive.set("#ffd166"),this.dockGlowMat.emissiveIntensity=.6):(this.dockGlowMat.color.set(xt.render3d.palette.iglooBlue),this.dockGlowMat.emissive.set(xt.render3d.palette.iglooBlue),this.dockGlowMat.emissiveIntensity=s>=.5?.4:.22);const l=e?-1.15:0;if(this.flapAngle+=(l-this.flapAngle)*(1-Math.exp(-16*t)),this.dockFlapPivot.rotation.x=this.flapAngle,e&&n>.01){this.dockProgressRing.visible=!0;const c=Math.round(n*32)/32;if(c!==this.lastDockProgress){this.lastDockProgress=c;const a=xt.dock.radius*Y,f=new Ee(a*1.12,a*1.28,28,1,Math.PI*.5,Math.max(.02,c*Math.PI*2));this.dockProgressRing.geometry.dispose(),this.dockProgressRing.geometry=f,this.dockRingGeo=f}}else this.dockProgressRing.visible=!1,this.lastDockProgress=-1;this.cabinetHighlightMat.opacity=i?.5+Math.sin(r*3)*.2:0}dispose(){this.dockRingGeo.dispose();for(const t of this.disposables)t.dispose()}}function kl(o){switch(o){case"space":return xt.render3d.palette.spaceBg;case"farm":return xt.render3d.palette.farmBg;case"winter":return xt.render3d.palette.winterBg;case"beach":return xt.render3d.palette.beachBg;case"garden":return xt.render3d.palette.gardenBg;default:return"#b59b81"}}class Wc{mode="3d";bagFullText=$c(Qc()).bagFull;canvas3d;overlayCanvas;overlayCtx;renderer;scene;cameraRig;lighting;quality;Robot3DCtor;roomScene;itemsScene;vehicle3d;cat3d;effects;currentSeed;currentWorld;width=390;height=844;time=0;lastDt=xt.fixedDt;reducedMotion=!1;disposed=!1;pendingBurstPullback=0;burstDelayedFired=!1;lastBurstElapsed=-1;emptyStreamTimer=0;lastCatLoc="robot";pickupStartX=0;pickupStartY=0;pickupStartZ=0;projTmp=new X;badges=[];onContextLostCallback;contextLostTimer=null;handleLost;handleRestored;constructor(t,e,n,s,i,r){this.canvas3d=t,this.overlayCanvas=e,this.Robot3DCtor=i;const l=e.getContext("2d");if(!l)throw new Error("2D-Overlay-Kontext nicht verfügbar");this.overlayCtx=l,this.onContextLostCallback=r?.onContextLost;const c=t.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"});if(!c)throw new Error("WebGL 2 nicht verfügbar");this.quality=new vg(r?.initialQuality??"hoch",r?.initialQuality!==void 0);const a=this.quality.getPreset();this.renderer=new ng({canvas:t,context:c,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Oe,this.renderer.toneMapping=Yr,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=a.useDynamicShadows,this.renderer.shadowMap.type=es,this.scene=new td,this.currentSeed=n.room.seed,this.currentWorld=n.room.world,this.scene.background=new Jt(kl(this.currentWorld)),this.cameraRig=new sg(window.innerWidth||390,window.innerHeight||844),this.lighting=new xg(this.scene,a),this.roomScene=this.createRoomScene(n,a.useDynamicShadows),this.scene.add(this.roomScene.group),this.itemsScene=new Ll(n,a.useDynamicShadows),this.scene.add(this.itemsScene.group),this.vehicle3d=this.createVehicle(this.currentWorld,a.useDynamicShadows),this.scene.add(this.vehicle3d.group),this.cat3d=new rg(s,a.useDynamicShadows),this.scene.add(this.cat3d.group),this.effects=new ag,this.effects.setParticleBudget(a.particleBudget),this.scene.add(this.effects.group);for(let f=0;f<18;f++)this.badges.push({active:!1,worldX:0,worldY:0,worldZ:0,text:"",color:"#ffd166",life:0,maxLife:.9});if(typeof window<"u"&&window.matchMedia){const f=window.matchMedia("(prefers-reduced-motion: reduce)");this.reducedMotion=f.matches,f.addEventListener?.("change",h=>{this.reducedMotion=h.matches})}this.handleLost=f=>{f.preventDefault(),this.contextLostTimer!==null&&window.clearTimeout(this.contextLostTimer),this.contextLostTimer=window.setTimeout(()=>{this.onContextLostCallback?.()},1500)},this.handleRestored=()=>{this.contextLostTimer!==null&&(window.clearTimeout(this.contextLostTimer),this.contextLostTimer=null),this.applyQualityPreset()},t.addEventListener("webglcontextlost",this.handleLost),t.addEventListener("webglcontextrestored",this.handleRestored),this.resize(),this.snapCamera(n)}createRoomScene(t,e){switch(t.room.world){case"space":return new Ko(t.room,e);case"farm":return new Yo(t.room,e);case"winter":return new $o(t.room,e);case"beach":return new Wo(t.room,e);case"garden":return new qo(t.room,e);default:return new Sg(t.room,e)}}createVehicle(t,e){switch(t){case"space":return new Nl(e);case"farm":return new Ol(e);case"winter":return new Fl(e);case"beach":return new Il(e);case"garden":return new Dl(e);default:return new this.Robot3DCtor(e)}}swapRoomIfNeeded(t){if(t.room.seed===this.currentSeed)return!1;const e=this.quality.getPreset();return this.scene.remove(this.roomScene.group),this.roomScene.dispose(),this.scene.remove(this.itemsScene.group),this.itemsScene.dispose(),t.room.world!==this.currentWorld&&(this.scene.remove(this.vehicle3d.group),this.vehicle3d.dispose(),this.vehicle3d=this.createVehicle(t.room.world,e.useDynamicShadows),this.scene.add(this.vehicle3d.group)),this.currentSeed=t.room.seed,this.currentWorld=t.room.world,this.scene.background=new Jt(kl(this.currentWorld)),this.roomScene=this.createRoomScene(t,e.useDynamicShadows),this.scene.add(this.roomScene.group),this.itemsScene=new Ll(t,e.useDynamicShadows),this.scene.add(this.itemsScene.group),!0}setQualityTier(t,e=!0){this.quality.setTier(t,e),this.applyQualityPreset()}applyQualityPreset(){const t=this.quality.getPreset(),e=Math.min(t.maxDpr,window.devicePixelRatio||1);this.renderer.setPixelRatio(e),this.renderer.setSize(this.width,this.height,!1),this.renderer.shadowMap.enabled=t.useDynamicShadows,this.lighting.applyQuality(t),this.roomScene.setDynamicShadows(t.useDynamicShadows),this.vehicle3d.setDynamicShadows(t.useDynamicShadows),this.cat3d.setDynamicShadows(t.useDynamicShadows),this.itemsScene.setDynamicShadows(t.useDynamicShadows),this.effects.setParticleBudget(t.particleBudget)}resize(){const t=this.canvas3d.getBoundingClientRect();this.width=Math.max(1,t.width||window.innerWidth),this.height=Math.max(1,t.height||window.innerHeight);const e=this.quality.getPreset(),n=Math.min(e.maxDpr,window.devicePixelRatio||1);this.renderer.setPixelRatio(n),this.renderer.setSize(this.width,this.height,!1),this.cameraRig.resize(this.width,this.height);const s=Math.min(2,window.devicePixelRatio||1);this.overlayCanvas.width=Math.round(this.width*s),this.overlayCanvas.height=Math.round(this.height*s),this.overlayCtx.setTransform(s,0,0,s,0,0)}snapCamera(t){this.cameraRig.snap({robotX:t.robot.x,robotY:t.robot.y,robotVx:t.robot.vx,robotVy:t.robot.vy,robotLevel:t.robot.level,roomWidth:t.room.width,roomHeight:t.room.height,viewportWidth:this.width,viewportHeight:this.height,burstPullback:0,reducedMotion:this.reducedMotion}),this.lighting.followTarget(this.cameraRig.target.x,this.cameraRig.target.z)}onReset(t){const e=this.quality.getPreset(),n=this.swapRoomIfNeeded(t);this.vehicle3d.reset(),this.cat3d.reset(),n||(this.itemsScene.reset(t,e.useDynamicShadows),(this.roomScene instanceof qo||this.roomScene instanceof Wo||this.roomScene instanceof $o||this.roomScene instanceof Yo||this.roomScene instanceof Ko)&&this.roomScene.resetTrail()),this.effects.reset();for(const s of this.badges)s.active=!1;this.pendingBurstPullback=0,this.burstDelayedFired=!1,this.lastBurstElapsed=-1,this.lastCatLoc=t.cat.location,this.pickupStartX=t.room.cabinet.x*Y,this.pickupStartY=this.roomScene.getCabinetTopY(),this.pickupStartZ=t.room.cabinet.y*Y,this.snapCamera(t)}spawnBadge(t,e,n,s,i){for(const r of this.badges)if(!r.active){r.active=!0,r.worldX=t,r.worldY=e,r.worldZ=n,r.text=s,r.color=i,r.life=0,r.maxLife=.9;break}}onEvent(t,e){const n=e.room.world==="garden",s=e.room.world==="beach";switch(t.type){case"suck_complete":if(this.vehicle3d.triggerGulp(),t.size>=3&&this.cat3d.triggerChomp(t.size),e.room.world==="space")this.effects.spawnDust(t.x*Y,.45,t.y*Y,5,"#72efdd",1.8,this.reducedMotion),t.size>=3&&this.vehicle3d instanceof Nl&&this.vehicle3d.triggerDeckJolt();else if(e.room.world==="farm")this.effects.spawnDust(t.x*Y,.45,t.y*Y,5,"#e9c46a",1.6,this.reducedMotion),t.size>=3&&this.vehicle3d instanceof Ol&&this.vehicle3d.triggerDeckJolt();else if(e.room.world==="winter")this.effects.spawnDust(t.x*Y,.45,t.y*Y,5,"#f0f8ff",1.6,this.reducedMotion),t.size>=3&&this.vehicle3d instanceof Fl&&this.vehicle3d.triggerDeckJolt();else if(s)this.effects.spawnDust(t.x*Y,.45,t.y*Y,5,"#f4d9a0",1.6,this.reducedMotion),t.size>=3&&this.vehicle3d instanceof Il&&this.vehicle3d.triggerDeckJolt();else if(n){const r=e.room.items.find(f=>f.id===t.itemId)?.colorHint??"#ffd166",l=e.robot.angle+Math.PI*.5,c=(e.robot.x+Math.cos(l)*e.robot.radius*.95)*Y,a=(e.robot.y+Math.sin(l)*e.robot.radius*.95)*Y;this.effects.spawnShredChips(c,a,r,this.reducedMotion),t.size>=3&&this.vehicle3d instanceof Dl&&this.vehicle3d.triggerDeckJolt()}else this.effects.spawnDust(t.x*Y,.45,t.y*Y,5,"#fff8eb",1.4,this.reducedMotion);break;case"bump":this.cat3d.triggerBump(),this.effects.spawnDust(t.x*Y,.3,t.y*Y,4,"#fff8eb",1.2,this.reducedMotion);break;case"empty_complete":this.spawnBadge(e.room.dock.x*Y,1.15,e.room.dock.y*Y,`×${t.bonus.toString().replace(".",",")}`,t.bonus>=2?"#ffd166":n?"#70e000":"#06d6a0"),t.bonus>=1.5&&this.effects.spawnConfetti(e.room.dock.x*Y,e.room.dock.y*Y,this.reducedMotion);break;case"level_up":this.vehicle3d.triggerLevelUpSquash(),this.cat3d.triggerLevelUp(),this.itemsScene.triggerLevelUnlockPop(t.newLevel,e,this.reducedMotion),this.cameraRig.addShake(.22,.14,this.reducedMotion),this.effects.spawnConfetti(t.x*Y,t.y*Y,this.reducedMotion),this.spawnBadge(t.x*Y,1.4,t.y*Y,`★ ${t.newLevel}`,"#ffd166");break;case"burst":this.burstDelayedFired=!1,this.lastBurstElapsed=0;break;case"cat_throw":this.cat3d.triggerThrowSwipe();break;case"cat_pickup":this.pickupStartX=e.room.cabinet.x*Y,this.pickupStartY=this.roomScene.getCabinetTopY(),this.pickupStartZ=e.room.cabinet.y*Y,this.cat3d.triggerLandingBounce(),this.spawnBadge(t.x*Y,1.35,t.y*Y,"+1","#ffd166");break;case"mouse_boost":e.room.world!=="house"&&this.itemsScene.triggerFrogHop(),this.effects.spawnConfetti(t.x*Y,t.y*Y,this.reducedMotion),this.spawnBadge(t.x*Y,.9,t.y*Y,"TURBO!","#ffd166");break;case"sock_found":this.effects.spawnConfetti(t.x*Y,t.y*Y,this.reducedMotion),this.spawnBadge(t.x*Y,1.5,t.y*Y,"BONUS!","#ffd166");break}}update(t,e){this.lastDt=Math.max(0,t),this.time+=this.lastDt,this.quality.recordFrame(this.lastDt,document.hidden)&&this.applyQualityPreset();const n=e.robot.burstVisualTimer;if(n>0){const s=xt.burstSequence.totalVisualDuration-n;this.lastBurstElapsed=s,!this.burstDelayedFired&&s>=xt.burstSequence.silenceDuration&&(this.burstDelayedFired=!0,this.vehicle3d.triggerBurstReset(),this.cameraRig.addShake(.32,.28,this.reducedMotion),this.effects.spawnClothBurst(e.robot.x*Y,e.robot.y*Y,this.reducedMotion,e.room.world),this.spawnBadge(e.robot.x*Y,1.45,e.robot.y*Y,"BOOM!","#e63946")),s>=xt.burstSequence.silenceDuration&&s<xt.burstSequence.silenceDuration+xt.burstSequence.slowMoDuration?this.pendingBurstPullback=1:this.pendingBurstPullback=0}else this.pendingBurstPullback=0,this.lastBurstElapsed=-1;e.robot.isEmptying?(this.emptyStreamTimer-=this.lastDt,this.emptyStreamTimer<=0&&(this.emptyStreamTimer=.07,this.effects.spawnEmptyStream(e.robot.x*Y,e.robot.y*Y,e.room.dock.x*Y,e.room.dock.y*Y,this.reducedMotion))):this.emptyStreamTimer=0,this.effects.update(this.lastDt);for(const s of this.badges)s.active&&(s.life+=this.lastDt,s.worldY+=this.lastDt*1.1,s.life>=s.maxLife&&(s.active=!1))}render(t,e,n,s,i,r){if(this.disposed)return;const l=this.lastDt,c=t.robot.capacity>0?t.robot.bagVolume/t.robot.capacity:0;this.cameraRig.update(l,{robotX:e.robotX,robotY:e.robotY,robotVx:e.robotVx,robotVy:e.robotVy,robotLevel:t.robot.level,roomWidth:t.room.width,roomHeight:t.room.height,viewportWidth:this.width,viewportHeight:this.height,burstPullback:this.pendingBurstPullback,reducedMotion:this.reducedMotion}),this.lighting.followTarget(this.cameraRig.target.x,this.cameraRig.target.z),this.roomScene instanceof Ko?this.roomScene.recordSpaceTrail(e.robotX,e.robotY,t.robot.radius,this.time):this.roomScene instanceof Yo?this.roomScene.recordFarmTrail(e.robotX,e.robotY,e.robotAngle,t.robot.radius,this.time):this.roomScene instanceof $o?this.roomScene.recordSnowTrail(e.robotX,e.robotY,t.robot.radius,this.time):this.roomScene instanceof Wo?this.roomScene.recordSandTrail(e.robotX,e.robotY,e.robotAngle,t.robot.radius,this.time):this.roomScene instanceof qo&&this.roomScene.recordMowTrail(e.robotX,e.robotY,t.robot.radius,this.time),this.roomScene.update(l,t.robot.isEmptying,t.robot.emptyProgress,c,t.cat.location==="cabinet",this.time);const a=this.lastBurstElapsed>=0&&this.lastBurstElapsed<xt.burstSequence.silenceDuration;this.vehicle3d.update(l,e.robotX*Y,e.robotY*Y,e.robotAngle,e.robotVx,e.robotVy,t.robot.radius,t.robot.level,c,t.robot.stunTimer>0,t.robot.isEmptying,t.robot.burstVisualTimer,t.robot.boostTimer,this.time,this.reducedMotion,t.phase==="playing"),this.lastCatLoc==="flying"&&t.cat.location==="cabinet"?this.cat3d.triggerLandingBounce():this.lastCatLoc!=="robot"&&t.cat.location==="robot"&&(this.pickupStartX=t.room.cabinet.x*Y,this.pickupStartY=this.roomScene.getCabinetTopY(),this.pickupStartZ=t.room.cabinet.y*Y),this.lastCatLoc=t.cat.location;const f=this.vehicle3d.getCatSeatPose(t.robot.radius),h=bn(e.robotAngle),u=Math.cos(h),d=Math.sin(h),p=e.robotX*Y+f.localX*u+f.localZ*d,g=e.robotY*Y-f.localX*d+f.localZ*u,m=f.localY;let x=e.catX*Y,_=e.catY*Y,w=m,S=t.cat.location,A=0,y=0;if(t.cat.location==="robot")if(t.cat.pickupAnim>0){const C=Math.max(0,Math.min(1,1-t.cat.pickupAnim/.35));x=this.pickupStartX+(p-this.pickupStartX)*C,_=this.pickupStartZ+(g-this.pickupStartZ)*C;const P=this.reducedMotion?0:Math.sin(C*Math.PI)*1.45;w=this.pickupStartY+(m-this.pickupStartY)*C+P}else x=p,_=g,w=m,A=f.pitch,y=f.roll;else t.cat.location==="flying"?a?(x=p,_=g,w=m,S="robot",A=f.pitch,y=f.roll):w=.85+Math.sin(t.cat.flightProgress*Math.PI)*2.1:t.cat.location==="cabinet"&&(w=this.roomScene.getCabinetTopY());const M=a?"panic":t.cat.mood;this.cat3d.setSkin(n),this.cat3d.update(l,x,w,_,e.robotAngle,M,S,t.cat.flightProgress,t.cat.throwTimer,t.cat.throwsRemaining,t.robot.level,this.cameraRig.camera,this.width,this.height,this.time,this.reducedMotion,t.robot.isEmptying,t.room.mouse.alive,e.mouseX*Y,e.mouseY*Y,t.room.world,A,y,t.robot.boostTimer,t.robot.slipTimer);const T=this.quality.getPreset();this.itemsScene.update(l,t,e,this.cameraRig.camera.position.z,this.time,T.useDynamicShadows,this.reducedMotion),this.renderer.render(this.scene,this.cameraRig.camera),this.renderOverlay(t,e,s,i,r,x,w+.9,_)}projectToScreen(t,e,n){return this.projTmp.set(t,e,n).project(this.cameraRig.camera),this.projTmp.z>1?null:{x:(this.projTmp.x*.5+.5)*this.width,y:(-this.projTmp.y*.5+.5)*this.height}}renderOverlay(t,e,n,s,i,r,l,c){const a=this.overlayCtx;if(a.clearRect(0,0,this.width,this.height),t.cat.mood==="dozing"&&t.cat.location==="robot"&&t.robot.boostTimer<=0&&t.robot.slipTimer<=0&&!t.robot.isEmptying&&!this.cat3d.isAwakeForOverlay()){const u=this.projectToScreen(r,l,c);if(u){const d=this.time*22%24;a.save(),a.globalAlpha=1-d/24,a.font="900 18px system-ui, sans-serif",a.lineWidth=4,a.strokeStyle=xt.render.outlineColor,a.fillStyle="#fffaf0",a.textAlign="center",a.strokeText("z",u.x+22,u.y-d*.7),a.fillText("z",u.x+22,u.y-d*.7),a.restore()}}const h=(u,d,p,g,m)=>{const x=this.projectToScreen(e.robotX*Y,.3,e.robotY*Y),_=this.projectToScreen(u*Y,.3,d*Y);if(!x||!_)return;const w=_.x-x.x,S=_.y-x.y;if(Math.hypot(w,S)<88)return;const A=Math.atan2(S,w),y=this.reducedMotion?1:1+Math.sin(this.time*(m?8:5.5))*(m?.14:.08),M=58;if(a.save(),a.translate(x.x+Math.cos(A)*M,x.y+Math.sin(A)*M),a.scale(y,y),a.beginPath(),a.arc(0,0,17,0,Math.PI*2),a.fillStyle=m?"#fff3c4":"#fffaf0",a.fill(),a.lineWidth=3.5,a.strokeStyle=xt.render.outlineColor,a.stroke(),g==="bolt")a.beginPath(),a.moveTo(2,-10),a.lineTo(-7,2),a.lineTo(0,2),a.lineTo(-3,10),a.lineTo(7,-2),a.lineTo(0,-2),a.closePath(),a.fillStyle="#2ec4b6",a.fill(),a.lineWidth=2,a.stroke();else if(g==="wave")a.beginPath(),a.moveTo(-9,-2),a.quadraticCurveTo(-4,-8,0,-2),a.quadraticCurveTo(4,4,9,-2),a.moveTo(-9,5),a.quadraticCurveTo(-4,-1,0,5),a.quadraticCurveTo(4,11,9,5),a.strokeStyle="#19a7b8",a.lineWidth=3.2,a.lineCap="round",a.stroke();else if(g==="snowflake"){a.strokeStyle="#4ea8de",a.lineWidth=2.8,a.lineCap="round";for(let T=0;T<4;T++){const C=Math.PI*T/4;a.beginPath(),a.moveTo(-Math.cos(C)*9,-Math.sin(C)*9),a.lineTo(Math.cos(C)*9,Math.sin(C)*9),a.stroke()}}else if(g==="star"){a.beginPath();for(let T=0;T<10;T++){const C=Math.PI*2*T/10-Math.PI*.5,P=T%2===0?9.5:4.2,L=Math.cos(C)*P,F=Math.sin(C)*P;T===0?a.moveTo(L,F):a.lineTo(L,F)}a.closePath(),a.fillStyle="#ffd166",a.fill(),a.lineWidth=1.8,a.stroke()}else g==="leaf"?(a.beginPath(),a.moveTo(-7,7),a.quadraticCurveTo(-8,-7,8,-8),a.quadraticCurveTo(7,8,-7,7),a.closePath(),a.fillStyle="#52b788",a.fill(),a.lineWidth=2,a.stroke(),a.beginPath(),a.moveTo(-7,7),a.lineTo(3,-3),a.stroke()):(a.beginPath(),a.moveTo(-8,1),a.lineTo(-8,-9),a.lineTo(-2,-4),a.lineTo(2,-4),a.lineTo(8,-9),a.lineTo(8,1),a.arc(0,1,8,0,Math.PI,!1),a.closePath(),a.fillStyle="#8d99a6",a.fill(),a.lineWidth=2,a.stroke(),a.fillStyle=xt.render.outlineColor,a.beginPath(),a.arc(-3,2,1.5,0,Math.PI*2),a.arc(3,2,1.5,0,Math.PI*2),a.fill());a.restore(),a.save(),a.translate(x.x+Math.cos(A)*(M+22),x.y+Math.sin(A)*(M+22)),a.rotate(A),a.scale(y,y),a.beginPath(),a.moveTo(22,0),a.lineTo(-10,-15),a.lineTo(-3,0),a.lineTo(-10,15),a.closePath(),a.fillStyle=p,a.fill(),a.lineWidth=3.5,a.strokeStyle=xt.render.outlineColor,a.lineJoin="round",a.stroke(),a.restore()};if(jc(t,i)){const u=Ma(t),d=t.room.world==="garden",p=t.room.world==="beach",g=t.room.world==="winter",m=t.room.world==="farm",x=t.room.world==="space";h(t.room.dock.x,t.room.dock.y,u?"#ff9f1c":x?"#a389f4":m?"#e9c46a":g?"#4ea8de":p?"#19a7b8":d?"#52b788":"#2ec4b6",x?"star":g?"snowflake":p?"wave":d||m?"leaf":"bolt",u)}if(t.cat.location==="cabinet"&&t.phase==="playing"&&h(t.room.cabinet.x,t.room.cabinet.y,"#ff9f1c","cat",!1),Ma(t)){const d=t.cat.location==="robot"?this.projectToScreen(r,l,c):this.projectToScreen(e.robotX*Y,1.4,e.robotY*Y);if(d){const p=this.reducedMotion?1:1+Math.sin(this.time*7)*.08;a.save(),a.translate(d.x,d.y-30),a.scale(p,p),a.textAlign="center",a.font="900 26px system-ui, sans-serif",a.lineWidth=7,a.lineJoin="round",a.strokeStyle=xt.render.outlineColor,a.strokeText(this.bagFullText,0,0),a.fillStyle="#ffd166",a.fillText(this.bagFullText,0,0),a.restore()}}a.textAlign="center";for(const u of this.badges){if(!u.active)continue;const d=this.projectToScreen(u.worldX,u.worldY,u.worldZ);if(!d)continue;const p=1-u.life/u.maxLife;a.save(),a.globalAlpha=Math.max(0,p),a.font="900 24px system-ui, sans-serif",a.lineWidth=6,a.strokeStyle=xt.render.outlineColor,a.strokeText(u.text,d.x,d.y),a.fillStyle=u.color,a.fillText(u.text,d.x,d.y),a.restore()}if(s&&t.phase==="ready"){const u=this.width*.5,d=this.height*.69,p=u+74,g=d-68,m=this.time*.85%1,x=m<.8?Math.sin(m/.8*Math.PI*.5):1,_=m<.85?.94:Math.max(0,(1-m)/.15)*.94,w=u+(p-u)*x,S=d+(g-d)*x;a.save(),a.globalAlpha=_,a.beginPath(),a.setLineDash([8,8]),a.moveTo(u,d),a.lineTo(p,g),a.strokeStyle="rgba(255, 250, 240, 0.92)",a.lineWidth=6,a.lineCap="round",a.stroke(),a.setLineDash([]);const A=Math.atan2(g-d,p-u);a.save(),a.translate(p,g),a.rotate(A),a.beginPath(),a.moveTo(12,0),a.lineTo(-8,-9),a.lineTo(-8,9),a.closePath(),a.fillStyle="#ffd166",a.fill(),a.lineWidth=2.5,a.strokeStyle=xt.render.outlineColor,a.stroke(),a.restore(),a.beginPath(),a.arc(w,S,20,0,Math.PI*2),a.fillStyle="rgba(255, 209, 102, 0.42)",a.fill(),a.lineWidth=3.5,a.strokeStyle=xt.render.outlineColor,a.stroke(),a.beginPath(),a.arc(w,S,7,0,Math.PI*2),a.fillStyle="#fffaf0",a.fill(),a.lineWidth=2.5,a.strokeStyle=xt.render.outlineColor,a.stroke(),a.restore()}n.active&&(a.save(),a.globalAlpha=.55,a.beginPath(),a.arc(n.originX,n.originY,xt.input.joystickMaxRadius,0,Math.PI*2),a.fillStyle="rgba(255, 250, 240, 0.35)",a.fill(),a.lineWidth=3,a.strokeStyle=xt.render.outlineColor,a.stroke(),a.globalAlpha=.85,a.beginPath(),a.arc(n.knobX,n.knobY,22,0,Math.PI*2),a.fillStyle="#ffd166",a.fill(),a.stroke(),a.restore())}getMetrics(){return{mode:"3d",quality:this.quality.getTier(),drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,geometries:this.renderer.info.memory.geometries,textures:this.renderer.info.memory.textures,catScreenHeightPx:Math.round(this.cat3d.getScreenHeightPx()),fps:this.quality.getFps()}}dispose(){this.disposed||(this.disposed=!0,this.contextLostTimer!==null&&window.clearTimeout(this.contextLostTimer),this.canvas3d.removeEventListener("webglcontextlost",this.handleLost),this.canvas3d.removeEventListener("webglcontextrestored",this.handleRestored),this.roomScene.dispose(),this.itemsScene.dispose(),this.vehicle3d.dispose(),this.cat3d.dispose(),this.effects.dispose(),this.lighting.dispose(),this.renderer.dispose())}}async function bg(o,t,e,n,s){const{Robot3D:i}=await th(async()=>{const{Robot3D:r}=await import("./robot-0kfCzu1l.js");return{Robot3D:r}},__vite__mapDeps([0,1,2]),import.meta.url);return new Wc(o,t,e,n,i,s)}const Tg=Object.freeze(Object.defineProperty({__proto__:null,Renderer3D:Wc,createRenderer3DView:bg},Symbol.toStringTag,{value:"Module"}));export{Zt as B,Jt as C,Te as D,vt as G,v as M,j as R,pe as S,me as T,Y as W,ct as a,$t as b,z as c,Ee as d,Et as e,Yt as f,bn as g,Se as m,Tg as v};
