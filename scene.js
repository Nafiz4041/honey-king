/* three.js, MIT License, (c) 2010-2026 three.js authors */
(()=>{var Qh=0,ac=1,eu=2;var zr=1,tu=2,tr=3,es=0,cn=1,xn=2,Li=0,nr=1,oc=2,lc=3,cc=4,Bn=5;var ys=100,nu=101,iu=102,su=103,ru=104,au=200,zn=201,ou=202,lu=203,hc=204,In=205,cu=206,hu=207,uu=208,du=209,fu=210,pu=211,mu=212,gu=213,xu=214,Oa=0,Ba=1,za=2,Zs=3,ka=4,Va=5,Ga=6,Ha=7,uc=0,_u=1,vu=2,ci=0,dc=1,fc=2,pc=3,mc=4,gc=5,xc=6,_c=7;var vc=300,Ms=301,ir=302,go=303,xo=304,Wa=1e3,ri=1001,Xa=1002,kt=1003,yu=1004;var kr=1005;var bt=1006,_o=1007;var hn=1008;var Ln=1009,yc=1010,Mc=1011,sr=1012,vo=1013,$n=1014,Jn=1015,un=1016,yo=1017,Mo=1018,Ss=1020,Sc=35902,bc=35899,wc=1021,Tc=1022,nn=1023,Ri=1026,Di=1027,Ac=1028,So=1029,ts=1030,bo=1031;var wo=1033,Vr=33776,Gr=33777,Hr=33778,Wr=33779,To=35840,Ao=35841,Eo=35842,Ro=35843,Co=36196,Po=37492,Io=37496,Lo=37488,Do=37489,Xr=37490,No=37491,Uo=37808,Fo=37809,Oo=37810,Bo=37811,zo=37812,ko=37813,Vo=37814,Go=37815,Ho=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,Zo=37821,$o=36492,Jo=36494,Ko=36495,jo=36283,Qo=36284,qr=36285,el=36286;var br=2300,qa=2301,Ua=2302,Ql=2303,ec=2400,tc=2401,nc=2402;var Mu=3200;var Ec=0,Su=1,Kn="",En="srgb",ms="srgb-linear",wr="linear",rt="srgb";var Fa=7680;var bu=519,wu=512,Tu=513,Au=514,Rc=515,Eu=516,Ru=517,Cc=518,Pc=519,Cu=35044,rr=35048;var Ic="300 es",On=2e3,Tr=2001;function xf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){let i=Ar("canvas");return i.style.display="block",i}var Ph={},$s=null;function Lc(...i){let e="THREE."+i.shift();$s?$s("log",e,...i):console.log(e,...i)}function Iu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=Iu(i);let e="THREE."+i.shift();if($s)$s("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=Iu(i);let e="THREE."+i.shift();if($s)$s("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Sr(...i){let e=i.join(" ");e in Ph||(Ph[e]=!0,Ne(...i))}function Lu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Du={[Oa]:Oa,[za]:Ga,[ka]:ka,[Zs]:Va,[Ba]:Ba,[Ga]:za,[Ha]:Ha,[Va]:Zs},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,Ya=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function vf(i,e){return(i%e+e)%e}function Dl(i,e,t){return(1-t)*i+t*e}function Nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yf(i,e){if(e.constructor===Float32Array)return i;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mf(i,e){if(e.constructor===Float32Array)return i;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bc=class Bc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bc.prototype.isVector2=!0;var Fe=Bc,oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],d=r[a+0],u=r[a+1],p=r[a+2],v=r[a+3];if(m!==v||o!==d||c!==u||h!==p){let g=o*d+c*u+h*p+m*v;g<0&&(d=-d,u=-u,p=-p,v=-v,g=-g);let x=1-l;if(g<.9995){let f=Math.acos(g),b=Math.sin(f);x=Math.sin(x*f)/b,l=Math.sin(l*f)/b,o=o*x+d*l,c=c*x+u*l,h=h*x+p*l,m=m*x+v*l}else{o=o*x+d*l,c=c*x+u*l,h=h*x+p*l,m=m*x+v*l;let f=1/Math.sqrt(o*o+c*c+h*h+m*m);o*=f,c*=f,h*=f,m*=f}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],m=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return e[t]=l*p+h*m+o*u-c*d,e[t+1]=o*p+h*d+c*m-l*u,e[t+2]=c*p+h*u+l*d-o*m,e[t+3]=h*p-l*m-o*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),m=l(r/2),d=o(n/2),u=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=d*h*m+c*u*p,this._y=c*u*m-d*h*p,this._z=c*h*p+d*u*m,this._w=c*h*m-d*u*p;break;case"YXZ":this._x=d*h*m+c*u*p,this._y=c*u*m-d*h*p,this._z=c*h*p-d*u*m,this._w=c*h*m+d*u*p;break;case"ZXY":this._x=d*h*m-c*u*p,this._y=c*u*m+d*h*p,this._z=c*h*p+d*u*m,this._w=c*h*m-d*u*p;break;case"ZYX":this._x=d*h*m-c*u*p,this._y=c*u*m+d*h*p,this._z=c*h*p-d*u*m,this._w=c*h*m+d*u*p;break;case"YZX":this._x=d*h*m+c*u*p,this._y=c*u*m+d*h*p,this._z=c*h*p-d*u*m,this._w=c*h*m-d*u*p;break;case"XZY":this._x=d*h*m-c*u*p,this._y=c*u*m-d*h*p,this._z=c*h*p+d*u*m,this._w=c*h*m+d*u*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],m=t[10],d=n+l+m;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-o)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>l&&n>m){let u=2*Math.sqrt(1+n-l-m);this._w=(h-o)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(l>m){let u=2*Math.sqrt(1+l-n-m);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+m-n-l);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zc=class zc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ih.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),h=2*(l*t-r*s),m=2*(r*n-a*t);return this.x=t+o*c+a*m-l*h,this.y=n+o*h+l*c-r*m,this.z=s+o*m+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zc.prototype.isVector3=!0;var X=zc,Nl=new X,Ih=new oi,kc=class kc{constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],m=n[7],d=n[2],u=n[5],p=n[8],v=s[0],g=s[3],x=s[6],f=s[1],b=s[4],y=s[7],T=s[2],A=s[5],_=s[8];return r[0]=a*v+l*f+o*T,r[3]=a*g+l*b+o*A,r[6]=a*x+l*y+o*_,r[1]=c*v+h*f+m*T,r[4]=c*g+h*b+m*A,r[7]=c*x+h*y+m*_,r[2]=d*v+u*f+p*T,r[5]=d*g+u*b+p*A,r[8]=d*x+u*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],m=h*a-l*c,d=l*o-h*r,u=c*r-a*o,p=t*m+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=m*v,e[1]=(s*c-h*n)*v,e[2]=(l*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*o)*v,e[5]=(s*r-l*t)*v,e[6]=u*v,e[7]=(n*o-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return Sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return Sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kc.prototype.isMatrix3=!0;var Oe=kc,Ul=new Oe,Lh=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sf(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:n,transfer:wr,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var Je=Sf();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=Ar("canvas")),Ns.width=e.width,Ns.height=e.height;let s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bf=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Fl(s[a].image)):r.push(Fl(s[a]))}else r=Fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var wf=0,Ol=new X,Vt=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=bt,a=hn,l=nn,o=Ln,c=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Yr(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=vc;Vt.DEFAULT_ANISOTROPY=1;var Vc=class Vc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],h=o[4],m=o[8],d=o[1],u=o[5],p=o[9],v=o[2],g=o[6],x=o[10];if(Math.abs(h-d)<.01&&Math.abs(m-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(u+1)/2,T=(x+1)/2,A=(h+d)/4,_=(m+v)/4,w=(p+g)/4;return b>y&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=_/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=w/r),this.set(n,s,r,t),this}let f=Math.sqrt((g-p)*(g-p)+(m-v)*(m-v)+(d-h)*(d-h));return Math.abs(f)<.001&&(f=1),this.x=(g-p)/f,this.y=(m-v)/f,this.z=(d-h)/f,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vc.prototype.isVector4=!0;var Ge=Vc,$a=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends $a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Er=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mo=class mo{constructor(e,t,n,s,r,a,l,o,c,h,m,d,u,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,h,m,d,u,p,v,g)}set(e,t,n,s,r,a,l,o,c,h,m,d,u,p,v,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=o,x[2]=c,x[6]=h,x[10]=m,x[14]=d,x[3]=u,x[7]=p,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),a=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*m,p=l*h,v=l*m;t[0]=o*h,t[4]=-o*m,t[8]=c,t[1]=u+p*c,t[5]=d-v*c,t[9]=-l*o,t[2]=v-d*c,t[6]=p+u*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*h,u=o*m,p=c*h,v=c*m;t[0]=d+v*l,t[4]=p*l-u,t[8]=a*c,t[1]=a*m,t[5]=a*h,t[9]=-l,t[2]=u*l-p,t[6]=v+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*h,u=o*m,p=c*h,v=c*m;t[0]=d-v*l,t[4]=-a*m,t[8]=p+u*l,t[1]=u+p*l,t[5]=a*h,t[9]=v-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*h,u=a*m,p=l*h,v=l*m;t[0]=o*h,t[4]=p*c-u,t[8]=d*c+v,t[1]=o*m,t[5]=v*c+d,t[9]=u*c-p,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,u=a*c,p=l*o,v=l*c;t[0]=o*h,t[4]=v-d*m,t[8]=p*m+u,t[1]=m,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=u*m+p,t[10]=d-v*m}else if(e.order==="XZY"){let d=a*o,u=a*c,p=l*o,v=l*c;t[0]=o*h,t[4]=-m,t[8]=c*h,t[1]=d*m+v,t[5]=a*h,t[9]=u*m-p,t[2]=p*m-u,t[6]=l*h,t[10]=v*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tf,e,Af)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Gi.crossVectors(n,Tn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Gi.crossVectors(n,Tn)),Gi.normalize(),fa.crossVectors(Tn,Gi),s[0]=Gi.x,s[4]=fa.x,s[8]=Tn.x,s[1]=Gi.y,s[5]=fa.y,s[9]=Tn.y,s[2]=Gi.z,s[6]=fa.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],m=n[5],d=n[9],u=n[13],p=n[2],v=n[6],g=n[10],x=n[14],f=n[3],b=n[7],y=n[11],T=n[15],A=s[0],_=s[4],w=s[8],R=s[12],C=s[1],I=s[5],B=s[9],F=s[13],P=s[2],G=s[6],Z=s[10],D=s[14],k=s[3],z=s[7],O=s[11],q=s[15];return r[0]=a*A+l*C+o*P+c*k,r[4]=a*_+l*I+o*G+c*z,r[8]=a*w+l*B+o*Z+c*O,r[12]=a*R+l*F+o*D+c*q,r[1]=h*A+m*C+d*P+u*k,r[5]=h*_+m*I+d*G+u*z,r[9]=h*w+m*B+d*Z+u*O,r[13]=h*R+m*F+d*D+u*q,r[2]=p*A+v*C+g*P+x*k,r[6]=p*_+v*I+g*G+x*z,r[10]=p*w+v*B+g*Z+x*O,r[14]=p*R+v*F+g*D+x*q,r[3]=f*A+b*C+y*P+T*k,r[7]=f*_+b*I+y*G+T*z,r[11]=f*w+b*B+y*Z+T*O,r[15]=f*R+b*F+y*D+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],m=e[6],d=e[10],u=e[14],p=e[3],v=e[7],g=e[11],x=e[15],f=o*u-c*d,b=l*u-c*m,y=l*d-o*m,T=a*u-c*h,A=a*d-o*h,_=a*m-l*h;return t*(v*f-g*b+x*y)-n*(p*f-g*T+x*A)+s*(p*b-v*T+x*_)-r*(p*y-v*A+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],m=e[9],d=e[10],u=e[11],p=e[12],v=e[13],g=e[14],x=e[15],f=t*l-n*a,b=t*o-s*a,y=t*c-r*a,T=n*o-s*l,A=n*c-r*l,_=s*c-r*o,w=h*v-m*p,R=h*g-d*p,C=h*x-u*p,I=m*g-d*v,B=m*x-u*v,F=d*x-u*g,P=f*F-b*B+y*I+T*C-A*R+_*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return e[0]=(l*F-o*B+c*I)*G,e[1]=(s*B-n*F-r*I)*G,e[2]=(v*_-g*A+x*T)*G,e[3]=(d*A-m*_-u*T)*G,e[4]=(o*C-a*F-c*R)*G,e[5]=(t*F-s*C+r*R)*G,e[6]=(g*y-p*_-x*b)*G,e[7]=(h*_-d*y+u*b)*G,e[8]=(a*B-l*C+c*w)*G,e[9]=(n*C-t*B-r*w)*G,e[10]=(p*A-v*y+x*f)*G,e[11]=(m*y-h*A-u*f)*G,e[12]=(l*R-a*I-o*w)*G,e[13]=(t*I-n*R+s*w)*G,e[14]=(v*b-p*T-g*f)*G,e[15]=(h*T-m*b+d*f)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,m=l+l,d=r*c,u=r*h,p=r*m,v=a*h,g=a*m,x=l*m,f=o*c,b=o*h,y=o*m,T=n.x,A=n.y,_=n.z;return s[0]=(1-(v+x))*T,s[1]=(u+y)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(u-y)*A,s[5]=(1-(d+x))*A,s[6]=(g+f)*A,s[7]=0,s[8]=(p+b)*_,s[9]=(g-f)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),l=Us.set(s[4],s[5],s[6]).length(),o=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,h=1/l,m=1/o;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=m,Wn.elements[9]*=m,Wn.elements[10]*=m,t.setFromRotationMatrix(Wn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=On,o=!1){let c=this.elements,h=2*r/(t-e),m=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),p,v;if(o)p=r/(a-r),v=a*r/(a-r);else if(l===On)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===Tr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=On,o=!1){let c=this.elements,h=2/(t-e),m=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),p,v;if(o)p=1/(a-r),v=a/(a-r);else if(l===On)p=-2/(a-r),v=-(a+r)/(a-r);else if(l===Tr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};mo.prototype.isMatrix4=!0;var yt=mo,Us=new X,Wn=new yt,Tf=new X(0,0,0),Af=new X(1,1,1),Gi=new X,fa=new X,Tn=new X,Nh=new yt,Uh=new oi,Zi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],m=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Ke(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ef=0,Fh=new X,Fs=new oi,Mi=new yt,pa=new X,_r=new X,Rf=new X,Cf=new oi,Oh=new X(1,0,0),Bh=new X(0,1,0),zh=new X(0,0,1),kh={type:"added"},Pf={type:"removed"},Os={type:"childadded",child:null},Bl={type:"childremoved",child:null},Cn=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Zi,n=new oi,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Oe}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Oh,e)}rotateY(e){return this.rotateOnAxis(Bh,e)}rotateZ(e){return this.rotateOnAxis(zh,e)}translateOnAxis(e,t){return Fh.copy(e).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oh,e)}translateY(e){return this.translateOnAxis(Bh,e)}translateZ(e){return this.translateOnAxis(zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(_r,pa,this.up):Mi.lookAt(pa,_r,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kh),Os.child=e,this.dispatchEvent(Os),Os.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pf),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kh),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Cf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let m=o[c];r(e.shapes,m)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),m=a(e.shapes),d=a(e.skeletons),u=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Cn.DEFAULT_UP=new X(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ps=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},If={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=h.position.distanceTo(m.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(If)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ps;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=vf(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zl(a,r,e+1/3),this.g=zl(a,r,e),this.b=zl(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=Uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return Je.workingToColorSpace(en.copy(this),e),Math.round(Ke(en.r*255,0,255))*65536+Math.round(Ke(en.g*255,0,255))*256+Math.round(Ke(en.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let m=a-l;switch(c=h<=.5?m/(a+l):m/(2-a-l),a){case n:o=(s-r)/m+(s<r?6:0);break;case s:o=(r-n)/m+2;break;case r:o=(n-s)/m+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=En){Je.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(ma);let n=Dl(Hi.h,ma.h,t),s=Dl(Hi.s,ma.s,t),r=Dl(Hi.l,ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Qe;Qe.NAMES=Uu;var li=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new X,Si=new X,kl=new X,bi=new X,Bs=new X,zs=new X,Vh=new X,Vl=new X,Gl=new X,Hl=new X,Wl=new Ge,Xl=new Ge,ql=new Ge,Yi=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),Si.subVectors(n,t),kl.subVectors(e,t);let a=Xn.dot(Xn),l=Xn.dot(Si),o=Xn.dot(kl),c=Si.dot(Si),h=Si.dot(kl),m=a*c-l*l;if(m===0)return r.set(0,0,0),null;let d=1/m,u=(c*o-l*h)*d,p=(a*h-l*o)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,bi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,bi.x),o.addScaledVector(a,bi.y),o.addScaledVector(l,bi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(Xl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),Si.subVectors(e,t),Xn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Xn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Bs.subVectors(s,n),zs.subVectors(r,n),Vl.subVectors(e,n);let o=Bs.dot(Vl),c=zs.dot(Vl);if(o<=0&&c<=0)return t.copy(n);Gl.subVectors(e,s);let h=Bs.dot(Gl),m=zs.dot(Gl);if(h>=0&&m<=h)return t.copy(s);let d=o*m-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(Bs,a);Hl.subVectors(e,r);let u=Bs.dot(Hl),p=zs.dot(Hl);if(p>=0&&u<=p)return t.copy(r);let v=u*c-o*p;if(v<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(zs,l);let g=h*p-u*m;if(g<=0&&m-h>=0&&u-p>=0)return Vh.subVectors(r,s),l=(m-h)/(m-h+(u-p)),t.copy(s).addScaledVector(Vh,l);let x=1/(g+v+d);return a=v*x,l=d*x,t.copy(n).addScaledVector(Bs,a).addScaledVector(zs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$i=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),xa.subVectors(this.max,vr),ks.subVectors(e.a,vr),Vs.subVectors(e.b,vr),Gs.subVectors(e.c,vr),Wi.subVectors(Vs,ks),Xi.subVectors(Gs,Vs),hs.subVectors(ks,Gs);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-hs.z,hs.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,hs.z,0,-hs.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-hs.y,hs.x,0];return!Yl(t,ks,Vs,Gs,xa)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,ks,Vs,Gs,xa))?!1:(_a.crossVectors(Wi,Xi),t=[_a.x,_a.y,_a.z],Yl(t,ks,Vs,Gs,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new X,new X,new X,new X,new X,new X,new X,new X],qn=new X,ga=new $i,ks=new X,Vs=new X,Gs=new X,Wi=new X,Xi=new X,hs=new X,vr=new X,xa=new X,_a=new X,us=new X;function Yl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let l=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),o=e.dot(us),c=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Ai=Lf();function Lf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Df(i){Math.abs(i)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),i=Ke(i,-65504,65504),Ai.floatView[0]=i;let e=Ai.uint32View[0],t=e>>23&511;return Ai.baseTable[t]+((e&8388607)>>Ai.shiftTable[t])}function Nf(i){let e=i>>10;return Ai.uint32View[0]=Ai.mantissaTable[Ai.offsetTable[e]+(i&1023)]+Ai.exponentTable[e],Ai.floatView[0]}var gs=class{static toHalfFloat(e){return Df(e)}static fromHalfFloat(e){return Nf(e)}},Rt=new X,va=new Fe,Uf=0,zt=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cu,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?Dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mf(e,this.array)}};var Cr=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Pr=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mn=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ff=new $i,yr=new X,Zl=new X,xs=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ff.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Zl)),this.expandByPoint(yr.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Of=0,Fn=new yt,$l=new Cn,Hs=new X,An=new $i,Mr=new $i,Bt=new X,gn=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xf(e)?Pr:Cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Mr.setFromBufferAttribute(l),this.morphTargetsRelative?(Bt.addVectors(An.min,Mr.min),An.expandByPoint(Bt),Bt.addVectors(An.max,Mr.max),An.expandByPoint(Bt)):(An.expandByPoint(Mr.min),An.expandByPoint(Mr.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Bt.fromBufferAttribute(l,c),o&&(Hs.fromBufferAttribute(e,c),Bt.add(Hs)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new X,o[R]=new X;let h=new X,m=new X,d=new X,u=new Fe,p=new Fe,v=new Fe,g=new X,x=new X;function f(R,C,I){c[R]=c[C]=c[I]=1,h.fromBufferAttribute(n,R),m.fromBufferAttribute(n,C),d.fromBufferAttribute(n,I),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,I),m.sub(h),d.sub(h),p.sub(u),v.sub(u);let B=1/(p.x*v.y-v.x*p.y);isFinite(B)&&(g.copy(m).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(B),x.copy(d).multiplyScalar(p.x).addScaledVector(m,-v.x).multiplyScalar(B),l[R].add(g),l[C].add(g),l[I].add(g),o[R].add(x),o[C].add(x),o[I].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,C=b.length;R<C;++R){let I=b[R],B=I.start,F=I.count;for(let P=B,G=B+F;P<G;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new X,T=new X,A=new X,_=new X;function w(R){A.fromBufferAttribute(s,R),_.copy(A);let C=l[R];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),T.crossVectors(_,C);let B=T.dot(o[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,B)}for(let R=0,C=n.count;R<C;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,l=new X,o=new X,c=new X,h=new X,m=new X;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,m=l.normalized,d=new c.constructor(o.length*h),u=0,p=0;for(let v=0,g=o.length;v<g;v++){l.isInterleavedBufferAttribute?u=o[v]*l.data.stride+l.offset:u=o[v]*h;for(let x=0;x<h;x++)d[p++]=c[u++]}return new zt(d,h,m)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,m=c.length;h<m;h++){let d=c[h],u=e(d,n);o.push(u)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let m=0,d=c.length;m<d;m++){let u=c[m];h.push(u.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],m=r[c];for(let d=0,u=m.length;d<u;d++)h.push(m[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jl=new X,Bf=new X,zf=new Oe,Yn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jl.subVectors(n,t).cross(Bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zf.getNormalMatrix(e),s=this.coplanarPoint(Jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kf=0,Ji=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=nr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=In,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new X,Kl=new X,ya=new X,Ma=new X,Ir=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kl.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(Kl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ya),l=Ma.dot(this.direction),o=-Ma.dot(ya),c=Ma.lengthSq(),h=Math.abs(1-a*a),m,d,u,p;if(h>0)if(m=a*o-l,d=a*l-o,p=r*h,m>=0)if(d>=-p)if(d<=p){let v=1/h;m*=v,d*=v,u=m*(m+a*d+2*l)+d*(a*m+d+2*o)+c}else d=r,m=Math.max(0,-(a*d+l)),u=-m*m+d*(d+2*o)+c;else d=-r,m=Math.max(0,-(a*d+l)),u=-m*m+d*(d+2*o)+c;else d<=-p?(m=Math.max(0,-(-a*r+l)),d=m>0?-r:Math.min(Math.max(-r,-o),r),u=-m*m+d*(d+2*o)+c):d<=p?(m=0,d=Math.min(Math.max(-r,-o),r),u=d*(d+2*o)+c):(m=Math.max(0,-(a*r+l)),d=m>0?r:Math.min(Math.max(-r,-o),r),u=-m*m+d*(d+2*o)+c);else d=a>0?-r:r,m=Math.max(0,-(a*d+l)),u=-m*m+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Kl).addScaledVector(ya,d),u}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(l=(e.min.z-d.z)*m,o=(e.max.z-d.z)*m):(l=(e.max.z-d.z)*m,o=(e.min.z-d.z)*m),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,m=e.x-a.x,d=e.y-a.y,u=e.z-a.z,p=t.x-a.x,v=t.y-a.y,g=t.z-a.z,x=n.x-a.x,f=n.y-a.y,b=n.z-a.z,y=Math.abs(o),T=Math.abs(c),A=Math.abs(h),_,w,R,C,I,B,F,P,G,Z,D,k;if(y>=T&&y>=A?(R=o,B=m,G=p,k=x,o>=0?(_=c,w=h,C=d,I=u,F=v,P=g,Z=f,D=b):(_=h,w=c,C=u,I=d,F=g,P=v,Z=b,D=f)):T>=A?(R=c,B=d,G=v,k=f,c>=0?(_=h,w=o,C=u,I=m,F=g,P=p,Z=b,D=x):(_=o,w=h,C=m,I=u,F=p,P=g,Z=x,D=b)):(R=h,B=u,G=g,k=b,h>=0?(_=o,w=c,C=m,I=d,F=p,P=v,Z=x,D=f):(_=c,w=o,C=d,I=m,F=v,P=p,Z=f,D=x)),R===0)return null;let z=_/R,O=w/R,q=1/R,te=C-z*B,fe=I-O*B,Y=F-z*G,se=P-O*G,_e=Z-z*k,Te=D-O*k,me=_e*se-Te*Y,Be=te*Te-fe*_e,xt=Y*fe-se*te;if(s){if(me<0||Be<0||xt<0)return null}else if((me<0||Be<0||xt<0)&&(me>0||Be>0||xt>0))return null;let Ce=me+Be+xt;if(Ce===0)return null;let ke=q*(me*B+Be*G+xt*k);return(Ce>0?ke<0:ke>0)?null:this.at(ke/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ka=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new yt,ds=new Ir,Sa=new xs,Hh=new X,ba=new X,wa=new X,Ta=new X,jl=new X,Aa=new X,Wh=new X,Ea=new X,tn=class extends Cn{constructor(e=new gn,t=new Ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Aa.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=l[o],m=r[o];h!==0&&(jl.fromBufferAttribute(m,e),a?Aa.addScaledVector(jl,h):Aa.addScaledVector(jl.sub(t),h))}t.add(Aa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(Sa.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Sa,Hh)===null||ds.origin.distanceToSquared(Hh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,u=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],x=a[g.materialIndex],f=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=f,T=b;y<T;y+=3){let A=l.getX(y),_=l.getX(y+1),w=l.getX(y+2);s=Ra(this,x,e,n,c,h,m,A,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=p,x=v;g<x;g+=3){let f=l.getX(g),b=l.getX(g+1),y=l.getX(g+2);s=Ra(this,a,e,n,c,h,m,f,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],x=a[g.materialIndex],f=Math.max(g.start,u.start),b=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let y=f,T=b;y<T;y+=3){let A=y,_=y+1,w=y+2;s=Ra(this,x,e,n,c,h,m,A,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let g=p,x=v;g<x;g+=3){let f=g,b=g+1,y=g+2;s=Ra(this,a,e,n,c,h,m,f,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Vf(i,e,t,n,s,r,a,l){let o;if(e.side===cn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===es,l),o===null)return null;Ea.copy(l),Ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Ra(i,e,t,n,s,r,a,l,o,c){i.getVertexPosition(l,ba),i.getVertexPosition(o,wa),i.getVertexPosition(c,Ta);let h=Vf(i,e,t,n,ba,wa,Ta,Wh);if(h){let m=new X;Yi.getBarycoord(Wh,ba,wa,Ta,m),s&&(h.uv=Yi.getInterpolatedAttribute(s,l,o,c,m,new Fe)),r&&(h.uv1=Yi.getInterpolatedAttribute(r,l,o,c,m,new Fe)),a&&(h.normal=Yi.getInterpolatedAttribute(a,l,o,c,m,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new X,materialIndex:0};Yi.getNormal(ba,wa,Ta,d.normal),h.face=d,h.barycoord=m}return h}var Ci=class extends Vt{constructor(e=null,t=1,n=1,s,r,a,l,o,c=kt,h=kt,m,d){super(null,a,l,o,c,h,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var fs=new xs,Gf=new Fe(.5,.5),Ca=new X,_s=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],m=r[5],d=r[6],u=r[7],p=r[8],v=r[9],g=r[10],x=r[11],f=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,x-p,T-f).normalize(),s[1].setComponents(c+a,u+h,x+p,T+f).normalize(),s[2].setComponents(c+l,u+m,x+v,T+b).normalize(),s[3].setComponents(c-l,u-m,x-v,T-b).normalize(),n)s[4].setComponents(o,d,g,y).normalize(),s[5].setComponents(c-o,u-d,x-g,T-y).normalize();else if(s[4].setComponents(c-o,u-d,x-g,T-y).normalize(),t===On)s[5].setComponents(c+o,u+d,x+g,T+y).normalize();else if(t===Tr)s[5].setComponents(o,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Gf.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new yt,ja=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _s),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _s),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qa=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qh=new yt,ic=new Ir,Pa=new xs,Ia=new X,Lr=class extends Cn{constructor(e=new gn,t=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;qh.copy(s).invert(),ic.copy(e.ray).applyMatrix4(qh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,m=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=d,v=u;p<v;p++){let g=c.getX(p);Ia.fromBufferAttribute(m,g),Yh(Ia,g,o,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(m.count,a.start+a.count);for(let p=d,v=u;p<v;p++)Ia.fromBufferAttribute(m,p),Yh(Ia,p,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Yh(i,e,t,n,s,r,a){let l=ic.distanceSqToPoint(i);if(l<t){let o=new X;ic.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Dr=class extends Vt{constructor(e=[],t=Ms,n,s,r,a,l,o,c,h){super(e,t,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nr=class extends Vt{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Vt{constructor(e,t,n=$n,s,r,a,l=kt,o=kt,c,h=Ri,m=1){if(h!==Ri&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:m};super(d,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ur=class extends Pi{constructor(e,t=$n,n=Ms,s,r,a=kt,l=kt,o,c=Ri){let h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,o,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},js=class i extends gn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],m=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new mn(c,3)),this.setAttribute("normal",new mn(h,3)),this.setAttribute("uv",new mn(m,2));function p(v,g,x,f,b,y,T,A,_,w,R){let C=y/_,I=T/w,B=y/2,F=T/2,P=A/2,G=_+1,Z=w+1,D=0,k=0,z=new X;for(let O=0;O<Z;O++){let q=O*I-F;for(let te=0;te<G;te++){let fe=te*C-B;z[v]=fe*f,z[g]=q*b,z[x]=P,c.push(z.x,z.y,z.z),z[v]=0,z[g]=0,z[x]=A>0?1:-1,h.push(z.x,z.y,z.z),m.push(te/_),m.push(1-O/w),D+=1}}for(let O=0;O<w;O++)for(let q=0;q<_;q++){let te=d+q+G*O,fe=d+q+G*(O+1),Y=d+(q+1)+G*(O+1),se=d+(q+1)+G*O;o.push(te,fe,se),o.push(fe,Y,se),k+=6}l.addGroup(u,k,R),u+=k,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ii=class i extends gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,m=e/l,d=t/o,u=[],p=[],v=[],g=[];for(let x=0;x<h;x++){let f=x*d-a;for(let b=0;b<c;b++){let y=b*m-r;p.push(y,-f,0),v.push(0,0,1),g.push(b/l),g.push(1-x/o)}}for(let x=0;x<o;x++)for(let f=0;f<l;f++){let b=f+c*x,y=f+c*(x+1),T=f+1+c*(x+1),A=f+1+c*x;u.push(b,y,A),u.push(y,T,A)}this.setIndex(u),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(v,3)),this.setAttribute("uv",new mn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Zh(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Zh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Fu={clone:bs,merge:sn},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=Hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},eo=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var to=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},no=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ws(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function La(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},io=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case tc:r=e,l=2*t-n;break;case nc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case tc:a=e,o=2*n-t;break;case nc:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),v=p*p,g=v*p,x=-d*g+2*d*v-d*p,f=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,b=(-1-u)*g+(1.5+u)*v+.5*p,y=u*g-u*v;for(let T=0;T!==l;++T)r[T]=x*a[h+T]+f*a[c+T]+b*a[o+T]+y*a[m+T];return r}},so=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(s-t),m=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*m+a[o+d]*h;return r}},ro=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ao=class extends Ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,m=this.outTangents;if(!h||!m){let p=(n-t)/(s-t),v=1-p;for(let g=0;g!==l;++g)r[g]=a[c+g]*v+a[o+g]*p;return r}let d=l*2,u=e-1;for(let p=0;p!==l;++p){let v=a[c+p],g=a[o+p],x=u*d+p*2,f=m[x],b=m[x+1],y=e*d+p*2,T=h[y],A=h[y+1],_=Yf(n,t,f,T,s);r[p]=Ou(_,v,b,A,g)}return r}};function Ou(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Yf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Ou(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=qf(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),La(e.settings)&&(n.settings={inTangents:Ws(e.settings.inTangents,Array),outTangents:Ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break;case Ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;La(this.settings)&&($h(this.settings.inTangents,e),$h(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;La(this.settings)&&(Jh(this.settings.inTangents,e),Jh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Ue("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Ue("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&_f(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let m=l*n,d=m-n,u=m+n;for(let p=0;p!==n;++p){let v=t[m+p];if(v!==t[d+p]||v!==t[u+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let m=l*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[m+u]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,La(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $h(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Jh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=qa;var ji=class extends Pn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=br;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="color";var lo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="number";var co=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)oi.slerpFlat(r,0,a,c-l,a,c,o);return r}},Or=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=br;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};ho.prototype.ValueTypeName="vector";var uo=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=c.length;m<d;m+=2){let u=c[m],p=c[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new uo,fo=class{constructor(e){this.manager=e!==void 0?e:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=new X,Na=new oi,si=new X,Br=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,Na,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Da,Na,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qi=new X,Kh=new Fe,jh=new Fe,Rn=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,jh),t.subVectors(jh,Kh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qs=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var vs=class extends gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xs=-90,qs=1,er=class extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Xs,qs,e,t);s.layers=this.layers,this.add(s);let r=new Rn(Xs,qs,e,t);r.layers=this.layers,this.add(r);let a=new Rn(Xs,qs,e,t);a.layers=this.layers,this.add(a);let l=new Rn(Xs,qs,e,t);l.layers=this.layers,this.add(l);let o=new Rn(Xs,qs,e,t);o.layers=this.layers,this.add(o);let c=new Rn(Xs,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},po=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uc="\\[\\]\\.:\\/",Zf=new RegExp("["+Uc+"]","g"),Fc="[^"+Uc+"]",$f="[^"+Uc.replace("\\.","")+"]",Jf=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Kf=/(WCOD+)?/.source.replace("WCOD",$f),jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),Qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),ep=new RegExp("^"+Jf+Kf+jf+Qf+"$"),tp=["material","materials","bones","map"],sc=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zf,"")}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=sc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V2=new Float32Array(1);var Gc=class Gc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Gc.prototype.isMatrix2=!0;var rc=Gc;function Oc(i,e,t,n){let s=np(n);switch(t){case wc:return i*e;case Ac:return i*e/s.components*s.byteLength;case So:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case bo:return i*e*2/s.components*s.byteLength;case Tc:return i*e*3/s.components*s.byteLength;case nn:return i*e*4/s.components*s.byteLength;case wo:return i*e*4/s.components*s.byteLength;case Vr:case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:case Ro:return Math.max(i,16)*Math.max(e,8)/4;case To:case Eo:return Math.max(i,8)*Math.max(e,8)/2;case Co:case Po:case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:case Xr:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $o:case Jo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jo:case Qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qr:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function np(i){switch(i){case Ln:case yc:return{byteLength:1,components:1};case sr:case Mc:case un:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case $n:case vo:case Jn:return{byteLength:4,components:1};case Sc:case bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ad(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sp(i){let e=new WeakMap;function t(l,o){let c=l.array,h=l.usage,m=c.byteLength,d=i.createBuffer();i.bindBuffer(o,d),i.bufferData(o,c,h),l.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:m}}function n(l,o,c){let h=o.array,m=o.updateRanges;if(i.bindBuffer(c,l),m.length===0)i.bufferSubData(c,0,h);else{m.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<m.length;u++){let p=m[d],v=m[u];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,m[d]=v)}m.length=d+1;for(let u=0,p=m.length;u<p;u++){let v=m[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=e.get(l);o&&(i.deleteBuffer(o.buffer),e.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:s,remove:r,update:a}}var rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Jp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,nm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,im=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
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
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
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
}`,u0=`#if DEPTH_PACKING == 3200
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
}`,d0=`#define DISTANCE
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
}`,f0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,b0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,A0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,C0=`#define STANDARD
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
}`,P0=`#define TOON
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
}`,I0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,U0=`uniform vec3 color;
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
}`,F0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:rp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:vp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:bp,color_fragment:wp,color_pars_fragment:Tp,color_pars_vertex:Ap,color_vertex:Ep,common:Rp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Ip,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Np,colorspace_pars_fragment:Up,envmap_fragment:Fp,envmap_common_pars_fragment:Op,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Jp,envmap_vertex:kp,fog_vertex:Vp,fog_pars_vertex:Gp,fog_fragment:Hp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:Zp,lights_pars_begin:$p,lights_toon_fragment:Kp,lights_toon_pars_fragment:jp,lights_phong_fragment:Qp,lights_phong_pars_fragment:em,lights_physical_fragment:tm,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,lightprobes_pars_fragment:am,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:Mm,normal_fragment_begin:Sm,normal_fragment_maps:bm,normal_pars_fragment:wm,normal_pars_vertex:Tm,normal_vertex:Am,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Nm,project_vertex:Um,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Vm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Hm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:$m,tonemapping_fragment:Jm,tonemapping_pars_fragment:Km,transmission_fragment:jm,transmission_pars_fragment:Qm,uv_pars_fragment:e0,uv_pars_vertex:t0,uv_vertex:n0,worldpos_vertex:i0,background_vert:s0,background_frag:r0,backgroundCube_vert:a0,backgroundCube_frag:o0,cube_vert:l0,cube_frag:c0,depth_vert:h0,depth_frag:u0,distance_vert:d0,distance_frag:f0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:x0,meshbasic_vert:_0,meshbasic_frag:v0,meshlambert_vert:y0,meshlambert_frag:M0,meshmatcap_vert:S0,meshmatcap_frag:b0,meshnormal_vert:w0,meshnormal_frag:T0,meshphong_vert:A0,meshphong_frag:E0,meshphysical_vert:R0,meshphysical_frag:C0,meshtoon_vert:P0,meshtoon_frag:I0,points_vert:L0,points_frag:D0,shadow_vert:N0,shadow_frag:U0,sprite_vert:F0,sprite_frag:O0},xe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ui={basic:{uniforms:sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:sn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:sn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:sn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:sn([xe.points,xe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:sn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:sn([xe.common,xe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:sn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:sn([xe.sprite,xe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:sn([xe.common,xe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:sn([xe.lights,xe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};ui.physical={uniforms:sn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var tl={r:0,b:0,g:0},B0=new yt,od=new Oe;od.set(-1,0,0,0,1,0,0,0,1);function z0(i,e,t,n,s,r){let a=new Qe(0),l=s===!0?0:1,o,c,h=null,m=0,d=null;function u(f){let b=f.isScene===!0?f.background:null;if(b&&b.isTexture){let y=f.backgroundBlurriness>0;b=e.get(b,y)}return b}function p(f){let b=!1,y=u(f);y===null?g(a,l):y&&y.isColor&&(g(y,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(f,b){let y=u(b);y&&y.isCubeTexture?(c===void 0&&(c=new tn(new js(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:bs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=Je.getTransfer(y.colorSpace)!==rt,(h!==y||m!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,m=y.version,d=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new tn(new Ii(2,2),new Ct({name:"BackgroundMaterial",uniforms:bs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=Je.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||m!==y.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=y,m=y.version,d=i.toneMapping),o.layers.enableAll(),f.unshift(o,o.geometry,o.material,0,0,null))}function g(f,b){f.getRGB(tl,Nc(i)),t.buffers.color.setClear(tl.r,tl.g,tl.b,b,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return a},setClearColor:function(f,b=1){a.set(f),l=b,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,g(a,l)},render:p,addToRenderList:v,dispose:x}}function k0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(I,B,F,P,G){let Z=!1,D=m(I,P,F,B);r!==D&&(r=D,c(r.object)),Z=u(I,P,F,G),Z&&p(I,P,F,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(I,B,F,P),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function o(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function m(I,B,F,P){let G=P.wireframe===!0,Z=n[B.id];Z===void 0&&(Z={},n[B.id]=Z);let D=I.isInstancedMesh===!0?I.id:0,k=Z[D];k===void 0&&(k={},Z[D]=k);let z=k[F.id];z===void 0&&(z={},k[F.id]=z);let O=z[G];return O===void 0&&(O=d(o()),z[G]=O),O}function d(I){let B=[],F=[],P=[];for(let G=0;G<t;G++)B[G]=0,F[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:F,attributeDivisors:P,object:I,attributes:{},index:null}}function u(I,B,F,P){let G=r.attributes,Z=B.attributes,D=0,k=F.getAttributes();for(let z in k)if(k[z].location>=0){let q=G[z],te=Z[z];if(te===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),q===void 0||q.attribute!==te||te&&q.data!==te.data)return!0;D++}return r.attributesNum!==D||r.index!==P}function p(I,B,F,P){let G={},Z=B.attributes,D=0,k=F.getAttributes();for(let z in k)if(k[z].location>=0){let q=Z[z];q===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(q=I.instanceColor));let te={};te.attribute=q,q&&q.data&&(te.data=q.data),G[z]=te,D++}r.attributes=G,r.attributesNum=D,r.index=P}function v(){let I=r.newAttributes;for(let B=0,F=I.length;B<F;B++)I[B]=0}function g(I){x(I,0)}function x(I,B){let F=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;F[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),G[I]!==B&&(i.vertexAttribDivisor(I,B),G[I]=B)}function f(){let I=r.newAttributes,B=r.enabledAttributes;for(let F=0,P=B.length;F<P;F++)B[F]!==I[F]&&(i.disableVertexAttribArray(F),B[F]=0)}function b(I,B,F,P,G,Z,D){D===!0?i.vertexAttribIPointer(I,B,F,G,Z):i.vertexAttribPointer(I,B,F,P,G,Z)}function y(I,B,F,P){v();let G=P.attributes,Z=F.getAttributes(),D=B.defaultAttributeValues;for(let k in Z){let z=Z[k];if(z.location>=0){let O=G[k];if(O===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),O!==void 0){let q=O.normalized,te=O.itemSize,fe=e.get(O);if(fe===void 0)continue;let Y=fe.buffer,se=fe.type,_e=fe.bytesPerElement,Te=se===i.INT||se===i.UNSIGNED_INT||O.gpuType===vo;if(O.isInterleavedBufferAttribute){let me=O.data,Be=me.isInterleavedBuffer===!0?me.stride:me.itemSize,xt=O.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ce=0;Ce<z.locationSize;Ce++)x(z.location+Ce,me.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ce=0;Ce<z.locationSize;Ce++)g(z.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ce=0;Ce<z.locationSize;Ce++)b(z.location+Ce,te/z.locationSize,se,q,Be*_e,(xt+te/z.locationSize*Ce)*_e,Te)}else{if(O.isInstancedBufferAttribute){for(let me=0;me<z.locationSize;me++)x(z.location+me,O.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let me=0;me<z.locationSize;me++)g(z.location+me);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let me=0;me<z.locationSize;me++)b(z.location+me,te/z.locationSize,se,q,te*_e,te/z.locationSize*me*_e,Te)}}else if(D!==void 0){let q=D[k];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(z.location,q);break;case 3:i.vertexAttrib3fv(z.location,q);break;case 4:i.vertexAttrib4fv(z.location,q);break;default:i.vertexAttrib1fv(z.location,q)}}}}f()}function T(){R();for(let I in n){let B=n[I];for(let F in B){let P=B[F];for(let G in P){let Z=P[G];for(let D in Z)h(Z[D].object),delete Z[D];delete P[G]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;let B=n[I.id];for(let F in B){let P=B[F];for(let G in P){let Z=P[G];for(let D in Z)h(Z[D].object),delete Z[D];delete P[G]}}delete n[I.id]}function _(I){for(let B in n){let F=n[B];for(let P in F){let G=F[P];if(G[I.id]===void 0)continue;let Z=G[I.id];for(let D in Z)h(Z[D].object),delete Z[D];delete G[I.id]}}}function w(I){for(let B in n){let F=n[B],P=I.isInstancedMesh===!0?I.id:0,G=F[P];if(G!==void 0){for(let Z in G){let D=G[Z];for(let k in D)h(D[k].object),delete D[k];delete G[Z]}delete F[P],Object.keys(F).length===0&&delete n[B]}}}function R(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:f}}function V0(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function G0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==nn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let w=_===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Jn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),f=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:f,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:A}}function H0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,l=new Oe,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let u=m.length!==0||d||n!==0||s;return s=d,n=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=h(m,d,0)},this.setState=function(m,d,u){let p=m.clippingPlanes,v=m.clipIntersection,g=m.clipShadows,x=i.get(m);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let f=r?0:n,b=f*4,y=x.clippingState||null;o.value=y,y=h(p,d,b,u);for(let T=0;T!==b;++T)y[T]=t[T];x.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=f}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,d,u,p){let v=m!==null?m.length:0,g=null;if(v!==0){if(g=o.value,p!==!0||g===null){let x=u+v*4,f=d.matrixWorldInverse;l.getNormalMatrix(f),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,y=u;b!==v;++b,y+=4)a.copy(m[b]).applyMatrix4(f,l),a.normal.toArray(g,y),g[y+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Jr=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Li});r.uniforms.tEquirect.value=t;let a=new tn(s,r),l=t.minFilter;return t.minFilter===hn&&(t.minFilter=bt),new er(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},zu=256,W0=3,X0=20,ld=256,cd=16,q0=3,Y0=new X,Z0=new Qe,il=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new er(1,10,null),this._boxMesh=new tn(new js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Y0}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let m=o.autoClear,d=o.autoClearColor,u=o.autoClearDepth,p=o.autoClearStencil,v=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(e.background=o.getClearColor(Z0));let g=new er(n,s,h);return g.position.copy(l),g.update(o,e),o.autoClear=m,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zu,Nu(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===ir?this._setSize(e.image.length===0?zu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ku(e,!1,!1),n=Math.log2(e)-W0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ku(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ms||e.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$0(),this._integrationMaterial=J0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-q0)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(ld*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=K0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ku(i,e,t){return new Jr(i,{minFilter:hn,generateMipmaps:e,type:un,colorSpace:ms,depthBuffer:t})}function Kr(i,e,t){return new Ct({name:i,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:cn,blending:Li,depthTest:!1,depthWrite:!1})}function $0(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function J0(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function K0(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X0}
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
	`)}function Vu(){return Kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(){return Kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===go||u===xo)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Jr(p.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),l(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===go||u===xo,v=u===Ms||u===ir;if(p||v){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new il(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let f=d.image;return p&&f&&f.height>0||v&&f&&o(f)?(n===null&&(n=new il(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function l(d,u){return u===go?d.mapping=Ms:u===xo&&(d.mapping=ir),d}function o(d){let u=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Q0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sr("WebGLRenderer: "+n+" extension not supported."),s}}}function e1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function m(p){let v=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let f=v!==null?v.array.length:g.array.length/3-1,b=g.count>=65535?Pr:Cr,y=new b(Math.ceil(f/3)*6,1),T=y.array;if(v!==null){let _=v.array;x=v.version;for(let w=0,R=0;w<f;w+=3){let C=_[w+0],I=_[w+1],B=_[w+2];T[R++]=C,T[R++]=I,T[R++]=I,T[R++]=B,T[R++]=B,T[R++]=C}}else{x=g.version;for(let _=0,w=0;_<f;_+=3){let R=_+0,C=_+1,I=_+2;T[w++]=R,T[w++]=C,T[w++]=C,T[w++]=I,T[w++]=I,T[w++]=R}}y.version=x;let A=r.get(p);A&&e.remove(A),r.set(p,y)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&m(p)}else m(p);return r.get(p)}function u(){for(let p in s){let v=s[p].deref();v!==void 0&&o(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function t1(i,e,t){let n;function s(m){n=m}let r,a;function l(m){r=m.type,a=m.bytesPerElement}function o(m,d){i.drawElements(n,d,r,m*a),t.update(d,n,1)}function c(m,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,m*a,u),t.update(d,n,u))}function h(m,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,u);let v=0;for(let g=0;g<u;g++)v+=d[g];t.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function n1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function i1(i,e,t){let n=new WeakMap,s=new Ge;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==m){let R=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let u=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],f=l.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let y=l.attributes.position.count*b,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*T*4*m),_=new Er(A,y,T,m);_.type=Jn,_.needsUpdate=!0;let w=b*4;for(let C=0;C<m;C++){let I=g[C],B=x[C],F=f[C],P=y*T*4*C;for(let G=0;G<I.count;G++){let Z=G*w;u===!0&&(s.fromBufferAttribute(I,G),A[P+Z+0]=s.x,A[P+Z+1]=s.y,A[P+Z+2]=s.z,A[P+Z+3]=0),p===!0&&(s.fromBufferAttribute(B,G),A[P+Z+4]=s.x,A[P+Z+5]=s.y,A[P+Z+6]=s.z,A[P+Z+7]=0),v===!0&&(s.fromBufferAttribute(F,G),A[P+Z+8]=s.x,A[P+Z+9]=s.y,A[P+Z+10]=s.z,A[P+Z+11]=F.itemSize===4?s.w:1)}}d={count:m,texture:_,size:new Fe(y,T)},n.set(l,d),l.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let p=l.morphTargetsRelative?1:1-u;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function s1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,d=e.get(c,m);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var r1={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function a1(i,e,t,n,s,r){let a=new Gt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new gn;h.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mn([0,2,0,0,2,0],2));let m=new eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new tn(h,m),u=new Qs(-1,1,1,-1,0,1),p=null,v=null,g=!1,x,f=null,b=[],y=!1;this.setSize=function(T,A){a.setSize(T,A),l!==null&&l.setSize(T,A),o!==null&&o.setSize(T,A);for(let _=0;_<b.length;_++){let w=b[_];w.setSize&&w.setSize(T,A)}},this.setEffects=function(T){b=T,y=b.length>0&&b[0].isRenderPass===!0;let A=a.width,_=a.height;b.length>0&&l===null&&(l=new Gt(A,_,{type:un,depthBuffer:!1,stencilBuffer:!1}),o=new Gt(A,_,{type:un,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Pi(A,_),r===!0&&(c.format=Di,c.type=Ss)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<b.length;R++){let C=b[R];C.setSize&&C.setSize(A,_),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,A){if(g||T.toneMapping===ci&&b.length===0)return!1;if(f=A,A!==null){let _=A.width,w=A.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return y===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=ci,!0},this.hasRenderPass=function(){return y},this.end=function(T,A){T.toneMapping=x,g=!0;let _=a,w=l;for(let R=0;R<b.length;R++){let C=b[R];C.enabled!==!1&&(C.render(T,w,_,A),C.needsSwap!==!1&&(_=w,w=w===l?o:l))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,m.defines={},Je.getTransfer(p)===rt&&(m.defines.SRGB_TRANSFER="");let R=r1[v];R&&(m.defines[R]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(f),T.render(d,u),f=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h.dispose(),m.dispose()}}var hd=new Vt,ud=new Pi(1,1),dd=new Ur(1),fd=new Er,pd=new Ja,md=new Dr,Hu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function or(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=Wu[e];t===void 0&&(t=new Int32Array(e),Wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function o1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function u1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Yu.set(n),i.uniformMatrix2fv(this.addr,!1,Yu),Nt(t,n)}}function d1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;qu.set(n),i.uniformMatrix3fv(this.addr,!1,qu),Nt(t,n)}}function f1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),Nt(t,n)}}function p1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function _1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function al(i){return i.version===0&&(i.compareFunction=Pc,i.needsUpdate=!0),i}function S1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(ud):r=hd,t.setTexture2D(e||r,s)}function b1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function w1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(dd):r=md,t.setTextureCube(e||r,s)}function T1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fd,s)}function A1(i){switch(i){case 5126:return o1;case 35664:return l1;case 35665:return c1;case 35666:return h1;case 35674:return u1;case 35675:return d1;case 35676:return f1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return x1;case 5125:return _1;case 36294:return v1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}function E1(i,e){i.uniform1fv(this.addr,e)}function R1(i,e){let t=or(e,this.size,2);i.uniform2fv(this.addr,t)}function C1(i,e){let t=or(e,this.size,3);i.uniform3fv(this.addr,t)}function P1(i,e){let t=or(e,this.size,4);i.uniform4fv(this.addr,t)}function I1(i,e){let t=or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function L1(i,e){let t=or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function D1(i,e){let t=or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function N1(i,e){i.uniform1iv(this.addr,e)}function U1(i,e){i.uniform2iv(this.addr,e)}function F1(i,e){i.uniform3iv(this.addr,e)}function O1(i,e){i.uniform4iv(this.addr,e)}function B1(i,e){i.uniform1uiv(this.addr,e)}function z1(i,e){i.uniform2uiv(this.addr,e)}function k1(i,e){i.uniform3uiv(this.addr,e)}function V1(i,e){i.uniform4uiv(this.addr,e)}function G1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=al(ud):a=hd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function H1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pd,r[a])}function W1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=al(dd):a=md;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function X1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fd,r[a])}function q1(i){switch(i){case 5126:return E1;case 35664:return R1;case 35665:return C1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return N1;case 35667:case 35671:return U1;case 35668:case 35672:return F1;case 35669:case 35673:return O1;case 5125:return B1;case 36294:return z1;case 36295:return k1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}var Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=A1(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q1(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function Zu(i,e){i.seq.push(e),i.map[e.id]=e}function Y1(i,e,t){let n=i.name,s=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),a=Hc.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Zu(t,c===void 0?new Xc(l,i,e):new qc(l,i,e));break}else{let m=t.map[l];m===void 0&&(m=new Yc(l),Zu(t,m)),t=m}}}var ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Y1(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Z1=37297,$1=0;function J1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Ju=new Oe;function K1(i){Je._getMatrix(Ju,Je.workingColorSpace,i);let e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case wr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ku(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+J1(i.getShaderSource(e),l)}else return r}function j1(i,e){let t=K1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q1={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[mc]:"ACESFilmic",[xc]:"AgX",[_c]:"Neutral",[gc]:"Custom"};function eg(i,e){let t=Q1[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new X;function tg(){Je.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function ig(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function $r(i){return i!==""}function ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(rg,ag)}function ag(i,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zc(t)}var og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(i){return i.replace(og,lg)}function lg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var cg={[zr]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function hg(i){return cg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ug={[ir]:"ENVMAP_MODE_REFRACTION"};function dg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ug[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fg={[uc]:"ENVMAP_BLENDING_MULTIPLY",[_u]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function pg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fg[i.combine]||"ENVMAP_BLENDING_NONE"}function mg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=hg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dg(t),m=pg(t),d=ng(t),u=ig(r),p=s.createProgram(),v,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter($r).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter($r).join(`
`),g.length>0&&(g+=`
`)):(v=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),g=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ci?eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,j1("linearToOutputTexel",t.outputColorSpace),tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),a=Zc(a),a=ju(a,t),a=Qu(a,t),l=Zc(l),l=ju(l,t),l=Qu(l,t),a=ed(a),l=ed(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let f=x+v+a,b=x+g+l,y=$u(s,s.VERTEX_SHADER,f),T=$u(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(T)||"",P=I.trim(),G=B.trim(),Z=F.trim(),D=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let z=Ku(s,y,"vertex"),O=Ku(s,T,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+z+`
`+O)}else P!==""?Ne("WebGLProgram: Program Info Log:",P):(G===""||Z==="")&&(k=!1);k&&(C.diagnostics={runnable:D,programLog:P,vertexShader:{log:G,prefix:v},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(y),s.deleteShader(T),_=new ar(s,p),w=sg(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Z1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var gg=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jc(e),t.set(e,n)),n}},Jc=class{constructor(e){this.id=gg++,this.code=e,this.usedTimes=0}};function xg(i){return i===ts||i===Xr||i===qr}function _g(i,e,t,n,s,r){let a=new Rr,l=new $c,o=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return o.add(_),_===0?"uv":`uv${_}`}function p(_,w,R,C,I,B){let F=C.fog,P=I.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=e.get(_.envMap||G,Z),k=d[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&Ne("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let O=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,q=O!==void 0?O.length:0,te=0;P.morphAttributes.position!==void 0&&(te=1),P.morphAttributes.normal!==void 0&&(te=2),P.morphAttributes.color!==void 0&&(te=3);let fe,Y,se,_e;if(k){let ge=ui[k];fe=ge.vertexShader,Y=ge.fragmentShader}else{fe=_.vertexShader,Y=_.fragmentShader;let ge=l.getVertexShaderStage(_),ot=l.getFragmentShaderStage(_);l.update(_,ge,ot),se=ge.id,_e=ot.id}let Te=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Be=I.isInstancedMesh===!0,xt=I.isBatchedMesh===!0,Ce=!!_.map,ke=!!_.matcap,et=!!D,He=et&&D.isPMREMTexture===!0,_t=!!_.aoMap,wt=!!_.lightMap,Zt=!!_.bumpMap&&_.wireframe===!1,mt=!!_.normalMap,Un=!!_.displacementMap,At=!!_.emissiveMap,on=!!_.metalnessMap,$t=!!_.roughnessMap,Jt=_.anisotropy>0,U=_.clearcoat>0,pn=_.diffuseRoughness>0,at=_.dispersion>0,ht=_.retroreflectivity>0,ue=_.iridescence>0,St=_.sheen>0,Pe=_.transmission>0,Ie=Jt&&!!_.anisotropyMap,E=U&&!!_.clearcoatMap,M=U&&!!_.clearcoatNormalMap,V=U&&!!_.clearcoatRoughnessMap,ne=pn&&!!_.diffuseRoughnessMap,ee=ue&&!!_.iridescenceMap,ae=ue&&!!_.iridescenceThicknessMap,oe=St&&!!_.sheenColorMap,K=St&&!!_.sheenRoughnessMap,j=!!_.specularMap,ce=!!_.specularColorMap,L=!!_.specularIntensityMap,Q=Pe&&!!_.transmissionMap,J=Pe&&!!_.thicknessMap,he=!!_.gradientMap,re=!!_.alphaMap,le=_.alphaTest>0,Re=!!_.alphaHash,We=!!_.extensions,ie=ci;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Le=He?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ve={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:fe,fragmentShader:Y,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:_e,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:xt,batchingColor:xt&&I._colorsTexture!==null,instancing:Be,instancingColor:Be&&I.instanceColor!==null,instancingMorph:Be&&I.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ce,matcap:ke,envMap:et,envMapMode:et&&D.mapping,envMapPMREM:He,envMapMaxLod:He?Le.length-1:null,envMapSize:He?Le[0].width:null,aoMap:_t,lightMap:wt,bumpMap:Zt,normalMap:mt,displacementMap:Un,emissiveMap:At,normalMapObjectSpace:mt&&_.normalMapType===Su,normalMapTangentSpace:mt&&_.normalMapType===Ec,packedNormalMap:mt&&_.normalMapType===Ec&&xg(_.normalMap.format),metalnessMap:on,roughnessMap:$t,anisotropy:Jt,anisotropyMap:Ie,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:pn,diffuseRoughnessMap:ne,dispersion:at,retroreflection:ht,iridescence:ue,iridescenceMap:ee,iridescenceThicknessMap:ae,sheen:St,sheenColorMap:oe,sheenRoughnessMap:K,specularMap:j,specularColorMap:ce,specularIntensityMap:L,transmission:Pe,transmissionMap:Q,thicknessMap:J,gradientMap:he,opaque:_.transparent===!1&&_.blending===nr&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:le,alphaHash:Re,combine:_.combine,mapUv:Ce&&u(_.map.channel),aoMapUv:_t&&u(_.aoMap.channel),lightMapUv:wt&&u(_.lightMap.channel),bumpMapUv:Zt&&u(_.bumpMap.channel),normalMapUv:mt&&u(_.normalMap.channel),displacementMapUv:Un&&u(_.displacementMap.channel),emissiveMapUv:At&&u(_.emissiveMap.channel),metalnessMapUv:on&&u(_.metalnessMap.channel),roughnessMapUv:$t&&u(_.roughnessMap.channel),anisotropyMapUv:Ie&&u(_.anisotropyMap.channel),clearcoatMapUv:E&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(_.sheenRoughnessMap.channel),specularMapUv:j&&u(_.specularMap.channel),specularColorMapUv:ce&&u(_.specularColorMap.channel),specularIntensityMapUv:L&&u(_.specularIntensityMap.channel),transmissionMapUv:Q&&u(_.transmissionMap.channel),thicknessMapUv:J&&u(_.thicknessMap.channel),alphaMapUv:re&&u(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(mt||Jt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Ce||re),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:te,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ce&&_.map.isVideoTexture===!0&&Je.getTransfer(_.map.colorSpace)===rt,decodeVideoTextureEmissive:At&&_.emissiveMap.isVideoTexture===!0&&Je.getTransfer(_.emissiveMap.colorSpace)===rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xn,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=o.has(1),Ve.vertexUv2s=o.has(2),Ve.vertexUv3s=o.has(3),o.clear(),Ve}function v(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)w.push(R),w.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(w,_),x(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function x(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function f(_){let w=d[_.type],R;if(w){let C=ui[w];R=Fu.clone(C.uniforms)}else R=_.uniforms;return R}function b(_,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new mg(i,w,_,s),c.push(R),h.set(w,R)),R}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){l.remove(_)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:f,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:A}}function vg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function id(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function l(d,u,p,v,g,x){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:x},i[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.materialVariant=a(d),f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=g,f.group=x),e++,f}function o(d,u,p,v,g,x,f){f.reversedDepth===!0&&(g=-g);let b=l(d,u,p,v,g,x);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(d,u,p,v,g,x){let f=l(d,u,p,v,g,x);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function h(d,u){t.length>1&&t.sort(d||yg),n.length>1&&n.sort(u||nd),s.length>1&&s.sort(u||nd)}function m(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:m,sort:h}}function Mg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new id,i.set(n,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Qe};break;case"SpotLight":t={position:new X,direction:new X,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wg=0;function Tg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ag(i){let e=new Sg,t=bg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new yt,a=new yt;function l(c){let h=0,m=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let u=0,p=0,v=0,g=0,x=0,f=0,b=0,y=0,T=0,A=0,_=0,w=0,R=0,C=0;c.sort(Tg);for(let B=0,F=c.length;B<F;B++){let P=c[B],G=P.color,Z=P.intensity,D=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ts?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*Z,m+=G.g*Z,d+=G.b*Z;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],Z);C++}else if(P.isSunLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,q=t.get(P);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=k;let te=O.getViewportCount();for(let fe=0;fe<te;fe++)n.sunShadowMatrix[v+fe]=O.getMatrix(fe),n.sunShadowCascade[v+fe]=O._cascadeData[fe];v+=te,p++}n.sun[u]=z,u++}else if(P.isDirectionalLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,q=t.get(P);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=P.shadow.matrix,T++}n.directional[g]=z,g++}else if(P.isSpotLight){let z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(G).multiplyScalar(Z),z.distance=D,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[f]=z;let O=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,O.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[f]=O.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.spotShadow[f]=q,n.spotShadowMap[f]=k,_++}f++}else if(P.isRectAreaLight){let z=e.get(P);z.color.copy(G).multiplyScalar(Z),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=z,b++}else if(P.isPointLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let O=P.shadow,q=t.get(P);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=P.shadow.matrix,A++}n.point[x]=z,x++}else if(P.isHemisphereLight){let z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(Z),z.groundColor.copy(P.groundColor).multiplyScalar(Z),n.hemi[y]=z,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let I=n.hash;(I.sunLength!==u||I.directionalLength!==g||I.pointLength!==x||I.spotLength!==f||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==A||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=g,n.spot.length=f,n.rectArea.length=b,n.point.length=x,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.sunLength=u,I.directionalLength=g,I.pointLength=x,I.spotLength=f,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=A,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=C,n.version=wg++)}function o(c,h){let m=0,d=0,u=0,p=0,v=0,g=0,x=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let y=c[f];if(y.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),m++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),u++}else if(y.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:l,setupView:o,state:n}}function sd(i){let e=new Ag(i),t=[],n=[],s=[];function r(m){h.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){n.push(m)}function o(){e.setup(t),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){e.setupView(t,m)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Eg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new sd(i),e.set(s,[l])):r>=a.length?(l=new sd(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Pg=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Ig=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],rd=new yt,Zr=new X,Wc=new X;function Lg(i,e,t){let n=new _s,s=new Fe,r=new Fe,a=new Ge,l=new to,o=new no,c={},h=t.maxTextureSize,m={[es]:cn,[cn]:es,[xn]:xn},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Rg,fragmentShader:Cg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new gn;p.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tn(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let x=this.type;this.render=function(A,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===tu&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Li),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=x!==this.type;F&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=A.length;P<G;P++){let Z=A[P],D=Z.shadow;if(D===void 0){Ne("WebGLShadowMap:",Z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let k=D.getFrameExtents();s.multiply(k),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,D.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||F===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===tr){if(Z.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Gt(s.x,s.y,{format:ts,type:un,minFilter:bt,magFilter:bt,generateMipmaps:!1}),D.map.texture.name=Z.name+".shadowMap",D.map.depthTexture=new Pi(s.x,s.y,Jn),D.map.depthTexture.name=Z.name+".shadowMapDepth",D.map.depthTexture.format=Ri,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=kt,D.map.depthTexture.magFilter=kt}else Z.isPointLight?(D.map=new Jr(s.x),D.map.depthTexture=new Ur(s.x,$n)):(D.map=new Gt(s.x,s.y),D.map.depthTexture=new Pi(s.x,s.y,$n)),D.map.depthTexture.name=Z.name+".shadowMap",D.map.depthTexture.format=Ri,this.type===zr?(D.map.depthTexture.compareFunction=z?Cc:Rc,D.map.depthTexture.minFilter=bt,D.map.depthTexture.magFilter=bt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=kt,D.map.depthTexture.magFilter=kt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let O=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();Z.isPointLight!==!0&&D.updateMatrices(Z,w);let q=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let te=0;te<O;te++){let fe=D.getCamera(te);if(Z.isPointLight){let Y=D.camera,se=D.matrix,_e=Z.distance||Y.far;_e!==Y.far&&(Y.far=_e,Y.updateProjectionMatrix()),Zr.setFromMatrixPosition(Z.matrixWorld),Y.position.copy(Zr),Wc.copy(Y.position),Wc.add(Pg[te]),Y.up.copy(Ig[te]),Y.lookAt(Wc),Y.updateMatrixWorld(),se.makeTranslation(-Zr.x,-Zr.y,-Zr.z),rd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),D._frustum.setFromProjectionMatrix(rd,Y.coordinateSystem,Y.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,te),i.clear();else{te===0&&(i.setRenderTarget(D.map),i.clear());let Y=D.getViewport(te);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(a)}n=D.getFrustum(te),y(_,w,fe,Z,q,this.type)}D.isPointLightShadow!==!0&&this.type===tr&&f(D,w),D.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(R,C,I)};function f(A,_){let w=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new Gt(s.x,s.y,{format:ts,type:un}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,w,d,v,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,w,u,v,null)}function b(A,_,w,R){let C=null,I=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)C=I;else if(C=w.isPointLight===!0?o:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=C.uuid,F=_.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let G=P[F];G===void 0&&(G=C.clone(),P[F]=G,_.addEventListener("dispose",T)),C=G}if(C.visible=_.visible,C.wireframe=_.wireframe,R===tr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:m[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=w}return C}function y(A,_,w,R,C,I){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===tr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let P=e.update(A),G=A.material;if(Array.isArray(G)){let Z=P.groups;for(let D=0,k=Z.length;D<k;D++){let z=Z[D],O=G[z.materialIndex];if(O&&O.visible){let q=b(A,O,R,I);A.onBeforeShadow(i,A,_,w,P,q,z),i.renderBufferDirect(w,null,P,q,A,z),A.onAfterShadow(i,A,_,w,P,q,z)}}}else if(G.visible){let Z=b(A,G,R,I);A.onBeforeShadow(i,A,_,w,P,Z,null),i.renderBufferDirect(w,null,P,Z,A,null),A.onAfterShadow(i,A,_,w,P,Z,null)}}let F=A.children;for(let P=0,G=F.length;P<G;P++)y(F[P],_,w,R,C,I)}function T(A){A.target.removeEventListener("dispose",T);for(let w in c){let R=c[w],C=A.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function Dg(i,e){function t(){let L=!1,Q=new Ge,J=null,he=new Ge(0,0,0,0);return{setMask:function(re){J!==re&&!L&&(i.colorMask(re,re,re,re),J=re)},setLocked:function(re){L=re},setClear:function(re,le,Re,We,ie){ie===!0&&(re*=We,le*=We,Re*=We),Q.set(re,le,Re,We),he.equals(Q)===!1&&(i.clearColor(re,le,Re,We),he.copy(Q))},reset:function(){L=!1,J=null,he.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,J=null,he=null,re=null;return{setReversed:function(le){if(Q!==le){let Re=e.get("EXT_clip_control");le?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),Q=le;let We=re;re=null,this.setClear(We)}},getReversed:function(){return Q},setTest:function(le){le?me(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(le){J!==le&&!L&&(i.depthMask(le),J=le)},setFunc:function(le){if(Q&&(le=Du[le]),he!==le){switch(le){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=le}},setLocked:function(le){L=le},setClear:function(le){re!==le&&(re=le,Q&&(le=1-le),i.clearDepth(le))},reset:function(){L=!1,J=null,he=null,re=null,Q=!1}}}function s(){let L=!1,Q=null,J=null,he=null,re=null,le=null,Re=null,We=null,ie=null;return{setTest:function(Le){L||(Le?me(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Le){Q!==Le&&!L&&(i.stencilMask(Le),Q=Le)},setFunc:function(Le,Ve,ge){(J!==Le||he!==Ve||re!==ge)&&(i.stencilFunc(Le,Ve,ge),J=Le,he=Ve,re=ge)},setOp:function(Le,Ve,ge){(le!==Le||Re!==Ve||We!==ge)&&(i.stencilOp(Le,Ve,ge),le=Le,Re=Ve,We=ge)},setLocked:function(Le){L=Le},setClear:function(Le){ie!==Le&&(i.clearStencil(Le),ie=Le)},reset:function(){L=!1,Q=null,J=null,he=null,re=null,le=null,Re=null,We=null,ie=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,h={},m={},d={},u=new WeakMap,p=[],v=null,g=!1,x=null,f=null,b=null,y=null,T=null,A=null,_=null,w=new Qe(0,0,0),R=0,C=!1,I=null,B=null,F=null,P=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=k>=2);let O=null,q={},te=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Y=new Ge().fromArray(te),se=new Ge().fromArray(fe);function _e(L,Q,J,he){let re=new Uint8Array(4),le=i.createTexture();i.bindTexture(L,le),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<J;Re++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(Q+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return le}let Te={};Te[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),me(i.DEPTH_TEST),a.setFunc(Zs),Zt(!1),mt(ac),me(i.CULL_FACE),_t(Li);function me(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Be(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function xt(L,Q){return d[L]!==Q?(i.bindFramebuffer(L,Q),d[L]=Q,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Q),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ce(L,Q){let J=p,he=!1;if(L){J=u.get(Q),J===void 0&&(J=[],u.set(Q,J));let re=L.textures;if(J.length!==re.length||J[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Re=re.length;le<Re;le++)J[le]=i.COLOR_ATTACHMENT0+le;J.length=re.length,he=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,he=!0);he&&i.drawBuffers(J)}function ke(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let et={[ys]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};et[su]=i.MIN,et[ru]=i.MAX;let He={[au]:i.ZERO,[zn]:i.ONE,[ou]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[fu]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[cu]:i.DST_ALPHA,[lu]:i.ONE_MINUS_SRC_COLOR,[In]:i.ONE_MINUS_SRC_ALPHA,[du]:i.ONE_MINUS_DST_COLOR,[hu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(L,Q,J,he,re,le,Re,We,ie,Le){if(L===Li){g===!0&&(Be(i.BLEND),g=!1);return}if(g===!1&&(me(i.BLEND),g=!0),L!==Bn){if(L!==x||Le!==C){if((f!==ys||T!==ys)&&(i.blendEquation(i.FUNC_ADD),f=ys,T=ys),Le)switch(L){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",L);break}else switch(L){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",L);break}b=null,y=null,A=null,_=null,w.set(0,0,0),R=0,x=L,C=Le}return}re=re||Q,le=le||J,Re=Re||he,(Q!==f||re!==T)&&(i.blendEquationSeparate(et[Q],et[re]),f=Q,T=re),(J!==b||he!==y||le!==A||Re!==_)&&(i.blendFuncSeparate(He[J],He[he],He[le],He[Re]),b=J,y=he,A=le,_=Re),(We.equals(w)===!1||ie!==R)&&(i.blendColor(We.r,We.g,We.b,ie),w.copy(We),R=ie),x=L,C=!1}function wt(L,Q){L.side===xn?Be(i.CULL_FACE):me(i.CULL_FACE);let J=L.side===cn;Q&&(J=!J),Zt(J),L.blending===nr&&L.transparent===!1?_t(Li):_t(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let he=L.stencilWrite;l.setTest(he),he&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),At(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function mt(L){L!==Qh?(me(i.CULL_FACE),L!==B&&(L===ac?i.cullFace(i.BACK):L===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),B=L}function Un(L){L!==F&&(D&&i.lineWidth(L),F=L)}function At(L,Q,J){L?(me(i.POLYGON_OFFSET_FILL),(P!==Q||G!==J)&&(P=Q,G=J,a.getReversed()&&(Q=-Q,J=-J),i.polygonOffset(Q,J))):Be(i.POLYGON_OFFSET_FILL)}function on(L){L?me(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function $t(L){L===void 0&&(L=i.TEXTURE0+Z-1),O!==L&&(i.activeTexture(L),O=L)}function Jt(L,Q,J){J===void 0&&(O===null?J=i.TEXTURE0+Z-1:J=O);let he=q[J];he===void 0&&(he={type:void 0,texture:void 0},q[J]=he),(he.type!==L||he.texture!==Q)&&(O!==J&&(i.activeTexture(J),O=J),i.bindTexture(L,Q||Te[L]),he.type=L,he.texture=Q)}function U(){let L=q[O];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function pn(){try{i.compressedTexImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function ht(){try{i.texSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function ue(){try{i.texSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Ie(){try{i.texStorage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function E(){try{i.texStorage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function M(){try{i.texImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function V(){try{i.texImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function ne(L){return m[L]!==void 0?m[L]:i.getParameter(L)}function ee(L,Q){m[L]!==Q&&(i.pixelStorei(L,Q),m[L]=Q)}function ae(L){Y.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function oe(L){se.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),se.copy(L))}function K(L,Q){let J=c.get(Q);J===void 0&&(J=new WeakMap,c.set(Q,J));let he=J.get(L);he===void 0&&(he=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,he,he),J.set(L,he))}function j(L,Q,J){let re=c.get(Q).get(L);o[re]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,J),o[re]=J)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},O=null,q={},d={},o={},u=new WeakMap,p=[],v=null,g=!1,x=null,f=null,b=null,y=null,T=null,A=null,_=null,w=new Qe(0,0,0),R=0,C=!1,I=null,B=null,F=null,P=null,G=null,Y.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:me,disable:Be,bindFramebuffer:xt,drawBuffers:Ce,useProgram:ke,setBlending:_t,setMaterial:wt,setFlipSided:Zt,setCullFace:mt,setLineWidth:Un,setPolygonOffset:At,setScissorTest:on,activeTexture:$t,bindTexture:Jt,unbindTexture:U,compressedTexImage2D:pn,compressedTexImage3D:at,texImage2D:M,texImage3D:V,pixelStorei:ee,getParameter:ne,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:Ie,texStorage3D:E,texSubImage2D:ht,texSubImage3D:ue,compressedTexSubImage2D:St,compressedTexSubImage3D:Pe,scissor:ae,viewport:oe,reset:ce}}function Ng(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,m=new Set,d,u=new WeakMap,p=new Set,v=new FinalizationRegistry(E=>p.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,M){return g?new OffscreenCanvas(E,M):Ar("canvas")}function f(E,M,V){let ne=1,ee=Ie(E);if((ee.width>V||ee.height>V)&&(ne=V/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ae=Math.floor(ne*ee.width),oe=Math.floor(ne*ee.height);d===void 0&&(d=x(ae,oe));let K=M?x(ae,oe):d;return K.width=ae,K.height=oe,K.getContext("2d").drawImage(E,0,0,ae,oe),Ne("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+oe+")."),K}else return"data"in E&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function b(E){return E.generateMipmaps}function y(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(E,M,V,ne,ee,ae=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let oe;ne&&(oe=e.get("EXT_texture_norm16"),oe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8),V===i.UNSIGNED_SHORT&&oe&&(K=oe.R16_EXT),V===i.SHORT&&oe&&(K=oe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),M===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8),V===i.UNSIGNED_SHORT&&oe&&(K=oe.RG16_EXT),V===i.SHORT&&oe&&(K=oe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_SHORT&&oe&&(K=oe.RGB16_EXT),V===i.SHORT&&oe&&(K=oe.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let j=ae?wr:Je.getTransfer(ee);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=j===rt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&oe&&(K=oe.RGBA16_EXT),V===i.SHORT&&oe&&(K=oe.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(E,M){let V;return E?M===null||M===$n||M===Ss?V=i.DEPTH24_STENCIL8:M===Jn?V=i.DEPTH32F_STENCIL8:M===sr&&(V=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$n||M===Ss?V=i.DEPTH_COMPONENT24:M===Jn?V=i.DEPTH_COMPONENT32F:M===sr&&(V=i.DEPTH_COMPONENT16),V}function w(E,M){return b(E)===!0||E.isFramebufferTexture&&E.minFilter!==kt&&E.minFilter!==bt?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function R(E){let M=new WeakRef(E);n.get(E).__ref=M,p.add(M),v.register(E,M,M)}function C(E){let M=n.get(E).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function I(E){F(E.target)}function B(E){P(E.target)}function F(E){E.removeEventListener("dispose",I),C(E),Z(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&m.delete(E)}function P(E){E.removeEventListener("dispose",B),C(E),k(E)}function G(){for(let E of p){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):F(M))}p.clear(),m.clear()}function Z(E){let M=n.get(E);if(M.__webglInit===void 0)return;let V=E.source,ne=u.get(V);if(ne){let ee=ne[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&D(E),Object.keys(ne).length===0&&u.delete(V)}n.remove(E)}function D(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let V=E.source,ne=u.get(V);delete ne[M.__cacheKey],a.memory.textures--}function k(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&F(V),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let ae=0;ae<M.__webglFramebuffer[ee].length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[ee][ae]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ne=E.textures;for(let ee=0,ae=ne.length;ee<ae;ee++){let oe=n.get(ne[ee]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(ne[ee])}n.remove(E)}let z=0;function O(){z=0}function q(){return z}function te(E){z=E}function fe(){let E=z;return E>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,E}function Y(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function se(E,M){let V=n.get(E);if(E.isVideoTexture&&St(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let ne=E.image;if(ne===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(V,E,M);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function _e(E,M){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){wt(V,E,M);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function Te(E,M){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){wt(V,E,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function me(E,M){let V=n.get(E);if(E.version>0&&V.__version!==E.version){Zt(V,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let Be={[Wa]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},xt={[kt]:i.NEAREST,[yu]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[_o]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},Ce={[wu]:i.NEVER,[Pc]:i.ALWAYS,[Tu]:i.LESS,[Rc]:i.LEQUAL,[Au]:i.EQUAL,[Cc]:i.GEQUAL,[Eu]:i.GREATER,[Ru]:i.NOTEQUAL};function ke(E,M){if(M.type===Jn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===bt||M.magFilter===_o||M.magFilter===kr||M.magFilter===hn||M.minFilter===bt||M.minFilter===_o||M.minFilter===kr||M.minFilter===hn)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Be[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Be[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Be[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,xt[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,xt[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===kt||M.minFilter!==kr&&M.minFilter!==hn||M.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function et(E,M){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",I),R(M));let ne=M.source,ee=u.get(ne);ee===void 0&&(ee={},u.set(ne,ee));let ae=Y(M);if(ae!==E.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[ae].usedTimes++;let oe=ee[E.__cacheKey];oe!==void 0&&(ee[E.__cacheKey].usedTimes--,oe.usedTimes===0&&D(M)),E.__cacheKey=ae,E.__webglTexture=ee[ae].texture}return V}function He(E,M,V){return Math.floor(Math.floor(E/V)/M)}function _t(E,M,V,ne){let ae=E.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,ne,M.data);else{ae.sort((L,Q)=>L.start-Q.start);let oe=0;for(let L=1;L<ae.length;L++){let Q=ae[oe],J=ae[L],he=Q.start+Q.count,re=He(J.start,M.width,4),le=He(Q.start,M.width,4);J.start<=he+1&&re===le&&He(J.start+J.count-1,M.width,4)===re?Q.count=Math.max(Q.count,J.start+J.count-Q.start):(++oe,ae[oe]=J)}ae.length=oe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let L=0,Q=ae.length;L<Q;L++){let J=ae[L],he=Math.floor(J.start/4),re=Math.ceil(J.count/4),le=he%M.width,Re=Math.floor(he/M.width),We=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,le,Re,We,ie,V,ne,M.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function wt(E,M,V){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);let ee=et(E,M),ae=M.source;t.bindTexture(ne,E.__webglTexture,i.TEXTURE0+V);let oe=n.get(ae);if(ae.version!==oe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ie=Je.getPrimaries(Je.workingColorSpace),Le=M.colorSpace===Kn?null:Je.getPrimaries(M.colorSpace),Ve=M.colorSpace===Kn||ie===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let j=f(M.image,!1,s.maxTextureSize);j=Pe(M,j);let ce=r.convert(M.format,M.colorSpace),L=r.convert(M.type),Q=A(M.internalFormat,ce,L,M.normalized,M.colorSpace,M.isVideoTexture);ke(ne,M);let J,he=M.mipmaps,re=M.isVideoTexture!==!0,le=oe.__version===void 0||ee===!0,Re=ae.dataReady,We=w(M,j);if(M.isDepthTexture)Q=_(M.format===Di,M.type),le&&(re?t.texStorage2D(i.TEXTURE_2D,1,Q,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,Q,j.width,j.height,0,ce,L,null));else if(M.isDataTexture)if(he.length>0){re&&le&&t.texStorage2D(i.TEXTURE_2D,We,Q,he[0].width,he[0].height);for(let ie=0,Le=he.length;ie<Le;ie++)J=he[ie],re?Re&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,J.width,J.height,ce,L,J.data):t.texImage2D(i.TEXTURE_2D,ie,Q,J.width,J.height,0,ce,L,J.data);M.generateMipmaps=!1}else re?(le&&t.texStorage2D(i.TEXTURE_2D,We,Q,j.width,j.height),Re&&_t(M,j,ce,L)):t.texImage2D(i.TEXTURE_2D,0,Q,j.width,j.height,0,ce,L,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){re&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,Q,he[0].width,he[0].height,j.depth);for(let ie=0,Le=he.length;ie<Le;ie++)if(J=he[ie],M.format!==nn)if(ce!==null)if(re){if(Re)if(M.layerUpdates.size>0){let Ve=Oc(J.width,J.height,M.format,M.type);for(let ge of M.layerUpdates){let ot=J.data.subarray(ge*Ve/J.data.BYTES_PER_ELEMENT,(ge+1)*Ve/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ge,J.width,J.height,1,ce,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,J.width,J.height,j.depth,ce,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Q,J.width,J.height,j.depth,0,J.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,J.width,J.height,j.depth,ce,L,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Q,J.width,J.height,j.depth,0,ce,L,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{re&&le&&t.texStorage2D(i.TEXTURE_2D,We,Q,he[0].width,he[0].height);for(let ie=0,Le=he.length;ie<Le;ie++)J=he[ie],M.format!==nn?ce!==null?re?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,J.width,J.height,ce,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Q,J.width,J.height,0,J.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Re&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,J.width,J.height,ce,L,J.data):t.texImage2D(i.TEXTURE_2D,ie,Q,J.width,J.height,0,ce,L,J.data)}else if(M.isDataArrayTexture)if(re){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,Q,j.width,j.height,j.depth),Re)if(M.layerUpdates.size>0){let ie=Oc(j.width,j.height,M.format,M.type);for(let Le of M.layerUpdates){let Ve=j.data.subarray(Le*ie/j.data.BYTES_PER_ELEMENT,(Le+1)*ie/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,j.width,j.height,1,ce,L,Ve)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ce,L,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,ce,L,j.data);else if(M.isData3DTexture)re?(le&&t.texStorage3D(i.TEXTURE_3D,We,Q,j.width,j.height,j.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ce,L,j.data)):t.texImage3D(i.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,ce,L,j.data);else if(M.isFramebufferTexture){if(le)if(re)t.texStorage2D(i.TEXTURE_2D,We,Q,j.width,j.height);else{let ie=j.width,Le=j.height;for(let Ve=0;Ve<We;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,Q,ie,Le,0,ce,L,null),ie>>=1,Le>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),j.parentNode!==ie){ie.appendChild(j),m.add(M),ie.onpaint=Le=>{let Ve=Le.changedElements;for(let ge of m)Ve.includes(ge.image)&&(ge.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Ve=i.RGBA,ge=i.RGBA,ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,ge,ot,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(re&&le){let ie=Ie(he[0]);t.texStorage2D(i.TEXTURE_2D,We,Q,ie.width,ie.height)}for(let ie=0,Le=he.length;ie<Le;ie++)J=he[ie],re?Re&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ce,L,J):t.texImage2D(i.TEXTURE_2D,ie,Q,ce,L,J);M.generateMipmaps=!1}else if(re){if(le){let ie=Ie(j);t.texStorage2D(i.TEXTURE_2D,We,Q,ie.width,ie.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,L,j)}else t.texImage2D(i.TEXTURE_2D,0,Q,ce,L,j);b(M)&&M.mipmapsAutoUpdate===!0&&y(ne),oe.__version=ae.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Zt(E,M,V){if(M.image.length!==6)return;let ne=et(E,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let ae=n.get(ee);if(ee.version!==ae.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let oe=Je.getPrimaries(Je.workingColorSpace),K=M.colorSpace===Kn?null:Je.getPrimaries(M.colorSpace),j=M.colorSpace===Kn||oe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let ge=0;ge<6;ge++)!ce&&!L?Q[ge]=f(M.image[ge],!0,s.maxCubemapSize):Q[ge]=L?M.image[ge].image:M.image[ge],Q[ge]=Pe(M,Q[ge]);let J=Q[0],he=r.convert(M.format,M.colorSpace),re=r.convert(M.type),le=A(M.internalFormat,he,re,M.normalized,M.colorSpace),Re=M.isVideoTexture!==!0,We=ae.__version===void 0||ne===!0,ie=ee.dataReady,Le=w(M,J);ke(i.TEXTURE_CUBE_MAP,M);let Ve;if(M.isDepthTexture){if(le=_(M.format===Di,M.type),We)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,J.width,J.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,J.width,J.height,0,he,re,null)}else if(ce){Re&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,le,J.width,J.height);for(let ge=0;ge<6;ge++){Ve=Q[ge].mipmaps;for(let ot=0;ot<Ve.length;ot++){let Ft=Ve[ot];M.format!==nn?he!==null?Re?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ot,0,0,Ft.width,Ft.height,he,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ot,le,Ft.width,Ft.height,0,Ft.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ot,0,0,Ft.width,Ft.height,he,re,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ot,le,Ft.width,Ft.height,0,he,re,Ft.data)}}}else{if(Ve=M.mipmaps,Re&&We){Ve.length>0&&Le++;let ge=Ie(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,le,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(L){Re?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Q[ge].width,Q[ge].height,he,re,Q[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,Q[ge].width,Q[ge].height,0,he,re,Q[ge].data);for(let ot=0;ot<Ve.length;ot++){let ki=Ve[ot].image[ge].image;Re?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ot+1,0,0,ki.width,ki.height,he,re,ki.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ot+1,le,ki.width,ki.height,0,he,re,ki.data)}}else{Re?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,he,re,Q[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,he,re,Q[ge]);for(let ot=0;ot<Ve.length;ot++){let Ft=Ve[ot];Re?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ot+1,0,0,he,re,Ft.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ot+1,le,he,re,Ft.image[ge])}}}b(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ae.__version=ee.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function mt(E,M,V,ne,ee,ae){let oe=r.convert(V.format,V.colorSpace),K=r.convert(V.type),j=A(V.internalFormat,oe,K,V.normalized,V.colorSpace),ce=n.get(M),L=n.get(V);if(L.__renderTarget=M,!ce.__hasExternalTextures){let Q=Math.max(1,M.width>>ae),J=Math.max(1,M.height>>ae);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,j,Q,J,M.depth,0,oe,K,null):t.texImage2D(ee,ae,j,Q,J,0,oe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ue(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,L.__webglTexture,0,ht(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,L.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(E,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let ne=M.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,ae=_(M.stencilBuffer,ee),oe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(M),ae,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(M),ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ae,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,E)}else{let ne=M.textures;for(let ee=0;ee<ne.length;ee++){let ae=ne[ee],oe=r.convert(ae.format,ae.colorSpace),K=r.convert(ae.type),j=A(ae.internalFormat,oe,K,ae.normalized,ae.colorSpace);ue(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(M),j,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(M),j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(E,M,V){let ne=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(M.depthTexture);ee.__renderTarget=M;let ae=ne?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||ae.width!==M.width||ae.height!==M.height)&&(ae.width=M.width,ae.height=M.height,M.depthTexture.needsUpdate=!0),ne?me(M.depthTexture,0):se(M.depthTexture,0);let oe=ee.__webglTexture,K=ht(M),j=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ce=M.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ri)ue(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,j,oe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,j,oe,0);else if(M.depthTexture.format===Di)ue(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,j,oe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,j,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(E){let M=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let ne=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=ne}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let ne=0;ne<6;ne++)At(M.__webglFramebuffer[ne],E,ne);else E.texture.mipmaps.length>0?At(M.__webglFramebuffer[0],E,0):At(M.__webglFramebuffer,E,0);else if(V){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),Un(M.__webglDepthbuffer[ne],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Un(M.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(E,M,V){let ne=n.get(E);M!==void 0&&mt(ne.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&on(E)}function Jt(E){let M=E.texture,V=n.get(E),ne=n.get(M);E.addEventListener("dispose",B),R(E);let ee=E.textures,ae=E.isWebGLCubeRenderTarget===!0,oe=ee.length>1;if(oe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,a.memory.textures++),ae){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let j=0;j<M.mipmaps.length;j++)V.__webglFramebuffer[K][j]=i.createFramebuffer()}else V.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)V.__webglFramebuffer[K]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(oe)for(let K=0,j=ee.length;K<j;K++){let ce=n.get(ee[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ue(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let j=ee[K];V.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let ce=r.convert(j.format,j.colorSpace),L=r.convert(j.type),Q=A(j.internalFormat,ce,L,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),J=ht(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,V.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Un(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ke(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)mt(V.__webglFramebuffer[K][j],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else mt(V.__webglFramebuffer[K],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let K=0,j=ee.length;K<j;K++){let ce=ee[K],L=n.get(ce),Q=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,L.__webglTexture),ke(Q,ce),mt(V.__webglFramebuffer,E,ce,i.COLOR_ATTACHMENT0+K,Q,0),b(ce)&&y(Q)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ne.__webglTexture),ke(K,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)mt(V.__webglFramebuffer[j],E,M,i.COLOR_ATTACHMENT0,K,j);else mt(V.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,K,0);b(M)?y(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&on(E)}function U(E){let M=E.textures;for(let V=0,ne=M.length;V<ne;V++){let ee=M[V];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let ae=T(E),oe=n.get(ee).__webglTexture;t.bindTexture(ae,oe),y(ae),t.unbindTexture()}}}let pn=[];function at(E){if(E.samples>0){if(ue(E)===!1){let M=E.textures,V=E.width,ne=E.height,ee=i.COLOR_BUFFER_BIT,ae=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(E),K=M.length>1;if(K)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ce]);let L=n.get(M[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,ee,i.NEAREST),o===!0&&(pn.length=0,pn.push(i.COLOR_ATTACHMENT0+ce),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&pn.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ce]);let L=n.get(M[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ht(E){return Math.min(s.maxSamples,E.samples)}function ue(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function St(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Pe(E,M){let V=E.colorSpace,ne=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==ms&&V!==Kn&&(Je.getTransfer(V)===rt?(ne!==nn||ee!==Ln)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",V)),M}function Ie(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=O,this.getTextureUnits=q,this.setTextureUnits=te,this.setTexture2D=se,this.setTexture2DArray=_e,this.setTexture3D=Te,this.setTextureCube=me,this.rebindTextures=$t,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ue,this.dispose=G}function Ug(i,e){function t(n,s=Kn){let r,a=Je.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yc)return i.BYTE;if(n===Mc)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Tc)return i.RGB;if(n===nn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===So)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===bo)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===Vr||n===Gr||n===Hr||n===Wr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Ao||n===Eo||n===Ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Po||n===Io||n===Lo||n===Do||n===Xr||n===No)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Po)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lo)return r.COMPRESSED_R11_EAC;if(n===Do)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xr)return r.COMPRESSED_RG11_EAC;if(n===No)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===Zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===Jo||n===Ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jo||n===Qo||n===qr||n===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:Fg,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,m=null,d=null,u=null,p=null,v=typeof XRWebGLBinding<"u",g=new Kc,x={},f=t.getContextAttributes(),b=null,y=null,T=[],A=[],_=new Fe,w=null,R=null,C=new Rn;C.viewport=new Ge;let I=new Rn;I.viewport=new Ge;let B=[C,I],F=new po,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=T[Y];return se===void 0&&(se=new Ks,T[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=T[Y];return se===void 0&&(se=new Ks,T[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=T[Y];return se===void 0&&(se=new Ks,T[Y]=se),se.getHandSpace()};function Z(Y){let se=A.indexOf(Y.inputSource);if(se===-1)return;let _e=T[se];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,c||a),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<T.length;Y++){let se=A[Y];se!==null&&(A[Y]=null,T[Y].disconnect(se))}P=null,G=null,g.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(b),u=null,d=null,m=null,s=null,y=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),f.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Te=null,me=null;f.depth&&(me=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=f.stencil?Di:Ri,Te=f.stencil?Ss:$n);let Be={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(Be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Gt(d.textureWidth,d.textureHeight,{format:nn,type:Ln,depthTexture:new Pi(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Gt(u.framebufferWidth,u.framebufferHeight,{format:nn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(Y){for(let se=0;se<Y.removed.length;se++){let _e=Y.removed[se],Te=A.indexOf(_e);Te>=0&&(A[Te]=null,T[Te].disconnect(_e))}for(let se=0;se<Y.added.length;se++){let _e=Y.added[se],Te=A.indexOf(_e);if(Te===-1){for(let Be=0;Be<T.length;Be++)if(Be>=A.length){A.push(_e),Te=Be;break}else if(A[Be]===null){A[Be]=_e,Te=Be;break}if(Te===-1)break}let me=T[Te];me&&me.connect(_e)}}function z(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let se=Y.near,_e=Y.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),F.near=I.near=C.near=se,F.far=I.far=C.far=_e,(P!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,G=F.far),F.layers.mask=Y.layers.mask|6,C.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;let Te=Y.parent,me=F.cameras;z(F,Te);for(let Be=0;Be<me.length;Be++)z(me[Be],Te);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),O(Y,F,Te)};function O(Y,se,_e){_e===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ya*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(Y){o=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return x[Y]};let q=null;function te(Y,se){if(h=se.getViewerPose(c||a),p=se,h!==null){let _e=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let Te=!1;_e.length!==F.cameras.length&&(F.cameras.length=0,Te=!0);for(let Ce=0;Ce<_e.length;Ce++){let ke=_e[Ce],et=null;if(u!==null)et=u.getViewport(ke);else{let _t=m.getViewSubImage(d,ke);et=_t.viewport,Ce===0&&(e.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(y))}let He=B[Ce];He===void 0&&(He=new Rn,He.layers.enable(Ce),He.viewport=new Ge,B[Ce]=He),He.matrix.fromArray(ke.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(ke.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(et.x,et.y,et.width,et.height),Ce===0&&(F.matrix.copy(He.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Te===!0&&F.cameras.push(He)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){m=n.getBinding();let Ce=m.getDepthInformation(_e[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),m=n.getBinding();for(let Ce=0;Ce<_e.length;Ce++){let ke=_e[Ce].camera;if(ke){let et=x[ke];et||(et=new Fr,x[ke]=et);let He=m.getCameraImage(ke);et.sourceTexture=He}}}}for(let _e=0;_e<T.length;_e++){let Te=A[_e],me=T[_e];Te!==null&&me!==void 0&&me.update(Te,se,c||a)}q&&q(Y,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}let fe=new ad;fe.setAnimationLoop(te),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},Bg=new yt,gd=new Oe;gd.set(-1,0,0,0,1,0,0,0,1);function zg(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Nc(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,f,b,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),m(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&u(g,x,y)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&l(g,x)):x.isPointsMaterial?o(g,x,f,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===cn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===cn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let f=e.get(x),b=f.envMap,y=f.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function l(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function o(g,x,f,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*f,g.scale.value=b*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function m(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,f){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===cn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=f.texture,g.transmissionSamplerSize.value.set(f.width,f.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let f=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(f.matrixWorld),g.nearDistance.value=f.shadow.camera.near,g.farDistance.value=f.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kg(i,e,t,n){let s={},r={};function a(f,b){let y=b.program;n.uniformBlockBinding(f,y,s[f.id])}function l(f,b){let y=s[f.id];y===void 0&&(p(f),y=o(f),s[f.id]=y,f.addEventListener("dispose",g));let T=b.program;n.updateUBOMapping(f,T);let A=e.render.frame;r[f.id]!==A&&(c(f),r[f.id]=A)}function o(f){let b=i.createBuffer(),y=f.__size,T=f.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(f){let b=s[f.id],y=f.uniforms,T=f.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,_=y.length;A<_;A++){let w=y[A];if(Array.isArray(w))for(let R=0,C=w.length;R<C;R++)h(w[R],A,R,T);else h(w,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(f,b,y,T){if(d(f,b,y,T)===!0){let A=f.__offset,_=f.value;if(Array.isArray(_)){let w=0;for(let R=0;R<_.length;R++){let C=_[R],I=v(C,!0);m(C,f.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,f.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,f.__data)}}function m(f,b,y){typeof f=="number"||typeof f=="boolean"?b[y]=f:f.isMatrix3?(b[y]=f.elements[0],b[y+1]=f.elements[1],b[y+2]=f.elements[2],b[y+3]=0,b[y+4]=f.elements[3],b[y+5]=f.elements[4],b[y+6]=f.elements[5],b[y+7]=0,b[y+8]=f.elements[6],b[y+9]=f.elements[7],b[y+10]=f.elements[8],b[y+11]=0):ArrayBuffer.isView(f)?b.set(f.subarray(0,b.length-y),y):f.toArray(b,y)}function d(f,b,y,T){let A=f.value,_=b+"_"+y;if(Array.isArray(A)){T[_]===void 0&&(T[_]=[]);let w=T[_],R=!1;for(let C=0;C<A.length;C++)u(A[C],w,C)===!0&&(R=!0);return R}return u(A,T,_)}function u(f,b,y){if(b[y]===void 0)return typeof f=="number"||typeof f=="boolean"?b[y]=f:ArrayBuffer.isView(f)?b[y]=f.slice():b[y]=f.clone(),!0;{let T=b[y];if(typeof f=="number"||typeof f=="boolean"){if(T!==f)return b[y]=f,!0}else{if(ArrayBuffer.isView(f))return!0;if(T.equals(f)===!1)return T.copy(f),!0}}return!1}function p(f){let b=f.uniforms,y=0,T=16;for(let _=0,w=b.length;_<w;_++){let R=Array.isArray(b[_])?b[_]:[b[_]];for(let C=0,I=R.length;C<I;C++){let B=R[C],F=Array.isArray(B.value)?B.value:[B.value],P=Array.isArray(b[_])||Array.isArray(B.value),G=y;for(let D=0,k=F.length;D<k;D++){let z=F[D],O=v(z,P),q=y%T,te=q%O.boundary,fe=q+te;y+=te,fe!==0&&T-fe<O.storage&&(y+=T-fe),D===0&&(G=y),y+=O.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((y-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let A=y%T;return A>0&&(y+=T-A),f.__size=y,f.__cache={},this}function v(f,b){let y={boundary:0,storage:0};return typeof f=="number"||typeof f=="boolean"?(y.boundary=4,y.storage=4):f.isVector2?(y.boundary=8,y.storage=8):f.isVector3||f.isColor?(y.boundary=16,y.storage=12):f.isVector4?(y.boundary=16,y.storage=16):f.isMatrix3?(y.boundary=16,y.storage=48):f.isMatrix4?(y.boundary=16,y.storage=64):f.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(f)?(y.boundary=16,y.storage=f.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",f),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(f){let b=f.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let f in s)i.deleteBuffer(s[f]);s={},r={}}return{bind:a,update:l,dispose:x}}var Vg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function Gg(){return hi===null&&(hi=new Ci(Vg,16,16,ts,un),hi.name="DFG_LUT",hi.minFilter=bt,hi.magFilter=bt,hi.wrapS=ri,hi.wrapT=ri,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var sl=class{constructor(e={}){let{canvas:t=Pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Ln}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=u,g=new Set([wo,bo,So]),x=new Set([Ln,$n,sr,Ss,yo,Mo]),f=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,A=null,_=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,B=null,F=null,P=null,G=null;this._outputColorSpace=En;let Z=0,D=0,k=null,z=-1,O=null,q=new Ge,te=new Ge,fe=null,Y=new Qe(0),se=0,_e=t.width,Te=t.height,me=1,Be=null,xt=null,Ce=new Ge(0,0,_e,Te),ke=new Ge(0,0,_e,Te),et=!1,He=new _s,_t=new ja,wt=!1,Zt=!1,mt=new yt,Un=new X,At=new Ge,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Jt(){return k===null?me:1}let U=n;function pn(S,N){return t.getContext(S,N)}let at,ht,ue,St,Pe,Ie,E,M,V,ne,ee,ae,oe,K,j,ce,L,Q,J,he,re,le,Re;try{let S={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){let N="webgl2";if(U=pn(N,S),U===null)throw pn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(S){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ue("WebGLRenderer: "+S.message),S}function We(){at=new Q0(U),at.init(),re=new Ug(U,at),ht=new G0(U,at,e,re),ue=new Dg(U,at),ht.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),F=U.createFramebuffer(),P=U.createFramebuffer(),G=U.createFramebuffer(),St=new n1(U),Pe=new vg,Ie=new Ng(U,at,ue,Pe,ht,re,St),E=new j0(C),M=new sp(U),le=new k0(U,M),V=new e1(U,M,St,le),ne=new s1(U,V,M,le,St),Q=new i1(U,ht,Ie),j=new H0(Pe),ee=new _g(C,E,at,ht,le,j),ae=new zg(C,Pe),oe=new Mg,K=new Eg(at),L=new z0(C,E,ue,ne,p,o),ce=new Lg(C,ne,ht),Re=new kg(U,St,ht,ue),J=new V0(U,at,St),he=new t1(U,at,St),St.programs=ee.programs,C.capabilities=ht,C.extensions=at,C.properties=Pe,C.renderLists=oe,C.shadowMap=ce,C.state=ue,C.info=St}v!==Ln&&(R=new a1(v,t.width,t.height,l,s,r));let ie=new jc(C,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=at.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=at.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(S){S!==void 0&&(me=S,this.setSize(_e,Te,!1))},this.getSize=function(S){return S.set(_e,Te)},this.setSize=function(S,N,$=!0){if(ie.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=S,Te=N,t.width=Math.floor(S*me),t.height=Math.floor(N*me),$===!0&&(t.style.width=S+"px",t.style.height=N+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(_e*me,Te*me).floor()},this.setDrawingBufferSize=function(S,N,$){_e=S,Te=N,me=$,t.width=Math.floor(S*$),t.height=Math.floor(N*$),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(v===Ln){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(q)},this.getViewport=function(S){return S.copy(Ce)},this.setViewport=function(S,N,$,H){S.isVector4?Ce.set(S.x,S.y,S.z,S.w):Ce.set(S,N,$,H),ue.viewport(q.copy(Ce).multiplyScalar(Jt()).round())},this.getScissor=function(S){return S.copy(ke)},this.setScissor=function(S,N,$,H){S.isVector4?ke.set(S.x,S.y,S.z,S.w):ke.set(S,N,$,H),ue.scissor(te.copy(ke).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(S){ue.setScissorTest(et=S)},this.setOpaqueSort=function(S){Be=S},this.setTransparentSort=function(S){xt=S},this.getClearColor=function(S){return S.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,$=!0){let H=0;if(S){let W=!1;if(k!==null){let pe=k.texture.format;W=g.has(pe)}if(W){let pe=k.texture.type,Me=x.has(pe),de=L.getClearColor(),ve=L.getClearAlpha(),Ee=de.r,ze=de.g,Ze=de.b;Me?(f[0]=Ee,f[1]=ze,f[2]=Ze,f[3]=ve,U.clearBufferuiv(U.COLOR,0,f)):(b[0]=Ee,b[1]=ze,b[2]=Ze,b[3]=ve,U.clearBufferiv(U.COLOR,0,b))}else H|=U.COLOR_BUFFER_BIT}N&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),L.dispose(),oe.dispose(),K.dispose(),Ie.dispose(),Pe.dispose(),E.dispose(),ne.dispose(),V.dispose(),le.dispose(),Re.dispose(),ee.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",yh),ie.removeEventListener("sessionend",Mh),os.stop()};function Le(S){S.preventDefault(),Lc("WebGLRenderer: Context Lost."),I=!0}function Ve(){Lc("WebGLRenderer: Context Restored."),I=!1;let S=St.autoReset,N=ce.enabled,$=ce.autoUpdate,H=ce.needsUpdate,W=ce.type;We(),St.autoReset=S,ce.enabled=N,ce.autoUpdate=$,ce.needsUpdate=H,ce.type=W}function ge(S){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ot(S){let N=S.target;N.removeEventListener("dispose",ot),Ft(N)}function Ft(S){ki(S),Pe.remove(S)}function ki(S){let N=Pe.get(S).programs;N!==void 0&&(N.forEach(function($){ee.releaseProgram($)}),S.isShaderMaterial&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,$,H,W,pe){N===null&&(N=on);let Me=W.isMesh&&W.matrixWorld.determinantAffine()<0,de=pf(S,N,$,H,W);ue.setMaterial(H,Me);let ve=$.index,Ee=1;if(H.wireframe===!0){if(ve=V.getWireframeAttribute($),ve===void 0)return;Ee=2}let ze=$.drawRange,Ze=$.attributes.position,Se=ze.start*Ee,$e=(ze.start+ze.count)*Ee;pe!==null&&(Se=Math.max(Se,pe.start*Ee),$e=Math.min($e,(pe.start+pe.count)*Ee)),ve!==null?(Se=Math.max(Se,0),$e=Math.min($e,ve.count)):Ze!=null&&(Se=Math.max(Se,0),$e=Math.min($e,Ze.count));let Et=$e-Se;if(Et<0||Et===1/0)return;le.setup(W,H,de,$,ve);let ft,ut=J;if(ve!==null&&(ft=M.get(ve),ut=he,ut.setIndex(ft)),W.isMesh)H.wireframe===!0?(ue.setLineWidth(H.wireframeLinewidth*Jt()),ut.setMode(U.LINES)):ut.setMode(U.TRIANGLES);else if(W.isLine){let Kt=H.linewidth;Kt===void 0&&(Kt=1),ue.setLineWidth(Kt*Jt()),W.isLineSegments?ut.setMode(U.LINES):W.isLineLoop?ut.setMode(U.LINE_LOOP):ut.setMode(U.LINE_STRIP)}else W.isPoints?ut.setMode(U.POINTS):W.isSprite&&ut.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(at.get("WEBGL_multi_draw"))ut.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Kt=W._multiDrawStarts,be=W._multiDrawCounts,ln=W._multiDrawCount,it=ve?M.get(ve).bytesPerElement:1,ls=Pe.get(H).currentProgram.getUniforms();for(let jt=0;jt<ln;jt++)ls.setValue(U,"_gl_DrawID",jt),ut.render(Kt[jt]/it,be[jt])}else if(W.isInstancedMesh)ut.renderInstances(Se,Et,W.count);else if($.isInstancedBufferGeometry){let Kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,be=Math.min($.instanceCount,Kt);ut.renderInstances(Se,Et,be)}else ut.render(Se,Et)};function vh(S,N,$,H){B!==null&&S.isNodeMaterial&&B.setObject(H,S),wt===!0&&j.setState(S,$,!1),S.transparent===!0&&S.side===xn&&S.forceSinglePass===!1?(S.side=cn,S.needsUpdate=!0,xr(S,N,H),S.side=es,S.needsUpdate=!0,xr(S,N,H),S.side=xn):xr(S,N,H)}this.compile=function(S,N,$=null){$===null&&($=S),B!==null&&B.renderStart(S,N,$),A=K.get($),A.init(N),w.push(A),$.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),S!==$&&S.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),Zt=this.localClippingEnabled,wt=j.init(this.clippingPlanes,Zt),wt===!0&&j.setGlobalState(this.clippingPlanes,N),B!==null&&ce.render(A.state.shadowsArray,$,N);let H=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let de=pe[Me];vh(de,$,N,W),H.add(de)}else vh(pe,$,N,W),H.add(pe)}),A=w.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(S,N,$=null){let H=this.compile(S,N,$);return new Promise(W=>{function pe(){if(H.forEach(function(Me){let ve=Pe.get(Me).currentProgram;(ve===void 0||ve.isReady())&&H.delete(Me)}),H.size===0){W(S);return}setTimeout(pe,10)}at.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Pl=null;function df(S){Pl&&Pl(S)}function yh(){os.stop()}function Mh(){os.start()}let os=new ad;os.setAnimationLoop(df),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(S){Pl=S,ie.setAnimationLoop(S),S===null?os.stop():os.start()},ie.addEventListener("sessionstart",yh),ie.addEventListener("sessionend",Mh),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(S,N);let $=ie.enabled===!0&&ie.isPresenting===!0,H=R!==null&&(k===null||$)&&R.begin(C,k);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,k),A=K.get(S,w.length),A.init(N),A.state.textureUnits=Ie.getTextureUnits(),w.push(A),mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?_t.setFromArrayCamera(N):He.setFromProjectionMatrix(mt,On,N.reversedDepth),Zt=this.localClippingEnabled,wt=j.init(this.clippingPlanes,Zt),T=oe.get(S,_.length),T.init(),_.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Me=C.xr.getDepthSensingMesh();Me!==null&&Il(Me,N,-1/0,C.sortObjects)}Il(S,N,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(Be,xt),$t=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,$t&&L.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),wt===!0&&j.beginShadows();let W=A.state.shadowsArray;if(ce.render(W,S,N),wt===!0&&j.endShadows(),(H&&R.hasRenderPass())===!1){let Me=T.opaque,de=T.transmissive;if(A.setupLights(),N.isArrayCamera){let ve=N.cameras;if(de.length>0)for(let Ee=0,ze=ve.length;Ee<ze;Ee++){let Ze=ve[Ee];bh(Me,de,S,Ze)}$t&&L.render(S);for(let Ee=0,ze=ve.length;Ee<ze;Ee++){let Ze=ve[Ee];Sh(T,S,Ze,Ze.viewport)}}else de.length>0&&bh(Me,de,S,N),$t&&L.render(S),Sh(T,S,N)}k!==null&&D===0&&(Ie.updateMultisampleRenderTarget(k),Ie.updateRenderTargetMipmap(k)),H&&R.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),le.resetDefaultState(),z=-1,O=null,w.pop(),w.length>0?(A=w[w.length-1],Ie.setTextureUnits(A.state.textureUnits),wt===!0&&j.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,B!==null&&B.renderEnd()};function Il(S,N,$,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let Me=N.isArrayCamera?_t:He;if(!S.frustumCulled||S.intersectsFrustum(Me)){H&&At.setFromMatrixPosition(S.matrixWorld).applyMatrix4(mt);let de=ne.update(S),ve=S.material;ve.visible&&T.push(S,de,ve,$,At.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Me=N.isArrayCamera?_t:He;if(!S.frustumCulled||S.intersectsFrustum(Me)){let de=ne.update(S),ve=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),At.copy(S.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),At.copy(de.boundingSphere.center)),At.applyMatrix4(S.matrixWorld).applyMatrix4(mt)),Array.isArray(ve)){let Ee=de.groups;for(let ze=0,Ze=Ee.length;ze<Ze;ze++){let Se=Ee[ze],$e=ve[Se.materialIndex];$e&&$e.visible&&T.push(S,de,$e,$,At.z,Se,N)}}else ve.visible&&T.push(S,de,ve,$,At.z,null,N)}}}let pe=S.children;for(let Me=0,de=pe.length;Me<de;Me++)Il(pe[Me],N,$,H)}function Sh(S,N,$,H){let{opaque:W,transmissive:pe,transparent:Me}=S;A.setupLightsView($),wt===!0&&j.setGlobalState(C.clippingPlanes,$),H&&ue.viewport(q.copy(H)),W.length>0&&ua(W,N,$),pe.length>0&&ua(pe,N,$),Me.length>0&&ua(Me,N,$),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function bh(S,N,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let Se=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new Gt(1,1,{generateMipmaps:!0,type:Se?un:Ln,minFilter:hn,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let pe=A.state.transmissionRenderTarget[H.id],Me=H.viewport||q;pe.setSize(Me.z*C.transmissionResolutionScale,Me.w*C.transmissionResolutionScale);let de=C.getRenderTarget(),ve=C.getActiveCubeFace(),Ee=C.getActiveMipmapLevel();C.setRenderTarget(pe),C.getClearColor(Y),se=C.getClearAlpha(),se<1&&C.setClearColor(16777215,.5),C.clear(),$t&&L.render($);let ze=C.toneMapping;C.toneMapping=ci;let Ze=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),wt===!0&&j.setGlobalState(C.clippingPlanes,H),ua(S,$,H),Ie.updateMultisampleRenderTarget(pe),Ie.updateRenderTargetMipmap(pe),at.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let $e=0,Et=N.length;$e<Et;$e++){let ft=N[$e],{object:ut,geometry:Kt,material:be,group:ln}=ft;if(be.side===xn&&ut.layers.test(H.layers)){let it=be.side;be.side=cn,be.needsUpdate=!0,wh(ut,$,H,Kt,be,ln),be.side=it,be.needsUpdate=!0,Se=!0}}Se===!0&&(Ie.updateMultisampleRenderTarget(pe),Ie.updateRenderTargetMipmap(pe))}C.setRenderTarget(de,ve,Ee),C.setClearColor(Y,se),Ze!==void 0&&(H.viewport=Ze),C.toneMapping=ze}function ua(S,N,$){let H=N.isScene===!0?N.overrideMaterial:null;for(let W=0,pe=S.length;W<pe;W++){let Me=S[W],{object:de,geometry:ve,group:Ee}=Me,ze=Me.material;ze.allowOverride===!0&&H!==null&&(ze=H),de.layers.test($.layers)&&wh(de,N,$,ve,ze,Ee)}}function wh(S,N,$,H,W,pe){B!==null&&W.isNodeMaterial&&B.setObject(S,W),S.onBeforeRender(C,N,$,H,W,pe),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(C,N,$,H,S,pe),W.transparent===!0&&W.side===xn&&W.forceSinglePass===!1?(W.side=cn,W.needsUpdate=!0,C.renderBufferDirect($,N,H,W,S,pe),W.side=es,W.needsUpdate=!0,C.renderBufferDirect($,N,H,W,S,pe),W.side=xn):C.renderBufferDirect($,N,H,W,S,pe),S.onAfterRender(C,N,$,H,W,pe)}function Th(S){let N=0;for(let $ of S)$.texture!==null&&N++;return N}function xr(S,N,$){N.isScene!==!0&&(N=on);let H=Pe.get(S),W=A.state.lights,pe=A.state.shadowsArray,Me=W.state.version,de=ee.getParameters(S,W.state,pe,N,$,A.state.lightProbeGridArray),ve=ee.getProgramCacheKey(de),Ee=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let ze=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=E.get(S.envMap||H.environment,ze),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ee===void 0&&(S.addEventListener("dispose",ot),Ee=new Map,H.programs=Ee,H.programVariants=new Map);let Ze=Ee.get(ve);if(Ze!==void 0){if(H.currentProgram===Ze&&H.lightsStateVersion===Me)return Eh(S,de),Ze}else de.uniforms=ee.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,$,de),S.onBeforeCompile(de,C),Ze=ee.acquireProgram(de,ve),Ee.set(ve,Ze),H.uniforms=de.uniforms;let Se=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Se.clippingPlanes=j.uniform),Eh(S,de),H.needsLights=gf(S),H.lightsStateVersion=Me,H.needsLights&&(Se.ambientLightColor.value=W.state.ambient,Se.lightProbe.value=W.state.probe,Se.sunLights.value=W.state.sun,Se.sunLightShadows.value=W.state.sunShadow,Se.directionalLights.value=W.state.directional,Se.directionalLightShadows.value=W.state.directionalShadow,Se.spotLights.value=W.state.spot,Se.spotLightShadows.value=W.state.spotShadow,Se.rectAreaLights.value=W.state.rectArea,Se.ltc_1.value=W.state.rectAreaLTC1,Se.ltc_2.value=W.state.rectAreaLTC2,Se.pointLights.value=W.state.point,Se.pointLightShadows.value=W.state.pointShadow,Se.hemisphereLights.value=W.state.hemi,Se.sunShadowMatrix.value=W.state.sunShadowMatrix,Se.sunShadowCascade.value=W.state.sunShadowCascade,Se.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Se.spotLightMatrix.value=W.state.spotLightMatrix,Se.spotLightMap.value=W.state.spotLightMap,Se.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Th(A.state.lightProbeGridArray),H.currentProgram=Ze,H.uniformsList=null,Ze}function ff(S,N,$,H,W){let pe=Pe.get(S),Me=pe.currentProgram.id+","+H+","+W,de=pe.programVariants.get(Me);return de===void 0?(de=xr(S,N,$),pe.programVariants.set(Me,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=H,pe.toneMapping=W),de}function Ah(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=ar.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Eh(S,N){let $=Pe.get(S);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function pf(S,N,$,H,W){N.isScene!==!0&&(N=on),Ie.resetTextureUnits();let pe=N.fog,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,de=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Je.workingColorSpace,ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ee=E.get(H.envMap||Me,ve),ze=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ze=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!$.morphAttributes.position,$e=!!$.morphAttributes.normal,Et=!!$.morphAttributes.color,ft=ci;H.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ft=C.toneMapping);let ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Kt=ut!==void 0?ut.length:0,be=Pe.get(H),ln=A.state.lights;if(wt===!0&&(Zt===!0||S!==O)){let vt=S===O&&H.id===z;j.setState(H,S,vt)}let it=!1,ls=!1;H.version===be.__version?be.needsLights&&be.lightsStateVersion!==ln.state.version||W.isBatchedMesh&&be.batching===!1||!W.isBatchedMesh&&be.batching===!0||W.isBatchedMesh&&be.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&be.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&be.instancing===!1||!W.isInstancedMesh&&be.instancing===!0||W.isSkinnedMesh&&be.skinning===!1||!W.isSkinnedMesh&&be.skinning===!0||W.isInstancedMesh&&be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&be.instancingMorph===!1&&W.morphTexture!==null||be.envMap!==Ee||H.fog===!0&&be.fog!==pe||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==j.numPlanes||be.numIntersection!==j.numIntersection)||be.vertexAlphas!==ze||be.vertexTangents!==Ze||be.morphTargets!==Se||be.morphNormals!==$e||be.morphColors!==Et||be.morphTargetsCount!==Kt||be.numLightProbeGrids!==Th(A.state.lightProbeGridArray)?it=!0:(be.outputColorSpace!==de||be.toneMapping!==ft)&&(ls=!0):(it=!0,be.__version=H.version);let jt=be.currentProgram;(it===!0||ls===!0)&&(jt=ls===!0?ff(H,N,W,de,ft):xr(H,N,W),B&&H.isNodeMaterial&&B.onUpdateProgram(H,jt,be));let da=!1,Vi=!1,cs=!1,tt=jt.getUniforms(),qt=be.uniforms;if(ue.useProgram(jt.program)&&(da=!0,Vi=!0,cs=!0),H.id!==z&&(z=H.id,Vi=!0),da||O!==S){ue.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),tt.setValue(U,"projectionMatrix",S.projectionMatrix),tt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Ot=tt.map.cameraPosition;Ot!==void 0&&Ot.setValue(U,Un.setFromMatrixPosition(S.matrixWorld)),ht.logarithmicDepthBuffer&&tt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&tt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),O!==S&&(O=S,Vi=!0,cs=!0)}if(be.needsLights&&(ln.state.sunShadowMap.length>0&&tt.setValue(U,"sunShadowMap",ln.state.sunShadowMap,Ie),ln.state.directionalShadowMap.length>0&&tt.setValue(U,"directionalShadowMap",ln.state.directionalShadowMap,Ie),ln.state.spotShadowMap.length>0&&tt.setValue(U,"spotShadowMap",ln.state.spotShadowMap,Ie),ln.state.pointShadowMap.length>0&&tt.setValue(U,"pointShadowMap",ln.state.pointShadowMap,Ie)),W.isSkinnedMesh){tt.setOptional(U,W,"bindMatrix"),tt.setOptional(U,W,"bindMatrixInverse");let vt=W.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),tt.setValue(U,"boneTexture",vt.boneTexture,Ie))}W.isBatchedMesh&&(tt.setOptional(U,W,"batchingTexture"),tt.setValue(U,"batchingTexture",W._matricesTexture,Ie),tt.setOptional(U,W,"batchingIdTexture"),tt.setValue(U,"batchingIdTexture",W._indirectTexture,Ie),tt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&tt.setValue(U,"batchingColorTexture",W._colorsTexture,Ie));let Hn=$.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&Q.update(W,$,jt),(Vi||be.receiveShadow!==W.receiveShadow)&&(be.receiveShadow=W.receiveShadow,tt.setValue(U,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(qt.envMapIntensity.value=N.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=Gg()),Vi){if(tt.setValue(U,"toneMappingExposure",C.toneMappingExposure),be.needsLights&&mf(qt,cs),pe&&H.fog===!0&&ae.refreshFogUniforms(qt,pe),ae.refreshMaterialUniforms(qt,H,me,Te,A.state.transmissionRenderTarget[S.id]),be.needsLights&&be.numLightProbeGrids>0){let vt=y,Ot=0;for(let yi of A.state.lightProbeGridArray)yi.texture!==null&&(vt.textures[Ot]=yi.texture,vt.min[Ot]=yi.boundingBox.min,vt.max[Ot]=yi.boundingBox.max,vt.resolution[Ot]=yi.resolution,Ot++);for(let yi in vt)vt[yi].length=Ot;qt.probesSH.value=vt.textures,qt.probesMin.value=vt.min,qt.probesMax.value=vt.max,qt.probesResolution.value=vt.resolution}ar.upload(U,Ah(be),qt,Ie)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ar.upload(U,Ah(be),qt,Ie),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&tt.setValue(U,"center",W.center),tt.setValue(U,"modelViewMatrix",W.modelViewMatrix),tt.setValue(U,"normalMatrix",W.normalMatrix),tt.setValue(U,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let vt=H.uniformsGroups;for(let Ot=0,yi=vt.length;Ot<yi;Ot++){let Ch=vt[Ot];Re.update(Ch,jt),Re.bind(Ch,jt)}}return jt}function mf(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function gf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(S,N,$){let H=Pe.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Pe.get(S.texture).__webglTexture=N,Pe.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let $=Pe.get(S);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,$=0){k=S,Z=N,D=$;let H=null,W=!1,pe=!1;if(S){let de=Pe.get(S);if(de.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),q.copy(S.viewport),te.copy(S.scissor),fe=S.scissorTest,ue.viewport(q),ue.scissor(te),ue.setScissorTest(fe),z=-1;return}else if(de.__webglFramebuffer===void 0)Ie.setupRenderTarget(S);else if(de.__hasExternalTextures)Ie.rebindTextures(S,Pe.get(S.texture).__webglTexture,Pe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ze=S.depthTexture;if(de.__boundDepthTexture!==ze){if(ze!==null&&Pe.has(ze)&&(S.width!==ze.image.width||S.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(S)}}let ve=S.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(pe=!0);let Ee=Pe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ee[N])?H=Ee[N][$]:H=Ee[N],W=!0):S.samples>0&&Ie.useMultisampledRTT(S)===!1?H=Pe.get(S).__webglMultisampledFramebuffer:Array.isArray(Ee)?H=Ee[$]:H=Ee,q.copy(S.viewport),te.copy(S.scissor),fe=S.scissorTest}else q.copy(Ce).multiplyScalar(me).floor(),te.copy(ke).multiplyScalar(me).floor(),fe=et;if($!==0&&(H=F),ue.bindFramebuffer(U.FRAMEBUFFER,H)&&ue.drawBuffers(S,H),ue.viewport(q),ue.scissor(te),ue.setScissorTest(fe),W){let de=Pe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,$)}else if(pe){let de=N;for(let ve=0;ve<S.textures.length;ve++){let Ee=Pe.get(S.textures[ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ve,Ee.__webglTexture,$,de)}}else if(S!==null&&$!==0){let de=Pe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,$)}z=-1};function Rh(S){let N=Pe.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=ht.textureFormatReadable(S.format),N.__typeReadable=ht.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,$,H,W,pe,Me,de=0){if(!(S&&S.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Me!==void 0&&(ve=ve[Me],Array.isArray(ve)&&(ve=ve[0])),ve){ue.bindFramebuffer(U.FRAMEBUFFER,ve);try{let Ee=S.textures[de],ze=Ee.format,Ze=Ee.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Se=Rh(Ee);if(Se.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&$>=0&&$<=S.height-W&&U.readPixels(N,$,H,W,re.convert(ze),re.convert(Ze),pe)}finally{let Ee=k!==null?Pe.get(k).__webglFramebuffer:null;ue.bindFramebuffer(U.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(S,N,$,H,W,pe,Me,de=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Me!==void 0&&(ve=ve[Me],Array.isArray(ve)&&(ve=ve[0])),ve)if(N>=0&&N<=S.width-H&&$>=0&&$<=S.height-W){ue.bindFramebuffer(U.FRAMEBUFFER,ve);let Ee=S.textures[de],ze=Ee.format,Ze=Ee.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Se=Rh(Ee);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$e),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(N,$,H,W,re.convert(ze),re.convert(Ze),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Et=k!==null?Pe.get(k).__webglFramebuffer:null;ue.bindFramebuffer(U.FRAMEBUFFER,Et);let ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Lu(U,ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer($e),U.deleteSync(ft),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,$=0){let H=Math.pow(2,-$),W=Math.floor(S.image.width*H),pe=Math.floor(S.image.height*H),Me=N!==null?N.x:0,de=N!==null?N.y:0;Ie.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Me,de,W,pe),ue.unbindTexture()},this.copyTextureToTexture=function(S,N,$=null,H=null,W=0,pe=0){let Me,de,ve,Ee,ze,Ze,Se,$e,Et,ft=S.isCompressedTexture?S.mipmaps[pe]:S.image;if($!==null)Me=$.max.x-$.min.x,de=$.max.y-$.min.y,ve=$.isBox3?$.max.z-$.min.z:1,Ee=$.min.x,ze=$.min.y,Ze=$.isBox3?$.min.z:0;else{let tt=Math.pow(2,-W);Me=Math.floor(ft.width*tt),de=Math.floor(ft.height*tt),S.isDataArrayTexture?ve=ft.depth:S.isData3DTexture?ve=Math.floor(ft.depth*tt):ve=1,Ee=0,ze=0,Ze=0}H!==null?(Se=H.x,$e=H.y,Et=H.z):(Se=0,$e=0,Et=0);let ut=re.convert(N.format),Kt=re.convert(N.type),be;N.isData3DTexture?(Ie.setTexture3D(N,0),be=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ie.setTexture2DArray(N,0),be=U.TEXTURE_2D_ARRAY):(Ie.setTexture2D(N,0),be=U.TEXTURE_2D),ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let ln=ue.getParameter(U.UNPACK_ROW_LENGTH),it=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),ls=ue.getParameter(U.UNPACK_SKIP_PIXELS),jt=ue.getParameter(U.UNPACK_SKIP_ROWS),da=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,ft.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ft.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Ee),ue.pixelStorei(U.UNPACK_SKIP_ROWS,ze),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,Ze);let Vi=S.isDataArrayTexture||S.isData3DTexture,cs=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let tt=Pe.get(S),qt=Pe.get(N),Hn=Pe.get(tt.__renderTarget),vt=Pe.get(qt.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ot=0;Ot<ve;Ot++)Vi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(S).__webglTexture,W,Ze+Ot),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(N).__webglTexture,pe,Et+Ot)),U.blitFramebuffer(Ee,ze,Ee+Me,ze+de,Se,$e,Se+Me,$e+de,U.DEPTH_BUFFER_BIT,U.NEAREST);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||Pe.has(S)){let tt=Pe.get(S),qt=Pe.get(N);ue.bindFramebuffer(U.READ_FRAMEBUFFER,P),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let Hn=0;Hn<ve;Hn++)Vi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tt.__webglTexture,W,Ze+Hn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tt.__webglTexture,W),cs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.__webglTexture,pe,Et+Hn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qt.__webglTexture,pe),W!==0?U.blitFramebuffer(Ee,ze,Ee+Me,ze+de,Se,$e,Se+Me,$e+de,U.COLOR_BUFFER_BIT,U.NEAREST):cs?U.copyTexSubImage3D(be,pe,Se,$e,Et+Hn,Ee,ze,Me,de):U.copyTexSubImage2D(be,pe,Se,$e,Ee,ze,Me,de);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else cs?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(be,pe,Se,$e,Et,Me,de,ve,ut,Kt,ft.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(be,pe,Se,$e,Et,Me,de,ve,ut,ft.data):U.texSubImage3D(be,pe,Se,$e,Et,Me,de,ve,ut,Kt,ft):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,Se,$e,Me,de,ut,Kt,ft.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,Se,$e,ft.width,ft.height,ut,ft.data):U.texSubImage2D(U.TEXTURE_2D,pe,Se,$e,Me,de,ut,Kt,ft);ue.pixelStorei(U.UNPACK_ROW_LENGTH,ln),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,it),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,ls),ue.pixelStorei(U.UNPACK_SKIP_ROWS,jt),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,da),pe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(be),ue.unbindTexture()},this.initRenderTarget=function(S){Pe.get(S).__webglFramebuffer===void 0&&Ie.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ie.setTextureCube(S,0):S.isData3DTexture?Ie.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ie.setTexture2DArray(S,0):Ie.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){Z=0,D=0,k=null,ue.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var Qr=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ns=(i,e,t)=>(t=Qr((t-i)/(e-i)),t*t*(3-2*t)),Hg=(i,e,t)=>i+(e-i)*t,xd=482,jr=815,Qc=2,ea=[{id:"mustard",name:"Mustard",d:[-.02,-.16,-1.15]},{id:"litchi",name:"Litchi",d:[0,-.09,-.62]},{id:"wild",name:"Wild",d:[0,0,0]},{id:"kalijira",name:"Kalijira",d:[.5,1.1,1.6]}],ol={250:.794,500:1,1e3:1.26},Wg="float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.03+7.)*.3+vn(p*4.1+3.)*.2;}",ll="precision highp float;varying vec2 v;",Xg=ll+Wg+`uniform sampler2D A;uniform vec2 res,off,img;uniform vec4 bow;uniform float t,op,haze,edge,rock,line;
void main(){vec2 s=vec2(v.x,1.-v.y)*res,p=(s-off)/img;float under=max(0.,p.y-.997);if(p.y>.997)p.y=1.994-p.y;p.y=abs(p.y);
float side=p.x<bow.x?mix(bow.z,bow.y,p.x/bow.x):mix(bow.y,bow.w,(p.x-bow.x)/(1.-bow.x)),out1=smoothstep(.004,.030,side-p.y),far=clamp((p.y-line)/(side-line+.02),0.,1.),wet=out1*smoothstep(line,line+.02,p.y);
p.y+=out1*rock*.0016;p.x+=wet*(sin(p.y*260./(.35+far)+t*1.2+vn(p*vec2(16.,70.))*5.)*.0010+(vn(vec2(p.x*24.,p.y*130.-t*.6))-.5)*.0042)*(.25+far);p.y+=wet*(vn(vec2(p.x*34.+t*.35,p.y*100.))-.5)*.0024*(.25+far);
vec3 c=texture2D(A,vec2(clamp(p.x,.002,.998),1.-p.y)).rgb;c+=wet*pow(vn(vec2(p.x*60.-t*.3,p.y*300.+t*.9)),9.)*vec3(.50,.48,.40)*(1.-smoothstep(.0,.6,p.x));
float m=fb(vec2(p.x*2.6-t*.03,p.y*6.))*smoothstep(line+.16,line-.04,p.y);c=mix(c,vec3(.885,.895,.865),out1*clamp(m*.50+smoothstep(line+.13,line-.12,p.y)*.66,0.,.84));
/* below the plank it is dark in the boat, so the prices can be read */
float low=smoothstep(edge-16.,edge+14.,s.y);c*=1.-low*(.52+.44*smoothstep(0.,.04,under));c=mix(c,c*vec3(.95,.86,.76),low);
if(haze>.001){vec2 q=vec2(v.x*1.9*res.x/res.y-t*.05,v.y*1.9+haze*1.4);float cl=fb(q+.9*vec2(fb(q+3.),fb(q*1.3+9.)));c=mix(c,vec3(.93,.92,.87)*(.90+.13*cl),clamp(haze*1.5-(1.-cl)*(1.-haze)*1.3,0.,1.));}gl_FragColor=vec4(c,1.)*op;}`,qg=ll+"uniform vec3 hue;uniform float op;void main(){vec2 p=(v-.5)*2.;float a=.62*exp(-pow(length(p/vec2(.56,.36)),4.));vec2 q=p-vec2(.20,-.16);a=max(a,.42*exp(-dot(q/vec2(.52,.36),q/vec2(.52,.36))));vec2 g=(p-vec2(.40,-.38))/vec2(.26,.14);gl_FragColor=vec4(hue*exp(-dot(g,g))*.34,a)*op;}",Yg=ll+`uniform sampler2D F,E,K,L;uniform vec3 dab;uniform float lvl,corked,front,t,stir,op;
vec3 tint(vec3 c){float d=clamp(log((c.r+.02)/(c.b+.02))/2.47,0.,1.4);vec3 o=c*exp(-dab*1.3*d);o.b=min(o.b,max(c.b,o.g*.62));return min(o,vec3(1.));}
float glass(vec3 c){float l=dot(c,vec3(.3,.59,.11));return .30+.70*smoothstep(.05,.24,abs(l-.775));}
void main(){vec2 p=vec2(v.x*482.,(1.-v.y)*815.);vec4 f=texture2D(F,v),e=texture2D(E,v);vec2 k=texture2D(K,v).rg;float xn=(p.x-241.)/207.,cur=sqrt(max(0.,1.-xn*xn));
float cork=smoothstep(.20,.34,(f.r-f.b)/max(f.r,.01));f.rgb=mix(f.rgb,tint(f.rgb),k.g);
/* what is printed on the paper */
float lx=clamp((p.x-241.)/216.,-1.,1.),ly=(p.y-398.-55.*sqrt(1.-lx*lx))/160.;float ink=texture2D(L,vec2(.5+asin(lx)/3.1416,1.-ly)).a*step(0.,ly)*step(ly,1.);vec3 paper=vec3(.13,.09,.05);f.rgb=mix(f.rgb,f.rgb*paper,ink*k.r);e.rgb=mix(e.rgb,e.rgb*paper,ink*k.r);
float ys=mix(722.,292.,lvl),ry=mix(52.,34.,lvl),yf=ys+ry*cur,yb=ys-ry*cur,has=step(.001,lvl),free1=1.-k.r;
float body=has*smoothstep(yf-1.2,yf+1.2,p.y)*free1,top=has*smoothstep(yb-1.,yb+1.,p.y)*(1.-smoothstep(yf-1.2,yf+1.2,p.y))*free1*step(abs(xn),1.);
vec3 deep=tint(texture2D(F,vec2(v.x,1.-376./815.)).rgb);vec2 r=vec2(p.x-241.,(p.y-ys)*205./ry);float rd=length(r),w=sin(rd*.13-t*6.)*exp(-rd/48.)*stir;vec3 sur=mix(deep*1.04,vec3(.96,.92,.80),clamp(.20+.16*(-r.x*.6-r.y*.4)/205.+w*.20,0.,.8))+vec3(1.,.8,.4)*exp(-rd/16.)*stir*.22;
float ga=max(glass(e.rgb),k.r)*e.a;vec4 c=vec4(e.rgb*ga,ga);c=mix(c,vec4(sur,1.)*e.a,top*.94);vec4 full=vec4(f.rgb,1.)*max(max(glass(f.rgb),cork),max(max(k.r,k.g),smoothstep(330.,350.,p.y)))*f.a;vec4 fb1=vec4(f.rgb,1.)*f.a;c=mix(c,fb1,body);c.rgb+=has*free1*exp(-abs(p.y-yf)/2.2)*vec3(.24,.17,.07)*e.a*step(abs(xn),.985);
if(front>.5){float hl=smoothstep(.84,.97,dot(e.rgb,vec3(.3,.59,.11)))*.5+.16*smoothstep(116.,122.,p.y);vec4 g=vec4(e.rgb,1.)*hl*e.a*free1*(1.-top);g=mix(g,vec4(0.),0.);g=mix(g,vec4(e.rgb,1.)*e.a,k.r);g=mix(g,fb1,body);c=g;}
c=mix(c,full,corked);gl_FragColor=c*op;}`,Zg=ll+"uniform sampler2D A;uniform float cut,op;void main(){vec4 c=texture2D(A,v);float a=c.a*smoothstep(cut-.01,cut+.01,v.y)*op;gl_FragColor=vec4(c.rgb*a,a);}",is={k:1},lt=cl();function cl(){let i=innerHeight>innerWidth;return navigator.maxTouchPoints>0?Math.min(screen.width,screen.height)<600&&(i||(screen.orientation?.type||"").startsWith("portrait")):i&&innerWidth<600}function ta(i,e,t,n){let s=n?Math.min(e*.243,t*.178):t<480?e*.215:Math.min(e*.185,290,t*.36),r=Math.min(s*.78,n?t*.125:t*.2),a=t*(n?is.k*(lt?.555:t*is.k<640?.5:t*is.k<780?.53:.56):t<480?.625:.735),l=(1-ns(.14,.36,i))*t*.55,o=n?[882,1568,.765]:[1568,1045,.795],c=Math.max(e/o[0],a/o[1]/o[2])*(n?1.06:1.01),h=o[0]*c,m=o[1]*c;return{pitch:s,w:r,y:a+l,x:ea.map((d,u)=>e/2+(u-1.5)*s),img:[h,m],off:[(e-h)/2,a-m*o[2]+l],edge:a+m*((n?.808:.845)-o[2])+l}}function _d(i,e,t,n,s,r=n){let a=c=>Object.fromEntries(Object.entries(c).map(([h,m])=>[h,{value:m}])),l=(c=0,h=0)=>new Fe(c,h),o={jars:[],size:1,want:1,hop:[9,9,9,9]};return o.boat=t(r,e(Xg,a({A:null,res:l(),off:l(),img:l(),bow:new Ge,t:0,op:0,haze:1,edge:0,rock:0,line:0})),8),ea.forEach((c,h)=>{let m=document.createElement("canvas");m.width=1360,m.height=320;let d=new Nr(m);d.generateMipmaps=!0,d.minFilter=hn,d.anisotropy=4;let u=v=>e(Yg,a({F:i.jarfull,E:i.jarempty,K:i.jarmask,L:d,dab:new X(...c.d),lvl:1,corked:1,front:v,t:0,stir:0,op:1})),p=[Math.exp(-.1-c.d[0]),Math.exp(-.75-c.d[1]),Math.exp(-3-c.d[2])];o.jars.push({c:m,L:d,sh:t(n,e(qg,a({hue:new X(...p),op:1})),9),o:t(n,u(0),10),f:h===Qc?t(s,u(1),5):null})}),o.cork=t(s,e(Zg,a({A:i.cork,cut:0,op:1})),4),o.all=[o.boat,o.cork,...o.jars.flatMap(c=>[c.sh,c.o,...c.f?[c.f]:[]])],o.all.forEach(c=>{c.visible=!1}),o.print=c=>ea.forEach((h,m)=>{let{c:d,L:u}=o.jars[m],p=d.getContext("2d");p.clearRect(0,0,d.width,d.height),p.textAlign="center",p.fillStyle="#000",p.font="128px Young, Georgia, serif",p.fillText(h.name,680,172),p.font="600 50px Hind, sans-serif",p.fillText("Honey King   "+(c===1e3?"1 kg":c+" g"),680,252),u.needsUpdate=!0}),o}function vd(i,e,t,n,s,r,a,l,o){let c=e>.12;i.all.forEach(f=>{f.visible=c});let h=ta(e,s,r,a),m=Math.sin(t*.7),d=m*1.6;i.size+=(i.want-i.size)*(1-Math.exp(-n*8));let u=Qr((e-.36)/.42),p=ns(.925,.945,e),v=f=>{let b=h.w*i.size,y=b*jr/xd,T=i.hop[f]+=n,A=T<.7?Math.sin(T/.7*Math.PI)*16:0;return{w:b,h:y,cx:h.x[f],cy:h.y+d-A+y*(.5-740/jr),up:A}},g=v(Qc),x=g.cy-g.h/2+g.h*Hg(722,292,u)/jr;if(c){let f=i.boat.material.uniforms;f.A.value=l[a?"boattall":"boat"],o(i.boat,s/2,r/2,s,r),f.res.value.set(s,r),f.off.value.set(h.off[0],h.off[1]+d),f.img.value.set(...h.img),a?f.bow.value.set(.505,.462,.602,.597):f.bow.value.set(.5,.335,.688,.704),f.line.value=a?.452:.318,f.t.value=t,f.rock.value=m,f.op.value=ns(.12,.16,e),f.haze.value=1-ns(.17,.33,e),f.edge.value=h.edge+d,i.jars.forEach((_,w)=>{let R=v(w),C=R.w*(1-R.up*.004);o(_.sh,R.cx,h.y+d,C*2.3,C*1),_.sh.material.uniforms.op.value=ns(.17,.3,e)*(1-R.up*.02);for(let I of[_.o,_.f])if(I){let B=I.material.uniforms;o(I,R.cx,R.cy,R.w,R.h),B.t.value=t,B.op.value=ns(.17,.3,e),w===Qc&&(B.lvl.value=u,B.corked.value=p,B.stir.value=ns(.36,.39,e)*(1-ns(.8,.86,e)))}});let b=g.w*284/xd,y=b*265/320*1,T=Qr((e-.86)/.07),A=g.cy-g.h/2+g.h*15/jr+y/2-(1-T*T*(3-2*T))*r*.55;i.cork.visible=e>.85&&p<1,i.cork.material.uniforms.op.value=1-p,i.cork.material.uniforms.cut.value=Qr((A+y/2-(g.cy-g.h/2+g.h*128/jr))/y),o(i.cork,g.cx,A,b,y,(1-T)*.1)}return{D:h,x:g.cx,y:x,cut:e>.78?Math.pow(Qr((e-.78)/.075),1.7):0}}var eh=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ni=(i,e,t)=>(t=eh((t-i)/(e-i)),t*t*(3-2*t)),_n=(i,e,t)=>i+(e-i)*t,yd=Math.cos(23.7*Math.PI/180),Pt=(i,e)=>[(i-87.2)*yd,26.9-e],$g=[6*yd,6.6],hl=1.6,rn=[{g:Pt(89.52,24.2),at:[.155,.245],ab:[.05,.27,1.3]},{g:Pt(90.28,23.22),at:[.37,.45],ab:[.66,1.8,4.4]},{g:Pt(89.02,24.42),at:[.6,.67],ab:[.05,.42,2]},{g:Pt(89.26,22.14),at:[.82,.92],ab:[.03,.5,2.5]}],na=[Pt(89.52,24.2),Pt(89.78,23.98),Pt(89.86,23.62),Pt(90.1,23.36),Pt(90.28,23.22),Pt(90.02,23.02),Pt(89.62,23.1),Pt(89.34,23.46),Pt(89.16,23.92),Pt(89.02,24.42),Pt(88.78,24.3),Pt(88.86,23.86),Pt(88.98,23.3),Pt(89.2,22.82),Pt(89.24,22.46),Pt(89.26,22.14)],Jg=[0,4,9,15],Ut=[];{let i=na.length,e=(s,r,a,l,o)=>.5*(2*r+(a-s)*o+(2*s-5*r+4*a-l)*o*o+(3*r-s-3*a+l)*o*o*o),t=0,n=null;for(let s=0;s<i-1;s++)for(let r=0;r<28+(s===i-2);r++){let a=r/28,l=[0,1].map(o=>e(na[Math.max(0,s-1)][o],na[s][o],na[s+1][o],na[Math.min(i-1,s+2)][o],a));l[0]+=Math.sin((s+a)*5.1)*.012,l[1]+=Math.sin((s+a)*6.3+1)*.012,n&&(t+=Math.hypot(l[0]-n[0],l[1]-n[1])),Ut.push([...l,t]),n=l}}var ul=Jg.map(i=>Ut[Math.min(Ut.length-1,i*28)][2]),Kg=Ut[Ut.length-1][2],jg=i=>{let e=0,t=Ut.length-1;for(;t-e>1;){let s=e+t>>1;Ut[s][2]>i?t=s:e=s}let n=eh((i-Ut[e][2])/(Ut[t][2]-Ut[e][2]));return[_n(Ut[e][0],Ut[t][0],n),_n(Ut[e][1],Ut[t][1],n)]},Qg=i=>{for(let e=0;e<3;e++){if(i<rn[e].at[1])return ul[e];if(i<rn[e+1].at[0]){let t=(i-rn[e].at[1])/(rn[e+1].at[0]-rn[e].at[1]);return _n(ul[e],ul[e+1],_n(t,Ni(0,1,t),.8))}}return Kg},e2=`precision highp float;varying vec2 v;uniform sampler2D A,K,Z;uniform highp sampler2D Q;uniform vec2 res,look,mid,size,sun;uniform vec4 box,pool[4],stops,tag[5];uniform float tagon[5];uniform vec3 ab[4],lit;uniform float D,ph,foc,op,haze,blur,sp,wd,t,ppu,shade;uniform vec2 front,sh;
float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.03+7.)*.3+vn(p*4.1+3.)*.2;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
vec3 way(vec2 g){vec2 q=(g-box.xy)/box.zw;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec3(.35,0.,1.);return texture2D(Q,q).rgb;}
/* outside of the honey: negative inside */
float body(vec2 g,out float s){vec3 w=way(g);s=w.y;float old=smoothstep(0.,.7,sp-s),d=(s<=sp?w.x:1.)-wd*mix(.72,1.12,old)*w.z;d=min(d,distance(g,front)-wd*.8);
for(int i=0;i<4;i++){float r=pool[i].z;if(r<=0.)continue;vec2 a=g-pool[i].xy;float l=length(a);if(l>r*1.3+.16&&d<.3||l>r*1.3+.5)continue;vec2 n=a/max(l,1e-4);d=smin(d,l-r*(1.+.42*(vn(n*1.25+float(i)*9.+3.)-.5)+.05*(vn(n*3.1+float(i)*5.)-.5)),.075);}return d;}
float hill(vec2 g){float s,d=-body(g,s),e=wd*1.05;if(d<=0.)return 0.;float q=1.-clamp(d/e,0.,1.);float h=sqrt(max(0.,1.-q*q))*e+wd*.50*smoothstep(0.,1.,d/(wd*2.3));float l=distance(g,front)*ppu;return h+e*lit.x*(exp(-l*l/260.)*.9+sin(l*.42-t*5.)*.10*exp(-l/22.));}

#ifdef PHONE
vec3 ZW=vec3(1.);float LD=0.;
#define TX(S,q) textureLod(S,q,LD+log2(float(textureSize(S,0).x)))
#define EDGE ZW
#else
#define EDGE fwidth(z)
#define TX(S,q) texture2D(S,q)
#endif
vec3 land(vec2 g,float b){vec2 q=g/size;q.y=1.-q.y;vec2 e=abs(q-.5);vec3 c=b<.05?TX(A,q).rgb:textureLod(A,q,b*5.).rgb;vec4 k=TX(K,q);float far=textureLod(K,q,5.).r;
float l=dot(c,vec3(.3,.59,.11));float wide=textureLod(K,q,7.).r;vec3 o=mix(mix(vec3(l),c,.7)*mix(vec3(.44,.52,.50),vec3(.56,.62,.58),far),c*vec3(.62,.86,.92),k.g*.8);vec3 rim=mix(vec3(.150,.195,.150),vec3(.070,.165,.185),smoothstep(.68,.95,1.-q.y));o=mix(rim,o,smoothstep(.0,.30,wide)*.65+.35);c=mix(o,c*1.06,mix(k.r,1.,k.g*smoothstep(.02,.5,far)*.7));
/* light moving on rivers and sea */
if(k.g>.01)c+=k.g*(1.-b)*vec3(.95,.92,.80)*pow(vn(g*46.+vec2(t*.35,-t*.22))*vn(g*61.-vec2(t*.28,t*.12)),3.)*.28;
/* the districts of a honey, once it has arrived */
vec3 z=TX(Z,q).rgb,w=clamp(1.-abs(z-.5)/max(EDGE*1.3,vec3(.02)),0.,1.);vec3 on=smoothstep(vec3(.2),vec3(1.),vec3(pool[0].w,pool[1].w,pool[2].w));c*=1.+.20*dot(z,on);c=mix(c,vec3(1.,.90,.62),clamp(dot(w,on),0.,1.)*.62*(1.-b));
return mix(c,rim,smoothstep(.30,.495,max(e.x,e.y))*(1.-k.r));}
void main(){vec2 p=(vec2(v.x,1.-v.y)*res-mid)/(res.y*foc);float cp=cos(ph),s1=sin(ph),k=cp+p.y*s1;vec3 sky=mix(vec3(.90,.88,.80),vec3(.72,.79,.80),clamp(-k*2.,0.,1.));vec3 c=sky;
if(k>.002){float tt=D*cp/k;vec2 g=vec2(look.x+p.x*tt,look.y+D*s1+tt*(p.y*cp-s1));vec2 view=vec2(0.,s1);
#ifdef PHONE
vec2 q0=g/size;q0.y=1.-q0.y;ZW=fwidth(texture2D(Z,q0).rgb);vec2 dx=dFdx(q0),dy=dFdy(q0);LD=.5*log2(max(1e-12,min(dot(dx,dx),dot(dy,dy))*2.));
#endif

float s,d=body(g,s);vec3 back;
/* honey gathers sunlight and throws it on the ground on its far side */
if(d>wd*4.2){c=land(g,blur);}else if(d>0.){c=land(g,blur);float s2,d2=body(g+sun*wd*.9,s2);float near=exp(-d/(wd*.55));c*=1.-.34*near*smoothstep(wd*.6,-wd*.4,d2);c+=vec3(.95,.55,.10)*exp(-d/(wd*.8))*smoothstep(wd*1.2,-wd,body(g+sun*wd*1.7,s2))*.16;}
float px=1./ppu;if(d<px){float e=max(1.2*px,.0055),h=hill(g);vec3 N=normalize(vec3(hill(g-vec2(e,0.))-hill(g+vec2(e,0.)),hill(g-vec2(0.,e))-hill(g+vec2(0.,e)),2.*e));float deep=clamp(h/(wd*1.05),0.,1.6);
vec3 a=ab[0];for(int i=1;i<4;i++){float f=stops[i],b=stops[i-1];a=mix(a,ab[i],smoothstep(mix(b,f,.72),mix(b,f,.97),s));}
for(int i=0;i<4;i++)a=mix(a,ab[i],smoothstep(pool[i].z*1.25,pool[i].z*.8,distance(g,pool[i].xy))*step(.001,pool[i].z));
back=land(g-N.xy*wd*.9-view*h*.3,.12);back=mix(back,vec3(.98,.95,.82),.55);vec3 lt=min(vec3(1.),exp(-(a-vec3(.03,.50,2.5))*.75))*mix(.55,1.,smoothstep(.2,.5,a.g));vec3 y=back*exp(-a*(.30+deep*.72));
vec3 L=normalize(vec3(sun,.62)),V=normalize(vec3(view,cp)),H=normalize(L+V);float up=1.-N.z;y+=vec3(1.,.56,.08)*lt*pow(clamp(dot(N.xy,-sun)*.5+.5,0.,1.),3.)*up*.85;y*=mix(.60,1.,smoothstep(.0,.75,N.z));
y+=vec3(1.,.97,.88)*(pow(max(dot(N,H),0.),110.)*1.0+pow(max(dot(N,H),0.),18.)*.16)+vec3(.80,.88,.90)*pow(1.-max(dot(N,V),0.),3.)*.30;y+=vec3(1.,.95,.82)*smoothstep(.62,.80,vn(g*9.+vec2(t*.05,0.)))*N.z*N.z*.07;
if(d>0.){}c=mix(d>0.?c:land(g,blur),y,smoothstep(px,-px,d));}
c*=1.-shade*.42*smoothstep(1.,.15,length((v-sh)/vec2(.36,.40)));{vec2 w=vec2(v.x,1.-v.y)*res;float q=0.;for(int i=0;i<5;i++){vec2 a=max(abs(w-tag[i].xy)-tag[i].zw,0.)/26.;q=max(q,tagon[i]*exp(-dot(a,a)));}float l=dot(c,vec3(.3,.59,.11));c*=(1.-.16*q)*mix(1.,min(1.,.40/max(l,.01)),q*.92);}
c=mix(c,sky,smoothstep(2.4,6.,tt/D)*.9);}
if(haze>.001){vec2 cp2=vec2(v.x*1.9*res.x/res.y-t*.05,v.y*1.9+haze*1.4);float cl=fb(cp2+.9*vec2(fb(cp2+3.),fb(cp2*1.3+9.)));c=mix(c,vec3(.93,.92,.87)*(.90+.13*cl),clamp(haze*1.5-(1.-cl)*(1.-haze)*1.3,0.,1.));}gl_FragColor=vec4(c,1.)*op;}`;async function Md(i,e){let t=performance.now(),n=async()=>{performance.now()-t>9&&(await new Promise(f=>setTimeout(f)),t=performance.now())},s=.36,r=Ut.map(f=>f[0]),a=Ut.map(f=>f[1]),l=Math.min(...r)-s,o=Math.min(...a)-s,c=Math.max(...r)+s-l,h=Math.max(...a)+s-o,m=640,d=Math.round(m*h/c),u=new Float32Array(m*d*4);for(let f=0;f<u.length;f+=4)u[f]=.35,u[f+2]=1;for(let f=0;f<Ut.length-1;f++){await n();let[b,y,T]=Ut[f],[A,_,w]=Ut[f+1],R=A-b,C=_-y,I=R*R+C*C,B=G=>(G-l)/c*m,F=G=>(G-o)/h*d,P=.35;for(let G=Math.max(0,Math.floor(F(Math.min(y,_)-P)));G<Math.min(d,F(Math.max(y,_)+P));G++)for(let Z=Math.max(0,Math.floor(B(Math.min(b,A)-P)));Z<Math.min(m,B(Math.max(b,A)+P));Z++){let D=l+(Z+.5)/m*c,k=o+(G+.5)/d*h,z=eh(((D-b)*R+(k-y)*C)/I),O=D-b-R*z,q=k-y-C*z,te=Math.sqrt(O*O+q*q),fe=(G*m+Z)*4;te<u[fe]&&(u[fe]=te,u[fe+1]=T+(w-T)*z,u[fe+2]=2)}}let p=new Uint16Array(u.length);for(let f=0;f<u.length;f++)f&16383||await n(),(f&3)===2&&u[f]===2&&(u[f]=1+.1*Math.sin(u[f-1]*11)+.07*Math.sin(u[f-1]*23.7+1)),p[f]=gs.toHalfFloat(u[f]);let v=new Ci(p,m,d,nn,un);v.minFilter=v.magFilter=bt,v.needsUpdate=!0;let g=(f=0,b=0)=>new Fe(f,b),x={A:i.map,K:i.mapmask,Z:i.maparea,Q:v,res:g(),look:g(),mid:g(),size:g(...$g),sun:g(-.62,-.48),box:new Ge(l,o,c,h),pool:rn.map(f=>new Ge(...f.g,0,0)),stops:new Ge(...ul),ab:rn.map(f=>new X(...f.ab)),lit:new X,D:1,ph:0,foc:hl,op:0,haze:0,blur:0,sp:0,wd:.05,t:0,ppu:1,shade:0,tag:[0,1,2,3,4].map(()=>new Ge(-999,-999,1,1)),tagon:[0,0,0,0,0],front:g(),sh:g()};return new Ct({uniforms:Object.fromEntries(Object.entries(x).map(([f,b])=>[f,{value:b}])),vertexShader:e,fragmentShader:(lt?`#define PHONE
`:"")+e2,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bn,blendSrc:zn,blendDst:In})}function Sd(i,e,t,n,s,r,a=0,l=1){let o=Qg(i),c=jg(o),h=Ni(.8,.97,i),m=n?e*.46:t*.36,d=n?Math.min(e*.205,t*l*.088):s?t*.165:Math.min(t*.172,e*.115),u=Math.exp(_n(Math.log(m),Math.log(d),Math.max(h,Ni(.25,.8,i)*.28)))*Math.exp(a*1.5),p=t*hl/u,v=_n(1.22,_n(.78,.5,h),Ni(-.02,.17,i)),g=n?[2.86,3.02]:[2.8,3.16],x=_n(.24,1,h),f=c.map((I,B)=>_n(I,g[B],x*(1-Ni(0,.8,a)))),b=[e*(n?.5:s?.46:_n(.6,.625,h)),t*(_n(n?.35*l:.56,n?.315*l:.52,h)+.85*(1-Ni(.015,.16,i))+1.1*Ni(.35,1,a))],y=Math.cos(v),T=Math.sin(v),A=([I,B])=>{let F=B-f[1]-p*T,P=-F*T+p*y*y;return[b[0]+(I-f[0])/P*t*hl,b[1]+(F*y+p*y*T)/P*t*hl]},_=[0,1,2,3].map(I=>{let[B,F]=rn[I].at;return Ni(B,F+.02,i)}),w=r*(s?1-.32*h:1)/u,R=0;for(;R<3&&i>rn[R].at[1];)R++;let C=R?rn[R].ab.map((I,B)=>_n(rn[R-1].ab[B],I,Ni(_n(rn[R-1].at[1],rn[R].at[0],.72),rn[R].at[0],i))):rn[0].ab;return{sp:o,front:c,look:f,mid:b,D:p,ph:v,ppu:u,wd:w,project:A,grow:_,hit:A(c),pools:rn.map(I=>A(I.g)),R:_.map(I=>I<=0?0:_n(w*1.2,Math.max(w*2.6,.115),I)),ab:C}}var nt=(i,e=document)=>e.querySelector(i),ss=(i,e=document)=>[...e.querySelectorAll(i)],di=window.HONEY_KING,cr=di.prices,dl=di.fee,fl=!!di.whatsapp,as={mustard:"Mustard",litchi:"Litchi",wild:"Wild Sundarbans",kalijira:"Kalijira"},kn=i=>"Tk "+i.toLocaleString("en-IN"),pl=i=>+i==1e3?"1 kg":i+" g",Vn=[];try{Vn=JSON.parse(localStorage.getItem("honey-king-bag")||"[]").filter(i=>cr[i.id]?.[i.g]&&i.n>0).map(i=>({id:i.id,g:+i.g,n:Math.min(12,i.n|0)}))}catch{Vn=[]}var rs=500,th=12,ws=Object.fromEntries(Object.keys(as).map(i=>[i,1])),t2=i=>/^01[3-9]\d{8}$/.test(String(i).replace(/[\s().-]/g,"").replace(/^(\+?88)(?=01)/,""));function bd({onSize:i,onAdd:e}){let t=nt(".who"),n=nt(".done"),s=nt("#bag"),r=nt(".bag"),a=nt(".heard"),l=()=>Vn.reduce((f,b)=>f+b.n,0),o=()=>Vn.reduce((f,b)=>f+b.n*cr[b.id][b.g],0);ss(".shelf li").forEach(f=>{let b=f.dataset.id,y=document.createElement("div");y.className="qty take",y.setAttribute("role","group"),y.setAttribute("aria-label","How many jars of "+as[b]),y.innerHTML='<button type="button" data-d="-1" aria-label="One jar less">&minus;</button><output>1</output><button type="button" data-d="1" aria-label="One jar more">+</button>',nt(".add",f).before(y),y.addEventListener("click",T=>{let A=T.target.closest("[data-d]");A&&(ws[b]=Math.min(th,Math.max(1,ws[b]+ +A.dataset.d)),h(),A.disabled&&nt("[data-d]:not(:disabled)",y).focus())})});let c=f=>{let b=ws[f.dataset.id];nt(".add",f).innerHTML="Add"+(b>1?`<span> ${b}</span>`:"")+"<span> to bag</span>"},h=()=>{ss(".shelf li").forEach(f=>{let b=f.dataset.id,y=ws[b],T=ss(".take button",f);nt(".price",f).textContent=(y>1?y+" for ":"")+kn(y*cr[b][rs]),nt(".take output",f).textContent=y,T[0].disabled=y<2,T[1].disabled=y>=th,clearTimeout(nt(".add",f).w),c(f),nt(".add",f).setAttribute("aria-label",`Add ${y>1?y+" jars of ":""}${as[b]} honey, ${pl(rs)}, to the bag`)})},m=()=>{try{localStorage.setItem("honey-king-bag",JSON.stringify(Vn))}catch{}let f=l();nt(".bag b").textContent=f?String(f):"",r.setAttribute("aria-label",f?`Open the bag, ${f} ${f>1?"jars":"jar"}`:"Open the bag, empty"),s.classList.toggle("empty",!f),nt(".lines",s).replaceChildren(...Vn.map(y=>{let T=document.createElement("li");return T.innerHTML=`<img src="${window.PICS?.["jar-"+y.id]||`img/jar-${y.id}.webp`}" alt="" width="240" height="406"><div><h3>${as[y.id]}</h3><p>${pl(y.g)}, ${kn(cr[y.id][y.g])} each</p><div class="qty"><button type="button" data-d="-1" aria-label="One ${as[y.id]} less">&minus;</button><span>${y.n}</span><button type="button" data-d="1" aria-label="One ${as[y.id]} more"${y.n>11?" disabled":""}>+</button></div></div><strong>${kn(y.n*cr[y.id][y.g])}</strong>`,T.addEventListener("click",A=>{let _=A.target.closest("[data-d]");if(!_)return;y.n+=+_.dataset.d;let w=Vn.indexOf(y),R=_.dataset.d;y.n<1&&Vn.splice(w,1),m(),(nt(`.lines li:nth-child(${w+1}) [data-d="${R}"]:not(:disabled)`,s)||nt(".close",s)).focus()}),T}));let b=dl[nt("[name=area]:checked",s).value];nt(".goods",s).textContent=kn(o()),nt(".fee",s).textContent=kn(b),nt(".sum",s).textContent=kn(o()+b)},d=f=>{nt(".lines",s).hidden=nt(".pay",s).hidden=f!==0,t.hidden=f!==1,n.hidden=f!==2,s.scrollTop=0,nt("#bagname").textContent=["Your bag","Where to?",fl?"Almost there":"Your order"][f]};ss("[name=size]").forEach(f=>f.addEventListener("change",()=>{rs=+f.value,h(),i(rs)})),ss(".add").forEach(f=>f.addEventListener("click",()=>{let b=f.closest("li").dataset.id,y=Vn.find(T=>T.id===b&&T.g===rs);y?y.n=Math.min(th,y.n+ws[b]):Vn.push({id:b,g:rs,n:ws[b]}),ws[b]=1,h(),m(),e(b),a.textContent=`${as[b]}, ${pl(rs)}, is in the bag. ${l()} in all, ${kn(o())}.`,f.innerHTML=`<span>${Vn.find(T=>T.id===b&&T.g===rs).n} in bag</span><i>Added</i>`,clearTimeout(f.w),f.w=setTimeout(()=>c(f.closest("li")),1800)})),r.addEventListener("click",()=>{m(),d(0),s.showModal()}),ss(".close",s).forEach(f=>f.addEventListener("click",()=>s.close())),s.addEventListener("click",f=>{f.target===s&&s.close()}),ss("[name=area]",s).forEach(f=>f.addEventListener("change",m));let u=()=>nt("[name=area]:checked",s),p=()=>u().value==="dhaka"?"Dhaka city":"Rest of Bangladesh";nt(".pay .order",s).addEventListener("click",()=>{d(1),nt(".owe",t).textContent=kn(o()+dl[u().value])+" in all, to "+(u().value==="dhaka"?"Dhaka city":"the rest of Bangladesh")+". "+di.pay,t.elements.name.focus()}),nt(".back",t).addEventListener("click",()=>{d(0),nt(".pay .order",s).focus()});let v={name:f=>f.trim()?"":"Tell us who to ask for.",phone:f=>t2(f)?"":"Enter an 11-digit mobile number, such as 01712 345678.",address:f=>f.trim().length>9?"":"Add the house, road and area, so the rider can find you."},g=f=>{let b=v[f](t.elements[f].value);return nt("#e-"+f).textContent=b,t.elements[f].setAttribute("aria-invalid",b?"true":"false"),!b};Object.keys(v).forEach(f=>t.elements[f].addEventListener("input",()=>{nt("#e-"+f).textContent&&g(f)})),t.addEventListener("submit",f=>{f.preventDefault();let b=Object.keys(v).filter(_=>!g(_));if(b.length){t.elements[b[0]].focus();return}let y=t.elements,T=dl[u().value],A=["New order for Honey King","",...Vn.map(_=>`${_.n} x ${as[_.id]}, ${pl(_.g)}: ${kn(_.n*cr[_.id][_.g])}`),`Delivery, ${p()}: ${kn(T)}`,`Total: ${kn(o()+T)}`,"",y.name.value.trim(),y.phone.value.trim(),y.address.value.trim(),...y.note.value.trim()?["Note: "+y.note.value.trim()]:[]].join(`
`);nt("pre",n).textContent=A,nt(".state",n).textContent=fl?"WhatsApp has opened with your order written out. Press send there, and Honey King will reply to confirm it.":"This shop is still a demo, so nothing was sent. Once Honey King adds its number, this message will go to its WhatsApp:",fl&&window.open("https://wa.me/"+di.whatsapp+"?text="+encodeURIComponent(A),"_blank","noopener"),d(2),n.focus()}),ss("[data-set]").forEach(f=>{let[b,y]=f.dataset.set.split(".");f.textContent=b==="contact"?[di.phone,di.email].filter(Boolean).join(", ")||"Honey King\u2019s phone number and address will stand here.":b==="fee"?kn(dl[y]):y?di[b][y]:di[b]});let x=nt(".sample");x.textContent=[di.samples?"Sample prices.":"",fl?"":"Orders are not open yet."].join(" ").trim(),x.hidden=!x.textContent,h(),m()}var Ui=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),As=(i,e,t)=>(t=Ui((t-i)/(e-i)),t*t*(3-2*t)),Ts=(i,e,t,n,s)=>As(i,e,s)*(1-As(t,n,s)),It=Math.random,n2=(i,e,t)=>i+(e-i)*t;function wd(i){let e,t,n,s=!1,r=0,a={cork:-1},l=0,o=0,c={},h=(D,k)=>{let z=e.createBuffer(1,e.sampleRate*D,e.sampleRate),O=z.getChannelData(0),q=0;for(let Y=0;Y<O.length;Y++){let se=It()*2-1;q=k?(q+.02*se)/1.02:se,O[Y]=k?q*3.5:se*.5}let te=Math.min(4e3,O.length>>2);for(let Y=0;Y<te;Y++)O[Y]=O[Y]*Y/te+O[O.length-te+Y]*(1-Y/te);let fe=e.createBufferSource();return fe.buffer=z,fe.loop=!0,fe.loopEnd=D-te/e.sampleRate,fe.start(),fe},m=(D,k)=>{let z=e.createGain();return z.gain.value=D,z.connect(k),z},d=(D,k,z,O)=>{let q=e.createBiquadFilter();return q.type=D,q.frequency.value=k,q.Q.value=z,q.connect(O),q},u=(D,k,z)=>{let O=e.createOscillator();return O.type=D,O.frequency.value=k,O.connect(z),O.start(),O},p=(D,k,z)=>u("sine",D,m(k,z));function v(D,k,z,O){let te=22050*z,fe=e.createBuffer(2,te,22050),Y=fe.getChannelData(0),se=fe.getChannelData(1),_e=2048,Te=new Float32Array(_e+1),me=O?[.62,1,.74,.6,.42,.33,.22,.17,.11,.08,.05,.035]:[.8,1,.58,.36,.2,.12,.07,.04],Be=me.map(()=>It()*6.28),xt=0;for(let ke=0;ke<=_e;ke++){let et=0;me.forEach((He,_t)=>{et+=He*Math.sin(ke/_e*6.2832*(_t+1)+Be[_t]*(_t>1?.5:0))}),Te[ke]=et,xt=Math.max(xt,Math.abs(et))}for(let ke=0;ke<=_e;ke++)Te[ke]/=xt;for(let ke=0;ke<D;ke++){let et=Math.round(k*(1+(It()-.5)*(O?.22:.3))*z)/z,He=1+(It()*3|0),_t=4+(It()*7|0),wt=It()*6.28,Zt=It()*6.28,mt=It()*6.28,Un=O?.035:.018,At=.009,on=Math.round((8+It()*7)*z)/z,$t=O?1+(It()*2|0):1+(It()*3|0),Jt=It()*6.28,U=It()*2-1,pn=O?.5:.5/Math.sqrt(D),at=It(),ht=0,ue=0,St=0,Pe=0;for(let Ie=0;Ie<te;Ie++){if(!(Ie&63)){let ne=Ie/te*6.28318;ht=et*(1+Un*Math.sin(He*ne+wt)+At*Math.sin(_t*ne+Zt))/22050;let ee=Math.cos($t*ne+Jt),ae=O?Math.pow(Math.max(0,.5+.5*ee),5):.45+.55*(.5+.5*ee);O&&(ht*=1-.045*Math.sin($t*ne+Jt)*Math.sign(1)*ae),ue=ae*pn*(1+.22*Math.sin(on*Ie/22050*6.28318+mt)+.1*Math.sin(on*2*Ie/22050*6.28318));let oe=O?Math.max(-1,Math.min(1,Math.sin($t*ne+Jt)*1.5*(U<0?-1:1))):U;St=ue*Math.sqrt(.5-.45*oe),Pe=ue*Math.sqrt(.5+.45*oe)}at+=ht,at>=1&&(at-=1);let E=at*_e,M=E|0,V=Te[M]+(Te[M+1]-Te[M])*(E-M);Y[Ie]+=V*St,se[Ie]+=V*Pe}}let Ce=e.createBufferSource();return Ce.buffer=fe,Ce.loop=!0,Ce.start(),Ce}let g,x,f,b,y,T,A,_=0,w,R,C=0;function I(){e=new(window.AudioContext||window.webkitAudioContext);let D=e.createDynamicsCompressor();D.threshold.value=-14,D.ratio.value=6,D.connect(m(.3,e.destination)),t=m(0,D),n={};for(let _e of["bees","few","rush","rustle","wind","pour"])n[_e]=m(0,t);f=m(.5,n.bees);let k=d("peaking",950,.8,f);k.gain.value=3.5;let z=d("highpass",130,.5,k);g=v(18,218,11,!1),g.connect(m(1,d("lowpass",2600,.4,z))),x=v(4,232,17,!0),x.connect(m(.5,d("highpass",130,.5,n.few))),x.playbackRate.value=g.playbackRate.value=.86,n.rush.gain.value=1,T=e.createStereoPanner(),T.connect(n.rush),y=m(0,T),b=v(16,262,5,!1);let O=d("peaking",1300,.7,y);O.gain.value=6,b.connect(m(1.15,d("highpass",170,.5,O)));let q=d("bandpass",3e3,.6,y);A=m(0,q),h(3).connect(A);{let _e=d("lowpass",420,.4,n.pour);w=d("bandpass",150,2.6,_e);let Te=m(1.5,w);h(9,!0).connect(Te),p(1.3,.16,Te.gain),p(.47,.2,Te.gain),R=d("bandpass",540,3.2,d("lowpass",1200,.5,n.pour));let me=m(1.25,R);h(7).connect(me),p(1.9,.4,me.gain),p(.61,.33,me.gain)}let te=d("bandpass",1500,.4,n.rustle),fe=d("highpass",500,.5,te),Y=m(.5,fe);h(7).connect(Y),p(.23,.16,Y.gain),p(.37,.12,Y.gain),p(.13,350,te.frequency);let se=d("bandpass",300,.5,n.wind);h(6,!0).connect(se),p(.09,70,se.frequency)}let B=D=>{let k=e.currentTime+.005,z=Math.max(0,_-k)/2.2;_=k+2.2,T.pan.setTargetAtTime(Ui(D*2-1,-1,1)*.55,k,.03);let O=y.gain;O.cancelScheduledValues(k),O.setTargetAtTime(1+.25*z,k,.035),O.setTargetAtTime(.42,k+.28,.22),O.setTargetAtTime(0,k+.9,.42);let q=b.playbackRate;q.cancelScheduledValues(k),q.setTargetAtTime(1.2,k,.05),q.setTargetAtTime(.92,k+.35,.5);let te=A.gain;te.cancelScheduledValues(k),[0,.12,.25].forEach((fe,Y)=>{te.setTargetAtTime(.5-Y*.1,k+fe,.018),te.setTargetAtTime(.06,k+fe+.055,.04)}),te.setTargetAtTime(0,k+.45,.18)},F=(D,k,z,O)=>{let q=e.currentTime+.01,te=e.createStereoPanner();te.pan.value=Ui(D*2-1,-1,1)*.7,te.connect(t);let fe=m(0,te),Y=u("sine",k,fe);Y.frequency.setValueAtTime(k*1.25,q),Y.frequency.exponentialRampToValueAtTime(k*.62,q+O*.5),Y.frequency.exponentialRampToValueAtTime(k*.95,q+O),fe.gain.setValueAtTime(0,q),fe.gain.linearRampToValueAtTime(z,q+.012),fe.gain.exponentialRampToValueAtTime(4e-4,q+O),Y.stop(q+O+.03),Y.onended=()=>te.disconnect()},P=D=>{let k=e.currentTime+.01,z=(430+200*D)*(.9+It()*.2),O=.09+It()*.07,q=m(0,n.pour),te=u("sine",z,q);te.frequency.setValueAtTime(z*.72,k),te.frequency.exponentialRampToValueAtTime(z*1.18,k+O),q.gain.setValueAtTime(0,k),q.gain.linearRampToValueAtTime(.95+It()*.6,k+.018),q.gain.exponentialRampToValueAtTime(5e-4,k+O+.05),te.stop(k+O+.08)},G=()=>{let D=e.currentTime+.01,k=m(0,t),z=u("triangle",260,k);z.frequency.setValueAtTime(300,D),z.frequency.exponentialRampToValueAtTime(120,D+.08),k.gain.setValueAtTime(.34,D),k.gain.exponentialRampToValueAtTime(4e-4,D+.13),z.stop(D+.15)},Z=(D,k,z={})=>{let O=Y=>1+i.DU*Y,q=(D-i.BOAT0)/i.BDU,te=(D-i.MAP0)/i.MDU,fe=1-As(0,.15,k);return{bees:(z.hive||0)*fe,few:.32*(z.few||0)*fe,rustle:(.05*(1-As(.3,.6,D))+.09*Ts(O(0)+.15,O(0)+.4,O(1)-.1,O(1),D)+.07*Ts(O(1)+.15,O(1)+.4,O(2)-.1,O(2),D)+.13*Ts(O(2)+.15,O(2)+.4,O(3)-.1,O(3),D))*fe,small:As(O(0)-.1,O(0),D),wind:.16*Ts(.3,.7,O(3)-.2,O(3),D)+.05*Ts(-.04,.05,1,1.12,te)+.04*Ts(0,.06,.8,1,q)+Ui(o*.16,0,.09)*(1-.8*As(-.03,.06,te))*(1-As(.05,.25,q))*fe,lvl:Ui((q-.36)/.42),pour:.22*Ts(.35,.4,.74,.8,q)*fe,done:q>.94}};return{get on(){return s},levels:Z,get meter(){return e?c:null},get ctx(){return e},get out(){return t},get layers(){return n},drip(D){s&&e&&F(D,330+It()*160,.055,.16)},snap(D,k){s&&e&&F(D,118+It()*24,.1*Ui(k),.3)},wave(D){s&&e&&B(D)},set(D){s=D,D&&!e&&I(),e&&(e.resume(),t.gain.cancelScheduledValues(e.currentTime),t.gain.setTargetAtTime(D?.8:0,e.currentTime,D?.5:.15),D||setTimeout(()=>{s||e.suspend()},900))},tick(D,k,z,O={}){if(o+=(Math.abs(D-l)/Math.max(.004,z)-o)*(1-Math.exp(-z*5)),l=D,!s||!e)return;let q=Z(D,k,O),te=e.currentTime;q.rustle+=Ui((O.stir||0)*.55,0,.62);let fe=Ui(O.near||0);q.bees*=1+.35*fe;let Y=n2(.86,1,q.small)*(1+.07*fe+Ui(o*.02,0,.05));g.playbackRate.setTargetAtTime(Y,te,.25),x.playbackRate.setTargetAtTime(Y,te,.25),w.frequency.setTargetAtTime(150+110*q.lvl,te,.2),R.frequency.setTargetAtTime(540+260*q.lvl,te,.2),q.pour>.12&&te>C&&(P(q.lvl),C=te+.16+It()*.34);for(let se of["bees","few","rustle","wind","pour"])n[se].gain.setTargetAtTime(q[se],te,.12),c[se]=q[se];a.cork<0&&(a.cork=q.done?1:0),q.done&&!a.cork&&G(),a.cork=q.done?1:0}}}var ml=i=>document.querySelector(i),Td=i=>[...document.querySelectorAll(i)],i2=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),s2=[["mustard",[11,0,1],"The mustard is in bloom.","The bee boxes stand in the yellow fields of Sirajganj and Pabna, and next year\u2019s honey has begun."],["kalijira",[2],"The kalijira is in bloom.","The boxes have moved to the black cumin of Shariatpur and Madaripur."],["litchi",[3],"The litchi is in bloom.","The boxes stand between the litchi trees of Natore, for a few short weeks."],["creek",[4],"The mangroves are in bloom.","The honey collectors are out on the creeks of the Sundarbans."],["mustard",[5,6,7,8,9,10],"The fields are resting.","The next flower to open is the mustard, in December."]];function r2(i){return s2.find(e=>e[1].includes(i))}function Ad(i,e,t){let n=r2(new Date().getMonth()),s=ml(".bloom img");s.src=window.PICS?.[n[0]]||`img/${n[0]}.webp`,ml(".bloom h2").textContent=n[2],ml(".bloom p").textContent=n[3];let r=Td("[data-bar]"),a=Td(".pan"),l=ml("#after"),o=0,c=()=>{let h=innerHeight,m=l.getBoundingClientRect();o=i2((h-m.top)/Math.max(1,m.height));let d=m.top<(t?h*.55:h*.86);if(i.classList.toggle("past",d),m.top>40)i.classList.remove("pale");else{let u=r.find(p=>{let v=p.getBoundingClientRect();return v.top<=40&&v.bottom>40});i.classList.toggle("pale",u?.dataset.bar==="pale"&&!(u.dataset.lip&&-u.getBoundingClientRect().top<h*.16))}if(m.top<h&&i.classList.contains("live"))for(let u of a){let p=u.parentElement.getBoundingClientRect();p.bottom>-80&&p.top<h+80&&(u.style.transform=`translate3d(0,${((p.top+p.height/2-h/2)/(h+p.height)*-9).toFixed(2)}%,0) scale(1.1)`)}};return addEventListener("scroll",c,{passive:!0}),addEventListener("resize",c),c(),{get end(){return o}}}var Es=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),a2="http://www.w3.org/2000/svg",gl=(i,e)=>{let t=document.createElementNS(a2,i);for(let n in e)t.setAttribute(n,e[n]);return t};var vn=i=>i.toFixed(1);function o2(i,e,t,n){let s=9*Es(18/i,.55,1)+2,r=[],a=[],l=Math.max(14,Math.min(70,Math.round(i/3)));for(let o=0;o<=l;o++){let c=o/l,h=i*(1-(1-c)*(1-c)*(.35+.65*(1-c))*1),m=i-h,d=m<e?e*Math.sqrt(Math.max(0,1-(1-m/e)**2)):t+Math.max(0,e-t)*Math.exp(-(((m-e)/(1.7*e))**1.6)),u=Math.max(m<e?0:t,d)+s*Math.exp(-h/3.1)*Es(m/e),p=16+Math.sin(h*.021+n)*Math.min(1.5,h*.012);r.push(vn(p+u)+" "+vn(h)),a.push(vn(p-u)+" "+vn(h))}return"M"+r.join("L")+"L"+a.reverse().join("L")+"Z"}var l2='<defs><linearGradient id="hon"><stop offset="0" stop-color="#7d3c04"/><stop offset=".28" stop-color="#d98a0e"/><stop offset=".5" stop-color="#ffbf3a"/><stop offset=".72" stop-color="#e0920f"/><stop offset="1" stop-color="#8a4605"/></linearGradient></defs>',Ed=()=>{if(document.getElementById("hon"))return;let i=gl("svg",{width:0,height:0,"aria-hidden":"true",style:"position:absolute"});i.innerHTML=l2,document.body.append(i)},Rd=(i,e)=>{let t=gl("svg",{class:"run","aria-hidden":"true",width:32}),n=gl("path",{fill:"url(#hon)"}),s=gl("path",{fill:"none",stroke:"#fff3cf","stroke-width":1.3,"stroke-linecap":"round",opacity:.85});return t.append(n,s),i.append(t),{g:t,a:n,hi:s,ph:e,L:17,v:0,rest:17}},Fi=i=>{let e=Es((i.L-i.rest)/60),t=5.6+1.5*e+Es(-i.v/900)*1.6,n=Math.max(1.05,4.6-i.L*.06);i.a.setAttribute("d",o2(i.L,t,n,i.ph));let s=i.L-t;i.hi.setAttribute("d",`M${vn(16-t*.46)} ${vn(s-t*.35)}q${vn(-t*.16)} ${vn(t*.42)} ${vn(t*.06)} ${vn(t*.74)}`+(i.L>44?`M${vn(16-n*.3)} 14V${vn(i.L-t*3.4)}`:""))};function Cd(i,e,t){Ed();let n=i.querySelector("span"),s=Rd(n,.6),r=matchMedia("(prefers-reduced-motion: reduce)");i.classList.add("honeyed"),Fi(s);let a=0,l=0,o=!1,c=17,h=!1,m=u=>{let p=Math.min(.033,(u-l)/1e3||.016);if(l=u,o&&e()){o=!1,s.L=s.rest,s.v=0,Fi(s),a=0;return}let v=o?c:s.rest+(h?9:0),g=v-s.L,x=o?40:92,f=o?8.2:11;s.v+=(g*x-s.v*f)*p,o&&(s.v=Math.min(s.v,180+(s.L-s.rest)*11)),s.L=Math.max(9,s.L+s.v*p),Fi(s),!o&&Math.abs(g)<.25&&Math.abs(s.v)<3?(s.L=v,s.v=0,Fi(s),a=0):a=requestAnimationFrame(m)},d=()=>{!a&&!r.matches&&(l=performance.now(),a=requestAnimationFrame(m))};for(let[u,p]of[["pointerenter",!0],["pointerleave",!1],["focus",!0],["blur",!1]])i.addEventListener(u,()=>{h=p,d()});return{get L(){return s.L},fall(u){let p=s.g.getBoundingClientRect();c=Math.max(120,u-p.top+40),o=!0,t?.(p.left/innerWidth),d()},back(){o=!1,d()}}}function Pd(i,e){let t=[...document.querySelectorAll(".qs details")],n=matchMedia("(prefers-reduced-motion: reduce)");if(!t.length)return;let s=0,r=0;Ed();let a=t.map((h,m)=>{let d=h.querySelector("summary"),u=h.querySelector("p"),p=document.createElement("div");return p.className="ans",u.replaceWith(p),p.append(u),h.classList.add("honeyed"),{...Rd(d,m*1.7),d:h,s:d,box:p,p:u,i:m,open:!1,busy:!1}}),l=h=>h.open?h.s.offsetHeight+h.p.offsetHeight-16:h.rest,o=h=>{let m=Math.min(.033,(h-r)/1e3||.016);r=h;let d=!1;for(let u of a){if(!u.busy)continue;let p=l(u),v=p-u.L,g=u.open?46:92,x=u.open?8.6:12.5;u.v+=(v*g-u.v*x)*m,u.open&&(u.v=Math.min(u.v,60+(u.L-u.rest)*11+120)),u.L=Math.max(9,u.L+u.v*m);let f=u.p.offsetHeight,b=u.open?Es((u.L+20-u.s.offsetHeight)/(p+4-u.s.offsetHeight)):Es((u.L-u.rest)/Math.max(1,u.from-u.rest));u.box.style.height=vn(f*b)+"px",u.p.style.opacity=vn(Es(b*1.5-.45)*100)/100,Fi(u),Math.abs(v)<.25&&Math.abs(u.v)<3?(u.busy=!1,u.L=p,u.v=0,Fi(u),u.open?(u.box.style.height="auto",u.p.style.opacity=1):(u.d.open=!1,u.box.style.height="")):d=!0}s=d?requestAnimationFrame(o):0},c=(h,m)=>{if(h.open=m,h.d.classList.toggle("down",m),h.s.setAttribute("aria-expanded",m),m?(h.d.open=!0,h.box.style.height=h.busy?h.box.style.height:"0px",e?.(h.g.getBoundingClientRect().left/innerWidth)):h.from=Math.max(h.L,h.rest+1),n.matches){h.L=l(h),h.busy=!1,h.box.style.height="auto",h.p.style.opacity=1,m||(h.d.open=!1),Fi(h);return}h.busy=!0,s||(r=performance.now(),s=requestAnimationFrame(o))};a.forEach(h=>{h.from=h.rest+1,Fi(h),h.s.setAttribute("aria-expanded",!1),h.s.addEventListener("click",m=>{m.preventDefault(),c(h,!h.open)}),h.s.addEventListener("pointerenter",()=>{!h.open&&!h.busy&&!n.matches&&(h.v=70,h.busy=!0,s||(r=performance.now(),s=requestAnimationFrame(o)))}),h.d.addEventListener("toggle",()=>{h.d.open&&!h.open&&!h.busy&&c(h,!0)})}),addEventListener("resize",()=>a.forEach(h=>{h.open&&!h.busy&&(h.L=l(h),Fi(h))}))}var xl=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Id=(i,e,t)=>(t=xl((t-i)/(e-i)),t*t*(3-2*t)),nh=(i,e,t)=>i+(e-i)*t,Ld=(i,e)=>i+e+`uniform sampler2D A,C;uniform float t,c,dim,op,k;uniform vec3 abA,abB;uniform vec2 sun;
float film(vec2 q,float g){vec4 f=texture2D(C,q);float a=f.r*1.25+(vn(q*vec2(74.,30.))-.5)*.11*smoothstep(.05,.3,f.r),front=smoothstep(0.,.07,g-a);if(front<=0.)return 0.;
float run=smoothstep(.30,.78,vn(vec2(q.x*40.+vn(q*14.)*1.6,q.y*9.-t*.13))*.72+vn(vec2(q.x*85.+5.,q.y*20.-t*.24))*.28),lip=exp(-pow((g-a-.05)/.04,2.))*(1.-smoothstep(1.0,1.14,g)*.55),pool=exp(-a*a*38.);
return front*f.g*(.26+.74*run+.45*lip+.34*pool);}
void main(){vec4 s=texture2D(A,v);s.rgb*=s.a;s.rgb*=dim;float g=c*1.13;
if(c>.001){vec2 e=vec2(1./520.,1./347.);float h=film(v,g);if(h>.004){float hx=film(v+vec2(e.x,0.),g)-film(v-vec2(e.x,0.),g),hy=film(v+vec2(0.,e.y),g)-film(v-vec2(0.,e.y),g);vec3 N=normalize(vec3(-hx*2.5,-hy*2.5,1.));
vec4 b=texture2D(A,v-N.xy*vec2(.010,.015)*(.4+h));vec3 under=mix(vec3(.90,.80,.56)*(.35+.65*dim),b.rgb*dim,b.a);float web=1.-b.a;vec3 ab=mix(abA,abB,smoothstep(.10,.75,texture2D(C,v).r*1.25)),lit=min(vec3(1.),exp(-(ab-vec3(.03,.50,2.5))*.75));
vec3 r=under*exp(-ab*(.14+h*1.12));r+=vec3(1.,.60,.10)*lit*pow(1.-N.z,1.2)*.42*dim;r*=mix(.70,1.,smoothstep(.30,.90,N.z));r+=vec3(1.,.72,.24)*lit*h*.10*dim;
vec3 L=normalize(vec3(-.52,.50,.72)+vec3(0.,0.,1.));float sky=smoothstep(.10,.62,N.y)*(1.-smoothstep(.75,.98,N.y));r+=mix(vec3(1.,.93,.74),vec3(1.),dim)*sky*.15*dim;float sp=pow(max(dot(N,L),0.),70.)*1.15+pow(max(dot(N,normalize(vec3(-.75,.35,.70))),0.),22.)*.20+pow(max(dot(N,normalize(vec3(.75,.15,.65))),0.),30.)*.16;r+=vec3(1.,.97,.88)*sp*mix(.55,1.,dim);
float a=smoothstep(.004,.10,h),al=a*mix(1.,.62,web);s=vec4(mix(s.rgb,r,a)*1.,max(s.a,al));s.rgb=mix(s.rgb,r*al,step(s.a,al)*web);}}
gl_FragColor=s*op;}`,_l=(i,e,t)=>{let n=(e-.5)*i.scale.x,s=(.5-t)*i.scale.y,r=Math.cos(i.rotation.z),a=Math.sin(i.rotation.z);return[i.position.x+n*r-s*a,-i.position.y-(n*a+s*r)]};var Dn=40;function Dd(){let i=new Float32Array(Dn),e=new Float32Array(Dn),t=new Float32Array(Dn),n={o:i,held:!1,y:0,amt:0,energy:0,px:0,x:0};return n.step=(s,r,a,l,o)=>{let c=-.12*r,h=1.24*r,m=T=>(T-c)/h*(Dn-1),d=n.px-n.x,u=l.x-a,p=m(l.y),v=Math.min(118,78+30*o),g=l.on&&l.y>-20&&l.y<r+20;g&&!n.held&&(Math.abs(u)<12+6*o||n.last&&d*u<0&&Math.abs(u)<260)&&(n.held=!0,n.tug=1),(!g||Math.abs(u)>v)&&(n.held&&(n.snap=Math.abs(u)/v),n.held=!1),n.px=l.x,n.x=a,n.last=g,n.y=l.y,n.amt+=((n.held?1:0)-n.amt)*(1-Math.exp(-s*(n.held?9:3.2)));let x=4,f=s/x;for(let T=0;T<x;T++){for(let A=0;A<Dn;A++){let _=i[Math.max(0,A-1)],w=i[Math.min(Dn-1,A+1)],R=620*(_+w-2*i[A])-26*i[A]-5.2*e[A];if(n.held){let C=Math.exp(-((A-p)**2)/1.6);R+=C*(900*(xl(u,-v,v)-i[A])-34*e[A])}t[A]=R}for(let A=0;A<Dn;A++)e[A]+=t[A]*f,i[A]+=e[A]*f}let b=s*210/h*(Dn-1);if(!n.held)for(let T of[i,e]){for(let A=Dn-1;A>=0;A--){let _=Math.max(0,A-b),w=Math.floor(_),R=_-w;t[A]=T[w]*(1-R)+T[Math.min(Dn-1,w+1)]*R}T.set(t)}let y=0;for(let T=0;T<Dn;T++)y=Math.max(y,Math.abs(i[T]));Number.isFinite(y)||(i.fill(0),e.fill(0),y=0),n.energy=y},n.sample=(s,r)=>{let a=xl((s+.12*r)/(1.24*r)*(Dn-1),0,Dn-1.001),l=Math.floor(a),o=a-l,c=o*o*(3-2*o);return i[l]*(1-c)+i[l+1]*c},n}function Nd(i,e,t=130){let n=[],s=new Float32Array(t*3),r=new Float32Array(t*4),a=new gn;for(let d=0;d<t;d++)n.push({life:0});a.setAttribute("position",new zt(s,3)),a.setAttribute("d",new zt(r,4));let l=new Ct({transparent:!0,depthTest:!1,depthWrite:!1,blending:Bn,blendSrc:zn,blendDst:In,uniforms:{dpr:{value:1},colA:{value:new X},colB:{value:new X},M:{value:null},win:{value:new Ge},res:{value:new Fe(1,1)}},vertexShader:"attribute vec4 d;uniform float dpr;varying vec4 q;void main(){q=d;gl_PointSize=d.x*dpr*1.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;uniform vec3 colA,colB;uniform sampler2D M;uniform vec4 win;uniform vec2 res;varying vec4 q;void main(){vec2 w=gl_FragCoord.xy/res;float man=texture2D(M,vec2(win.x+w.x*win.z,1.-win.y-(1.-w.y)*win.w)).g;vec2 p=gl_PointCoord*2.-1.;float c=cos(q.y),s=sin(q.y);p=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);float a,l=1.;if(q.w<.5){float fl=.22+.78*abs(cos(q.y*1.7));p.y/=fl;float w=.56*sqrt(max(0.,1.-p.x*p.x))*(1.+.28*p.x);a=1.-smoothstep(w-.16,w,abs(p.y));a*=step(abs(p.x),1.);l=.78+.30*fl-.20*smoothstep(.12,.0,abs(p.y))+.12*p.x;}else{a=pow(max(0.,1.-length(p)),1.6)*.8;l=1.08;}vec3 k=mix(colA,colB,q.w<.5?smoothstep(.2,-1.,p.x):.7)*l;a*=q.z*(1.-smoothstep(.08,.5,man));gl_FragColor=vec4(k*a,a);}"}),o=new Lr(a,l);o.frustumCulled=!1,o.renderOrder=2,e.add(o);let c=0,h=0,m=(d,u,p,v,g,x)=>{let f=n[c=(c+1)%t],b=Math.random()<.42;Object.assign(f,{life:1,x:d,y:u,vx:p,vy:v,a:Math.random()*6.3,va:(Math.random()-.5)*7,s:b?5+Math.random()*6:(9+Math.random()*9)*x,dust:b,span:1.5+Math.random()*1.9,ph:Math.random()*6.3})};return{o,stir:0,step(d,u,p,v,g,x,f,b,y,T,A){if(this.stir=0,o.visible=!!f,!f){n.forEach(R=>{R.life=0});return}l.uniforms.M.value=f.mask,l.uniforms.win.value.copy(f.view[0]),l.uniforms.res.value.set(A.width,A.height),l.uniforms.colA.value.set(...y[0]),l.uniforms.colB.value.set(...y[1]);let _=Math.hypot(x.x,x.y),w=R=>.35+.65*xl((R-b)/(v-b));if(g.on&&_>60&&f.w.near(g.x,g.y,34,p,v))for(this.stir=Math.min(3,_/700),h+=d*Math.min(34,_*.034);h>1;){h--;let R=f.w.near(g.x,g.y,62,p,v);if(!R)break;let C=.35+.65*R[2];m(R[0],R[1]-4,x.x*(.05+Math.random()*.11)+(Math.random()-.5)*46,x.y*.05-34-Math.random()*80,1,C)}if(Math.random()<d*1.3){let R=f.w.any(p,v);R&&m(R[0],R[1],26+Math.random()*30,-16-Math.random()*26,0,.35+.65*R[2])}n.forEach((R,C)=>{R.life>0&&(R.life-=d/R.span,R.vx+=(34+26*Math.sin(u*.7+R.y*.01)-R.vx)*d*(R.dust?1.4:.9),R.vy+=((R.dust?4:46)-R.vy)*d*1.25,R.x+=(R.vx+Math.sin(u*3.1+R.ph)*(R.dust?8:26))*d,R.y+=R.vy*d,R.a+=R.va*d),s[C*3]=R.x||0,s[C*3+1]=-(R.y||0),r[C*4]=R.life>0?R.s:0,r[C*4+1]=R.a||0,r[C*4+2]=R.life>0?Id(0,.22,R.life)*Id(1,.93,R.life)*(1-T)*.95:0,r[C*4+3]=R.dust?1:0}),a.attributes.position.needsUpdate=a.attributes.d.needsUpdate=!0},dpr(d){l.uniforms.dpr.value=d},get live(){return n.filter(d=>d.life>0).length}}}var Ud=(i,e,t)=>{let n=i<.74?i/.74:1,s=i<.74?0:(i-.74)/.26,r=n*n*(3-2*n);return{L:s?nh(17,4,Math.min(1,s*5))*t*e+3*t:nh(3,30,Math.pow(r,2.2))*t*e+3*t,R:(s?2.2:nh(2,5.6,r))*t*e,drop:s,y:s?30*e*t+s*s*1500*.8:0}};var jn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),c2=(i,e,t)=>(t=jn((t-i)/(e-i)),t*t*(3-2*t)),Rs=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},vl=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*s*(s*(s*6-15)+10),l=r*r*r*(r*(r*6-15)+10);return(Rs(t,n)*(1-a)+Rs(t+1,n)*a)*(1-l)+(Rs(t,n+1)*(1-a)+Rs(t+1,n+1)*a)*l},Fd=(i,e,t,n)=>{let s,r;if(i.tree)s=vl(e*2-n*.26,t*1.2+n*.03),r=vl(e*4.6-n*.5+9,t*2.6);else{let a=Math.max(.02,(t-i.hor)/(1-i.hor))+.1,l=(e-.5)/a;s=vl(l*.62-n*.27,.55/a+n*.02),r=vl(l*1.5-n*.52+5,1.2/a)}return .1+.9*c2(.22,.86,s*.68+r*.32)};function Od(i=40,e=26){let t=i*e,n=new Float32Array(t),s=new Float32Array(t),r=new Float32Array(t),a=new Float32Array(t),l={stir:0,busy:0},o=(c,h,m)=>{h=jn(h,0,i-1.001),m=jn(m,0,e-1.001);let d=h|0,u=m|0,p=h-d,v=m-u,g=u*i+d;return(c[g]*(1-p)+c[g+1]*p)*(1-v)+(c[g+i]*(1-p)+c[g+i+1]*p)*v};return l.at=(c,h)=>l.busy>.002?[o(n,c*i-.5,h*e-.5),o(s,c*i-.5,h*e-.5)]:[0,0],l.step=(c,h,m,d,u)=>{let p=Math.min(1,Math.hypot(u.x,u.y)/1100),v=d.on&&p>.015;if(!v&&l.busy<.002){l.busy=0;return}let g=125*jn(h/1200,.62,1.2),x=Math.hypot(u.x,u.y)+1,f=u.x/x*Math.sqrt(p),b=u.y/x*Math.sqrt(p),y=Math.exp(-c*.95),T=1-Math.exp(-c*2.6),A=1-Math.exp(-c*9),_=0;for(let w=0;w<e;w++)for(let R=0;R<i;R++){let C=w*i+R,I=R-(n[C]*7+.9)*c,B=w-s[C]*5*c,F=o(n,I,B),P=o(s,I,B),G=R?C-1:C,Z=R<i-1?C+1:C,D=w?C-i:C,k=w<e-1?C+i:C;if(F+=((n[G]+n[Z]+n[D]+n[k])*.25-F)*T,P+=((s[G]+s[Z]+s[D]+s[k])*.25-P)*T,F*=y,P*=y,v){let z=(R+.5)/i*h-d.x,O=(w+.5)/e*m-d.y,q=Math.exp(-(z*z+O*O)/(g*g));if(q>.01){let te=Math.hypot(z,O)+24,fe=q*A;F+=(f+z/te*.38*p-F)*fe,P+=(b*.7+O/te*.28*p-P)*fe}}r[C]=F,a[C]=P,_=Math.max(_,Math.abs(F),Math.abs(P))}[n,r]=[r,n],[s,a]=[a,s],l.busy=_},l}var h2="uniform vec4 win;uniform vec2 ptr;uniform float hor,tree;vec4 put(vec2 p){float g=clamp((p.y-hor)/(1.-hor),0.,1.);p+=ptr*(.002+.007*g);vec2 q=(p-win.xy)/win.zw;return vec4(q.x*2.-1.,1.-2.*q.y,0.,1.);}";function Bd(i,e,t,n,s){let r=n.h.length/6,a=new li,l={win:{value:new Ge},ptr:{value:new Fe},hor:{value:i.hor},tree:{value:i.tree},A:{value:e},B:{value:t},K:{value:null},M:{value:s}},o=24,c=16,h=new Uint16Array(o*c*4),m=new Ci(h,o,c,nn,un);m.minFilter=m.magFilter=bt,l.K.value=m;let d=gs.toHalfFloat,u=(A,_,w,R)=>{let C=new tn(w,new Ct({uniforms:l,vertexShader:A,fragmentShader:_,depthTest:!1,depthWrite:!1,transparent:R,blending:R?Bn:Li,blendSrc:zn,blendDst:In}));return C.frustumCulled=!1,a.add(C),C};u("varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy*2.,0.,1.);}",`precision highp float;varying vec2 v;uniform sampler2D A,K,M;uniform vec4 win;uniform vec2 ptr;uniform float hor;
vec2 soft(vec2 q){vec2 s=vec2(${o}.,${c}.),p=q*s-.5,i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture2D(K,(i+f+.5)/s).xy;}
void main(){vec2 p=vec2(win.x+v.x*win.z,win.y+(1.-v.y)*win.w);p-=ptr*(.002+.007*clamp((p.y-hor)/(1.-hor),0.,1.));p-=soft(v)*texture2D(M,vec2(p.x,1.-p.y)).r;gl_FragColor=vec4(texture2D(A,vec2(p.x,1.-p.y)).rgb,1.);}`,new Ii(1,1),!1).renderOrder=0;let p=new vs;p.setAttribute("position",new zt(new Float32Array([0,0,0,1,0,0,0,1,0,1,1,0]),3)),p.setIndex([0,2,1,1,2,3]),p.instanceCount=r;let v=new Float32Array(r*4),g=new Float32Array(r*4),x=new Float32Array(r),f=new Float32Array(r*3),b=[];for(let A=0;A<r;A++){let[_,w,R,C,I,B]=n.h.slice(A*6,A*6+6);v.set([_,w,R,C],A*4),g.set([I/n.aw,1-B/n.ah,R/n.aw,-C/n.ah],A*4);let F=_+R/2,P=w+C/2,G=i.tree?.75:jn((P/n.H-i.hor)/(1-i.hor)),Z=Rs(A,3),D=Rs(A,8);x[A]=i.tree?34+26*Z:i.legs[0]+i.legs[1]*G*(.8+.4*Z),b.push({x:F/n.W,y:P/n.H,near:G,th:0,w:0,dy:0,vy:0,f:(i.tree?1.5:1.9)+1.5*Z,z:.5+.22*D,ph:D*6.283,k:.78+.44*Rs(A,5),sz:Math.max(R,C)})}p.setAttribute("box",new Zn(v,4)),p.setAttribute("cell",new Zn(g,4)),p.setAttribute("leg",new Zn(x,1));let y=new Zn(f,3);y.setUsage(rr),p.setAttribute("mv",y),u(h2+`attribute vec4 box,cell;attribute float leg;attribute vec3 mv;varying vec2 q;varying float l;void main(){q=cell.xy+position.xy*cell.zw;l=mv.z;vec2 d=vec2((position.x-.5)*box.z,(position.y-.5)*box.w-leg);float c=cos(mv.x),s=sin(mv.x);d=vec2(c*d.x-s*d.y,s*d.x+c*d.y);vec2 p=(vec2(box.x+box.z*.5,box.y+box.w*.5+leg)+d+vec2(0.,mv.y))/vec2(${n.W}.,${n.H}.);gl_Position=put(p);}`,"precision highp float;varying vec2 q;varying float l;uniform sampler2D B;void main(){vec4 c=texture2D(B,q);gl_FragColor=vec4(c.rgb*l,c.a);}",p,!0).renderOrder=1;let T=i.tree?.085:.15;return{S:b,scene:a,un:l,step(A,_,w,R,C){l.win.value.copy(w),l.ptr.value.copy(R);let I=Math.min(A,.033);for(let B=0;B<r;B++){let F=b[B],P=(F.x-w.x)/w.z,G=(F.y-w.y)/w.w;if(P<-.08||P>1.08||G<-.08||G>1.12){f[B*3+2]=1;continue}let Z=Fd(i,F.x,F.y,_),[D,k]=C.at(P,G),z=(Z*T*(.92+.16*Math.sin(_*F.f*.9+F.ph))-T*.34+Math.sin(_*F.f*1.35+F.ph*2)*.014*(.4+Z)+jn(D*1.15,-.62,.62)*(i.tree?.28:.44))*F.k,O=jn(k,-.8,.8)*F.sz*.42+Math.abs(D)*F.sz*.1;F.w+=((z-F.th)*F.f*F.f*3.4-F.w*2*F.z*F.f*1.844)*I,F.th+=F.w*I,F.vy+=((O-F.dy)*F.f*F.f*3.4-F.vy*2*.9*F.f*1.844)*I,F.dy+=F.vy*I,f[B*3]=F.th,f[B*3+1]=F.dy,f[B*3+2]=1+jn(F.th*.42,-.07,.1)}y.needsUpdate=!0;for(let B=0;B<c;B++)for(let F=0;F<o;F++){let P=(F+.5)/o,G=1-(B+.5)/c,Z=w.x+P*w.z,D=w.y+G*w.w,k=i.tree?.6:jn((D-i.hor)/(1-i.hor)),[z,O]=C.at(P,G),q=(B*o+F)*4,te=Fd(i,Z,D,_)-.34;h[q]=d((te*.0042+jn(z,-.8,.8)*.0085)*k),h[q+1]=d((Math.abs(te)*8e-4+jn(O,-.8,.8)*.0045)*k),h[q+3]=15360}m.needsUpdate=!0},near(A,_,w,R,C){let I=l.win.value,B=-1,F=0;for(let G=0;G<r;G++){let Z=b[G],D=(Z.x-I.x)/I.z*R-A,k=(Z.y-I.y)/I.w*C-_;D*D+k*k<w*w&&Math.random()*++F<1&&(B=G)}if(B<0)return null;let P=b[B];return[(P.x-I.x)/I.z*R+P.th*x[B]/n.W/I.z*R,(P.y-I.y)/I.w*C,P.near,F]},any(A,_){let w=l.win.value,R=b[Math.random()*r|0],C=(R.x-w.x)/w.z,I=(R.y-w.y)/w.w;return C>0&&C<1&&I>0&&I<1?[C*A,I*_,R.near]:null}}}function zd(i){let e=(a,l)=>{let o=document.createElement("canvas");o.width=512,o.height=341;let c=o.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,512,341),a(c);let h=document.createElement("canvas");h.width=512,h.height=341;let m=h.getContext("2d",{willReadFrequently:!0});return m.filter=`blur(${l}px)`,m.drawImage(o,0,0),m.getImageData(0,0,512,341)},t=(a,l)=>{a.beginPath(),l.forEach(([o,c],h)=>a[h?"lineTo":"moveTo"](o*512,c*341)),a.fill()},n=e(a=>{if(i.tree){let l=a.createLinearGradient(0,0,0,341);l.addColorStop(0,"#fff"),l.addColorStop(.34,"#fff"),l.addColorStop(.47,"#000"),a.fillStyle=l,a.fillRect(0,0,512,341)}else a.fillStyle="#fff",a.fillRect(0,i.hor*341+8,512,341);a.fillStyle="#000",i.still.forEach(l=>t(a,l))},5),s=e(a=>{a.fillStyle="#fff",i.people.forEach(l=>t(a,l))},1.4);for(let a=0;a<n.data.length;a+=4)n.data[a+1]=s.data[a];let r=new Ci(new Uint8Array(n.data.buffer),512,341,nn);return r.flipY=!0,r.minFilter=r.magFilter=bt,r.generateMipmaps=!1,r.needsUpdate=!0,r}var pi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),fi=(i,e,t)=>(t=pi((t-i)/(e-i)),t*t*(3-2*t)),Lt=Math.random,ia=(i,e)=>{let t=200+(i-676)*.135;if(i<665||i>1505||e<t||e>950)return!1;let n=pi((i-700)/800);return e<830+120*Math.sin(pi((i-660)/330)*1.57)-Math.pow(pi((i-1010)/490),2.1)*560||n<0},ih=(i,e)=>i>92&&i<680&&e>118&&e<465,sh=(i,e)=>{if(ia(i,e))return[i,e];if(ih(i,e))return[748,pi(e+70,330,520)];if(i<60||i>1536||e<20||e>1010)return null;for(let t=.06;t<.5;t+=.06){let n=i+(1040-i)*t,s=e+(520-e)*t;if(ia(n,s))return[n,s]}return null},u2=[[316,235],[246,350],[585,334]];function kd(i,e=96){let t=[],n=new Float32Array(e*4),s=new Float32Array(e*4),r=new vs;r.setAttribute("position",new zt(new Float32Array([-.5,.5,0,.5,.5,0,-.5,-.5,0,.5,-.5,0]),3)),r.setIndex([0,2,1,1,2,3]),r.instanceCount=e;for(let p=0;p<e;p++)t.push({on:!1});let a=new Zn(n,4),l=new Zn(s,4);a.setUsage(rr),l.setUsage(rr),r.setAttribute("at",a),r.setAttribute("q",l);let o=new Ct({side:xn,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bn,blendSrc:zn,blendDst:In,uniforms:{A:{value:i}},vertexShader:"attribute vec4 at,q;varying vec2 v;varying vec3 k;void main(){float c=cos(q.x),s=sin(q.x);vec2 p=position.xy*vec2(q.y,1.)*at.z;p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);v=uv2(position.xy+.5,q.z);k=vec3(at.w,q.w,0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(at.x+p.x,-at.y+p.y,0.,1.);}".replace("void main","vec2 uv2(vec2 u,float c){return (vec2(mod(c,3.),1.-floor(c/3.))+clamp(u,.01,.99))*vec2(1./3.,.5);}void main"),fragmentShader:"precision highp float;varying vec2 v;varying vec3 k;uniform sampler2D A;void main(){vec4 c=texture2D(A,v,k.y);float a=c.a*k.x;gl_FragColor=vec4(c.rgb*.94*a,a);}"}),c=new tn(r,o);c.frustumCulled=!1,c.visible=!1;let h=[0,1,2].map(()=>({x:0,y:0,t:99,r:0,R:0})),m=0,d=0,u={o:c,gaps:h,level:0,walk:[0,0,0]};return u.walkers=(p,v)=>u2.forEach(([g,x],f)=>{if(u.walk[f]>0||t.some(_=>_.on&&_.j===f))return;let b=t.find(_=>!_.on);if(!b)return;let y=Math.hypot(g-p,x-v),T=Math.atan2(x-v,g-p)+(Lt()-.5)*.5,A=300+Lt()*260;Object.assign(b,{on:!0,j:f,t:-.03-y/420*.22,hx:g,hy:x,x:g,y:x,vx:0,vy:0,ax:Math.cos(T)*A,ay:Math.sin(T)*A*.6+60,out:2.1+Lt()*1.4,s:60,z:1.3+Lt()*.5,top:!0,cell:0,ph:Lt()*6.3,w:1.6+Lt(),side:Lt()<.5?-1:1,a:0,dir:1,h:1.9})}),u.press=(p,v)=>{let g=h[m++%3];Object.assign(g,{x:p,y:v,t:0,R:105+Lt()*26});let x=0;for(let f of t){if(x>=32)break;if(f.on)continue;let b=Math.sqrt(Lt())*g.R*.95,y=Lt()*6.283,T=p+Math.cos(y)*b,A=v+Math.sin(y)*b;if(!ia(T,A)){x+=.5;continue}x++;let _=330+Lt()*420,w=y+(Lt()-.5)*1.1;Object.assign(f,{on:!0,j:-1,t:-b/g.R*.16-Lt()*.12,hx:T,hy:A,x:T,y:A,vx:0,vy:0,ax:Math.cos(w)*_,ay:Math.sin(w)*_*.8-60,out:1.7+Lt()*1.5,s:58+Lt()*16,z:1.15+Lt()*.75,top:Lt()<.62,cell:0,ph:Lt()*6.3,w:1.5+Lt()*1.6,side:Lt()<.5?-1:1,a:0,dir:1,h:0})}},u.step=(p,v)=>{let g=!1,x=0;for(let f of h)f.t+=p,f.r=f.t<5.2?f.R*fi(0,.42,f.t)*(1-fi(2.9,5,f.t)):0,x=Math.max(x,f.t<5?1-fi(2.4,5,f.t):0);u.level=x,t.forEach((f,b)=>{if(!f.on){n[b*4+3]=0,n[b*4+2]=0;return}if(g=!0,f.t+=p,f.t<0){n[b*4+3]=0,n[b*4+2]=0;return}let y=f.t,T=fi(f.out,f.out+.7,y),A=y*f.w*f.side+f.ph,_=f.hx+f.ax*fi(0,.9,y)+Math.cos(A)*105*fi(.2,1,y)+Math.sin(A*2.3)*34,w=f.hy+f.ay*fi(0,.9,y)+Math.sin(A*1.2)*80*fi(.2,1,y)+Math.cos(A*2.7)*24,R=_+(f.hx-_)*T,C=w+(f.hy-w)*T,I=9+10*T;f.vx+=((R-f.x)*I-f.vx*(4.6+2.4*T))*p,f.vy+=((C-f.y)*I-f.vy*(4.6+2.4*T))*p,f.x+=f.vx*p,f.y+=f.vy*p;let B=Math.hypot(f.x-f.hx,f.y-f.hy),F=Math.hypot(f.vx,f.vy),P=T>.5?fi(90,8,B):0;if(T>.9&&B<13||y>f.out+5?f.a-=p*3.4:f.a=Math.min(1,f.a+p*(f.j>=0?24:9)),f.j>=0&&(u.walk[f.j]=pi(f.a)),f.a<=0&&y>.5){f.on=!1,n[b*4+3]=0;return}let G=fi(0,.6,y)*(1-P),Z=f.s*(1+(f.z-1)*G),D=Math.atan2(-f.vy,f.vx);if(f.top){let k=D-Math.PI/2-f.h;k=Math.atan2(Math.sin(k),Math.cos(k)),f.h+=k*Math.min(1,p*7)*pi(F/80),s[b*4]=f.h+Math.sin(v*13+f.ph)*.06,s[b*4+1]=1,s[b*4+2]=4}else{f.dir+=(Math.sign(f.vx)-f.dir)*Math.min(1,p*8),s[b*4]=pi(-f.vy/700,-.5,.5)*Math.sign(f.dir);let k=b%3===0?3:b%3===1?1:0,z=k?1:-1,O=f.dir*z;s[b*4+1]=Math.abs(O)<.6?.6*(Math.sign(O)||1):O,s[b*4+2]=k}s[b*4+3]=pi((F-380)/500,0,1.1)+(f.z>1.7?.5*G:0),n[b*4]=f.x,n[b*4+1]=f.y+Math.sin(v*17+f.ph)*1.6,n[b*4+2]=Z,n[b*4+3]=pi(f.a)}),c.visible=g,g&&(a.needsUpdate=l.needsUpdate=!0)},u}var Vd={W:1536,H:1024,aw:1024,ah:1648,h:[1105,617,23,20,734,1623,1153,617,25,20,759,1623,1331,617,20,20,786,1623,1488,618,23,19,914,1623,1289,616,21,22,729,1599,840,617,21,21,447,1623,660,617,25,21,554,1623,888,617,24,22,775,1599,11,617,21,22,850,1599,1382,619,24,20,708,1623,952,619,22,20,808,1623,1246,620,21,19,939,1623,1173,617,22,23,369,1574,705,618,22,22,629,1599,760,618,23,22,653,1599,1437,618,25,22,702,1599,1055,618,21,22,752,1599,866,619,26,21,293,1623,1161,619,25,21,321,1623,1307,619,22,21,423,1623,1518,616,18,25,0,1521,1404,618,21,23,346,1574,1236,619,24,22,603,1599,963,619,23,22,825,1599,1093,618,25,24,278,1548,1213,619,22,23,244,1574,1226,619,25,23,295,1574,786,619,25,23,393,1574,1394,620,22,22,678,1599,879,620,22,22,801,1599,1508,621,25,21,266,1623,685,621,22,21,348,1623,725,621,23,21,372,1623,1501,617,23,26,333,1465,1477,618,25,25,984,1493,814,620,22,23,322,1574,991,620,25,23,705,1574,740,621,24,22,523,1599,1372,621,24,22,577,1599,748,622,24,21,397,1623,1269,619,25,25,957,1493,1120,620,22,24,207,1548,805,620,22,24,231,1548,1361,620,21,24,255,1548,1297,621,23,23,190,1574,912,621,27,23,215,1574,1347,621,25,23,268,1574,845,622,22,22,369,1599,1338,622,23,22,420,1599,1084,622,26,22,469,1599,1181,622,24,22,497,1599,1017,622,26,22,549,1599,1325,623,23,21,241,1623,693,624,25,20,681,1623,1251,625,23,19,889,1623,1280,618,23,27,649,1407,827,619,26,26,253,1465,1144,619,22,26,281,1465,1067,619,24,26,358,1465,1045,622,26,23,162,1574,982,622,23,23,557,1574,712,623,25,22,342,1599,1005,623,23,22,873,1599,938,624,25,21,214,1623,777,622,23,24,155,1548,1133,622,25,24,180,1548,796,623,21,23,108,1574,766,624,24,22,188,1599,672,624,27,22,288,1599,1260,624,23,22,317,1599,1202,624,25,22,393,1599,929,624,22,22,445,1599,23,624,25,22,927,1599,959,625,24,21,134,1623,1152,625,27,21,185,1623,640,628,30,18,984,1623,1286,624,26,23,55,1574,1410,624,29,23,131,1574,625,624,26,23,479,1574,1467,624,27,23,646,1574,1074,625,24,22,80,1599,1173,625,23,22,106,1599,856,625,22,22,214,1599,1100,625,23,22,238,1599,1316,625,23,22,263,1599,1033,623,27,25,928,1493,816,624,28,24,52,1548,1059,624,22,24,82,1548,1486,624,22,24,106,1548,1437,625,24,23,0,1574,884,625,27,23,26,1574,973,625,23,23,83,1574,1190,626,26,22,131,1599,1110,627,23,21,160,1623,900,622,28,27,674,1407,1452,623,26,26,305,1465,1390,625,24,24,26,1548,1495,625,23,24,130,1548,1274,627,24,22,54,1599,1331,626,25,24,819,1521,836,626,25,24,900,1521,657,627,25,23,420,1574,1516,627,20,23,507,1574,614,627,26,23,529,1574,807,628,24,22,950,1574,1210,628,23,22,0,1599,947,628,27,22,25,1599,1090,629,25,21,81,1623,561,629,23,21,529,1623,1146,630,22,20,657,1623,0,624,19,27,959,1407,1128,627,21,24,927,1521,1228,627,24,24,950,1521,1220,627,24,24,0,1548,1347,628,23,23,957,1548,875,628,22,23,982,1548,986,629,22,22,900,1574,786,629,24,22,924,1574,1013,629,25,22,976,1574,1163,630,24,21,28,1623,1507,630,25,21,54,1623,1379,630,24,21,108,1623,964,631,24,20,581,1623,1184,631,23,20,607,1623,931,631,23,20,632,1623,1023,626,27,26,167,1465,756,626,26,26,196,1465,731,626,27,26,224,1465,996,627,24,25,848,1493,720,627,27,25,874,1493,1241,627,23,25,903,1493,704,628,25,24,873,1521,1305,628,24,24,976,1521,1408,631,26,21,0,1623,10,626,27,27,271,1436,1049,627,25,26,140,1465,742,627,29,26,554,1465,864,628,24,25,822,1493,845,630,27,23,928,1548,897,626,24,28,0,1377,0,628,27,26,679,1465,1082,630,23,24,710,1521,1264,630,28,24,789,1521,1356,630,25,24,846,1521,696,631,27,23,795,1548,1200,631,23,23,903,1548,1039,632,26,22,872,1574,1103,633,27,21,980,1599,611,633,24,21,503,1623,18,634,31,20,832,1623,1368,626,24,29,975,1314,1426,627,24,28,130,1377,686,628,22,27,600,1407,921,628,23,27,624,1407,1458,628,25,27,32,1436,1478,630,25,25,795,1493,1297,631,24,24,735,1521,1116,632,25,23,824,1548,1135,632,24,23,877,1548,1154,636,22,19,865,1623,1398,625,25,31,129,1248,1065,631,28,25,765,1493,777,632,26,24,761,1521,1283,633,26,23,767,1548,942,634,24,22,846,1574,676,630,27,27,544,1407,664,631,26,26,0,1465,1445,631,24,26,86,1465,977,632,24,25,715,1493,798,632,22,25,741,1493,1419,634,27,23,617,1548,884,634,26,23,674,1548,908,634,34,23,702,1548,1005,634,27,23,738,1548,648,634,24,23,851,1548,826,631,25,27,573,1407,1253,632,26,26,112,1465,1370,633,30,25,683,1493,857,634,26,24,622,1521,1384,634,29,24,679,1521,1435,635,26,23,646,1548,714,633,25,26,28,1465,1491,633,23,26,621,1465,1311,634,26,25,655,1493,838,635,27,24,564,1521,1171,635,27,24,650,1521,1242,636,29,23,586,1548,751,636,28,23,582,1574,574,636,28,23,675,1574,813,632,27,28,948,1346,1318,632,27,28,977,1346,954,633,26,27,516,1407,875,635,23,25,630,1493,995,637,27,23,527,1548,1140,637,28,23,556,1548,0,637,24,23,732,1574,622,633,23,28,923,1346,632,633,26,28,549,1377,1190,634,26,27,488,1407,1468,634,25,27,866,1407,1056,635,27,26,932,1436,1096,635,24,26,961,1436,1515,635,21,26,987,1436,765,635,29,26,55,1465,1501,635,26,26,810,1465,655,636,27,25,601,1493,1029,637,27,24,593,1521,789,639,24,22,820,1574,1273,638,25,24,537,1521,928,636,29,27,372,1407,1047,636,25,27,403,1407,1020,636,24,27,430,1407,1326,636,30,27,456,1407,738,636,29,27,771,1407,899,637,28,26,874,1436,1127,637,26,26,904,1436,803,638,28,25,221,1521,1073,635,27,29,864,1314,1213,635,26,29,919,1314,1339,635,26,29,947,1314,985,637,26,27,315,1407,1164,637,27,27,343,1407,645,639,22,25,550,1493,705,639,25,25,574,1493,685,640,34,24,378,1521,1109,640,27,24,414,1521,1176,640,30,24,443,1521,1405,640,28,24,475,1521,1481,640,30,24,505,1521,672,641,29,23,468,1548,966,641,26,23,499,1548,1201,642,30,22,788,1574,1226,634,28,31,198,1248,1086,638,29,27,284,1407,826,639,30,26,816,1436,1291,639,24,26,848,1436,1150,643,28,22,758,1574,586,635,29,31,522,1248,1351,636,27,30,607,1281,1301,637,24,29,838,1314,957,641,27,25,489,1493,889,642,27,24,349,1521,714,638,28,29,808,1314,1453,638,24,29,893,1314,727,639,28,28,186,1377,555,641,26,26,943,1465,912,642,32,25,455,1493,1389,643,30,24,335,1548,1309,646,31,21,470,1623,1009,638,26,30,579,1281,1440,640,29,28,892,1346,851,642,28,26,786,1436,1360,642,27,26,448,1465,10,642,27,26,0,1493,1375,644,28,24,305,1548,1039,642,24,27,258,1407,862,642,28,27,836,1407,1023,643,29,26,671,1436,1492,643,31,26,384,1465,941,644,30,25,423,1493,1459,644,30,25,518,1493,1417,647,27,22,898,1599,775,641,29,29,69,1346,633,642,28,28,831,1346,546,642,23,28,325,1377,1262,642,29,28,518,1377,1244,644,29,26,640,1436,1096,644,28,26,702,1436,1279,644,25,26,759,1436,1473,645,31,25,363,1493,698,647,31,23,435,1548,651,649,24,21,954,1599,602,641,29,30,158,1314,616,643,29,28,861,1346,661,644,28,27,228,1407,747,644,31,27,171,1436,1120,645,25,26,732,1436,562,648,30,23,447,1574,1430,642,26,30,98,1314,922,645,29,27,136,1407,1231,645,30,27,196,1407,761,645,30,27,0,1436,1507,643,29,30,548,1281,509,644,28,29,467,1346,878,645,25,28,607,1377,1141,646,27,27,167,1407,998,647,30,26,608,1436,988,648,25,25,336,1493,839,648,25,25,396,1493,1520,639,16,35,741,1033,904,644,26,30,489,1281,1321,645,29,29,38,1346,622,646,31,28,742,1346,1197,647,34,27,735,1407,1161,649,32,25,302,1493,1289,651,32,23,612,1574,549,652,27,22,159,1599,1110,647,25,28,804,1346,714,652,34,23,399,1548,977,644,25,32,595,1179,1065,646,29,30,517,1281,816,646,28,30,845,1281,1078,647,32,29,774,1314,830,650,25,26,581,1436,1484,651,32,25,251,1521,891,652,28,24,319,1521,1127,646,32,31,683,1248,788,646,29,31,841,1248,688,647,26,30,461,1281,676,649,27,28,775,1346,1214,649,32,28,452,1377,1148,650,32,27,72,1407,588,650,29,27,704,1407,1404,650,32,27,802,1407,636,651,33,26,546,1436,523,651,35,26,838,1465,1367,652,28,25,272,1493,847,652,34,25,20,1521,1176,647,34,31,93,1248,1271,651,28,27,106,1407,598,652,27,26,517,1436,735,652,34,26,585,1465,965,647,28,32,565,1179,1048,647,30,32,912,1179,862,652,33,27,59,1436,1381,652,31,27,300,1436,1338,647,28,33,627,1144,936,650,29,30,742,1281,1353,651,30,30,305,1314,1055,652,33,29,739,1314,576,653,28,28,156,1377,951,653,30,28,486,1377,1496,655,34,26,737,1465,655,656,25,25,180,1493,762,656,30,25,207,1493,1232,656,32,25,285,1521,1188,650,30,32,407,1214,1015,651,28,31,63,1248,993,655,27,27,893,1407,701,656,29,26,486,1436,1249,656,27,26,708,1465,1475,657,31,25,239,1493,665,654,29,29,708,1314,1095,655,31,28,709,1346,617,656,34,27,36,1407,1110,660,30,23,367,1548,797,651,33,33,551,1144,1440,652,34,32,189,1214,1027,654,32,30,427,1281,1459,654,34,30,875,1281,777,654,30,30,36,1314,1309,654,28,30,68,1314,816,658,29,26,417,1465,1293,659,31,25,86,1521,1397,650,29,35,871,1033,1261,656,29,29,247,1346,560,658,34,27,0,1407,455,660,22,25,160,1521,911,654,27,32,131,1214,545,655,31,31,336,1248,1009,656,30,30,126,1314,896,658,32,28,634,1377,1417,655,33,32,332,1214,1203,657,29,31,43,1281,877,658,34,30,370,1314,715,661,34,27,926,1377,973,662,36,26,516,1465,1280,658,27,31,34,1248,1321,658,30,31,113,1281,509,660,36,29,393,1346,687,661,26,28,681,1346,636,662,34,27,890,1377,921,662,33,27,962,1377,754,658,25,32,503,1179,1161,658,33,32,530,1179,832,658,29,32,622,1179,1122,659,29,31,583,1248,440,671,20,19,962,1623,603,658,31,33,968,1108,1078,659,35,32,466,1179,1516,659,20,32,310,1214,587,660,31,31,614,1248,1243,663,30,28,26,1377,1381,664,36,27,980,1407,1477,665,31,26,646,1465,1058,665,35,26,773,1465,1266,665,32,26,875,1465,1494,662,31,30,337,1314,857,663,35,29,175,1346,938,664,36,28,58,1377,496,664,32,28,96,1377,843,663,31,30,636,1281,1216,663,34,30,0,1314,1432,661,35,33,657,1144,1331,661,28,33,42,1179,1169,662,32,32,432,1179,525,664,33,30,810,1281,770,665,31,29,675,1314,650,667,33,27,204,1436,1365,661,32,34,155,1108,1138,661,28,34,776,1108,1097,668,33,27,855,1377,730,661,35,35,834,1033,1003,664,34,32,768,1179,1341,664,32,32,944,1179,1152,664,28,32,439,1214,577,665,32,31,0,1248,1196,666,33,30,189,1314,1302,667,33,29,640,1314,763,670,25,26,459,1436,1039,661,34,36,782,994,676,664,30,33,408,1144,956,666,33,31,908,1248,721,669,32,28,615,1346,1111,669,30,28,649,1346,822,672,35,25,184,1521,561,669,35,29,603,1314,1182,665,31,34,686,1108,1456,667,38,32,367,1214,789,668,35,31,770,1248,1352,669,33,30,911,1281,598,670,31,29,570,1314,703,666,31,34,692,1071,1021,666,38,34,805,1071,986,666,35,34,40,1108,809,668,30,32,70,1214,635,668,27,32,160,1214,1257,669,28,31,553,1248,485,670,30,30,710,1281,1124,674,32,26,909,1465,1510,667,26,34,620,1108,1288,669,28,32,402,1179,536,672,30,29,503,1314,685,672,33,29,535,1314,452,673,28,28,577,1377,1318,675,37,26,477,1465,615,666,36,36,744,994,972,668,29,34,879,1071,1073,670,27,32,688,1214,663,671,30,31,228,1248,1140,677,32,25,146,1493,1399,670,33,33,694,1144,743,671,33,32,367,1179,911,671,32,32,544,1214,928,673,34,31,971,1214,947,673,29,32,618,1214,782,673,31,32,761,1214,1373,675,41,30,345,1281,1215,676,32,29,100,1346,441,680,28,25,56,1521,515,671,34,35,190,1071,550,672,31,34,189,1108,1163,673,32,33,765,1144,1522,675,14,31,145,1281,731,678,36,28,668,1377,583,680,36,26,421,1436,1243,678,29,29,472,1314,962,681,33,26,386,1436,864,671,31,37,893,954,1278,673,32,35,707,1033,845,675,34,33,209,1144,1416,675,31,33,518,1144,1095,675,32,33,874,1144,1337,677,29,31,940,1214,1085,678,27,30,946,1281,878,671,34,38,887,913,1478,676,34,33,729,1144,1262,677,36,32,329,1179,602,679,34,30,273,1281,622,679,34,30,309,1281,770,677,31,33,841,1144,381,678,27,32,102,1214,1225,671,33,40,55,871,1295,677,41,34,617,1071,1004,677,37,34,543,1108,713,678,34,33,440,1144,1024,680,40,31,156,1248,1045,680,32,31,807,1248,750,682,33,29,212,1346,1430,679,33,33,933,1108,1351,682,39,30,669,1281,1141,687,31,25,113,1493,1444,672,37,41,642,784,895,673,35,40,699,828,503,679,30,34,660,1071,652,681,31,32,469,1214,530,683,33,30,238,1281,557,677,34,37,857,954,910,685,39,29,134,1346,639,686,34,28,289,1377,1327,687,29,27,824,1377,1171,681,34,34,945,1071,1153,681,34,34,981,1071,691,682,38,33,893,1108,1106,682,31,33,148,1144,456,682,26,33,181,1144,1068,683,36,32,804,1179,1250,686,35,29,497,1346,1202,678,32,38,382,954,976,680,37,36,80,1033,795,682,35,34,252,1108,951,689,32,27,790,1377,670,683,32,34,583,1071,881,690,38,27,94,1436,1337,692,37,25,74,1493,542,686,40,32,502,1214,1507,684,29,35,938,1033,997,686,38,33,245,1144,1188,687,37,32,649,1214,415,688,35,31,943,1248,567,684,37,36,943,994,1408,690,35,30,773,1281,659,691,32,29,438,1314,487,691,37,29,320,1346,1311,682,33,39,541,871,1464,688,40,33,799,1144,431,689,33,32,877,1179,738,689,29,32,39,1214,611,686,34,36,982,994,677,687,40,35,665,1033,722,688,32,34,771,1071,1041,691,35,31,407,1248,935,691,34,31,647,1248,628,693,30,29,406,1314,841,686,39,37,0,994,584,693,31,30,975,1281,366,684,29,40,935,828,1167,689,33,35,630,1033,515,691,34,33,112,1144,963,693,32,31,906,1214,916,696,39,28,574,1346,703,688,38,37,817,954,1125,691,36,34,648,1108,1379,689,40,37,926,954,1237,692,38,34,0,1108,388,698,41,28,216,1377,764,699,30,27,239,1436,1090,690,34,37,75,994,1275,693,37,34,116,1108,1433,694,33,33,373,1144,1493,698,36,29,0,1346,639,698,32,29,359,1346,469,700,35,27,134,1436,1366,688,35,40,614,828,864,690,39,39,0,913,1293,693,37,36,195,1033,1138,697,39,32,246,1179,445,697,40,32,287,1179,599,697,34,32,274,1214,1077,698,36,31,868,1214,1507,699,29,30,207,1281,1212,691,43,40,526,828,1020,693,36,38,228,954,1446,696,37,35,106,1071,992,697,47,34,505,1071,746,699,34,32,691,1179,947,704,35,27,922,1407,972,699,42,33,849,1108,1349,701,35,31,831,1214,731,705,36,27,752,1377,784,698,37,35,370,1071,373,702,35,31,444,1248,1254,696,37,38,848,913,1186,698,32,36,234,1033,1106,699,34,35,902,1033,575,701,36,33,41,1144,837,697,34,38,726,913,883,703,36,32,653,1179,1121,705,37,30,388,1281,1417,697,36,39,460,913,807,701,32,35,800,1033,1476,703,40,33,476,1144,411,705,35,31,299,1248,489,705,36,31,369,1248,820,706,37,30,266,1314,1153,698,34,39,505,871,684,704,37,33,958,1144,523,704,31,33,173,1179,1309,705,39,33,332,1144,460,706,37,32,0,1214,352,706,35,32,794,1214,1331,700,35,39,369,913,1400,702,32,37,295,994,616,705,37,34,378,1108,657,708,34,31,872,1248,1385,706,33,34,910,1071,1497,711,34,29,431,1346,902,699,34,42,860,739,1276,708,31,33,79,1144,695,709,47,32,225,1214,1289,710,37,31,260,1248,504,695,32,47,286,499,672,704,36,38,94,954,925,704,30,38,350,954,539,716,32,26,971,1465,1136,711,38,32,206,1179,851,707,37,37,778,954,395,708,37,36,575,994,428,708,41,36,0,1033,1428,710,37,34,77,1108,1217,711,39,34,464,1071,1239,714,37,31,74,1281,1452,711,44,35,969,1033,1074,713,39,33,0,1144,1198,704,38,43,212,693,868,706,37,41,526,784,746,708,42,39,963,871,1167,709,36,38,688,913,721,710,46,37,730,954,1096,710,32,37,41,994,958,710,37,37,256,994,383,712,27,35,0,1071,328,713,28,34,222,1108,1512,713,24,34,719,1108,770,714,39,33,586,1144,1365,710,39,38,132,954,298,712,30,36,865,994,342,714,27,34,554,1071,938,707,38,42,350,739,1315,715,41,34,806,1108,817,719,44,30,161,1281,1035,711,37,39,615,871,1122,714,38,36,535,994,567,714,35,36,43,1033,450,715,44,36,489,994,1172,715,46,36,614,994,906,719,39,32,978,1179,353,722,40,29,278,1346,1256,715,42,37,686,954,544,720,39,32,727,1179,1e3,713,43,40,736,828,973,715,43,38,762,913,528,717,34,36,662,994,1473,717,37,36,156,1033,274,721,33,32,842,1179,480,715,38,39,427,871,889,715,36,39,467,871,642,719,31,35,73,1071,406,721,45,33,285,1144,1146,720,42,36,268,1033,1106,718,38,39,829,871,793,716,40,42,0,784,1300,717,32,41,565,784,506,723,38,36,449,994,1504,725,32,34,845,1071,1280,725,36,34,582,1108,606,714,39,46,221,549,954,727,44,34,725,1071,207,733,28,28,259,1377,847,720,43,42,90,739,1400,724,37,38,649,913,485,725,43,37,641,954,1227,726,44,36,897,994,1025,725,43,38,604,913,928,735,38,28,534,1346,748,728,44,36,698,994,717,722,32,43,675,693,1053,725,41,40,571,828,319,726,37,39,576,871,1418,727,39,38,807,913,673,729,40,36,407,994,592,734,39,31,481,1248,1361,723,29,43,437,693,1072,728,41,38,969,913,785,725,40,42,176,739,383,728,42,39,217,913,631,729,37,38,565,913,1340,720,38,48,918,447,729,727,41,41,681,784,1383,727,34,41,0,828,434,729,38,39,789,871,864,729,37,39,81,913,613,727,43,42,689,739,836,729,40,40,484,828,811,732,44,37,111,994,1265,733,34,36,504,1033,522,738,38,31,980,1248,360,724,42,46,177,549,1434,724,45,46,296,549,1462,729,41,41,599,784,1182,735,39,35,759,1033,656,740,40,30,224,1314,768,729,39,42,135,739,1200,729,40,42,390,739,1013,730,36,41,488,784,277,730,36,41,724,784,336,732,42,39,383,871,294,732,41,39,869,871,543,735,45,36,540,1033,696,735,41,36,587,1033,979,725,48,47,236,499,1118,731,47,41,439,784,235,735,28,37,377,994,1482,738,42,34,334,1108,173,746,43,26,29,1493,571,729,37,44,408,646,1155,730,41,43,252,693,455,731,44,42,44,739,410,733,43,40,439,828,1101,735,38,38,601,954,946,740,40,33,0,1179,1289,742,41,31,0,1281,902,735,46,40,651,828,1228,748,51,27,333,1436,1386,738,43,38,266,954,1133,735,46,42,42,784,1411,743,36,34,417,1108,881,732,36,46,139,549,1038,732,41,46,665,549,965,738,44,40,781,828,1307,733,32,46,262,549,753,747,38,32,578,1214,371,745,42,35,29,1071,1504,746,32,34,455,1108,1319,743,44,38,505,954,667,738,42,44,321,646,510,750,42,32,717,1214,789,751,51,31,717,1248,640,746,42,38,0,954,442,749,43,35,145,1071,486,740,41,45,377,598,606,747,37,38,311,954,852,749,38,37,968,954,1474,746,42,41,918,784,1018,747,53,40,0,871,1213,746,42,42,139,784,1054,745,45,44,689,646,1078,747,47,42,183,784,283,749,44,40,90,871,987,750,49,39,912,871,726,750,49,39,166,913,467,751,44,38,923,913,827,750,46,40,966,828,1347,745,48,47,678,499,214,748,35,44,501,646,1173,749,50,43,767,693,557,750,40,42,308,739,866,750,41,42,817,739,1129,756,45,36,457,1033,1454,748,43,45,152,598,535,748,43,45,591,598,407,748,39,46,387,549,932,750,43,44,120,693,428,755,36,39,654,871,221,760,52,34,489,1108,346,748,45,47,879,499,385,749,41,46,574,549,907,752,40,43,539,693,324,749,42,47,422,499,307,749,42,47,777,499,1267,750,42,46,343,549,1158,754,37,42,734,739,773,753,41,44,835,646,623,755,41,42,595,739,951,755,42,42,773,739,1287,755,40,43,943,693,568,756,55,42,480,739,1421,749,41,51,390,393,1504,759,32,41,129,828,1370,762,46,38,457,954,641,765,43,35,226,1071,1438,758,42,43,350,693,1315,763,39,38,416,954,1402,758,45,44,589,646,975,762,44,40,288,871,114,775,44,28,706,1377,709,756,40,48,720,447,1100,758,50,46,862,549,1224,759,36,45,50,646,666,765,38,39,41,913,454,765,46,39,321,913,1047,763,51,42,281,784,789,766,43,39,744,871,410,769,45,36,818,994,146,756,45,50,225,447,185,764,47,42,90,784,1024,769,46,37,329,994,1194,763,42,44,933,646,473,774,48,33,908,1144,356,762,47,46,768,549,750,767,42,41,762,784,883,756,47,53,655,337,1383,765,44,44,789,646,429,772,45,37,209,994,1210,774,46,36,312,1033,826,763,44,48,958,447,598,765,48,46,914,549,999,767,48,44,271,646,1288,769,49,42,638,739,1248,767,45,45,824,598,1149,768,41,44,365,646,254,769,41,43,394,693,337,774,48,38,551,954,297,769,45,44,73,693,1473,770,56,43,709,693,688,762,43,54,108,337,934,769,56,47,47,549,499,773,42,43,0,739,805,775,44,41,36,828,1337,769,43,48,60,499,1127,771,46,46,617,549,1354,775,47,42,232,784,770,776,53,41,863,784,840,773,51,45,538,598,712,778,54,41,274,828,317,783,35,36,119,1033,1313,783,49,36,406,1033,1075,775,53,45,483,598,233,776,40,44,977,646,375,778,42,42,218,739,544,770,52,51,494,393,1423,775,51,46,521,549,629,779,51,42,334,784,1266,773,45,49,272,447,1105,779,44,43,581,693,395,779,46,43,627,693,452,783,52,39,406,913,526,766,39,57,974,217,199,776,53,47,926,499,668,781,46,42,432,739,1164,783,43,40,136,871,743,784,50,39,692,871,275,770,40,54,153,337,1396,784,45,40,241,871,1041,784,46,42,943,739,720,791,44,36,360,1033,1451,776,51,52,965,337,1507,781,29,47,466,499,695,782,47,46,472,549,576,783,41,45,243,598,168,784,42,46,428,549,1024,784,44,46,59,598,1378,786,45,45,105,598,1480,789,44,42,262,739,1206,791,46,40,887,828,12,797,29,34,745,1108,970,788,51,44,636,646,1349,792,58,40,827,828,1229,792,47,40,334,871,1184,788,44,45,197,598,148,794,44,39,120,913,1312,795,53,38,173,954,998,789,42,45,970,598,262,799,51,35,317,1071,859,785,56,50,896,393,1278,790,51,45,917,598,1417,797,45,41,82,828,796,801,50,37,157,994,474,791,45,48,812,447,763,791,58,48,0,499,320,794,56,45,88,646,1124,798,55,41,382,828,427,787,47,53,753,337,648,790,48,50,175,447,537,793,49,47,497,499,944,798,45,42,896,739,241,802,48,38,44,954,830,799,50,42,387,784,507,801,50,41,330,828,1159,808,43,34,289,1108,103,796,39,47,981,499,890,783,63,61,434,153,449,799,44,45,871,598,670,795,58,50,115,447,362,788,52,58,815,217,614,790,50,56,160,278,1497,801,39,45,286,598,1379,799,60,50,0,447,963,808,55,41,806,784,1086,798,56,52,0,393,287,803,56,47,620,499,1470,807,47,43,894,693,1341,808,53,43,295,693,572,811,58,40,181,871,1142,816,53,35,409,1071,740,802,51,50,62,447,326,809,58,46,708,549,624,810,70,45,697,598,526,814,47,41,163,828,192,798,59,58,698,217,1058,804,48,52,915,337,1435,799,54,58,759,217,778,808,54,49,319,447,460,824,56,33,72,1179,92,811,32,47,105,549,1303,814,53,44,216,646,1207,809,46,50,954,393,902,815,52,44,447,646,1282,812,48,48,762,447,714,813,49,47,371,499,400,798,47,63,759,85,1021,807,53,54,415,337,992,816,53,45,769,598,234,810,45,52,343,393,494,812,49,50,845,393,1178,811,38,52,237,393,1116,815,38,49,555,447,256,819,48,45,327,598,863,824,60,41,212,828,923,799,51,67,789,0,428,813,54,53,537,337,118,813,46,54,248,337,1384,823,49,44,538,646,849,812,49,56,212,278,1265,816,47,52,866,337,571,830,58,39,261,913,1359,816,49,55,594,278,754,824,51,49,375,447,168,812,47,62,194,153,1222,816,46,59,908,153,546,821,49,54,57,337,1484,824,51,52,184,393,1095,830,47,47,728,499,783,821,56,57,869,217,375,821,45,57,927,217,283,825,47,53,704,337,348,834,45,44,165,693,206,836,69,43,468,693,1330,821,51,59,380,217,1412,833,49,47,320,499,1453,835,68,45,146,646,1295,834,70,47,548,499,1178,842,58,41,962,784,662,824,67,60,718,153,1007,837,56,47,821,499,1233,834,65,51,668,393,815,837,57,48,859,447,1427,836,60,50,783,393,1356,851,44,35,271,1071,1037,835,55,54,0,337,145,824,49,66,130,85,106,851,65,39,498,913,49,848,73,43,819,693,918,846,43,46,817,549,600,844,63,49,428,447,410,835,54,60,787,153,306,838,48,57,0,278,686,834,60,62,56,153,448,841,53,55,954,278,634,842,65,55,700,278,889,835,52,63,705,85,1115,841,55,57,103,278,1139,850,61,48,657,447,728,840,52,59,54,217,0,845,52,56,406,278,1075,853,60,48,595,447,385,852,54,51,612,393,580,859,53,44,878,646,248,845,59,59,245,217,1250,846,63,58,496,217,361,858,43,46,964,549,784,843,63,62,864,85,1376,846,61,59,433,217,516,858,58,48,105,499,1172,861,48,45,0,646,752,844,56,67,904,0,1407,855,55,56,460,278,824,863,46,51,735,393,1006,857,50,59,956,153,1208,865,65,53,470,337,702,866,49,52,58,393,1099,874,59,45,636,598,219,855,43,65,370,85,187,854,51,67,962,0,901,863,65,58,631,217,676,867,53,55,645,278,482,869,60,53,593,337,1030,861,74,62,118,153,1286,855,60,69,564,0,333,866,52,59,0,217,145,872,53,54,296,337,1130,873,62,53,802,337,851,875,59,51,433,393,574,872,60,56,344,278,745,873,59,55,831,278,1413,877,62,51,548,393,942,886,56,42,537,739,613,876,79,56,263,278,100,872,55,64,415,85,1228,874,61,62,243,153,404,875,55,65,313,85,1362,888,64,52,277,393,982,892,60,49,493,447,444,885,73,64,472,85,1336,917,41,33,130,1179,892,892,54,60,662,153,680,892,84,62,929,85,348,894,77,61,583,153,1169,893,68,63,635,85,1116,895,72,61,306,153,1260,898,63,59,843,153,59,875,73,83,0,0,1407,893,69,65,242,85,524,899,72,59,306,217,16,893,59,66,181,85,962,907,62,54,351,337,1011,892,58,70,440,0,777,893,84,69,626,0,262,881,62,82,75,0,155,905,73,59,170,217,1230,907,68,58,561,217,1451,921,71,44,0,693,647,912,51,54,195,337,1052,903,69,66,0,85,848,906,62,70,500,0,598,900,57,77,204,0,1276,901,82,76,263,0,893,924,60,59,108,217,470,909,63,77,139,0,445,930,51,57,50,278,288,943,61,45,420,598,740,934,62,55,767,278,1399,924,60,67,842,0,707,932,54,63,808,85,1020,931,91,72,347,0,1327,937,57,66,71,85,993,945,54,62,0,153,784,963,57,46,0,598,1219,973,69,48,165,499,612,956,75,68,712,0,548,960,86,64,547,85,841,963,52,61,380,153,1358,963,82,61,499,153,1154,968,75,56,517,278,746,969,60,55,892,278,1093,972,73,52,109,393,484,977,45,47,0,549,910,980,51,44,736,646,1213,996,100,28,350,1377,536,999,39,25,119,1521]};var Gd={W:1536,H:1024,aw:1024,ah:324,h:[571,613,14,14,273,294,8,614,18,15,293,277,1195,614,19,17,300,240,981,619,17,13,452,294,468,619,15,15,948,259,1226,619,18,15,336,277,580,622,17,12,937,294,956,619,21,16,218,259,791,623,18,12,759,294,1405,626,15,12,973,294,147,625,19,15,927,259,1373,628,19,12,894,294,831,619,21,22,448,151,1417,621,18,20,937,175,1243,622,20,19,600,198,591,624,20,17,44,240,1159,620,17,22,556,151,797,624,19,18,235,220,136,628,20,14,311,294,484,624,20,19,863,198,1239,626,17,18,635,220,1212,627,23,17,168,240,1143,627,19,18,589,220,513,630,22,15,118,277,1008,631,27,15,383,277,1221,632,16,14,897,277,219,626,22,21,324,175,1435,631,22,16,897,240,20,636,18,11,0,310,1045,628,19,20,957,175,493,630,17,18,448,220,553,633,17,15,705,259,29,635,18,13,369,294,96,629,18,20,850,175,407,631,20,18,742,220,0,638,12,11,20,310,313,634,15,16,0,259,34,635,19,15,502,259,970,631,25,20,31,198,1153,632,19,19,718,198,1254,636,16,15,26,277,1194,636,19,15,63,277,41,636,18,15,273,277,584,637,16,14,728,277,961,625,20,27,648,41,103,629,21,23,276,126,957,633,17,19,739,198,1256,637,21,15,400,259,934,639,19,13,490,294,294,636,20,17,236,240,800,631,23,23,448,126,631,640,17,14,231,294,1046,636,20,19,644,198,944,639,20,16,987,240,1184,640,20,15,190,277,1175,641,19,14,662,277,517,641,20,14,706,277,1163,642,22,13,598,294,985,631,19,25,613,72,545,638,18,18,520,220,868,640,14,17,321,240,1083,642,14,15,257,277,302,633,20,25,705,72,1063,634,23,24,510,100,1262,643,16,15,982,259,1338,644,27,14,98,294,1352,636,19,23,637,126,872,641,18,18,62,220,308,644,22,15,423,259,274,645,19,14,990,277,1027,646,16,14,62,294,13,648,15,12,956,294,351,647,18,14,766,277,340,647,20,14,289,294,440,648,16,13,434,294,196,649,23,12,869,294,1116,636,19,26,335,72,325,639,25,23,658,126,1040,641,21,22,604,151,1384,643,23,22,423,151,879,644,22,21,29,175,74,652,17,13,622,294,317,648,21,18,540,220,389,650,19,16,17,259,770,649,22,18,146,220,1282,655,19,12,848,294,177,654,16,14,80,294,810,655,16,14,194,294,897,654,18,16,355,259,303,655,22,15,233,277,30,657,18,13,333,294,1087,649,24,22,501,151,889,655,20,16,827,240,1033,646,21,26,231,72,1414,647,30,25,917,72,709,653,18,19,580,198,745,655,24,17,0,240,1319,658,20,15,661,259,326,656,18,18,722,220,1363,660,23,15,843,259,916,655,20,21,364,175,627,661,19,15,212,277,37,659,18,18,702,220,1425,663,17,14,212,294,346,664,18,13,389,294,677,656,24,22,0,151,548,667,18,12,739,294,416,668,24,12,822,294,308,659,19,22,299,151,947,661,19,20,978,175,188,662,19,19,821,198,1476,667,23,14,786,277,1373,656,28,26,201,72,158,668,19,14,491,277,816,668,21,15,549,259,501,668,15,15,965,259,148,669,19,14,19,294,776,669,22,14,170,294,985,670,14,13,676,294,1406,668,23,16,594,240,1350,669,17,16,921,240,191,663,24,23,69,126,892,668,26,18,492,220,937,672,19,14,941,277,260,660,19,27,818,41,788,670,25,17,118,240,7,672,24,15,523,259,1371,664,19,24,565,100,198,669,22,19,120,198,208,670,21,18,331,220,185,671,24,18,563,220,439,675,17,14,811,277,0,676,17,14,605,277,1245,678,19,12,779,294,826,670,19,22,926,126,854,674,21,18,308,220,1114,675,21,17,145,240,283,677,15,16,308,259,672,669,28,25,949,72,902,671,25,23,214,126,952,672,24,23,326,126,254,674,25,21,922,151,243,678,24,17,337,240,849,678,18,17,363,240,1451,682,19,13,577,294,648,677,21,20,870,175,720,681,22,16,778,240,818,682,16,15,84,277,1280,681,20,17,258,240,275,680,23,19,466,198,265,682,24,17,987,220,939,684,27,15,473,259,513,683,18,17,415,240,599,685,21,15,868,259,958,678,27,23,185,126,112,687,17,14,643,277,1428,690,18,11,34,310,972,679,23,23,612,126,1330,684,25,18,119,220,557,686,23,16,642,240,1342,686,18,16,175,259,888,689,21,13,716,294,121,690,20,12,915,294,1011,682,22,22,320,151,1212,682,24,22,397,151,1038,685,33,19,524,198,932,685,21,19,666,198,237,688,24,18,792,220,1392,691,20,15,683,259,0,693,15,14,153,294,391,682,26,27,670,41,934,688,14,21,348,175,185,696,20,13,555,294,1076,697,20,12,800,294,1008,685,24,25,753,72,332,695,34,15,891,259,735,695,25,15,356,277,878,687,22,24,461,100,1020,689,27,22,869,126,993,690,25,21,386,175,979,685,25,28,158,41,776,699,31,14,526,277,868,700,24,14,127,294,706,690,21,27,918,41,1183,693,21,24,671,100,1056,698,16,20,893,175,1260,703,24,15,447,259,1237,705,17,13,657,294,1279,688,26,31,541,0,1037,705,22,14,559,277,1252,704,23,16,262,259,637,698,26,23,533,126,162,702,19,19,559,198,1524,707,12,14,512,277,149,700,28,24,126,100,1243,709,24,15,0,277,320,699,26,26,277,72,211,707,22,19,797,198,628,704,28,24,535,100,197,712,28,16,325,259,926,715,17,14,624,277,1174,717,18,14,746,277,739,718,17,14,878,277,1076,718,27,16,540,240,1272,719,25,15,634,259,1316,720,21,14,683,277,1418,721,20,14,40,294,958,719,22,17,937,220,175,720,20,16,38,259,729,715,24,22,947,126,403,721,18,16,155,259,410,722,21,16,463,240,515,722,26,16,512,240,556,719,27,20,413,175,1107,722,18,17,280,240,785,723,17,16,968,240,259,728,16,12,990,294,1093,719,26,22,898,126,618,714,30,28,306,41,708,726,21,16,195,259,697,727,24,15,608,259,862,728,25,14,437,277,765,725,17,18,683,220,1221,730,23,13,409,294,989,717,22,27,894,41,70,716,22,30,794,0,1343,725,17,21,270,175,1462,728,23,18,610,220,78,716,26,31,513,0,420,728,31,19,491,198,818,725,21,23,561,126,1012,728,27,20,707,175,1007,731,15,17,193,240,589,732,19,16,287,259,527,728,21,21,247,175,126,731,27,18,654,220,533,731,28,19,273,198,0,732,31,18,354,220,473,734,19,16,241,259,1351,735,18,15,751,259,116,729,23,22,750,126,1473,736,26,16,940,240,108,715,23,39,0,0,549,730,25,25,979,72,499,736,19,19,842,198,802,738,22,17,66,240,275,740,14,15,102,277,1361,736,34,22,26,151,101,738,29,20,0,198,907,740,35,18,82,220,504,741,23,17,849,220,513,744,21,14,830,277,1223,731,26,28,185,41,1522,746,14,13,353,294,835,746,14,13,641,294,642,744,24,16,486,240,427,747,20,14,583,277,76,735,26,27,839,41,1036,743,23,19,441,198,1154,748,23,14,412,277,1022,737,22,26,356,72,623,745,29,18,387,220,601,748,22,15,166,277,32,740,20,25,862,72,336,745,24,21,869,151,1212,745,27,21,982,151,1260,750,20,16,86,259,1112,750,23,16,375,259,144,752,21,14,250,294,862,750,26,17,90,240,1297,751,23,16,569,240,1028,745,29,23,841,100,332,753,22,15,819,259,1202,744,22,25,838,72,132,752,29,18,936,198,574,752,26,19,92,198,1225,753,23,18,467,220,460,754,26,17,874,220,1392,747,32,25,579,72,1234,756,21,16,108,259,174,751,18,22,217,151,1263,753,31,21,722,151,234,753,33,21,289,175,376,760,25,14,464,277,729,754,30,22,775,126,670,761,22,15,142,277,1121,750,24,27,536,41,292,753,29,24,219,100,973,761,24,16,60,259,588,750,24,28,338,41,65,753,24,25,727,72,30,756,27,22,807,126,964,760,27,18,279,220,674,761,24,17,961,220,949,761,26,17,435,240,216,761,29,18,31,220,75,754,30,26,169,72,858,756,23,24,485,100,44,758,31,22,836,126,936,760,25,20,499,175,1425,762,34,18,199,220,1024,753,40,29,849,0,1327,758,29,24,250,100,631,766,25,16,694,240,583,759,25,24,281,100,1063,759,34,24,308,100,778,764,31,19,240,198,1508,770,22,13,692,294,1208,753,20,31,569,0,1512,771,23,13,511,294,188,763,22,22,275,151,1048,766,32,19,303,198,1322,760,22,26,380,72,1214,763,26,24,344,100,261,769,22,18,912,198,768,769,26,18,967,198,176,756,26,32,426,0,281,767,28,22,973,126,1195,774,25,15,724,259,65,772,27,18,995,198,1111,762,30,29,920,0,536,769,27,22,527,151,815,773,29,18,0,220,1312,773,29,19,382,198,1084,758,30,35,263,0,1261,761,19,32,454,0,1346,771,30,22,365,151,1096,764,31,30,591,0,56,770,24,24,615,100,1225,773,27,21,105,175,348,781,17,14,0,294,44,769,15,27,801,41,621,779,16,17,26,240,0,762,23,35,238,0,827,775,19,22,344,151,1093,780,43,19,337,198,292,767,31,34,295,0,1027,785,21,16,874,240,580,787,24,14,915,277,332,782,26,20,679,175,413,775,38,28,245,41,1271,776,32,27,614,41,403,789,25,15,771,259,1261,778,27,27,562,41,1286,781,28,24,641,100,1032,784,31,21,949,151,636,791,23,14,853,277,784,773,21,33,371,0,891,793,17,13,471,294,1440,770,21,37,73,0,542,782,26,25,677,72,921,784,26,23,905,100,534,779,27,29,891,0,1241,780,19,28,285,41,680,785,23,23,352,126,934,788,18,21,53,175,1272,784,31,29,0,41,733,793,22,20,826,175,698,792,38,22,177,151,286,779,30,36,96,0,685,792,30,23,153,126,770,796,27,19,689,198,1232,797,27,18,170,220,55,800,34,15,572,259,443,802,26,14,962,277,1474,791,26,26,404,72,150,798,24,20,911,175,132,800,28,18,418,220,17,789,23,30,730,0,637,804,23,16,802,240,721,793,34,28,122,41,673,797,27,24,586,100,620,804,33,17,902,220,1e3,805,22,16,131,259,303,806,21,16,619,240,1496,796,25,27,867,41,1448,797,38,27,464,41,269,809,19,15,798,259,1440,798,30,27,504,41,993,804,22,21,845,151,398,808,24,17,210,240,603,802,28,24,0,100,1400,800,21,27,591,41,945,808,29,19,144,198,205,805,31,23,872,100,1505,809,30,19,175,198,1313,811,30,17,383,240,1291,792,25,37,46,0,1187,808,30,21,755,151,495,813,25,16,667,240,385,806,26,24,98,100,1441,806,23,24,403,100,356,814,25,16,751,240,1296,807,31,24,428,100,1450,807,29,24,780,100,586,817,17,15,44,277,30,805,25,28,364,41,812,809,30,24,156,100,826,814,21,20,803,175,1332,814,25,22,62,151,439,820,28,16,721,240,874,818,20,19,622,198,1274,818,37,19,758,198,1147,811,36,27,698,41,878,819,28,20,469,175,282,820,31,19,207,198,612,817,33,23,241,126,1091,819,32,21,627,151,63,819,22,21,661,151,106,820,26,20,587,175,70,820,34,20,736,175,1495,811,32,30,653,0,979,813,27,30,624,0,1050,819,29,24,372,100,95,823,29,20,648,175,1015,821,43,23,933,100,0,820,23,25,813,72,527,822,31,24,30,100,746,820,23,27,776,41,1221,823,31,25,546,72,680,825,32,23,0,126,457,826,19,22,130,151,1173,828,31,20,615,175,10,823,35,26,65,72,542,823,19,26,457,72,1348,824,31,25,884,72,466,833,23,16,849,240,784,824,32,26,102,72,910,828,28,23,95,126,245,826,26,29,952,0,1069,820,27,36,171,0,757,830,38,26,984,41,1362,835,35,21,685,151,1278,843,17,13,536,294,1320,837,24,20,561,175,261,835,26,23,584,126,745,833,31,26,136,72,1080,834,23,26,432,72,321,837,26,23,125,126,304,838,33,24,63,100,1466,840,24,22,151,151,725,844,33,21,810,151,853,845,36,22,237,151,1066,847,29,20,772,175,221,837,30,33,394,0,43,849,25,21,895,151,123,849,25,23,299,126,30,852,25,20,442,175,107,850,28,23,811,100,639,855,21,18,256,220,1452,858,29,17,818,220,1413,860,33,20,526,175,573,854,37,27,391,41,448,857,30,25,514,72,723,862,21,21,787,151,593,858,31,26,32,72,1323,859,30,26,0,72,438,857,29,29,818,0,1334,866,30,21,73,175,1219,866,33,23,34,126,829,867,41,25,634,72,1267,868,21,26,254,72,1272,872,30,22,685,126,856,872,31,22,717,126,410,859,41,36,128,0,1019,867,30,28,213,41,175,877,26,19,413,198,1107,877,27,21,0,175,150,885,21,15,313,277,627,881,26,21,219,175,956,868,36,35,200,0,482,880,29,23,978,100,631,880,29,24,188,100,464,882,39,22,89,151,162,878,32,27,430,41,563,884,30,21,158,175,758,885,22,21,134,175,962,884,34,23,377,126,748,886,28,22,471,151,794,894,27,21,190,175,683,903,25,19,885,198,0,886,19,38,25,0,997,903,31,29,89,41,173,909,33,23,498,126,981,910,33,23,413,126,50,907,41,27,941,41,277,909,34,26,478,72,631,905,36,32,475,0,270,915,23,23,473,126,1228,910,37,30,755,0,283,917,45,24,733,100,426,917,38,27,736,41,246,922,37,24,694,100,554,925,32,25,779,72,601,917,41,34,328,0,1359,932,32,20,58,198,220,924,41,30,687,0,696,927,33,29,980,0,323,953,27,22,575,151,1026,947,54,29,33,41,859,976,28,26,305,72,164,990,26,18,764,220]};var Hd={W:1536,H:1024,aw:1024,ah:864,h:[1466,0,59,22,434,830,1229,0,49,26,336,830,1499,0,37,27,218,830,1250,0,77,27,257,830,1395,0,36,31,691,791,215,0,58,31,729,791,1191,0,57,33,480,791,1455,4,43,31,887,791,1417,0,44,40,230,749,1472,0,59,41,506,704,204,0,49,43,778,657,1284,0,49,47,169,560,299,16,36,34,442,791,1305,0,63,54,411,346,1513,14,23,40,106,749,211,24,34,30,0,830,1227,3,52,54,514,346,1174,0,47,61,437,163,1358,7,64,55,534,288,1191,13,52,49,827,456,1406,23,59,40,45,749,1438,15,47,53,780,346,295,22,42,47,220,560,1211,30,52,41,720,704,243,26,27,48,877,509,1472,14,50,61,486,163,1278,22,63,54,128,346,1389,37,55,40,908,704,1421,41,50,39,276,749,1179,34,41,47,517,560,382,45,70,45,657,609,248,46,49,44,406,657,1232,42,50,52,228,402,1423,66,54,28,82,830,1304,39,64,56,51,288,1195,54,54,41,664,704,275,37,45,60,538,163,1159,57,59,52,449,402,1455,58,57,55,817,288,263,64,65,49,760,456,1244,69,54,45,280,609,391,67,75,49,127,509,1272,52,61,65,437,93,355,68,60,50,309,456,1142,65,50,55,765,288,1420,84,36,36,216,791,108,68,44,53,926,346,1185,79,58,45,498,609,1312,80,55,45,387,609,1160,86,56,40,172,749,1392,61,45,66,277,93,1367,41,51,91,0,0,1244,93,64,42,284,704,126,114,45,26,387,830,91,81,58,60,679,163,1103,91,49,51,841,402,1209,87,49,56,0,288,1293,87,47,57,549,227,49,76,72,69,688,0,1491,83,45,62,60,163,378,94,47,51,620,402,1320,95,55,50,150,456,1340,75,63,72,394,0,1179,95,54,53,620,346,351,96,51,52,0,402,323,105,53,44,630,657,1058,95,59,58,488,227,56,111,63,43,48,704,1113,112,58,42,159,704,1404,99,73,59,268,227,1240,113,51,45,85,609,415,117,62,48,724,509,1147,110,52,56,766,227,372,121,51,45,180,609,298,122,46,46,972,560,1189,119,53,50,371,456,1037,125,54,45,182,657,107,127,44,43,879,657,1083,128,44,43,974,657,1263,103,62,71,509,0,1112,125,58,49,0,509,1213,121,60,59,0,227,1296,119,58,62,0,163,396,119,47,63,881,93,1448,127,60,55,472,288,85,127,46,56,264,288,1164,137,50,48,672,509,423,142,46,44,358,657,126,131,54,56,117,288,1248,134,68,59,907,163,463,145,50,51,789,402,440,147,45,50,103,456,1023,151,52,46,862,560,308,155,49,44,727,657,1100,160,56,39,328,749,1488,135,48,66,324,93,1059,151,58,51,940,402,1132,150,50,53,676,346,1482,158,54,48,433,509,1170,163,58,48,538,509,457,166,45,45,233,609,1243,162,64,57,700,227,1452,172,51,47,264,560,1411,145,74,75,195,0,1145,183,46,40,860,704,1175,180,48,44,522,657,280,172,58,53,829,346,1116,180,40,46,820,560,1094,171,49,60,739,163,463,188,52,45,444,609,1069,177,41,60,585,163,1465,183,61,54,348,346,322,183,44,56,820,227,1029,174,61,66,374,93,1298,174,78,67,197,93,1123,196,49,45,336,609,226,197,29,46,0,609,386,199,40,44,685,657,989,191,61,54,193,346,1155,198,46,51,892,402,292,196,50,54,876,288,460,213,36,38,620,749,342,201,54,54,0,346,359,218,54,42,399,704,484,214,44,48,269,509,498,214,65,49,60,509,225,225,41,39,577,749,295,220,64,45,932,609,963,219,62,47,105,560,239,220,54,46,916,560,271,216,46,51,669,402,459,235,45,35,395,791,495,240,35,32,593,791,261,245,41,31,789,791,368,246,52,33,539,791,1e3,228,58,52,53,402,944,233,55,57,598,227,1329,224,58,67,137,93,0,221,50,71,573,0,930,231,51,62,107,163,1368,230,36,64,723,93,1459,224,67,72,325,0,1255,242,53,59,124,227,973,256,59,50,42,456,1285,270,57,37,0,791,1018,265,38,49,946,456,1486,265,46,50,592,456,1392,274,47,43,925,657,1262,279,46,38,713,749,915,262,49,60,628,163,1371,285,51,37,59,791,1243,293,44,29,36,830,1419,278,39,45,792,609,991,282,56,44,300,657,573,286,38,48,837,509,0,267,78,68,0,93,951,282,50,53,568,346,61,281,44,55,372,288,492,299,46,37,916,749,1348,292,61,45,729,609,601,288,61,52,113,402,1475,286,55,55,600,288,332,295,51,49,640,456,1427,301,48,43,829,657,992,303,49,41,567,704,71,306,43,39,532,749,524,317,38,28,178,830,1020,299,72,48,598,509,1174,303,49,45,58,657,1397,294,56,55,707,288,900,291,31,59,179,227,920,303,44,54,302,346,966,303,43,57,655,227,0,308,35,53,889,346,1094,312,63,49,881,456,561,316,40,45,558,609,507,313,47,51,571,402,1159,329,34,35,254,791,1458,304,47,61,388,163,1431,322,55,45,600,609,532,328,40,39,490,749,1401,331,60,38,816,749,939,322,47,48,489,509,375,322,72,50,482,456,1121,326,49,47,0,560,852,342,53,31,832,791,316,329,68,48,315,509,884,333,50,45,833,609,588,331,40,51,0,456,564,335,46,48,385,509,984,325,54,59,212,227,974,343,44,42,113,704,1126,346,56,39,432,749,920,331,52,55,418,288,361,320,52,73,271,0,16,338,57,56,866,227,895,353,56,44,572,657,946,352,48,50,207,456,165,339,73,64,761,93,854,355,58,52,389,402,44,340,61,70,625,0,552,360,34,50,556,456,1110,348,43,63,836,93,1430,340,48,72,459,0,397,360,58,54,928,288,981,368,50,47,422,560,209,376,47,42,350,704,633,372,46,47,560,560,330,352,49,68,952,0,67,378,63,42,219,704,923,363,51,59,790,163,520,368,58,55,312,288,952,380,46,43,0,704,169,380,53,52,280,402,1244,387,71,45,109,657,1107,380,36,54,476,346,206,397,53,38,761,749,546,388,59,51,510,402,903,389,50,50,257,456,863,385,48,55,657,288,822,368,67,76,126,0,1291,399,49,47,371,560,999,411,61,36,153,791,121,386,40,64,681,93,236,407,56,45,0,657,0,392,26,61,309,163,95,409,53,46,608,560,1079,415,43,40,0,749,1104,402,44,54,256,346,170,399,53,62,206,163,139,401,57,65,500,93,1275,420,47,48,788,509,225,431,49,37,964,749,1189,411,67,58,419,227,75,417,50,52,176,402,676,402,58,68,822,0,980,423,55,47,962,509,517,440,67,30,932,791,1306,407,64,64,615,93,1408,404,68,68,882,0,202,414,46,62,261,163,951,426,54,50,426,456,572,439,39,37,112,791,874,399,71,79,53,0,912,434,57,46,761,560,121,435,52,47,51,560,92,439,52,46,31,609,976,440,45,45,885,609,808,427,62,59,843,163,706,429,54,65,559,93,264,438,35,56,227,288,131,455,53,40,965,704,1184,433,55,67,80,93,111,460,44,41,618,704,777,440,44,62,160,163,284,446,72,56,925,227,161,456,63,49,204,509,841,445,49,61,337,163,868,455,52,52,335,402,1244,452,74,58,343,227,929,463,41,47,474,560,261,468,49,42,455,704,800,475,44,39,386,749,823,470,50,46,709,560,220,449,58,68,762,0,708,472,52,47,317,560,999,486,47,35,346,791,60,468,70,54,56,346,13,487,36,38,878,749,1043,486,40,41,774,704,150,489,53,38,658,749,1157,469,60,59,62,227,780,488,39,40,131,749,36,484,54,48,906,509,1020,487,44,46,663,560,948,489,60,45,238,657,128,499,54,35,290,791,908,472,51,63,930,93,881,505,59,32,630,791,727,482,52,56,173,288,841,490,65,49,693,456,171,489,70,51,717,402,801,497,63,44,457,657,93,491,50,53,728,346,792,516,38,28,138,830,151,505,42,41,816,704,766,503,40,45,138,609]};var Mt=i=>document.querySelector(i),je=document.documentElement,m2=matchMedia("(prefers-reduced-motion: reduce)"),Yt=Mt("#view"),Wt=Mt("#run"),fh=[...document.querySelectorAll(".say")],Xt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ye=(i,e,t)=>(t=Xt((t-i)/(e-i)),t*t*(3-2*t)),qe=(i,e,t)=>i+(e-i)*t,Nn=[395,452],dr=1536,g2=1024,ph=lt?`#define PHONE
`:"",Ds=ph+"precision highp float;varying vec2 v;",jd="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Rl="float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.03+7.)*.3+vn(p*4.1+3.)*.2;}"+(lt?`
float smk(vec2 s,float hi,float w0,float w1,float bend,float t){float u=s.y/hi;if(u<-.02||u>1.)return 0.;float a=clamp(u,0.,1.),mid=bend*a*a+w1*.55*a*(sin(a*7.-t*.9)*.5+(vn(vec2(a*4.-t*.42,3.))-.5)*1.5),w=mix(w0,w1,pow(a,.75)),x=(s.x-mid)/w;if(abs(x)>2.4)return 0.;
vec2 q=vec2(x*.85,a*6.5-t*.62);vec2 k=vec2(vn(q*1.3+vec2(0.,t*.12)),vn(q*1.3+7.));float n=vn(q*1.5+k*2.4)*.55+vn(q*3.4+k*3.1+4.)*.30+vn(q*7.5+k*2.)*.15;
float edge=exp(-x*x*(1.15-.35*a)),d=smoothstep(.30,.74,n*.62+edge*.42)*edge;return d*smoothstep(-.015,.05,u)*pow(1.-a,.85);}`:""),Qd=lt?`
#define TAPS 10
#define SOFT 3.6
`:`
#define TAPS 26
#define SOFT 2.6
`,x2=Ds+Rl+Qd+`uniform sampler2D A;uniform vec4 win;uniform float t,blur,lift;uniform vec2 ptr;
void main(){vec2 p=vec2(win.x+v.x*win.z,win.y+(1.-v.y)*win.w);float near=smoothstep(.25,1.,p.x)*.7+smoothstep(.7,1.,p.y)*.5;p-=ptr*(.003+.008*near);
float calm=1.-blur*.9;float shore=.700+max(0.,p.x-.33)*.345,w=calm*smoothstep(shore,shore+.03,p.y),far=clamp((p.y-.69)/.31,.02,1.);
p.x+=w*(sin(p.y*230./(.35+far)+t*1.1+vn(p*vec2(14.,60.))*5.)*.0011+(vn(vec2(p.x*22.,p.y*120.-t*.55))-.5)*.0045)*far;p.y+=w*(vn(vec2(p.x*30.+t*.3,p.y*90.))-.5)*.0022*far;
vec2 q=(p-vec2(.128,.722))/vec2(.115,.05);p.y+=exp(-dot(q,q))*sin(t*.8)*.0013;
vec2 s=p-vec2(.150,.690);float up=clamp(-s.y/.16,0.,1.),col=exp(-pow((s.x-up*.055)/(.018+up*.05),2.))*smoothstep(0.,.05,-s.y)*smoothstep(.24,.1,-s.y);if(col>.002)p+=vec2(fb(vec2(p.x*34.,p.y*22.+t*.35))-.5,fb(vec2(p.x*28.+4.,p.y*20.+t*.3))-.5)*.016*col;
vec3 c;if(blur<.02)c=texture2D(A,vec2(p.x,1.-p.y)).rgb;else{c=vec3(0);float n=0.;for(int i=0;i<TAPS;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/float(TAPS));c+=texture2D(A,vec2(p.x+cos(a)*r*blur*.030,1.-p.y+sin(a)*r*blur*.045),blur*SOFT).rgb;n+=1.;}c/=n;}

#ifdef PHONE
float smoke=blur<.95?smk(vec2(s.x,-s.y)*vec2(1.5,1.),.25,.011,.060,.055,t)*(1.-blur):0.;c=mix(c,vec3(.93,.945,.94),clamp(smoke*1.05,0.,.86));
#else
float smoke=col*(fb(vec2((p.x-up*.05)*46.,p.y*30.+t*.42))-.32)*1.1*(1.-blur);c=mix(c,vec3(.80,.83,.84),clamp(smoke,0.,.42));
#endif

float mist=fb(vec2(p.x*3.-t*.02,p.y*6.))*smoothstep(.30,.0,abs(p.y-.68))*(1.-near*.6);c=mix(c,vec3(.80,.82,.79),mist*.22);
c=mix(c,vec3(.885,.880,.800),lift);gl_FragColor=vec4(c,1.);}`,_2=Ds+Rl+`uniform sampler2D A;uniform float t,blur;uniform vec3 gap[3],walk;
vec4 wax(vec4 c,vec2 p,vec2 b,vec2 o,float k){float a=k*smoothstep(1.,.74,length((p-b)/vec2(36.,33.)));return a>.001?mix(c,texture2D(A,vec2((p.x+o.x)/1536.,1.-(p.y+o.y)/1024.)),a):c;}
void main(){vec2 p=vec2(v.x*1536.,(1.-v.y)*1024.);float top=mix(192.,300.,(p.x-676.)/810.),m=smoothstep(655.,700.,p.x)*smoothstep(top,top+22.,p.y);
vec2 g=vec2(p.x/36.,p.y/42.);g.x+=.5*mod(floor(g.y),2.);vec2 id=floor(g),f=fract(g)-.5;float e=smoothstep(.5,.12,max(abs(f.x),abs(f.y))),a=h1(id)*6.283,k=.6+h1(id+9.)*1.6,busy=smoothstep(.55,.9,vn(id*.23+t*.22));
float open=0.,deep=0.,near=0.;for(int j=0;j<3;j++){float R=gap[j].z;if(R<1.)continue;float D=distance(p,gap[j].xy);near=max(near,smoothstep(R+130.,R,D));if(D>R+60.)continue;
/* open where no bee that stayed covers this pixel: the rim is made of round bodies */vec2 q=p/vec2(29.,40.),i=floor(q);float cover=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 n=i+vec2(x,y),z=(n+.5+(vec2(h1(n),h1(n+4.))-.5)*.8)*vec2(29.,40.);float far=distance(z,gap[j].xy)+(h1(n+2.)-.5)*46.,tl=(h1(n+6.)-.5)*.9;vec2 w=p-z;w=vec2(w.x*cos(tl)+w.y*sin(tl),w.y*cos(tl)-w.x*sin(tl));cover=max(cover,smoothstep(R-6.,R+6.,far)*smoothstep(1.,.86,length(w/vec2(21.,30.))));}
float o=(1.-cover)*smoothstep(R+16.,R-4.,D);open=max(open,o);deep=max(deep,smoothstep(R+10.,R-58.,D+(vn(p*.05)-.5)*30.)*mix(1.,.55,smoothstep(.0,.5,cover)));}
vec2 d=vec2(sin(t*k*2.+a),cos(t*k*1.7+a*2.))*e*(.7+1.9*max(busy,near));
vec4 c=texture2D(A,vec2((p.x+d.x*m)/1536.,1.-(p.y+d.y*m)/1024.),blur);
c=wax(wax(wax(c,p,vec2(316.,235.),vec2(-9.,78.),walk.x),p,vec2(246.,350.),vec2(32.,-67.),walk.y),p,vec2(585.,334.),vec2(-92.,-2.),walk.z);
if(open>.001){vec2 z=(p-vec2(700.,300.))/vec2(210.,128.);z=abs(mod(z,2.)-1.);vec3 w=texture2D(A,vec2((338.+z.x*210.)/1536.,1.-(222.+z.y*128.)/1024.)).rgb;float l=dot(w,vec3(.4,.5,.1));w=mix(vec3(l)*vec3(1.05,.72,.40),w,.55)*mix(.30,.92,deep)*(.86+.28*vn(p*.02));c.rgb=mix(c.rgb,w,open*m*c.a);}
gl_FragColor=vec4(c.rgb*c.a,c.a);}`,v2=Ds+Rl+Qd+`uniform sampler2D A;uniform vec4 win,sc;uniform vec2 sm;uniform float t,blur,op,hor,tree,shade;
void main(){vec2 p0=vec2(win.x+v.x*win.z,win.y+(1.-v.y)*win.w);float calm=1.-blur*.8;
vec2 z=p0-sm;float up=clamp(-z.y/.13,0.,1.),col=exp(-pow((z.x-up*.03)/(.008+up*.034),2.))*smoothstep(0.,.03,-z.y)*smoothstep(.17,.06,-z.y)*step(.001,sm.x);
vec3 c;if(blur<.02)c=textureLod(A,v,0.).rgb;else{c=vec3(0);for(int i=0;i<TAPS;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/float(TAPS));c+=textureLod(A,clamp(v+vec2(cos(a)*.030/win.z,sin(a)*.045/win.w)*r*blur,.002,.998),blur*(SOFT+1.)).rgb;}c/=float(TAPS);}
c*=1.-shade*.36*smoothstep(1.,.2,length((v-sc.xy)/sc.zw));

#ifdef PHONE
if(sm.x>.001)c=mix(c,vec3(.93,.93,.91),clamp(smk(vec2(z.x,-z.y)*vec2(1.5,1.),.20,.007,.046,.040,t)*calm,0.,.72));
#else
c=mix(c,vec3(.86,.87,.85),clamp(col*(fb(vec2((p0.x-up*.03)*70.,p0.y*46.+t*.5))-.30)*1.1*calm,0.,.45));
#endif

c=mix(c,mix(vec3(.93,.90,.84),c*1.25,.4),fb(vec2(p0.x*3.-t*.03,p0.y*7.))*smoothstep(.13,.0,abs(p0.y-hor+.02))*.20*calm);gl_FragColor=vec4(c,1.)*op;}`,ef=Ds+"uniform sampler2D A;uniform vec4 cell;uniform float blur,dim,op;void main(){vec2 q=cell.xy+v*cell.zw;vec4 c=vec4(0.);if(blur<.3)c=texture2D(A,q)*step(cell.z,.9)*step(.012,min(min(v.x,v.y),min(1.-v.x,1.-v.y)))+texture2D(A,q)*step(.9,cell.z);else{for(int i=0;i<10;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/10.);vec2 z=v+vec2(cos(a),sin(a))*r*blur*.030;vec4 s=texture2D(A,cell.xy+clamp(z,.02,.98)*cell.zw,blur)*step(.02,min(min(z.x,z.y),min(1.-z.x,1.-z.y)));c+=vec4(s.rgb*s.a,s.a);}c/=10.;gl_FragColor=vec4(c.rgb*dim,c.a)*op;return;}gl_FragColor=vec4(c.rgb*c.a*dim,c.a)*op;}",y2=ph+(lt?`#define TAPER (1.+1.15*exp(-s/(70.*k))-.20*smoothstep(0.,.8,s/L)*(1.-land*.6))
`:`#define TAPER 1.
`)+`uniform float L,R,r0,flare,t,k,s0,land,cut,off[40],hs,so,fd,fl;uniform vec2 at,grab;varying vec3 n;varying float s,rr,foot;
float bead(float s){float w=s+so;
#ifdef PHONE
return 1.+(.17*sin(w*.019/k-t*1.9)+.10*sin(w*.0083/k-t*1.0+1.7)+.05*sin(w*.041/k-t*2.6))*smoothstep(20.*k,200.*k,s);
#endif
return 1.+(.10*sin(w*.021/k-t*1.5)+.07*sin(w*.009/k-t*.85+1.7)+.05*sin(w*.043/k-t*2.3))*smoothstep(20.*k,160.*k,s);}
/* the hand pulls the thread aside: a smooth curve through forty points down the screen */
float strand(float y){float j=clamp((y+.12*hs)/(1.24*hs)*39.,1.,37.999);int i=int(j);float f=fract(j),a=off[i-1],b=off[i],c=off[i+1],d=off[i+2];return b+.5*f*(c-a+f*(2.*a-5.*b+4.*c-d+f*(3.*(b-c)+d-a)));}
float prof(float s){float e=L-s,h=min(17.*k,L*.42),th=r0*bead(s)*TAPER,g=e<R?sqrt(max(0.,1.-(1.-e/R)*(1.-e/R))):exp(-pow((e-R)/(1.55*R),1.6));float body=e<R?R*g:th+(max(R,th)-th)*g;body=mix(body,th+land*7.*k*exp(-e/(6.*k)),land);return body+flare*exp(-s/h)*smoothstep(0.,R*.8,e);}
void main(){float a=position.x*6.2831853,q=position.y;/* more rings near the drop and near the wax */float w=q*q*(3.-2.*q);s=s0+(L-s0)*mix(q,w,.55);float d=.35*k,r=prof(s)*mix(1.,sqrt(smoothstep(0.,110.*k,s-cut)),step(.5,cut)),r1=(prof(min(L,s+d))-prof(max(0.,s-d)))/(min(L,s+d)-max(0.,s-d)),bend=(sin((s+so)*.0032/k+t*.5)*2.2+sin((s+so)*.0071/k-t*.33)*1.1)*k*smoothstep(0.,fd*k,s);float ys=s-at.y,pin=fl*smoothstep(0.,120.*k,s)*mix(1.,smoothstep(0.,110.*k,L-s),land);bend+=strand(ys)*pin;r*=1.+fl*.75*grab.y*exp(-pow((ys-grab.x)/(17.*k),2.))-fl*.22*min(1.,abs(strand(ys+9.)-strand(ys-9.))/18.);
rr=r;foot=mix(1.,smoothstep(0.,9.*k,L-s),land)*mix(1.,smoothstep(0.,6.*k,s-cut),step(.5,cut));n=normalize(vec3(cos(a),r1,sin(a)));vec3 P=vec3(at.x+bend+cos(a)*r,at.y-s,sin(a)*r);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,M2=ph+`precision highp float;varying vec3 n;varying float s,rr,foot;uniform sampler2D B;uniform vec2 res;uniform float k,t,turn,wx;uniform vec3 abA,abB;
void main(){vec3 N=normalize(n);if(N.z<0.)discard;vec2 px=gl_FragCoord.xy;float dpr=res.x;vec2 size=vec2(textureSize(B,0));
/* a round clear body turns the picture behind it over */
vec2 off=-N.xy*(rr*2.3+16.*k)*dpr;vec3 back=vec3(0.);for(int i=0;i<4;i++){float j=float(i)-1.5;back+=textureLod(B,(px+off*(1.+j*.10)+vec2(j*2.,0.)*dpr)/size,2.4).rgb;}back*=.25;
float deep=clamp(rr*N.z/(15.*k),0.,1.35);
#ifdef PHONE
deep=.42+deep*.95;
#endif
float wax=wx*(1.-smoothstep(4.*k,30.*k,s));back=mix(back,vec3(.98,.95,.82),mix(.36,.80,wax));vec3 ab=mix(abA,abB,smoothstep(turn-26.*k,turn+46.*k,s)),lit=min(vec3(1.),exp(-(ab-vec3(.03,.50,2.5))*.75))*mix(.55,1.,smoothstep(.2,.5,ab.g));vec3 c=back*exp(-ab*(.34+deep*mix(1.02,.60,wax)));
/* low sun behind it: light gathers on the side away from the sun and low in the drop */
float rim=pow(1.-N.z,1.3),gather=pow(clamp(dot(normalize(N.xy+1e-4),normalize(vec2(.62,-.78)))*.5+.5,0.,1.),3.)*(1.-N.z)*(.4+deep);c+=vec3(1.,.56,.08)*lit*gather*.75;c+=vec3(.95,.50,.06)*lit*pow(N.z,2.)*.10*(.5+deep);

#ifdef PHONE
c*=mix(vec3(.42,.20,.06),vec3(1.),smoothstep(.0,.62,N.z+.18*N.x));
#else
c*=mix(vec3(.66,.48,.30),vec3(1.),smoothstep(.0,.78,N.z));
#endif

vec3 H=normalize(vec3(-.52,.50,.72)+vec3(0.,0.,1.));float sp=pow(max(dot(N,H),0.),mix(26.,150.,smoothstep(3.,9.,rr*dpr)))*mix(.55,1.15,smoothstep(3.,9.,rr*dpr))+pow(max(dot(N,normalize(vec3(-.95,.25,.75))),0.),26.)*.32+pow(max(dot(N,normalize(vec3(.9,-.1,.55))),0.),34.)*.20;
#ifdef PHONE
sp=pow(max(dot(N,H),0.),mix(40.,170.,smoothstep(5.,16.,rr*dpr)))*mix(.62,1.1,smoothstep(5.,16.,rr*dpr))*(.72+.28*sin(s*.021/k-t*1.9));
{float run=smoothstep(.10,.95,.5+.5*sin(s*.0175/k-t*1.9+.8)),side=1.-abs(N.y);float big=smoothstep(9.,22.,rr*dpr);sp+=exp(-pow((N.x+mix(.42,.52,big))/mix(.15,.085,big),2.))*side*mix(.20+.62*run,.50+.22*run,big);c+=vec3(1.,.64,.12)*lit*exp(-pow((N.x-.40)/.26,2.))*side*(.16+.18*run);c*=1.-.30*exp(-pow((N.x+.02)/.24,2.))*side*(1.-run*.5)*(1.-big);}
#endif
c+=vec3(1.,.97,.88)*sp;

#ifndef PHONE
float wet=smoothstep(.10,.03,abs(N.x+.50))*(1.-abs(N.y))*(.62+.38*sin(s*.034/k-t*.8))*(1.-wax);c+=vec3(1.,.95,.80)*wet*.42;float glow=smoothstep(.24,.05,abs(N.x-.42))*(1.-abs(N.y)*.7);c+=vec3(1.,.66,.14)*lit*glow*.20;
#endif

float a=foot*smoothstep(0.,9.*k,s)*smoothstep(.0,max(.34,sqrt(max(0.,1.-pow(max(0.,1.-1.5/(rr*dpr)),2.)))),N.z);gl_FragColor=vec4(c*a,a);}`,De=1,we=1,Ye=!1,hr=1,Ae=0,dt,ei,Mn,mi,ur,pt={},Tt={},Cl=[],oa=[],tf=0,rh=0,nf=!0,Tl=!0,yn={x:0,y:0,gx:0,gy:0},ah=1,sa=0,mh=0,ni=.86,Sn=1+ni*3-.04,Qn=1.75,ti=Sn+Qn+.06,Bi=1.15,zi=ti+Bi,ha=()=>zi*Xt((scrollY-Wt.offsetTop)/Math.max(1,Wt.offsetHeight-we)),S2=()=>{for(let i=0;i<3;i++)if(!fn[i].ready)return i?1+ni*(i-.3):.9;return pt.map?Ht?1/0:Sn+Qn*.97:1+ni*2.7},yl=0,b2=i=>{let e=S2();return i>e?(yl||(yl=performance.now()),Ae>e&&(Ae=e),je.classList.toggle("wait",performance.now()-yl>500),e):(yl&&(yl=0,je.classList.remove("wait"),i-Ae>.6&&(je.classList.add("jump"),setTimeout(()=>{Ae=ha(),setTimeout(()=>je.classList.remove("jump"),120)},280))),i)},oh=()=>we*.76,Al=0;function w2(i){let e=(i-1)/ni,t=Math.floor(e),n=e-t,s=we*1.56;return i<1||t>2||n<.54?s:qe(oh()+Al,s,Math.pow(t>1?ye(.885,.95,n):ye(.9,.985,n),1.5))}function Ps(i){let e=Ye?De*(lt?1.28:1.55)/dr:Math.max(De*.62/dr,Math.min(we*.6/957,(De-268)/dr)),t=e*qe(1,lt?1.3:Ye?1.42:1.5,ye(.04,.3,i)),n=Ye?12:62,s=Ye?Nn[0]*e-De*.05:De+8-(dr-Nn[0])*e,r=Ye?De*qe(.52,.6,ye(.36,.52,i)):De*qe(.62,.455,ye(.35,.51,i)),a=Math.pow(ye(.27,.72,i),1)*we*1.9+Math.max(0,i-.97)*we*3,l=(Nn[1]-n)*t,o=qe(s,i>.9?T2(i):r,ye(.04,.34,i)),c=l-a,h=t*(lt?1.55:Ye?1.25:1),m=(20+34*ye(0,.17,i))*h,d=ye(.17,.44,i),u=i<1?qe(l+m,we*(Ye?.5:.66),d)+ye(.78,.96,i)*we*.9:w2(i);return{S:t,x:o,y:c,k:h,L:Math.max(m,u-c),R:qe(9,17,ye(-.02,.16,i))*h*qe(1,.92,d)*qe(1,1.5,ye(.66,.84,i)),r0:(qe(9,4.3,ye(.15,.5,i))+2.4*ye(1,1.2,i))*h,flare:qe(15,22,ye(0,.2,i))*h,rise:a,zoom:qe(1,Ye?1.5:1.75,ye(.03,.75,i)),blur:lt?ye(.05,.19,i):ye(.1,.55,i),lift:lt?ye(.04,.19,i)*.34+ye(.2,.6,i)*.12:ye(.2,.6,i)*.4}}var vi=[.03,.5,2.5],fn=[{bg:"mustard",J:Vd,legs:[16,74],people:[[[.292,.6],[.3,.5],[.318,.468],[.345,.455],[.372,.48],[.378,.56],[.36,.6]],[[0,.7],[.04,.59],[.29,.55],[.4,.54],[.49,.54],[.49,.585],[.36,.625],[.1,.7]]],fl:"mustardf",side:-1,tip:.5547,ty:.1639,out:[[.5172,.555,1.01],[.5797,.5035,.69]],hor:.51,still:[[[0,.7],[.04,.69],[.04,.6],[.2,.585],[.295,.56],[.3,.5],[.325,.46],[.36,.465],[.375,.53],[.48,.535],[.49,.58],[.35,.625],[.2,.685],[.08,.745],[0,.78]]],petal:[[1,.87,.13],[.94,.68,.04]],foot:.86,sm:[.386,.555],tree:0,ab:[.05,.27,1.3],x:[.46,.46],fx:.44,tx:[.6,.79],tfx:.4,dim:1},{bg:"kalijira",J:Gd,legs:[12,44],people:[[[.708,.56],[.708,.465],[.72,.44],[.734,.44],[.746,.475],[.748,.56]]],fl:"kalijiraf",side:1,tip:.4313,ty:.4707,out:[[.4313,.6745,1],[.4859,.5059,.76]],hor:.51,still:[[[.708,.6],[.708,.44],[.745,.44],[.748,.555],[1,.575],[1,.62],[.85,.592],[.7,.562],[.5,.525],[.5,.517]]],petal:[[.74,.78,.95],[.5,.55,.82]],foot:.7,sm:[0,0],tree:0,ab:[.66,1.8,4.4],x:[.46,.46],fx:.53,tx:[.6,.79],tfx:.775,dim:.84,down:.45},{bg:"litchi",J:Hd,legs:[0,0],people:[[[.352,.71],[.354,.6],[.366,.568],[.385,.568],[.405,.6],[.405,.71]],[[0,.74],[.1,.69],[.35,.62],[.45,.6],[.45,.64],[.3,.73],[.12,.84],[.08,.96],[0,.96]]],fl:"litchif",side:-1,tip:.5453,ty:.3841,out:[[.5516,.6698,1],[.4828,.7096,1.02],[.5203,.6019,.88]],hor:.61,still:[[[0,.72],[.1,.69],[.3,.63],[.355,.565],[.4,.59],[.45,.6],[.45,.63],[.4,.71],[.3,.72],[.22,.77],[.12,.82],[.08,.93],[0,.93]]],petal:[[.95,.89,.64],[.78,.68,.4]],foot:.46,sm:[.324,.625],tree:1,ab:[.05,.42,2],x:[.5,.5],fx:.515,tx:[.6,.79],tfx:.405,dim:1}],bl={tip:.775,ty:.2857,out:[[.7828,.808,.97],[.7422,.7892,.98]],foot:.02,side:-1,ab:vi,spin:{a:0,v:0}};fn.forEach(i=>{i.spin={a:0,v:0}});function T2(i){let e=Ye?.6:.455;return fn.forEach((t,n)=>{let s=(i-1)/ni-n,[r,a]=Ye?t.tx:t.x;e=qe(e,r,ye(-.12,.08,s)),e=qe(e,a,ye(.44,.58,s))}),e*De}var A2=new Ii(1,1),xi=(i,e,t=jd)=>new Ct({uniforms:e,vertexShader:t,fragmentShader:i,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bn,blendSrc:zn,blendDst:In}),Oi=i=>Object.fromEntries(Object.entries(i).map(([e,t])=>[e,{value:t}]));function an(i,e,t,n=A2){let s=new tn(n,e);return s.frustumCulled=!1,s.renderOrder=t,i.add(s),s}var sf=(i,e)=>xi(Ld(Ds,Rl),Oi({A:Tt[i],C:Tt[i+"-coat"],t:0,c:0,dim:e,op:1,k:1,sun:new Fe,abA:new X(...vi),abB:new X(...vi)})),Wd=(i,e)=>{let t=new gn,n=[],s=[];for(let r=0;r<=e;r++)for(let a=0;a<=i;a++)n.push(a/i,r/e,0);for(let r=0;r<e;r++)for(let a=0;a<i;a++){let l=r*(i+1)+a,o=l+i+1;s.push(l,o,l+1,l+1,o,o+1)}return t.setAttribute("position",new mn(n,3)),t.setIndex(s),t},Ml=i=>{let e=xi(M2,Oi({L:1,R:1,r0:1,flare:1,t:0,k:1,s0:0,land:0,cut:0,turn:1e6,abA:new X(...vi),abB:new X(...vi),at:new Fe,B:null,res:new Fe,off:ii.o,hs:1,so:0,fd:420,fl:0,grab:new Fe,wx:i}),y2);return e.side=xn,e},ii=Dd(),ct={x:-1e4,y:-1e4,on:!1},Gn={x:0,y:0},dn=null,gr,Is,la=[],bn=null,fr=null,lh=0,gh=Od(),ca=[],Ls=null,ch=null;function E2(){dt=new sl({canvas:Yt,antialias:!0,alpha:!1,powerPreference:"high-performance"}),dt.outputColorSpace=ms,dt.autoClear=!1,ei=new Qs(0,1,0,-1,-4e3,4e3),Mn=new li,mi=new li,Ls=lt?new li:Mn,lt&&(pt.back=an(Mn,xi(Ds+"uniform sampler2D A;void main(){gl_FragColor=texture2D(A,v);}",Oi({A:null})),0)),pt.creek=an(Ls,xi(x2,Oi({A:Tt.creek,win:new Ge,t:0,blur:0,lift:0,ptr:new Fe})),0),pt.comb=an(Mn,xi(_2,Oi({A:Tt.comb,t:0,blur:0,gap:[0,1,2].map(()=>new X),walk:new X})),2),dn=kd(Tt.bees),dn.o.renderOrder=3.5,Mn.add(dn.o),pt.khalsi=an(Mn,sf("khalsi",1),4),gr=Nd(an,Mn),pt.copy=an(mi,xi(Ds+"uniform sampler2D A;void main(){gl_FragColor=vec4(texture2D(A,v).rgb,1.);}",Oi({A:null})),0);let i=Wd(44,300),e=Wd(26,60);for(let[r,a,l,o]of[[0,0,0,0],[-128,-14,15,5.4],[96,-9,11,4.4]]){let c=Ml(1);oa.push({o:an(mi,c,3,i),dx:r,dy:a,L:l,R:o})}Is=an(mi,Ml(0),3,i),Is.visible=!1;for(let r=0;r<4;r++){let a=an(mi,Ml(0),3,e),l=an(mi,Ml(0),3,e);a.visible=l.visible=!1,la.push({h:a,d:l,ph:r*.37,was:0})}let t=[[0,.5],[1/3,.5],[2/3,.5],[0,0]],n=[-1,1,-1,1],s=[[520,610,150,90,.9,62,0],[600,760,210,120,.7,74,1],[330,640,190,110,.8,58,2],[760,1010,260,70,.6,66,3],[180,300,90,80,1.1,54,1],[1180,1e3,280,80,.55,70,0],[60,520,160,130,.75,60,3],[560,520,70,60,1.3,50,2],[420,900,330,130,.5,92,0],[-140,380,140,120,.65,64,1],[330,760,300,150,.42,230,1,1]];for(let[r,a,l,o,c,h,m,d]of s){let u=xi(ef,Oi({A:Tt.bees,cell:new Ge(t[m][0],t[m][1],.3333333333333333,.5),blur:d?2.2:0,dim:d?.82:.96,op:1}));lt&&(d||[180,760,60,420].includes(r))||Cl.push({o:an(d?mi:Mn,u,d?6:3),x:r,y:a,ax:l,ay:o,f:c,size:h,face:n[m],front:d,ph:r*.37+a,dir:1})}}var Xd=new Set,qd=null;async function Sl(i=[]){qd??(qd=new Gt(8,8,{depthBuffer:!1}));let e=[...[Mn,mi].flatMap(t=>t.children.map(n=>[n,t])),...i.map(t=>[t,t])].filter(([t])=>!Xd.has(t));e.forEach(([t])=>Xd.add(t)),await Promise.all(e.map(([t,n])=>dt.compileAsync(t,ei,n)));for(let[t]of e){await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));let n=t.visible,s=t.frustumCulled;t.visible=!0,t.frustumCulled=!1,dt.setRenderTarget(qd),dt.render(t,ei),dt.setRenderTarget(null),t.visible=n,t.frustumCulled=s}}async function R2(){await Sl();let i=[[0,.5],[1/3,.5],[2/3,.5]],e=[-1,1,-1],t=()=>new Promise(l=>requestAnimationFrame(()=>setTimeout(l))),n=new li,s=Md(Tt,jd).then(async l=>{let o=an(n,l,7);return o.visible=!1,await dt.compileAsync(o,ei,n),o});s.catch(()=>{});let r=[...fn.flatMap(l=>[l.bg+"base",l.bg+"heads",l.fl,l.fl+"-coat"]),"map","mapmask","maparea",Ye?"boattall":"boat","jarfull","jarempty","jarmask","cork"],a={};{let l=[Promise.resolve(),Promise.resolve(),Promise.resolve()];r.forEach((o,c)=>{a[o]=l[c%3]=l[c%3].catch(()=>{}).then(()=>dh(o)),a[o].catch(()=>{})})}for(let[l,o]of fn.entries()){for(let h of[o.bg+"base",o.bg+"heads"])await a[h],await t(),dt.initTexture(Tt[h]),await t();await a[o.fl],await t(),dt.initTexture(Tt[o.fl]),await t(),await a[o.fl+"-coat"];let c=h=>new(h.length>3?Ge:Fe)(...h);o.mask=zd(o),o.w=Bd(o,Tt[o.bg+"base"],Tt[o.bg+"heads"],o.J,o.mask),o.rt=l%2,o.a=an(Mn,xi(v2,Oi({A:ca[o.rt].texture,win:new Ge,sm:c(o.sm),hor:o.hor,tree:o.tree,shade:0,sc:new Ge,t:0,blur:1,op:0})),1),o.b=an(Mn,sf(o.fl,o.dim),4),o.a.visible=o.b.visible=!1,o.bees=[[-.1,-.2,.1,.05,1,60],[.05,.16,.13,.07,.8,74],[-.26,.1,.09,.08,1.2,52]].map(([h,m,d,u,p,v],g)=>{let x=an(Mn,xi(ef,Oi({A:Tt.bees,cell:new Ge(i[g][0],i[g][1],.3333333333333333,.5),blur:0,dim:o.dim*.96,op:1})),5);return x.visible=!1,{o:x,x:h,y:m,ax:d,ay:u,sp:p,size:v,face:e[g],ph:g*2.1,dir:1}}),await Sl([o.w.scene]),o.ready=!0}for(let l of["map","mapmask","maparea"])await a[l],await t(),dt.initTexture(Tt[l]),await t();{let l=await s,o=l.material.uniforms;o.A.value=Tt.map,o.K.value=Tt.mapmask,o.Z.value=Tt.maparea,Ls.add(l),await Sl(lt?[Ls]:void 0),pt.map=l,mr()}for(let l of[r.find(o=>/^boat/.test(o)),"jarfull","jarempty","jarmask","cork"])await a[l],await t(),dt.initTexture(Tt[l]),await t();await Promise.all([document.fonts.load("40px Young"),document.fonts.load("600 40px Hind")]);{let l=_d(Tt,xi,an,Mn,mi,Ls);l.print(ra),l.want=l.size=ol[ra],await Sl(lt?[Ls]:void 0),Ht=l,Ht.print(ra),Ht.want=Ht.size=ol[ra],mr()}}var Ht=null,Cs=null,ra=500,hh=Mt(".shelf"),C2=lt?[]:[hh,Mt(".sizes"),Mt(".sample")];if(lt){let i=document.createElement("section");i.className="mshop",i.dataset.bar="dark";let e=document.createElement("h2");e.className="heard",e.textContent="The four honeys",i.append(e,Mt(".sizes"),hh,Mt(".sample")),Mt("#after").prepend(i),hh.querySelectorAll("li").forEach(t=>{let n=new Image(240,406);n.alt="",n.src=window.PICS?.["jar-"+t.dataset.id]||`img/jar-${t.dataset.id}.webp`,t.prepend(n);let s=document.createElement("p");s.className="kind",s.textContent={mustard:"Pale and mild",litchi:"Light and flowery",wild:"Deep, a little tangy",kalijira:"Dark and strong"}[t.dataset.id],t.querySelector("h3").after(s)}),Mt(".two").append(Mt("#wake")),je.classList.add("mob")}if(lt){let i=scrollY;addEventListener("scroll",()=>{let e=scrollY-i;if(Math.abs(e)<5)return;i=scrollY,je.classList.toggle("tuck",e>0&&scrollY>innerHeight*.4);let t=Mt(".mshop").getBoundingClientRect();je.classList.toggle("buy",t.top<innerHeight*.8&&t.bottom>innerHeight*.5)},{passive:!0})}var st=null,uh=[0,0,0,0],wl=[0,0,0,0,0,0].map(()=>[0,0,1,1]),pr=[...document.querySelectorAll(".places li")],Yd=Mt(".places"),aa=Mt(".credit");{let i=[0,1,2,2,3,-1,-1,-1,-1,-1,-1,0][new Date().getMonth()];pr[i]?.classList.add("now")}function P2(i,e,t){let n=(i-Sn)/Qn,s=(i-ti)/Bi,r=1-ye(0,.06,s);Cs=null;{let c=ye(.3,.4,s);C2.forEach(h=>{h.style.opacity=c.toFixed(3),h.style.visibility=c<.01?"hidden":"visible"})}if(st=null,!pt.map)return;pt.map.visible=n>0&&s<.2;let a=ye(.9,.97,n);if(Yd.style.visibility=aa.style.visibility="hidden",n<=0){aa.style.opacity=0,pr.forEach(c=>{c.style.opacity=0,c.style.transform=""});return}let l=Ye||we<560,o=pt.map.material.uniforms;st=Sd(n,De,we,Ye,l,t.r0*1.35,ye(0,.17,s),is.k),_i(pt.map,De/2,we/2,De,we),o.res.value.set(De,we),o.look.value.set(...st.look),o.mid.value.set(...st.mid),o.D.value=st.D,o.ph.value=st.ph,o.ppu.value=st.ppu,o.wd.value=st.wd,o.sp.value=st.sp,o.front.value.set(...st.front),o.t.value=e,o.lit.value.x=1-.35*a,o.op.value=ye(0,.055,n),o.haze.value=Math.max(1-ye(.03,.15,n),ye(.03,.13,s)),o.blur.value=1-ye(.06,.16,n),st.R.forEach((c,h)=>{o.pool.value[h].z=c,o.pool.value[h].w=st.grow[h]}),o.shade.value=ye(.1,.2,n)*r,Ye?o.sh.value.set(.42,.1):o.sh.value.set(.12,.7),o.tag.value[4].set(...wl[4]),o.tagon.value[4]=ye(.14,.2,n)*r,Yd.style.visibility="visible",aa.style.visibility="visible",aa.style.opacity=(ye(.14,.2,n)*r).toFixed(3),pr.forEach((c,h)=>{let[m,d]=st.pools[h],u=st.R[h]*st.ppu,p=m+(h===2?-u*.9:u+16),v=d+(h===2?-u-84:h?-34:-72),g=l||st.hit[1]<v-6?1:ye(4,26,h===2?Math.max(p-uh[h]-st.hit[0],st.hit[0]-p):Math.max(p-st.hit[0],st.hit[0]-p-uh[h])),x=ye(.25,.8,st.grow[h])*g*r,[f,b,y,T]=wl[h];l?h?o.tagon.value[h]=0:(o.tag.value[0].set(...wl[5]),o.tagon.value[0]=x):(o.tag.value[h].set(h===2?p-y:p+y,v+T+4,y,T),o.tagon.value[h]=x),c.style.opacity=x.toFixed(3),c.style.transform=l?"none":`translate3d(${p.toFixed(1)}px,${(d+(h===2?-u-14:h?0:-38)+(1-x)*14).toFixed(1)}px,0)`})}var gi=null;function rf(i,e,t,n,s,r,a,l,o,c){let h=e.spin,m=Math.abs(ct.x-(t-s/2+e.tip*s))<s*.3,d=Math.abs(ct.y-(n-r/2+(e.ty+.16)*r))<r*.3;ct.on&&m&&d&&(h.v+=(-Gn.y*e.side*-.9+Gn.x*.25*e.side)*.001*o*9),h.v+=(-34*h.a-2.6*h.v)*o,h.a=Xt(h.a+h.v*o,-.09,.09);let u=a+h.a+e.side*l*.02,p=e.side*s/2,v=(.5-e.foot)*r,g=Math.cos(u),x=Math.sin(u);_i(i,t+p-(p*g-v*x),n-v+(p*x+v*g),s,r,u);let f=i.material.uniforms;return f.t.value=c,f.c.value=l,{hit:_l(i,e.tip,e.ty),exit:_l(i,e.out[0][0],e.out[0][1])}}var I2={at:()=>[0,0]};function L2(i,e,t,n){let s=!1,r=vi;return gi=null,fn.forEach((a,l)=>{if(!a.ready)return;let o=(i-1)/ni-l,c=l===2,h=ye(-.1,.06,o),m=h>0&&o<(c?1.1:1.08),d=we<480&&!a.tree?.3:Math.min(a.down||1,Ye||a.tree?1:qe(1,.42,ye(1.14,1.38,De/we/1.5)));if(a.a.visible=m,m&&h>=1&&(s=!0),m){let T=a.a.material.uniforms,A=De/we/1.5,_=Ye?1.18:qe(1.32,1.2,ye(.1,.9,o)),w=Math.min(1,A)/_*.985,R=Math.min(1,1/A)/_*.985,C=ye(-.1,.62,o)*.62+Xt((o+.1)/1.1)*.38,I=Ye?a.tfx:a.fx;_i(a.a,De/2,we/2,De,we),T.win.value.set(Xt(I-w/2,.006,.994-w),Xt(qe(.02,(.985-R)*(d<1?qe(d,1,ye(.85,1.08,o)):1),C),.006,.994-R),w,R),T.t.value=e,T.op.value=h,T.shade.value=c?ye(.42,.56,o):0,Ye?T.sc.value.set(.36,.77,.85,.27):T.sc.value.set(.78,.64,.3,.3),T.blur.value=Math.max(1-ye(.22,.5,o),c?ye(.9,1.04,o):ye(.86,1,o)),T.A.value=ca[a.rt].texture,a.w.step(t,e,T.win.value,yn,h>.9?gh:I2),a.blur=T.blur.value,a.view=[T.win.value,T.blur.value,h],h>.9&&(gi=a)}let u=(Ye?a.tx:a.x)[0]*De,p=Math.max(Ye?De*1.12:0,a.side<0?(u+De*.03)/a.tip:(De*1.03-u)/(1-a.tip)),v=p*853/1280,g=Xt((o+.06)/.56),x=qe(we+v*.4,-v*.62,qe(g,ye(0,1,g),-.6)),f=u-a.tip*p+p/2+(n-u),b=o>-.06&&o<.54;a.b.visible=b&&x<we+v*.5&&x>-v*.61;let y=Xt((o+.01)/.235);if(b){let T=rf(a.b,a,f,x+Math.sin(e*.6+l)*3,p,v,Math.sin(e*.8+l)*.009+Math.sin(e*1.27)*.005,y,t,e);a.b.material.uniforms.abA.value.set(...l?fn[l-1].ab:vi),a.b.material.uniforms.abB.value.set(...a.ab),bn={f:a,c:y,o:a.b,...T,a:l?fn[l-1].ab:vi,b:a.ab,run:ye(.19,.37,o),slip:ye(.43,.52,o)}}for(let T of a.bees){let A=e*T.sp+T.ph,_=f-p/2+(a.tip+T.x+Math.sin(A)*T.ax+Math.sin(A*2.3)*T.ax*.25)*p,w=x-v/2+(a.ty+T.y+Math.cos(A*1.31)*T.ay)*v+Math.sin(e*9+T.ph)*2,R=Math.cos(A);T.dir+=(Math.sign(R)-T.dir)*Math.min(1,t*9);let C=T.dir*T.face,I=T.size*p/1e3;T.o.visible=b&&w>-I&&w<we+I,_i(T.o,_,w,I*(Math.abs(C)<.62?.62*(Math.sign(C)||1):C),I,-R*.1)}o>=.54&&(r=a.ab)}),{full:s,past:r}}function D2(i,e,t,n,s,r){let a=t.k,l=-i.at.value.y,o=bn,c=o&&o.hit[1]<l+i.L.value;if(lh=c?Math.min(1,lh+s*5):0,Is.visible=!1,!o||!c){for(let f of la)f.h.visible=f.d.visible=!1;return}let h=Math.max(4,o.hit[1]-l+3*a);i.at.value.x-=(Math.sin(h*.0032/a+n*.5)*2.2+Math.sin(h*.0071/a-n*.33)*1.1)*a*ye(0,420*a,h),i.L.value=h,i.land.value=1,e.visible=o.hit[1]>-20;let m=Xt((o.c-.88)/.12),d=Is.material.uniforms,[u,p]=o.exit,v=p-5*a;Is.visible=m>0&&o.c>.88;let g=(f,b,y,T,A,_,w)=>{f.t.value=n,f.k.value=a,f.L.value=T,f.R.value=A,f.r0.value=_,f.flare.value=w,f.at.value.set(b,-y),f.abA.value.set(...o.b),f.abB.value.set(...o.b)};if(Is.visible){let f=qe(5,30,m)*a,b=(o.f===bl?qe(oh()+Al,we*1.56,Math.pow(ye(.91,.955,Ae),1.5)):oh()+Al)-v;g(d,qe(u,r,o.slip),v,qe(f,Math.max(f,b),Math.pow(o.run,1.4)),qe(3.5,qe(13,t.R/a,o.run),m)*a,qe(t.r0*.8,t.r0,o.run),8*a),d.so.value=v-l,d.fd.value=160,d.fl.value=ye(.05,.3,o.run),d.hs.value=we,d.grab.value.set(ii.y,ii.amt),d.s0.value=0}let x=Xt(o.o.scale.x/900,.62,1.15)*(Ye?1.1:1);la.forEach((f,b)=>{let y=o.f.out[b+1];if(f.h.visible=f.d.visible=!1,!y)return;let T=Xt((o.c*1.13-y[2])/.06);if(T<=0){f.t0=n;return}let[A,_]=_l(o.o,y[0],y[1]);if(_<-80||_>we+60)return;let w=3.6+b*1.3,R=((n-(f.t0??n))/w+f.ph)%1,C=Ud(R,x,1);if(f.h.visible=!0,g(f.h.material.uniforms,A,_-4*x,Math.max(5,C.L)*qe(.5,1,T),C.R*qe(.5,1,T),1.5*x,4*x),f.h.material.uniforms.k.value=x,C.drop){let I=_+C.y;f.d.visible=I<we+40,g(f.d.material.uniforms,A,I-14*x,24*x,5.4*x,.35*x,0),f.d.material.uniforms.k.value=x*.6,f.was<.74&&R>=.74&&wn?.drip(A/De)}f.was=R})}var xh=document.createElement("i");xh.style.cssText="position:absolute;visibility:hidden;width:0;height:calc(100lvh - 100svh)";document.body.append(xh);function mr(){De=je.clientWidth,we=Yt.clientHeight,Ye=De/we<.8,is.k=Ye?1-xh.offsetHeight/we:1,hr=Math.min(devicePixelRatio||1,2,Math.sqrt(34e5/(De*we)))*ah,dt.setPixelRatio(hr),dt.setSize(De,we,!1),ei.right=De,ei.bottom=-we,ei.updateProjectionMatrix(),ur?.dispose(),ur=new Gt(Yt.width,Yt.height,{generateMipmaps:!0,minFilter:hn,depthBuffer:!1}),ca.forEach(i=>i.dispose()),ca=[0,1].map(()=>new Gt(Yt.width,Yt.height,{generateMipmaps:!0,minFilter:hn,depthBuffer:!1})),lt&&(ch?.forEach(i=>i.dispose()),ch=[.64,.5].map(i=>new Gt(Math.round(Yt.width*i),Math.round(Yt.height*i),{depthBuffer:!1})),_i(pt.back,De/2,we/2,De,we)),pt.copy.material.uniforms.A.value=ur.texture,_i(pt.copy,De/2,we/2,De,we);for(let i of oa)i.o.material.uniforms.B.value=ur.texture,i.o.material.uniforms.res.value.set(hr,0);for(let i of[Is,...la.flatMap(e=>[e.h,e.d])])i.material.uniforms.B.value=ur.texture,i.material.uniforms.res.value.set(hr,0);gr.dpr(hr);{let i=ta(1,De,we,Ye).edge;je.style.setProperty("--row",Xt((we*is.k-i-114)/4,44,62)+"px")}je.style.setProperty("--pitch",ta(1,De,we,Ye).pitch+"px"),je.style.setProperty("--edge",ta(1,De,we,Ye).edge+"px"),uh=pr.map(i=>i.offsetWidth);{let i=Yt.getBoundingClientRect(),e=t=>{let n=t.map(o=>o.getBoundingClientRect()),s=Math.min(...n.map(o=>o.left))-i.left,r=Math.max(...n.map(o=>o.right))-i.left,a=Math.min(...n.map(o=>o.top))-i.top,l=Math.max(...n.map(o=>o.bottom))-i.top;return[(s+r)/2,(a+l)/2,(r-s)/2,(l-a)/2]};wl=[...pr.map(t=>[0,0,t.offsetWidth/2,t.offsetHeight/2]),e([aa]),e(pr)]}af=fh.map(i=>{let e=document.createRange();e.selectNodeContents(i);let t=i.style.transform;i.style.transform="none";let n=e.getBoundingClientRect(),s=Yt.getBoundingClientRect();return i.style.transform=t,[n.left-s.left,n.top-s.top,n.right-s.left,n.bottom-s.top]})}function _i(i,e,t,n,s,r=0){i.position.set(e,-t,0),i.scale.set(n,s,1),i.rotation.z=r}var af=[],_h=fh.map(()=>0),N2=(i,e,t)=>{let n=1;return af.forEach((s,r)=>{let a=Math.max(s[0]-i,i-s[2],s[1]-e,e-s[3])-t*.45;n=Math.min(n,1-_h[r]*(1-ye(0,34,a)))}),n};function of(i){let e=(i-tf)/1e3,t=Math.max(.001,Math.min(.05,(i-rh)/1e3||.016));rh=i;let n=b2(ha());if(Ae+=(n-Ae)*(1-Math.exp(-t*7)),Math.abs(n-Ae)<1e-5&&(Ae=n),El.end>(lt?.12:.02)&&(Ae=Math.max(Ae,zi-.45)),yn.x+=(yn.gx-yn.x)*t*3,yn.y+=(yn.gy-yn.y)*t*3,fr&&ct.on){let u=1-Math.exp(-t*16),p=(ct.x-fr[0])/t,v=(ct.y-fr[1])/t;Gn.x+=(p-Gn.x)*u,Gn.y+=(v-Gn.y)*u}else Gn.x*=.9,Gn.y*=.9;fr=ct.on?[ct.x,ct.y]:null,bn=null,Al=Math.sin(e*1.15)*we*.006+Math.sin(e*.43)*we*.004;let s=Ps(Ae);if(P2(Ae,e,s),Ht){let u=(Ae-ti)/Bi;if(u>0){let p=vd(Ht,u,e,t,De,we,Ye,Tt,_i);st&&(st.hit=[qe(st.hit[0],p.x,ye(.11,.18,u)),u>.165?p.y:Math.max(st.hit[1],0)]),u>.165&&(Cs=p)}else(Ht.boat.visible||Ht.jars[0].o.visible)&&Ht.all.forEach(p=>{p.visible=!1})}let r=yn.x*9*s.S*(st?0:1),a=Math.max(0,yn.y)*-5*s.S,l=st?qe(s.x,st.hit[0],ye(0,.1,(Ae-Sn)/Qn)):s.x-r*(1-ye(Sn-.2,Sn,Ae)),o=s.y+a,c=l-Nn[0]*s.S,h=o-Nn[1]*s.S,m=L2(Ae,e,t,l);if(bn&&bn.slip>0&&bn.hit[1]<-20,ii.step(t,we,l,ct,s.k),gi){let[u,p]=gi.view,v=gi.tree?0:(gi.hor-u.y)/u.w*we;gh.step(t,De,we,ct,Gn),gr.step(t,e,De,we,ct,Gn,gi,Math.max(0,v),gi.petal.map(g=>g.map(x=>x*gi.dim)),Math.max(0,p),Yt)}else gr.step(t,e,De,we,ct,Gn,null);pt.creek.visible=!m.full&&Ae<2;{let u=pt.creek,p=u.material.uniforms,v=De/we/1.5,g=s.zoom*(lt?qe(1.3,1.17,ye(590,650,we*is.k)):Ye?1.17:1),x=Math.min(1,v)/g*.985,f=Math.min(1,1/v)/g*.985,b=ye(.05,.8,Ae),y=Ye?qe(.165,.42,b):qe(.5,.46,b),T=qe(Ye?.43:we<480?.49:v>1?.56:.5,.8,b);_i(u,De/2,we/2,De,we),p.win.value.set(Xt(y-x/2,.006,.994-x),Xt(T-f/2,.006,.994-f),x,f),p.t.value=e,p.blur.value=s.blur,p.lift.value=s.lift,p.ptr.value.set(yn.x,yn.y)}{let u=pt.comb,p=u.material.uniforms,v=g2*s.S;u.visible=h+v>0,_i(u,c+dr*s.S/2,h+v/2,dr*s.S,v),p.t.value=e,p.blur.value=0,dn.step(t,e),dn.gaps.forEach((g,x)=>p.gap.value[x].set(g.x,g.y,g.r)),p.walk.value.set(...dn.walk),dn.o.position.set(c,-h,0),dn.o.scale.set(s.S,s.S,1),u.visible||(dn.o.visible=!1)}{let u=pt.khalsi,p=Ye?De*1.22:De*.605,v=p*.6667,g=ye(.4,.6,Ae)*.52+ye(.7,.96,Ae)*.6+Xt((Ae-.4)/.56)*.1,x=qe(we+v*.5,-v*.62,g/1.22*1)-(Ye?we*.1:0);if(u.visible=Ae>.38&&Ae<.99&&x>-v*.6,Ae>.38&&Ae<.97){let f=Xt((Ae-.53)/.19),b=rf(u,bl,De*(Ye?.6:.455)+(l-s.x)-bl.tip*p+p/2,x+Math.sin(e*.6)*3,p,v,Math.sin(e*.7)*.01+Math.sin(e*1.13)*.005,f,t,e);bn={f:bl,c:f,o:u,...b,a:vi,b:vi,run:ye(.68,.86,Ae),slip:ye(.9,.96,Ae)}}}for(let u of Cl){u.sx??(u.sx=u.sy=u.wx=u.wy=0),u.wx+=(-2.6*u.sx-2.7*u.wx)*t,u.wy+=(-2.6*u.sy-2.7*u.wy)*t,u.sx+=u.wx*t,u.sy+=u.wy*t;let p=e*u.f+u.ph,v=u.sx+u.x+Math.sin(p)*u.ax+Math.sin(p*2.3+1)*u.ax*.28+Math.sin(e*7+u.ph)*2,g=u.sy+u.y+Math.cos(p*1.31)*u.ay+Math.sin(p*3.1)*u.ay*.2+Math.sin(e*9+u.ph*2)*2,x=Math.cos(p)*u.ax+Math.cos(p*2.3+1)*u.ax*.64;u.dir+=(Math.sign(x)-u.dir)*Math.min(1,t*9),u.lx=v,u.ly=g;let f=u.size*s.S*1.12,b=u.front?1.7:1,y=c+v*s.S-(u.front?yn.x*30:0),T=h+g*s.S-s.rise*(b-1);u.o.visible=T>-f&&T<we+f,u.o.material.uniforms.op.value=N2(y,T,f);let A=u.dir*u.face;_i(u.o,y,T,f*(Math.abs(A)<.62?.62*(Math.sign(A)||1):A),f,-x/u.ax*.1)}for(let[u,p]of oa.entries()){let v=p.o.material.uniforms;if(v.t.value=e,v.k.value=s.k,u){p.o.visible=o>-40;let g=1+.1*Math.sin(e*.5+u*2);v.L.value=p.L*g*s.k+6*s.k,v.R.value=p.R*s.k,v.r0.value=p.R*.8*s.k,v.flare.value=p.R*1.1*s.k,v.at.value.set(l+p.dx*s.S,-(o+p.dy*s.S-5*s.k))}else{v.L.value=s.L,v.R.value=s.R,v.r0.value=s.r0,v.flare.value=s.flare,v.at.value.set(l,-(o-7*s.k)),v.L.value+=7*s.k,v.s0.value=Math.max(0,-o-40);let g=bn?bn.a:m.past;if(v.abA.value.set(...g),v.abB.value.set(...g),v.land.value=0,v.fl.value=1,v.hs.value=we,v.grab.value.set(ii.y,ii.amt),p.o.visible=!0,D2(v,p.o,s,e,t,l),st){let x=v.L.value=st.hit[1]-v.at.value.y*-1,f=s.k,b=(Math.sin(x*.0032/f+e*.5)*2.2+Math.sin(x*.0071/f-e*.33)*1.1)*f;if(v.at.value.x-=b,v.land.value=1,Cs){let A=-o;v.cut.value=Cs.cut?Math.max(1,qe(A-120*f,x+4,Cs.cut)):0,Cs.cut&&(v.s0.value=Math.min(x-1,Math.max(v.s0.value,v.cut.value))),p.o.visible=Cs.cut<1}else v.cut.value=0,p.o.visible=!0;let y=ye(0,.1,(Ae-Sn)/Qn),T=fn[2].ab.map((A,_)=>qe(A,st.ab[_],y));v.abA.value.set(...T),v.abB.value.set(...T)}}}for(let u of fn)if(u.ready&&u.a.visible){let p=ca[u.rt];p.texture.generateMipmaps=u.blur>=.02||!p.warm,p.warm=!0,dt.setRenderTarget(p),dt.render(u.w.scene,ei)}if(lt){let u=!!pt.map?.visible,p=!!Ht?.boat.visible;if(pt.back.visible=pt.creek.visible||u||p,pt.back.renderOrder=u?pt.map.renderOrder:p?8:0,pt.back.visible){let v=ch[p&&!u?1:0];pt.back.material.uniforms.A.value=v.texture,dt.setRenderTarget(v),dt.setClearAlpha(0),dt.clear(),dt.render(Ls,ei),dt.setClearAlpha(1)}}dt.setRenderTarget(ur),dt.clear(),dt.render(Mn,ei),dt.setRenderTarget(null),dt.clear(),dt.render(mi,ei),U2();let d=h+(Ye?475:185)*s.S<22;je.classList.toggle("open",d),je.classList.toggle("crowd",d&&Ae<1&&h+(Ye?955:925)*s.S>14),je.classList.toggle("chart",Ae>Sn+.1*Qn&&Ae<ti+.08*Bi),je.classList.toggle("dusk",Ae>1+1*ni&&Ae<1+1.95*ni&&fn[1].ready),je.classList.toggle("deck",Ae>ti+.25*Bi),je.classList.toggle("leafy",Ae>1+2.16*ni&&fn[2].ready&&Ae<ti+.08*Bi&&!(Ae>Sn+.027*Qn&&Ae<Sn+.078*Qn)),mh++}var lf=[[-1,-.5,.055,.11],[.14,.19,.29,.35],[.52,.58,.7,.77],[.84,.89,.95,1],...[0,1,2].map(i=>[.48,.56,i>1?.84:.8,i>1?.91:.87].map(e=>1+(i+e)*ni)),[.13,.2,1.034,1.07].map(i=>Sn+i*Qn),[.3,.4,9,10].map(i=>ti+i*Bi)];function U2(){let i=Ye&&!lt&&Ae>ti?(we-Wt.getBoundingClientRect().bottom)/we:0;fh.forEach((e,t)=>{let[n,s,r,a]=lf[t],l=ye(n,s,Ae)*(1-ye(r,a,Ae))*(1-ye(.01,.06,i));_h[t]=l,e.style.opacity=l.toFixed(3),e.style.transform=`translate3d(0,${((1-ye(n,s,Ae))*22-ye(r,a,Ae)*22).toFixed(1)}px,0)`,e.style.visibility=l<.01?"hidden":"visible"}),je.classList.toggle("moved",Ae>.02)}var Zd=0;function cf(i){if(!nf||(requestAnimationFrame(cf),Tl=Wt.getBoundingClientRect().bottom>-60,document.hidden||!Tl))return;let e=i-Zd;Zd=i,mh>40&&(sa+=e>24?1:-.4,sa=Math.max(0,sa),sa>45&&ah>.6&&(ah*=.82,sa=0,mr())),of(i)}var F2=(async()=>{try{let i=document.createElement("canvas");i.width=1,i.height=2;let e=i.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,1,1),e.fillStyle="#000",e.fillRect(0,1,1,1);let t=await createImageBitmap(await new Promise(n=>i.toBlob(n)),{imageOrientation:"flipY"});return e.drawImage(t,0,0),e.getImageData(0,0,1,1).data[0]<9}catch{return!1}})(),hf=i=>window.PICS?.[i]||`img/${i}.${/mask|area|coat/.test(i)?"png":"webp"}`,uf=(i,e)=>{i.colorSpace=Kn,i.generateMipmaps=!0,i.minFilter=hn,i.anisotropy=4,/heads/.test(e)&&(i.premultiplyAlpha=!0,i.generateMipmaps=!1,i.minFilter=bt),i.needsUpdate=!0,Tt[e]=i},dh=async i=>{if(await F2)try{let e=await createImageBitmap(await(await fetch(hf(i))).blob(),{imageOrientation:"flipY",premultiplyAlpha:/heads/.test(i)?"premultiply":"none",colorSpaceConversion:"none"}),t=new Vt(e);t.flipY=!1,uf(t,i);return}catch{}await O2(i)},O2=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>{uf(new Vt(n),i),e()},n.onerror=t,n.src=hf(i)});async function B2(){if(m2.matches||!document.createElement("canvas").getContext("webgl2"))return;je.classList.add("live");try{await Promise.all(["creek","comb","khalsi","khalsi-coat","bees"].map(dh)),E2()}catch(a){console.warn("scene",a),je.classList.remove("live");return}mr(),document.fonts?.ready.then(mr),Ae=ha(),tf=rh=performance.now();let e=De,t=we;addEventListener("resize",()=>{if(je.clientWidth===e&&Math.abs(Yt.clientHeight-t)<2)return;mr(),e=De,t=we;let a=Ye?"boattall":"boat";Ht&&!Tt[a]&&dh(a)});let n=a=>{let l=Yt.getBoundingClientRect(),o=a.touches?.[0];if(!o){ct.on=!1;return}ct.on||(fr=null),ct.x=o.clientX-l.left,ct.y=o.clientY-l.top,ct.on=!0};for(let a of["touchstart","touchmove","touchend","touchcancel"])addEventListener(a,n,{passive:!0});document.addEventListener("mouseleave",()=>{ct.on=!1}),addEventListener("pointermove",a=>{if(a.pointerType!=="touch"){let l=Yt.getBoundingClientRect();ct.on||(fr=null),ct.x=a.clientX-l.left,ct.y=a.clientY-l.top,ct.on=!0}yn.gx=a.clientX/De*2-1,yn.gy=a.clientY/we*2-1},{passive:!0});let s=(a,l)=>{let o=Ps(Ae),c=Yt.getBoundingClientRect();return[(a-c.left-o.x)/o.S+Nn[0],(l-c.top-o.y)/o.S+Nn[1]]},r=(a,l)=>{for(let c of Cl){let h=(c.lx??c.x)-a,m=(c.ly??c.y)-l,d=Math.hypot(h,m)+30,u=1500*Math.exp(-d/420);c.wx+=h/d*u,c.wy+=m/d*u}let o=sh(a,l);o&&(dn.press(...o),a<900&&dn.walkers(a,l)),wn.wave((a-Nn[0])*Ps(Ae).S/De+Ps(Ae).x/De)};addEventListener("click",a=>{if(Ae>.5||a.target.closest("a,button,dialog,input,label,select,textarea"))return;let[l,o]=s(a.clientX,a.clientY);sh(l,o)&&r(l,o)}),addEventListener("pointermove",a=>{if(a.pointerType==="touch")return;let l=!1;if(Ae<.5&&!a.target.closest("a,button")){let o=s(a.clientX,a.clientY);l=ia(...o)||ih(...o)}je.classList.toggle("touchy",l)},{passive:!0}),Mt("#wake").addEventListener("click",()=>{let a=[[860,470],[1010,560],[820,640],[960,400],[1130,520],[780,420]].filter(([c,h])=>{let m=Ps(Ae),d=m.x+(c-Nn[0])*m.S;return d>De*.05&&d<De*.95}),[l,o]=a[Math.floor(Math.random()*a.length)]||[760,520];r(l+Math.random()*40,o+Math.random()*40)}),Yt.addEventListener("webglcontextlost",a=>{a.preventDefault(),nf=!1,je.classList.remove("live")}),Yt.addEventListener("webglcontextrestored",()=>location.reload()),of(performance.now()),je.classList.add("ready"),requestAnimationFrame(cf),R2().catch(a=>console.warn("fields",a))}var $d=Cd(Mt("#go"),()=>_h[0]<.01,i=>wn.drip(i));Mt("#go").addEventListener("click",i=>{if(!je.classList.contains("live"))return;i.preventDefault(),$d.fall(innerHeight);let e=scrollY,t=Wt.offsetTop+(Wt.offsetHeight-innerHeight),n=performance.now(),s=!1,r=e,a=0,l=n,o=()=>{s=!0,$d.back()};["wheel","touchstart","keydown","pointerdown"].forEach(h=>addEventListener(h,o,{once:!0,passive:!0}));let c=h=>{if(s)return;if(h-n<420){l=h,requestAnimationFrame(c);return}let m=Xt((h-l)/1e3,0,.05),d=(r-Wt.offsetTop)/(t-Wt.offsetTop)*zi,u=Math.max(...lf.slice(1,7).map(([v,,,g])=>ye(v-.03,v+.03,d)*(1-ye(g-.05,g,d)))),p=Math.min(qe(d>ti?.21:d>Sn?.25:.32,d<1?.068:.085,u),(zi-d)*1.6+.012);l=h,a+=(p-a)*(1-Math.exp(-m*5)),r=Math.min(t,r+a*m/zi*(t-Wt.offsetTop)),scrollTo(0,r),r<t-.5&&requestAnimationFrame(c)};requestAnimationFrame(c)});bd({onSize(i){ra=i,Ht&&(Ht.want=ol[i],Ht.print(i))},onAdd(i){je.classList.remove("tuck"),Ht&&(Ht.hop[ea.findIndex(e=>e.id===i)]=0)}});var z2=()=>{if(!je.classList.contains("live")){Mt(".shelf").scrollIntoView();return}je.classList.add("jump"),setTimeout(()=>{scrollTo(0,Wt.offsetTop+Wt.offsetHeight-innerHeight),Ae=zi,setTimeout(()=>je.classList.remove("jump"),120),Mt(".shelf .add")?.focus({preventScroll:!0})},280)};Mt(".toshop").addEventListener("click",i=>{i.preventDefault(),z2()});var El=Ad(je,Wt,lt),wn=wd({DU:ni,MAP0:Sn,MDU:Qn,BOAT0:ti,BDU:Bi}),Jd=Mt(".snd");Jd.addEventListener("click",()=>{wn.set(!wn.on),Jd.setAttribute("aria-pressed",String(wn.on))});var k2=()=>{if(!je.classList.contains("live")||!Tl||El.end>.12)return{};let i={stir:gi&&ct.on&&gr.stir||0};{let e=Ps(Ae),t=(a,l,o)=>Xt((Math.min(l,o)-Math.max(a,0))/Math.min(l-a,o)),n=e.x-Nn[0]*e.S,s=e.y-Nn[1]*e.S;i.hive=Math.sqrt(t(s+120*e.S,s+900*e.S,we)*t(n+640*e.S,n+1500*e.S,De));let r=(a,l)=>a.visible&&a.position.x>-l&&a.position.x<De+l&&a.position.y<l&&a.position.y>-we-l;i.few=Math.min(1,(Cl.filter(a=>r(a.o,10)&&a.o.material.uniforms.op.value>.3).length+fn.reduce((a,l)=>a+(l.ready?l.bees.filter(o=>r(o.o,10)).length:0),0))/3)}if(ct.on&&Ae<.3){let e=Ps(Ae),t=(ct.x-e.x)/e.S+Nn[0],n=(ct.y-e.y)/e.S+Nn[1];i.near=ye(420,60,Math.max(640-t,t-1500,200-n,n-960,0))}return dn&&Ae<.6&&(i.near=Math.max(i.near||0,dn.level)),ii.snap&&(wn.snap(ct.x/De,ii.snap),ii.snap=0),i},Kd=performance.now();setInterval(()=>{let i=performance.now();wn.tick(je.classList.contains("live")?ha():El.end>0?zi:0,El.end,(i-Kd)/1e3,k2()),Kd=i},60);document.addEventListener("visibilitychange",()=>{wn.ctx&&wn.on&&(document.hidden?wn.ctx.suspend():wn.ctx.resume())});Pd(je,i=>wn.drip(i));Mt(".again").addEventListener("click",i=>{i.preventDefault(),je.classList.add("jump"),setTimeout(()=>{scrollTo(0,0),Ae=0,setTimeout(()=>je.classList.remove("jump"),120),Mt(".brand").focus({preventScroll:!0})},280)});window.__scene={snd:wn,get map(){return!!pt.map},get seen(){return Tl},dbg:()=>{let i=oa[0].o.material.uniforms;return{vis:oa[0].o.visible,L:i.L.value,at:i.at.value.toArray(),s0:i.s0.value,k:i.k.value,r0:i.r0.value,off:[...ii.o].slice(0,5)}},hand:ct,line:ii,vel:Gn,breeze:gh,FIELDS:fn,get petals(){return gr},get bloom(){return bn&&{c:bn.c,hit:bn.hit,exit:bn.exit,run:bn.run,contact:lh}},seeps:la,get u(){return Ae},get goal(){return ha()},get frames(){return mh},get dpr(){return hr},get ready(){return fn.every(i=>i.ready)&&!!Ht},END:zi,MAP0:Sn,MDU:Qn,BOAT0:ti,BDU:Bi,at(i){scrollTo(0,Wt.offsetTop+i/zi*(Wt.offsetHeight-innerHeight)),Ae=i},press(i=900,e=520){dn.press(i,e)},get swarm(){return dn}};{let i="honey-king-turn",e=()=>{let s=Wt.offsetTop,r=Wt.offsetHeight-innerHeight,a=scrollY-s;return a<=r?a/r:1+(a-r)/Math.max(1,document.documentElement.scrollHeight-innerHeight-s-r)};try{let s=+sessionStorage.getItem(i);if(sessionStorage.removeItem(i),s>0){let r=Wt.offsetTop,a=Wt.offsetHeight-innerHeight;scrollTo(0,s<=1?r+a*s:r+a+(s-1)*(document.documentElement.scrollHeight-innerHeight-r-a))}}catch{}let t=0,n=0;addEventListener("scroll",()=>{cl()===lt&&(t=e())},{passive:!0}),navigator.maxTouchPoints>0&&addEventListener("resize",()=>{clearTimeout(n),n=setTimeout(()=>{if(!(cl()===lt||Mt("#bag").open)){try{sessionStorage.setItem(i,String(t))}catch{}location.reload()}},250)})}B2();})();
