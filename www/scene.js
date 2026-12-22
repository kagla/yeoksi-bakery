/* three.js, MIT License, Copyright 2010-2026 three.js authors */
var yh=0,Kl=1,wh=2;var hi=1,Sh=2,Gs=3,Di=0,tn=1,gn=2,Ji=0,ks=1,ql=2,Jl=3,Zl=4,bh=5;var Zi=100,Eh=101,Ch=102,Th=103,Ih=104,Dh=200,Rh=201,Bh=202,Ph=203,jl=204,$l=205,Lh=206,Uh=207,Nh=208,Fh=209,Oh=210,Gh=211,kh=212,zh=213,Hh=214,Po=0,Lo=1,Uo=2,ys=3,No=4,Fo=5,Oo=6,Go=7,da=0,Vh=1,Qh=2,Zn=0,tc=1,ec=2,nc=3,ic=4,sc=5,rc=6,ji=7;var oc=300,ui=301,Ri=302,Nr=303,Fr=304,yi=1e3,kn=1001,ws=1002,Ue=1003,pa=1004;var ac=1005;var ln=1006,Wh=1007;var $i=1008;var hn=1009,lc=1010,cc=1011,zs=1012,ma=1013,Ln=1014,cn=1015,Un=1016,Aa=1017,ga=1018,ts=1020,hc=35902,uc=35899,fc=1021,dc=1022,Nn=1023,zn=1026,jn=1027,xa=1028,_a=1029,Bi=1030,va=1031;var Ma=1033,Or=33776,Gr=33777,kr=33778,zr=33779,ya=35840,wa=35841,Sa=35842,ba=35843,Ea=36196,Ca=37492,Ta=37496,Ia=37488,Da=37489,Hr=37490,Ra=37491,Ba=37808,Pa=37809,La=37810,Ua=37811,Na=37812,Fa=37813,Oa=37814,Ga=37815,ka=37816,za=37817,Ha=37818,Va=37819,Qa=37820,Wa=37821,Xa=36492,Ya=36494,Ka=36495,qa=36283,Ja=36284,Vr=36285,Za=36286;var lr=2300,ko=2301,Do=2302,Nl=2303,Fl=2400,Ol=2401,Gl=2402;var Xh=3200;var Qr=0,Yh=1,fi="",Ve="srgb",cr="srgb-linear",hr="linear",Ce="srgb";var Ro=7680;var Kh=519,qh=512,Jh=513,Zh=514,pc=515,jh=516,$h=517,mc=518,Ac=519,gc=35044;var xc="300 es",Mn=2e3,Ss=2001;function ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var nf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nf.Float16Array=Float16Array);function sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tu(){let i=bs("canvas");return i.style.display="block",i}var Oc={},Es=null;function ur(...i){let t="THREE."+i.shift();Es?Es("log",t,...i):console.log(t,...i)}function eu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=eu(i);let t="THREE."+i.shift();if(Es)Es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=eu(i);let t="THREE."+i.shift();if(Es)Es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function yn(...i){let t=i.join(" ");t in Oc||(Oc[t]=!0,ie(...i))}function nu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var iu={[Po]:Po,[Uo]:Oo,[No]:No,[ys]:Fo,[Lo]:Lo,[Oo]:Uo,[Go]:Go,[Fo]:ys},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ll=Math.PI/180,zo=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function rf(i,t){return(i%t+t)%t}function cl(i,t,e){return(1-e)*i+e*t}function ja(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $a(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function su(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$a(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ru(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$a(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let A=1-a;if(m<.9995){let x=Math.acos(m),E=Math.sin(x);A=Math.sin(A*x)/E,a=Math.sin(a*x)/E,l=l*A+f*a,c=c*A+d*a,h=h*A+p*a,u=u*A+_*a}else{l=l*A+f*a,c=c*A+d*a,h=h*A+p*a,u=u*A+_*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hl.copy(this).projectOnVector(t),this.sub(hl)}reflect(t){return this.sub(hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hl=new U,Gc=new Vn,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],A=s[6],x=s[1],E=s[4],y=s[7],D=s[2],w=s[5],g=s[8];return r[0]=o*_+a*x+l*D,r[3]=o*m+a*E+l*w,r[6]=o*A+a*y+l*g,r[1]=c*_+h*x+u*D,r[4]=c*m+h*E+u*w,r[7]=c*A+h*y+u*g,r[2]=f*_+d*x+p*D,r[5]=f*m+d*E+p*w,r[8]=f*A+d*y+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(t,e)),this}rotate(t){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ul=new re,kc=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:kc,fromXYZ:zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:kc,fromXYZ:zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var xe=of();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Ho=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=bs("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},af=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fl(s[o].image)):r.push(fl(s[o]))}else r=fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var lf=0,dl=new U,$e=class i extends Hn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kn,s=kn,r=ln,o=$i,a=Nn,l=hn,c=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Pi(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case ws:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case ws:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=oc;$e.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],A=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(d+1)/2,D=(A+1)/2,w=(h+f)/4,g=(u+_)/4,S=(p+m)/4;return E>y&&E>D?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=g/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=g/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+A-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends Hn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fr=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var we=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m){let A=this.elements;return A[0]=t,A[4]=e,A[8]=n,A[12]=s,A[1]=r,A[5]=o,A[9]=a,A[13]=l,A[2]=c,A[6]=h,A[10]=u,A[14]=f,A[3]=d,A[7]=p,A[11]=_,A[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),o=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cf,t,hf)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),xi.crossVectors(n,un),xi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),xi.crossVectors(n,un)),xi.normalize(),jr.crossVectors(un,xi),s[0]=xi.x,s[4]=jr.x,s[8]=un.x,s[1]=xi.y,s[5]=jr.y,s[9]=un.y,s[2]=xi.z,s[6]=jr.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],A=n[14],x=n[3],E=n[7],y=n[11],D=n[15],w=s[0],g=s[4],S=s[8],P=s[12],I=s[1],O=s[5],z=s[9],G=s[13],k=s[2],q=s[6],tt=s[10],Y=s[14],at=s[3],$=s[7],lt=s[11],Et=s[15];return r[0]=o*w+a*I+l*k+c*at,r[4]=o*g+a*O+l*q+c*$,r[8]=o*S+a*z+l*tt+c*lt,r[12]=o*P+a*G+l*Y+c*Et,r[1]=h*w+u*I+f*k+d*at,r[5]=h*g+u*O+f*q+d*$,r[9]=h*S+u*z+f*tt+d*lt,r[13]=h*P+u*G+f*Y+d*Et,r[2]=p*w+_*I+m*k+A*at,r[6]=p*g+_*O+m*q+A*$,r[10]=p*S+_*z+m*tt+A*lt,r[14]=p*P+_*G+m*Y+A*Et,r[3]=x*w+E*I+y*k+D*at,r[7]=x*g+E*O+y*q+D*$,r[11]=x*S+E*z+y*tt+D*lt,r[15]=x*P+E*G+y*Y+D*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],A=t[15],x=l*d-c*f,E=a*d-c*u,y=a*f-l*u,D=o*d-c*h,w=o*f-l*h,g=o*u-a*h;return e*(_*x-m*E+A*y)-n*(p*x-m*D+A*w)+s*(p*E-_*D+A*g)-r*(p*y-_*w+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],A=t[15],x=e*a-n*o,E=e*l-s*o,y=e*c-r*o,D=n*l-s*a,w=n*c-r*a,g=s*c-r*l,S=h*_-u*p,P=h*m-f*p,I=h*A-d*p,O=u*m-f*_,z=u*A-d*_,G=f*A-d*m,k=x*G-E*z+y*O+D*I-w*P+g*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/k;return t[0]=(a*G-l*z+c*O)*q,t[1]=(s*z-n*G-r*O)*q,t[2]=(_*g-m*w+A*D)*q,t[3]=(f*w-u*g-d*D)*q,t[4]=(l*I-o*G-c*P)*q,t[5]=(e*G-s*I+r*P)*q,t[6]=(m*y-p*g-A*E)*q,t[7]=(h*g-f*y+d*E)*q,t[8]=(o*z-a*I+c*S)*q,t[9]=(n*I-e*z-r*S)*q,t[10]=(p*w-_*y+A*x)*q,t[11]=(u*y-h*w-d*x)*q,t[12]=(a*P-o*O-l*S)*q,t[13]=(e*O-n*P+s*S)*q,t[14]=(_*E-p*D-m*x)*q,t[15]=(h*D-u*E+f*x)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,_=o*h,m=o*u,A=a*u,x=l*c,E=l*h,y=l*u,D=n.x,w=n.y,g=n.z;return s[0]=(1-(_+A))*D,s[1]=(d+y)*D,s[2]=(p-E)*D,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+A))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(p+E)*g,s[9]=(m-x)*g,s[10]=(1-(f+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=is.set(s[0],s[1],s[2]).length(),a=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Tn.copy(this);let c=1/o,h=1/a,u=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Mn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Mn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ss)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Mn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ss)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},is=new U,Tn=new we,cf=new U(0,0,0),hf=new U(1,1,1),xi=new U,jr=new U,un=new U,Hc=new we,Vc=new Vn,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},uf=0,Qc=new U,ss=new Vn,ni=new we,$r=new U,Js=new U,ff=new U,df=new Vn,Wc=new U(1,0,0),Xc=new U(0,1,0),Yc=new U(0,0,1),Kc={type:"added"},pf={type:"removed"},rs={type:"childadded",child:null},pl={type:"childremoved",child:null},ml=!0,Al=!0,ke=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Qn,n=new Vn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new re}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=ml,this.matrixWorldAutoUpdate=Al,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(Wc,t)}rotateY(t){return this.rotateOnAxis(Xc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wc,t)}translateY(t){return this.translateOnAxis(Xc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Js,$r,this.up):ni.lookAt($r,Js,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ni),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),rs.child=t,this.dispatchEvent(rs),rs.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pf),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ml=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Al}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Al=t}};ke.DEFAULT_UP=new U(0,1,0);var Je=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},mf={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),A=this._getHandJoint(c,_);m!==null&&(A.matrix.fromArray(m.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=m.radius),A.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=rf(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=gl(o,r,t+1/3),this.g=gl(o,r,t),this.b=gl(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return xe.workingToColorSpace(sn.copy(this),t),Math.round(pe(sn.r*255,0,255))*65536+Math.round(pe(sn.g*255,0,255))*256+Math.round(pe(sn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ve){xe.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(Oi),In.s===0&&(In.h=Oi.h),Oi.s===0&&(Oi.h=In.h);let n=cl(In.h,Oi.h,e),s=cl(In.s,Oi.s,e),r=cl(In.l,Oi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new ne;ne.NAMES=ou;var li=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new U,ii=new U,xl=new U,si=new U,os=new U,as=new U,qc=new U,_l=new U,vl=new U,Ml=new U,yl=new De,wl=new De,Sl=new De,Is=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ii.subVectors(n,e),xl.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(ii),l=Dn.dot(xl),c=ii.dot(ii),h=ii.dot(xl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yl.setScalar(0),wl.setScalar(0),Sl.setScalar(0),yl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yl,r.x),o.addScaledVector(wl,r.y),o.addScaledVector(Sl,r.z),o}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ii.subVectors(t,e),Dn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Dn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;os.subVectors(s,n),as.subVectors(r,n),_l.subVectors(t,n);let l=os.dot(_l),c=as.dot(_l);if(l<=0&&c<=0)return e.copy(n);vl.subVectors(t,s);let h=os.dot(vl),u=as.dot(vl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(os,o);Ml.subVectors(t,r);let d=os.dot(Ml),p=as.dot(Ml);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(as,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return qc.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(qc,a);let A=1/(m+_+f);return o=_*A,a=f*A,e.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zs),eo.subVectors(this.max,Zs),ls.subVectors(t.a,Zs),cs.subVectors(t.b,Zs),hs.subVectors(t.c,Zs),!bl(Af,ls,cs,hs,eo)))return!1;_i.subVectors(cs,ls),vi.subVectors(hs,cs),Gi.subVectors(ls,hs);let e=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Gi.z,Gi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Gi.z,0,-Gi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Gi.y,Gi.x,0];return bl(e,ls,cs,hs,eo)?(no.crossVectors(_i,vi),e=[no.x,no.y,no.z],bl(e,ls,cs,hs,eo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new U,new U,new U,new U,new U,new U,new U,new U],Rn=new U,to=new Wn,ls=new U,cs=new U,hs=new U,_i=new U,vi=new U,Gi=new U,Zs=new U,eo=new U,no=new U,ki=new U,Af=[1,0,0,0,1,0,0,0,1];function bl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ki.fromArray(i,r);let a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var He=new U,io=new gt,gf=0,Te=class extends Hn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?$a(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):su(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ru(t,this.array)}};var Ds=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rs=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},xf=new Wn,js=new U,El=new U,wi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(El)),this.expandByPoint(js.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_f=0,vn=new we,Cl=new ke,us=new U,fn=new Wn,$s=new Wn,On=new U,so=new U,ro=new U,Ne=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ef(t)?Rs:Ds)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Cl.lookAt(t),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,fn.min),ro.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(so.addVectors(fn.min,$s.min),ro.addVectors(fn.max,$s.max),fn.expandByPoint(so),fn.expandByPoint(ro)):(fn.expandByPoint($s.min),fn.expandByPoint($s.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)On.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(On));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)On.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(t,c),On.add(us)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Te(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;let h=new U,u=new U,f=new U,d=new gt,p=new gt,_=new gt,m=new U,A=new U;function x(P,I,O){c[P]=c[I]=c[O]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,O),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,I),_.fromBufferAttribute(r,O),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let z=1/(p.x*_.y-_.x*p.y);isFinite(z)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(z),A.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(z),a[P].add(m),a[I].add(m),a[O].add(m),l[P].add(A),l[I].add(A),l[O].add(A))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,I=E.length;P<I;++P){let O=E[P],z=O.start,G=O.count;for(let k=z,q=Math.min(t.count,z+G);k<q;k+=3)x(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new U,D=new U,w=new U,g=new U;function S(P){w.fromBufferAttribute(s,P),g.copy(w);let I=a[P];y.copy(I),y.sub(w.multiplyScalar(w.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),D.crossVectors(g,I);let z=D.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,z)}for(let P=0,I=n.count;P<I;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let A=0;A<h;A++)f[p++]=c[d++]}return new Te(f,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var an=new U,Bs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?$a(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):su(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ru(t,this.data.array)}},Tl=new U,vf=new U,Mf=new re,Bn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tl.subVectors(n,e).cross(vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mf.getNormalMatrix(t),s=this.coplanarPoint(Tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yf=0,Xn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=ks,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=$l,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qi=class extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fs,tr=new U,ds=new U,ps=new U,ms=new gt,er=new gt,au=new we,oo=new U,nr=new U,ao=new U,Zc=new gt,Il=new gt,jc=new gt,Ps=class extends ke{constructor(t=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pr(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Bs(n,3,0,!1)),fs.setAttribute("uv",new Bs(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),au.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;lo(oo.set(-.5,-.5,0),ps,o,ds,s,r),lo(nr.set(.5,-.5,0),ps,o,ds,s,r),lo(ao.set(.5,.5,0),ps,o,ds,s,r),Zc.set(0,0),Il.set(1,0),jc.set(1,1);let a=t.ray.intersectTriangle(oo,nr,ao,!1,tr);if(a===null&&(lo(nr.set(-.5,.5,0),ps,o,ds,s,r),Il.set(0,1),a=t.ray.intersectTriangle(oo,ao,nr,!1,tr),a===null))return;let l=t.ray.origin.distanceTo(tr);l<t.near||l>t.far||e.push({distance:l,point:tr.clone(),uv:Is.getInterpolation(tr,oo,nr,ao,Zc,Il,jc,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function lo(i,t,e,n,s,r){ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(er.x=r*ms.x-s*ms.y,er.y=s*ms.x+r*ms.y):er.copy(ms),i.copy(t),i.x+=er.x,i.y+=er.y,i.applyMatrix4(au)}var oi=new U,Dl=new U,co=new U,ho=new U,Wo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dl.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),ho.copy(this.origin).sub(Dl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(co),a=ho.dot(this.direction),l=-ho.dot(co),c=ho.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dl).addScaledVector(co,f),d}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,A=n.x-o.x,x=n.y-o.y,E=n.z-o.z,y=Math.abs(l),D=Math.abs(c),w=Math.abs(h),g,S,P,I,O,z,G,k,q,tt,Y,at;if(y>=D&&y>=w?(P=l,z=u,q=p,at=A,l>=0?(g=c,S=h,I=f,O=d,G=_,k=m,tt=x,Y=E):(g=h,S=c,I=d,O=f,G=m,k=_,tt=E,Y=x)):D>=w?(P=c,z=f,q=_,at=x,c>=0?(g=h,S=l,I=d,O=u,G=m,k=p,tt=E,Y=A):(g=l,S=h,I=u,O=d,G=p,k=m,tt=A,Y=E)):(P=h,z=d,q=m,at=E,h>=0?(g=l,S=c,I=u,O=f,G=p,k=_,tt=A,Y=x):(g=c,S=l,I=f,O=u,G=_,k=p,tt=x,Y=A)),P===0)return null;let $=g/P,lt=S/P,Et=1/P,Rt=I-$*z,ee=O-lt*z,et=G-$*q,Tt=k-lt*q,Bt=tt-$*at,Xt=Y-lt*at,wt=Bt*Tt-Xt*et,Ft=Rt*Xt-ee*Bt,be=et*ee-Tt*Rt;if(s){if(wt<0||Ft<0||be<0)return null}else if((wt<0||Ft<0||be<0)&&(wt>0||Ft>0||be>0))return null;let qt=wt+Ft+be;if(qt===0)return null;let jt=Et*(wt*z+Ft*q+be*at);return(qt>0?jt<0:jt>0)?null:this.at(jt/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$c=new we,zi=new Wo,uo=new wi,th=new U,fo=new U,po=new U,mo=new U,eh=new U,nh=new U,ih=new U,Ao=new gt,go=new gt,xo=new gt,Rl=new De,_o=new De,sh=new U,vo=new U,Se=class extends ke{constructor(t=new Ne,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){_o.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Rl.fromBufferAttribute(o[c],e),a?_o.addScaledVector(Rl,u):_o.addScaledVector(Rl.sub(n),u))}n.add(_o)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(uo.containsPoint(zi.origin)===!1&&(zi.intersectSphere(uo,th)===null||zi.origin.distanceToSquared(th)>(t.far-t.near)**2))&&($c.copy(r).invert(),zi.copy(t.ray).applyMatrix4($c),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],A=o[m.materialIndex],x=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,D=E;y<D;y+=3){let w=a.getX(y),g=a.getX(y+1),S=a.getX(y+2);s=Mo(this,A,t,n,c,h,u,w,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,A=_;m<A;m+=3){let x=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);s=Mo(this,o,t,n,c,h,u,x,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],A=o[m.materialIndex],x=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,D=E;y<D;y+=3){let w=y,g=y+1,S=y+2;s=Mo(this,A,t,n,c,h,u,w,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,A=_;m<A;m+=3){let x=m,E=m+1,y=m+2;s=Mo(this,o,t,n,c,h,u,x,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wf(i,t,e,n,s,r,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Di,a),l===null)return null;vo.copy(a),vo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:i}}function Mo(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,fo),i.getVertexAttribute("position",l,po),i.getVertexAttribute("position",c,mo);let h=wf(i,t,e,n,fo,po,mo,sh);if(h){let u=new U;Is.getBarycoord(sh,fo,po,mo,u),s&&(i.getVertexAttribute("uv",a,Ao),i.getVertexAttribute("uv",l,go),i.getVertexAttribute("uv",c,xo),h.uv=new gt().addScaledVector(Ao,u.x).addScaledVector(go,u.y).addScaledVector(xo,u.z)),r&&(i.getVertexAttribute("uv1",a,Ao),i.getVertexAttribute("uv1",l,go),i.getVertexAttribute("uv1",c,xo),h.uv1=new gt().addScaledVector(Ao,u.x).addScaledVector(go,u.y).addScaledVector(xo,u.z)),o&&(i.getVertexAttribute("normal",a,eh),i.getVertexAttribute("normal",l,nh),i.getVertexAttribute("normal",c,ih),h.normal=new U().addScaledVector(eh,u.x).addScaledVector(nh,u.y).addScaledVector(ih,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Is.getNormal(fo,po,mo,f.normal),h.face=f,h.barycoord=u}return h}var mr=class extends $e{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ue,h=Ue,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new we,rh=new we,yo=[],oh=new Wn,Sf=new we,ir=new Se,sr=new wi,Pn=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),oh.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(oh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),sr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),rh.multiplyMatrices(n,As),ir.matrixWorld=rh,ir.raycast(t,yo);for(let o=0,a=yo.length;o<a;o++){let l=yo[o];l.instanceId=r,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(s*this.count),s,this.count,xa,cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hi=new wi,bf=new gt(.5,.5),wo=new U,Si=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],A=r[11],x=r[12],E=r[13],y=r[14],D=r[15];if(s[0].setComponents(c-o,d-h,A-p,D-x).normalize(),s[1].setComponents(c+o,d+h,A+p,D+x).normalize(),s[2].setComponents(c+a,d+u,A+_,D+E).normalize(),s[3].setComponents(c-a,d-u,A-_,D-E).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,A-m,D-y).normalize();else if(s[4].setComponents(c-l,d-f,A-m,D-y).normalize(),e===Mn)s[5].setComponents(c+l,d+f,A+m,D+y).normalize();else if(e===Ss)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=bf.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ah=new we,Xo=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(ah,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ar=class extends $e{constructor(t=[],e=ui,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yn=class extends $e{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends $e{constructor(t,e,n=Ln,s,r,o,a=Ue,l=Ue,c,h=zn,u=1){if(h!==zn&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends ci{constructor(t,e=Ln,n=ui,s,r,o=Ue,a=Ue,l,c=zn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ze=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function p(_,m,A,x,E,y,D,w,g,S,P){let I=y/g,O=D/S,z=y/2,G=D/2,k=w/2,q=g+1,tt=S+1,Y=0,at=0,$=new U;for(let lt=0;lt<tt;lt++){let Et=lt*O-G;for(let Rt=0;Rt<q;Rt++){let ee=Rt*I-z;$[_]=ee*x,$[m]=Et*E,$[A]=k,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[A]=w>0?1:-1,h.push($.x,$.y,$.z),u.push(Rt/g),u.push(1-lt/S),Y+=1}}for(let lt=0;lt<S;lt++)for(let Et=0;Et<g;Et++){let Rt=f+Et+q*lt,ee=f+Et+q*(lt+1),et=f+(Et+1)+q*(lt+1),Tt=f+(Et+1)+q*lt;l.push(Rt,ee,Tt),l.push(ee,et,Tt),at+=6}a.addGroup(d,at,P),d+=at,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class i extends Ne{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,_=s+1,m=new U,A=new U;for(let x=0;x<=p;x++){let E=0,y=0,D=0,w=0;if(x<=n){let P=x/n,I=P*Math.PI/2;y=-h-t*Math.cos(I),D=t*Math.sin(I),w=-t*Math.cos(I),E=P*u}else if(x<=n+r){let P=(x-n)/r;y=-h+P*e,D=t,w=0,E=u+P*f}else{let P=(x-n-r)/n,I=P*Math.PI/2;y=h+t*Math.sin(I),D=t*Math.cos(I),w=t*Math.sin(I),E=u+f+P*u}let g=Math.max(0,Math.min(1,E/d)),S=0;x===0?S=-.5/s:x===p&&(S=.5/s);for(let P=0;P<=s;P++){let I=P/s,O=I*Math.PI*2,z=Math.sin(O),G=Math.cos(O);A.x=-D*G,A.y=y,A.z=D*z,a.push(A.x,A.y,A.z),m.set(-D*G,w,D*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+S,g)}if(x>0){let P=(x-1)*_;for(let I=0;I<s;I++){let O=P+I,z=P+I+1,G=x*_+I,k=x*_+I+1;o.push(O,z,G),o.push(z,k,G)}}}this.setIndex(o),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Fe=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,A=0;x(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(d,2));function x(){let y=new U,D=new U,w=0,g=(e-t)/n;for(let S=0;S<=r;S++){let P=[],I=S/r,O=I*(e-t)+t;for(let z=0;z<=s;z++){let G=z/s,k=G*l+a,q=Math.sin(k),tt=Math.cos(k);D.x=O*q,D.y=-I*n+m,D.z=O*tt,u.push(D.x,D.y,D.z),y.set(q,g,tt).normalize(),f.push(y.x,y.y,y.z),d.push(G,1-I),P.push(p++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let I=_[P][S],O=_[P+1][S],z=_[P+1][S+1],G=_[P][S+1];(t>0||P!==0)&&(h.push(I,O,G),w+=3),(e>0||P!==r-1)&&(h.push(O,z,G),w+=3)}c.addGroup(A,w,0),A+=w}function E(y){let D=p,w=new gt,g=new U,S=0,P=y===!0?t:e,I=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*I,0),f.push(0,I,0),d.push(.5,.5),p++;let O=p;for(let z=0;z<=s;z++){let k=z/s*l+a,q=Math.cos(k),tt=Math.sin(k);g.x=P*tt,g.y=m*I,g.z=P*q,u.push(g.x,g.y,g.z),f.push(0,I,0),w.x=q*.5+.5,w.y=tt*.5*I+.5,d.push(w.x,w.y),p++}for(let z=0;z<s;z++){let G=D+z,k=O+z;y===!0?h.push(k,k+1,G):h.push(k+1,k,G),S+=3}c.addGroup(A,S,y===!0?1:2),A+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_r=class i extends Fe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yo=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let E=new U,y=new U,D=new U;for(let w=0;w<e.length;w+=3)d(e[w+0],E),d(e[w+1],y),d(e[w+2],D),l(E,y,D,x)}function l(x,E,y,D){let w=D+1,g=[];for(let S=0;S<=w;S++){g[S]=[];let P=x.clone().lerp(y,S/w),I=E.clone().lerp(y,S/w),O=w-S;for(let z=0;z<=O;z++)z===0&&S===w?g[S][z]=P:g[S][z]=P.clone().lerp(I,z/O)}for(let S=0;S<w;S++)for(let P=0;P<2*(w-S)-1;P++){let I=Math.floor(P/2);P%2===0?(f(g[S][I+1]),f(g[S+1][I]),f(g[S][I])):(f(g[S][I+1]),f(g[S+1][I+1]),f(g[S+1][I]))}}function c(x){let E=new U;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(x),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let x=new U;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let y=m(x)/2/Math.PI+.5,D=A(x)/Math.PI+.5;o.push(y,1-D)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){let E=o[x+0],y=o[x+2],D=o[x+4],w=Math.max(E,y,D),g=Math.min(E,y,D);w>.9&&g<.1&&(E<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),D<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,E){let y=x*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function p(){let x=new U,E=new U,y=new U,D=new U,w=new gt,g=new gt,S=new gt;for(let P=0,I=0;P<r.length;P+=9,I+=6){x.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),w.set(o[I+0],o[I+1]),g.set(o[I+2],o[I+3]),S.set(o[I+4],o[I+5]),D.copy(x).add(E).add(y).divideScalar(3);let O=m(D);_(w,I+0,x,O),_(g,I+2,E,O),_(S,I+4,y,O)}}function _(x,E,y,D){D<0&&x.x===1&&(o[E]=x.x-1),y.x===0&&y.z===0&&(o[E]=D/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function A(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new we;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Us=class extends pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ko=class extends Us{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _c(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var lh=new U,ch=new U,Bl=new _c,Pl=new _c,Ll=new _c,qo=class extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ch.subVectors(s[0],s[1]).add(s[0]),c=ch);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(lh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Bl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,m),Pl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,m),Ll.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Pl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ll.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bl.calc(l),Pl.calc(l),Ll.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ef(i,t){let e=1-i;return e*e*t}function Cf(i,t){return 2*(1-i)*i*t}function Tf(i,t){return i*i*t}function or(i,t,e,n){return Ef(i,t)+Cf(i,e)+Tf(i,n)}function If(i,t){let e=1-i;return e*e*e*t}function Df(i,t){let e=1-i;return 3*e*e*i*t}function Rf(i,t){return 3*(1-i)*i*i*t}function Bf(i,t){return i*i*i*t}function ar(i,t,e,n,s){return If(i,t)+Df(i,e)+Rf(i,n)+Bf(i,s)}var vr=class extends pn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends pn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y),ar(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mr=class extends pn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends pn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends pn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends pn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y),or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wr=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(hh(a,l.x,c.x,h.x,u.x),hh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},kl=Object.freeze({__proto__:null,ArcCurve:Ko,CatmullRomCurve3:qo,CubicBezierCurve:vr,CubicBezierCurve3:Jo,EllipseCurve:Us,LineCurve:Mr,LineCurve3:Zo,QuadraticBezierCurve:yr,QuadraticBezierCurve3:jo,SplineCurve:wr}),$o=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new kl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xi=class extends $o{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Mr(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yr(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new vr(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Us(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sn=class extends Xi{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xi().fromJSON(s))}return this}};function Pf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=lu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Of(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Sr(r,o,e,a,l,c,0),o}function lu(i,t,e,n,s){let r;if(s===qf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=uh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=uh(o/n|0,i[o],i[o+1],r);return r&&Ns(r,r.next)&&(Er(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ns(e,e.next)||Le(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Vf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Uf(i,n,s,r):Lf(i)){t.push(l.i,i.i,c.i),Er(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Nf(Yi(i),t),Sr(i,t,e,n,s,r,2)):o===2&&Ff(i,t,e,n,s,r):Sr(Yi(i),t,e,n,s,r,1);break}}}function Lf(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&rr(s,a,r,l,o,c,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Uf(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Le(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),A=zl(d,p,t,e,n),x=zl(_,m,t,e,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=A&&y&&y.z<=x;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&rr(a,h,l,u,c,f,E.x,E.y)&&Le(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&rr(a,h,l,u,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=A;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&rr(a,h,l,u,c,f,E.x,E.y)&&Le(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&rr(a,h,l,u,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Nf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ns(n,s)&&hu(n,e,e.next,s)&&br(n,s)&&br(s,n)&&(t.push(n.i,e.i,s.i),Er(e),Er(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function Ff(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xf(o,a)){let l=uu(o,a);o=Yi(o,o.next),l=Yi(l,l.next),Sr(o,t,e,n,s,r,0),Sr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Of(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=lu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Wf(c))}s.sort(Gf);for(let r=0;r<s.length;r++)e=kf(s[r],e);return e}function Gf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function kf(i,t){let e=zf(i,t);if(!e)return t;let n=uu(e,i);return Yi(n,n.next),Yi(e,e.next)}function zf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ns(i,e))return e;do{if(Ns(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);br(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Hf(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Hf(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function Vf(i,t,e,n){let s=i;do s.z===0&&(s.z=zl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qf(s)}function Qf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function zl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function rr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&cu(i,t,e,n,s,r,o,a)}function Xf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yf(i,t)&&(br(i,t)&&br(t,i)&&Kf(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||Ns(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ns(i,t){return i.x===t.x&&i.y===t.y}function hu(i,t,e,n){let s=bo(Le(i,t,e)),r=bo(Le(i,t,n)),o=bo(Le(e,n,i)),a=bo(Le(e,n,t));return!!(s!==r&&o!==a||s===0&&So(i,e,t)||r===0&&So(i,n,t)||o===0&&So(e,i,n)||a===0&&So(e,t,n))}function So(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bo(i){return i>0?1:i<0?-1:0}function Yf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function br(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function Kf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function uu(i,t){let e=Hl(i.i,i.x,i.y),n=Hl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function uh(i,t,e,n){let s=Hl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vl=class{static triangulate(t,e,n=2){return Pf(t,e,n)}},Vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fh(t),dh(n,t);let o=t.length;e.forEach(fh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,dh(n,e[l]);let a=Vl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function fh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Kn=class i extends Ne{constructor(t=new Sn([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,A=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Jf,E,y=!1,D,w,g,S;if(A){E=A.getSpacedPoints(h),y=!0,f=!1;let ot=A.isCatmullRomCurve3?A.closed:!1;D=A.computeFrenetFrames(h,ot),w=new U,g=new U,S=new U}f||(m=0,d=0,p=0,_=0);let P=a.extractPoints(c),I=P.shape,O=P.holes;!Vi.isClockWise(I)&&(I=I.reverse());for(let ot=0,bt=O.length;ot<bt;ot++){let xt=O[ot];Vi.isClockWise(xt)&&(O[ot]=xt.reverse())}function G(ot){let xt=10000000000000001e-36,At=ot[0];for(let Ct=1;Ct<=ot.length;Ct++){let kt=Ct%ot.length,Gt=ot[kt],se=Gt.x-At.x,$t=Gt.y-At.y,fe=se*se+$t*$t,L=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(At.x),Math.abs(At.y)),Ie=xt*L*L;if(fe<=Ie){ot.splice(kt,1),Ct--;continue}At=Gt}}G(I),O.forEach(G);let k=O.length,q=I;for(let ot=0;ot<k;ot++){let bt=O[ot];I=I.concat(bt)}function tt(ot,bt,xt){return bt||te("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(bt,xt)}let Y=I.length;function at(ot,bt,xt){let At,Ct,kt,Gt=ot.x-bt.x,se=ot.y-bt.y,$t=xt.x-ot.x,fe=xt.y-ot.y,L=Gt*Gt+se*se,Ie=Gt*fe-se*$t;if(Math.abs(Ie)>Number.EPSILON){let oe=Math.sqrt(L),_e=Math.sqrt($t*$t+fe*fe),vt=bt.x-se/oe,Ee=bt.y+Gt/oe,Ot=xt.x-fe/_e,Yt=xt.y+$t/_e,T=((Ot-vt)*fe-(Yt-Ee)*$t)/(Gt*fe-se*$t);At=vt+Gt*T-ot.x,Ct=Ee+se*T-ot.y;let v=At*At+Ct*Ct;if(v<=2)return new gt(At,Ct);kt=Math.sqrt(v/2)}else{let oe=!1;Gt>Number.EPSILON?$t>Number.EPSILON&&(oe=!0):Gt<-Number.EPSILON?$t<-Number.EPSILON&&(oe=!0):Math.sign(se)===Math.sign(fe)&&(oe=!0),oe?(At=-se,Ct=Gt,kt=Math.sqrt(L)):(At=Gt,Ct=se,kt=Math.sqrt(L/2))}return new gt(At/kt,Ct/kt)}let $=[];for(let ot=0,bt=q.length,xt=bt-1,At=ot+1;ot<bt;ot++,xt++,At++)xt===bt&&(xt=0),At===bt&&(At=0),$[ot]=at(q[ot],q[xt],q[At]);let lt=[],Et,Rt=$.concat();for(let ot=0,bt=k;ot<bt;ot++){let xt=O[ot];Et=[];for(let At=0,Ct=xt.length,kt=Ct-1,Gt=At+1;At<Ct;At++,kt++,Gt++)kt===Ct&&(kt=0),Gt===Ct&&(Gt=0),Et[At]=at(xt[At],xt[kt],xt[Gt]);lt.push(Et),Rt=Rt.concat(Et)}let ee;if(m===0)ee=Vi.triangulateShape(q,O);else{let ot=[],bt=[];for(let xt=0;xt<m;xt++){let At=xt/m,Ct=d*Math.cos(At*Math.PI/2),kt=p*Math.sin(At*Math.PI/2)+_;for(let Gt=0,se=q.length;Gt<se;Gt++){let $t=tt(q[Gt],$[Gt],kt);Ft($t.x,$t.y,-Ct),At===0&&ot.push($t)}for(let Gt=0,se=k;Gt<se;Gt++){let $t=O[Gt];Et=lt[Gt];let fe=[];for(let L=0,Ie=$t.length;L<Ie;L++){let oe=tt($t[L],Et[L],kt);Ft(oe.x,oe.y,-Ct),At===0&&fe.push(oe)}At===0&&bt.push(fe)}}ee=Vi.triangulateShape(ot,bt)}let et=ee.length,Tt=p+_;for(let ot=0;ot<Y;ot++){let bt=f?tt(I[ot],Rt[ot],Tt):I[ot];y?(g.copy(D.normals[0]).multiplyScalar(bt.x),w.copy(D.binormals[0]).multiplyScalar(bt.y),S.copy(E[0]).add(g).add(w),Ft(S.x,S.y,S.z)):Ft(bt.x,bt.y,0)}for(let ot=1;ot<=h;ot++)for(let bt=0;bt<Y;bt++){let xt=f?tt(I[bt],Rt[bt],Tt):I[bt];y?(g.copy(D.normals[ot]).multiplyScalar(xt.x),w.copy(D.binormals[ot]).multiplyScalar(xt.y),S.copy(E[ot]).add(g).add(w),Ft(S.x,S.y,S.z)):Ft(xt.x,xt.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){let bt=ot/m,xt=d*Math.cos(bt*Math.PI/2),At=p*Math.sin(bt*Math.PI/2)+_;for(let Ct=0,kt=q.length;Ct<kt;Ct++){let Gt=tt(q[Ct],$[Ct],At);Ft(Gt.x,Gt.y,u+xt)}for(let Ct=0,kt=O.length;Ct<kt;Ct++){let Gt=O[Ct];Et=lt[Ct];for(let se=0,$t=Gt.length;se<$t;se++){let fe=tt(Gt[se],Et[se],At);y?Ft(fe.x,fe.y+E[h-1].y,E[h-1].x+xt):Ft(fe.x,fe.y,u+xt)}}}Bt(),Xt();function Bt(){let ot=s.length/3;if(f){let bt=0,xt=Y*bt;for(let At=0;At<et;At++){let Ct=ee[At];be(Ct[2]+xt,Ct[1]+xt,Ct[0]+xt)}bt=h+m*2,xt=Y*bt;for(let At=0;At<et;At++){let Ct=ee[At];be(Ct[0]+xt,Ct[1]+xt,Ct[2]+xt)}}else{for(let bt=0;bt<et;bt++){let xt=ee[bt];be(xt[2],xt[1],xt[0])}for(let bt=0;bt<et;bt++){let xt=ee[bt];be(xt[0]+Y*h,xt[1]+Y*h,xt[2]+Y*h)}}n.addGroup(ot,s.length/3-ot,0)}function Xt(){let ot=s.length/3,bt=0;wt(q,bt),bt+=q.length;for(let xt=0,At=O.length;xt<At;xt++){let Ct=O[xt];wt(Ct,bt),bt+=Ct.length}n.addGroup(ot,s.length/3-ot,1)}function wt(ot,bt){let xt=ot.length;for(;--xt>=0;){let At=xt,Ct=xt-1;Ct<0&&(Ct=ot.length-1);for(let kt=0,Gt=h+m*2;kt<Gt;kt++){let se=Y*kt,$t=Y*(kt+1),fe=bt+At+se,L=bt+Ct+se,Ie=bt+Ct+$t,oe=bt+At+$t;qt(fe,L,Ie,oe)}}}function Ft(ot,bt,xt){l.push(ot),l.push(bt),l.push(xt)}function be(ot,bt,xt){jt(ot),jt(bt),jt(xt);let At=s.length/3,Ct=x.generateTopUV(n,s,At-3,At-2,At-1);ce(Ct[0]),ce(Ct[1]),ce(Ct[2])}function qt(ot,bt,xt,At){jt(ot),jt(bt),jt(At),jt(bt),jt(xt),jt(At);let Ct=s.length/3,kt=x.generateSideWallUV(n,s,Ct-6,Ct-3,Ct-2,Ct-1);ce(kt[0]),ce(kt[1]),ce(kt[3]),ce(kt[1]),ce(kt[2]),ce(kt[3])}function jt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ce(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new kl[s.type]().fromJSON(s)),new i(n,t.options)}},Jf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],A=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-u),new gt(f,1-p),new gt(_,1-A)]:[new gt(a,1-l),new gt(h,1-u),new gt(d,1-p),new gt(m,1-A)]}};function Zf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qn=class i extends Yo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Cr=class i extends Ne{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=pe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,f=new gt,d=new U,p=new U,_=new U,m=0,A=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,A=t[x+1].y-t[x].y,d.x=A*1,d.y=-m,d.z=A*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,A=t[x+1].y-t[x].y,d.x=A*1,d.y=-m,d.z=A*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let x=0;x<=e;x++){let E=n+x*h*s,y=Math.sin(E),D=Math.cos(E);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*D,o.push(u.x,u.y,u.z),f.x=x/e,f.y=w/(t.length-1),a.push(f.x,f.y);let g=l[3*w+0]*y,S=l[3*w+1],P=l[3*w+0]*D;c.push(g,S,P)}}for(let x=0;x<e;x++)for(let E=0;E<t.length-1;E++){let y=E+x*t.length,D=y,w=y+t.length,g=y+t.length+1,S=y+1;r.push(D,w,S),r.push(g,S,w)}this.setIndex(r),this.setAttribute("position",new Me(o,3)),this.setAttribute("uv",new Me(a,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var rn=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],_=[],m=[];for(let A=0;A<h;A++){let x=A*f-o;for(let E=0;E<c;E++){let y=E*u-r;p.push(y,-x,0),_.push(0,0,1),m.push(E/a),m.push(1-A/l)}}for(let A=0;A<l;A++)for(let x=0;x<a;x++){let E=x+c*A,y=x+c*(A+1),D=x+1+c*(A+1),w=x+1+c*A;d.push(E,y,w),d.push(y,D,w)}this.setIndex(d),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var mn=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],_=[],m=[];for(let A=0;A<=n;A++){let x=[],E=A/n,y=o+E*a,D=t*Math.cos(y),w=Math.sqrt(t*t-D*D),g=0;A===0&&o===0?g=.5/e:A===n&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let P=S/e,I=s+P*r;u.x=-w*Math.cos(I),u.y=D,u.z=w*Math.sin(I),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(P+g,1-E),x.push(c++)}h.push(x)}for(let A=0;A<n;A++)for(let x=0;x<e;x++){let E=h[A][x+1],y=h[A][x],D=h[A+1][x],w=h[A+1][x+1];(A!==0||o>0)&&d.push(E,y,w),(A!==n-1||l<Math.PI)&&d.push(y,D,w)}this.setIndex(d),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tr=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let A=0;A<=s;A++){let x=A/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(A/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let A=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(A,x,y),l.push(x,E,y)}this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ph(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ph(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function ph(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var fu={clone:es,merge:on},$f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ta=class extends Jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},We=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bi=class extends We{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ir=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=da,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ea=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},na=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ia=class extends Ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ol:r=t,a=2*e-n;break;case Gl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:o=t,l=2*n-e;break;case Gl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,A=-f*m+2*f*_-f*p,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,E=(-1-d)*m+(1.5+d)*_+.5*p,y=d*m-d*_;for(let D=0;D!==a;++D)r[D]=A*o[h+D]+x*o[c+D]+E*o[l+D]+y*o[u+D];return r}},sa=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ra=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oa=class extends Ei{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],A=d*f+p*2,x=u[A],E=u[A+1],y=t*f+p*2,D=h[y],w=h[y+1],g=nd(n,e,x,D,s);r[p]=du(g,_,E,w,m)}return r}};function du(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ed(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nd(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=du(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ed(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Eo(t.settings)&&(n.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Do:e=this.InterpolantFactoryMethodSmooth;break;case Nl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Eo(this.settings)&&(mh(this.settings.inTangents,t),mh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Eo(this.settings)&&(Ah(this.settings.inTangents,t),Ah(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ah(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=ko;var Ci=class extends An{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=lr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="color";var la=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};la.prototype.ValueTypeName="number";var ca=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Dr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends An{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=lr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};ha.prototype.ValueTypeName="vector";var Bo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(gh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!gh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ua=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pu=new ua,Rr=class{constructor(t){this.manager=t!==void 0?t:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=new WeakMap,Br=class extends Rr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=xs.get(o);u===void 0&&(u=[],xs.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=bs("img");function l(){h(),e&&e(this);let u=xs.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}xs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Bo.remove(`image:${t}`);let f=xs.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Fs=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ki=class extends Fs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ul=new we,xh=new U,_h=new U,Pr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(xh),_h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_h),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ul,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Co=new U,To=new Vn,Gn=new U,Lr=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Co,To,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,To,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Co,To,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,To,Gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new U,vh=new gt,Mh=new gt,qe=class extends Lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,vh,Mh),e.subVectors(Mh,vh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ll*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ql=class extends Pr{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}},Ii=class extends Fs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ql}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ur=class extends Lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wl=class extends Pr{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends Fs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _s=-90,vs=1,Os=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(_s,vs,t,e);s.layers=this.layers,this.add(s);let r=new qe(_s,vs,t,e);r.layers=this.layers,this.add(r);let o=new qe(_s,vs,t,e);o.layers=this.layers,this.add(o);let a=new qe(_s,vs,t,e);a.layers=this.layers,this.add(a);let l=new qe(_s,vs,t,e);l.layers=this.layers,this.add(l);let c=new qe(_s,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fa=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mc="\\[\\]\\.:\\/",id=new RegExp("["+Mc+"]","g"),yc="[^"+Mc+"]",sd="[^"+Mc.replace("\\.","")+"]",rd=/((?:WC+[\/:])*)/.source.replace("WC",yc),od=/(WCOD+)?/.source.replace("WCOD",sd),ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),cd=new RegExp("^"+rd+od+ad+ld+"$"),hd=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"],Xl=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(id,"")}static parseTrackName(t){let e=cd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(n)||Io.includes(e.objectIndex)||Io.includes(s)||Io.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Xl;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pg=new Float32Array(1);var Yl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function wc(i,t,e,n){let s=ud(n);switch(e){case fc:return i*t;case xa:return i*t/s.components*s.byteLength;case _a:return i*t/s.components*s.byteLength;case Bi:return i*t*2/s.components*s.byteLength;case va:return i*t*2/s.components*s.byteLength;case dc:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case Ma:return i*t*4/s.components*s.byteLength;case Or:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kr:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case ba:return Math.max(i,16)*Math.max(t,8)/4;case ya:case Sa:return Math.max(i,8)*Math.max(t,8)/2;case Ea:case Ca:case Ia:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Hr:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xa:case Ya:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qa:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vr:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ud(i){switch(i){case hn:case lc:return{byteLength:1,components:1};case zs:case cc:case Un:return{byteLength:2,components:1};case Aa:case ga:return{byteLength:2,components:4};case Ln:case ma:case cn:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gd(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sd=`#ifdef USE_AOMAP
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
#endif`,bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ed=`#ifdef USE_BATCHING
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
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rd=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zd=`#define PI 3.141592653589793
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
} // validated`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cp=`#ifdef USE_ANISOTROPY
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
#endif`,hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`uniform sampler2D dfgLUT;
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
}`,Ap=`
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_p=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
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
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kp=`#ifdef USE_NORMALMAP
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
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform float backgroundBlurriness;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,Gm=`#define PHONG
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
}`,km=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Qm=`#define TOON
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,qm=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:xd,alphahash_pars_fragment:_d,alphamap_fragment:vd,alphamap_pars_fragment:Md,alphatest_fragment:yd,alphatest_pars_fragment:wd,aomap_fragment:Sd,aomap_pars_fragment:bd,batching_pars_vertex:Ed,batching_vertex:Cd,begin_vertex:Td,beginnormal_vertex:Id,bsdfs:Dd,iridescence_fragment:Rd,bumpmap_pars_fragment:Bd,clipping_planes_fragment:Pd,clipping_planes_pars_fragment:Ld,clipping_planes_pars_vertex:Ud,clipping_planes_vertex:Nd,color_fragment:Fd,color_pars_fragment:Od,color_pars_vertex:Gd,color_vertex:kd,common:zd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Vd,displacementmap_vertex:Qd,emissivemap_fragment:Wd,emissivemap_pars_fragment:Xd,colorspace_fragment:Yd,colorspace_pars_fragment:Kd,envmap_fragment:qd,envmap_common_pars_fragment:Jd,envmap_pars_fragment:Zd,envmap_pars_vertex:jd,envmap_physical_pars_fragment:cp,envmap_vertex:$d,fog_vertex:tp,fog_pars_vertex:ep,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_pars_fragment:rp,lights_lambert_fragment:op,lights_lambert_pars_fragment:ap,lights_pars_begin:lp,lights_toon_fragment:hp,lights_toon_pars_fragment:up,lights_phong_fragment:fp,lights_phong_pars_fragment:dp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:Ap,lights_fragment_maps:gp,lights_fragment_end:xp,lightprobes_pars_fragment:_p,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:yp,logdepthbuf_vertex:wp,map_fragment:Sp,map_pars_fragment:bp,map_particle_fragment:Ep,map_particle_pars_fragment:Cp,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Dp,morphcolor_vertex:Rp,morphnormal_vertex:Bp,morphtarget_pars_vertex:Pp,morphtarget_vertex:Lp,normal_fragment_begin:Up,normal_fragment_maps:Np,normal_pars_fragment:Fp,normal_pars_vertex:Op,normal_vertex:Gp,normalmap_pars_fragment:kp,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Qp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:Yp,project_vertex:Kp,dithering_fragment:qp,dithering_pars_fragment:Jp,roughnessmap_fragment:Zp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:fm,uv_pars_fragment:dm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:Am,background_vert:gm,background_frag:xm,backgroundCube_vert:_m,backgroundCube_frag:vm,cube_vert:Mm,cube_frag:ym,depth_vert:wm,depth_frag:Sm,distance_vert:bm,distance_frag:Em,equirect_vert:Cm,equirect_frag:Tm,linedashed_vert:Im,linedashed_frag:Dm,meshbasic_vert:Rm,meshbasic_frag:Bm,meshlambert_vert:Pm,meshlambert_frag:Lm,meshmatcap_vert:Um,meshmatcap_frag:Nm,meshnormal_vert:Fm,meshnormal_frag:Om,meshphong_vert:Gm,meshphong_frag:km,meshphysical_vert:zm,meshphysical_frag:Hm,meshtoon_vert:Vm,meshtoon_frag:Qm,points_vert:Wm,points_frag:Xm,shadow_vert:Ym,shadow_frag:Km,sprite_vert:qm,sprite_frag:Jm},Yr=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Ji});r.uniforms.tEquirect.value=e;let o=new Se(s,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=ln),new Os(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Se(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ui||t.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function il(i,t,e){return new Yr(i,{minFilter:$i,generateMipmaps:t,type:Un,colorSpace:cr,depthBuffer:e})}function Ws(i,t,e){return new Jn({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:tn,blending:Ji,depthTest:!1,depthWrite:!1})}function mu(i){return Ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(i){return Ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zm=256,gu=256,jm=512,Ec=class{constructor(t){this._cubeMapGenerator=new nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ja(6/r),16),Zm),a=Math.min(2*o,gu),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=il(o,!1,!1),n.texture.minFilter=ln);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$m());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ui||t.mapping===Ri?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ja(s),gu),jm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $m(){return Ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ti={basic:{uniforms:on([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:on([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:on([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:on([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:on([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:on([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:on([Pt.points,Pt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:on([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:on([Pt.common,Pt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:on([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:on([Pt.sprite,Pt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:on([Pt.common,Pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:on([Pt.lights,Pt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};ti.physical={uniforms:on([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var tl={r:0,b:0,g:0},tA=new we,Fu=new re;Fu.set(-1,0,0,0,1,0,0,0,1);function eA(i,t,e,n,s,r){let o=new ne(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function _(D){let w=D.isScene===!0?D.background:null;if(w&&w.isTexture){let g=w.mapping;(g===ui||g===Ri||g===Nr||g===Fr)&&D.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(D):w=t.get(w)}return w}function m(D){let w=D.background,g=d.get(D);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(D,g));let S=D.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==S){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Ec(i)),g.renderTarget=p.fromTexture(w,S,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function A(D){let w=!1,g=_(D);g===null?E(o,a):g&&g.isColor&&(E(g,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(D,w){let g=_(w);g&&g.isCubeTexture?(c===void 0&&(c=new Se(new Ze(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:es(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tA.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fu),c.material.toneMapped=xe.getTransfer(g.colorSpace)!==Ce,(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Se(new rn(2,2),new Jn({name:"BackgroundMaterial",uniforms:es(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=xe.getTransfer(g.colorSpace)!==Ce,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function E(D,w){D.getRGB(tl,vc(i)),e.buffers.color.setClear(tl.r,tl.g,tl.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(D,w=1){o.set(D),a=w,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,E(o,a)},render:A,addToRenderList:x,dispose:y}}function nA(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(O,z,G,k,q){let tt=!1,Y=u(O,k,G,z);r!==Y&&(r=Y,c(r.object)),tt=d(O,k,G,q),tt&&p(O,k,G,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,y(O,z,G,k),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,z,G,k){let q=k.wireframe===!0,tt=n[z.id];tt===void 0&&(tt={},n[z.id]=tt);let Y=O.isInstancedMesh===!0?O.id:0,at=tt[Y];at===void 0&&(at={},tt[Y]=at);let $=at[G.id];$===void 0&&($={},at[G.id]=$);let lt=$[q];return lt===void 0&&(lt=f(l()),$[q]=lt),lt}function f(O){let z=[],G=[],k=[];for(let q=0;q<e;q++)z[q]=0,G[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:G,attributeDivisors:k,object:O,attributes:{},index:null}}function d(O,z,G,k){let q=r.attributes,tt=z.attributes,Y=0,at=G.getAttributes();for(let $ in at)if(at[$].location>=0){let Et=q[$],Rt=tt[$];if(Rt===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(Rt=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(Rt=O.instanceColor)),Et===void 0||Et.attribute!==Rt||Rt&&Et.data!==Rt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==k}function p(O,z,G,k){let q={},tt=z.attributes,Y=0,at=G.getAttributes();for(let $ in at)if(at[$].location>=0){let Et=tt[$];Et===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(Et=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(Et=O.instanceColor));let Rt={};Rt.attribute=Et,Et&&Et.data&&(Rt.data=Et.data),q[$]=Rt,Y++}r.attributes=q,r.attributesNum=Y,r.index=k}function _(){let O=r.newAttributes;for(let z=0,G=O.length;z<G;z++)O[z]=0}function m(O){A(O,0)}function A(O,z){let G=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;G[O]=1,k[O]===0&&(i.enableVertexAttribArray(O),k[O]=1),q[O]!==z&&(i.vertexAttribDivisor(O,z),q[O]=z)}function x(){let O=r.newAttributes,z=r.enabledAttributes;for(let G=0,k=z.length;G<k;G++)z[G]!==O[G]&&(i.disableVertexAttribArray(G),z[G]=0)}function E(O,z,G,k,q,tt,Y){Y===!0?i.vertexAttribIPointer(O,z,G,q,tt):i.vertexAttribPointer(O,z,G,k,q,tt)}function y(O,z,G,k){_();let q=k.attributes,tt=G.getAttributes(),Y=z.defaultAttributeValues;for(let at in tt){let $=tt[at];if($.location>=0){let lt=q[at];if(lt===void 0&&(at==="instanceMatrix"&&O.instanceMatrix&&(lt=O.instanceMatrix),at==="instanceColor"&&O.instanceColor&&(lt=O.instanceColor)),lt!==void 0){let Et=lt.normalized,Rt=lt.itemSize,ee=t.get(lt);if(ee===void 0)continue;let et=ee.buffer,Tt=ee.type,Bt=ee.bytesPerElement,Xt=Tt===i.INT||Tt===i.UNSIGNED_INT||lt.gpuType===ma;if(lt.isInterleavedBufferAttribute){let wt=lt.data,Ft=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,be=lt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let qt=0;qt<$.locationSize;qt++)A($.location+qt,wt.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let qt=0;qt<$.locationSize;qt++)m($.location+qt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let qt=0;qt<$.locationSize;qt++)E($.location+qt,Rt/$.locationSize,Tt,Et,Ft*Bt,(be+Rt/$.locationSize*qt)*Bt,Xt)}else{if(lt.isInstancedBufferAttribute){for(let wt=0;wt<$.locationSize;wt++)A($.location+wt,lt.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let wt=0;wt<$.locationSize;wt++)m($.location+wt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let wt=0;wt<$.locationSize;wt++)E($.location+wt,Rt/$.locationSize,Tt,Et,Rt*Bt,Rt/$.locationSize*wt*Bt,Xt)}}else if(Y!==void 0){let Et=Y[at];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv($.location,Et);break;case 3:i.vertexAttrib3fv($.location,Et);break;case 4:i.vertexAttrib4fv($.location,Et);break;default:i.vertexAttrib1fv($.location,Et)}}}}x()}function D(){P();for(let O in n){let z=n[O];for(let G in z){let k=z[G];for(let q in k){let tt=k[q];for(let Y in tt)h(tt[Y].object),delete tt[Y];delete k[q]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let z=n[O.id];for(let G in z){let k=z[G];for(let q in k){let tt=k[q];for(let Y in tt)h(tt[Y].object),delete tt[Y];delete k[q]}}delete n[O.id]}function g(O){for(let z in n){let G=n[z];for(let k in G){let q=G[k];if(q[O.id]===void 0)continue;let tt=q[O.id];for(let Y in tt)h(tt[Y].object),delete tt[Y];delete q[O.id]}}}function S(O){for(let z in n){let G=n[z],k=O.isInstancedMesh===!0?O.id:0,q=G[k];if(q!==void 0){for(let tt in q){let Y=q[tt];for(let at in Y)h(Y[at].object),delete Y[at];delete q[tt]}delete G[k],Object.keys(G).length===0&&delete n[z]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function iA(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sA(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Nn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==hn&&g!==cn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),A=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:A,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:y,maxSamples:D,samples:w}}function rA(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Bn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,A=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,E=x*4,y=A.clippingState||null;l.value=y,y=h(p,f,E,d);for(let D=0;D!==E;++D)y[D]=e[D];A.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let A=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<A)&&(m=new Float32Array(A));for(let E=0,y=d;E!==_;++E,y+=4)o.copy(u[E]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var xu=256,oA=3,aA=20,Ou=256,Gu=16,lA=3,cA=new U,hA=new ne,Vs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=cA}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(hA));let m=new Os(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xu,ja(t))}_fromTexture(t,e){t.mapping===ui||t.mapping===Ri?this._setSize(t.image.length===0?xu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=il(t,!1,!1),n=Math.log2(t)-oA;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uA(),this._integrationMaterial=fA());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-lA)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ou*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function uA(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ou}u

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
	`)}function fA(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gu}},`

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
	`)}function dA(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aA}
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
	`)}function pA(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Nr||d===Fr)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Yr(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Nr||d===Fr,_=d===ui||d===Ri;if(p||_){let m=e.get(f),A=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==A)return n===null&&(n=new Vs(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Vs(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Nr?f.mapping=ui:d===Fr&&(f.mapping=Ri),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function mA(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yn("WebGLRenderer: "+n+" extension not supported."),s}}}function AA(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,A=0;if(m===void 0)return;let x=_!==null?_.count:m.count-1,E=m.count>=65535?Rs:Ds,y=new E(Math.ceil(x/3)*6,1),D=y.array;if(_!==null){let g=_.array;A=_.version;for(let S=0,P=0;S<x;S+=3){let I=g[S+0],O=g[S+1],z=g[S+2];D[P++]=I,D[P++]=O,D[P++]=O,D[P++]=z,D[P++]=z,D[P++]=I}}else{A=m.version;for(let g=0,S=0;g<x;g+=3){let P=g+0,I=g+1,O=g+2;D[S++]=P,D[S++]=I,D[S++]=I,D[S++]=O,D[S++]=O,D[S++]=P}}y.version=A;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function gA(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xA(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _A(i,t,e){let n=new WeakMap,s=new De;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let y=a.attributes.position.count*E,D=1;y>t.maxTextureSize&&(D=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*D*4*u),g=new fr(w,y,D,u);g.type=cn,g.needsUpdate=!0;let S=E*4;for(let I=0;I<u;I++){let O=m[I],z=A[I],G=x[I],k=y*D*4*I;for(let q=0;q<O.count;q++){let tt=q*S;d===!0&&(s.fromBufferAttribute(O,q),w[k+tt+0]=s.x,w[k+tt+1]=s.y,w[k+tt+2]=s.z,w[k+tt+3]=0),p===!0&&(s.fromBufferAttribute(z,q),w[k+tt+4]=s.x,w[k+tt+5]=s.y,w[k+tt+6]=s.z,w[k+tt+7]=0),_===!0&&(s.fromBufferAttribute(G,q),w[k+tt+8]=s.x,w[k+tt+9]=s.y,w[k+tt+10]=s.z,w[k+tt+11]=G.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new gt(y,D)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vA(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var MA={[tc]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[ji]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function yA(i,t,e,n,s,r){let o=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ne;h.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Me([0,2,0,0,2,0],2));let u=new ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Se(h,u),d=new Ur(-1,1,1,-1,0,1),p=null,_=null,m=!1,A,x=null,E=[],y=!1,D=performance.now();this.setSize=function(w,g){o.setSize(w,g),a!==null&&a.setSize(w,g),l!==null&&l.setSize(w,g);for(let S=0;S<E.length;S++){let P=E[S];P.setSize&&P.setSize(w,g)}},this.setEffects=function(w){E=w,y=E.length>0&&E[0].isRenderPass===!0;let g=o.width,S=o.height;E.length>0&&a===null&&(a=new dn(g,S,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new dn(g,S,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new ci(g,S),r===!0&&(c.format=jn,c.type=ts)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<E.length;I++){let O=E[I];O.setSize&&O.setSize(g,S),P&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,g){if(m||w.toneMapping===Zn&&E.length===0)return!1;if(x=g,g!==null){let S=g.width,P=g.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return y===!1&&w.setRenderTarget(o),A=w.toneMapping,w.toneMapping=Zn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=A,m=!0;let g=performance.now(),S=(g-D)/1e3;D=g;let P=o,I=a;for(let O=0;O<E.length;O++){let z=E[O];z.enabled!==!1&&(z.render(w,I,P,S),z.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},xe.getTransfer(p)===Ce&&(u.defines.SRGB_TRANSFER="");let O=MA[_];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(x),w.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ku=new $e,zu=new ci(1,1),Hu=new gr(1),Vu=new fr,Qu=new Qo,Wu=new Ar,_u=[],vu=[],Mu=new Float32Array(16),yu=new Float32Array(9),wu=new Float32Array(4);function Xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sl(i,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function SA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function bA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function EA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function CA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Ye(e,n)}}function TA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),Ye(e,n)}}function IA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),Ye(e,n)}}function DA(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function RA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function BA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function PA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function LA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function UA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function NA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function FA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function rl(i){return i.version===0&&(i.compareFunction=Ac,i.needsUpdate=!0),i}function OA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(zu):r=ku,e.setTexture2D(t||r,s)}function GA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qu,s)}function kA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(Hu):r=Wu,e.setTextureCube(t||r,s)}function zA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vu,s)}function HA(i){switch(i){case 5126:return wA;case 35664:return SA;case 35665:return bA;case 35666:return EA;case 35674:return CA;case 35675:return TA;case 35676:return IA;case 5124:case 35670:return DA;case 35667:case 35671:return RA;case 35668:case 35672:return BA;case 35669:case 35673:return PA;case 5125:return LA;case 36294:return UA;case 36295:return NA;case 36296:return FA;case 35678:case 36198:case 36298:case 36306:case 35682:return OA;case 35679:case 36299:case 36307:return GA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return zA}}function VA(i,t){i.uniform1fv(this.addr,t)}function QA(i,t){let e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function WA(i,t){let e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function XA(i,t){let e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function YA(i,t){let e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function KA(i,t){let e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qA(i,t){let e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function JA(i,t){i.uniform1iv(this.addr,t)}function ZA(i,t){i.uniform2iv(this.addr,t)}function jA(i,t){i.uniform3iv(this.addr,t)}function $A(i,t){i.uniform4iv(this.addr,t)}function t0(i,t){i.uniform1uiv(this.addr,t)}function e0(i,t){i.uniform2uiv(this.addr,t)}function n0(i,t){i.uniform3uiv(this.addr,t)}function i0(i,t){i.uniform4uiv(this.addr,t)}function s0(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=rl(zu):o=ku;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function r0(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qu,r[o])}function o0(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=rl(Hu):o=Wu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function a0(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vu,r[o])}function l0(i){switch(i){case 5126:return VA;case 35664:return QA;case 35665:return WA;case 35666:return XA;case 35674:return YA;case 35675:return KA;case 35676:return qA;case 5124:case 35670:return JA;case 35667:case 35671:return ZA;case 35668:case 35672:return jA;case 35669:case 35673:return $A;case 5125:return t0;case 36294:return e0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return a0}}var Cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=HA(e.type)}},Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l0(e.type)}},Ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Su(i,t){i.seq.push(t),i.map[t.id]=t}function c0(i,t,e){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),o=Sc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Su(e,c===void 0?new Cc(a,i,t):new Tc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ic(a),Su(e,u)),e=u}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);c0(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function bu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var h0=37297,u0=0;function f0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Eu=new re;function d0(i){xe._getMatrix(Eu,xe.workingColorSpace,i);let t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case hr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+f0(i.getShaderSource(t),a)}else return r}function p0(i,t){let e=d0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m0={[tc]:"Linear",[ec]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[rc]:"AgX",[ji]:"Neutral",[sc]:"Custom"};function A0(i,t){let e=m0[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new U;function g0(){xe.getLuminanceCoefficients(el);let i=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function _0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xr(i){return i!==""}function Tu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(i){return i.replace(M0,y0)}function y0(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dc(e)}var w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(w0,S0)}function S0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var b0={[hi]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function E0(i){return b0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C0={[Ri]:"ENVMAP_MODE_REFRACTION"};function T0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":C0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I0={[da]:"ENVMAP_BLENDING_MULTIPLY",[Vh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};function D0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":I0[i.combine]||"ENVMAP_BLENDING_NONE"}function R0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=E0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=T0(e),u=D0(e),f=x0(e),d=_0(r),p=s.createProgram(),_,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xr).join(`
`),m.length>0&&(m+=`
`)):(_=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),m=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?me.tonemapping_pars_fragment:"",e.toneMapping!==Zn?A0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,p0("linearToOutputTexel",e.outputColorSpace),g0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=Dc(o),o=Tu(o,e),o=Iu(o,e),a=Dc(a),a=Tu(a,e),a=Iu(a,e),o=Du(o),a=Du(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=A+_+o,E=A+m+a,y=bu(s,s.VERTEX_SHADER,x),D=bu(s,s.FRAGMENT_SHADER,E);s.attachShader(p,y),s.attachShader(p,D),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",G=s.getShaderInfoLog(D)||"",k=O.trim(),q=z.trim(),tt=G.trim(),Y=!0,at=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,D);else{let $=Cu(s,y,"vertex"),lt=Cu(s,D,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+$+`
`+lt)}else k!==""?ie("WebGLProgram: Program Info Log:",k):(q===""||tt==="")&&(at=!1);at&&(I.diagnostics={runnable:Y,programLog:k,vertexShader:{log:q,prefix:_},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(y),s.deleteShader(D),g=new Hs(s,p),S=v0(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,h0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=D,this}var B0=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bc(t),e.set(t,n)),n}},Bc=class{constructor(t){this.id=B0++,this.code=t,this.usedTimes=0}};function P0(i){return i===Bi||i===Hr||i===Vr}function L0(i,t,e,n,s,r){let o=new dr,a=new Rc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,S,P,I,O,z){let G=I.fog,k=O.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,tt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Y=t.get(g.envMap||q,tt),at=f[g.type],$=n.precision;g.precision!==null&&($=n.getMaxPrecision(g.precision),$!==g.precision&&ie("WebGLProgram.getParameters:",g.precision,"not supported, using",$,"instead."));let lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Et=lt!==void 0?lt.length:0,Rt=0;k.morphAttributes.position!==void 0&&(Rt=1),k.morphAttributes.normal!==void 0&&(Rt=2),k.morphAttributes.color!==void 0&&(Rt=3);let ee,et,Tt,Bt;if(at){let J=ti[at];ee=J.vertexShader,et=J.fragmentShader}else{ee=g.vertexShader,et=g.fragmentShader;let J=a.getVertexShaderStage(g),_t=a.getFragmentShaderStage(g);a.update(g,J,_t),Tt=J.id,Bt=_t.id}let Xt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,be=O.isBatchedMesh===!0,qt=!!g.map,jt=!!g.matcap,ce=!!Y,ot=ce&&Y.isPMREMTexture===!0,bt=!!g.aoMap,xt=!!g.lightMap,At=!!g.bumpMap&&g.wireframe===!1,Ct=!!g.normalMap,kt=!!g.displacementMap,Gt=!!g.emissiveMap,se=!!g.metalnessMap,$t=!!g.roughnessMap,fe=g.anisotropy>0,L=g.clearcoat>0,Ie=g.diffuseRoughness>0,oe=g.dispersion>0,_e=g.retroreflectivity>0,vt=g.iridescence>0,Ee=g.sheen>0,Ot=g.transmission>0,Yt=fe&&!!g.anisotropyMap,T=L&&!!g.clearcoatMap,v=L&&!!g.clearcoatNormalMap,V=L&&!!g.clearcoatRoughnessMap,ct=Ie&&!!g.diffuseRoughnessMap,rt=vt&&!!g.iridescenceMap,Mt=vt&&!!g.iridescenceThicknessMap,yt=Ee&&!!g.sheenColorMap,it=Ee&&!!g.sheenRoughnessMap,nt=!!g.specularMap,St=!!g.specularColorMap,Lt=!!g.specularIntensityMap,R=Ot&&!!g.transmissionMap,j=Ot&&!!g.thicknessMap,ft=!!g.gradientMap,mt=!!g.alphaMap,C=g.alphaTest>0,X=!!g.alphaHash,H=!!g.extensions,N=Zn;g.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(N=i.toneMapping);let ut=ot?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,st={shaderID:at,shaderType:g.type,shaderName:g.name,vertexShader:ee,fragmentShader:et,defines:g.defines,customVertexShaderID:Tt,customFragmentShaderID:Bt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:$,batching:be,batchingColor:be&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,outputColorSpace:Xt===null?i.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:qt,matcap:jt,envMap:ce,envMapMode:ce&&Y.mapping,envMapPMREM:ot,envMapMaxLod:ot?ut.length-1:null,envMapSize:ot?ut[0].width:null,aoMap:bt,lightMap:xt,bumpMap:At,normalMap:Ct,displacementMap:kt,emissiveMap:Gt,normalMapObjectSpace:Ct&&g.normalMapType===Yh,normalMapTangentSpace:Ct&&g.normalMapType===Qr,packedNormalMap:Ct&&g.normalMapType===Qr&&P0(g.normalMap.format),metalnessMap:se,roughnessMap:$t,anisotropy:fe,anisotropyMap:Yt,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:Ie,diffuseRoughnessMap:ct,dispersion:oe,retroreflection:_e,iridescence:vt,iridescenceMap:rt,iridescenceThicknessMap:Mt,sheen:Ee,sheenColorMap:yt,sheenRoughnessMap:it,specularMap:nt,specularColorMap:St,specularIntensityMap:Lt,transmission:Ot,transmissionMap:R,thicknessMap:j,gradientMap:ft,opaque:g.transparent===!1&&g.blending===ks&&g.alphaToCoverage===!1,alphaMap:mt,alphaTest:C,alphaHash:X,combine:g.combine,mapUv:qt&&d(g.map.channel),aoMapUv:bt&&d(g.aoMap.channel),lightMapUv:xt&&d(g.lightMap.channel),bumpMapUv:At&&d(g.bumpMap.channel),normalMapUv:Ct&&d(g.normalMap.channel),displacementMapUv:kt&&d(g.displacementMap.channel),emissiveMapUv:Gt&&d(g.emissiveMap.channel),metalnessMapUv:se&&d(g.metalnessMap.channel),roughnessMapUv:$t&&d(g.roughnessMap.channel),anisotropyMapUv:Yt&&d(g.anisotropyMap.channel),clearcoatMapUv:T&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(g.sheenRoughnessMap.channel),specularMapUv:nt&&d(g.specularMap.channel),specularColorMapUv:St&&d(g.specularColorMap.channel),specularIntensityMapUv:Lt&&d(g.specularIntensityMap.channel),transmissionMapUv:R&&d(g.transmissionMap.channel),thicknessMapUv:j&&d(g.thicknessMap.channel),alphaMapUv:mt&&d(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ct||fe),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(qt||mt),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&Ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(J=>J.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:N,decodeVideoTexture:qt&&g.map.isVideoTexture===!0&&xe.getTransfer(g.map.colorSpace)===Ce,decodeVideoTextureEmissive:Gt&&g.emissiveMap.isVideoTexture===!0&&xe.getTransfer(g.emissiveMap.colorSpace)===Ce,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===gn,flipSided:g.side===tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:H&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&g.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)S.push(P),S.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(S,g),A(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function A(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function x(g){let S=f[g.type],P;if(S){let I=ti[S];P=fu.clone(I.uniforms)}else P=g.uniforms;return P}function E(g,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new R0(i,S,g,s),c.push(P),h.set(S,P)),P}function y(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function D(g){a.remove(g)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:E,releaseProgram:y,releaseShaderCache:D,programs:c,dispose:w}}function U0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function N0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,A){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:A},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=m,x.group=A),t++,x}function l(f,d,p,_,m,A,x){x.reversedDepth===!0&&(m=-m);let E=a(f,d,p,_,m,A);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(f,d,p,_,m,A){let x=a(f,d,p,_,m,A);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||N0),n.length>1&&n.sort(d||Bu),s.length>1&&s.sort(d||Bu)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function F0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pu,i.set(n,[o])):s>=r.length?(o=new Pu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function O0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new ne};break;case"SpotLight":e={position:new U,direction:new U,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function G0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var k0=0;function z0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H0(i){let t=new O0,e=G0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new we,o=new we;function a(c){let h=0,u=0,f=0,d=0,p=0,_=0,m=0,A=0,x=0,E=0,y=0,D=0,w=0,g=0,S=0,P=0;c.sort(z0);for(let O=0,z=c.length;O<z;O++){let G=c[O],k=G.color,q=G.intensity,tt=G.distance,Y=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Bi?Y=G.shadow.map.texture:Y=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)h+=k.r*q,u+=k.g*q,f+=k.b*q;else if(G.isSunLight){let at=t.get(G);if(at.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let $=G.shadow,lt=e.get(G);lt.shadowIntensity=$.intensity,lt.shadowBias=$.bias,lt.shadowNormalBias=$.normalBias,lt.shadowRadius=$.radius,lt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=lt,n.sunShadowMap[p]=Y;let Et=$.getViewportCount();for(let Rt=0;Rt<Et;Rt++)n.sunShadowMatrix[_+Rt]=$.getMatrix(Rt),n.sunShadowCascade[_+Rt]=$._cascadeData[Rt];_+=Et,p++}n.sun[d]=at,d++}else if(G.isDirectionalLight){let at=t.get(G);if(at.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let $=G.shadow,lt=e.get(G);lt.shadowIntensity=$.intensity,lt.shadowBias=$.bias,lt.shadowNormalBias=$.normalBias,lt.shadowRadius=$.radius,lt.shadowMapSize=$.mapSize,n.directionalShadow[m]=lt,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=G.shadow.matrix,D++}n.directional[m]=at,m++}else if(G.isSpotLight){let at=t.get(G);at.position.setFromMatrixPosition(G.matrixWorld),at.color.copy(k).multiplyScalar(q),at.distance=tt,at.coneCos=Math.cos(G.angle),at.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),at.decay=G.decay,n.spot[x]=at;let $=G.shadow;if(G.map&&(n.spotLightMap[S]=G.map,S++,$.updateMatrices(G),G.castShadow&&P++),n.spotLightMatrix[x]=$.matrix,G.castShadow){let lt=e.get(G);lt.shadowIntensity=$.intensity,lt.shadowBias=$.bias,lt.shadowNormalBias=$.normalBias,lt.shadowRadius=$.radius,lt.shadowMapSize=$.mapSize,n.spotShadow[x]=lt,n.spotShadowMap[x]=Y,g++}x++}else if(G.isRectAreaLight){let at=t.get(G);at.color.copy(k).multiplyScalar(q),at.halfWidth.set(G.width*.5,0,0),at.halfHeight.set(0,G.height*.5,0),n.rectArea[E]=at,E++}else if(G.isPointLight){let at=t.get(G);if(at.color.copy(G.color).multiplyScalar(G.intensity),at.distance=G.distance,at.decay=G.decay,G.castShadow){let $=G.shadow,lt=e.get(G);lt.shadowIntensity=$.intensity,lt.shadowBias=$.bias,lt.shadowNormalBias=$.normalBias,lt.shadowRadius=$.radius,lt.shadowMapSize=$.mapSize,lt.shadowCameraNear=$.camera.near,lt.shadowCameraFar=$.camera.far,n.pointShadow[A]=lt,n.pointShadowMap[A]=Y,n.pointShadowMatrix[A]=G.shadow.matrix,w++}n.point[A]=at,A++}else if(G.isHemisphereLight){let at=t.get(G);at.skyColor.copy(G.color).multiplyScalar(q),at.groundColor.copy(G.groundColor).multiplyScalar(q),n.hemi[y]=at,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==A||I.spotLength!==x||I.rectAreaLength!==E||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==D||I.numPointShadows!==w||I.numSpotShadows!==g||I.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=E,n.point.length=A,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,I.sunLength=d,I.directionalLength=m,I.pointLength=A,I.spotLength=x,I.rectAreaLength=E,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=D,I.numPointShadows=w,I.numSpotShadows=g,I.numSpotMaps=S,n.version=k0++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,m=0,A=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let y=c[x];if(y.isSunLight){let D=n.sun[u];D.direction.setFromMatrixPosition(y.matrixWorld),D.direction.transformDirection(A),u++}else if(y.isDirectionalLight){let D=n.directional[f];D.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(A),f++}else if(y.isSpotLight){let D=n.spot[p];D.position.setFromMatrixPosition(y.matrixWorld),D.position.applyMatrix4(A),D.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(A),p++}else if(y.isRectAreaLight){let D=n.rectArea[_];D.position.setFromMatrixPosition(y.matrixWorld),D.position.applyMatrix4(A),o.identity(),r.copy(y.matrixWorld),r.premultiply(A),o.extractRotation(r),D.halfWidth.set(y.width*.5,0,0),D.halfHeight.set(0,y.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(y.matrixWorld),D.position.applyMatrix4(A),d++}else if(y.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(y.matrixWorld),D.direction.transformDirection(A),m++}}}return{setup:a,setupView:l,state:n}}function Lu(i){let t=new H0(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function V0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lu(i),t.set(s,[a])):r>=o.length?(a=new Lu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W0=`uniform sampler2D shadow_pass;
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
}`,X0=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Y0=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Uu=new we,Wr=new U,bc=new U;function K0(i,t,e){let n=new Si,s=new gt,r=new gt,o=new De,a=new ea,l=new na,c={},h=e.maxTextureSize,u={[Di]:tn,[tn]:Di,[gn]:gn},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Q0,fragmentShader:W0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Se(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hi;let A=this.type;this.render=function(w,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Sh&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hi);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ji),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=A!==this.type;G&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(q=>q.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,q=w.length;k<q;k++){let tt=w[k],Y=tt.shadow;if(Y===void 0){ie("WebGLShadowMap:",tt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let at=Y.getFrameExtents();s.multiply(at),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,Y.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=$,Y.map===null||G===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Gs){if(tt.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new dn(s.x,s.y,{format:Bi,type:Un,minFilter:ln,magFilter:ln,generateMipmaps:!1}),Y.map.texture.name=tt.name+".shadowMap",Y.map.depthTexture=new ci(s.x,s.y,cn),Y.map.depthTexture.name=tt.name+".shadowMapDepth",Y.map.depthTexture.format=zn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ue,Y.map.depthTexture.magFilter=Ue}else tt.isPointLight?(Y.map=new Yr(s.x),Y.map.depthTexture=new gr(s.x,Ln)):(Y.map=new dn(s.x,s.y),Y.map.depthTexture=new ci(s.x,s.y,Ln)),Y.map.depthTexture.name=tt.name+".shadowMap",Y.map.depthTexture.format=zn,this.type===hi?(Y.map.depthTexture.compareFunction=$?mc:pc,Y.map.depthTexture.minFilter=ln,Y.map.depthTexture.magFilter=ln):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ue,Y.map.depthTexture.magFilter=Ue);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let lt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();tt.isPointLight!==!0&&Y.updateMatrices(tt,S);let Et=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let Rt=0;Rt<lt;Rt++){let ee=Y.getCamera(Rt);if(tt.isPointLight){let et=Y.camera,Tt=Y.matrix,Bt=tt.distance||et.far;Bt!==et.far&&(et.far=Bt,et.updateProjectionMatrix()),Wr.setFromMatrixPosition(tt.matrixWorld),et.position.copy(Wr),bc.copy(et.position),bc.add(X0[Rt]),et.up.copy(Y0[Rt]),et.lookAt(bc),et.updateMatrixWorld(),Tt.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Uu.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Uu,et.coordinateSystem,et.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(Y.map),i.clear());let et=Y.getViewport(Rt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),z.viewport(o)}n=Y.getFrustum(Rt),y(g,S,ee,tt,Et,this.type)}Y.isPointLightShadow!==!0&&this.type===Gs&&x(Y,S),Y.needsUpdate=!1}A=this.type,m.needsUpdate=!1,i.setRenderTarget(P,I,O)};function x(w,g){let S=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new dn(s.x,s.y,{format:Bi,type:Un}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,S,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,S,d,_,null)}function E(w,g,S,P){let I=null,O=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)I=O;else if(I=S.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=I.uuid,G=g.uuid,k=c[z];k===void 0&&(k={},c[z]=k);let q=k[G];q===void 0&&(q=I.clone(),k[G]=q,g.addEventListener("dispose",D)),I=q}if(I.visible=g.visible,I.wireframe=g.wireframe,P===Gs?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:u[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=i.properties.get(I);z.light=S}return I}function y(w,g,S,P,I,O){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===Gs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let k=t.update(w),q=w.material;if(Array.isArray(q)){let tt=k.groups;for(let Y=0,at=tt.length;Y<at;Y++){let $=tt[Y],lt=q[$.materialIndex];if(lt&&lt.visible){let Et=E(w,lt,P,O);w.onBeforeShadow(i,w,g,S,k,Et,$),i.renderBufferDirect(S,null,k,Et,w,$),w.onAfterShadow(i,w,g,S,k,Et,$)}}}else if(q.visible){let tt=E(w,q,P,O);w.onBeforeShadow(i,w,g,S,k,tt,null),i.renderBufferDirect(S,null,k,tt,w,null),w.onAfterShadow(i,w,g,S,k,tt,null)}}let G=w.children;for(let k=0,q=G.length;k<q;k++)y(G[k],g,S,P,I,O)}function D(w){w.target.removeEventListener("dispose",D);for(let S in c){let P=c[S],I=w.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function q0(i,t){function e(){let R=!1,j=new De,ft=null,mt=new De(0,0,0,0);return{setMask:function(C){ft!==C&&!R&&(i.colorMask(C,C,C,C),ft=C)},setLocked:function(C){R=C},setClear:function(C,X,H,N,ut){ut===!0&&(C*=N,X*=N,H*=N),j.set(C,X,H,N),mt.equals(j)===!1&&(i.clearColor(C,X,H,N),mt.copy(j))},reset:function(){R=!1,ft=null,mt.set(-1,0,0,0)}}}function n(){let R=!1,j=!1,ft=null,mt=null,C=null;return{setReversed:function(X){if(j!==X){let H=t.get("EXT_clip_control");X?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),j=X;let N=C;C=null,this.setClear(N)}},getReversed:function(){return j},setTest:function(X){X?wt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(X){ft!==X&&!R&&(i.depthMask(X),ft=X)},setFunc:function(X){if(j&&(X=iu[X]),mt!==X){switch(X){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=X}},setLocked:function(X){R=X},setClear:function(X){C!==X&&(C=X,j&&(X=1-X),i.clearDepth(X))},reset:function(){R=!1,ft=null,mt=null,C=null,j=!1}}}function s(){let R=!1,j=null,ft=null,mt=null,C=null,X=null,H=null,N=null,ut=null;return{setTest:function(st){R||(st?wt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(st){j!==st&&!R&&(i.stencilMask(st),j=st)},setFunc:function(st,J,_t){(ft!==st||mt!==J||C!==_t)&&(i.stencilFunc(st,J,_t),ft=st,mt=J,C=_t)},setOp:function(st,J,_t){(X!==st||H!==J||N!==_t)&&(i.stencilOp(st,J,_t),X=st,H=J,N=_t)},setLocked:function(st){R=st},setClear:function(st){ut!==st&&(i.clearStencil(st),ut=st)},reset:function(){R=!1,j=null,ft=null,mt=null,C=null,X=null,H=null,N=null,ut=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,A=null,x=null,E=null,y=null,D=null,w=null,g=null,S=new ne(0,0,0),P=0,I=!1,O=null,z=null,G=null,k=null,q=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,at=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=at>=1):$.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=at>=2);let lt=null,Et={},Rt=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),et=new De().fromArray(Rt),Tt=new De().fromArray(ee);function Bt(R,j,ft,mt){let C=new Uint8Array(4),X=i.createTexture();i.bindTexture(R,X),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let H=0;H<ft;H++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(j+H,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return X}let Xt={};Xt[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(i.DEPTH_TEST),o.setFunc(ys),Ct(!1),kt(Kl),wt(i.CULL_FACE),xt(Ji);function wt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Ft(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function be(R,j){return R===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[R]===j?!1:(i.bindFramebuffer(R,j),f[R]=j,!0)}function qt(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),f[R]||null}function jt(R,j){let ft=p,mt=!1;if(R){ft=d.get(j),ft===void 0&&(ft=[],d.set(j,ft));let C=R.textures;if(ft.length!==C.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let X=0,H=C.length;X<H;X++)ft[X]=i.COLOR_ATTACHMENT0+X;ft.length=C.length,mt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ft)}function ce(R){return _!==R?(i.useProgram(R),_=R,!0):!1}let ot={[Zi]:i.FUNC_ADD,[Eh]:i.FUNC_SUBTRACT,[Ch]:i.FUNC_REVERSE_SUBTRACT};ot[Th]=i.MIN,ot[Ih]=i.MAX;let bt={[Dh]:i.ZERO,[Rh]:i.ONE,[Bh]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[Oh]:i.SRC_ALPHA_SATURATE,[Nh]:i.DST_COLOR,[Lh]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[$l]:i.ONE_MINUS_SRC_ALPHA,[Fh]:i.ONE_MINUS_DST_COLOR,[Uh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[zh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(R,j,ft,mt,C,X,H,N,ut,st){if(R===Ji){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(wt(i.BLEND),m=!0),R!==bh){if(R!==A||st!==I){if((x!==Zi||D!==Zi)&&(i.blendEquation(i.FUNC_ADD),x=Zi,D=Zi),st)switch(R){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",R);break}else switch(R){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",R);break}E=null,y=null,w=null,g=null,S.set(0,0,0),P=0,A=R,I=st}return}C=C||j,X=X||ft,H=H||mt,(j!==x||C!==D)&&(i.blendEquationSeparate(ot[j],ot[C]),x=j,D=C),(ft!==E||mt!==y||X!==w||H!==g)&&(i.blendFuncSeparate(bt[ft],bt[mt],bt[X],bt[H]),E=ft,y=mt,w=X,g=H),(N.equals(S)===!1||ut!==P)&&(i.blendColor(N.r,N.g,N.b,ut),S.copy(N),P=ut),A=R,I=!1}function At(R,j){R.side===gn?Ft(i.CULL_FACE):wt(i.CULL_FACE);let ft=R.side===tn;j&&(ft=!ft),Ct(ft),R.blending===ks&&R.transparent===!1?xt(Ji):xt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let mt=R.stencilWrite;a.setTest(mt),mt&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),se(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(R){O!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),O=R)}function kt(R){R!==yh?(wt(i.CULL_FACE),R!==z&&(R===Kl?i.cullFace(i.BACK):R===wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),z=R}function Gt(R){R!==G&&(Y&&i.lineWidth(R),G=R)}function se(R,j,ft){R?(wt(i.POLYGON_OFFSET_FILL),(k!==j||q!==ft)&&(k=j,q=ft,o.getReversed()&&(j=-j,ft=-ft),i.polygonOffset(j,ft))):Ft(i.POLYGON_OFFSET_FILL)}function $t(R){R?wt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function fe(R){R===void 0&&(R=i.TEXTURE0+tt-1),lt!==R&&(i.activeTexture(R),lt=R)}function L(R,j,ft){ft===void 0&&(lt===null?ft=i.TEXTURE0+tt-1:ft=lt);let mt=Et[ft];mt===void 0&&(mt={type:void 0,texture:void 0},Et[ft]=mt),(mt.type!==R||mt.texture!==j)&&(lt!==ft&&(i.activeTexture(ft),lt=ft),i.bindTexture(R,j||Xt[R]),mt.type=R,mt.texture=j)}function Ie(){let R=Et[lt];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function vt(){try{i.texSubImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function T(){try{i.texStorage2D(...arguments)}catch(R){te("WebGLState:",R)}}function v(){try{i.texStorage3D(...arguments)}catch(R){te("WebGLState:",R)}}function V(){try{i.texImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function ct(){try{i.texImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function rt(R){return u[R]!==void 0?u[R]:i.getParameter(R)}function Mt(R,j){u[R]!==j&&(i.pixelStorei(R,j),u[R]=j)}function yt(R){et.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),et.copy(R))}function it(R){Tt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Tt.copy(R))}function nt(R,j){let ft=c.get(j);ft===void 0&&(ft=new WeakMap,c.set(j,ft));let mt=ft.get(R);mt===void 0&&(mt=i.getUniformBlockIndex(j,R.name),i.uniformBlockBinding(j,mt,mt),ft.set(R,mt))}function St(R,j,ft){let C=c.get(j).get(R);l[C]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,C,ft),l[C]=ft)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},lt=null,Et={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,A=null,x=null,E=null,y=null,D=null,w=null,g=null,S=new ne(0,0,0),P=0,I=!1,O=null,z=null,G=null,k=null,q=null,et.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:wt,disable:Ft,bindFramebuffer:be,getBoundFramebuffer:qt,drawBuffers:jt,useProgram:ce,setBlending:xt,setMaterial:At,setFlipSided:Ct,setCullFace:kt,setLineWidth:Gt,setPolygonOffset:se,setScissorTest:$t,activeTexture:fe,bindTexture:L,unbindTexture:Ie,compressedTexImage2D:oe,compressedTexImage3D:_e,texImage2D:V,texImage3D:ct,pixelStorei:Mt,getParameter:rt,updateUBOMapping:nt,uniformBlockBinding:St,texStorage2D:T,texStorage3D:v,texSubImage2D:vt,texSubImage3D:Ee,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Yt,scissor:yt,viewport:it,reset:Lt}}function J0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(T=>p.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(T,v){return m?new OffscreenCanvas(T,v):bs("canvas")}function x(T,v,V){let ct=1,rt=Yt(T);if((rt.width>V||rt.height>V)&&(ct=V/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Mt=Math.floor(ct*rt.width),yt=Math.floor(ct*rt.height);f===void 0&&(f=A(Mt,yt));let it=v?A(Mt,yt):f;return it.width=Mt,it.height=yt,it.getContext("2d").drawImage(T,0,0,Mt,yt),ie("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Mt+"x"+yt+")."),it}else return"data"in T&&ie("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),T;return T}function E(T){return T.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function y(T){i.generateMipmap(T)}function D(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,V,ct,rt,Mt=!1){if(T!==null){if(i[T]!==void 0)return i[T];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let yt;ct&&(yt=t.get("EXT_texture_norm16"),yt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=v;if(v===i.RED&&(V===i.FLOAT&&(it=i.R32F),V===i.HALF_FLOAT&&(it=i.R16F),V===i.UNSIGNED_BYTE&&(it=i.R8),V===i.UNSIGNED_SHORT&&yt&&(it=yt.R16_EXT),V===i.SHORT&&yt&&(it=yt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.R8UI),V===i.UNSIGNED_SHORT&&(it=i.R16UI),V===i.UNSIGNED_INT&&(it=i.R32UI),V===i.BYTE&&(it=i.R8I),V===i.SHORT&&(it=i.R16I),V===i.INT&&(it=i.R32I)),v===i.RG&&(V===i.FLOAT&&(it=i.RG32F),V===i.HALF_FLOAT&&(it=i.RG16F),V===i.UNSIGNED_BYTE&&(it=i.RG8),V===i.UNSIGNED_SHORT&&yt&&(it=yt.RG16_EXT),V===i.SHORT&&yt&&(it=yt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RG8UI),V===i.UNSIGNED_SHORT&&(it=i.RG16UI),V===i.UNSIGNED_INT&&(it=i.RG32UI),V===i.BYTE&&(it=i.RG8I),V===i.SHORT&&(it=i.RG16I),V===i.INT&&(it=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RGB8UI),V===i.UNSIGNED_SHORT&&(it=i.RGB16UI),V===i.UNSIGNED_INT&&(it=i.RGB32UI),V===i.BYTE&&(it=i.RGB8I),V===i.SHORT&&(it=i.RGB16I),V===i.INT&&(it=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),V===i.UNSIGNED_INT&&(it=i.RGBA32UI),V===i.BYTE&&(it=i.RGBA8I),V===i.SHORT&&(it=i.RGBA16I),V===i.INT&&(it=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_SHORT&&yt&&(it=yt.RGB16_EXT),V===i.SHORT&&yt&&(it=yt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),v===i.RGBA){let nt=Mt?hr:xe.getTransfer(rt);V===i.FLOAT&&(it=i.RGBA32F),V===i.HALF_FLOAT&&(it=i.RGBA16F),V===i.UNSIGNED_BYTE&&(it=nt===Ce?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&yt&&(it=yt.RGBA16_EXT),V===i.SHORT&&yt&&(it=yt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function g(T,v){let V;return T?v===null||v===Ln||v===ts?V=i.DEPTH24_STENCIL8:v===cn?V=i.DEPTH32F_STENCIL8:v===zs&&(V=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ln||v===ts?V=i.DEPTH_COMPONENT24:v===cn?V=i.DEPTH_COMPONENT32F:v===zs&&(V=i.DEPTH_COMPONENT16),V}function S(T,v){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ue&&T.minFilter!==ln?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function P(T){let v=new WeakRef(T);n.get(T).__ref=v,p.add(v),_.register(T,v,v)}function I(T){let v=n.get(T).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function O(T){G(T.target)}function z(T){k(T.target)}function G(T){T.removeEventListener("dispose",O),I(T),tt(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function k(T){T.removeEventListener("dispose",z),I(T),at(T)}function q(){for(let T of p){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):G(v))}p.clear(),u.clear()}function tt(T){let v=n.get(T);if(v.__webglInit===void 0)return;let V=T.source,ct=d.get(V);if(ct){let rt=ct[v.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&Y(T),Object.keys(ct).length===0&&d.delete(V)}n.remove(T)}function Y(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let V=T.source,ct=d.get(V);delete ct[v.__cacheKey],o.memory.textures--}function at(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=T.depthTexture;if(V&&V.renderTarget===T&&G(V),T.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(v.__webglFramebuffer[rt]))for(let Mt=0;Mt<v.__webglFramebuffer[rt].length;Mt++)i.deleteFramebuffer(v.__webglFramebuffer[rt][Mt]);else i.deleteFramebuffer(v.__webglFramebuffer[rt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[rt])}else{if(Array.isArray(v.__webglFramebuffer))for(let rt=0;rt<v.__webglFramebuffer.length;rt++)i.deleteFramebuffer(v.__webglFramebuffer[rt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let rt=0;rt<v.__webglColorRenderbuffer.length;rt++)v.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[rt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ct=T.textures;for(let rt=0,Mt=ct.length;rt<Mt;rt++){let yt=n.get(ct[rt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(ct[rt])}n.remove(T)}let $=0;function lt(){$=0}function Et(){return $}function Rt(T){$=T}function ee(){let T=$;return T>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,T}function et(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Tt(T,v){let V=n.get(T);if(T.isVideoTexture&&Ee(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let ct=T.image;if(ct===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(V,T,v);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function Bt(T,v){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){xt(V,T,v);return}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function Xt(T,v){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){xt(V,T,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function wt(T,v){let V=n.get(T);if(T.version>0&&V.__version!==T.version){At(V,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}let Ft={[yi]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[ws]:i.MIRRORED_REPEAT},be={[Ue]:i.NEAREST,[pa]:i.NEAREST_MIPMAP_NEAREST,[ac]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Wh]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},qt={[qh]:i.NEVER,[Ac]:i.ALWAYS,[Jh]:i.LESS,[pc]:i.LEQUAL,[Zh]:i.EQUAL,[mc]:i.GEQUAL,[jh]:i.GREATER,[$h]:i.NOTEQUAL};function jt(T,v){let V=v.magFilter,ct=v.minFilter;if(v.type===cn&&v.format!==zn&&v.format!==jn&&t.has("OES_texture_float_linear")===!1&&((V!==Ue||ct!==Ue&&ct!==pa)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ue,ct=ct!==Ue&&ct!==ln&&v.mipmaps.length>0?pa:Ue),i.texParameteri(T,i.TEXTURE_WRAP_S,Ft[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ft[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ft[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,be[V]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,be[ct]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,qt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ue||v.minFilter!==ac&&v.minFilter!==$i||v.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ce(T,v){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",O),P(v));let ct=v.source,rt=d.get(ct);rt===void 0&&(rt={},d.set(ct,rt));let Mt=et(v);if(Mt!==T.__cacheKey){rt[Mt]===void 0&&(rt[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[Mt].usedTimes++;let yt=rt[T.__cacheKey];yt!==void 0&&(rt[T.__cacheKey].usedTimes--,yt.usedTimes===0&&Y(v)),T.__cacheKey=Mt,T.__webglTexture=rt[Mt].texture}return V}function ot(T,v,V){return Math.floor(Math.floor(T/V)/v)}function bt(T,v,V,ct){let Mt=T.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,ct,v.data);else{Mt.sort((Lt,R)=>Lt.start-R.start);let yt=0;for(let Lt=1;Lt<Mt.length;Lt++){let R=Mt[yt],j=Mt[Lt],ft=R.start+R.count,mt=ot(j.start,v.width,4),C=ot(R.start,v.width,4);j.start<=ft+1&&mt===C&&ot(j.start+j.count-1,v.width,4)===mt?R.count=Math.max(R.count,j.start+j.count-R.start):(++yt,Mt[yt]=j)}Mt.length=yt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Lt=0,R=Mt.length;Lt<R;Lt++){let j=Mt[Lt],ft=Math.floor(j.start/4),mt=Math.ceil(j.count/4),C=ft%v.width,X=Math.floor(ft/v.width),H=mt,N=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,C),e.pixelStorei(i.UNPACK_SKIP_ROWS,X),e.texSubImage2D(i.TEXTURE_2D,0,C,X,H,N,V,ct,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function xt(T,v,V){let ct=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ct=i.TEXTURE_3D);let rt=ce(T,v),Mt=v.source;e.bindTexture(ct,T.__webglTexture,i.TEXTURE0+V);let yt=n.get(Mt);if(Mt.version!==yt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let N=xe.getPrimaries(xe.workingColorSpace),ut=v.colorSpace===fi?null:xe.getPrimaries(v.colorSpace),st=v.colorSpace===fi||N===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let nt=x(v.image,!1,s.maxTextureSize);nt=Ot(v,nt);let St=r.convert(v.format,v.colorSpace),Lt=r.convert(v.type),R=w(v.internalFormat,St,Lt,v.normalized,v.colorSpace,v.isVideoTexture);jt(ct,v);let j,ft=v.mipmaps,mt=v.isVideoTexture!==!0,C=yt.__version===void 0||rt===!0,X=Mt.dataReady,H=S(v,nt);if(v.isDepthTexture)R=g(v.format===jn,v.type),C&&(mt?e.texStorage2D(i.TEXTURE_2D,1,R,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,R,nt.width,nt.height,0,St,Lt,null));else if(v.isDataTexture)if(ft.length>0){mt&&C&&e.texStorage2D(i.TEXTURE_2D,H,R,ft[0].width,ft[0].height);for(let N=0,ut=ft.length;N<ut;N++)j=ft[N],mt?X&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,j.width,j.height,St,Lt,j.data):e.texImage2D(i.TEXTURE_2D,N,R,j.width,j.height,0,St,Lt,j.data);v.generateMipmaps=!1}else mt?(C&&e.texStorage2D(i.TEXTURE_2D,H,R,nt.width,nt.height),X&&bt(v,nt,St,Lt)):e.texImage2D(i.TEXTURE_2D,0,R,nt.width,nt.height,0,St,Lt,nt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){mt&&C&&e.texStorage3D(i.TEXTURE_2D_ARRAY,H,R,ft[0].width,ft[0].height,nt.depth);for(let N=0,ut=ft.length;N<ut;N++)if(j=ft[N],v.format!==Nn)if(St!==null)if(mt){if(X)if(v.layerUpdates.size>0){let st=wc(j.width,j.height,v.format,v.type);for(let J of v.layerUpdates){let _t=j.data.subarray(J*st/j.data.BYTES_PER_ELEMENT,(J+1)*st/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,J,j.width,j.height,1,St,_t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,j.width,j.height,nt.depth,St,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,N,R,j.width,j.height,nt.depth,0,j.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,j.width,j.height,nt.depth,St,Lt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,N,R,j.width,j.height,nt.depth,0,St,Lt,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{mt&&C&&e.texStorage2D(i.TEXTURE_2D,H,R,ft[0].width,ft[0].height);for(let N=0,ut=ft.length;N<ut;N++)j=ft[N],v.format!==Nn?St!==null?mt?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,N,0,0,j.width,j.height,St,j.data):e.compressedTexImage2D(i.TEXTURE_2D,N,R,j.width,j.height,0,j.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?X&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,j.width,j.height,St,Lt,j.data):e.texImage2D(i.TEXTURE_2D,N,R,j.width,j.height,0,St,Lt,j.data)}else if(v.isDataArrayTexture)if(mt){if(C&&e.texStorage3D(i.TEXTURE_2D_ARRAY,H,R,nt.width,nt.height,nt.depth),X)if(v.layerUpdates.size>0){let N=wc(nt.width,nt.height,v.format,v.type);for(let ut of v.layerUpdates){let st=nt.data.subarray(ut*N/nt.data.BYTES_PER_ELEMENT,(ut+1)*N/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,nt.width,nt.height,1,St,Lt,st)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,St,Lt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,nt.width,nt.height,nt.depth,0,St,Lt,nt.data);else if(v.isData3DTexture)mt?(C&&e.texStorage3D(i.TEXTURE_3D,H,R,nt.width,nt.height,nt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,St,Lt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,R,nt.width,nt.height,nt.depth,0,St,Lt,nt.data);else if(v.isFramebufferTexture){if(C)if(mt)e.texStorage2D(i.TEXTURE_2D,H,R,nt.width,nt.height);else{let N=nt.width,ut=nt.height;for(let st=0;st<H;st++)e.texImage2D(i.TEXTURE_2D,st,R,N,ut,0,St,Lt,null),N>>=1,ut>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let N=i.canvas;if(N.getAttribute("content")!=="drawable"&&N.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==N){N.appendChild(nt),u.add(v),N.onpaint=_t=>{let Ht=_t.changedElements;for(let Dt of u)Ht.includes(Dt.image)&&(Dt.needsUpdate=!0)},N.requestPaint();return}let ut;try{ut=N.getElementImageDefaultSize(nt)}catch(_t){if(_t.name!=="InvalidStateError")throw _t;N.requestPaint();return}let st=Math.ceil(ut.width),J=Math.ceil(ut.height);if(st===0||J===0)return;(C||T.__width!==st||T.__height!==J)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,st,J,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=st,T.__height=J),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:st,height:J}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(mt&&C){let N=Yt(ft[0]);e.texStorage2D(i.TEXTURE_2D,H,R,N.width,N.height)}for(let N=0,ut=ft.length;N<ut;N++)j=ft[N],mt?X&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,St,Lt,j):e.texImage2D(i.TEXTURE_2D,N,R,St,Lt,j);v.generateMipmaps=!1}else if(mt){if(C){let N=Yt(nt);e.texStorage2D(i.TEXTURE_2D,H,R,N.width,N.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Lt,nt)}else e.texImage2D(i.TEXTURE_2D,0,R,St,Lt,nt);E(v)&&v.mipmapsAutoUpdate===!0&&y(ct),yt.__version=Mt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function At(T,v,V){if(v.image.length!==6)return;let ct=ce(T,v),rt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);let Mt=n.get(rt);if(rt.version!==Mt.__version||ct===!0){e.activeTexture(i.TEXTURE0+V);let yt=xe.getPrimaries(xe.workingColorSpace),it=v.colorSpace===fi?null:xe.getPrimaries(v.colorSpace),nt=v.colorSpace===fi||yt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let St=v.isCompressedTexture||v.image[0].isCompressedTexture,Lt=v.image[0]&&v.image[0].isDataTexture,R=[];for(let J=0;J<6;J++)!St&&!Lt?R[J]=x(v.image[J],!0,s.maxCubemapSize):R[J]=Lt?v.image[J].image:v.image[J],R[J]=Ot(v,R[J]);let j=R[0],ft=r.convert(v.format,v.colorSpace),mt=r.convert(v.type),C=w(v.internalFormat,ft,mt,v.normalized,v.colorSpace),X=v.isVideoTexture!==!0,H=Mt.__version===void 0||ct===!0,N=rt.dataReady,ut=S(v,j);jt(i.TEXTURE_CUBE_MAP,v);let st;if(v.isDepthTexture){if(C=g(v.format===jn,v.type),H)if(X)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,C,j.width,j.height);else for(let J=0;J<6;J++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,C,j.width,j.height,0,ft,mt,null)}else if(St){X&&H&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,C,j.width,j.height);for(let J=0;J<6;J++){st=R[J].mipmaps;for(let _t=0;_t<st.length;_t++){let Ht=st[_t];v.format!==Nn?ft!==null?X?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,0,0,Ht.width,Ht.height,ft,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,C,Ht.width,Ht.height,0,Ht.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,0,0,Ht.width,Ht.height,ft,mt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,C,Ht.width,Ht.height,0,ft,mt,Ht.data)}}}else{if(st=v.mipmaps,X&&H){st.length>0&&ut++;let J=Yt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,C,J.width,J.height)}for(let J=0;J<6;J++)if(Lt){X?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,R[J].width,R[J].height,ft,mt,R[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,C,R[J].width,R[J].height,0,ft,mt,R[J].data);for(let _t=0;_t<st.length;_t++){let Dt=st[_t].image[J].image;X?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,0,0,Dt.width,Dt.height,ft,mt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,C,Dt.width,Dt.height,0,ft,mt,Dt.data)}}else{X?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ft,mt,R[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,C,ft,mt,R[J]);for(let _t=0;_t<st.length;_t++){let Ht=st[_t];X?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,0,0,ft,mt,Ht.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,C,ft,mt,Ht.image[J])}}}E(v)&&v.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Mt.__version=rt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Ct(T,v,V,ct,rt,Mt){let yt=r.convert(V.format,V.colorSpace),it=r.convert(V.type),nt=w(V.internalFormat,yt,it,V.normalized,V.colorSpace),St=n.get(v),Lt=n.get(V);if(Lt.__renderTarget=v,!St.__hasExternalTextures){let R=Math.max(1,v.width>>Mt),j=Math.max(1,v.height>>Mt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Mt,nt,R,j,v.depth,0,yt,it,null):e.texImage2D(rt,Mt,nt,R,j,0,yt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,rt,Lt.__webglTexture,0,_e(v)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,rt,Lt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(T,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let ct=v.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,Mt=g(v.stencilBuffer,rt),yt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(v),Mt,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(v),Mt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,T)}else{let ct=v.textures;for(let rt=0;rt<ct.length;rt++){let Mt=ct[rt],yt=r.convert(Mt.format,Mt.colorSpace),it=r.convert(Mt.type),nt=w(Mt.internalFormat,yt,it,Mt.normalized,Mt.colorSpace);vt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(v),nt,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(v),nt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,nt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(T,v,V){let ct=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(v.depthTexture);rt.__renderTarget=v;let Mt=ct?v.depthTexture.image[0]:v.depthTexture.image;(!rt.__webglTexture||Mt.width!==v.width||Mt.height!==v.height)&&(Mt.width=v.width,Mt.height=v.height,v.depthTexture.needsUpdate=!0),ct?wt(v.depthTexture,0):Tt(v.depthTexture,0);let yt=rt.__webglTexture,it=_e(v),nt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,St=v.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===zn)vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,nt,yt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,nt,yt,0);else if(v.depthTexture.format===jn)vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,nt,yt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,nt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(T){let v=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ct=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ct){let rt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),v.__depthDisposeCallback=rt}v.__boundDepthTexture=ct}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let ct=0;ct<6;ct++)Gt(v.__webglFramebuffer[ct],T,ct);else T.texture.mipmaps.length>0?Gt(v.__webglFramebuffer[0],T,0):Gt(v.__webglFramebuffer,T,0);else if(V){v.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ct]),v.__webglDepthbuffer[ct]===void 0)v.__webglDepthbuffer[ct]=i.createRenderbuffer(),kt(v.__webglDepthbuffer[ct],T,!1);else{let rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Mt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),kt(v.__webglDepthbuffer,T,!1);else{let rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(T,v,V){let ct=n.get(T);v!==void 0&&Ct(ct.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&se(T)}function fe(T){let v=T.texture,V=n.get(T),ct=n.get(v);T.addEventListener("dispose",z),P(T);let rt=T.textures,Mt=T.isWebGLCubeRenderTarget===!0,yt=rt.length>1;if(yt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=v.version,o.memory.textures++),Mt){V.__webglFramebuffer=[];for(let it=0;it<6;it++)if(v.mipmaps.length>0){V.__webglFramebuffer[it]=[];for(let nt=0;nt<v.mipmaps.length;nt++)V.__webglFramebuffer[it][nt]=i.createFramebuffer()}else V.__webglFramebuffer[it]=i.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let it=0;it<v.mipmaps.length;it++)V.__webglFramebuffer[it]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(yt)for(let it=0,nt=rt.length;it<nt;it++){let St=n.get(rt[it]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&vt(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let nt=rt[it];V.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[it]);let St=r.convert(nt.format,nt.colorSpace),Lt=r.convert(nt.type),R=w(nt.internalFormat,St,Lt,nt.normalized,nt.colorSpace,T.isXRRenderTarget===!0),j=_e(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,R,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,V.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),jt(i.TEXTURE_CUBE_MAP,v);for(let it=0;it<6;it++)if(v.mipmaps.length>0)for(let nt=0;nt<v.mipmaps.length;nt++)Ct(V.__webglFramebuffer[it][nt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else Ct(V.__webglFramebuffer[it],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(v)?y(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let it=0,nt=rt.length;it<nt;it++){let St=rt[it],Lt=n.get(St),R=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,Lt.__webglTexture),jt(R,St),Ct(V.__webglFramebuffer,T,St,i.COLOR_ATTACHMENT0+it,R,0),E(St)&&y(R)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(it=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ct.__webglTexture),jt(it,v),v.mipmaps.length>0)for(let nt=0;nt<v.mipmaps.length;nt++)Ct(V.__webglFramebuffer[nt],T,v,i.COLOR_ATTACHMENT0,it,nt);else Ct(V.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,it,0);E(v)?y(it):v.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&se(T)}function L(T){let v=T.textures;for(let V=0,ct=v.length;V<ct;V++){let rt=v[V];if(E(rt)&&rt.mipmapsAutoUpdate===!0){let Mt=D(T),yt=n.get(rt).__webglTexture;e.bindTexture(Mt,yt),y(Mt),e.unbindTexture()}}}let Ie=[];function oe(T){if(T.samples>0){if(vt(T)===!1){let v=T.textures,V=T.width,ct=T.height,rt=i.COLOR_BUFFER_BIT,Mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(T),it=v.length>1;if(it)for(let St=0;St<v.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let St=0;St<v.length;St++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[St]);let Lt=n.get(v[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,V,ct,0,0,V,ct,rt,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+St),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ie.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let St=0;St<v.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,yt.__webglColorRenderbuffer[St]);let Lt=n.get(v[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function _e(T){return Math.min(s.maxSamples,T.samples)}function vt(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ee(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Ot(T,v){let V=T.colorSpace,ct=T.format,rt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==cr&&V!==fi&&(xe.getTransfer(V)===Ce?(ct!==Nn||rt!==hn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",V)),v}function Yt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=lt,this.getTextureUnits=Et,this.setTextureUnits=Rt,this.setTexture2D=Tt,this.setTexture2DArray=Bt,this.setTexture3D=Xt,this.setTextureCube=wt,this.rebindTextures=$t,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=vt,this.dispose=q}function Z0(i,t){function e(n,s=fi){let r,o=xe.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===ma)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===dc)return i.RGB;if(n===Nn)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===xa)return i.RED;if(n===_a)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===va)return i.RG_INTEGER;if(n===Ma)return i.RGBA_INTEGER;if(n===Or||n===Gr||n===kr||n===zr)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===wa||n===Sa||n===ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ea||n===Ca||n===Ta||n===Ia||n===Da||n===Hr||n===Ra)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ea||n===Ca)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ta)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ia)return r.COMPRESSED_R11_EAC;if(n===Da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hr)return r.COMPRESSED_RG11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ba||n===Pa||n===La||n===Ua||n===Na||n===Fa||n===Oa||n===Ga||n===ka||n===za||n===Ha||n===Va||n===Qa||n===Wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===Ya||n===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xa)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qa||n===Ja||n===Vr||n===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var j0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$0=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Jn({vertexShader:j0,fragmentShader:$0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends Hn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Pc,A={},x=e.getContextAttributes(),E=null,y=null,D=[],w=[],g=new gt,S=null,P=null,I=new qe;I.viewport=new De;let O=new qe;O.viewport=new De;let z=[I,O],G=new fa,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Tt=D[et];return Tt===void 0&&(Tt=new Ts,D[et]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(et){let Tt=D[et];return Tt===void 0&&(Tt=new Ts,D[et]=Tt),Tt.getGripSpace()},this.getHand=function(et){let Tt=D[et];return Tt===void 0&&(Tt=new Ts,D[et]=Tt),Tt.getHandSpace()};function tt(et){let Tt=w.indexOf(et.inputSource);if(Tt===-1)return;let Bt=D[Tt];Bt!==void 0&&(Bt.update(et.inputSource,et.frame,c||o),Bt.dispatchEvent({type:et.type,data:et.inputSource}))}function Y(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",at);for(let et=0;et<D.length;et++){let Tt=w[et];Tt!==null&&(w[et]=null,D[et].disconnect(Tt))}k=null,q=null,m.reset();for(let et in A)delete A[et];if(t.setRenderTarget(E),d=null,f=null,u=null,s=null,y=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),P!==null){let et=P.camera;et.fov=P.fov,et.zoom=P.zoom,et.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",at),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Xt=null,wt=null;x.depth&&(wt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=x.stencil?jn:zn,Xt=x.stencil?ts:Ln);let Ft={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new dn(f.textureWidth,f.textureHeight,{format:Nn,type:hn,depthTexture:new ci(f.textureWidth,f.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Bt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new dn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(et){for(let Tt=0;Tt<et.removed.length;Tt++){let Bt=et.removed[Tt],Xt=w.indexOf(Bt);Xt>=0&&(w[Xt]=null,D[Xt].disconnect(Bt))}for(let Tt=0;Tt<et.added.length;Tt++){let Bt=et.added[Tt],Xt=w.indexOf(Bt);if(Xt===-1){for(let Ft=0;Ft<D.length;Ft++)if(Ft>=w.length){w.push(Bt),Xt=Ft;break}else if(w[Ft]===null){w[Ft]=Bt,Xt=Ft;break}if(Xt===-1)break}let wt=D[Xt];wt&&wt.connect(Bt)}}function $(et,Tt){Tt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Tt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let Tt=et.near,Bt=et.far;m.texture!==null&&(m.depthNear>0&&(Tt=m.depthNear),m.depthFar>0&&(Bt=m.depthFar)),G.near=O.near=I.near=Tt,G.far=O.far=I.far=Bt,(k!==G.near||q!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),k=G.near,q=G.far),G.layers.mask=et.layers.mask|6,I.layers.mask=G.layers.mask&-5,O.layers.mask=G.layers.mask&-3;let Xt=et.parent,wt=G.cameras;$(G,Xt);for(let Ft=0;Ft<wt.length;Ft++)$(wt[Ft],Xt);G.projectionMatrix.copy(I.projectionMatrix),G.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&et.isPerspectiveCamera&&(P={camera:et,fov:et.fov,zoom:et.zoom}),lt(et,G,Xt)};function lt(et,Tt,Bt){Bt===null?et.matrix.copy(Tt.matrixWorld):(et.matrix.copy(Bt.matrixWorld),et.matrix.invert(),et.matrix.multiply(Tt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Tt.projectionMatrix),et.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=zo*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(et){return A[et]};let Et=null;function Rt(et,Tt){if(h=Tt.getViewerPose(c||o),p=Tt,h!==null){let Bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Xt=!1;Bt.length!==G.cameras.length&&(G.cameras.length=0,Xt=!0);for(let qt=0;qt<Bt.length;qt++){let jt=Bt[qt],ce=null;if(d!==null)ce=d.getViewport(jt);else{let bt=u.getViewSubImage(f,jt);ce=bt.viewport,qt===0&&(t.setRenderTargetTextures(y,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(y))}let ot=z[qt];ot===void 0&&(ot=new qe,ot.layers.enable(qt),ot.viewport=new De,z[qt]=ot),ot.matrix.fromArray(jt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(jt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ce.x,ce.y,ce.width,ce.height),qt===0&&(G.matrix.copy(ot.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Xt===!0&&G.cameras.push(ot)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let qt=u.getDepthInformation(Bt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,s.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<Bt.length;qt++){let jt=Bt[qt].camera;if(jt){let ce=A[jt];ce||(ce=new xr,A[jt]=ce);let ot=u.getCameraImage(jt);ce.sourceTexture=ot}}}}for(let Bt=0;Bt<D.length;Bt++){let Xt=w[Bt],wt=D[Bt];Xt!==null&&wt!==void 0&&wt.update(Xt,Tt,c||o)}Et&&Et(et,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),p=null}let ee=new Nu;ee.setAnimationLoop(Rt),this.setAnimationLoop=function(et){Et=et},this.dispose=function(){}}},tg=new we,Xu=new re;Xu.set(-1,0,0,0,1,0,0,0,1);function eg(i,t){function e(m,A){m.matrixAutoUpdate===!0&&m.updateMatrix(),A.value.copy(m.matrix)}function n(m,A){A.color.getRGB(m.fogColor.value,vc(i)),A.isFog?(m.fogNear.value=A.near,m.fogFar.value=A.far):A.isFogExp2&&(m.fogDensity.value=A.density)}function s(m,A,x,E,y){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?r(m,A):A.isMeshLambertMaterial?(r(m,A),A.envMap&&(m.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(r(m,A),u(m,A)):A.isMeshPhongMaterial?(r(m,A),h(m,A),A.envMap&&(m.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(r(m,A),f(m,A),A.isMeshPhysicalMaterial&&d(m,A,y)):A.isMeshMatcapMaterial?(r(m,A),p(m,A)):A.isMeshDepthMaterial?r(m,A):A.isMeshDistanceMaterial?(r(m,A),_(m,A)):A.isMeshNormalMaterial?r(m,A):A.isLineBasicMaterial?(o(m,A),A.isLineDashedMaterial&&a(m,A)):A.isPointsMaterial?l(m,A,x,E):A.isSpriteMaterial?c(m,A):A.isShadowMaterial?(m.color.value.copy(A.color),m.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function r(m,A){m.opacity.value=A.opacity,A.color&&m.diffuse.value.copy(A.color),A.emissive&&m.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(m.map.value=A.map,e(A.map,m.mapTransform)),A.alphaMap&&(m.alphaMap.value=A.alphaMap,e(A.alphaMap,m.alphaMapTransform)),A.bumpMap&&(m.bumpMap.value=A.bumpMap,e(A.bumpMap,m.bumpMapTransform),m.bumpScale.value=A.bumpScale,A.side===tn&&(m.bumpScale.value*=-1)),A.normalMap&&(m.normalMap.value=A.normalMap,e(A.normalMap,m.normalMapTransform),m.normalScale.value.copy(A.normalScale),A.side===tn&&m.normalScale.value.negate()),A.displacementMap&&(m.displacementMap.value=A.displacementMap,e(A.displacementMap,m.displacementMapTransform),m.displacementScale.value=A.displacementScale,m.displacementBias.value=A.displacementBias),A.emissiveMap&&(m.emissiveMap.value=A.emissiveMap,e(A.emissiveMap,m.emissiveMapTransform)),A.specularMap&&(m.specularMap.value=A.specularMap,e(A.specularMap,m.specularMapTransform)),A.alphaTest>0&&(m.alphaTest.value=A.alphaTest);let x=t.get(A),E=x.envMap,y=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xu),m.reflectivity.value=A.reflectivity,m.ior.value=A.ior,m.refractionRatio.value=A.refractionRatio),A.lightMap&&(m.lightMap.value=A.lightMap,m.lightMapIntensity.value=A.lightMapIntensity,e(A.lightMap,m.lightMapTransform)),A.aoMap&&(m.aoMap.value=A.aoMap,m.aoMapIntensity.value=A.aoMapIntensity,e(A.aoMap,m.aoMapTransform))}function o(m,A){m.diffuse.value.copy(A.color),m.opacity.value=A.opacity,A.map&&(m.map.value=A.map,e(A.map,m.mapTransform))}function a(m,A){m.dashSize.value=A.dashSize,m.totalSize.value=A.dashSize+A.gapSize,m.scale.value=A.scale}function l(m,A,x,E){m.diffuse.value.copy(A.color),m.opacity.value=A.opacity,m.size.value=A.size*x,m.scale.value=E*.5,A.map&&(m.map.value=A.map,e(A.map,m.uvTransform)),A.alphaMap&&(m.alphaMap.value=A.alphaMap,e(A.alphaMap,m.alphaMapTransform)),A.alphaTest>0&&(m.alphaTest.value=A.alphaTest)}function c(m,A){m.diffuse.value.copy(A.color),m.opacity.value=A.opacity,m.rotation.value=A.rotation,A.map&&(m.map.value=A.map,e(A.map,m.mapTransform)),A.alphaMap&&(m.alphaMap.value=A.alphaMap,e(A.alphaMap,m.alphaMapTransform)),A.alphaTest>0&&(m.alphaTest.value=A.alphaTest)}function h(m,A){m.specular.value.copy(A.specular),m.shininess.value=Math.max(A.shininess,1e-4)}function u(m,A){A.gradientMap&&(m.gradientMap.value=A.gradientMap)}function f(m,A){m.metalness.value=A.metalness,A.metalnessMap&&(m.metalnessMap.value=A.metalnessMap,e(A.metalnessMap,m.metalnessMapTransform)),m.roughness.value=A.roughness,A.roughnessMap&&(m.roughnessMap.value=A.roughnessMap,e(A.roughnessMap,m.roughnessMapTransform)),A.envMap&&(m.envMapIntensity.value=A.envMapIntensity)}function d(m,A,x){m.ior.value=A.ior,A.diffuseRoughness>0&&(m.diffuseRoughness.value=A.diffuseRoughness,A.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=A.diffuseRoughnessMap,e(A.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),A.sheen>0&&(m.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),m.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(m.sheenColorMap.value=A.sheenColorMap,e(A.sheenColorMap,m.sheenColorMapTransform)),A.sheenRoughnessMap&&(m.sheenRoughnessMap.value=A.sheenRoughnessMap,e(A.sheenRoughnessMap,m.sheenRoughnessMapTransform))),A.clearcoat>0&&(m.clearcoat.value=A.clearcoat,m.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(m.clearcoatMap.value=A.clearcoatMap,e(A.clearcoatMap,m.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,e(A.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(m.clearcoatNormalMap.value=A.clearcoatNormalMap,e(A.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===tn&&m.clearcoatNormalScale.value.negate())),A.dispersion>0&&(m.dispersion.value=A.dispersion),A.retroreflectivity>0&&(m.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(m.iridescence.value=A.iridescence,m.iridescenceIOR.value=A.iridescenceIOR,m.iridescenceThicknessMinimum.value=A.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=A.iridescenceThicknessMaximum,A.iridescenceMap&&(m.iridescenceMap.value=A.iridescenceMap,e(A.iridescenceMap,m.iridescenceMapTransform)),A.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=A.iridescenceThicknessMap,e(A.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),A.transmission>0&&(m.transmission.value=A.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),A.transmissionMap&&(m.transmissionMap.value=A.transmissionMap,e(A.transmissionMap,m.transmissionMapTransform)),m.thickness.value=A.thickness,A.thicknessMap&&(m.thicknessMap.value=A.thicknessMap,e(A.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=A.attenuationDistance,m.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(m.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(m.anisotropyMap.value=A.anisotropyMap,e(A.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=A.specularIntensity,m.specularColor.value.copy(A.specularColor),A.specularColorMap&&(m.specularColorMap.value=A.specularColorMap,e(A.specularColorMap,m.specularColorMapTransform)),A.specularIntensityMap&&(m.specularIntensityMap.value=A.specularIntensityMap,e(A.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,A){A.matcap&&(m.matcap.value=A.matcap)}function _(m,A){let x=t.get(A).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ng(i,t,e,n){let s={},r={};function o(x,E){let y=E.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,E){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let D=E.program;n.updateUBOMapping(x,D);let w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let E=i.createBuffer(),y=x.__size,D=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,D),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],y=x.uniforms,D=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,g=y.length;w<g;w++){let S=y[w];if(Array.isArray(S))for(let P=0,I=S.length;P<I;P++)h(S[P],w,P,D);else h(S,w,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,E,y,D){if(f(x,E,y,D)===!0){let w=x.__offset,g=x.value;if(Array.isArray(g)){let S=0;for(let P=0;P<g.length;P++){let I=g[P],O=_(I,!0);u(I,x.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function u(x,E,y){typeof x=="number"||typeof x=="boolean"?E[y]=x:x.isMatrix3?(E[y]=x.elements[0],E[y+1]=x.elements[1],E[y+2]=x.elements[2],E[y+3]=0,E[y+4]=x.elements[3],E[y+5]=x.elements[4],E[y+6]=x.elements[5],E[y+7]=0,E[y+8]=x.elements[6],E[y+9]=x.elements[7],E[y+10]=x.elements[8],E[y+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-y),y):x.toArray(E,y)}function f(x,E,y,D){let w=x.value,g=E+"_"+y;if(Array.isArray(w)){D[g]===void 0&&(D[g]=[]);let S=D[g],P=!1;for(let I=0;I<w.length;I++)d(w[I],S,I)===!0&&(P=!0);return P}return d(w,D,g)}function d(x,E,y){if(E[y]===void 0)return typeof x=="number"||typeof x=="boolean"?E[y]=x:ArrayBuffer.isView(x)?E[y]=x.slice():E[y]=x.clone(),!0;{let D=E[y];if(typeof x=="number"||typeof x=="boolean"){if(D!==x)return E[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(D.equals(x)===!1)return D.copy(x),!0}}return!1}function p(x){let E=x.uniforms,y=0,D=16;for(let g=0,S=E.length;g<S;g++){let P=Array.isArray(E[g])?E[g]:[E[g]];for(let I=0,O=P.length;I<O;I++){let z=P[I],G=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(E[g])||Array.isArray(z.value),q=y;for(let Y=0,at=G.length;Y<at;Y++){let $=G[Y],lt=_($,k),Et=y%D,Rt=Et%lt.boundary,ee=Et+Rt;y+=Rt,ee!==0&&D-ee<lt.storage&&(y+=D-ee),Y===0&&(q=y),y+=lt.storage}let tt=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new tt((y-q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=q}}let w=y%D;return w>0&&(y+=D-w),x.__size=y,x.__cache={},this}function _(x,E){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let E=x.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function A(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:A}}var ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function sg(){return $n===null&&($n=new mr(ig,16,16,Bi,Un),$n.name="DFG_LUT",$n.minFilter=ln,$n.magFilter=ln,$n.wrapS=kn,$n.wrapT=kn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Qs=class{constructor(t={}){let{canvas:e=tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([Ma,va,_a]),A=new Set([hn,Ln,zs,ts,Aa,ga]),x=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,w=null,g=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,z=null,G=null,k=null,q=null;this._outputColorSpace=Ve;let tt=0,Y=0,at=null,$=-1,lt=null,Et=new De,Rt=new De,ee=null,et=new ne(0),Tt=0,Bt=e.width,Xt=e.height,wt=1,Ft=null,be=null,qt=new De(0,0,Bt,Xt),jt=new De(0,0,Bt,Xt),ce=!1,ot=new Si,bt=new Xo,xt=!1,At=!1,Ct=new we,kt=new U,Gt=new De,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function fe(){return at===null?wt:1}let L=n;function Ie(M,F){return e.getContext(M,F)}let oe,_e,vt,Ee,Ot,Yt,T,v,V,ct,rt,Mt,yt,it,nt,St,Lt,R,j,ft,mt,C,X;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",J,!1),L===null){let F="webgl2";if(L=Ie(F,M),L===null)throw Ie(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}H()}catch(M){throw e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",J,!1),te("WebGLRenderer: "+M.message),M}function H(){oe=new mA(L),oe.init(),mt=new Z0(L,oe),_e=new sA(L,oe,t,mt),vt=new q0(L,oe),_e.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),G=L.createFramebuffer(),k=L.createFramebuffer(),q=L.createFramebuffer(),Ee=new xA(L),Ot=new U0,Yt=new J0(L,oe,vt,Ot,_e,mt,Ee),T=new pA(I),v=new gd(L),C=new nA(L,v),V=new AA(L,v,Ee,C),ct=new vA(L,V,v,C,Ee),R=new _A(L,_e,Yt),nt=new rA(Ot),rt=new L0(I,T,oe,_e,C,nt),Mt=new eg(I,Ot),yt=new F0,it=new V0(oe),Lt=new eA(I,T,vt,ct,p,l),St=new K0(I,ct,_e),X=new ng(L,Ee,_e,vt),j=new iA(L,oe,Ee),ft=new gA(L,oe,Ee),Ee.programs=rt.programs,I.capabilities=_e,I.extensions=oe,I.properties=Ot,I.renderLists=yt,I.shadowMap=St,I.state=vt,I.info=Ee}_!==hn&&(P=new yA(_,e.width,e.height,a,s,r));let N=new Lc(I,L);this.xr=N,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=oe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=oe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(M){M===void 0||M===wt||(wt=M,this.setSize(Bt,Xt,!1))},this.getSize=function(M){return M.set(Bt,Xt)},this.setSize=function(M,F,Z=!0){if(N.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=M,Xt=F,e.width=Math.floor(M*wt),e.height=Math.floor(F*wt),Z===!0&&(e.style.width=M+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(Bt*wt,Xt*wt).floor()},this.setDrawingBufferSize=function(M,F,Z){Bt=M,Xt=F,wt=Z,e.width=Math.floor(M*Z),e.height=Math.floor(F*Z),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(_===hn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Et)},this.getViewport=function(M){return M.copy(qt)},this.setViewport=function(M,F,Z,Q){M.isVector4?qt.set(M.x,M.y,M.z,M.w):qt.set(M,F,Z,Q),vt.viewport(Et.copy(qt).multiplyScalar(fe()).round())},this.getScissor=function(M){return M.copy(jt)},this.setScissor=function(M,F,Z,Q){M.isVector4?jt.set(M.x,M.y,M.z,M.w):jt.set(M,F,Z,Q),vt.scissor(Rt.copy(jt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(M){vt.setScissorTest(ce=M)},this.setOpaqueSort=function(M){Ft=M},this.setTransparentSort=function(M){be=M},this.getClearColor=function(M){return M.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,Z=!0){let Q=0;if(M){let W=!1;if(at!==null){let It=at.texture.format;W=m.has(It)}if(W){let It=at.texture.type,Ut=A.has(It),b=Lt.getClearColor(),B=Lt.getClearAlpha(),K=b.r,ht=b.g,dt=b.b;Ut?(x[0]=K,x[1]=ht,x[2]=dt,x[3]=B,L.clearBufferuiv(L.COLOR,0,x)):(E[0]=K,E[1]=ht,E[2]=dt,E[3]=B,L.clearBufferiv(L.COLOR,0,E))}else Q|=L.COLOR_BUFFER_BIT}F&&(Q|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),z=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",J,!1),P!==null&&P.dispose(),Lt.dispose(),yt.dispose(),it.dispose(),Yt.dispose(),Ot.dispose(),T.dispose(),ct.dispose(),V.dispose(),C.dispose(),X.dispose(),rt.dispose(),N.dispose(),N.removeEventListener("sessionstart",ge),N.removeEventListener("sessionend",Jt),ue.stop()};function ut(M){M.preventDefault(),ur("WebGLRenderer: Context Lost."),O=!0}function st(){ur("WebGLRenderer: Context Restored."),O=!1;let M=Ee.autoReset,F=St.enabled,Z=St.autoUpdate,Q=St.needsUpdate,W=St.type;H(),Ee.autoReset=M,St.enabled=F,St.autoUpdate=Z,St.needsUpdate=Q,St.type=W}function J(M){te("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function _t(M){let F=M.target;F.removeEventListener("dispose",_t),Ht(F)}function Ht(M){Dt(M),Ot.remove(M)}function Dt(M){let F=Ot.get(M).programs;F!==void 0&&(F.forEach(function(Z){rt.releaseProgram(Z)}),(M.isShaderMaterial||M.isNodeMaterial)&&rt.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,Z,Q,W,It){F===null&&(F=se);let Ut=W.isMesh&&W.matrixWorld.determinantAffine()<0,b=qs(M,F,Z,Q,W);vt.setMaterial(Q,Ut);let B=Z.index,K=1;if(Q.wireframe===!0){if(B=V.getWireframeAttribute(Z),B===void 0)return;K=2}let ht=Z.drawRange,dt=Z.attributes.position,pt=ht.start*K,zt=(ht.start+ht.count)*K;It!==null&&(pt=Math.max(pt,It.start*K),zt=Math.min(zt,(It.start+It.count)*K)),B!==null?(pt=Math.max(pt,0),zt=Math.min(zt,B.count)):dt!=null&&(pt=Math.max(pt,0),zt=Math.min(zt,dt.count));let Ae=zt-pt;if(Ae<0||Ae===1/0)return;C.setup(W,Q,b,Z,B);let Qt,Zt=j;if(B!==null&&(Qt=v.get(B),Zt=ft,Zt.setIndex(Qt)),W.isMesh)Q.wireframe===!0?(vt.setLineWidth(Q.wireframeLinewidth*fe()),Zt.setMode(L.LINES)):Zt.setMode(L.TRIANGLES);else if(W.isLine){let ye=Q.linewidth;ye===void 0&&(ye=1),vt.setLineWidth(ye*fe()),W.isLineSegments?Zt.setMode(L.LINES):W.isLineLoop?Zt.setMode(L.LINE_LOOP):Zt.setMode(L.LINE_STRIP)}else W.isPoints?Zt.setMode(L.POINTS):W.isSprite&&Zt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Zt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ye=W._multiDrawStarts,Nt=W._multiDrawCounts,Ge=W._multiDrawCount,de=B?v.get(B).bytesPerElement:1,En=Ot.get(Q).currentProgram.getUniforms();for(let en=0;en<Ge;en++)En.setValue(L,"_gl_DrawID",en),Zt.render(ye[en]/de,Nt[en])}else if(W.isInstancedMesh)Zt.renderInstances(pt,Ae,W.count);else if(Z.isInstancedBufferGeometry){let ye=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Nt=Math.min(Z.instanceCount,ye);Zt.renderInstances(pt,Ae,Nt)}else Zt.render(pt,Ae)};function Kt(M,F,Z,Q){z!==null&&M.isNodeMaterial&&z.setObject(Q,M),xt===!0&&nt.setState(M,Z,!1),M.transparent===!0&&M.side===gn&&M.forceSinglePass===!1?(M.side=tn,M.needsUpdate=!0,_n(M,F,Q),M.side=Di,M.needsUpdate=!0,_n(M,F,Q),M.side=gn):_n(M,F,Q)}this.compile=function(M,F,Z=null){Z===null&&(Z=M),z!==null&&z.renderStart(M,F,Z),w=it.get(Z),w.init(F),S.push(w),Z.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),M!==Z&&M.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),At=this.localClippingEnabled,xt=nt.init(this.clippingPlanes,At),xt===!0&&nt.setGlobalState(this.clippingPlanes,F),z!==null&&St.render(w.state.shadowsArray,Z,F);let Q=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let It=W.material;if(It)if(Array.isArray(It))for(let Ut=0;Ut<It.length;Ut++){let b=It[Ut];Kt(b,Z,F,W),Q.add(b)}else Kt(It,Z,F,W),Q.add(It)}),w=S.pop(),z!==null&&z.renderEnd(),Q},this.compileAsync=function(M,F,Z=null){let Q=this.compile(M,F,Z);return new Promise(W=>{function It(){if(Q.forEach(function(Ut){let B=Ot.get(Ut).currentProgram;(B===void 0||B.isReady())&&Q.delete(Ut)}),Q.size===0){W(M);return}setTimeout(It,10)}oe.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ae=null;function le(M){ae&&ae(M)}function ge(){ue.stop()}function Jt(){ue.start()}let ue=new Nu;ue.setAnimationLoop(le),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(M){ae=M,N.setAnimationLoop(M),M===null?ue.stop():ue.start()},N.addEventListener("sessionstart",ge),N.addEventListener("sessionend",Jt),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;z!==null&&z.renderStart(M,F);let Z=N.enabled===!0&&N.isPresenting===!0,Q=P!==null&&(at===null||Z)&&P.begin(I,at);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(N.cameraAutoUpdate===!0&&N.updateCamera(F),F=N.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,F,at),w=it.get(M,S.length),w.init(F),w.state.textureUnits=Yt.getTextureUnits(),S.push(w),Ct.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?bt.setFromArrayCamera(F):ot.setFromProjectionMatrix(Ct,Mn,F.reversedDepth),At=this.localClippingEnabled,xt=nt.init(this.clippingPlanes,At),D=yt.get(M,g.length),D.init(),g.push(D),this.info.render.frame++,N.enabled===!0&&N.isPresenting===!0){let Ut=I.xr.getDepthSensingMesh();Ut!==null&&ze(Ut,F,-1/0,I.sortObjects)}ze(M,F,0,I.sortObjects),D.finish(),z!==null&&z.updateLights(w.state.lightsArray),I.sortObjects===!0&&D.sort(Ft,be),$t=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,$t&&Lt.addToRenderList(D,M),this.info.autoReset===!0&&this.info.reset(),xt===!0&&nt.beginShadows();let W=w.state.shadowsArray;if(St.render(W,M,F),xt===!0&&nt.endShadows(),(Q&&P.hasRenderPass())===!1){let Ut=D.opaque,b=D.transmissive;if(w.setupLights(),F.isArrayCamera){let B=F.cameras;if(b.length>0)for(let K=0,ht=B.length;K<ht;K++){let dt=B[K];Vt(Ut,b,M,dt)}$t&&Lt.render(M);for(let K=0,ht=B.length;K<ht;K++){let dt=B[K];Wt(D,M,dt,dt.viewport)}}else b.length>0&&Vt(Ut,b,M,F),$t&&Lt.render(M),Wt(D,M,F)}at!==null&&Y===0&&(Yt.updateMultisampleRenderTarget(at),Yt.updateRenderTargetMipmap(at)),Q&&P.end(I),M.isScene===!0&&M.onAfterRender(I,M,F),C.resetDefaultState(),$=-1,lt=null,S.pop(),S.length>0?(w=S[S.length-1],Yt.setTextureUnits(w.state.textureUnits),xt===!0&&nt.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?D=g[g.length-1]:D=null,z!==null&&z.renderEnd()};function ze(M,F,Z,Q){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Ut=F.isArrayCamera?bt:ot;if(!M.frustumCulled||M.intersectsFrustum(Ut)){Q&&Gt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ct);let b=ct.update(M),B=M.material;B.visible&&D.push(M,b,B,Z,Gt.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Ut=F.isArrayCamera?bt:ot;if(!M.frustumCulled||M.intersectsFrustum(Ut)){let b=ct.update(M),B=M.material;if(Q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Gt.copy(M.boundingSphere.center)):(b.boundingSphere===null&&b.computeBoundingSphere(),Gt.copy(b.boundingSphere.center)),Gt.applyMatrix4(M.matrixWorld).applyMatrix4(Ct)),Array.isArray(B)){let K=b.groups;for(let ht=0,dt=K.length;ht<dt;ht++){let pt=K[ht],zt=B[pt.materialIndex];zt&&zt.visible&&D.push(M,b,zt,Z,Gt.z,pt,F)}}else B.visible&&D.push(M,b,B,Z,Gt.z,null,F)}}}let It=M.children;for(let Ut=0,b=It.length;Ut<b;Ut++)ze(It[Ut],F,Z,Q)}function Wt(M,F,Z,Q){let{opaque:W,transmissive:It,transparent:Ut}=M;w.setupLightsView(Z),xt===!0&&nt.setGlobalState(I.clippingPlanes,Z),Q&&vt.viewport(Et.copy(Q)),W.length>0&&Re(W,F,Z),It.length>0&&Re(It,F,Z),Ut.length>0&&Re(Ut,F,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Vt(M,F,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let pt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new dn(1,1,{generateMipmaps:!0,type:pt?Un:hn,minFilter:$i,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let It=w.state.transmissionRenderTarget[Q.id],Ut=Q.viewport||Et;It.setSize(Ut.z*I.transmissionResolutionScale,Ut.w*I.transmissionResolutionScale);let b=I.getRenderTarget(),B=I.getActiveCubeFace(),K=I.getActiveMipmapLevel();I.setRenderTarget(It),I.getClearColor(et),Tt=I.getClearAlpha(),Tt<1&&I.setClearColor(16777215,.5),I.clear(),$t&&Lt.render(Z);let ht=I.toneMapping;I.toneMapping=Zn;let dt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),xt===!0&&nt.setGlobalState(I.clippingPlanes,Q),Re(M,Z,Q),Yt.updateMultisampleRenderTarget(It),Yt.updateRenderTargetMipmap(It),oe.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let zt=0,Ae=F.length;zt<Ae;zt++){let Qt=F[zt],{object:Zt,geometry:ye,material:Nt,group:Ge}=Qt;if(Nt.side===gn&&Zt.layers.test(Q.layers)){let de=Nt.side;Nt.side=tn,Nt.needsUpdate=!0,Oe(Zt,Z,Q,ye,Nt,Ge),Nt.side=de,Nt.needsUpdate=!0,pt=!0}}pt===!0&&(Yt.updateMultisampleRenderTarget(It),Yt.updateRenderTargetMipmap(It))}I.setRenderTarget(b,B,K),I.setClearColor(et,Tt),dt!==void 0&&(Q.viewport=dt),I.toneMapping=ht}function Re(M,F,Z){let Q=F.isScene===!0?F.overrideMaterial:null;for(let W=0,It=M.length;W<It;W++){let Ut=M[W],{object:b,geometry:B,group:K}=Ut,ht=Ut.material;ht.allowOverride===!0&&Q!==null&&(ht=Q),b.layers.test(Z.layers)&&Oe(b,F,Z,B,ht,K)}}function Oe(M,F,Z,Q,W,It){z!==null&&W.isNodeMaterial&&z.setObject(M,W),M.onBeforeRender(I,F,Z,Q,W,It),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(I,F,Z,Q,M,It),W.transparent===!0&&W.side===gn&&W.forceSinglePass===!1?(W.side=tn,W.needsUpdate=!0,I.renderBufferDirect(Z,F,Q,W,M,It),W.side=Di,W.needsUpdate=!0,I.renderBufferDirect(Z,F,Q,W,M,It),W.side=gn):I.renderBufferDirect(Z,F,Q,W,M,It),M.onAfterRender(I,F,Z,Q,W,It)}function xn(M){let F=0;for(let Z of M)Z.texture!==null&&F++;return F}function _n(M,F,Z){F.isScene!==!0&&(F=se);let Q=Ot.get(M),W=w.state.lights,It=w.state.shadowsArray,Ut=W.state.version,b=rt.getParameters(M,W.state,It,F,Z,w.state.lightProbeGridArray),B=rt.getProgramCacheKey(b),K=Q.programs;Q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,Q.fog=F.fog;let ht=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Q.envMap=T.get(M.envMap||Q.environment,ht),Q.envMapRotation=Q.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,K===void 0&&(M.addEventListener("dispose",_t),K=new Map,Q.programs=K,Q.programVariants=new Map);let dt=K.get(B);if(dt!==void 0){if(Q.currentProgram===dt&&Q.lightsStateVersion===Ut)return Ai(M,b),dt}else b.uniforms=rt.getUniforms(M),z!==null&&M.isNodeMaterial&&z.build(M,Z,b),M.onBeforeCompile(b,I),dt=rt.acquireProgram(b,B),K.set(B,dt),Q.uniforms=b.uniforms;let pt=Q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(pt.clippingPlanes=nt.uniform),Ai(M,b),Q.needsLights=Ui(M),Q.lightsStateVersion=Ut,Q.needsLights&&(pt.ambientLightColor.value=W.state.ambient,pt.sunLights.value=W.state.sun,pt.sunLightShadows.value=W.state.sunShadow,pt.directionalLights.value=W.state.directional,pt.directionalLightShadows.value=W.state.directionalShadow,pt.spotLights.value=W.state.spot,pt.spotLightShadows.value=W.state.spotShadow,pt.rectAreaLights.value=W.state.rectArea,pt.ltc_1.value=W.state.rectAreaLTC1,pt.ltc_2.value=W.state.rectAreaLTC2,pt.pointLights.value=W.state.point,pt.pointLightShadows.value=W.state.pointShadow,pt.hemisphereLights.value=W.state.hemi,pt.sunShadowMatrix.value=W.state.sunShadowMatrix,pt.sunShadowCascade.value=W.state.sunShadowCascade,pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,pt.spotLightMatrix.value=W.state.spotLightMatrix,pt.spotLightMap.value=W.state.spotLightMap,pt.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.numLightProbeGrids=xn(w.state.lightProbeGridArray),Q.currentProgram=dt,Q.uniformsList=null,dt}function mi(M,F,Z,Q,W){let It=Ot.get(M),Ut=It.currentProgram.id+","+Q+","+W,b=It.programVariants.get(Ut);return b===void 0?(b=_n(M,F,Z),It.programVariants.set(Ut,b)):(It.currentProgram=b,It.uniformsList=null,It.outputColorSpace=Q,It.toneMapping=W),b}function ei(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=Hs.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Ai(M,F){let Z=Ot.get(M);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function qs(M,F,Z,Q,W){F.isScene!==!0&&(F=se),Yt.resetTextureUnits();let It=F.fog,Ut=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?F.environment:null,b=at===null?I.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:xe.workingColorSpace,B=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,K=T.get(Q.envMap||Ut,B),ht=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,dt=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),pt=!!Z.morphAttributes.position,zt=!!Z.morphAttributes.normal,Ae=!!Z.morphAttributes.color,Qt=Zn;Q.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Qt=I.toneMapping);let Zt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ye=Zt!==void 0?Zt.length:0,Nt=Ot.get(Q),Ge=w.state.lights;if(xt===!0&&(At===!0||M!==lt)){let Be=M===lt&&Q.id===$;nt.setState(Q,M,Be)}let de=!1,En=!1;Q.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Ge.state.version||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==K||Q.fog===!0&&Nt.fog!==It||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==nt.numPlanes||Nt.numIntersection!==nt.numIntersection)||Nt.vertexAlphas!==ht||Nt.vertexTangents!==dt||Nt.morphTargets!==pt||Nt.morphNormals!==zt||Nt.morphColors!==Ae||Nt.morphTargetsCount!==ye||Nt.numLightProbeGrids!==xn(w.state.lightProbeGridArray)?de=!0:(Nt.outputColorSpace!==b||Nt.toneMapping!==Qt)&&(En=!0):(de=!0,Nt.__version=Q.version);let en=Nt.currentProgram;(de===!0||En===!0)&&(en=En===!0?mi(Q,F,W,b,Qt):_n(Q,F,W),z&&Q.isNodeMaterial&&z.onUpdateProgram(Q,en,Nt));let Zr=!1,gi=!1,Fi=!1,ve=en.getUniforms(),Ke=Nt.uniforms;if(vt.useProgram(en.program)&&(Zr=!0,gi=!0,Fi=!0),Q.id!==$&&($=Q.id,gi=!0),Zr||lt!==M){vt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ve.setValue(L,"projectionMatrix",M.projectionMatrix),ve.setValue(L,"viewMatrix",M.matrixWorldInverse);let Qe=ve.map.cameraPosition;Qe!==void 0&&Qe.setValue(L,kt.setFromMatrixPosition(M.matrixWorld)),_e.logarithmicDepthBuffer&&ve.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ve.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),lt!==M&&(lt=M,gi=!0,Fi=!0)}if(Nt.needsLights&&(Ge.state.sunShadowMap.length>0&&ve.setValue(L,"sunShadowMap",Ge.state.sunShadowMap,Yt),Ge.state.directionalShadowMap.length>0&&ve.setValue(L,"directionalShadowMap",Ge.state.directionalShadowMap,Yt),Ge.state.spotShadowMap.length>0&&ve.setValue(L,"spotShadowMap",Ge.state.spotShadowMap,Yt),Ge.state.pointShadowMap.length>0&&ve.setValue(L,"pointShadowMap",Ge.state.pointShadowMap,Yt)),W.isSkinnedMesh){ve.setOptional(L,W,"bindMatrix"),ve.setOptional(L,W,"bindMatrixInverse");let Be=W.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ve.setValue(L,"boneTexture",Be.boneTexture,Yt))}W.isBatchedMesh&&(ve.setOptional(L,W,"batchingTexture"),ve.setValue(L,"batchingTexture",W._matricesTexture,Yt),ve.setOptional(L,W,"batchingIdTexture"),ve.setValue(L,"batchingIdTexture",W._indirectTexture,Yt),ve.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&ve.setValue(L,"batchingColorTexture",W._colorsTexture,Yt));let Cn=Z.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&R.update(W,Z,en),(gi||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,ve.setValue(L,"receiveShadow",W.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&F.environment!==null&&(Ke.envMapIntensity.value=F.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=sg()),gi){if(ve.setValue(L,"toneMappingExposure",I.toneMappingExposure),Nt.needsLights&&Li(Ke,Fi),It&&Q.fog===!0&&Mt.refreshFogUniforms(Ke,It),Mt.refreshMaterialUniforms(Ke,Q,wt,Xt,w.state.transmissionRenderTarget[M.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Be=y,Qe=0;for(let Fn of w.state.lightProbeGridArray)Fn.texture!==null&&(Be.textures[Qe]=Fn.texture,Be.min[Qe]=Fn.boundingBox.min,Be.max[Qe]=Fn.boundingBox.max,Be.resolution[Qe]=Fn.resolution,Be.intensity[Qe]=Fn.intensity,Qe++);for(let Fn in Be)Be[Fn].length=Qe;Ke.probesSH.value=Be.textures,Ke.probesMin.value=Be.min,Ke.probesMax.value=Be.max,Ke.probesResolution.value=Be.resolution,Ke.probesIntensity.value=Be.intensity}Hs.upload(L,ei(Nt),Ke,Yt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Hs.upload(L,ei(Nt),Ke,Yt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ve.setValue(L,"center",W.center),ve.setValue(L,"modelViewMatrix",W.modelViewMatrix),ve.setValue(L,"normalMatrix",W.normalMatrix),ve.setValue(L,"modelMatrix",W.matrixWorld),Q.uniformsGroups!==void 0){let Be=Q.uniformsGroups;for(let Qe=0,Fn=Be.length;Qe<Fn;Qe++){let Fc=Be[Qe];X.update(Fc,en),X.bind(Fc,en)}}return en}function Li(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Ui(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(M,F,Z){let Q=Ot.get(M);Q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ot.get(M.texture).__webglTexture=F,Ot.get(M.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let Z=Ot.get(M);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,Z=0){at=M,tt=F,Y=Z;let Q=null,W=!1,It=!1;if(M){let b=Ot.get(M);if(b.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(L.FRAMEBUFFER,b.__webglFramebuffer),Et.copy(M.viewport),Rt.copy(M.scissor),ee=M.scissorTest,vt.viewport(Et),vt.scissor(Rt),vt.setScissorTest(ee),$=-1;return}else if(b.__webglFramebuffer===void 0)Yt.setupRenderTarget(M);else if(b.__hasExternalTextures)Yt.rebindTextures(M,Ot.get(M.texture).__webglTexture,Ot.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ht=M.depthTexture;if(b.__boundDepthTexture!==ht){if(ht!==null&&Ot.has(ht)&&(M.width!==ht.image.width||M.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(M)}}let B=M.texture;(B.isData3DTexture||B.isDataArrayTexture||B.isCompressedArrayTexture)&&(It=!0);let K=Ot.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(K[F])?Q=K[F][Z]:Q=K[F],W=!0):M.samples>0&&Yt.useMultisampledRTT(M)===!1?Q=Ot.get(M).__webglMultisampledFramebuffer:Array.isArray(K)?Q=K[Z]:Q=K,Et.copy(M.viewport),Rt.copy(M.scissor),ee=M.scissorTest}else Et.copy(qt).multiplyScalar(wt).round(),Rt.copy(jt).multiplyScalar(wt).round(),ee=ce;if(Z!==0&&(Q=G),vt.bindFramebuffer(L.FRAMEBUFFER,Q)&&vt.drawBuffers(M,Q),vt.viewport(Et),vt.scissor(Rt),vt.setScissorTest(ee),W){let b=Ot.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,b.__webglTexture,Z)}else if(It){let b=F;for(let B=0;B<M.textures.length;B++){let K=Ot.get(M.textures[B]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+B,K.__webglTexture,Z,b)}}else if(M!==null&&Z!==0){let b=Ot.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,b.__webglTexture,Z)}$=-1};function Ni(M){let F=Ot.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=_e.textureFormatReadable(M.format),F.__typeReadable=_e.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,Z,Q,W,It,Ut,b=0){if(!(M&&M.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B=Ot.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(B=B[Ut]),Array.isArray(B)&&(B=B[0]),B){let K=vt.getBoundFramebuffer(L.READ_FRAMEBUFFER);vt.bindFramebuffer(L.READ_FRAMEBUFFER,B);try{let ht=M.textures[b],dt=ht.format,pt=ht.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+b);let zt=Ni(ht);if(zt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-Q&&Z>=0&&Z<=M.height-W&&L.readPixels(F,Z,Q,W,mt.convert(dt),mt.convert(pt),It)}finally{vt.bindFramebuffer(L.READ_FRAMEBUFFER,K)}}},this.readRenderTargetPixelsAsync=async function(M,F,Z,Q,W,It,Ut,b=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B=Ot.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(B=B[Ut]),Array.isArray(B)&&(B=B[0]),B)if(F>=0&&F<=M.width-Q&&Z>=0&&Z<=M.height-W){let K=vt.getBoundFramebuffer(L.READ_FRAMEBUFFER);vt.bindFramebuffer(L.READ_FRAMEBUFFER,B);let ht=M.textures[b],dt=ht.format,pt=ht.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+b);let zt=Ni(ht);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,It.byteLength,L.STREAM_READ),L.readPixels(F,Z,Q,W,mt.convert(dt),mt.convert(pt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(L.READ_FRAMEBUFFER,K);let Qt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await nu(L,Qt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,It),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ae),L.deleteSync(Qt),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,Z=0){let Q=Math.pow(2,-Z),W=Math.floor(M.image.width*Q),It=Math.floor(M.image.height*Q),Ut=F!==null?F.x:0,b=F!==null?F.y:0;Yt.setTexture2D(M,0),vt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Ut,b,W,It),vt.unbindTexture()},this.copyTextureToTexture=function(M,F,Z=null,Q=null,W=0,It=0){let Ut,b,B,K,ht,dt,pt,zt,Ae,Qt=M.isCompressedTexture?M.mipmaps[It]:M.image;if(Z!==null)Ut=Z.max.x-Z.min.x,b=Z.max.y-Z.min.y,B=Z.isBox3?Z.max.z-Z.min.z:1,K=Z.min.x,ht=Z.min.y,dt=Z.isBox3?Z.min.z:0;else{let ve=Math.pow(2,-W);Ut=Math.floor(M.width*ve),b=Math.floor(M.height*ve),M.isDataArrayTexture?B=Qt.depth:M.isData3DTexture?B=Math.floor(Qt.depth*ve):B=1,K=0,ht=0,dt=0}Q!==null?(pt=Q.x,zt=Q.y,Ae=Q.z):(pt=0,zt=0,Ae=0);let Zt=mt.convert(F.format),ye=mt.convert(F.type),Nt;F.isData3DTexture?(Yt.setTexture3D(F,0),Nt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Yt.setTexture2DArray(F,0),Nt=L.TEXTURE_2D_ARRAY):(Yt.setTexture2D(F,0),Nt=L.TEXTURE_2D),vt.activeTexture(L.TEXTURE0),vt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),vt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),vt.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let Ge=vt.getParameter(L.UNPACK_ROW_LENGTH),de=vt.getParameter(L.UNPACK_IMAGE_HEIGHT),En=vt.getParameter(L.UNPACK_SKIP_PIXELS),en=vt.getParameter(L.UNPACK_SKIP_ROWS),Zr=vt.getParameter(L.UNPACK_SKIP_IMAGES);vt.pixelStorei(L.UNPACK_ROW_LENGTH,Qt.width),vt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt.height),vt.pixelStorei(L.UNPACK_SKIP_PIXELS,K),vt.pixelStorei(L.UNPACK_SKIP_ROWS,ht),vt.pixelStorei(L.UNPACK_SKIP_IMAGES,dt);let gi=M.isDataArrayTexture||M.isData3DTexture,Fi=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let ve=Ot.get(M),Ke=Ot.get(F),Cn=Ot.get(ve.__renderTarget),Be=Ot.get(Ke.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Cn.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Qe=0;Qe<B;Qe++)gi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.get(M).__webglTexture,W,dt+Qe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.get(F).__webglTexture,It,Ae+Qe)),L.blitFramebuffer(K,ht,K+Ut,ht+b,pt,zt,pt+Ut,zt+b,L.DEPTH_BUFFER_BIT,L.NEAREST);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Ot.has(M)){let ve=Ot.get(M),Ke=Ot.get(F);vt.bindFramebuffer(L.READ_FRAMEBUFFER,k),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,q);for(let Cn=0;Cn<B;Cn++)gi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.__webglTexture,W,dt+Cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ve.__webglTexture,W),Fi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ke.__webglTexture,It,Ae+Cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ke.__webglTexture,It),W!==0?L.blitFramebuffer(K,ht,K+Ut,ht+b,pt,zt,pt+Ut,zt+b,L.COLOR_BUFFER_BIT,L.NEAREST):Fi?L.copyTexSubImage3D(Nt,It,pt,zt,Ae+Cn,K,ht,Ut,b):L.copyTexSubImage2D(Nt,It,pt,zt,K,ht,Ut,b);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Fi?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Nt,It,pt,zt,Ae,Ut,b,B,Zt,ye,Qt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Nt,It,pt,zt,Ae,Qt.width,Qt.height,B,Zt,Qt.data):L.texSubImage3D(Nt,It,pt,zt,Ae,Ut,b,B,Zt,ye,Qt):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,It,pt,zt,Ut,b,Zt,ye,Qt.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,It,pt,zt,Qt.width,Qt.height,Zt,Qt.data):L.texSubImage2D(L.TEXTURE_2D,It,pt,zt,Ut,b,Zt,ye,Qt);vt.pixelStorei(L.UNPACK_ROW_LENGTH,Ge),vt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de),vt.pixelStorei(L.UNPACK_SKIP_PIXELS,En),vt.pixelStorei(L.UNPACK_SKIP_ROWS,en),vt.pixelStorei(L.UNPACK_SKIP_IMAGES,Zr),It===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&L.generateMipmap(Nt),vt.unbindTexture()},this.initRenderTarget=function(M){Ot.get(M).__webglFramebuffer===void 0&&Yt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Yt.setTextureCube(M,0):M.isData3DTexture?Yt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Yt.setTexture2DArray(M,0):Yt.setTexture2D(M,0),vt.unbindTexture()},this.resetState=function(){tt=0,Y=0,at=null,vt.reset(),C.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ol=class extends li{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ze;t.deleteAttribute("uv");let e=new We({side:tn}),n=new We,s=new Ii(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Se(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Pn(t,n,6),a=new ke;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Se(t,Ys(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Se(t,Ys(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Se(t,Ys(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Se(t,Ys(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Se(t,Ys(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Se(t,Ys(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ys(i){return new Ir({color:0,emissive:16777215,emissiveIntensity:i})}var Kr=new U;function bn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Kr.copy(t),Kr[n]=0,Kr.normalize();let c=.5*o/(o+a),h=1-Kr.angleTo(i)/l;return Math.sign(Kr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var di=class i extends Ze{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new U,m=.5/o;for(let A=0,x=0;A<u.length;A+=3,x+=2)switch(l.fromArray(u,A),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[A+0]=h.x*Math.sign(l.x)+c.x*r,u[A+1]=h.y*Math.sign(l.y)+c.y*r,u[A+2]=h.z*Math.sign(l.z)+c.z*r,f[A+0]=c.x,f[A+1]=c.y,f[A+2]=c.z,Math.floor(A/p)){case 0:_.set(1,0,0),d[x+0]=bn(_,c,"z","y",r,n),d[x+1]=1-bn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[x+0]=1-bn(_,c,"z","y",r,n),d[x+1]=1-bn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[x+0]=1-bn(_,c,"x","z",r,t),d[x+1]=bn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[x+0]=1-bn(_,c,"x","z",r,t),d[x+1]=1-bn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[x+0]=1-bn(_,c,"x","y",r,t),d[x+1]=1-bn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[x+0]=bn(_,c,"x","y",r,t),d[x+1]=1-bn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function qr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Yu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let p=Yu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Yu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?cn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Te(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var rg=new Float64Array(1),_v=new Int32Array(rg.buffer);var Ku={points:1031,faces:5970,size:.105,data:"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eQB5AHYAegB6AMYDeQB6AHYAfgBkA8oDegCfAJoAnQB6AMoDxgN9AH4AdgBuAHMAbQBJAHMAbgBJAEYAcwBLAEwATQBGAG8AcwBLAEYASQBMAEsASQBGAEsARwBLAE0AVABHAEsAVABGAHQAbwBQAHUARgBQAEYARwBQAEcATgB1AHQARgBTAE4ARwBTAEcAVAB1AFAAdgB2AHQAdQBQAH0AdgBQAE4AfQAPAAMAEAA6ADwAOwAPABAAFQAcABQAGQAQABYAFQAPABUAGABDAEUAGgAaABwAGwBFAEMARAAUABIAFQBFAEQAMgAUABwAEwAaABMAHAAYABUAEgAyADUARQBFADUANAAPABcABQA4ABoARQAYABcADwASABEAGAAYAAgAFwAIABgAEQA4ABMAGgA4AEUANAARABIANwA1ADYAOQA5ADQANQAXAAgABQA7ADcAMwAIABEAOwAIADsAPAARADcAOwAdACAATQAgAB0AHwA7ADMAOgAjAB8AJgAmAB8AHQADACoABABjADwAOgAoAB8AIwApACoAAwAqACgAIwADAAYAKQAgAB8AHgAeAE0AIAArAB8AKAAGAAcAKQAqACkAKAAFAAYAAwAtAB8AKwAFAAMADwAfAC0AHgApACsAKABSAB4ALQAFAAcABgAuAC0AKwArAAcALgArACkABwAsAAcABQAIACwABQAtAC4AUgBSAC4AWwAIADwALACAAH8AgQCoAIEAigAuACwAPACBAKgApQCAAIEApQB+AIAAegAsAC4ABwCAAGQDegCIAJMAiQB/AIAAfgCkAIAApQA8AGMALgCnAIgAiQCHAKYAqAB7AKIAhgBZAIcAigCoAIoAhwAxAC8AMAAvACIAXQCAAKQAZAMxAAAALwBdAD4ALwAMAAAAMQA+ADAALwAxADAACQAMAAkADQANAAkAPwA/ADAAPgAMADEACQANAD8AQAA/AD4APQBAAD8APQBAAD0AQgAMAAsAAAA9AEEAQgAwAD8ACQAKAAwADQACAAsADAAZAA0AQABAABsAGQAbAEAAQgAQAAIADgBDABsAQgAcABkAGwAaABsAQwANABkADgBtAHIAawBsAGsAcQBrAHIAcQBvAG0AcwByAG0AbwBxAHcAUwNxAHIAcABwAHcAcQBvAHAAcgBwAG8AdAB3AOECUwN0AHgAcABNAEwAHQB0AHkAeACCAIYAgwCCAIMAhQBwAHgAdwAeAFQATQBSAFQAHgBTAFQAUgCPAKoAjQCOAI0AqgCWAJgAqgDaA50AmgCWAKoAqwCdAJQAnACeAJQAnQCbAJcAlgCcAJQAkADeA5EAngCUAJIAkACRAJQAngCJAJMAkQCGAKIAowCqAKkAqwCXAJgAlgCSAJEAkwCjAKIAjAOjAIQAhgCEAIMAhgBnAGgARACSAJMAlQAyAEQAaACRAJIAlAAyAGgAaQCcAGgAnwCcAJ8AnQCSAJUAkAA2ADUAYQBhADUAMgBhAGIANgA5ADYAYgBhADIAaQBfAGkAYABfAGIAYQBoAJwAkABpAJAAYABoAJAAaQBhA6kAjwBpAF8AYQCaAJsAlgCsAJoAlgCfAJkAmgCZAJsAmgCNAFcAhQCPAI0AhQBcAD4AXQCPAIUAgwBXAF0AVQBcAF0AZQBXAGUAXQBlAFcAjgBXAI0AjgCOAKoAmACXAGUAjgBkAD0AXAA9AD4AXACXAGQAZQBlAGQAXACXAI4AmABmAGQAlwCPAIQAYQMOABYAEAAUAA4AGQAWAA4AFAAWABQAFQBaAGMAXgBfAGAAjABgAJAAlQCVAIgAjABgAJUAjABbAE8AUgB9AE4AUQBTAFEATgBTAE8AUQBSAE8AUwBaAFEATwBjAFsALgBjAFoAWwBaAE8AWwCZAa0AmAGeAa8AbwEYAbYAsgC4ABgBswCwALQAsQCxALQAGAG0ALMAGAGzALQAtQC2ABgBuAC5ALYAuAC4ALMAtQC5ALgAvAC6ALUAtAC8ALoAHAG4ALoAvAC0AL0AugAdAc0A6wC4ALUAugC9ALQASAGvAK0AmQGFAhwBugBIARsBvQCvAJkBbwHCAMUAwQDFAMQAwQDGADoBOAE6AcYAwwDHAMQAxQC6AL0AhQLGADgBygDFAMkAxwDxAMkAOwHyAMcAyQDPAMAAzgBhAc8AzgDyAMkA8QDRAPQA0ADRANMA9ADTANEAwADSAD0BUQFyAVAB1ADUAFEB2ABRAdQAUAHAAM8A0wBRAT0B2ADYANYA1ADOANUATQHbANYA2ADbANgARQHbANcA1gDXANsA2QA9AUUB2ABFAdoA2wBxAdQA1wDZANsASwHaAEcB3ADWANcA1ADaAEsB2wAuAdwARwFJAS4BRwFkAXsB5gDlAN4A5gBYAVcB6ABYAegAMgEyAeQAWAGeAd8AsQLhAJ8BngHhAJ4BsQI6AcwA3gBmAeYA3gCoAeEA4gDlAOMA5AB7AXcB4wDjAOUAewEsAecAMwHkAOcA5QDkADMB5wDmAHsB5QDnAN4A5QDpAOcAdAHeAOcA6QDuANsBRgLuAEYCDAFdAb4AzQC+AO0AzQDtAOsAzQC+AB8B7QAfAcgA7QDrAO0A8ADtAMgA8ADiALUCtwK3Am4B4gDhALUC4gAjAfMAIgFuAfsA8wDvAKgB4gBuAe8A4gDzAPsAIgEiAfsAIAHvAPMAIwHxACAB+wDyAPEA+wC3AO4AZwHzAO8AbgHIAA8B8ACeAW8B3wDQAPUA9gBKAfkAFAH3APUA+AD2AP0ATgH3APYA9QD5APUAFAH5APgA9QD9APYA9wD+APgA+gD5APoA+AD3APgA/AD4AP4A/AD9APcA/AACAfwA/gBVAQEB+gABAQIB/gBPAU4B/QD/AP0A/AD/APwAjQEBAf4A+gACAY0B/ACGAdEBcwJzAnwCAwEIAQUBfgEFAQcBigEFAQgBBgEHAQUBBAEKAQYBCAEKAQgBYwEEAQYBeQEKAXkBBgFAAdIACwEMAXkBCgHBAT4BugE+AcEBPwEFAQYBBAERARABnQHwACoBEAF8ARMBEQEQAREBEgHrABMBHQHyAPsAawESAesA8ADwABABEgHXABYBcQFuAbcC+wCjAR0BEwH0ABQB9QAXAbIAtgAVARYB9ADrABIBEwElARgBsgCyABoBnQEVAXEBFgGdASUBsgARARMBEgG9AIQChQIXARoBsgCEAhsBDgGEAr0AGwGoAe8ArAEfATwByAAeASABOwEeASIBIAG/ACEBHgEgAfEAOwGsASMBrQEhAb8AXgGsAe8AIwEiAR4BIQGtASMBIQEjASIBIQGwALEAJwEkAbEAJQEnASYBsAAlAbEAGAEkASUBKAEoASUBnQEkAScBsQAnASkBJgEkASsBJwEpAScBKwEkASgBKwEsATEBKQEoASoBKwErAS0BdAErASoBLQEQASoBKAF0ASwBKwEQASgBnQEqAfAADwEpASsBLAFJAbAAJgFJASYBLgEwAeAALgE3AeAA3QAuATcB3AAwASYBLwHgADcBLgEwAS4BJgHoAN0AMAEwAd0A4AAmASkBLwHoADABLwHkAOMAWAExAegALwEyAegAMQExAS8BKQEyATMB5ABQATQB7AAzATEBLAHsAMIBNQF3AVkB4wAxATMBMgFQAewANQE2ATcBVAFLATcBNgE4AToB3gDdAOgAVwGuAMoAOAGuADkBygDeAOkAOAHBALcAZwG3APUB3gH1AcEAxADBAPUBtwDEAGwB9QFsAccA8gDHAGwBxAA8AcoAOQH1AWwBCQJKARQBFgFKARYB1wA/AUABPgFAAT0B0gA9AUABPwENAT8BwQENAUEBPwFCAUEBDQE9AUEBRQFEAUIBQwFDAcEBDgFFAUIBRAFIAUMBGwFDAQ0BwQEbAUMBDgFIAUQBQwFCAQ0BQwFCAUUBQQFHAUUBRAFFAUcB2gBBAT0BPwG0AEYBSAFEAUkBRwHXANkASgG0ALAARgFGAUQBSAFJAUQBRgHZADYBSgH5AEoBNgFJAUYBsAA3AUsB3ABNAVsBYAFLATYB2QBLAdoA3ADSADUBCwFNAYkDWwH2AE4B1wNPAf8AAAFMAc4ATQHQAPYA1wNyATQBUAE1AdIAUQE1AVEBUAH5AFIB+gBWAfoAUgFSAfkANgFSAVQBVgH/AE8B/QBUAVIBNgFTAVUBVgFVAVMBAQFWAVUB+gBUAd0AVwFUATcB3QBZAVcBWAFZAVMBVwFaAQEBUwFWAVQBVwFZAVoBUwHqAGABYwJXAVMBVgFfAWAB6gBcAewANAHNAKUBXQGlAc0AHQH0ABYBFAH1ANAA9ABxARUBcwE4AekArgBfAeoAXAFMAWABXwFiAUwBXwFfAVwBNAFgAUwBTQFiAV8BNAHOAEwBYQFMAWIBYQFlAQoBYwFqAcEAZwHBAGoBywBoAe4ADAFqAWcB7gBqAWkBywBqAWgBaQHmAGYBZAEKAWUBaAEKAWgBDAFlAcsAaQFpAWgBZQHCAMEAywDDAMwAOgGzAmsBtwJqAe4AaAHeAMwAZgG5ALwAZAIZAW0BlgG3AmsB+wCZAWoCbwGWAW0BagI5AcgAPAHPAHAB0wBrAWwB8gBtARkBuQAVAfQAcAHTAHAB9AAtAQ8BrgAVAXABcwHIADkBDwFxAXMB1ADUAHMBcgFhAXABzwBzAWIBcgFzAXABYQFyAWIBNAFiAXMBYQF0Aa4A6QAqAQ8BLQGuAHQBLQGuAA8BOQF9AXsBCQEJAXsBZAE+AUABugG7AHoBogF0AecALAFYAeMAWQGtAHoBfAF/AYEBCQF7AX0BdwGBAX0BCQGTAYEBfwHRAYABBwF4AXoBrQCOAVoBgQEDAYYBcwLFA8ADLwOFAYQBkgHRAYYBgAEDAYMBhgGAAYYBigEEAdEBBwGAAYoBBwGHAZABiwF+AQUBigGFAZIBggGOAY0BAgGMAY0BiAGHAYQBhQGUAXYBiAEBAY4BAgGMAYgBdQGMAXUB/wCNAY4BiQGJAY4BkwGQAYcBhQGIAY8BlAGJAYgBjQGIAXYBdQGTAY4BgQGNAYwB/wCJAZABjwGCAZQBjwGIAYkBjwGQAYkBkwGPAZABhQGLAZMBfwGDAQMB/QOPAYUBggGCAZIBlAGLAZABkwGUAZIBrwODAf0DkQF8Av0DAwEMAUYCeQF2AawDqAMAAXUBdgGUAawDdgFBAgQBeQF1AQAB/wAXAbYAGQGsA5QBrwMXARkBlQG2ALkAGQGVAZYBlwGWAZUBGQEaARcBlQFqApkBlgGZAZgBlwGaAZUBmwGXAZsBlQGaARoBlQGbAZcBmAGZAZcBlgGdARoBmgGcAZ0BmgGcAZoBmwF8AZsBmAF8AZgBrQCbAXwBnAERAZ0BnAERAZwBfAG7ABMBfAG7AKMBEwF8AXoBuwCfAa8AngGgAXgBnwGgAZ8BoQGgAaIBeAF4Aa8AnwGgAaQBogGkAaABpwGkAaUBowEdAaMBpQGkAaoBpgGfAeEAqAGfAagBoQGqAaQBpwGiAaMBuwCpAacBoQGiAaQBowGpAagBrAGpAaEBqAGnAaABoQGmAasBXgGtASEBXgGtAV4BqwGqAasBpgGnAakBqgGpAa0BqgGtAasBqgGtAakBrAGBAXcBfQFZAXcBWgF4Aa0ArwB3AYEBWgFaAY4BAQF6AXgBogFGAkUCeQHcAdsB7gC3AOQB7gCCArsBsgGhArIBsQG0AfMBvgG5AV0CtAGyAbsBsQG6AQsBuAG6AUABCwG4AQsBwwFZAnMDgALDAYkCtgFbAr8B8wHDAbYBuAG9AbYBiQK3AbgBtgGkAoMCsgGuAYACcwPXAdgBNAK4AbcBugG3AbwBugHBAboBvAG3AbYBvQG7AbcBvQG8AbsBggIOAcEBvAHsAL4BwAHAAcIB7AC7AbwBtwHzAcABvgHEAcABSQLEAYkCwwHCAcQBwwELAcIBwwHCAcABxAHHAcUBzwHNAdkB9wHNAcwB2QHFAT8CyAE+AsUBMgLdAdMBywHFAccBMgI+AjICNQLLAc0B3QHIAc8BxQHZAcwBDAIzAscBygHHAckBygHMAc0BzgHLATgCyQE4AsoByQHPAc4BxwHPAcgBxgHOAcsByQHJAccBzgHOAc8BzAHNAcsBzgGvAbMBsAHMAc8BEQKvARYDswGwAWMCrwERAs8B4AHgAc8BxgG0AV0CWwJFA9UB1gFjAlsBrwHYAUQDSQPUAdgBSQPXAUQD2AHXATQC1QFFA9cB1QHyASUC1QFEAkYC2wHcAe4A5AHbAdwB2gHfAeMB5AHaAdwB4QHiAdwB5AHhAeAB2gHeAd8B5AHeAeQBtwDGAdoB4AHjAd8BBALjAeIB5AHiAeMBFAIUAuEB4gHiAeEB3AHlAZ0C8QHuAe8B8QHlAb8C5gHoAecB5gHoAYgC5wGQAosC6gHtAYsCkAKLAukB6gGNAosC7QGhArEB7AGxAesB7AHrAY0C7QHuAe0BkALuAewB6wHuAZAC7wHwAe4B8QHrAe0B7gHuAfAB7AFdArkBsAE4AssB0wH3Ad0BzQHzAbQBWwLQAfQBOALTAdABOAL2AX8C+gH4AfkB9gH4AfYB+wHCAvkB/QH7AQIC+AH9AfkBAAICAvsB/gH4AQICAwL5AfgBAAIAAgEC/QH4AQECAAIVAv0BAQIBAvgBAwIqAhUCAQK1AXkCBQJhAgYCBQIGAgQC3wEFAgYCBwK1AQgCCQLfAd4BBwIGAt8BBwIHAggCBQIFAggCtQH1AQgCBwIHAt4B9QEMArwC2QEJAggC9QGIAg0C5wEPAogChwKHArwCDAINAgoC5wELAocCDAIPAocCCwKIAg8CDQLMARECDAIPAhICDgIPAg4CDQISAg8CCwILAgwCEQILAhMCEgIQAuMBBAIUAhACEgIOAhICEAILAhECEwITAhQCEgIUAuMBEAITAuEBFALhARMC4AEXApUCFgIqAhoCFgITAhEC4AEZApQCFwKVAhcClAIcAhkCFwIYApQCGQIYArsCjwIaAhcCFgIZArsCGAIoAhoCKwKPApQCGAIcAhcCGgIoAiICGgIgAhwCHgIcAh0CGQIeAhwCGgIaAiICHgIcAiACHQIdArsCGQIgAh4C9wH0AdIB8gEfAiUC8gEgAtkBvALQAWwC9AEgArwCHQLZASAC9wEfAvIB0gHdAfcBIgIkAiUCHwIiAtMB3QH3AR4CIgLQASECKALQAdMBIQLTASICIQIBAgMCJwIDAgICTwItAiYCTwInAgMCTwJPAiYCJwJPAgIC/gEBAicCKgIsAicCJgImAi0CLgIVAioCFgInAiwCKwIlAtYB1QEaAioCKwIrAioCJwIsAi4CLwIuAiwCJgIrAiwCLwIwAi4CUQLAAi8CMAI0AtgBMQIxAtgBNwIoAisCLwIxAjMCNgIvAi4CMALUATcC2AE3AjICMQI3AnECMgLHATMCMgIyAnECNQLUAXECNwIxAjYCNAIxAjICMwI5AtUBNAI5AjYCOgLyAdUBOQIzAjoCNgLyATkCOgI4AvQB8gEzAsoBOgI6AjgC8gE5AjQCNgI8Aj0COwKzAR8DPQI6AsoBOAJZAjwCOwJZAjsCcwM+Aj8CxQE9Al0CsAGzAT0CsAE/Aj4CQAI/AkACQQJDAkQCPwI1AkACPgJCAj8CRAIEAUEC0QFBAkMCPwLGAUIC2gFCAkQC2gE7Aj0CHQNBAnAC0QFAAnACQQJ5AUMCQQLbAdoBRALIAUICxgE/AkICyAFFAkQCQwJ5AUUCQwJGAkQCRQLAAfMBvwHAAb8BSQJXAkoCvwFHAr8BSgK/AUcCSQJNAsQBSQLCAkoCSAJIAkoCVwLEAU0CTgJOAokCxAGRAkoCwgJHAkoC/wH/AUoCkQJNAkkCTAJMAkkCRwJMAk4CTQJHAksCTAJLAkcC/wFPAv4BugJPAlACLQJPAroCkwPpAU4CTAJRAlACIwKTAukBTAJLApMCTAIhAiICKAL/AVICSwJRAi0CUAJRAi4CLQLqAekBkwJUAikCVQLWASUCvQMkAr0DJQIpAr0DJAIfAikCJAIfAnICKQJUAlUCIwIpAnICVQJRAlUCMAKBAloCWQIjAlUCUQJ+AsICSAJsAlgC0gF+AkgCVgJWAoECfgJXAlYCSAJWAloCgQK/AVsCVwJbAlwCVwJcAlYCVwJcAlsCXQJaAjwCWQJWAlwCWgJiAl8CDQJeAloCXAJfAgoCDQJiAg0CDgJfAmICBAJfAgQCYAJiAg4CEAJhAnoCYAJ5AnoCYQJiAhACBAJ5AmECBQIEAgYCYAIGAmECYAK5AbQBYwLqAGMCtAFcAb4B7AC+AVwBtAHqALQBXAG5AGQCbQFjArABuQFkArgCdQJtAWQCaAJkAmcCaAJ1AmcCZAJmAmcCdQJoAmUCbQFnAmYCaAJtAWUCagJ1AnYCZgJlAmgCaQJrAmUCaQJrAm8BagJoAmYCaQJlAmsCagJrAmkC3wBrAt8AbwFcAj0CXgJdAj0CXAJeAj0CPAI8AloCXgJYAnICHwJtAnMCcAJ0AmwC0AFsAtIB9AFtAm8CcwIfAtIBWAJtAnACNQJtAnEC1AF0AtABKAJzAm8CfAJyAlgCbAJwAnMC0QFtAtQBbwI1AnACQAJVAr4CMAJtAjUCcQJsAsACcgJyAsACvgJuAmYCdgKrApYCbgK8AYMCDgF2AnUCqwKrAm4CdgI1AcIBCwFfAmACegJ5AngCegJ7Al8CegJ4AnkCdwLUAfsDbwJvAvsDfAL7A9QBSQN8AvsD/AOAAoECWQJ/AoAC+gGBAoACfwJ/AvkBfgJ/An4CgQL5AX8C9gF+AvkBwgKDArwBggKEAoMChgKGAoUChAKDAoICsgGGAoMCqAKGAqUChQIOAYMChAKoAoMCpAKFAqUCHAGeAqUChgK8ABwBpQK8AocCiALpAYoCTgKKAukBiwK9AYkCigK9AYoCjAKJAk4CigKLAo0CjAKMAooCiwKMArsBvQGxAY0C6wGxAbsBjQKMAo0CuwHqAY4CkAKQAo8CvQJSAv8BkQLvAZACvQK9AvEB7wGSApEC/QGTAksCUgKPApACjgJSApECkgKRAsIC/QGTAlICGwJSApICGwKSApUCGwIWApUCFQIVApUCkgKUAo4CkwLqAZMCjgKSAv0BFQKUAhsClQJfAnsCfQJfAn0CCgKXAnsCegKZAnsClwKYAn0CewIKAn0C5wF3AnkCtQGOApQCjwKcAngClgJ9Ap0C5gHmAecBfQJ6AngCnAKUApMCGwJ6ApwClwKcAqwCmQKZApoCewKcApkClwKsApwCqwKWAqsCnAJ7ApoCmAKaApkCrAKdAuUB5gGgApYCnwJ9ApgCnQKWAngCdwJuApYCoAJ3Ap8ClgKYApoCpwKiAqQCsgGyAaECogKhAuwBowKmAqICqQKqAqICowKmAqQCogKkAqYCqAKiAqECowKiAqoCqQKnAqMC7AHsAZsCpwKoAqYCqwLsAfABmwKrArgCqAKnAqkCqgKnAqoCowKrAqYCqQLwAfEBmwJ1ArgCqwKpAqcCmgKsAqsCqQKaAqwCqQKtAmkCZgKtAmYCrgKwAmkCrQKwAt8AaQJmAm4CrgKuAm4CoAKuAqACrwKyAt8AsAKwAq0CrgLfALICsQLhALECsgKfAq8CoAKuArMCsAKvArMCrgKyArACtAKwArMCtALhALICtQKfAncCtQGvArYCswK0ArUCsgK2Ap8CtQG1ArQCtwL+AVMCugK0ArMCtwKfArYCrwKbAvEBnQKbApgCpwKbAp0CmAK4AqUCngK4AmQCpQK8AKUCZAKoArgCngJ0AsACbAJVAnICvgKoAp4ChgL7AVMC/gHoAeYBvwJ0AigCLwL7AfwBUwL7AfoB/AHoAcECuQL8AfoBgAL7AfYB+gH8Aa4BsgOIArkCvAK5AogC6AHBAugBvwK7Ah0CvALBArsCuQK9AuUB8QG5ArsCvALBAo8CuwIwAr4CwAKuAfwBgAIvAsACdAK/Ar0CwQK9Ar8C5QHBAr0CjwJrAQkCbAG2AgkCawG2ArUBCQK2AmsBswJTAvwBsgNbAWMCYAHHAsQCxgLHAm8DxALFAscCxgLFAsMCxwLDAsUCjgPIAo4DxQLGAvIDxQLMArcDzwLGAsQC8QPIAsUC8gPxA9QCyQLxA8QC1ALLAsoClgMBBP4DzQLMAgAEtwP+A9MCzQJGA9EC3wLOAtECRgP+A8wC0wLSAnED0ALnAuoCRwPaAtACzQLPAtUCzAJGA98C5gLVAtMCzALkA84CRgPaAtIC0ALNAtcC2gLoAtgCBQPPArED1QLZAtMC1QLXAtMC3gLWAqEDBQPYAtECzgLTAtcCzQLSAtoC2wLYAugC7QLZAtUCdQPVArEDdQPSAtsCgAPSAoAD1ALTAtkC3gKBA9cC3gLhAuAC5AKBA94C2QLXAocD2gLgAuEC4gLaAocD2wLXAt0ChwPkAuACWAPjAmgDGAPhAuQCUwPWAgUD2AJTA+QC5QLzAu0C6ALlAuQC7APRAtgC7QLlAlIDUwO/A0oD7gLfAtEC7ALwAu8C3ANKA/AC8gL2AvQC9wLuAvIC8QLzAqQA7QL3AvgC9gJIA+8C8AL4AvcC/AJXA/cC9ALcA+8C6gJXA1YD9wL4AvAD9gL8Av0CeAP6AvkCVQP5AlYDVQP8AvsC+AL+AvkC+gL8AvkC/QL8AvcC+QL9Av4CdwNWA/kC9wL5Av4C/QIrA2AD/gJ3A/4CYAPIAwADBwNZAwcDWgPIAwcDWQNaAwcDCQMDAwYDAgPoAgIDZQMBAwkDBwMEAwYDoQMCA+gCAwMFAwMD6AKhA9YCDQMJAwoD/wIDAwUDBgMHAwADAgMGAwUDoQMKAwsD/wILA18D/wIGAwEDBwMHAwIDBgMJAwQDCgMGAwQDAQMMAw0DEwMMA6EDDQMJA/8CWgMJAwEDBAMMAwQDoQMMAw4DDwMRAxADCwMQAxEDEgMLAwoDBAMSAxUDPQMSAxEDFQMOAwwDEwMRAwsDBANCAz0DFQMUAwwDDwMRAwQDDAMVAxEDDAMUAxUDDANoA7MBFgNDAxQDDwMZAxgDFwNoAxYDFwMYA8sC3wMXAxgDaAMZAxcDigOvARcDFgPLAhgDGQOvAVsBFwOrAKwAlgAbA9oDmgBbAYoDFwOsAKsAGgOaAKwAGwOAA8kC1ALwAkoDSAPxAvIC6wLoAmUD8wLwAtwD2QPyAu4CSgPwAh4D8gLwAtkDHgP1AvICHgPyAvUC6wIqAyMDIgPsAtEC7QIlAxwD6wIiAyMDIQPWAykDJAMiAygDKgMbAywD9QKdAyMDVAMoAy0DKgMtAygDJwMqA1QDIwP1AiwDJQMsAykDJQNgAy0DXgMtAycDXgMqAy0DKwPHAzAD/QMuAzMDMAMxAzADMwMxA/0DMAMnAygDrgMFBDkDuAOvA5IBMgP9AzEDkQE2AzcDBgQ1AwYEOAO4AzkDOgMGBDcDOAM5AzUDOAM2A18DNwMQAzgDNwM7AzkDOAM8AzoDOQM8AzsDPgMSAzgDEAMQAzcDCwM7AzwDOQM7AzgDEgMLAzcDXwM9Az4DEgNEA0MDQAMSAz4DOwM9AzwDPgNDA0QDPwNCAxUDQwNDAw8DQAM/A0QD1wFJA0QDQANDA0UDQQNDA0EDQgNBA0UD1gE/A0UDQwM/A9cBRQNDAxUDFAOmA0kDQAOlAKgAYwNIA0oDRwNIA0cD6gLkA74DTgPvAkgD6gK+A+QDRgNHA0oDvwNLA00D2wNMA0sDTwPXA08DSwPYA9cDSwNLA0wDTQNLA9sD2ANPAwABTANPAU8D1wNPAdcDTgFQA0wDAAFMA1AD0gNPA08BAAFSA5ADbAArAy0DYAMmA+ECdwAiA9YDrgPrAvUCJQNsAHEAUwNSA2wAUwMbA1EDLANVA1YDVAPRA9YDzQNVA1QDKgNVAyoDKwOVA1QDVgMrA/4C+gIpAxwDJQPRAxwDKQNZA1oDWAPgAlkDWAP6AlUDKwNdA1gDWgNZA+ACyANYA10DWwNaA/8CXQNcA1sDXwNfAzYDXAP/Al8DXQN3A2ADXgNdA18DWwNeA2IDqQCpAGEDXgOrAKkAYgOkAKUA7AKoAKYAYwMnA2IDXgNjA+YC3wJjA+wCpQBiAycDtgNjA6YA5gJlA2QDpADfAuwCYwNlA6QA8wKkAOwC7QKzAWgDHwMdAx8DZgM9Ah8DHQMdA2YDIAMfA2gDZgPjAhgDfAMgA2YDZwNmA+MCfwM7Ah0DIAOEA2cDaQNmA38DZwNnA3IDIAMgA3MDOwLjAmYDaANnA38DaQN7A2oDegNyA2cDhANqA3sDGANqA2sD9AJqA/QCegN7A3wDGANsA1cD9AJtA2wDawP2AnoD9AJsA/QCawPaA/UCHgPaAxsD9QLEAm4D1ALEAm8DbgMaA6sAYgOsABoDGwNwA28DxwLlA3QDcAPDAuUCcANwA3QDbwNuA9IC1AJwA8cCwwJvA3QDbgNuA3ED0gKxA3MDcgOxA64BcwN1A7EDcgNyA9kCdQMgA3IDcwOEAKMAdwN2A6MAjAP9AnYDeAOjAHYDdwN2A4wDeANhA3cDXgN3A3YD/QJhA4QAdwN6A30DeQN/A+MCfAP2An0DegN9A/YC8AN+A3kDfQN5A34DgwOIA3wDeQPwA34DfQN7A3kDfAN6A3kDewOIA38DfAOEA2kDggOCA2kDhQPcAoQDgQNpA38DiAODA4YDeQN+A4ADgwPdAoIDhQOBA4ID3QLxA8kCfgOFA4YDhwOIA4UDaQOGA4MD2wKAA9sCgwOEA9wCcgOCA4EDhAOGA4gDeQOFA4cD3QKIA4YDhQN+A8kCgAOHA4YD2wKJA4oDWwHKAssCGQMZA4oDygKJA4sDigOLA8oCigOLA4kD1QBNAdUAiQPVAMoCiwOMA6EAeAOhAI0DeAOhAKAAjQONA8gCeAPIAo0DjgOPA8MCjgONA6AAjwNSA8MCjwONA48DjgNSA48DkAMaA2IDtgOPA6AAkANsA1YDVwMDBLgDkQMDBJMD1QORA5IDkwOTAwMEkQNWA2wDlQNtA5QDbAOVA2wDlAOWA5QDywKVA5gDVAOXA5QDlgOXA5sDmAObA5cDmQOUA5cDlQOXA5gDlQOZA5cDlgOaA5sDmQOaA5kDlgOdA1QDmAObA54DnQObA50DmAOeA5sDnAOaA+MDmwOeA5wDoAObA+MDnAOdAyEDIwMhA50DnwOgA00DywOgA58DngOfA50DngMNA9YCCAMNAwgDEwPbA00DnAPWAtgCCAPYAqIDCAPYAs4CpAOlAw4DogOlA6MDDgOjA6YDDwOiA9gCpAMTA6IDDgOiAxMDCAOjA6UDpAOgA5wDTQNOA6QDzgKiA6QDpQOjAw8DDgOmA6MD+wPkA04DzgKjA6QDpwPDA6QDTgOnA6QDwwNAAw8DpgMAAagDUAP0A1ADqAMAAXYBqAPUA1AD9AOsA68DqgOoA6kD9AOrA60DqgOsA6kDqAOqA60DqQOqA6kDrAOvA6sDqgOvAzIDNAOvAzQDqwM0A7ADqwOyA7EDtAOuAbEDsgOyA7MDUwKyA7QDswO1A7MDtAPPArQDsQO1A7QDtwO6AlMCswO3A7QDzwKSA1ACkwO5A5IDkQNQApIDIwKTA1ACTwK5A5EDuAOSA7kDugO5A7gDOgO5AzoDvAO6A1QCkgO6A7kDvANUAiMCkgNRAxsDGgNUAroDvAO7AzoDPAO9AykCvAM6A7sDvANBA7sDPQMpAlQCvAM9A7sDPAO8A7sDvQO9A7sDQQO+A8EDTgNBA9YBvQM9A0IDQQPEAy4DwwP5A8IDvwPBA8MDTgPBA8QDwwPCA8ADxQOwAzQDwAMwA8cDLgM0Ay8DwAPiAiYDxgOnA8MDLgPHA6cDLgPiAuECJgPGA8gD4gLGA8kDAAPGAwADyAPJA8YDygPMA8sDTQNlAwIDyQPJAwIDAAPKA2UDyQNlA8oDZAPNA9YDIQMhA58DzgPNAyEDzgPMA00DTAPLA84DnwPLA58DoAPMA0wD0gPMA84DywPOA9EDzQPOA8wDzwPPA9EDzgPPA8wD0APQA8wD0gPRA9AD1AMcA9ED8wPQA9ID1APzA9ED1APUA9IDUAPPA9AD0QO6AtUDkwPRAykD1gO1A7cD1QPVA7oCswO1A9UDswMDBNUDtwMsAyQDKQPiA+AD2APgA9EA0ADXA9gD4AOcA+MD2wMeA9kD2gMkAywDUQOeAJ0A2gOeANkD3gPaA9kDngDcA90D2QPdA94D2QORAN4D+gNrA98DbQPeA+oC+gPDAlID5QJqAxgD3wPqAt4D3QNqA98DawPdA9wD6gLLAm0D3wPbA+ID2APgA9AA1wOUA20DywLAANEA4APpAuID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"},qu={points:285,faces:1500,size:.16289,data:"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IEUpQl5JOYY9fkp4HaBAf1KKm0pnQTTlI5/PfRurAgD8tCTX+O6B3vTxDteEs2aGuY9ULnB6ckITbHs0r2vmN8pguCZOdrPkdKZw4x+wFNgEpE/d/Z+R3mmn2dcxrVrTjqYEzOCg4sWgls2/AafKwAGeTbxFmh62gZyqb8mv2XyBnxN77JUXgjiazIgul3aCeKO7uCOjAAABAAIAAQADAAIABAAFAAYABwAIAAkACgAJAAAACwABAAgAAQALAAwACAABAAAADAADAAEABQANAAYADgAEAAYADwAQABEAEgATABQAEgAUAA8AFAAQAA8AFQAWABIAFQASABcADwAXABIAFwAPAAQAGAAZAA4ADgAZABcAGQAaABUAGwAcABoAGwAaABgAHQAeABsAHwAdABgAIAAhACIAIgAjACAAIwAiACQAJQAmACcAJgAoAB0AHQAoAB4AKQAqACUAIQAlACcAKQArACoAKgArACgALAAtAC4ALgAvACwALAALAC0AMAAxADIAMAAtADEAMQAHADIAMQAtAAsAIQAzADQANQA2AC4ANwA1AC4ALQA3AC4ALAAvAAwALwA4AAwAOAA5AAwAOgAzACcAOgAnADsAOwAnACYAHwA8ACYAOwAmADwAPQA+AD8AQAA/AD4AQQBCAD4AMgBCADAAMgA+AEIAMgBAAD4AQwBAADIACQAKAEQARQBGAEcASABHAEkASQBHAEoASwBMAEoASQBKAE0AEgAWABMATgAUABMATwBQAEwATwBMAFEAUgBTAFQAUwBSABMAEwBVAFMAVQBWAFcAVgBVABMAVgATABYAWABZAFQAWABTAFoAUwBYAFQAWwBcAF0AXgBbAF8AXQBZAFsAXwBbAFkAYABcAFsAXgBhAFsAYgBXABwAYgAcABsAYwBkAFcAWgBkAGUAZABaAFcAZgBnAGMAYwBoAGYAZwBkAGMAYgBpAGoAHgBpAGIAawArAGwAawBtACsAKAArAG0AKABtAGkAbgBvADUAcABxAHIAcwB0AHUAdQB2AHMAcwBvAHQAdwBvAG4AeAB3AEIAQgB3AG4AeAB5AHcAPQB6AHsAegA9AHwAQQA9AHgAeABCAEEAPQBBAD4AfQB+AH8AgABwAIEAggCDAIAAgACDAIQAgACEACsAhQCGAIAAgQCFAIAAhwCIAIkAhwCJAHkAiQCKAHkAhwB5AHsAigB3AHkAhwB6AIgAewB6AIcAiwCMAI0AigCNAIwAigCMAHQAigB0AHcAjAB1AHQAjgCLAI8AjQCPAIsAkACRAJIAkQCQAIgAkwCIAJAAlACVAJYAkACSAJcAkwCQAJcAmACZAJQAmQCaAJQAmACUAJYAmACbAJwAnQCeAJ8AoAChAKIAfgCiAKMAogB+AKAAngCkAJ8AmQClAJoAiwCOAKYApQCnAKgAoQCaAKUAmQCpAKUAqgClAKkAqQCcAKsAqwCqAKkAqwCsAKoAqACnAJ4AngCnAK0ArACnAKoArgCvALAAsACvALEAsQCyALAAsACyALMAtACwALUAsACzALUAegCyALEAegB8ALIAfACzALIAswB8AD8AtAC2ALcAtAC1ALYAuAC2AEUAuQC6AK4AuQCuALcAuwC8AL0AtwCuALQAvgC8AL8AvgC/AGAAvgBgAGEAwAC+AGEAXgDAAGEAwQC8AMIAwQDCAMMAwwDAAMQAwwDCAMAAxQDGAK8ArgDFAK8ArgC6AMUAxwDFALoAyADJAMEAvQDBAMkAygDLAMgAyADMAMoAyADDAMwAzQCIAMYAzQDGAMUAsQDGAHoAzgDPANAAkQDOANAAxwDRAM4A0gDTANQA1QDWAJsAqwCcANYA1gDXAKsA1QDUANgAygDYANQAlgCVANkA1QCWANkA1QDZANIA2gDXANsA2wDcANoArADdAK0A3gDKAN8A3wDKAMwA3gDfAOAA1wDYAN4A1wDeANsA2wDeAOAA4QCDAOIA3ADjAN0A4wDkAOUA5gDlAOQA5QDnAOMA5wDlAIIA6ADkANwA6QDkAOgA6gDpAOgA5ADpAOYA5gDpAOsA6wDsAO0A7QDuAOsA7gDtAO8A7wDtAPAA8QDyAMQA8gDzAOoA6gDzAOwAAAACAPQABQAEABEAQwAHAAkACAAxAAsACQAIAAAA9QADAAwAOwA8APYA9QAMADkADgANAPYABgANAA4ABAAOABcAPAAYAA4A9gA8AA4ACgAAAPQA9wD0AAIA+AD0APcAVgAWABoAFQAaABYABAAPABEAPAAfABgAFwAZABUAHQAbABgAVgAaABwAGAAaABkAIwApACAAJAAiAPkA+QAiADQAKQAhACAANQD6ADYAcQBwACkAKQAjAHEAKAAmACUAKABpAB4AKQAlACEAKAAlACoALgD7AC8ADAALACwABwAxAAgALgA2APsAIgAhADQANAAzADoANwBuADUAMAA3AC0AJwAzACEAHwAmAB0ABwBDADIARgBLAEcARQC1AEYARwBLAEoACgBRAEQAUQAKAPQA+ABRAPQA/AD4APcAEwBSAE4ATQBKAFAAUABKAEwAUQD4AE8AVQBXAFoAVwBWABwAWgBTAFUAWABfAFkARQBHALgASAC4AEcAWwBhAGAA/QBeAGUAXwBlAF4A/QBkAGcAZAD9AGUAYgBqAFcAagBjAFcAXwBaAGUAWABaAF8AYwBqAGgAGwAeAGIAhABsACsAMABuADcAdwB0AG8AQgBuADAAPQB7AHgAoAB+AH0ApAB+AKMApAD+AH4A/gB/AH4AhQCkAJ4AKwBwAIAAKQBwACsA4QBsAIQAhQCtAIYA5wCGAK0AhgDnAIIAgACGAIIAkwCPAIkAjwCNAIkAjQCKAIkAeAB7AHkAjACmAHUAiADNAJEAiACTAIkAlwCPAJMAjgCPAJcAlgCbAJgAmACcAKkAmACpAJkAnwCiAJ0AogCfAKMAnwCkAKMAqAChAKUAoQCoAJ0AiwCmAIwAqACeAJ0AoQCdAKIAqgCnAKUAngCtAIUApwCsAK0ArgCwALQAPQA/AHwAtQBFALYAvAC+AMIAvwC8ALsAwADCAL4AwQC9ALwAwADxAMQAxgCxAK8A/wC6ALkAAAEBAckA/wDHALoAyAAAAckAywAAAcgAwwDIAMEAzgDNAMUAxgCIAHoAzgCRAM0AAAHLANMAzgDFAMcA0wABAQAB0QDPAM4AywDUANMAmwCWANUAnACbANYA2ADWANUA1wDWANgA0gDUANUA1ADLAMoAkQDQAJIA2gCrANcAqwDaAKwArADaAN0A3QDaANwArQDdAOcA8gDfAMwAzADDAMQA2ADKAN4A5QCDAIIAgwDmAOIAhACDAOEAbADhAGsA6wDiAOYA5wDdAOMA4wDcAOQA5gCDAOUA2wDoANwA6QDqAOwA7AACAe0A3wDyAOoA8gDMAMQA8gDxAPMA8QDsAPMA7ADxAAIB3wDqAOAA2wDgAOoA6ADbAOoA6wDpAOwAIwADAXEAswA/AAQBQAAFAT8ABQEEAT8ABQFAAEMABQFDAAkABQEJAEQABQEGAQQBBgEFAQcBBwFEAFEASwBGAAgBBAEGAQgBtQCzAAgBRgC1AAgBTABLAAcBCQEKAV4A/QAJAV4AZgALAQwBDAEJAf0ADAH9AGcACgENAQ4BDgELAQ8BDQEKAQkBDgENAQsBEAFmAGgAZwBmAAwBbQARAWkAEQFqAGkAEgEQARMBEwERARQBEAERARMBEQEQAWgAFQETARQBawAVAW0AFAFtABUBbwBzABYBbwAWATUAcwB2ABYBFwEYAX0AGQEYARcBGQEaAQMBcgBxABoBpAAbAf4ApACFABsBXgAKAcAA4QAcARUB6wDuABIBCgECAfEACgEOAQIB8ADtAA4BFgH6ADUAJAADASMABwEFAUQACAEGAQcBCAGzAAQBCAEHAUsAUQBMAAcBDQEMAQsBDAENAQkBEAEPAQsBCwFmABABEQFtABQB8AAPARABEQFoAGoAawDhABUBFQEcARMBfwAXAX0AFwEbARkBGQEDARgBJAAYAQMBcAByABoBcQADARoBfwD+ABsBGwEXAX8AGgEbAYEAGwEaARkBgQBwABoBgQAbAYUACgHxAMAA4QDiABwB4gDrABIB4gASARwBEgHuAO8AHAESARMBEAESAe8ADwHwAA4BDgHtAAIB7wDwABAB14gB2YkUl7j+pa0ggggNpa0ghvciAIEA/oED/4EC34fs8ogn1rBZpeBSoEA1gwvrj9rTl7j+mT7YsD+0mhe4pVfvsljQkDwHwWkhr2ASwG3003YLz3Pr3W8y5nkd0GBE9iJ69Cx39wt+9xp89vF+7k1j5VRc6DZw720++D5v8Vha+mNQ67Rk/Isy979t6Pd8/4EF/4EE/4EA7ht79/x/+a1f+uV8/Yow3BV4vBBq6Pd83BV4yEtWAIEC/4ECAIEDAIEDAIEBAIEBAIED7YXp/9iH9qyh8uWF+g+C6g+E2vKI4bOgx9GZ2iGLqe+ltAubwxOSw7CytAubvj6nwxOSw1m9wWPQ0m/Wzj2c2iGLz1mz9jKM+g+C6g+E+1Ce5kSY/gyC/jeO4Hv643jj2mrE6FmoCHvk+XbQ/n7w830V6Hz3AnYvBG8+Anoj/IMW9Yov9TRz9yN68iB696hbB4otE8Ft/+h9AIEDAYEBAIEBAoECAIEBAIED/+h9Dvd++gF/8lRf8TZy5mVI7HA5AmhI/kJt91laBIH/Jof4EoMJBIILNLpcG5xJGIkmUOVfP6E3XqsCZLfke9/9R5oZbtkye9/9fwgBbtkydhUrXg5UUOVfdTEBZkYdMAt1HTRwFwp8E8FtMuVyH/B6CwF/CRp8QhtpMuVyLkRhNB5wWDxFREdQSmEjMmM+FlhZFKOsEYfeA4TlAoEAAYEBAIH3/6mkAJm2/O2DCt2G/gyCHeyGLMuVCt2GDA+CHeyGAyaH/O2DBk+dHiiLDTaOHEyeE2GxNKO8FYTwSeCdMkCeMhCMP1e8TTisJ160Q5zYZNDCcw3LevneYf6ucw3LYf6uXznCcTPjW1j9Pm75VFjcevneNHMRKHfwInoGI3AwN2zaJmzKIXbe/Hgo6XoZC3klCX4J73Yr83wXAGxDGXvuCX72GHnh93/8DXrf9Hzp5Xz88X737nvmDmq7GHDKFHbUsqXWpeBSvBBqj9rTqe+l+uV89vF+9/x/mhe4/WWz+wd/MhCMSBubSeCd/nPL9Ax+AIH+/oEB94L04o/P94jXAma1/WOwB3rcD3PMAHHH73bU+HvkBn7vA38C8H4GB38EDH4MDHwW8M908vp+8M907Ap98CJ58x57930S"},Ju={points:387,faces:1500,size:.08342,data:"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gwCCAIcAiACDAIcAXwCJAIYAigCGAIkAiwCMAIkAiQCMAIoAjQCLAIkAjgCPAJAAAAAJAAUABwAJAAYAjwCRAJAAkgCTABMAkwCUABIAkwASABMAlAAQABIAFgAVAFIACwAYACAABwAIABkAGAAZABsAHQAjAB8AHQAfAAwAGAAeACAAGAAcAB0AHQAMACAAHQAgAB4AIgARACEAIgAhAHEAJACVAB8AIgAnABQAIgBxACcAJQCWAFkAlwA0ADEAMgAxADMAOwA2ACoAMgA4ADcAOgCYAAgAQABCADcAGQAIAJgAGgAZAJgAgQBEAEMAkQCZAJAASQBTADMADwAOAEgASgBLAA4AVwCaAFAATgBQAJoAWwBYABUAJQBbABUAWgBZAF0AJQBZAFsAWgBYAFsAXwCGAGQAXgBgAE8AYgBhAGAAYABhAFYAXwBkAGAAHABmAB0AZwAcABsAHABnAGYAaABnABsAaQAkACMAIwAdAGYAaQAjAGYAZgBsAGkAbQBrAGoAagBsAG0AawBtAG8AcgB0ACgAcwCVACQAmwB1AHQAeABZAJYAeAB6AHkAnAB+AD0AQACdAEEAnQCeAEEAfwCdAEAAfwBFAIAAhgCfAIUAhgCgAJ8AigCMAKAAXQBcAKEAoQBcAKIAeQCiAFwAegB7AHkAewCiAHkAoACGAIoAowCkAKUApgCnAKgApgCpAKoAqwCsAKMAowClAKsAqwCtAK4ArgCoAKwArgCvAKgAsACoAK8AsQCvAK4AsQCyAK8AsACzAKkAtAC1ALMAtgC0ALMAtwCzALAAsgC2AK8AsgC4ALYAuQC6ALsAvAC9ALkAvQC+ALoAvwDAAMEAwgDBAMMAxADFAMYAxADGAMcAxQDEAMgAyQDGAMUAxQDKAMkAywDMAM0AzgDLAM0AzwDQANEA0gDLAM4AzADLANMAywDUANUAugDWALsA1wDSAM4A2AC6AL4AugDYANkAvgDaANgAvgDbANwA3QDUANIA3QDeANQAsQDfAOAArQDfALEA4QDgAN8A4gDjAOAA5AC4AOMA5QDkAOMA5gDnAOUA4gDmAOgA6QDmAOIA4gDqAOkA6gDiAOEA6ADmAOUA6wDpAOoA7ADrAOoA7QDuAO8AwQDwAL8A8ADxAPIA8wDxAPAA8wDBAMIA9AD1APYA9wD2APgA+QD6APsA/AD0APoA+gD5APwA/QD+APUA/wDuAP0A/QAAAf8A/AAAAf0AAQG2AOQA5ADnAAEB5wACAQEBAgHnAOYAAwECAeYABAEFAQYBBwEIAQkBCgEEAQYBCwEMAQ0BDgEPARABEQESAQwBEwEUARUB2wATAdwAFgEXARgBFQEZARMBFgEaARcB+QAbARwBHQEeAdQAHwH5ABwBFwEgAR0BHQEgAR4BDQEhARUBFQEhARkBDQEMASEBDAEiASEBIwHvAP8A7wAjASQBIwH/ACUBHwH/AAABJgElAf8AJwEZASEBKAEgASkBKQEqASgBGgEqASkBowArAaQAKwGoAKcArAArAaMApwCmAKoAqACwAKYApgCwAKkAqwCuAKwAqAArAawAtwC2ALMAtwCwAK8AtwCvALYAuADkALYALAG5ALsAuQC9ALoA2wC+AL0ALQGlAKQAwwDAAC4BwwDBAMAAyADKAMUAyQAvAcYA0wAwATEBzADTADIBMAHTAMsA1QAwAcsA+QD7ABsB2QDWALoA2gC+ANwA0gDUAMsAsQDgALgA4ADjALgA4QDiAOAA4gDoAOMA5QDnAOQAsQC4ALIA5QDjAOgAAwHmAOkA7gD/AO8AsQCuAK0A8wDwAMEA8QAzAfIA9QD0APwALwHJADQB9AD2APcA9AD3ADUBNQH6APQA+wD6ADUB7gD+AP0A/AD5AAAB/AD9APUAHwEAAfkABQEEATYBvQC8ABQBNwENARQBCwENATcB6QA4AQMBOAHpAOsACQEIATkBDwEOAToBvQATAdsAFAETAb0AFAENARUB3gAdAdQAHQHeABgBFwEdARgBKQEgARcBEgEiAQwBHwEmAf8AIQEiAScBGgEpARcBOwFnAGgAPAE9AT4BPQFnAD4BPwFAAW4APQFlAGcAQQFuAEABcABCAXMAmwB0AEMBcABEAUIBRQFGAUQBRAFHAUIBQwFIAZsASQF3AEoBSQFLAXcAdwBMAXsATQFOAU8BUAFOAU0BUQFSAVABfwBTAZ0AfwCDAFMBVAFVAYMAgwBVAVMBVAGIAFYBiABXAVYBVgFXAVgBjABZAVoBWwFYAVwBXQFaAVkBXgGiAHsAXwFgAWEBTAFiAV4BXwFhAVkBiwBfAVkBXwGLAI0AWQFhAWMBOwE+AWcAbgBlAD8BPQE/AWUAbwBFAXAAQQFFAW8AQQFvAG4AQQFkAUUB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"};function Uc(i,t,e,n){let s=Math.max(0,e),r=Math.min(t,i+1.5*n,Math.sqrt(2*2.4*s));return[r,Math.min(r*n,s)]}function Zu({half:i,zone:t,lines:e,cars:n}){for(let u of n)u.v=u.speed,u.out=!1,u.held=!1;let s=u=>u.s+u.len/2,r=u=>u.s-u.len/2,o=u=>u>0?t[1]:-t[0],a=u=>s(u)<=e[u.dir]+.01&&u.v*u.v/(2*2.4)<=e[u.dir]-s(u)+.03,l=(u,f,d)=>{let p=n.filter(_=>_!==d&&!_.out&&_.dir===u);return f&&f.dir===u&&f!==d&&p.push(f),p},c=(u,f)=>Math.min(...l(u.dir,f,u).filter(d=>d.s>u.s).map(d=>r(d)-s(u)-.42),99),h=(u,f,d,p,_)=>l(u,p,_).every(m=>r(m)-.42>f+d/2||s(m)+.42<f-d/2);return{cars:n,room:c,free:h,clear:()=>n.every(u=>u.out||r(u)>o(u.dir)||u.held),step(u,f,d){for(let p of[...n].sort((_,m)=>m.s-_.s)){if(p.out){if(!h(p.dir,-i,p.len,d,p))continue;p.out=!1,p.v=p.speed*.6}p.held=f&&(p.held||a(p));let _=c(p,d);p.held&&(_=Math.min(_,e[p.dir]-s(p)));let m;[p.v,m]=Uc(p.v,p.speed,_,u),p.s+=m,p.s>=i&&(p.s=-i,p.out=!0)}}}}var ag={shop:[2.9,3.75,.7],market:[-2.6,3.2,1.9],bus:[-10.3,1.8,6.6],parking:[10.5,1.2,-.8],river:[-7.6,.7,-4.6]},lg={market:{by:"walk",path:[[-2.6,-5.6],[-2.6,2.55],[2.2,2.55],[2.2,2.3]],look:[-.3,0,-.6],far:25},bus:{by:"walk",path:[[-10.1,5.98],[-5.3,5.98],[-5.3,2.55],[2.2,2.55],[2.2,2.3]],look:[-3.7,0,2.2],far:29},car:{by:"car",path:[[13.2,3.65],[6.95,3.65],[6.95,-1],[9.4,-1]],look:[6.6,0,.6],far:27}};function cg(i,{sign:t="",labels:e={},still:n=!1,way:s="market",onLost:r}={}){let o=new Qs({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});o.toneMapping=ji,o.toneMappingExposure=1.02,o.shadowMap.enabled=!0,o.shadowMap.type=hi;let a=new li,l=new qe(24,1,1,90);a.add(new Ki(16777215,13481612,2.1));let c=new qi(16773330,2.7);c.position.set(-9,15,9),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.03,c.shadow.radius=4,Object.assign(c.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:1,far:45}),a.add(c);let h=11,u=()=>(h=h*16807%2147483647)/2147483647,f=C=>C[Math.floor(u()*C.length)],d=new We({vertexColors:!0,roughness:.85}),p=new ke,_=new ne,m=()=>{let C=[],X=(H,N,ut,st,J,_t=0,Ht=0,Dt=0,Kt=1)=>{let ae=H.index?H.toNonIndexed():H.clone();ae.clearGroups();for(let Jt of Object.keys(ae.attributes))Jt!=="position"&&Jt!=="normal"&&ae.deleteAttribute(Jt);_.set(N);let le=ae.attributes.position.count,ge=new Float32Array(le*3);for(let Jt=0;Jt<le;Jt++)_.toArray(ge,Jt*3);ae.setAttribute("color",new Te(ge,3)),p.position.set(ut,st,J),p.rotation.set(_t,Ht,Dt),p.scale.setScalar(Kt),p.updateMatrix(),C.push(ae.applyMatrix4(p.matrix))};return{put:X,box:(H,N,ut,st,J,_t,Ht,Dt,Kt,ae)=>X(new Ze(H,N,ut),st,J,_t,Ht,Dt,Kt,ae),soft:(H,N,ut,st,J,_t,Ht,Dt=.04)=>X(new di(H,N,ut,2,Dt),st,J,_t,Ht),done:(H=a,N=0,ut=0)=>{let st=new Se(qr(C),d);return C.forEach(J=>J.dispose()),st.castShadow=st.receiveShadow=!0,st.position.set(N,0,ut),H.add(st),st}}},A=(C,X,H,N,ut,st,J=0)=>{let _t=document.createElement("canvas");_t.width=Math.round(C*ut),_t.height=Math.round(X*ut),st(_t.getContext("2d"),_t.width,_t.height);let Ht=new Yn(_t);Ht.colorSpace=Ve,Ht.anisotropy=8;let Dt=new Se(new rn(C,X),new We({map:Ht,transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));return Dt.rotation.set(-Math.PI/2,0,J),Dt.position.set(H,.035,N),Dt.receiveShadow=!0,a.add(Dt),Dt},x=m(),E=15655887,y=9147291,D=13484200;x.soft(27.4,.9,20.4,13218705,0,-.52,0,.18),x.soft(27,.12,20,y,0,-.04,0,.05);let w=(C,X,H,N,ut=E)=>{x.soft(X-C,.16,N-H,D,(C+X)/2,.02,(H+N)/2,.05),x.box(X-C-.14,.02,N-H-.14,ut,(C+X)/2,.105,(H+N)/2)};w(-13.4,-8.8,-9.9,3),w(-13.4,-8.8,5.6,9.9),w(-6.4,5,-9.9,3),w(7.8,13.4,-9.9,3),w(-6.4,13.4,5.6,9.9),x.box(2.36,.02,19.96,7320516,-7.6,.03,0);for(let C=0;C<26;C++)x.box(.3+u()*.5,.006,.05,11918820,-8.3+u()*1.4,.045,-9.6+u()*19.2);for(let C of[-8.78,-6.42])x.box(.14,.26,20,12037016,C,.1,0);x.box(2.7,.14,4.5,13616046,-7.6,.09,4.3),x.box(2.7,.03,2.6,y,-7.6,.17,4.3);for(let C of[2.1,6.5]){x.soft(2.8,.34,.14,16050899,-7.6,.32,C,.03);for(let X of[-8.95,-7.6,-6.25])x.soft(.22,.52,.22,14734008,X,.38,C,.03)}let g=(C,X,H,N,ut=.028)=>x.box(H,.012,N,16446950,C,ut,X);for(let C=-13;C<13.2;C+=1.15)(C<-5.9||C>-4.6)&&g(C,4.3,.6,.07,C>-9.2&&C<-6.1?.192:.028);for(let C=-9.4;C<.4;C+=1.15)g(6.4,C,.07,.6);for(let C=3.25;C<5.5;C+=.42)g(-5.3,C,1.1,.22);for(let C=5.25;C<7.7;C+=.42)g(C,1.6,.22,1.1);g(-6.13,4.95,.14,1.16),g(-4.47,3.65,.14,1.16),g(7.12,2.45,1.24,.14),g(5.7,.75,1.24,.14),x.box(5,.02,5.2,10988460,10.55,.115,-1.2);for(let C=0;C<6;C++)x.box(.06,.012,1.7,16775920,8.25+C*.95,.132,-2.85);for(let C=0;C<6;C++)x.box(.06,.012,1.6,16775920,8.25+C*.95,.132,.55);x.box(.7,.05,1.5,12040629,7.95,.09,-1);let S=(C,X,H)=>{for(let[N,ut,st,J,_t]of[[.75,.05,.26,.32,0],[.75,.2,.04,.48,-.13]])x.box(N,ut,st,10118200,C+Math.sin(H)*_t,J,X+Math.cos(H)*_t,0,H);x.box(.6,.2,.18,5853770,C,.21,X,0,H)};S(-9.15,-3.2,Math.PI/2),S(-9.15,-.6,Math.PI/2),S(-6.05,8,-Math.PI/2);let P=(C,X,H,N=1)=>{C.put(new Fe(.05*N,.08*N,.7*N,7),9069122,X,.12+.35*N,H);let ut=f([6265432,7317599,5212757,8367708]);if(u()>.76){for(let st=0;st<3;st++)C.put(new _r((.5-st*.12)*N,.62*N,9),4882775,X,(.85+st*.36)*N,H);return}for(let[st,J,_t,Ht]of[[0,1.05,0,.45],[.24,.88,.1,.31],[-.22,.92,.12,.33],[.02,.95,-.24,.32]])C.put(new qn(Ht*N,2),ut,X+st*N,.1+J*N,H+_t*N,u(),u()*3)},I=m();for(let C of[-9.2,-7.6,-5.9,-4.3,-1.9,.5])P(I,-9.25,C,.85);for(let C of[-9,-7.2,-5.4,-3.4,-1.4,.6])P(I,-6.02,C,.62);for(let C of[7.4,9])P(I,-9.25,C,.85);for(let C of[-3.6,-1.2,1.2,3.8,8.6,10.8,12.8])P(I,C,5.98,.62);for(let C of[8.4,10.6,12.8])P(I,C,2.55,.62);for(let C of[-8.6,-6,-3.6])P(I,4.62,C,.6);P(I,13,-4.1,.8);let O=(C,X)=>{I.put(new Fe(.025,.035,1.5,8),3687231,C,.85,X),I.put(new mn(.1,12,8),16773572,C,1.65,X)};O(-6.1,2.6),O(.3,2.75),O(4.7,2.75),O(8,2.7),O(-9.1,2.7),O(-5.9,5.9),O(2.5,5.95),O(7.2,5.95),O(4.75,-1.6);let z=[],G=7311257,k=(C,X,H,N,ut,st,{roof:J="flat",shop:_t,door:Ht=!0}={})=>{let Dt=m(),Kt=.92,ae=ut*Kt+.12;Dt.box(H,ae,N,st,0,ae/2+.1,0),Dt.box(H+.06,.16,N+.06,10327434,0,.18,0);let le=(Jt,ue)=>{let ze=Math.max(1,Math.floor((Jt-.24)/.62)),Wt=Jt/ze;for(let Vt=0;Vt<ze;Vt++)ue(-Jt/2+Wt*(Vt+.5))};for(let Jt=0;Jt<ut;Jt++){let ue=.1+Jt*Kt+.55;Jt===0&&_t||le(H,Wt=>{Dt.box(.4,.52,.03,16512226,Wt,ue,N/2+.01),Dt.box(.31,.43,.04,G,Wt,ue,N/2+.018),Dt.box(.42,.04,.09,16512226,Wt,ue-.27,N/2+.03)});for(let Wt of[-1,1])le(N,Vt=>{Dt.box(.03,.52,.4,16512226,Wt*(H/2+.01),ue,Vt),Dt.box(.04,.43,.31,G,Wt*(H/2+.018),ue,Vt)});le(H,Wt=>Dt.box(.31,.43,.04,G,Wt,ue,-N/2-.015)),Jt&&Dt.box(H+.05,.05,N+.05,16512226,0,.12+Jt*Kt,0)}if(_t){Dt.box(H-.16,.56,.04,5600380,0,.45,N/2+.015),Dt.box(H-.06,.2,.1,_t,0,.93,N/2+.05);let Jt=Math.max(4,Math.round(H/.2));for(let ue=0;ue<Jt;ue++)Dt.box(H/Jt,.03,.42,ue%2?16775400:_t,-H/2+H/Jt*(ue+.5),.76,N/2+.22,.4);for(let ue=1;ue<4;ue++)Dt.box(.035,.56,.06,16512226,-H/2+H*ue/4,.45,N/2+.02)}else Ht&&(Dt.box(.36,.62,.05,8016182,H*.22,.41,N/2+.025),Dt.box(.52,.05,.26,16512226,H*.22,.79,N/2+.12));if(J==="flat")if(Dt.box(H+.1,.1,N+.1,16050899,0,ae+.14,0),Dt.box(H-.12,.02,N-.12,12171174,0,ae+.195,0),Dt.box(.42,.3,.34,15065816,-H*.2,ae+.34,-N*.15),Dt.put(new Fe(.12,.12,.02,14),8226178,-H*.2,ae+.5,-N*.15),u()>.45)Dt.put(new Fe(.22,.22,.4,16),f([8038325,15778396]),H*.22,ae+.39,-N*.18),Dt.put(new Fe(.06,.22,.1,16),15328470,H*.22,ae+.64,-N*.18);else for(let Jt=0;Jt<4;Jt++)Dt.put(new qn(.12,1),7317599,H*.1+Jt*.16,ae+.27,N*.24);else{let Jt=new Sn;Jt.moveTo(-N/2-.16,0).lineTo(N/2+.16,0).lineTo(0,N*.42).closePath(),Dt.put(new Kn(Jt,{depth:H+.24,bevelEnabled:!1}),J,-H/2-.12,ae+.1,0,0,Math.PI/2),Dt.box(H+.3,.08,.1,16512226,0,ae+.1+N*.42,0),Dt.box(.2,.5,.2,11563098,-H*.25,ae+N*.34,-N*.16)}let ge=Dt.done(a,C,X);ge.userData.at=Math.hypot(C-2,X)*.07,z.push(ge)},q=12610124,tt=6259348,Y=8097642;k(2.3,-8.5,2.2,2,2,15983556,{roof:q}),k(2.4,-5.7,2.2,2.1,3,14659729),k(2.3,-2.8,2.1,1.7,2,13884886,{roof:tt}),k(9,-8.3,2,2.2,3,15321509),k(11.8,-8.3,2.2,2.2,2,16048831,{roof:q}),k(9.1,-5.4,2.1,1.8,2,13359064,{roof:tt}),k(11.7,-5.4,2,1.9,3,14989720),k(-3.6,8,2.4,2,2,15850681,{roof:q}),k(-.6,8.1,2.2,2.1,1,13818831),k(2.4,8,2.1,2.1,2,15252890,{roof:tt}),k(5.3,8.1,2.2,2.2,1,16050381),k(8.3,8,2.1,2,2,13359064),k(11.3,8.1,2.3,2.2,1,15717292,{roof:Y}),k(-11.8,-8.2,2.2,2.1,2,15124388,{roof:tt}),k(-11.8,-5.3,2.1,2,3,15983814),k(-11.8,-2.4,2.2,2,2,14657930,{roof:Y}),k(-11.8,.8,2.2,2,2,15327948,{shop:4029850}),k(-11.9,8.4,2.2,1.9,2,15784376,{roof:q});{let C=m(),X=12072735,H=16774106;for(let le of[-4.1,-1.1])C.soft(.34,2.1,.34,H,le,1.15,1.75,.04),C.soft(.46,.2,.46,X,le,.22,1.75,.03),C.put(new mn(.14,14,10),16766822,le,2.32,1.75);C.soft(3.5,.62,.2,X,-2.6,2.1,1.75,.06);for(let le=0;le<9;le++){let ge=Math.PI*(le+.5)/9;C.box(.12+.36*Math.hypot(Math.sin(ge)*1.35,Math.cos(ge)*.5),.1,.24,le%2?H:X,-2.6+Math.cos(ge)*1.35,2.4+Math.sin(ge)*.5,1.75,0,0,Math.atan2(-.5*Math.cos(ge),1.35*Math.sin(ge)))}let N=C.done();N.userData.at=.25,z.push(N);let ut=document.createElement("canvas");ut.width=768,ut.height=128;let st=ut.getContext("2d");st.fillStyle="#fff6e2",st.font='112px "Do Hyeon",sans-serif',st.textAlign="center",st.textBaseline="middle",st.fillText(e.market||"",384,70,720);let J=new Yn(ut);J.colorSpace=Ve,J.anisotropy=8;let _t=new Se(new rn(2.9,.483),new wn({map:J,transparent:!0}));_t.position.set(-2.6,2.1,1.86),N.add(_t);let Ht=[14239791,15769644,7315530,15254330,10117024,15985106,14711634],Dt=[12072735,3107980,14722350,5212762,12999276];for(let le of[-1,1])for(let ge=0;ge<6;ge++){let Jt=m(),ue=Dt[(ge+(le>0?2:0))%5],ze=.6-ge*1.72;for(let Vt of[-.65,.65])for(let Re of[-.6,.6])Jt.box(.05,1.15,.05,8018492,Vt,.68,Re);for(let Vt=0;Vt<7;Vt++)Jt.box(1.62,.04,.21,Vt%2?16774884:ue,0,1.32,-.63+Vt*.21,0,0,le*.2);Jt.box(1.05,.42,1.25,11104573,-le*-.05,.32,0);for(let Vt=0;Vt<3;Vt++){let Re=f(Ht);Jt.box(.86,.08,.36,14199660,0,.57,-.4+Vt*.4);for(let Oe=0;Oe<8;Oe++)Jt.put(new qn(.075,1),Re,-.32+Oe%4*.21,.65,-.48+Vt*.4+Math.floor(Oe/4)*.15)}let Wt=Jt.done(a,-2.6+le*1.65,ze);Wt.userData.at=.3+ge*.06,z.push(Wt)}let Kt=m();for(let[le,ge,Jt,ue]of[[-2.9,-.6,3107980,15775292],[-2.3,-2.9,12999276,3811874],[-2.95,-4.6,5208667,9067060],[-2.25,.5,6969996,10130572]])Kt.put(new Wi(.11,.3,6,12),Jt,le,.42,ge),Kt.put(new mn(.11,14,10),15778715,le,.78,ge),Kt.put(new mn(.118,14,8,0,6.3,0,1.45),ue,le,.795,ge-.012);let ae=Kt.done();ae.userData.at=.7,z.push(ae)}{let C=m(),X=12146746,H=13068872,N=16511192,ut=11022106,st=2.5,J=2.2,_t=16766088;C.box(st+.4,.06,J+.6,14076075,0,.13,.14),C.box(st,1.3,J,X,0,.78,0);for(let Wt=0;Wt<6;Wt++)C.box(st+.012,.018,J+.012,14461836,0,.28+Wt*.2,0);C.box(st+.1,.09,J+.1,N,0,1.46,0),C.box(1.5,.62,.04,_t,.36,.82,J/2+.01);for(let Wt of[-.38,.1,.6,1.1])C.box(.05,.66,.06,ut,Wt,.82,J/2+.02);C.box(1.56,.06,.14,N,.36,.49,J/2+.04),C.box(.46,.94,.05,ut,-.82,.62,J/2+.02),C.box(.3,.48,.06,_t,-.82,.8,J/2+.025),C.box(.04,.62,1.4,_t,st/2+.01,.82,.12);for(let Wt of[-.56,-.1,.36,.8])C.box(.06,.66,.05,ut,st/2+.02,.82,Wt);C.box(1.7,.03,.52,ut,.36,1.2,J/2+.24,.4),C.box(.52,.03,1.5,ut,st/2+.24,1.2,.12,0,0,-.4);for(let Wt=0;Wt<10;Wt++)C.box(.17,.1,.02,Wt%2?N:ut,-.405+Wt*.17,1.05,J/2+.48),C.box(.02,.1,.15,Wt%2?N:ut,st/2+.48,1.05,-.555+Wt*.15);[[1.27,.55],[1.03,.72],[.79,.9],[.55,1.08],[.31,1.36]].forEach(([Wt,Vt])=>{C.box(Wt*2,Vt,.16,H,0,1.5+Vt/2,J/2-.05),C.box(Wt*2+.05,.05,.22,N,0,1.52+Vt,J/2-.05)});let Ht=new Sn;Ht.moveTo(-st/2,0).lineTo(st/2,0).lineTo(st/2,.28).lineTo(0,1.16).lineTo(-st/2,.28).closePath(),C.put(new Kn(Ht,{depth:J-.14,bevelEnabled:!1}),X,0,1.5,-J/2);let Dt=.88,Kt=Math.hypot(st/2,Dt),ae=Math.atan2(Dt,st/2);for(let Wt of[1,-1])for(let Vt=0;Vt<7;Vt++)for(let Re=0;Re<9;Re++){let Oe=-.12+Vt/6*(Kt+.08);_.set(4483452).offsetHSL((u()-.5)*.03,0,(u()-.5)*.08),C.box(.27,.045,.225,_.getHex(),Wt*(st/2-Oe*Math.cos(ae)),1.83+Oe*Math.sin(ae),-1.02+Re*.228,0,0,-Wt*(ae-.1))}for(let Wt of[-.56,.56])C.box(.34,.42,.04,16777215,Wt,2.03,J/2+.03),C.box(.26,.34,.05,_t,Wt,2.03,J/2+.035),C.box(.42,.08,.1,ut,Wt,1.78,J/2+.07);C.put(new Fe(.2,.2,.05,24),N,0,2.45,J/2+.04,Math.PI/2),C.box(.025,.14,.02,2824722,0,2.5,J/2+.075),C.box(.1,.025,.02,ut,.04,2.45,J/2+.075),C.box(.36,1.1,.36,X,.62,2.6,-.6),C.box(.44,.07,.44,N,.62,3.17,-.6),C.box(1.95,.34,.07,ut,.08,1.63,J/2+.09),C.box(1.1,.05,.3,12618320,.36,.4,1.62);for(let Wt of[-.14,.86])C.box(.05,.26,.26,10118200,Wt,.27,1.62);for(let Wt=0;Wt<5;Wt++)C.put(new Wi(.055,.1,5,10),13733701,-.06+Wt*.21,.47,1.62,0,0,Math.PI/2);for(let Wt of[-1.24,1.2])C.put(new Fe(.11,.08,.2,12),N,Wt,.24,1.36),C.put(new qn(.16,2),4885079,Wt,.46,1.36);let le=C.done(a,2.9,.75);le.userData.at=0,z.push(le);let ge=document.createElement("canvas");ge.width=768,ge.height=128;let Jt=ge.getContext("2d");Jt.fillStyle="#fff6e2",Jt.font='112px "Do Hyeon",sans-serif',Jt.textAlign="center",Jt.textBaseline="middle",Jt.fillText(t,384,70,740);let ue=new Yn(ge);ue.colorSpace=Ve,ue.anisotropy=8;let ze=new Se(new rn(1.8,.3),new wn({map:ue,transparent:!0}));ze.position.set(.08,1.63,J/2+.13),le.add(ze)}{let C=m();C.box(1.9,.06,.62,3107980,0,1.28,0);for(let H of[-.85,.85])C.box(.05,1.2,.05,3687231,H,.68,.24);C.box(1.7,.85,.03,12113370,0,.75,.25),C.box(1.2,.05,.24,10118200,0,.42,.08),C.box(.04,1.75,.04,3687231,1.15,.95,-.2),C.put(new Fe(.24,.24,.05,24),3107980,1.15,1.88,-.2,Math.PI/2,0,0),C.box(.24,.15,.07,16777215,1.15,1.89,-.2);let X=C.done(a,-10.9,6.6);X.userData.at=.5,z.push(X)}x.done().castShadow=!1;let at=I.done();at.userData.at=.35,z.push(at);let $=(C,X)=>(H,N,ut)=>{H.fillStyle="rgba(255,250,236,.95)",H.font=`700 ${X}px "Pretendard Variable",sans-serif`,H.textAlign="center",H.textBaseline="middle",H.fillText(C,N/2,ut/2)};A(3,.8,9.6,4.95,110,$(e.lane||"",72));{let C=A(1.1,1.1,10.6,-1,120,$("P",120));C.position.y=.14}let lt=(C,X)=>{let H=m(),N=X?2.5:1.15,ut=X?.78:.3;H.soft(.58,ut,N,C,0,.14+ut/2,0,.07),X?(H.box(.6,.27,N-.36,4612715,0,.62,0),H.box(.48,.3,.02,4612715,0,.6,N/2),H.box(.59,.08,N-.02,16774620,0,.36,0)):(H.soft(.5,.26,.62,4612715,0,.52,-.05,.07),H.soft(.48,.04,.5,C,0,.655,-.05,.02));for(let st of[-.27,.27])for(let J of[-N*.31,N*.31])H.put(new Fe(.115,.115,.09,14),3025705,st,.13,J,0,0,Math.PI/2);for(let st of[-.18,.18])H.box(.1,.07,.02,16774082,st,.32,N/2+.005),H.box(.1,.06,.02,12601912,st,.32,-N/2-.005);return H.done()},Et=(()=>{let C=document.createElement("canvas");C.width=C.height=64;let X=C.getContext("2d"),H=X.createRadialGradient(32,32,6,32,32,32);return H.addColorStop(0,"rgba(40,36,34,.42)"),H.addColorStop(.6,"rgba(40,36,34,.3)"),H.addColorStop(1,"rgba(40,36,34,0)"),X.fillStyle=H,X.fillRect(0,0,64,64),new wn({map:new Yn(C),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})})(),Rt=(C,X,H)=>{C.traverse(ut=>{ut.castShadow=!1});let N=new Se(new rn(X,H),Et);return N.rotation.x=-Math.PI/2,N.position.y=.022,C.add(N),C},ee=13.5,et=1.22,Tt=[[Rt(lt(3112340,!0),.9,2.8),4.95,1,.9,-9.5],[Rt(lt(14245962),.9,1.5),4.95,1,1.25,3.5],[Rt(lt(15909198),.9,1.5),3.65,-1,1.35,-4.5],[Rt(lt(16249574),.9,1.5),3.65,-1,1.1,8.5]],Bt=Zu({half:ee,zone:[-5.95,-4.65],lines:{1:-6.24,[-1]:4.36},cars:Tt.map(([,,C,X,H],N)=>({dir:C,speed:X,s:H,len:N?1.18:2.53}))}),Xt=([,C])=>C>2.6;for(let[C,X,H,N]of[[8824736,8.72,-2.75,0],[15775292,10.62,-2.8,0],[15328470,12.52,-2.7,0],[12999276,9.68,.6,Math.PI],[5204608,11.57,.55,Math.PI]]){let ut=lt(C);ut.position.set(X,.13,H),ut.rotation.y=N}let wt=Rt(lt(12072735),.9,1.5),Ft=new Je;a.add(Ft);{let C=m();C.put(new Wi(.11,.26,6,12),14245962,0,.47,0),C.put(new mn(.115,16,12),15778715,0,.79,0),C.put(new mn(.122,16,10,0,6.3,0,1.45),3811874,0,.805,-.015),C.box(.19,.24,.1,15909198,0,.5,-.13),C.done(Ft)}let be=[-.055,.055].map(C=>{let X=new Je;X.position.set(C,.32,0),Ft.add(X);let H=m();return H.put(new Fe(.042,.038,.28,8),3360079,0,-.14,0),H.box(.08,.05,.14,3025705,0,-.27,.025),H.done(X),X});Ft.scale.setScalar(1.25),Rt(Ft,.5,.5);let qt=new wn({color:14172971}),jt=new Pn(new Fe(.1,.1,.03,16),qt,90);jt.frustumCulled=!1,a.add(jt);let ce=new Se(new Tr(.3,.05,10,32),qt);ce.rotation.x=Math.PI/2,a.add(ce);let ot={};for(let[C,X]of Object.entries(lg)){let H=X.path.map(J=>J.slice());for(let J=0;J<3;J++){let _t=[H[0]];for(let Ht=0;Ht<H.length-1;Ht++){let[Dt,Kt]=[H[Ht],H[Ht+1]],ae=Math.hypot(Kt[0]-Dt[0],Kt[1]-Dt[1]),le=Math.min(.25,.45/ae/(J+1));Ht&&_t.push([Dt[0]+(Kt[0]-Dt[0])*le,Dt[1]+(Kt[1]-Dt[1])*le]),Ht<H.length-2&&_t.push([Kt[0]-(Kt[0]-Dt[0])*le,Kt[1]-(Kt[1]-Dt[1])*le])}_t.push(H[H.length-1]),H=_t}let N=[0];for(let J=1;J<H.length;J++)N.push(N[J-1]+Math.hypot(H[J][0]-H[J-1][0],H[J][1]-H[J-1][1]));ot[C]={...X,length:N[N.length-1],point(J){let _t=1;for(;_t<N.length-1&&N[_t]<J;)_t++;let Ht=Math.max(0,Math.min(1,(J-N[_t-1])/(N[_t]-N[_t-1]||1))),Dt=H[_t-1],Kt=H[_t];return[Dt[0]+(Kt[0]-Dt[0])*Ht,Dt[1]+(Kt[1]-Dt[1])*Ht,Math.atan2(Kt[0]-Dt[0],Kt[1]-Dt[1])]}};let ut=ot[C],st=[];if(X.by==="walk")for(let J=0;J<ut.length;J+=.05){let[_t,Ht]=ut.point(J);Ht>3&&Ht<5.6&&st.push(J)}ut.cross=st.length?[st[0]-.12,st[st.length-1]+.1]:null}let bt=(C,X)=>C>-8.95&&C<-6.25?.17:X>3&&X<5.6||C>5&&C<7.8&&X<3?.05:.15,xt=Object.entries(ag).filter(([C])=>e[C]).map(([C,X])=>{let H=document.createElement("span");return H.className="tag tag-"+C,H.textContent=e[C],i.parentNode.appendChild(H),{el:H,k:C,at:new U(...X)}}),At=ot[s]||ot.market,Ct=s,kt=0,Gt=0,se=0,$t=!1,fe=0,L=n?9:0,Ie=0,oe=0,_e=0,vt=0,Ee=0,Ot=1,Yt=1,T=0,v=0,V=!0,ct=!1,rt=new U(...At.look),Mt=At.far,yt=new U,it=new we,nt=C=>{L+=C,Ie+=C;let X=n?1:1-Math.exp(-C*3.2),H=n?1:1-Math.exp(-C*8);rt.lerp(yt.set(...At.look),X),Mt+=(At.far-Mt)*X,oe+=(vt-oe)*H,_e+=(Ee-_e)*H;for(let Vt of z){let Re=Math.max(0,Math.min(1,(L-.15-Vt.userData.at)/.75)),Oe=Re>=1?1:1+2.2*Math.pow(Re-1,3)+1.2*Math.pow(Re-1,2);Vt.scale.y=Math.max(.001,Oe),Vt.visible=Re>0}L<3&&(o.shadowMap.needsUpdate=!0);let N=L>1.5||n;fe=n?At.length:N?Math.min(At.length,fe+C*7):0;let ut=At.point(kt),st=!n&&At.by==="car"&&$t&&Xt(ut)?{dir:-1,s:-ut[0],len:et}:null,J=!n&&!!At.cross&&N&&kt>At.cross[0]-1.4&&kt<At.cross[1];n||Bt.step(C,J,st);let _t=!1;if(n)kt=At.length*.55;else if(N)if(kt>=At.length)(Gt+=C)>2&&(kt=Gt=se=0,$t=!1);else if(At.by==="car"){if(!$t&&Bt.free(-1,-At.point(0)[0],et)&&($t=!0,se=1,wt.rotation.y=ut[2]),$t){let Vt;[se,Vt]=Uc(se,2.1,st?Bt.room(st):99,C),kt+=Vt}}else{let Vt=kt+C*1.15;At.cross&&kt<=At.cross[0]&&Vt>At.cross[0]&&!Bt.clear()&&(Vt=At.cross[0]),_t=Vt>kt,kt=Vt}let Ht=Math.min(90,Math.floor(fe/.36));jt.count=Ht;for(let Vt=0;Vt<Ht;Vt++){let[Re,Oe]=At.point((Vt+.5)*.36),xn=n?1:.86+.24*Math.max(0,Math.sin(Ie*4-Vt*.55));jt.setMatrixAt(Vt,it.makeScale(xn,1,xn).setPosition(Re,bt(Re,Oe)+.02,Oe))}jt.instanceMatrix.needsUpdate=!0;let[Dt,Kt]=At.point(At.length),ae=n?1:1+Math.sin(Ie*3.4)*.12;ce.position.set(Dt,.2,Kt),ce.scale.set(ae,ae,1),ce.visible=fe>=At.length;let[le,ge,Jt]=At.point(Math.min(kt,At.length)),ue=At.by==="walk";Ft.visible=ue&&N,wt.visible=!ue&&N&&(n||$t),wt.visible&&wt.scale.setScalar(1.06*(n?1:Math.min(1,(kt+.1)/.8)));let ze=ue?Ft:wt;ze.position.set(le,bt(le,ge)-.02,ge);let Wt=Jt-ze.rotation.y;if(Wt=Math.atan2(Math.sin(Wt),Math.cos(Wt)),ze.rotation.y+=Wt*(n?1:1-Math.exp(-C*9)),ue){let Vt=_t?Math.sin(Ie*9):.15;be[0].rotation.x=Vt*.6,be[1].rotation.x=-Vt*.6,Ft.position.y+=Math.abs(Vt)*.03}Tt.forEach(([Vt,Re,Oe],xn)=>{let _n=Bt.cars[xn],mi=_n.s,ei=mi*Oe,Ai=Math.max(0,Math.min(1,(2-Math.abs(ei+7.6))/.6));Vt.position.set(ei,.02+Ai*.16,Re),Vt.rotation.y=Oe*Math.PI/2;let qs=Math.min(1,(13.3-Math.abs(mi))/.9);Vt.scale.setScalar(Math.max(.001,qs)),Vt.visible=!_n.out})},St=()=>{let C=-.2+oe,X=.79+_e,H=Ot/Yt<1.15,N=Mt*(H?1.22:1);l.position.set(rt.x+Math.sin(C)*Math.cos(X)*N,rt.y+Math.sin(X)*N,rt.z+Math.cos(C)*Math.cos(X)*N),l.lookAt(rt),o.render(a,l);for(let ut of xt){yt.copy(ut.at).project(l);let st=(yt.x*.5+.5)*Ot,J=(ut.wide||=ut.el.offsetWidth)/2+8,_t=Math.max(J,Math.min(Ot-J,st)),Ht=(-yt.y*.5+.5)*Yt,Dt=L>1.3&&st>0&&st<Ot&&Ht>34&&Ht<Yt-6;ut.el.style.transform=`translate(${_t.toFixed(1)}px,${Ht.toFixed(1)}px) translate(-50%,-100%)`,ut.el.style.opacity=Dt?1:0}},Lt=()=>{Ot=i.clientWidth,Yt=i.clientHeight,!(!Ot||!Yt)&&(o.setPixelRatio(Math.min(devicePixelRatio||1,2)),o.setSize(Ot,Yt,!1),l.aspect=Ot/Yt,l.fov=Ot/Yt<1.15?32:26,l.updateProjectionMatrix(),St())},R=C=>{v=0;let X=Math.min(.05,(C-T)/1e3||.016);T=C,nt(X),St(),j()},j=()=>{!n&&V&&!ct&&!document.hidden&&!v&&(v=requestAnimationFrame(R))},ft=()=>{n?(nt(.05),St()):j()},mt=null;i.addEventListener("pointerdown",C=>{mt={x:C.clientX,y:C.clientY,yaw:vt,pitch:Ee,id:C.pointerId},C.pointerType==="mouse"&&i.setPointerCapture(C.pointerId)}),i.addEventListener("pointermove",C=>{!mt||mt.id!==C.pointerId||(vt=Math.max(-.75,Math.min(.95,mt.yaw-(C.clientX-mt.x)/Ot*2)),C.pointerType==="mouse"&&(Ee=Math.max(-.3,Math.min(.55,mt.pitch+(C.clientY-mt.y)/Yt*1.1))),n&&ft())});for(let C of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(C,()=>{mt=null});return i.addEventListener("webglcontextlost",()=>{ct=!0,xt.forEach(C=>C.el.remove()),r&&r()}),document.addEventListener("visibilitychange",()=>{T=performance.now(),j()}),new IntersectionObserver(([C])=>{V=C.isIntersecting,T=performance.now(),j()}).observe(i),new ResizeObserver(Lt).observe(i),o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0,nt(0),Lt(),ft(),{go(C){!ot[C]||C===Ct||(Ct=C,At=ot[C],kt=Gt=fe=se=0,$t=!1,Ft.rotation.y=wt.rotation.y=At.point(0)[2],ft())},get frames(){return o.info.render.frame},get calls(){return o.info.render.calls},get now(){let C=At.point(Math.min(kt,At.length));return{cars:Tt.map(([X],H)=>({x:X.position.x,z:X.position.z,size:X.scale.x,...Bt.cars[H]})),mine:wt.visible?[C[0],C[1]]:null,person:Ft.visible?[C[0],C[1]]:null}}}}var pi=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),je=(i,t,e)=>i+(t-i)*e,Jr=(i,t,e)=>{let n=pi((e-i)/(t-i));return n*n*(3-2*n)},he=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},$u=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),o=u=>u*u*(3-2*u),a=o(i-n),l=o(t-s),c=o(e-r),h=(u,f,d)=>he(n+u,s+f,r+d);return je(je(je(h(0,0,0),h(1,0,0),a),je(h(0,1,0),h(1,1,0),a),l),je(je(h(0,0,1),h(1,0,1),a),je(h(0,1,1),h(1,1,1),a),l),c)},ju=["#f6dda9","#ecb968","#d58a35","#a9561b","#6b2f0f"].map(i=>new ne(i)),hg=new ne("#fbf1de"),Ks=new ne,ug=i=>{let t=pi(i)*3.999,e=Math.floor(t);return Ks.copy(ju[e]).lerp(ju[e+1],t-e)},tf=(i,t,e)=>{let n=[],s=[],r=[],o=[],a=new U,l=new U,c=new U;for(let f=0;f<=i;f++)for(let d=0;d<=t;d++){let[p,_,m,A,x=0]=e(f/i,d/t);n.push(p,_,m),r.push(f/i*3,d/t*2),ug(A).lerp(hg,x),s.push(Ks.r,Ks.g,Ks.b),a.x+=p,a.y+=_,a.z+=m}a.divideScalar(n.length/3);for(let f=0;f<i;f++)for(let d=0;d<t;d++){let p=f*(t+1)+d,_=p+t+1;o.push(p,_,p+1,_,_+1,p+1)}let h=new Ne;h.setAttribute("position",new Te(new Float32Array(n),3)),h.setAttribute("color",new Te(new Float32Array(s),3)),h.setAttribute("uv",new Te(new Float32Array(r),2)),h.setIndex(o),h.computeVertexNormals();let u=0;for(let f=0;f<n.length/3;f+=7)u+=c.fromBufferAttribute(h.attributes.normal,f).dot(l.fromBufferAttribute(h.attributes.position,f).sub(a));if(u<0){for(let f=0;f<o.length;f+=3)[o[f],o[f+1]]=[o[f+1],o[f]];h.setIndex(o),h.computeVertexNormals()}return h.computeBoundingBox(),h.translate(0,-h.boundingBox.min.y,0),h},Nc=({points:i,faces:t,size:e,data:n},s)=>{let r=Uint8Array.from(atob(n),c=>c.charCodeAt(0)).buffer,o=new Ne,a=0,l=(c,h)=>{let u=new c(r,a,h);return a+=u.byteLength,u};return o.setAttribute("position",new Te(Float32Array.from(l(Int16Array,i*3),c=>c/32767*e*s),3)),o.setAttribute("uv",new Te(l(Uint16Array,i*2),2,!0)),o.setIndex(new Te(l(Uint16Array,t),1)),o.setAttribute("normal",new Te(l(Int8Array,i*3),3,!0)),o},al=i=>{let t=i.index?i.toNonIndexed():i,e=t.attributes.position,n=t.attributes.normal,s=t.attributes.uv,r=[],o=[],a=[],l=()=>new U,c=l(),h=l(),u=(d,p)=>{let _=d.n.clone().add(p.n).normalize(),m=c.addVectors(d.p,p.p).multiplyScalar(.5).clone(),A=l();for(let x of[d,p])A.addScaledVector(x.n,h.subVectors(m,x.p).dot(x.n)*-.5);return{p:m.addScaledVector(A,.8),n:_,t:[(d.t[0]+p.t[0])/2,(d.t[1]+p.t[1])/2]}};for(let d=0;d<e.count;d+=3){let[p,_,m]=[d,d+1,d+2].map(y=>({p:l().fromBufferAttribute(e,y),n:l().fromBufferAttribute(n,y).normalize(),t:[s.getX(y),s.getY(y)]})),A=u(p,_),x=u(_,m),E=u(m,p);for(let y of[p,A,E,A,_,x,E,x,m,A,x,E])r.push(y.p.x,y.p.y,y.p.z),o.push(y.n.x,y.n.y,y.n.z),a.push(...y.t)}let f=new Ne;return f.setAttribute("position",new Te(new Float32Array(r),3)),f.setAttribute("normal",new Te(new Float32Array(o),3)),f.setAttribute("uv",new Te(new Float32Array(a),2)),f},fg=({bend:i,length:t,fat:e,turns:n,step:s,dark:r,taper:o})=>tf(150,44,(a,l)=>{let c=(l-.5)*Math.PI*2,h=(a-.5)*2,u=Math.sin(c)*.16*Math.sign(h||1),f=Math.abs(h)*n+.5+u*Math.min(1,Math.abs(h)*5),d=f-Math.floor(f),p=Jr(0,.14,d),_=$u(a*26,l*9,n),m=e*Math.pow(Math.max(0,1-Math.pow(Math.abs(h),2.1)),o)*(1+s*(p*(.55+.45*d)-.4))*(1+(_-.5)*.05)+.004,A=h*i/2,x=i?t/i:0,E=i?x*Math.sin(A):h*t/2,y=i?x*(1-Math.cos(A)):0,D=Math.sin(c)*m,w=Math.max(Math.cos(c)*m*.92,-m*.62),g=Jr(-.5,.9,Math.cos(c));return[E-Math.sin(A)*D,w,y+Math.cos(A)*D,r*(.42+.58*g)*(.62+.5*d)*p+.13+Math.sin(f*46)*.022+(_-.5)*.16]}),dg=()=>tf(120,72,(i,t)=>{let e=(i-.5)*2,n=(t-.5)*Math.PI*2,s=Math.cos(n),r=Math.sin(n),o=(f,d)=>Math.sign(f)*Math.pow(Math.abs(f),d),a=Math.pow(1-Math.pow(Math.abs(e),14),.45),l=$u(i*14,t*12,5),c=Math.pow(Math.abs(Math.cos(e*Math.PI*1.5)),.42),h=s>0?o(s,.55)*(.33+.19*c):o(s,.4)*.28,u=s>0?1+.07*c*Jr(0,.5,s):.96;return[e*.62*(.94+.06*a),h*a,o(r,.5)*.3*a*u,.2+Jr(.1,.4,h*a)*.34+Jr(.36,.52,h*a)*.16+(l-.5)*.12]});function Bv(i,{sign:t="",still:e=!1,first:n=1,onLost:s}={}){let r=new Qs({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});r.toneMapping=ji,r.toneMappingExposure=1,r.shadowMap.enabled=!0,r.shadowMap.type=hi,r.shadowMap.autoUpdate=!1;let o=new li,a=new qe(27,1,.5,60),l=new Vs(r);o.environment=l.fromScene(new ol,.04).texture,o.environmentIntensity=.42,l.dispose(),o.add(new Ki(15398399,14203278,.75));let c=new qi(16772304,2.3);c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.025,c.shadow.radius=5,Object.assign(c.shadow.camera,{left:-8,right:8,top:7,bottom:-5,near:1,far:30}),o.add(c);let h=(b,B=.7,K={})=>new We({color:b,roughness:B,...K}),u=(b,B,K=0,ht=0,dt=0,pt=o)=>{let zt=new Se(b,B);return zt.position.set(K,ht,dt),zt.castShadow=zt.receiveShadow=!0,pt.add(zt),zt},f=(b,B,K,ht=!0)=>{let dt=document.createElement("canvas");dt.width=b,dt.height=B,K(dt.getContext("2d"),b,B);let pt=new Yn(dt);return ht&&(pt.colorSpace=Ve),pt.anisotropy=8,pt},d=(b,B,K)=>{let ht=B/2;return b.moveTo(-ht,0),b.lineTo(-ht,K-ht),b.absarc(0,K-ht,ht,Math.PI,0,!0),b.lineTo(ht,0),b.closePath(),b},p=3.3,_=2.35,m=-.9,A=b=>{let B=f(512,512,K=>{K.fillStyle=b?"#000":"#a9c3cd",K.fillRect(0,0,512,512);for(let ht=0;ht<4;ht++)for(let dt=-1;dt<2;dt++){let pt=dt*256+ht%2*128,zt=ht*128;K.fillStyle=b?"#fff":`hsl(${198+he(ht,(dt+2)%2,1)*8} 42% ${84+he((dt+2)%2,ht,2)*5}%)`;for(let Ae of[0,512])K.beginPath(),K.roundRect(pt+4+Ae,zt+4,248,120,9),K.fill()}},!b);return B.wrapS=B.wrapT=yi,B.repeat.set(.72,.72),B},x=new Sn;x.moveTo(-17,-4).lineTo(17,-4).lineTo(17,9).lineTo(-17,9).closePath(),x.holes.push(d(new Xi,p+.14,_+.07));let E=u(new Kn(x,{depth:.35,bevelEnabled:!1,curveSegments:40}),[new bi({map:A(!1),bumpMap:A(!0),bumpScale:1.6,roughness:.28,clearcoat:.35,clearcoatRoughness:.25}),h(5909018,1)],0,0,m-.35);E.castShadow=!1;let y=[],D=new di(.4,.235,.52,2,.03),w=new ke,g=p/2+.2,S=_-p/2;for(let b=.13;b<S;b+=.25)for(let B of[-1,1])y.push([B*g,b,0]);for(let b=0;b<=22;b++){let B=Math.PI*b/22;y.push([Math.cos(B)*g,S+Math.sin(B)*g,B])}let P=new Pn(D,h(16777215,.85),y.length);y.forEach(([b,B,K],ht)=>{w.position.set(b,B,m+.02),w.rotation.set(0,0,K),w.updateMatrix(),P.setMatrixAt(ht,w.matrix),P.setColorAt(ht,Ks.setHSL(.028+he(ht,1,1)*.016,.62,.22+he(ht,2,3)*.08))}),P.castShadow=P.receiveShadow=!0,o.add(P);let I=f(512,512,b=>{b.fillStyle="#3a1d12",b.fillRect(0,0,512,512);for(let B=0;B<12;B++)for(let K=-1;K<7;K++)b.fillStyle=`hsl(${16+he(B,K,4)*8} 48% ${24+he(K,B,5)*12}%)`,b.fillRect(K*86+B%2*43+3,B*43+3,80,37)});I.wrapS=I.wrapT=yi;let O=new We({map:I,roughness:1,side:gn,emissive:16734740,emissiveMap:I,emissiveIntensity:.6}),z=d(new Sn,p,_).getPoints(30),G=4.2,k=[],q=[],tt=[],Y=0;z.forEach((b,B)=>{if(B&&(Y+=b.distanceTo(z[B-1])),k.push(b.x*1.025,b.y*1.018,0,b.x*.94,b.y*.94,-G),q.push(0,Y/3,G/3,Y/3),B){let K=B*2;tt.push(K-2,K-1,K,K-1,K+1,K)}});let at=new Ne;at.setAttribute("position",new Te(new Float32Array(k),3)),at.setAttribute("uv",new Te(new Float32Array(q),2)),at.setIndex(tt),at.computeVertexNormals();let $=u(at,O,0,0,m+.03);$.castShadow=!1;let lt=u(new rn(p,_),O,0,_/2,m+.05-G);lt.castShadow=!1,u(new Ze(p,.1,G+.4),h(4862505,.95),0,-.03,m-G/2-.1);let Et=b=>f(256,256,B=>{B.fillStyle=b?"#000":"#33241c",B.fillRect(0,0,256,256);for(let K=0;K<90;K++){let ht=he(K,1,6)*256,dt=he(K,2,6)*256,pt=20+he(K,3,6)*70,zt=he(K,4,6)>.72;b&&!zt||(B.strokeStyle=b?`hsl(${14+he(K,5,6)*16} 100% ${30+he(K,6,6)*22}%)`:`hsl(22 ${18+he(K,5,6)*16}% ${9+he(K,6,6)*17}%)`,B.lineWidth=b?1.5+he(K,7,6)*2:2+he(K,7,6)*5,B.beginPath(),B.moveTo(ht,dt),B.bezierCurveTo(ht+5,dt+pt*.3,ht-5,dt+pt*.7,ht+2,dt+pt),B.stroke())}}),Rt=new We({map:Et(!1),emissiveMap:Et(!0),emissive:16777215,emissiveIntensity:1.1,roughness:1}),ee=new We({roughness:1,map:f(128,128,b=>{b.fillStyle="#2a1b14",b.fillRect(0,0,128,128);for(let B=7;B>0;B--)b.fillStyle=B%2?"#5b3b26":"#46301f",b.beginPath(),b.ellipse(64+B%3,64,B*7.4,B*7,B,0,7),b.fill()})});for(let b of[-1,1])for(let[B,K,ht,dt,pt,zt,Ae]of[[1.3,.12,-2.35,.11,1.25,.1,0],[1.05,.11,-2.5,.1,1.1,-.12,0],[1.2,.3,-2.45,.1,1.05,.34,.05],[1.2,.12,-3.7,.12,1.1,-.2,0],[1.16,.31,-3.6,.1,.95,.2,-.04]]){let Qt=u(new Fe(dt*.92,dt,pt,14).rotateX(Math.PI/2),[Rt,ee,ee],b*B,K,m+ht+(b>0?.12:0));Qt.rotation.set(Ae,b*zt,he(B,K,b)*6,"YXZ"),Qt.castShadow=!1}let et=new Pn(new qn(.036,1),new wn({toneMapped:!1}),260);for(let b=0;b<260;b++){let B=b%2?1:-1;w.position.set(B*(1.18+(he(b,1,1)+he(b,7,1)-1)*.3),.03+he(b,2,1)*.035,m-1.72-he(b,3,1)*2.4),w.rotation.set(b,b*2,0),w.scale.setScalar(.5+he(b,4,1)*.8),w.updateMatrix(),et.setMatrixAt(b,w.matrix),et.setColorAt(b,Ks.setHSL(.015+he(b,5,2)*.05,1,.03+Math.pow(he(b,6,2),3)*.42))}w.scale.setScalar(1),o.add(et);let Tt=f(128,128,b=>{let B=b.createRadialGradient(64,64,0,64,64,64);B.addColorStop(0,"rgba(255,255,255,1)"),B.addColorStop(.4,"rgba(255,255,255,.45)"),B.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=B,b.fillRect(0,0,128,128)}),Bt=[];for(let b=0;b<12;b++){let B=new Ps(new Qi({map:Tt,color:b%3?16742940:16760906,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1}));B.position.set((b%2?1:-1)*(1.12-he(b,1,9)*.3),.4,m-2.4-he(b,2,9)*1.6),B.userData.p=he(b,3,9)*9,o.add(B),Bt.push(B)}let Xt=new Ii(16742950,26,9,1.8);Xt.position.set(0,1.35,m-2.4),o.add(Xt);let wt=new Ii(16751173,5,5,1.8);wt.position.set(0,.9,m+.5),o.add(wt);let Ft=new Je;o.add(Ft);let be=h(3093302,.5,{metalness:.7});u(new Kn(d(new Sn,p+.1,_+.05),{depth:.09,bevelEnabled:!1,curveSegments:30}),be,0,0,m-.47,Ft);for(let b of[.45,1.25])u(new Ze(p,.12,.05),h(4672592,.45,{metalness:.75}),0,b,m-.36,Ft);u(new di(.8,.1,.12,2,.04),h(12159557,.35,{metalness:.8}),0,.85,m-.33,Ft);let qt=f(1024,300,(b,B,K)=>{b.fillStyle="#c8371a",b.fillRect(0,0,B,K),b.strokeStyle="#ffe3a1",b.lineWidth=9,b.beginPath(),b.roundRect(22,22,B-44,K-44,22),b.stroke(),b.fillStyle="#fff6e2",b.font='172px "Do Hyeon",sans-serif',b.textAlign="center",b.textBaseline="middle",b.fillText(t,B/2,K/2+10,B-120)});u(new di(2.86,.86,.1,3,.05),h(13121306,.35),-.62,3.16,m+.08),u(new rn(2.8,.82),new bi({map:qt,roughness:.3,clearcoat:.6}),-.62,3.16,m+.135).castShadow=!1;let jt=new Je;jt.position.set(1.55,3.16,m+.02),o.add(jt),u(new Fe(.5,.5,.14,48).rotateX(Math.PI/2),h(2824722,.4),0,0,.05,jt),u(new rn(.88,.88),new We({transparent:!0,roughness:.4,map:f(256,256,b=>{b.fillStyle="#fffaf0",b.beginPath(),b.arc(128,128,127,0,7),b.fill(),b.fillStyle="#2b1a12",b.translate(128,128);for(let B=0;B<12;B++)b.fillRect(-4,-116,B%3?5:10,B%3?14:26),b.rotate(Math.PI/6)})}),0,0,.125,jt).castShadow=!1;let ce=(b,B,K,ht)=>{let dt=new Je;return dt.position.z=K,jt.add(dt),u(new Ze(b,B,.015),h(ht,.5),0,B/2-.05,0,dt),dt},ot=ce(.05,.28,.14,2824722),bt=ce(.032,.4,.158,13121306),xt=f(1024,1024,b=>{for(let B=0;B<8;B++){b.fillStyle=`hsl(${31+he(B,1,7)*5} 52% ${66+he(B,2,7)*7}%)`,b.fillRect(0,B*128,1024,128),b.fillStyle="rgba(110,62,24,.4)",b.fillRect(0,B*128,1024,2);for(let K=0;K<46;K++){b.strokeStyle=`rgba(130,78,34,${.05+he(B,K,8)*.11})`,b.lineWidth=1+he(K,B,3)*2;let ht=B*128+he(B,K,9)*126;b.beginPath(),b.moveTo(0,ht),b.bezierCurveTo(300,ht+he(K,1,B)*9-4,700,ht-he(K,2,B)*9+4,1024,ht),b.stroke()}}});xt.wrapS=xt.wrapT=yi,xt.repeat.set(3,1.5);let At=u(new Ze(34,.34,9),[0,0,new We({map:xt,roughness:.62}),0,h(12618318,.7),0].map(b=>b||h(13212256,.7)),0,-.18,m+4.5);At.castShadow=!1;let Ct=f(1024,512,b=>{for(let K=0;K<2600;K++){let ht=he(K,1,5)*6.3,dt=Math.pow(he(K,2,5),.7);b.fillStyle=`rgba(255,252,244,${.1+he(K,3,5)*.5})`,b.beginPath(),b.arc(512+Math.cos(ht)*dt*500,256+Math.sin(ht)*dt*245,.6+he(K,4,5)*3*(1.1-dt),0,7),b.fill()}let B=b.createRadialGradient(512,256,10,512,256,330);B.addColorStop(0,"rgba(255,252,244,.55)"),B.addColorStop(1,"rgba(255,252,244,0)"),b.fillStyle=B,b.fillRect(0,0,1024,512)}),kt=new Se(new rn(5.6,3.1),new We({map:Ct,transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));kt.rotation.x=-Math.PI/2,kt.position.set(0,.002,1.25),kt.receiveShadow=!0,o.add(kt);let Gt=new Je;Gt.position.set(-2.75,.2,.5),Gt.rotation.y=.24,o.add(Gt),u(new Fe(.19,.19,1.6,28).rotateZ(Math.PI/2),h(14264164,.5),0,0,0,Gt);for(let b of[-1,1])u(new Fe(.075,.09,.42,18).rotateZ(Math.PI/2),h(13121306,.4),b*1,0,0,Gt);let se=u(new Cr([[0,.02],[.3,.02],[.34,.06],[.56,.4],[.62,.52],[.58,.52],[.5,.4],[.3,.12],[0,.1]].map(b=>new gt(...b)),48),new bi({color:3107980,roughness:.25,clearcoat:.7,side:gn}),2.4,0,.1);u(new mn(.52,32,16,0,6.3,0,1.2).scale(1,.42,1),h(16775920,1),0,.27,0,se);{let b=[],B=[],K=(dt,pt,zt,Ae,Qt,Zt,ye,Nt)=>{w.position.set(zt,Ae,Qt),w.rotation.set(Zt,ye,Nt),w.updateMatrix(),dt.push(pt.applyMatrix4(w.matrix))};for(let dt=0;dt<7;dt++){let pt=[],zt=(dt-3)*.085,Ae=(dt-3)*.05;K(pt,new Fe(.012,.012,1.5,6),0,0,0,0,0,Math.PI/2);for(let Zt=0;Zt<11;Zt++)for(let ye of[-1,1])K(pt,new mn(.05,8,6).scale(1.5,.6,.6),-.72-Zt*.055,0,ye*.042,0,ye*.5,0);let Qt=qr(pt);K(b,Qt,0,.05+dt%3*.045,Ae,0,zt,0)}let ht=u(qr(b),h(14263361,.75),2.62,0,1.35);ht.rotation.y=.95,ht.scale.setScalar(.8),u(new Fe(.13,.13,.16,16).rotateZ(Math.PI/2).scale(1,.7,1.4),h(13121306,.7),.2,.09,0,ht)}let $t=new Je;o.add($t);let fe=new Sn,L=1.28;fe.moveTo(-L,1.02).lineTo(-L,-.72).quadraticCurveTo(-L,-1.15,-L+.45,-1.15).lineTo(L-.45,-1.15).quadraticCurveTo(L,-1.15,L,-.72).lineTo(L,1.02).closePath();let Ie=xt.clone();Ie.repeat.set(.3,.3);let oe=new We({map:Ie,color:15186305,roughness:.65});u(new Kn(fe,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.02,bevelSegments:2}).rotateX(-Math.PI/2),oe,0,.03,0,$t),u(new di(.24,.09,3.2,2,.04),oe,0,.055,2.6,$t);let _e={value:1},vt=fg({bend:.7,length:1.02,fat:.235,turns:2.3,step:.15,dark:.56,taper:.78}),Ee=dg();{let b=Ee.attributes.position;for(let B=0;B<b.count;B++)Ee.attributes.uv.setXY(B,(b.getX(B)+b.getZ(B))*1.5,(b.getY(B)-b.getZ(B)*.6)*1.5)}let Ot=Nc(Ku,5),Yt=al(al(Nc(Ju,13))),T=al(al(Nc(qu,4.1))),v=new Br,V=(...b)=>{let B={left:b.length,maps:b.map((K,ht)=>{let dt=new $e;return dt.flipY=!1,dt.anisotropy=8,dt.wrapS=dt.wrapT=ws,ht||(dt.colorSpace=Ve),dt}),load(){B.load=()=>{};let K=()=>{--B.left||(e&&!ei&&mi&&(Li(.05),F()),it.forEach(ht=>ht.load()))};b.forEach((ht,dt)=>v.load(new URL(ht,import.meta.url).href,pt=>{B.maps[dt].image=pt,B.maps[dt].needsUpdate=!0,K()},void 0,()=>{B.maps[dt].image=f(4,4,pt=>{pt.fillStyle=dt===1?"#8080ff":"#d9a05a",pt.fillRect(0,0,4,4)}).image,B.maps[dt].needsUpdate=!0,K()}))}};return B},ct=V("croissant.webp","croissant-bump.webp","croissant-shine.webp"),rt=V("rye.webp","rye-bump.webp"),Mt=V("baguette.webp","baguette-bump.webp"),yt=V("crust.webp","crust-bump.webp"),it=[ct,rt,Mt,yt],nt=(b,B,K={})=>{let ht=new bi({map:b.maps[0],normalMap:b.maps[1],color:new ne(...B),roughness:.75,...K});return ht.onBeforeCompile=dt=>{dt.uniforms.uBake=_e,dt.fragmentShader=dt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uBake;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(vec3(0.86, 0.72, 0.5) * (0.62 + 0.36 * diffuseColor.r), diffuseColor.rgb, smoothstep(0.0, 1.0, uBake));`)},ht},St=new wn({map:f(128,128,b=>{let B=b.createRadialGradient(64,64,10,64,64,64);B.addColorStop(0,"rgba(66,30,10,.75)"),B.addColorStop(.62,"rgba(66,30,10,.5)"),B.addColorStop(1,"rgba(66,30,10,0)"),b.fillStyle=B,b.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),Lt=b=>{let B=new Je;B.visible=!1,$t.add(B),B.userData.skins=[...new Set(b.map(K=>K[1]))];for(let[K,ht,dt,pt,zt,Ae,Qt,Zt,ye,Nt=[1,1,1]]of b){let Ge=new Je;Ge.position.set(dt,.1,pt),Ge.rotation.y=zt,Ge.userData.size=Ae;{let de=K.boundingBox||(K.computeBoundingBox(),K.boundingBox),En=new Se(new rn((de.max.x-de.min.x)*Nt[0]*1.22,(de.max.z-de.min.z)*Nt[2]*1.3),St);En.rotation.x=-Math.PI/2,En.position.set(Qt*(de.max.x+de.min.x)/2,-.012,(de.max.z+de.min.z)/2*Nt[2]),Ge.add(En)}u(K,nt(ht,Zt,ye),0,0,0,Ge).scale.set(Qt*Nt[0],Nt[1],Nt[2]),B.add(Ge)}return B},R={roughness:1,roughnessMap:ct.maps[2],aoMap:ct.maps[2],aoMapIntensity:.8,clearcoat:.22,clearcoatRoughness:.32},j=[1,1.18,1.12],ft={vertexColors:!0,roughness:.46,clearcoat:.4,clearcoatRoughness:.3,normalScale:new gt(1.3,1.3)},mt=[1,.86,.68],C=[Lt([[T,rt,-.58,.1,.42,1,1,[1.12,.92,.7]],[Ee,yt,.66,-.12,.62,.94,1,[1.2,1.16,1.06],ft]]),Lt([[Ot,ct,-.8,-.6,.5,1,1,[1.34,1.32,.86],R,j],[Ot,ct,.08,-.66,-.12,1.04,-1,[1.46,1.46,.98],R,j],[Ot,ct,.86,-.5,-.75,.98,1,[1.2,1.14,.74],R,j],[Ot,ct,-.52,.3,-.28,1.08,-1,[1.42,1.4,.92],R,j],[Ot,ct,.56,.38,.3,1.06,1,[1.32,1.26,.82],R,j]]),Lt([[-.74,-.5,.5,1,1.2],[.06,-.58,.42,1.04,1.28],[.82,-.46,.55,1,1.14],[-.72,.38,.44,1.04,1.26],[.08,.32,.56,1,1.18],[.84,.42,.4,1.05,1.22]].map(([b,B,K,ht,dt])=>[vt,yt,b,B,K,ht,1,[dt,dt*.98,dt*.9],ft])),Lt([[-.84,-.04,1.5,1,1,1.5],[-.3,0,1.62,1.03,-1,1.62],[.26,-.03,1.53,1,1,1.42],[.82,.02,1.64,1.02,-1,1.56]].map(([b,B,K,ht,dt,pt])=>[Yt,Mt,b,B,K,ht,dt,[pt*1.36,pt*.98,pt*.56],{roughness:.62},mt]))];C[n].userData.skins.forEach(b=>b.load());{let b=new Ze(.026,.02,.028),B=h(16777215,.3),K=vt.attributes.position,ht=vt.attributes.normal,dt=[];for(let pt=0;pt<K.count;pt++)ht.getY(pt)>.8&&Math.abs(K.getX(pt))<.3&&dt.push(pt);C[2].children.forEach((pt,zt)=>{let Ae=new Pn(b,B,24);Ae.castShadow=!0;for(let Qt=0;Qt<24;Qt++){let Zt=dt[Math.floor(he(Qt,zt,4)*dt.length)];w.position.set(K.getX(Zt)+ht.getX(Zt)*.006,K.getY(Zt)+.006,K.getZ(Zt)+ht.getZ(Zt)*.006),w.rotation.set(Qt,Qt*1.7,Qt*.6),w.scale.setScalar(.5+he(Qt,zt,9)*.5),w.updateMatrix(),Ae.setMatrixAt(Qt,w.matrix)}w.scale.setScalar(1),pt.add(Ae)})}let X=()=>C[Dt].userData.skins.some(b=>b.left),H=[];for(let b=0;b<12;b++){let B=new Ps(new Qi({map:Tt,color:16777215,transparent:!0,opacity:0,depthWrite:!1}));B.userData={x:(he(b,1,3)-.5)*1.9,z:(he(b,2,3)-.5)*1.3,p:b/12},o.add(B),H.push(B)}let N=[8,10,13,16],ut=1.3,st=m-1.75,J={in:.95,close:.3,open:.4,bake:1.9,out:1.15},_t={in:"close",close:"open",open:"bake",bake:"out",out:"rest"},Ht=n,Dt=n,Kt=e?"rest":"open",ae=0,le=0,ge=e?.4:0,Jt=N[n]*30,ue=0,ze=0,Wt=0,Vt=0,Re=0,Oe=0,xn=0,_n=0,mi=!0,ei=!1,Ai=b=>{Ht=b,C.forEach((B,K)=>{B.visible=K===b})};Ai(n);let qs=b=>b<.5?4*b*b*b:1-Math.pow(-2*b+2,3)/2,Li=b=>{le+=b,ae+=b,Kt==="rest"?Dt!==Ht&&(Kt="in",ae=0):ae>=J[Kt]&&!(Kt==="bake"&&X())&&(Kt==="close"&&Ai(Dt),Kt==="out"&&(ge=1),Kt=_t[Kt],ae=0);let B=Kt==="rest"?0:qs(pi(ae/J[Kt])),K=Kt==="rest"?ut:Kt==="in"?je(ut,st,B):Kt==="out"?je(st,ut,B):st;_e.value=Kt==="open"?0:Kt==="bake"?pi(ae/J.bake):1,$t.position.z=K,$t.position.y=Math.sin(pi((ut-K)/(ut-st))*Math.PI)*.05,Ft.position.y=Kt==="close"?je(_+.1,0,B):Kt==="open"?je(0,_+.1,B):_+.1,Ft.visible=Kt==="close"||Kt==="open";let ht=_e.value;for(let Qt of C[Ht].children){let Zt=Qt.userData.size,ye=je(.8,1,ht);Qt.scale.set(Zt*ye,Zt*je(.62,1,Math.min(1,ht*1.25)),Zt*ye)}ge+=((Kt==="rest"?.42:0)-ge)*(1-Math.exp(-b*(Kt==="rest"?.5:6)));let dt=e?1:.9+Math.sin(le*9)*.05+Math.sin(le*14.3)*.05,pt=Kt==="bake"?1.45:1;Xt.intensity=13*dt*pt,wt.intensity=3*dt*pt,O.emissiveIntensity=.42*dt*pt;for(let Qt of Bt){let Zt=(le*1.1+Qt.userData.p)%1;Qt.position.y=.2+Zt*.75;let ye=(.5-Zt*.28)*pt;Qt.scale.set(ye,ye*1.7,1),Qt.material.opacity=Math.sin(Zt*Math.PI)*.55}for(let Qt of H){let Zt=(le*.17+Qt.userData.p)%1;Qt.position.set(Qt.userData.x*(1+Zt*.3)+Math.sin(Zt*5+Qt.userData.p*9)*.16,.45+Zt*1.75,K+Qt.userData.z);let ye=.5+Zt*1.25;Qt.scale.set(ye,ye*1.25,1),Qt.material.opacity=Math.sin(Math.pow(Zt,.7)*Math.PI)*.3*ge}Jt+=(N[Dt]*30-Jt)*(e?1:1-Math.exp(-b*2.6)),ot.rotation.z=-Jt*Math.PI/180,bt.rotation.z=-Jt*12*Math.PI/180;let zt=pi((Jt/30-8)/8);c.position.set(je(-8,-4.5,zt),je(7.5,9,Math.sin(zt*Math.PI)),je(8,7,zt)),c.color.setRGB(1,je(.86,.78,zt),je(.7,.55,zt)),r.shadowMap.needsUpdate=!0;let Ae=e?1:1-Math.exp(-b*5);ue+=(Wt+Re*.05-ue)*Ae,ze+=(Vt+Oe*.02-ze)*Ae},Ui=new U(0,1.16,0),Ni=13,M=!1,F=()=>{let b=-.03+ue,B=.33+ze;a.position.set(Ui.x+Math.sin(b)*Math.cos(B)*Ni,Ui.y+Math.sin(B)*Ni,Ui.z+Math.cos(b)*Math.cos(B)*Ni),a.lookAt(Ui),r.render(o,a)},Z=()=>{let b=i.clientWidth,B=i.clientHeight;if(!b||!B)return;let K=b>760;r.setPixelRatio(Math.min(devicePixelRatio||1,K?1.75:2)),r.setSize(b,B,!1),a.aspect=b/B,Ni=M?5:K?13:14.5,a.fov=K?25:pi(2*Math.atan(.2/Math.min(1,b/B*1.02))*180/Math.PI,24,44),a.setViewOffset(b,B,K?-b*.19:0,M?0:K?B*.022:B*-.018,b,B),a.updateProjectionMatrix(),F()},Q=b=>{_n=0;let B=Math.min(.05,(b-xn)/1e3||.016);xn=b,Li(B),F(),W()},W=()=>{!e&&mi&&!ei&&!document.hidden&&!_n&&(_n=requestAnimationFrame(Q))},It=()=>{e?(Li(.05),F()):W()},Ut=null;i.addEventListener("pointerdown",b=>{Ut={x:b.clientX,y:b.clientY,yaw:Wt,pitch:Vt,id:b.pointerId},b.pointerType==="mouse"&&i.setPointerCapture(b.pointerId)}),i.addEventListener("pointermove",b=>{let B=i.getBoundingClientRect();Ut&&Ut.id===b.pointerId?(Wt=pi(Ut.yaw-(b.clientX-Ut.x)/B.width*1.6,-.5,.75),b.pointerType==="mouse"&&(Vt=pi(Ut.pitch+(b.clientY-Ut.y)/B.height*.9,-.17,.5)),e&&It()):b.pointerType==="mouse"&&!e&&(Re=(.5-(b.clientX-B.left)/B.width)*2,Oe=((b.clientY-B.top)/B.height-.5)*2)});for(let b of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(b,()=>{Ut=null});return i.addEventListener("webglcontextlost",()=>{ei=!0,s&&s()}),document.addEventListener("visibilitychange",()=>{xn=performance.now(),W()}),new IntersectionObserver(([b])=>{mi=b.isIntersecting,xn=performance.now(),W()}).observe(i),new ResizeObserver(Z).observe(i),Li(.001),Z(),It(),{pick(b){C[b]&&(Dt=b,C[b].userData.skins.forEach(B=>B.load()),e&&(Ai(b),Li(.05),F()))},get phase(){return Kt},close(b){this.pick(b),Ui.set(.02,.42,ut-.12),M=!0,Z(),Wt=.05,Vt=.3,Re=Oe=0},get frames(){return r.info.render.frame},get calls(){return r.info.render.calls}}}export{Bv as start,cg as startMap};
