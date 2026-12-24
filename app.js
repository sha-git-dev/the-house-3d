(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var jo="176";var Iu=0,nl=1,Lu=2;var il=1,Qo=2,en=3,Ht=0,WA=1,wA=2,Mn=0,ri=1,Tr=2,sl=3,rl=4,ea=5,Zt=100,Uu=101,Bu=102,Nu=103,Fu=104,Ou=200,Aa=201,Hu=202,zu=203,Po=204,Zi=205,ku=206,Vu=207,Gu=208,Wu=209,Xu=210,qu=211,Yu=212,Zu=213,Ku=214,ta=0,na=1,ia=2,oi=3,sa=4,ra=5,oa=6,aa=7,ol=0,$u=1,Ju=2,Vt=0,ju=1,Qu=2,ef=3,Af=4,tf=5,nf=6,sf=7,Gc="attached",rf="detached",al=300,xi=301,_i=302,hs=303,ca=304,Er=306,bt=1e3,St=1001,Fn=1002,xA=1003,us=1004;var Sn=1005;var rA=1006,zn=1007;var ot=1008;var dt=1009,cl=1010,ll=1011,fs=1012,la=1013,kn=1014,Rt=1015,XA=1016,ha=1017,ua=1018,ds=1020,hl=35902,ul=1021,fl=1022,zA=1023,Ki=1026,ps=1027,Vn=1028,fa=1029,dl=1030,da=1031;var pa=1033,Rr=33776,Cr=33777,Pr=33778,Dr=33779,ma=35840,ga=35841,xa=35842,_a=35843,va=36196,ya=37492,Ma=37496,Sa=37808,wa=37809,ba=37810,Ta=37811,Ea=37812,Ra=37813,Ca=37814,Pa=37815,Da=37816,Ia=37817,La=37818,Ua=37819,Ba=37820,Na=37821,Ir=36492,Fa=36494,Oa=36495,pl=36283,Ha=36284,za=36285,ka=36286;var ai=2300,ci=2301,Co=2302,Wc=2400,Xc=2401,qc=2402,of=2500;var ml=0,Lr=1,ms=2,af=3200,cf=3201;var gl=0,lf=1,wn="",fA="srgb",GA="srgb-linear",Xs="linear",nA="srgb";var si=7680;var Yc=519,hf=512,uf=513,ff=514,xl=515,df=516,pf=517,mf=518,gf=519,Do=35044,Va=35048;var gs="300 es",Yt=2e3,qs=2001;var mn=class{addEventListener(e,A){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[e]===void 0&&(t[e]=[]),t[e].indexOf(A)===-1&&t[e].push(A)}hasEventListener(e,A){let t=this._listeners;return t===void 0?!1:t[e]!==void 0&&t[e].indexOf(A)!==-1}removeEventListener(e,A){let t=this._listeners;if(t===void 0)return;let i=t[e];if(i!==void 0){let s=i.indexOf(A);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let A=this._listeners;if(A===void 0)return;let t=A[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},YA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,ks=Math.PI/180,li=180/Math.PI;function wt(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(YA[n&255]+YA[n>>8&255]+YA[n>>16&255]+YA[n>>24&255]+"-"+YA[e&255]+YA[e>>8&255]+"-"+YA[e>>16&15|64]+YA[e>>24&255]+"-"+YA[A&63|128]+YA[A>>8&255]+"-"+YA[A>>16&255]+YA[A>>24&255]+YA[t&255]+YA[t>>8&255]+YA[t>>16&255]+YA[t>>24&255]).toLowerCase()}function Oe(n,e,A){return Math.max(e,Math.min(A,n))}function _l(n,e){return(n%e+e)%e}function jd(n,e,A,t,i){return t+(n-e)*(i-t)/(A-e)}function Qd(n,e,A){return n!==e?(A-n)/(e-n):0}function Vs(n,e,A){return(1-A)*n+A*e}function ep(n,e,A,t){return Vs(n,e,1-Math.exp(-A*t))}function Ap(n,e=1){return e-Math.abs(_l(n,e*2)-e)}function tp(n,e,A){return n<=e?0:n>=A?1:(n=(n-e)/(A-e),n*n*(3-2*n))}function np(n,e,A){return n<=e?0:n>=A?1:(n=(n-e)/(A-e),n*n*n*(n*(n*6-15)+10))}function ip(n,e){return n+Math.floor(Math.random()*(e-n+1))}function sp(n,e){return n+Math.random()*(e-n)}function rp(n){return n*(.5-Math.random())}function op(n){n!==void 0&&(Xh=n);let e=Xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ap(n){return n*ks}function cp(n){return n*li}function lp(n){return(n&n-1)===0&&n!==0}function hp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function up(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fp(n,e,A,t,i){let s=Math.cos,r=Math.sin,o=s(A/2),a=r(A/2),c=s((e+t)/2),l=r((e+t)/2),h=s((e-t)/2),f=r((e-t)/2),u=s((t-e)/2),p=r((t-e)/2);switch(i){case"XYX":n.set(o*l,a*h,a*f,o*c);break;case"YZY":n.set(a*f,o*l,a*h,o*c);break;case"ZXZ":n.set(a*h,a*f,o*l,o*c);break;case"XZX":n.set(o*l,a*p,a*u,o*c);break;case"YXY":n.set(a*u,o*l,a*p,o*c);break;case"ZYZ":n.set(a*p,a*u,o*l,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tA(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ur={DEG2RAD:ks,RAD2DEG:li,generateUUID:wt,clamp:Oe,euclideanModulo:_l,mapLinear:jd,inverseLerp:Qd,lerp:Vs,damp:ep,pingpong:Ap,smoothstep:tp,smootherstep:np,randInt:ip,randFloat:sp,randFloatSpread:rp,seededRandom:op,degToRad:ap,radToDeg:cp,isPowerOfTwo:lp,ceilPowerOfTwo:hp,floorPowerOfTwo:up,setQuaternionFromProperEuler:fp,normalize:tA,denormalize:Ot},te=class n{constructor(e=0,A=0){n.prototype.isVector2=!0,this.x=e,this.y=A}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,A){return this.x=e,this.y=A,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let A=this.x,t=this.y,i=e.elements;return this.x=i[0]*A+i[3]*t+i[6],this.y=i[1]*A+i[4]*t+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,A){return this.x=Oe(this.x,e.x,A.x),this.y=Oe(this.y,e.y,A.y),this}clampScalar(e,A){return this.x=Oe(this.x,e,A),this.y=Oe(this.y,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Oe(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let A=Math.sqrt(this.lengthSq()*e.lengthSq());if(A===0)return Math.PI/2;let t=this.dot(e)/A;return Math.acos(Oe(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let A=this.x-e.x,t=this.y-e.y;return A*A+t*t}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this}rotateAround(e,A){let t=Math.cos(A),i=Math.sin(A),s=this.x-e.x,r=this.y-e.y;return this.x=s*t-r*i+e.x,this.y=s*i+r*t+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class n{constructor(e,A,t,i,s,r,o,a,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,A,t,i,s,r,o,a,c)}set(e,A,t,i,s,r,o,a,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=o,l[3]=A,l[4]=s,l[5]=a,l[6]=t,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let A=this.elements,t=e.elements;return A[0]=t[0],A[1]=t[1],A[2]=t[2],A[3]=t[3],A[4]=t[4],A[5]=t[5],A[6]=t[6],A[7]=t[7],A[8]=t[8],this}extractBasis(e,A,t){return e.setFromMatrix3Column(this,0),A.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let A=e.elements;return this.set(A[0],A[4],A[8],A[1],A[5],A[9],A[2],A[6],A[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,A){let t=e.elements,i=A.elements,s=this.elements,r=t[0],o=t[3],a=t[6],c=t[1],l=t[4],h=t[7],f=t[2],u=t[5],p=t[8],g=i[0],m=i[3],d=i[6],S=i[1],y=i[4],_=i[7],C=i[2],T=i[5],P=i[8];return s[0]=r*g+o*S+a*C,s[3]=r*m+o*y+a*T,s[6]=r*d+o*_+a*P,s[1]=c*g+l*S+h*C,s[4]=c*m+l*y+h*T,s[7]=c*d+l*_+h*P,s[2]=f*g+u*S+p*C,s[5]=f*m+u*y+p*T,s[8]=f*d+u*_+p*P,this}multiplyScalar(e){let A=this.elements;return A[0]*=e,A[3]*=e,A[6]*=e,A[1]*=e,A[4]*=e,A[7]*=e,A[2]*=e,A[5]*=e,A[8]*=e,this}determinant(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8];return A*r*l-A*o*c-t*s*l+t*o*a+i*s*c-i*r*a}invert(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],h=l*r-o*c,f=o*a-l*s,u=c*s-r*a,p=A*h+t*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(i*c-l*t)*g,e[2]=(o*t-i*r)*g,e[3]=f*g,e[4]=(l*A-i*a)*g,e[5]=(i*s-o*A)*g,e[6]=u*g,e[7]=(t*a-c*A)*g,e[8]=(r*A-t*s)*g,this}transpose(){let e,A=this.elements;return e=A[1],A[1]=A[3],A[3]=e,e=A[2],A[2]=A[6],A[6]=e,e=A[5],A[5]=A[7],A[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let A=this.elements;return e[0]=A[0],e[1]=A[3],e[2]=A[6],e[3]=A[1],e[4]=A[4],e[5]=A[7],e[6]=A[2],e[7]=A[5],e[8]=A[8],this}setUvTransform(e,A,t,i,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(t*a,t*c,-t*(a*r+c*o)+r+e,-i*c,i*a,-i*(-c*r+a*o)+o+A,0,0,1),this}scale(e,A){return this.premultiply(pc.makeScale(e,A)),this}rotate(e){return this.premultiply(pc.makeRotation(-e)),this}translate(e,A){return this.premultiply(pc.makeTranslation(e,A)),this}makeTranslation(e,A){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,A,0,0,1),this}makeRotation(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,-t,0,t,A,0,0,0,1),this}makeScale(e,A){return this.set(e,0,0,0,A,0,0,0,1),this}equals(e){let A=this.elements,t=e.elements;for(let i=0;i<9;i++)if(A[i]!==t[i])return!1;return!0}fromArray(e,A=0){for(let t=0;t<9;t++)this.elements[t]=e[t+A];return this}toArray(e=[],A=0){let t=this.elements;return e[A]=t[0],e[A+1]=t[1],e[A+2]=t[2],e[A+3]=t[3],e[A+4]=t[4],e[A+5]=t[5],e[A+6]=t[6],e[A+7]=t[7],e[A+8]=t[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pc=new Ue;function vl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $i(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xf(){let n=$i("canvas");return n.style.display="block",n}var qh={};function Br(n){n in qh||(qh[n]=!0,console.warn(n))}function _f(n,e,A){return new Promise(function(t,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,A);break;default:t()}}setTimeout(s,A)})}function vf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Yh=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let n={enabled:!0,workingColorSpace:GA,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===nA&&(i.r=pn(i.r),i.g=pn(i.g),i.b=pn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===nA&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wn?Xs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],A=[.2126,.7152,.0722],t=[.3127,.329];return n.define({[GA]:{primaries:e,whitePoint:t,transfer:Xs,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:A,workingColorSpaceConfig:{unpackColorSpace:fA},outputColorSpaceConfig:{drawingBufferColorSpace:fA}},[fA]:{primaries:e,whitePoint:t,transfer:nA,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:A,outputColorSpaceConfig:{drawingBufferColorSpace:fA}}}),n}var Ve=dp();function pn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Li,Io=class{static getDataURL(e,A="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Li===void 0&&(Li=$i("canvas")),Li.width=e.width,Li.height=e.height;let i=Li.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Li}return t.toDataURL(A)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let A=$i("canvas");A.width=e.width,A.height=e.height;let t=A.getContext("2d");t.drawImage(e,0,0,e.width,e.height);let i=t.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=pn(s[r]/255)*255;return t.putImageData(i,0,0),A}else if(e.data){let A=e.data.slice(0);for(let t=0;t<A.length;t++)A instanceof Uint8Array||A instanceof Uint8ClampedArray?A[t]=Math.floor(pn(A[t]/255)*255):A[t]=pn(A[t]);return{data:A,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pp=0,Ji=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=wt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let A=e===void 0||typeof e=="string";if(!A&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(mc(i[r].image)):s.push(mc(i[r]))}else s=mc(i);t.url=s}return A||(e.images[this.uuid]=t),t}};function mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Io.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mp=0,dA=class n extends mn{constructor(e=n.DEFAULT_IMAGE,A=n.DEFAULT_MAPPING,t=St,i=St,s=rA,r=ot,o=zA,a=dt,c=n.DEFAULT_ANISOTROPY,l=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=wt(),this.name="",this.source=new Ji(e),this.mipmaps=[],this.mapping=A,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let A=e===void 0||typeof e=="string";if(!A&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),A||(e.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bt:e.x=e.x-Math.floor(e.x);break;case St:e.x=e.x<0?0:1;break;case Fn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bt:e.y=e.y-Math.floor(e.y);break;case St:e.y=e.y<0?0:1;break;case Fn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dA.DEFAULT_IMAGE=null;dA.DEFAULT_MAPPING=al;dA.DEFAULT_ANISOTROPY=1;var Le=class n{constructor(e=0,A=0,t=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=A,this.z=t,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,A,t,i){return this.x=e,this.y=A,this.z=t,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;case 2:this.z=A;break;case 3:this.w=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this.z=e.z+A.z,this.w=e.w+A.w,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this.z+=e.z*A,this.w+=e.w*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this.z=e.z-A.z,this.w=e.w-A.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let A=this.x,t=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*A+r[4]*t+r[8]*i+r[12]*s,this.y=r[1]*A+r[5]*t+r[9]*i+r[13]*s,this.z=r[2]*A+r[6]*t+r[10]*i+r[14]*s,this.w=r[3]*A+r[7]*t+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let A=Math.sqrt(1-e.w*e.w);return A<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/A,this.y=e.y/A,this.z=e.z/A),this}setAxisAngleFromRotationMatrix(e){let A,t,i,s,a=e.elements,c=a[0],l=a[4],h=a[8],f=a[1],u=a[5],p=a[9],g=a[2],m=a[6],d=a[10];if(Math.abs(l-f)<.01&&Math.abs(h-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(h+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;A=Math.PI;let y=(c+1)/2,_=(u+1)/2,C=(d+1)/2,T=(l+f)/4,P=(h+g)/4,I=(p+m)/4;return y>_&&y>C?y<.01?(t=0,i=.707106781,s=.707106781):(t=Math.sqrt(y),i=T/t,s=P/t):_>C?_<.01?(t=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),t=T/i,s=I/i):C<.01?(t=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),t=P/s,i=I/s),this.set(t,i,s,A),this}let S=Math.sqrt((m-p)*(m-p)+(h-g)*(h-g)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(h-g)/S,this.z=(f-l)/S,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){let A=e.elements;return this.x=A[12],this.y=A[13],this.z=A[14],this.w=A[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,A){return this.x=Oe(this.x,e.x,A.x),this.y=Oe(this.y,e.y,A.y),this.z=Oe(this.z,e.z,A.z),this.w=Oe(this.w,e.w,A.w),this}clampScalar(e,A){return this.x=Oe(this.x,e,A),this.y=Oe(this.y,e,A),this.z=Oe(this.z,e,A),this.w=Oe(this.w,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Oe(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this.z+=(e.z-this.z)*A,this.w+=(e.w-this.w)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this.z=e.z+(A.z-e.z)*t,this.w=e.w+(A.w-e.w)*t,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this.z=e[A+2],this.w=e[A+3],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e[A+2]=this.z,e[A+3]=this.w,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this.z=e.getZ(A),this.w=e.getW(A),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lo=class extends mn{constructor(e=1,A=1,t={}){super(),this.isRenderTarget=!0,this.width=e,this.height=A,this.depth=t.depth?t.depth:1,this.scissor=new Le(0,0,e,A),this.scissorTest=!1,this.viewport=new Le(0,0,e,A);let i={width:e,height:A,depth:this.depth};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},t);let s=new dA(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);s.flipY=!1,s.generateMipmaps=t.generateMipmaps,s.internalFormat=t.internalFormat,this.textures=[];let r=t.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,A,t=1){if(this.width!==e||this.height!==A||this.depth!==t){this.width=e,this.height=A,this.depth=t;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=A,this.textures[i].image.depth=t;this.dispose()}this.viewport.set(0,0,e,A),this.scissor.set(0,0,e,A)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let A=0,t=e.textures.length;A<t;A++){this.textures[A]=e.textures[A].clone(),this.textures[A].isRenderTargetTexture=!0,this.textures[A].renderTarget=this;let i=Object.assign({},e.textures[A].image);this.textures[A].source=new Ji(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},IA=class extends Lo{constructor(e=1,A=1,t={}){super(e,A,t),this.isWebGLRenderTarget=!0}},ji=class extends dA{constructor(e=null,A=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:A,height:t,depth:i},this.magFilter=xA,this.minFilter=xA,this.wrapR=St,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ys=class extends IA{constructor(e=1,A=1,t=1,i={}){super(e,A,i),this.isWebGLArrayRenderTarget=!0,this.depth=t,this.texture=new ji(null,e,A,t),this.texture.isRenderTargetTexture=!0}},Uo=class extends dA{constructor(e=null,A=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:A,height:t,depth:i},this.magFilter=xA,this.minFilter=xA,this.wrapR=St,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tt=class{constructor(e=0,A=0,t=0,i=1){this.isQuaternion=!0,this._x=e,this._y=A,this._z=t,this._w=i}static slerpFlat(e,A,t,i,s,r,o){let a=t[i+0],c=t[i+1],l=t[i+2],h=t[i+3],f=s[r+0],u=s[r+1],p=s[r+2],g=s[r+3];if(o===0){e[A+0]=a,e[A+1]=c,e[A+2]=l,e[A+3]=h;return}if(o===1){e[A+0]=f,e[A+1]=u,e[A+2]=p,e[A+3]=g;return}if(h!==g||a!==f||c!==u||l!==p){let m=1-o,d=a*f+c*u+l*p+h*g,S=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let C=Math.sqrt(y),T=Math.atan2(C,d*S);m=Math.sin(m*T)/C,o=Math.sin(o*T)/C}let _=o*S;if(a=a*m+f*_,c=c*m+u*_,l=l*m+p*_,h=h*m+g*_,m===1-o){let C=1/Math.sqrt(a*a+c*c+l*l+h*h);a*=C,c*=C,l*=C,h*=C}}e[A]=a,e[A+1]=c,e[A+2]=l,e[A+3]=h}static multiplyQuaternionsFlat(e,A,t,i,s,r){let o=t[i],a=t[i+1],c=t[i+2],l=t[i+3],h=s[r],f=s[r+1],u=s[r+2],p=s[r+3];return e[A]=o*p+l*h+a*u-c*f,e[A+1]=a*p+l*f+c*h-o*u,e[A+2]=c*p+l*u+o*f-a*h,e[A+3]=l*p-o*h-a*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,A,t,i){return this._x=e,this._y=A,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,A=!0){let t=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,c=o(t/2),l=o(i/2),h=o(s/2),f=a(t/2),u=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=f*l*h+c*u*p,this._y=c*u*h-f*l*p,this._z=c*l*p+f*u*h,this._w=c*l*h-f*u*p;break;case"YXZ":this._x=f*l*h+c*u*p,this._y=c*u*h-f*l*p,this._z=c*l*p-f*u*h,this._w=c*l*h+f*u*p;break;case"ZXY":this._x=f*l*h-c*u*p,this._y=c*u*h+f*l*p,this._z=c*l*p+f*u*h,this._w=c*l*h-f*u*p;break;case"ZYX":this._x=f*l*h-c*u*p,this._y=c*u*h+f*l*p,this._z=c*l*p-f*u*h,this._w=c*l*h+f*u*p;break;case"YZX":this._x=f*l*h+c*u*p,this._y=c*u*h+f*l*p,this._z=c*l*p-f*u*h,this._w=c*l*h-f*u*p;break;case"XZY":this._x=f*l*h-c*u*p,this._y=c*u*h-f*l*p,this._z=c*l*p+f*u*h,this._w=c*l*h+f*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return A===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,A){let t=A/2,i=Math.sin(t);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(e){let A=e.elements,t=A[0],i=A[4],s=A[8],r=A[1],o=A[5],a=A[9],c=A[2],l=A[6],h=A[10],f=t+o+h;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(l-a)*u,this._y=(s-c)*u,this._z=(r-i)*u}else if(t>o&&t>h){let u=2*Math.sqrt(1+t-o-h);this._w=(l-a)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+c)/u}else if(o>h){let u=2*Math.sqrt(1+o-t-h);this._w=(s-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(a+l)/u}else{let u=2*Math.sqrt(1+h-t-o);this._w=(r-i)/u,this._x=(s+c)/u,this._y=(a+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,A){let t=e.dot(A)+1;return t<Number.EPSILON?(t=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=t):(this._x=0,this._y=-e.z,this._z=e.y,this._w=t)):(this._x=e.y*A.z-e.z*A.y,this._y=e.z*A.x-e.x*A.z,this._z=e.x*A.y-e.y*A.x,this._w=t),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,A){let t=this.angleTo(e);if(t===0)return this;let i=Math.min(1,A/t);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,A){let t=e._x,i=e._y,s=e._z,r=e._w,o=A._x,a=A._y,c=A._z,l=A._w;return this._x=t*l+r*o+i*c-s*a,this._y=i*l+r*a+s*o-t*c,this._z=s*l+r*c+t*a-i*o,this._w=r*l-t*o-i*a-s*c,this._onChangeCallback(),this}slerp(e,A){if(A===0)return this;if(A===1)return this.copy(e);let t=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+t*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=t,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-A;return this._w=u*r+A*this._w,this._x=u*t+A*this._x,this._y=u*i+A*this._y,this._z=u*s+A*this._z,this.normalize(),this}let c=Math.sqrt(a),l=Math.atan2(c,o),h=Math.sin((1-A)*l)/c,f=Math.sin(A*l)/c;return this._w=r*h+this._w*f,this._x=t*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,A,t){return this.copy(e).slerp(A,t)}random(){let e=2*Math.PI*Math.random(),A=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(A),s*Math.cos(A))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,A=0){return this._x=e[A],this._y=e[A+1],this._z=e[A+2],this._w=e[A+3],this._onChangeCallback(),this}toArray(e=[],A=0){return e[A]=this._x,e[A+1]=this._y,e[A+2]=this._z,e[A+3]=this._w,e}fromBufferAttribute(e,A){return this._x=e.getX(A),this._y=e.getY(A),this._z=e.getZ(A),this._w=e.getW(A),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(e=0,A=0,t=0){n.prototype.isVector3=!0,this.x=e,this.y=A,this.z=t}set(e,A,t){return t===void 0&&(t=this.z),this.x=e,this.y=A,this.z=t,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;case 2:this.z=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this.z=e.z+A.z,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this.z+=e.z*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this.z=e.z-A.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,A){return this.x=e.x*A.x,this.y=e.y*A.y,this.z=e.z*A.z,this}applyEuler(e){return this.applyQuaternion(Kh.setFromEuler(e))}applyAxisAngle(e,A){return this.applyQuaternion(Kh.setFromAxisAngle(e,A))}applyMatrix3(e){let A=this.x,t=this.y,i=this.z,s=e.elements;return this.x=s[0]*A+s[3]*t+s[6]*i,this.y=s[1]*A+s[4]*t+s[7]*i,this.z=s[2]*A+s[5]*t+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let A=this.x,t=this.y,i=this.z,s=e.elements,r=1/(s[3]*A+s[7]*t+s[11]*i+s[15]);return this.x=(s[0]*A+s[4]*t+s[8]*i+s[12])*r,this.y=(s[1]*A+s[5]*t+s[9]*i+s[13])*r,this.z=(s[2]*A+s[6]*t+s[10]*i+s[14])*r,this}applyQuaternion(e){let A=this.x,t=this.y,i=this.z,s=e.x,r=e.y,o=e.z,a=e.w,c=2*(r*i-o*t),l=2*(o*A-s*i),h=2*(s*t-r*A);return this.x=A+a*c+r*h-o*l,this.y=t+a*l+o*c-s*h,this.z=i+a*h+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let A=this.x,t=this.y,i=this.z,s=e.elements;return this.x=s[0]*A+s[4]*t+s[8]*i,this.y=s[1]*A+s[5]*t+s[9]*i,this.z=s[2]*A+s[6]*t+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,A){return this.x=Oe(this.x,e.x,A.x),this.y=Oe(this.y,e.y,A.y),this.z=Oe(this.z,e.z,A.z),this}clampScalar(e,A){return this.x=Oe(this.x,e,A),this.y=Oe(this.y,e,A),this.z=Oe(this.z,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Oe(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this.z+=(e.z-this.z)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this.z=e.z+(A.z-e.z)*t,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,A){let t=e.x,i=e.y,s=e.z,r=A.x,o=A.y,a=A.z;return this.x=i*a-s*o,this.y=s*r-t*a,this.z=t*o-i*r,this}projectOnVector(e){let A=e.lengthSq();if(A===0)return this.set(0,0,0);let t=e.dot(this)/A;return this.copy(e).multiplyScalar(t)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let A=Math.sqrt(this.lengthSq()*e.lengthSq());if(A===0)return Math.PI/2;let t=this.dot(e)/A;return Math.acos(Oe(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let A=this.x-e.x,t=this.y-e.y,i=this.z-e.z;return A*A+t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,A,t){let i=Math.sin(A)*e;return this.x=i*Math.sin(t),this.y=Math.cos(A)*e,this.z=i*Math.cos(t),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,A,t){return this.x=e*Math.sin(A),this.y=t,this.z=e*Math.cos(A),this}setFromMatrixPosition(e){let A=e.elements;return this.x=A[12],this.y=A[13],this.z=A[14],this}setFromMatrixScale(e){let A=this.setFromMatrixColumn(e,0).length(),t=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=A,this.y=t,this.z=i,this}setFromMatrixColumn(e,A){return this.fromArray(e.elements,A*4)}setFromMatrix3Column(e,A){return this.fromArray(e.elements,A*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this.z=e[A+2],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e[A+2]=this.z,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this.z=e.getZ(A),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,A=Math.random()*2-1,t=Math.sqrt(1-A*A);return this.x=t*Math.cos(e),this.y=A,this.z=t*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new R,Kh=new Tt,ht=class{constructor(e=new R(1/0,1/0,1/0),A=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=A}set(e,A){return this.min.copy(e),this.max.copy(A),this}setFromArray(e){this.makeEmpty();for(let A=0,t=e.length;A<t;A+=3)this.expandByPoint(Bt.fromArray(e,A));return this}setFromBufferAttribute(e){this.makeEmpty();for(let A=0,t=e.count;A<t;A++)this.expandByPoint(Bt.fromBufferAttribute(e,A));return this}setFromPoints(e){this.makeEmpty();for(let A=0,t=e.length;A<t;A++)this.expandByPoint(e[A]);return this}setFromCenterAndSize(e,A){let t=Bt.copy(A).multiplyScalar(.5);return this.min.copy(e).sub(t),this.max.copy(e).add(t),this}setFromObject(e,A=!1){return this.makeEmpty(),this.expandByObject(e,A)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,A=!1){e.updateWorldMatrix(!1,!1);let t=e.geometry;if(t!==void 0){let s=t.getAttribute("position");if(A===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Bt):Bt.fromBufferAttribute(s,r),Bt.applyMatrix4(e.matrixWorld),this.expandByPoint(Bt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],A);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,A){return A.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bt),Bt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let A,t;return e.normal.x>0?(A=e.normal.x*this.min.x,t=e.normal.x*this.max.x):(A=e.normal.x*this.max.x,t=e.normal.x*this.min.x),e.normal.y>0?(A+=e.normal.y*this.min.y,t+=e.normal.y*this.max.y):(A+=e.normal.y*this.max.y,t+=e.normal.y*this.min.y),e.normal.z>0?(A+=e.normal.z*this.min.z,t+=e.normal.z*this.max.z):(A+=e.normal.z*this.max.z,t+=e.normal.z*this.min.z),A<=-e.constant&&t>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Is),to.subVectors(this.max,Is),Ui.subVectors(e.a,Is),Bi.subVectors(e.b,Is),Ni.subVectors(e.c,Is),Pn.subVectors(Bi,Ui),Dn.subVectors(Ni,Bi),Ai.subVectors(Ui,Ni);let A=[0,-Pn.z,Pn.y,0,-Dn.z,Dn.y,0,-Ai.z,Ai.y,Pn.z,0,-Pn.x,Dn.z,0,-Dn.x,Ai.z,0,-Ai.x,-Pn.y,Pn.x,0,-Dn.y,Dn.x,0,-Ai.y,Ai.x,0];return!xc(A,Ui,Bi,Ni,to)||(A=[1,0,0,0,1,0,0,0,1],!xc(A,Ui,Bi,Ni,to))?!1:(no.crossVectors(Pn,Dn),A=[no.x,no.y,no.z],xc(A,Ui,Bi,Ni,to))}clampPoint(e,A){return A.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(on),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},on=[new R,new R,new R,new R,new R,new R,new R,new R],Bt=new R,Ao=new ht,Ui=new R,Bi=new R,Ni=new R,Pn=new R,Dn=new R,Ai=new R,Is=new R,to=new R,no=new R,ti=new R;function xc(n,e,A,t,i){for(let s=0,r=n.length-3;s<=r;s+=3){ti.fromArray(n,s);let o=i.x*Math.abs(ti.x)+i.y*Math.abs(ti.y)+i.z*Math.abs(ti.z),a=e.dot(ti),c=A.dot(ti),l=t.dot(ti);if(Math.max(-Math.max(a,c,l),Math.min(a,c,l))>o)return!1}return!0}var gp=new ht,Ls=new R,_c=new R,nt=class{constructor(e=new R,A=-1){this.isSphere=!0,this.center=e,this.radius=A}set(e,A){return this.center.copy(e),this.radius=A,this}setFromPoints(e,A){let t=this.center;A!==void 0?t.copy(A):gp.setFromPoints(e).getCenter(t);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,t.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let A=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=A*A}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,A){let t=this.center.distanceToSquared(e);return A.copy(e),t>this.radius*this.radius&&(A.sub(this.center).normalize(),A.multiplyScalar(this.radius).add(this.center)),A}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);let A=Ls.lengthSq();if(A>this.radius*this.radius){let t=Math.sqrt(A),i=(t-this.radius)*.5;this.center.addScaledVector(Ls,i/t),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(_c)),this.expandByPoint(Ls.copy(e.center).sub(_c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},an=new R,vc=new R,io=new R,In=new R,yc=new R,so=new R,Mc=new R,hi=class{constructor(e=new R,A=new R(0,0,-1)){this.origin=e,this.direction=A}set(e,A){return this.origin.copy(e),this.direction.copy(A),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,A){return A.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,an)),this}closestPointToPoint(e,A){A.subVectors(e,this.origin);let t=A.dot(this.direction);return t<0?A.copy(this.origin):A.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let A=an.subVectors(e,this.origin).dot(this.direction);return A<0?this.origin.distanceToSquared(e):(an.copy(this.origin).addScaledVector(this.direction,A),an.distanceToSquared(e))}distanceSqToSegment(e,A,t,i){vc.copy(e).add(A).multiplyScalar(.5),io.copy(A).sub(e).normalize(),In.copy(this.origin).sub(vc);let s=e.distanceTo(A)*.5,r=-this.direction.dot(io),o=In.dot(this.direction),a=-In.dot(io),c=In.lengthSq(),l=Math.abs(1-r*r),h,f,u,p;if(l>0)if(h=r*a-o,f=r*o-a,p=s*l,h>=0)if(f>=-p)if(f<=p){let g=1/l;h*=g,f*=g,u=h*(h+r*f+2*o)+f*(r*h+f+2*a)+c}else f=s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+c;else f=-s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+c;else f<=-p?(h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+f*(f+2*a)+c):f<=p?(h=0,f=Math.min(Math.max(-s,-a),s),u=f*(f+2*a)+c):(h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+f*(f+2*a)+c);else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+c;return t&&t.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(vc).addScaledVector(io,f),u}intersectSphere(e,A){an.subVectors(e.center,this.origin);let t=an.dot(this.direction),i=an.dot(an)-t*t,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=t-r,a=t+r;return a<0?null:o<0?this.at(a,A):this.at(o,A)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let A=e.normal.dot(this.direction);if(A===0)return e.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(e.normal)+e.constant)/A;return t>=0?t:null}intersectPlane(e,A){let t=this.distanceToPlane(e);return t===null?null:this.at(t,A)}intersectsPlane(e){let A=e.distanceToPoint(this.origin);return A===0||e.normal.dot(this.direction)*A<0}intersectBox(e,A){let t,i,s,r,o,a,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(t=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(t=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),l>=0?(s=(e.min.y-f.y)*l,r=(e.max.y-f.y)*l):(s=(e.max.y-f.y)*l,r=(e.min.y-f.y)*l),t>r||s>i||((s>t||isNaN(t))&&(t=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-f.z)*h,a=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,a=(e.min.z-f.z)*h),t>a||o>i)||((o>t||t!==t)&&(t=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(t>=0?t:i,A)}intersectsBox(e){return this.intersectBox(e,an)!==null}intersectTriangle(e,A,t,i,s){yc.subVectors(A,e),so.subVectors(t,e),Mc.crossVectors(yc,so);let r=this.direction.dot(Mc),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;In.subVectors(this.origin,e);let a=o*this.direction.dot(so.crossVectors(In,so));if(a<0)return null;let c=o*this.direction.dot(yc.cross(In));if(c<0||a+c>r)return null;let l=-o*In.dot(Mc);return l<0?null:this.at(l/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class n{constructor(e,A,t,i,s,r,o,a,c,l,h,f,u,p,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,A,t,i,s,r,o,a,c,l,h,f,u,p,g,m)}set(e,A,t,i,s,r,o,a,c,l,h,f,u,p,g,m){let d=this.elements;return d[0]=e,d[4]=A,d[8]=t,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=a,d[2]=c,d[6]=l,d[10]=h,d[14]=f,d[3]=u,d[7]=p,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let A=this.elements,t=e.elements;return A[0]=t[0],A[1]=t[1],A[2]=t[2],A[3]=t[3],A[4]=t[4],A[5]=t[5],A[6]=t[6],A[7]=t[7],A[8]=t[8],A[9]=t[9],A[10]=t[10],A[11]=t[11],A[12]=t[12],A[13]=t[13],A[14]=t[14],A[15]=t[15],this}copyPosition(e){let A=this.elements,t=e.elements;return A[12]=t[12],A[13]=t[13],A[14]=t[14],this}setFromMatrix3(e){let A=e.elements;return this.set(A[0],A[3],A[6],0,A[1],A[4],A[7],0,A[2],A[5],A[8],0,0,0,0,1),this}extractBasis(e,A,t){return e.setFromMatrixColumn(this,0),A.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(e,A,t){return this.set(e.x,A.x,t.x,0,e.y,A.y,t.y,0,e.z,A.z,t.z,0,0,0,0,1),this}extractRotation(e){let A=this.elements,t=e.elements,i=1/Fi.setFromMatrixColumn(e,0).length(),s=1/Fi.setFromMatrixColumn(e,1).length(),r=1/Fi.setFromMatrixColumn(e,2).length();return A[0]=t[0]*i,A[1]=t[1]*i,A[2]=t[2]*i,A[3]=0,A[4]=t[4]*s,A[5]=t[5]*s,A[6]=t[6]*s,A[7]=0,A[8]=t[8]*r,A[9]=t[9]*r,A[10]=t[10]*r,A[11]=0,A[12]=0,A[13]=0,A[14]=0,A[15]=1,this}makeRotationFromEuler(e){let A=this.elements,t=e.x,i=e.y,s=e.z,r=Math.cos(t),o=Math.sin(t),a=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=r*l,u=r*h,p=o*l,g=o*h;A[0]=a*l,A[4]=-a*h,A[8]=c,A[1]=u+p*c,A[5]=f-g*c,A[9]=-o*a,A[2]=g-f*c,A[6]=p+u*c,A[10]=r*a}else if(e.order==="YXZ"){let f=a*l,u=a*h,p=c*l,g=c*h;A[0]=f+g*o,A[4]=p*o-u,A[8]=r*c,A[1]=r*h,A[5]=r*l,A[9]=-o,A[2]=u*o-p,A[6]=g+f*o,A[10]=r*a}else if(e.order==="ZXY"){let f=a*l,u=a*h,p=c*l,g=c*h;A[0]=f-g*o,A[4]=-r*h,A[8]=p+u*o,A[1]=u+p*o,A[5]=r*l,A[9]=g-f*o,A[2]=-r*c,A[6]=o,A[10]=r*a}else if(e.order==="ZYX"){let f=r*l,u=r*h,p=o*l,g=o*h;A[0]=a*l,A[4]=p*c-u,A[8]=f*c+g,A[1]=a*h,A[5]=g*c+f,A[9]=u*c-p,A[2]=-c,A[6]=o*a,A[10]=r*a}else if(e.order==="YZX"){let f=r*a,u=r*c,p=o*a,g=o*c;A[0]=a*l,A[4]=g-f*h,A[8]=p*h+u,A[1]=h,A[5]=r*l,A[9]=-o*l,A[2]=-c*l,A[6]=u*h+p,A[10]=f-g*h}else if(e.order==="XZY"){let f=r*a,u=r*c,p=o*a,g=o*c;A[0]=a*l,A[4]=-h,A[8]=c*l,A[1]=f*h+g,A[5]=r*l,A[9]=u*h-p,A[2]=p*h-u,A[6]=o*l,A[10]=g*h+f}return A[3]=0,A[7]=0,A[11]=0,A[12]=0,A[13]=0,A[14]=0,A[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xp,e,_p)}lookAt(e,A,t){let i=this.elements;return ct.subVectors(e,A),ct.lengthSq()===0&&(ct.z=1),ct.normalize(),Ln.crossVectors(t,ct),Ln.lengthSq()===0&&(Math.abs(t.z)===1?ct.x+=1e-4:ct.z+=1e-4,ct.normalize(),Ln.crossVectors(t,ct)),Ln.normalize(),ro.crossVectors(ct,Ln),i[0]=Ln.x,i[4]=ro.x,i[8]=ct.x,i[1]=Ln.y,i[5]=ro.y,i[9]=ct.y,i[2]=Ln.z,i[6]=ro.z,i[10]=ct.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,A){let t=e.elements,i=A.elements,s=this.elements,r=t[0],o=t[4],a=t[8],c=t[12],l=t[1],h=t[5],f=t[9],u=t[13],p=t[2],g=t[6],m=t[10],d=t[14],S=t[3],y=t[7],_=t[11],C=t[15],T=i[0],P=i[4],I=i[8],w=i[12],x=i[1],E=i[5],N=i[9],O=i[13],G=i[2],K=i[6],W=i[10],q=i[14],z=i[3],ee=i[7],le=i[11],xe=i[15];return s[0]=r*T+o*x+a*G+c*z,s[4]=r*P+o*E+a*K+c*ee,s[8]=r*I+o*N+a*W+c*le,s[12]=r*w+o*O+a*q+c*xe,s[1]=l*T+h*x+f*G+u*z,s[5]=l*P+h*E+f*K+u*ee,s[9]=l*I+h*N+f*W+u*le,s[13]=l*w+h*O+f*q+u*xe,s[2]=p*T+g*x+m*G+d*z,s[6]=p*P+g*E+m*K+d*ee,s[10]=p*I+g*N+m*W+d*le,s[14]=p*w+g*O+m*q+d*xe,s[3]=S*T+y*x+_*G+C*z,s[7]=S*P+y*E+_*K+C*ee,s[11]=S*I+y*N+_*W+C*le,s[15]=S*w+y*O+_*q+C*xe,this}multiplyScalar(e){let A=this.elements;return A[0]*=e,A[4]*=e,A[8]*=e,A[12]*=e,A[1]*=e,A[5]*=e,A[9]*=e,A[13]*=e,A[2]*=e,A[6]*=e,A[10]*=e,A[14]*=e,A[3]*=e,A[7]*=e,A[11]*=e,A[15]*=e,this}determinant(){let e=this.elements,A=e[0],t=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],c=e[13],l=e[2],h=e[6],f=e[10],u=e[14],p=e[3],g=e[7],m=e[11],d=e[15];return p*(+s*a*h-i*c*h-s*o*f+t*c*f+i*o*u-t*a*u)+g*(+A*a*u-A*c*f+s*r*f-i*r*u+i*c*l-s*a*l)+m*(+A*c*h-A*o*u-s*r*h+t*r*u+s*o*l-t*c*l)+d*(-i*o*l-A*a*h+A*o*f+i*r*h-t*r*f+t*a*l)}transpose(){let e=this.elements,A;return A=e[1],e[1]=e[4],e[4]=A,A=e[2],e[2]=e[8],e[8]=A,A=e[6],e[6]=e[9],e[9]=A,A=e[3],e[3]=e[12],e[12]=A,A=e[7],e[7]=e[13],e[13]=A,A=e[11],e[11]=e[14],e[14]=A,this}setPosition(e,A,t){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=A,i[14]=t),this}invert(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],h=e[9],f=e[10],u=e[11],p=e[12],g=e[13],m=e[14],d=e[15],S=h*m*c-g*f*c+g*a*u-o*m*u-h*a*d+o*f*d,y=p*f*c-l*m*c-p*a*u+r*m*u+l*a*d-r*f*d,_=l*g*c-p*h*c+p*o*u-r*g*u-l*o*d+r*h*d,C=p*h*a-l*g*a-p*o*f+r*g*f+l*o*m-r*h*m,T=A*S+t*y+i*_+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=S*P,e[1]=(g*f*s-h*m*s-g*i*u+t*m*u+h*i*d-t*f*d)*P,e[2]=(o*m*s-g*a*s+g*i*c-t*m*c-o*i*d+t*a*d)*P,e[3]=(h*a*s-o*f*s-h*i*c+t*f*c+o*i*u-t*a*u)*P,e[4]=y*P,e[5]=(l*m*s-p*f*s+p*i*u-A*m*u-l*i*d+A*f*d)*P,e[6]=(p*a*s-r*m*s-p*i*c+A*m*c+r*i*d-A*a*d)*P,e[7]=(r*f*s-l*a*s+l*i*c-A*f*c-r*i*u+A*a*u)*P,e[8]=_*P,e[9]=(p*h*s-l*g*s-p*t*u+A*g*u+l*t*d-A*h*d)*P,e[10]=(r*g*s-p*o*s+p*t*c-A*g*c-r*t*d+A*o*d)*P,e[11]=(l*o*s-r*h*s-l*t*c+A*h*c+r*t*u-A*o*u)*P,e[12]=C*P,e[13]=(l*g*i-p*h*i+p*t*f-A*g*f-l*t*m+A*h*m)*P,e[14]=(p*o*i-r*g*i-p*t*a+A*g*a+r*t*m-A*o*m)*P,e[15]=(r*h*i-l*o*i+l*t*a-A*h*a-r*t*f+A*o*f)*P,this}scale(e){let A=this.elements,t=e.x,i=e.y,s=e.z;return A[0]*=t,A[4]*=i,A[8]*=s,A[1]*=t,A[5]*=i,A[9]*=s,A[2]*=t,A[6]*=i,A[10]*=s,A[3]*=t,A[7]*=i,A[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,A=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],t=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(A,t,i))}makeTranslation(e,A,t){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,A,0,0,1,t,0,0,0,1),this}makeRotationX(e){let A=Math.cos(e),t=Math.sin(e);return this.set(1,0,0,0,0,A,-t,0,0,t,A,0,0,0,0,1),this}makeRotationY(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,0,t,0,0,1,0,0,-t,0,A,0,0,0,0,1),this}makeRotationZ(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,-t,0,0,t,A,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,A){let t=Math.cos(A),i=Math.sin(A),s=1-t,r=e.x,o=e.y,a=e.z,c=s*r,l=s*o;return this.set(c*r+t,c*o-i*a,c*a+i*o,0,c*o+i*a,l*o+t,l*a-i*r,0,c*a-i*o,l*a+i*r,s*a*a+t,0,0,0,0,1),this}makeScale(e,A,t){return this.set(e,0,0,0,0,A,0,0,0,0,t,0,0,0,0,1),this}makeShear(e,A,t,i,s,r){return this.set(1,t,s,0,e,1,r,0,A,i,1,0,0,0,0,1),this}compose(e,A,t){let i=this.elements,s=A._x,r=A._y,o=A._z,a=A._w,c=s+s,l=r+r,h=o+o,f=s*c,u=s*l,p=s*h,g=r*l,m=r*h,d=o*h,S=a*c,y=a*l,_=a*h,C=t.x,T=t.y,P=t.z;return i[0]=(1-(g+d))*C,i[1]=(u+_)*C,i[2]=(p-y)*C,i[3]=0,i[4]=(u-_)*T,i[5]=(1-(f+d))*T,i[6]=(m+S)*T,i[7]=0,i[8]=(p+y)*P,i[9]=(m-S)*P,i[10]=(1-(f+g))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,A,t){let i=this.elements,s=Fi.set(i[0],i[1],i[2]).length(),r=Fi.set(i[4],i[5],i[6]).length(),o=Fi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Nt.copy(this);let c=1/s,l=1/r,h=1/o;return Nt.elements[0]*=c,Nt.elements[1]*=c,Nt.elements[2]*=c,Nt.elements[4]*=l,Nt.elements[5]*=l,Nt.elements[6]*=l,Nt.elements[8]*=h,Nt.elements[9]*=h,Nt.elements[10]*=h,A.setFromRotationMatrix(Nt),t.x=s,t.y=r,t.z=o,this}makePerspective(e,A,t,i,s,r,o=Yt){let a=this.elements,c=2*s/(A-e),l=2*s/(t-i),h=(A+e)/(A-e),f=(t+i)/(t-i),u,p;if(o===Yt)u=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(o===qs)u=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=l,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=p,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,A,t,i,s,r,o=Yt){let a=this.elements,c=1/(A-e),l=1/(t-i),h=1/(r-s),f=(A+e)*c,u=(t+i)*l,p,g;if(o===Yt)p=(r+s)*h,g=-2*h;else if(o===qs)p=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-f,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=g,a[14]=-p,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let A=this.elements,t=e.elements;for(let i=0;i<16;i++)if(A[i]!==t[i])return!1;return!0}fromArray(e,A=0){for(let t=0;t<16;t++)this.elements[t]=e[t+A];return this}toArray(e=[],A=0){let t=this.elements;return e[A]=t[0],e[A+1]=t[1],e[A+2]=t[2],e[A+3]=t[3],e[A+4]=t[4],e[A+5]=t[5],e[A+6]=t[6],e[A+7]=t[7],e[A+8]=t[8],e[A+9]=t[9],e[A+10]=t[10],e[A+11]=t[11],e[A+12]=t[12],e[A+13]=t[13],e[A+14]=t[14],e[A+15]=t[15],e}},Fi=new R,Nt=new be,xp=new R(0,0,0),_p=new R(1,1,1),Ln=new R,ro=new R,ct=new R,$h=new be,Jh=new Tt,zt=class n{constructor(e=0,A=0,t=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=A,this._z=t,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,A,t,i=this._order){return this._x=e,this._y=A,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,A=this._order,t=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],c=i[5],l=i[9],h=i[2],f=i[6],u=i[10];switch(A){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+A)}return this._order=A,t===!0&&this._onChangeCallback(),this}setFromQuaternion(e,A,t){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,A,t)}setFromVector3(e,A=this._order){return this.set(e.x,e.y,e.z,A)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],A=0){return e[A]=this._x,e[A+1]=this._y,e[A+2]=this._z,e[A+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zt.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vp=0,jh=new R,Oi=new Tt,cn=new be,oo=new R,Us=new R,yp=new R,Mp=new Tt,Qh=new R(1,0,0),eu=new R(0,1,0),Au=new R(0,0,1),tu={type:"added"},Sp={type:"removed"},Hi={type:"childadded",child:null},Sc={type:"childremoved",child:null},hA=class n extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=wt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new R,A=new zt,t=new Tt,i=new R(1,1,1);function s(){t.setFromEuler(A,!1)}function r(){A.setFromQuaternion(t,void 0,!1)}A._onChange(s),t._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:A},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new Ue}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,A){this.quaternion.setFromAxisAngle(e,A)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,A){return Oi.setFromAxisAngle(e,A),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,A){return Oi.setFromAxisAngle(e,A),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Qh,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,A){return jh.copy(e).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(A)),this}translateX(e){return this.translateOnAxis(Qh,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(e,A,t){e.isVector3?oo.copy(e):oo.set(e,A,t);let i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(Us,oo,this.up):cn.lookAt(oo,Us,this.up),this.quaternion.setFromRotationMatrix(cn),i&&(cn.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(cn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.add(arguments[A]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tu),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let A=this.children.indexOf(e);return A!==-1&&(e.parent=null,this.children.splice(A,1),e.dispatchEvent(Sp),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tu),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,A){if(this[e]===A)return this;for(let t=0,i=this.children.length;t<i;t++){let r=this.children[t].getObjectByProperty(e,A);if(r!==void 0)return r}}getObjectsByProperty(e,A,t=[]){this[e]===A&&t.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,A,t);return t}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let A=this.matrixWorld.elements;return e.set(A[8],A[9],A[10]).normalize()}raycast(){}traverse(e){e(this);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].traverseVisible(e)}traverseAncestors(e){let A=this.parent;A!==null&&(e(A),A.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].updateMatrixWorld(e)}updateWorldMatrix(e,A){let t=this.parent;if(e===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),A===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let A=e===void 0||typeof e=="string",t={};A&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,l=a.length;c<l;c++){let h=a[c];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(A){let o=r(e.geometries),a=r(e.materials),c=r(e.textures),l=r(e.images),h=r(e.shapes),f=r(e.skeletons),u=r(e.animations),p=r(e.nodes);o.length>0&&(t.geometries=o),a.length>0&&(t.materials=a),c.length>0&&(t.textures=c),l.length>0&&(t.images=l),h.length>0&&(t.shapes=h),f.length>0&&(t.skeletons=f),u.length>0&&(t.animations=u),p.length>0&&(t.nodes=p)}return t.object=i,t;function r(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,A=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),A===!0)for(let t=0;t<e.children.length;t++){let i=e.children[t];this.add(i.clone())}return this}};hA.DEFAULT_UP=new R(0,1,0);hA.DEFAULT_MATRIX_AUTO_UPDATE=!0;hA.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ft=new R,ln=new R,wc=new R,hn=new R,zi=new R,ki=new R,nu=new R,bc=new R,Tc=new R,Ec=new R,Rc=new Le,Cc=new Le,Pc=new Le,Nn=class n{constructor(e=new R,A=new R,t=new R){this.a=e,this.b=A,this.c=t}static getNormal(e,A,t,i){i.subVectors(t,A),Ft.subVectors(e,A),i.cross(Ft);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,A,t,i,s){Ft.subVectors(i,A),ln.subVectors(t,A),wc.subVectors(e,A);let r=Ft.dot(Ft),o=Ft.dot(ln),a=Ft.dot(wc),c=ln.dot(ln),l=ln.dot(wc),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,u=(c*a-o*l)*f,p=(r*l-o*a)*f;return s.set(1-u-p,p,u)}static containsPoint(e,A,t,i){return this.getBarycoord(e,A,t,i,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(e,A,t,i,s,r,o,a){return this.getBarycoord(e,A,t,i,hn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,hn.x),a.addScaledVector(r,hn.y),a.addScaledVector(o,hn.z),a)}static getInterpolatedAttribute(e,A,t,i,s,r){return Rc.setScalar(0),Cc.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(e,A),Cc.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Rc,s.x),r.addScaledVector(Cc,s.y),r.addScaledVector(Pc,s.z),r}static isFrontFacing(e,A,t,i){return Ft.subVectors(t,A),ln.subVectors(e,A),Ft.cross(ln).dot(i)<0}set(e,A,t){return this.a.copy(e),this.b.copy(A),this.c.copy(t),this}setFromPointsAndIndices(e,A,t,i){return this.a.copy(e[A]),this.b.copy(e[t]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,A,t,i){return this.a.fromBufferAttribute(e,A),this.b.fromBufferAttribute(e,t),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ft.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Ft.cross(ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,A){return n.getBarycoord(e,this.a,this.b,this.c,A)}getInterpolation(e,A,t,i,s){return n.getInterpolation(e,this.a,this.b,this.c,A,t,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,A){let t=this.a,i=this.b,s=this.c,r,o;zi.subVectors(i,t),ki.subVectors(s,t),bc.subVectors(e,t);let a=zi.dot(bc),c=ki.dot(bc);if(a<=0&&c<=0)return A.copy(t);Tc.subVectors(e,i);let l=zi.dot(Tc),h=ki.dot(Tc);if(l>=0&&h<=l)return A.copy(i);let f=a*h-l*c;if(f<=0&&a>=0&&l<=0)return r=a/(a-l),A.copy(t).addScaledVector(zi,r);Ec.subVectors(e,s);let u=zi.dot(Ec),p=ki.dot(Ec);if(p>=0&&u<=p)return A.copy(s);let g=u*c-a*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),A.copy(t).addScaledVector(ki,o);let m=l*p-u*h;if(m<=0&&h-l>=0&&u-p>=0)return nu.subVectors(s,i),o=(h-l)/(h-l+(u-p)),A.copy(i).addScaledVector(nu,o);let d=1/(m+g+f);return r=g*d,o=f*d,A.copy(t).addScaledVector(zi,r).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Dc(n,e,A){return A<0&&(A+=1),A>1&&(A-=1),A<1/6?n+(e-n)*6*A:A<1/2?e:A<2/3?n+(e-n)*6*(2/3-A):n}var Me=class{constructor(e,A,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,A,t)}set(e,A,t){if(A===void 0&&t===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,A,t);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,A=fA){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.toWorkingColorSpace(this,A),this}setRGB(e,A,t,i=Ve.workingColorSpace){return this.r=e,this.g=A,this.b=t,Ve.toWorkingColorSpace(this,i),this}setHSL(e,A,t,i=Ve.workingColorSpace){if(e=_l(e,1),A=Oe(A,0,1),t=Oe(t,0,1),A===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+A):t+A-t*A,r=2*t-s;this.r=Dc(r,s,e+1/3),this.g=Dc(r,s,e),this.b=Dc(r,s,e-1/3)}return Ve.toWorkingColorSpace(this,i),this}setStyle(e,A=fA){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,A);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,A);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,A);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,A);if(r===6)return this.setHex(parseInt(s,16),A);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,A);return this}setColorName(e,A=fA){let t=Mf[e.toLowerCase()];return t!==void 0?this.setHex(t,A):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fA){return Ve.fromWorkingColorSpace(ZA.copy(this),e),Math.round(Oe(ZA.r*255,0,255))*65536+Math.round(Oe(ZA.g*255,0,255))*256+Math.round(Oe(ZA.b*255,0,255))}getHexString(e=fA){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,A=Ve.workingColorSpace){Ve.fromWorkingColorSpace(ZA.copy(this),A);let t=ZA.r,i=ZA.g,s=ZA.b,r=Math.max(t,i,s),o=Math.min(t,i,s),a,c,l=(o+r)/2;if(o===r)a=0,c=0;else{let h=r-o;switch(c=l<=.5?h/(r+o):h/(2-r-o),r){case t:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-t)/h+2;break;case s:a=(t-i)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=l,e}getRGB(e,A=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(ZA.copy(this),A),e.r=ZA.r,e.g=ZA.g,e.b=ZA.b,e}getStyle(e=fA){Ve.fromWorkingColorSpace(ZA.copy(this),e);let A=ZA.r,t=ZA.g,i=ZA.b;return e!==fA?`color(${e} ${A.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(A*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(e,A,t){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+A,Un.l+t)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,A){return this.r=e.r+A.r,this.g=e.g+A.g,this.b=e.b+A.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,A){return this.r+=(e.r-this.r)*A,this.g+=(e.g-this.g)*A,this.b+=(e.b-this.b)*A,this}lerpColors(e,A,t){return this.r=e.r+(A.r-e.r)*t,this.g=e.g+(A.g-e.g)*t,this.b=e.b+(A.b-e.b)*t,this}lerpHSL(e,A){this.getHSL(Un),e.getHSL(ao);let t=Vs(Un.h,ao.h,A),i=Vs(Un.s,ao.s,A),s=Vs(Un.l,ao.l,A);return this.setHSL(t,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let A=this.r,t=this.g,i=this.b,s=e.elements;return this.r=s[0]*A+s[3]*t+s[6]*i,this.g=s[1]*A+s[4]*t+s[7]*i,this.b=s[2]*A+s[5]*t+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,A=0){return this.r=e[A],this.g=e[A+1],this.b=e[A+2],this}toArray(e=[],A=0){return e[A]=this.r,e[A+1]=this.g,e[A+2]=this.b,e}fromBufferAttribute(e,A){return this.r=e.getX(A),this.g=e.getY(A),this.b=e.getZ(A),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ZA=new Me;Me.NAMES=Mf;var wp=0,it=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=wt(),this.name="",this.type="Material",this.blending=ri,this.side=Ht,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Zi,this.blendEquation=Zt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let A in e){let t=e[A];if(t===void 0){console.warn(`THREE.Material: parameter '${A}' has value of undefined.`);continue}let i=this[A];if(i===void 0){console.warn(`THREE.Material: '${A}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[A]=t}}toJSON(e){let A=e===void 0||typeof e=="string";A&&(e={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(e).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(e).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(e).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(e).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(e).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(t.blending=this.blending),this.side!==Ht&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==Po&&(t.blendSrc=this.blendSrc),this.blendDst!==Zi&&(t.blendDst=this.blendDst),this.blendEquation!==Zt&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==oi&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(t.stencilFail=this.stencilFail),this.stencilZFail!==si&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(A){let s=i(e.textures),r=i(e.images);s.length>0&&(t.textures=s),r.length>0&&(t.images=r)}return t}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let A=e.clippingPlanes,t=null;if(A!==null){let i=A.length;t=new Array(i);for(let s=0;s!==i;++s)t[s]=A[s].clone()}return this.clippingPlanes=t,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},st=class extends it{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fn=bp();function bp(){let n=new ArrayBuffer(4),e=new Float32Array(n),A=new Uint32Array(n),t=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(t[a]=0,t[a|256]=32768,i[a]=24,i[a|256]=24):c<-14?(t[a]=1024>>-c-14,t[a|256]=1024>>-c-14|32768,i[a]=-c-1,i[a|256]=-c-1):c<=15?(t[a]=c+15<<10,t[a|256]=c+15<<10|32768,i[a]=13,i[a|256]=13):c<128?(t[a]=31744,t[a|256]=64512,i[a]=24,i[a|256]=24):(t[a]=31744,t[a|256]=64512,i[a]=13,i[a|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,l=0;for(;(c&8388608)===0;)c<<=1,l-=8388608;c&=-8388609,l+=947912704,s[a]=c|l}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)r[a]=a<<23;r[31]=1199570944,r[32]=2147483648;for(let a=33;a<63;++a)r[a]=2147483648+(a-32<<23);r[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(o[a]=1024);return{floatView:e,uint32View:A,baseTable:t,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:o}}function Tp(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Oe(n,-65504,65504),fn.floatView[0]=n;let e=fn.uint32View[0],A=e>>23&511;return fn.baseTable[A]+((e&8388607)>>fn.shiftTable[A])}function Ep(n){let e=n>>10;return fn.uint32View[0]=fn.mantissaTable[fn.offsetTable[e]+(n&1023)]+fn.exponentTable[e],fn.floatView[0]}var Ks=class{static toHalfFloat(e){return Tp(e)}static fromHalfFloat(e){return Ep(e)}},PA=new R,co=new te,Rp=0,sA=class{constructor(e,A,t=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=A,this.count=e!==void 0?e.length/A:0,this.normalized=t,this.usage=Do,this.updateRanges=[],this.gpuType=Rt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,A){this.updateRanges.push({start:e,count:A})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,A,t){e*=this.itemSize,t*=A.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=A.array[t+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let A=0,t=this.count;A<t;A++)co.fromBufferAttribute(this,A),co.applyMatrix3(e),this.setXY(A,co.x,co.y);else if(this.itemSize===3)for(let A=0,t=this.count;A<t;A++)PA.fromBufferAttribute(this,A),PA.applyMatrix3(e),this.setXYZ(A,PA.x,PA.y,PA.z);return this}applyMatrix4(e){for(let A=0,t=this.count;A<t;A++)PA.fromBufferAttribute(this,A),PA.applyMatrix4(e),this.setXYZ(A,PA.x,PA.y,PA.z);return this}applyNormalMatrix(e){for(let A=0,t=this.count;A<t;A++)PA.fromBufferAttribute(this,A),PA.applyNormalMatrix(e),this.setXYZ(A,PA.x,PA.y,PA.z);return this}transformDirection(e){for(let A=0,t=this.count;A<t;A++)PA.fromBufferAttribute(this,A),PA.transformDirection(e),this.setXYZ(A,PA.x,PA.y,PA.z);return this}set(e,A=0){return this.array.set(e,A),this}getComponent(e,A){let t=this.array[e*this.itemSize+A];return this.normalized&&(t=Ot(t,this.array)),t}setComponent(e,A,t){return this.normalized&&(t=tA(t,this.array)),this.array[e*this.itemSize+A]=t,this}getX(e){let A=this.array[e*this.itemSize];return this.normalized&&(A=Ot(A,this.array)),A}setX(e,A){return this.normalized&&(A=tA(A,this.array)),this.array[e*this.itemSize]=A,this}getY(e){let A=this.array[e*this.itemSize+1];return this.normalized&&(A=Ot(A,this.array)),A}setY(e,A){return this.normalized&&(A=tA(A,this.array)),this.array[e*this.itemSize+1]=A,this}getZ(e){let A=this.array[e*this.itemSize+2];return this.normalized&&(A=Ot(A,this.array)),A}setZ(e,A){return this.normalized&&(A=tA(A,this.array)),this.array[e*this.itemSize+2]=A,this}getW(e){let A=this.array[e*this.itemSize+3];return this.normalized&&(A=Ot(A,this.array)),A}setW(e,A){return this.normalized&&(A=tA(A,this.array)),this.array[e*this.itemSize+3]=A,this}setXY(e,A,t){return e*=this.itemSize,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array)),this.array[e+0]=A,this.array[e+1]=t,this}setXYZ(e,A,t,i){return e*=this.itemSize,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array),i=tA(i,this.array)),this.array[e+0]=A,this.array[e+1]=t,this.array[e+2]=i,this}setXYZW(e,A,t,i,s){return e*=this.itemSize,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array),i=tA(i,this.array),s=tA(s,this.array)),this.array[e+0]=A,this.array[e+1]=t,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Do&&(e.usage=this.usage),e}};var $s=class extends sA{constructor(e,A,t){super(new Uint16Array(e),A,t)}};var Js=class extends sA{constructor(e,A,t){super(new Uint32Array(e),A,t)}};var SA=class extends sA{constructor(e,A,t){super(new Float32Array(e),A,t)}},Cp=0,yt=new be,Ic=new hA,Vi=new R,lt=new ht,Bs=new ht,FA=new R,DA=class n extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=wt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vl(e)?Js:$s)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,A){return this.attributes[e]=A,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,A,t=0){this.groups.push({start:e,count:A,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(e,A){this.drawRange.start=e,this.drawRange.count=A}applyMatrix4(e){let A=this.attributes.position;A!==void 0&&(A.applyMatrix4(e),A.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new Ue().getNormalMatrix(e);t.applyNormalMatrix(s),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yt.makeRotationFromQuaternion(e),this.applyMatrix4(yt),this}rotateX(e){return yt.makeRotationX(e),this.applyMatrix4(yt),this}rotateY(e){return yt.makeRotationY(e),this.applyMatrix4(yt),this}rotateZ(e){return yt.makeRotationZ(e),this.applyMatrix4(yt),this}translate(e,A,t){return yt.makeTranslation(e,A,t),this.applyMatrix4(yt),this}scale(e,A,t){return yt.makeScale(e,A,t),this.applyMatrix4(yt),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let A=this.getAttribute("position");if(A===void 0){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}this.setAttribute("position",new SA(t,3))}else{let t=Math.min(e.length,A.count);for(let i=0;i<t;i++){let s=e[i];A.setXYZ(i,s.x,s.y,s.z||0)}e.length>A.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),A.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ht);let e=this.attributes.position,A=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),A)for(let t=0,i=A.length;t<i;t++){let s=A[t];lt.setFromBufferAttribute(s),this.morphTargetsRelative?(FA.addVectors(this.boundingBox.min,lt.min),this.boundingBox.expandByPoint(FA),FA.addVectors(this.boundingBox.max,lt.max),this.boundingBox.expandByPoint(FA)):(this.boundingBox.expandByPoint(lt.min),this.boundingBox.expandByPoint(lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nt);let e=this.attributes.position,A=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let t=this.boundingSphere.center;if(lt.setFromBufferAttribute(e),A)for(let s=0,r=A.length;s<r;s++){let o=A[s];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(FA.addVectors(lt.min,Bs.min),lt.expandByPoint(FA),FA.addVectors(lt.max,Bs.max),lt.expandByPoint(FA)):(lt.expandByPoint(Bs.min),lt.expandByPoint(Bs.max))}lt.getCenter(t);let i=0;for(let s=0,r=e.count;s<r;s++)FA.fromBufferAttribute(e,s),i=Math.max(i,t.distanceToSquared(FA));if(A)for(let s=0,r=A.length;s<r;s++){let o=A[s],a=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)FA.fromBufferAttribute(o,c),a&&(Vi.fromBufferAttribute(e,c),FA.add(Vi)),i=Math.max(i,t.distanceToSquared(FA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,A=this.attributes;if(e===null||A.position===void 0||A.normal===void 0||A.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=A.position,i=A.normal,s=A.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sA(new Float32Array(4*t.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let I=0;I<t.count;I++)o[I]=new R,a[I]=new R;let c=new R,l=new R,h=new R,f=new te,u=new te,p=new te,g=new R,m=new R;function d(I,w,x){c.fromBufferAttribute(t,I),l.fromBufferAttribute(t,w),h.fromBufferAttribute(t,x),f.fromBufferAttribute(s,I),u.fromBufferAttribute(s,w),p.fromBufferAttribute(s,x),l.sub(c),h.sub(c),u.sub(f),p.sub(f);let E=1/(u.x*p.y-p.x*u.y);isFinite(E)&&(g.copy(l).multiplyScalar(p.y).addScaledVector(h,-u.y).multiplyScalar(E),m.copy(h).multiplyScalar(u.x).addScaledVector(l,-p.x).multiplyScalar(E),o[I].add(g),o[w].add(g),o[x].add(g),a[I].add(m),a[w].add(m),a[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,w=S.length;I<w;++I){let x=S[I],E=x.start,N=x.count;for(let O=E,G=E+N;O<G;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new R,_=new R,C=new R,T=new R;function P(I){C.fromBufferAttribute(i,I),T.copy(C);let w=o[I];y.copy(w),y.sub(C.multiplyScalar(C.dot(w))).normalize(),_.crossVectors(T,w);let E=_.dot(a[I])<0?-1:1;r.setXYZW(I,y.x,y.y,y.z,E)}for(let I=0,w=S.length;I<w;++I){let x=S[I],E=x.start,N=x.count;for(let O=E,G=E+N;O<G;O+=3)P(e.getX(O+0)),P(e.getX(O+1)),P(e.getX(O+2))}}computeVertexNormals(){let e=this.index,A=this.getAttribute("position");if(A!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new sA(new Float32Array(A.count*3),3),this.setAttribute("normal",t);else for(let f=0,u=t.count;f<u;f++)t.setXYZ(f,0,0,0);let i=new R,s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R;if(e)for(let f=0,u=e.count;f<u;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(A,p),s.fromBufferAttribute(A,g),r.fromBufferAttribute(A,m),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),o.fromBufferAttribute(t,p),a.fromBufferAttribute(t,g),c.fromBufferAttribute(t,m),o.add(l),a.add(l),c.add(l),t.setXYZ(p,o.x,o.y,o.z),t.setXYZ(g,a.x,a.y,a.z),t.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=A.count;f<u;f+=3)i.fromBufferAttribute(A,f+0),s.fromBufferAttribute(A,f+1),r.fromBufferAttribute(A,f+2),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),t.setXYZ(f+0,l.x,l.y,l.z),t.setXYZ(f+1,l.x,l.y,l.z),t.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let A=0,t=e.count;A<t;A++)FA.fromBufferAttribute(e,A),FA.normalize(),e.setXYZ(A,FA.x,FA.y,FA.z)}toNonIndexed(){function e(o,a){let c=o.array,l=o.itemSize,h=o.normalized,f=new c.constructor(a.length*l),u=0,p=0;for(let g=0,m=a.length;g<m;g++){o.isInterleavedBufferAttribute?u=a[g]*o.data.stride+o.offset:u=a[g]*l;for(let d=0;d<l;d++)f[p++]=c[u++]}return new sA(f,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let A=new n,t=this.index.array,i=this.attributes;for(let o in i){let a=i[o],c=e(a,t);A.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let l=0,h=c.length;l<h;l++){let f=c[l],u=e(f,t);a.push(u)}A.morphAttributes[o]=a}A.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];A.addGroup(c.start,c.count,c.materialIndex)}return A}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let A=this.index;A!==null&&(e.data.index={type:A.array.constructor.name,array:Array.prototype.slice.call(A.array)});let t=this.attributes;for(let a in t){let c=t[a];e.data.attributes[a]=c.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],l=[];for(let h=0,f=c.length;h<f;h++){let u=c[h];l.push(u.toJSON(e.data))}l.length>0&&(i[a]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let A={};this.name=e.name;let t=e.index;t!==null&&this.setIndex(t.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(A))}let s=e.morphAttributes;for(let c in s){let l=[],h=s[c];for(let f=0,u=h.length;f<u;f++)l.push(h[f].clone(A));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},iu=new be,ni=new hi,lo=new nt,su=new R,ho=new R,uo=new R,fo=new R,Lc=new R,po=new R,ru=new R,mo=new R,Ge=class extends hA{constructor(e=new DA,A=new st){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,A){let t=this.geometry,i=t.attributes.position,s=t.morphAttributes.position,r=t.morphTargetsRelative;A.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){po.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let l=o[a],h=s[a];l!==0&&(Lc.fromBufferAttribute(h,e),r?po.addScaledVector(Lc,l):po.addScaledVector(Lc.sub(A),l))}A.add(po)}return A}raycast(e,A){let t=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),lo.copy(t.boundingSphere),lo.applyMatrix4(s),ni.copy(e.ray).recast(e.near),!(lo.containsPoint(ni.origin)===!1&&(ni.intersectSphere(lo,su)===null||ni.origin.distanceToSquared(su)>(e.far-e.near)**2))&&(iu.copy(s).invert(),ni.copy(e.ray).applyMatrix4(iu),!(t.boundingBox!==null&&ni.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(e,A,ni)))}_computeIntersections(e,A,t){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,g=f.length;p<g;p++){let m=f[p],d=r[m.materialIndex],S=Math.max(m.start,u.start),y=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let _=S,C=y;_<C;_+=3){let T=o.getX(_),P=o.getX(_+1),I=o.getX(_+2);i=go(this,d,e,t,c,l,h,T,P,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,A.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let m=p,d=g;m<d;m+=3){let S=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=go(this,r,e,t,c,l,h,S,y,_),i&&(i.faceIndex=Math.floor(m/3),A.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,g=f.length;p<g;p++){let m=f[p],d=r[m.materialIndex],S=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=S,C=y;_<C;_+=3){let T=_,P=_+1,I=_+2;i=go(this,d,e,t,c,l,h,T,P,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,A.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=p,d=g;m<d;m+=3){let S=m,y=m+1,_=m+2;i=go(this,r,e,t,c,l,h,S,y,_),i&&(i.faceIndex=Math.floor(m/3),A.push(i))}}}};function Pp(n,e,A,t,i,s,r,o){let a;if(e.side===WA?a=t.intersectTriangle(r,s,i,!0,o):a=t.intersectTriangle(i,s,r,e.side===Ht,o),a===null)return null;mo.copy(o),mo.applyMatrix4(n.matrixWorld);let c=A.ray.origin.distanceTo(mo);return c<A.near||c>A.far?null:{distance:c,point:mo.clone(),object:n}}function go(n,e,A,t,i,s,r,o,a,c){n.getVertexPosition(o,ho),n.getVertexPosition(a,uo),n.getVertexPosition(c,fo);let l=Pp(n,e,A,t,ho,uo,fo,ru);if(l){let h=new R;Nn.getBarycoord(ru,ho,uo,fo,h),i&&(l.uv=Nn.getInterpolatedAttribute(i,o,a,c,h,new te)),s&&(l.uv1=Nn.getInterpolatedAttribute(s,o,a,c,h,new te)),r&&(l.normal=Nn.getInterpolatedAttribute(r,o,a,c,h,new R),l.normal.dot(t.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:a,c,normal:new R,materialIndex:0};Nn.getNormal(ho,uo,fo,f.normal),l.face=f,l.barycoord=h}return l}var Et=class n extends DA{constructor(e=1,A=1,t=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:A,depth:t,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],l=[],h=[],f=0,u=0;p("z","y","x",-1,-1,t,A,e,r,s,0),p("z","y","x",1,-1,t,A,-e,r,s,1),p("x","z","y",1,1,e,t,A,i,r,2),p("x","z","y",1,-1,e,t,-A,i,r,3),p("x","y","z",1,-1,e,A,t,i,s,4),p("x","y","z",-1,-1,e,A,-t,i,s,5),this.setIndex(a),this.setAttribute("position",new SA(c,3)),this.setAttribute("normal",new SA(l,3)),this.setAttribute("uv",new SA(h,2));function p(g,m,d,S,y,_,C,T,P,I,w){let x=_/P,E=C/I,N=_/2,O=C/2,G=T/2,K=P+1,W=I+1,q=0,z=0,ee=new R;for(let le=0;le<W;le++){let xe=le*E-O;for(let ze=0;ze<K;ze++){let oA=ze*x-N;ee[g]=oA*S,ee[m]=xe*y,ee[d]=G,c.push(ee.x,ee.y,ee.z),ee[g]=0,ee[m]=0,ee[d]=T>0?1:-1,l.push(ee.x,ee.y,ee.z),h.push(ze/P),h.push(1-le/I),q+=1}}for(let le=0;le<I;le++)for(let xe=0;xe<P;xe++){let ze=f+xe+K*le,oA=f+xe+K*(le+1),Y=f+(xe+1)+K*(le+1),Ae=f+(xe+1)+K*le;a.push(ze,oA,Ae),a.push(oA,Y,Ae),z+=6}o.addGroup(u,z,w),u+=z,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vi(n){let e={};for(let A in n){e[A]={};for(let t in n[A]){let i=n[A][t];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[A][t]=null):e[A][t]=i.clone():Array.isArray(i)?e[A][t]=i.slice():e[A][t]=i}}return e}function $A(n){let e={};for(let A=0;A<n.length;A++){let t=vi(n[A]);for(let i in t)e[i]=t[i]}return e}function Dp(n){let e=[];for(let A=0;A<n.length;A++)e.push(n[A].clone());return e}function yl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var Ga={clone:vi,merge:$A},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,OA=class extends it{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vi(e.uniforms),this.uniformsGroups=Dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let A=super.toJSON(e);A.glslVersion=this.glslVersion,A.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?A.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?A.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?A.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?A.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?A.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?A.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?A.uniforms[i]={type:"m4",value:r.toArray()}:A.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(A.defines=this.defines),A.vertexShader=this.vertexShader,A.fragmentShader=this.fragmentShader,A.lights=this.lights,A.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(A.extensions=t),A}},js=class extends hA{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Yt}copy(e,A){return super.copy(e,A),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,A){super.updateWorldMatrix(e,A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bn=new R,ou=new te,au=new te,MA=class extends js{constructor(e=50,A=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=A,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,A){return super.copy(e,A),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let A=.5*this.getFilmHeight()/e;this.fov=li*2*Math.atan(A),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return li*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,A,t){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z)}getViewSize(e,A){return this.getViewBounds(e,ou,au),A.subVectors(au,ou)}setViewOffset(e,A,t,i,s,r){this.aspect=e/A,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=A,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,A=e*Math.tan(ks*.5*this.fov)/this.zoom,t=2*A,i=this.aspect*t,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/a,A-=r.offsetY*t/c,i*=r.width/a,t*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,A,A-t,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let A=super.toJSON(e);return A.object.fov=this.fov,A.object.zoom=this.zoom,A.object.near=this.near,A.object.far=this.far,A.object.focus=this.focus,A.object.aspect=this.aspect,this.view!==null&&(A.object.view=Object.assign({},this.view)),A.object.filmGauge=this.filmGauge,A.object.filmOffset=this.filmOffset,A}},Gi=-90,Wi=1,Qi=class extends hA{constructor(e,A,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new MA(Gi,Wi,e,A);i.layers=this.layers,this.add(i);let s=new MA(Gi,Wi,e,A);s.layers=this.layers,this.add(s);let r=new MA(Gi,Wi,e,A);r.layers=this.layers,this.add(r);let o=new MA(Gi,Wi,e,A);o.layers=this.layers,this.add(o);let a=new MA(Gi,Wi,e,A);a.layers=this.layers,this.add(a);let c=new MA(Gi,Wi,e,A);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,A=this.children.concat(),[t,i,s,r,o,a]=A;for(let c of A)this.remove(c);if(e===Yt)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===qs)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of A)this.add(c),c.updateMatrixWorld()}update(e,A){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,c,l]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,e.setRenderTarget(t,0,i),e.render(A,s),e.setRenderTarget(t,1,i),e.render(A,r),e.setRenderTarget(t,2,i),e.render(A,o),e.setRenderTarget(t,3,i),e.render(A,a),e.setRenderTarget(t,4,i),e.render(A,c),t.texture.generateMipmaps=g,e.setRenderTarget(t,5,i),e.render(A,l),e.setRenderTarget(h,f,u),e.xr.enabled=p,t.texture.needsPMREMUpdate=!0}},Qs=class extends dA{constructor(e=[],A=xi,t,i,s,r,o,a,c,l){super(e,A,t,i,s,r,o,a,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},es=class extends IA{constructor(e=1,A={}){super(e,e,A),this.isWebGLCubeRenderTarget=!0;let t={width:e,height:e,depth:1},i=[t,t,t,t,t,t];this.texture=new Qs(i,A.mapping,A.wrapS,A.wrapT,A.magFilter,A.minFilter,A.format,A.type,A.anisotropy,A.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=A.generateMipmaps!==void 0?A.generateMipmaps:!1,this.texture.minFilter=A.minFilter!==void 0?A.minFilter:rA}fromEquirectangularTexture(e,A){this.texture.type=A.type,this.texture.colorSpace=A.colorSpace,this.texture.generateMipmaps=A.generateMipmaps,this.texture.minFilter=A.minFilter,this.texture.magFilter=A.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Et(5,5,5),s=new OA({name:"CubemapFromEquirect",uniforms:vi(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:WA,blending:Mn});s.uniforms.tEquirect.value=A;let r=new Ge(i,s),o=A.minFilter;return A.minFilter===ot&&(A.minFilter=rA),new Qi(1,10,this).update(e,r),A.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,A=!0,t=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(A,t,i);e.setRenderTarget(s)}},VA=class extends hA{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new VA,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new VA,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new VA,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let A=this._hand;if(A)for(let t of e.hand.values())this._getHandJoint(A,t)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,A,t){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,c=this._hand;if(e&&A.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let m=A.getJointPose(g,t),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=l.position.distanceTo(h.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=A.getPose(e.gripSpace,t),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=A.getPose(e.targetRaySpace,t),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,A){if(e.joints[A.jointName]===void 0){let t=new VA;t.matrixAutoUpdate=!1,t.visible=!1,e.joints[A.jointName]=t,e.add(t)}return e.joints[A.jointName]}};var kt=class extends hA{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zt,this.environmentIntensity=1,this.environmentRotation=new zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,A){return super.copy(e,A),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let A=super.toJSON(e);return this.fog!==null&&(A.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(A.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(A.object.backgroundIntensity=this.backgroundIntensity),A.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(A.object.environmentIntensity=this.environmentIntensity),A.object.environmentRotation=this.environmentRotation.toArray(),A}},ui=class{constructor(e,A){this.isInterleavedBuffer=!0,this.array=e,this.stride=A,this.count=e!==void 0?e.length/A:0,this.usage=Do,this.updateRanges=[],this.version=0,this.uuid=wt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,A){this.updateRanges.push({start:e,count:A})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,A,t){e*=this.stride,t*=A.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=A.array[t+i];return this}set(e,A=0){return this.array.set(e,A),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let A=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(A,this.stride);return t.setUsage(this.usage),t}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},et=new R,On=class n{constructor(e,A,t,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=A,this.offset=t,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let A=0,t=this.data.count;A<t;A++)et.fromBufferAttribute(this,A),et.applyMatrix4(e),this.setXYZ(A,et.x,et.y,et.z);return this}applyNormalMatrix(e){for(let A=0,t=this.count;A<t;A++)et.fromBufferAttribute(this,A),et.applyNormalMatrix(e),this.setXYZ(A,et.x,et.y,et.z);return this}transformDirection(e){for(let A=0,t=this.count;A<t;A++)et.fromBufferAttribute(this,A),et.transformDirection(e),this.setXYZ(A,et.x,et.y,et.z);return this}getComponent(e,A){let t=this.array[e*this.data.stride+this.offset+A];return this.normalized&&(t=Ot(t,this.array)),t}setComponent(e,A,t){return this.normalized&&(t=tA(t,this.array)),this.data.array[e*this.data.stride+this.offset+A]=t,this}setX(e,A){return this.normalized&&(A=tA(A,this.array)),this.data.array[e*this.data.stride+this.offset]=A,this}setY(e,A){return this.normalized&&(A=tA(A,this.array)),this.data.array[e*this.data.stride+this.offset+1]=A,this}setZ(e,A){return this.normalized&&(A=tA(A,this.array)),this.data.array[e*this.data.stride+this.offset+2]=A,this}setW(e,A){return this.normalized&&(A=tA(A,this.array)),this.data.array[e*this.data.stride+this.offset+3]=A,this}getX(e){let A=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(A=Ot(A,this.array)),A}getY(e){let A=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(A=Ot(A,this.array)),A}getZ(e){let A=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(A=Ot(A,this.array)),A}getW(e){let A=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(A=Ot(A,this.array)),A}setXY(e,A,t){return e=e*this.data.stride+this.offset,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this}setXYZ(e,A,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array),i=tA(i,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this.data.array[e+2]=i,this}setXYZW(e,A,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array),i=tA(i,this.array),s=tA(s,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let A=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)A.push(this.data.array[i+s])}return new sA(new this.array.constructor(A),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let A=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)A.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:A,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var cu=new R,lu=new Le,hu=new Le,Bp=new R,uu=new be,xo=new R,Uc=new nt,fu=new be,Bc=new hi,er=class extends Ge{constructor(e,A){super(e,A),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gc,this.bindMatrix=new be,this.bindMatrixInverse=new be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ht),this.boundingBox.makeEmpty();let A=e.getAttribute("position");for(let t=0;t<A.count;t++)this.getVertexPosition(t,xo),this.boundingBox.expandByPoint(xo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nt),this.boundingSphere.makeEmpty();let A=e.getAttribute("position");for(let t=0;t<A.count;t++)this.getVertexPosition(t,xo),this.boundingSphere.expandByPoint(xo)}copy(e,A){return super.copy(e,A),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,A){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(i),e.ray.intersectsSphere(Uc)!==!1&&(fu.copy(i).invert(),Bc.copy(e.ray).applyMatrix4(fu),!(this.boundingBox!==null&&Bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,A,Bc)))}getVertexPosition(e,A){return super.getVertexPosition(e,A),this.applyBoneTransform(e,A),A}bind(e,A){this.skeleton=e,A===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),A=this.matrixWorld),this.bindMatrix.copy(A),this.bindMatrixInverse.copy(A).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Le,A=this.geometry.attributes.skinWeight;for(let t=0,i=A.count;t<i;t++){e.fromBufferAttribute(A,t);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),A.setXYZW(t,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,A){let t=this.skeleton,i=this.geometry;lu.fromBufferAttribute(i.attributes.skinIndex,e),hu.fromBufferAttribute(i.attributes.skinWeight,e),cu.copy(A).applyMatrix4(this.bindMatrix),A.set(0,0,0);for(let s=0;s<4;s++){let r=hu.getComponent(s);if(r!==0){let o=lu.getComponent(s);uu.multiplyMatrices(t.bones[o].matrixWorld,t.boneInverses[o]),A.addScaledVector(Bp.copy(cu).applyMatrix4(uu),r)}}return A.applyMatrix4(this.bindMatrixInverse)}},ts=class extends hA{constructor(){super(),this.isBone=!0,this.type="Bone"}},gn=class extends dA{constructor(e=null,A=1,t=1,i,s,r,o,a,c=xA,l=xA,h,f){super(null,r,o,a,c,l,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:A,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},du=new be,Np=new be,Ar=class n{constructor(e=[],A=[]){this.uuid=wt(),this.bones=e.slice(0),this.boneInverses=A,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,A=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),A.length===0)this.calculateInverses();else if(e.length!==A.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,A=this.bones.length;e<A;e++){let t=new be;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,A=this.bones.length;e<A;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,A=this.bones.length;e<A;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,A=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:Np;du.multiplyMatrices(o,A[s]),du.toArray(t,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let A=new Float32Array(e*e*4);A.set(this.boneMatrices);let t=new gn(A,e,e,zA,Rt);return t.needsUpdate=!0,this.boneMatrices=A,this.boneTexture=t,this}getBoneByName(e){for(let A=0,t=this.bones.length;A<t;A++){let i=this.bones[A];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,A){this.uuid=e.uuid;for(let t=0,i=e.bones.length;t<i;t++){let s=e.bones[t],r=A[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new ts),this.bones.push(r),this.boneInverses.push(new be().fromArray(e.boneInverses[t]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let A=this.bones,t=this.boneInverses;for(let i=0,s=A.length;i<s;i++){let r=A[i];e.bones.push(r.uuid);let o=t[i];e.boneInverses.push(o.toArray())}return e}},Kt=class extends sA{constructor(e,A,t,i=1){super(e,A,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xi=new be,pu=new be,_o=[],mu=new ht,Fp=new be,Ns=new Ge,Fs=new nt,tr=class extends Ge{constructor(e,A,t){super(e,A),this.isInstancedMesh=!0,this.instanceMatrix=new Kt(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,Fp)}computeBoundingBox(){let e=this.geometry,A=this.count;this.boundingBox===null&&(this.boundingBox=new ht),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<A;t++)this.getMatrixAt(t,Xi),mu.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(mu)}computeBoundingSphere(){let e=this.geometry,A=this.count;this.boundingSphere===null&&(this.boundingSphere=new nt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<A;t++)this.getMatrixAt(t,Xi),Fs.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Fs)}copy(e,A){return super.copy(e,A),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,A){A.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,A){A.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,A){let t=A.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t.length+1,r=e*s+1;for(let o=0;o<t.length;o++)t[o]=i[r+o]}raycast(e,A){let t=this.matrixWorld,i=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(t),e.ray.intersectsSphere(Fs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xi),pu.multiplyMatrices(t,Xi),Ns.matrixWorld=pu,Ns.raycast(e,_o);for(let r=0,o=_o.length;r<o;r++){let a=_o[r];a.instanceId=s,a.object=this,A.push(a)}_o.length=0}}setColorAt(e,A){this.instanceColor===null&&(this.instanceColor=new Kt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),A.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,A){A.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,A){let t=A.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new gn(new Float32Array(i*this.count),i,this.count,Vn,Rt));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<t.length;c++)r+=t[c];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;s[a]=o,s.set(t,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nc=new R,Op=new R,Hp=new Ue,Mt=class{constructor(e=new R(1,0,0),A=0){this.isPlane=!0,this.normal=e,this.constant=A}set(e,A){return this.normal.copy(e),this.constant=A,this}setComponents(e,A,t,i){return this.normal.set(e,A,t),this.constant=i,this}setFromNormalAndCoplanarPoint(e,A){return this.normal.copy(e),this.constant=-A.dot(this.normal),this}setFromCoplanarPoints(e,A,t){let i=Nc.subVectors(t,A).cross(Op.subVectors(e,A)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,A){return A.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,A){let t=e.delta(Nc),i=this.normal.dot(t);if(i===0)return this.distanceToPoint(e.start)===0?A.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:A.copy(e.start).addScaledVector(t,s)}intersectsLine(e){let A=this.distanceToPoint(e.start),t=this.distanceToPoint(e.end);return A<0&&t>0||t<0&&A>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,A){let t=A||Hp.getNormalMatrix(e),i=this.coplanarPoint(Nc).applyMatrix4(e),s=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ii=new nt,vo=new R,Hn=class{constructor(e=new Mt,A=new Mt,t=new Mt,i=new Mt,s=new Mt,r=new Mt){this.planes=[e,A,t,i,s,r]}set(e,A,t,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(A),o[2].copy(t),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let A=this.planes;for(let t=0;t<6;t++)A[t].copy(e.planes[t]);return this}setFromProjectionMatrix(e,A=Yt){let t=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],a=i[3],c=i[4],l=i[5],h=i[6],f=i[7],u=i[8],p=i[9],g=i[10],m=i[11],d=i[12],S=i[13],y=i[14],_=i[15];if(t[0].setComponents(a-s,f-c,m-u,_-d).normalize(),t[1].setComponents(a+s,f+c,m+u,_+d).normalize(),t[2].setComponents(a+r,f+l,m+p,_+S).normalize(),t[3].setComponents(a-r,f-l,m-p,_-S).normalize(),t[4].setComponents(a-o,f-h,m-g,_-y).normalize(),A===Yt)t[5].setComponents(a+o,f+h,m+g,_+y).normalize();else if(A===qs)t[5].setComponents(o,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+A);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let A=e.geometry;A.boundingSphere===null&&A.computeBoundingSphere(),ii.copy(A.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){let A=this.planes,t=e.center,i=-e.radius;for(let s=0;s<6;s++)if(A[s].distanceToPoint(t)<i)return!1;return!0}intersectsBox(e){let A=this.planes;for(let t=0;t<6;t++){let i=A[t];if(vo.x=i.normal.x>0?e.max.x:e.min.x,vo.y=i.normal.y>0?e.max.y:e.min.y,vo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let A=this.planes;for(let t=0;t<6;t++)if(A[t].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ns=class extends it{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bo=new R,No=new R,gu=new be,Os=new hi,yo=new nt,Fc=new R,xu=new R,fi=class extends hA{constructor(e=new DA,A=new ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let A=e.attributes.position,t=[0];for(let i=1,s=A.count;i<s;i++)Bo.fromBufferAttribute(A,i-1),No.fromBufferAttribute(A,i),t[i]=t[i-1],t[i]+=Bo.distanceTo(No);e.setAttribute("lineDistance",new SA(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,A){let t=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),yo.copy(t.boundingSphere),yo.applyMatrix4(i),yo.radius+=s,e.ray.intersectsSphere(yo)===!1)return;gu.copy(i).invert(),Os.copy(e.ray).applyMatrix4(gu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=this.isLineSegments?2:1,l=t.index,f=t.attributes.position;if(l!==null){let u=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let g=u,m=p-1;g<m;g+=c){let d=l.getX(g),S=l.getX(g+1),y=Mo(this,e,Os,a,d,S,g);y&&A.push(y)}if(this.isLineLoop){let g=l.getX(p-1),m=l.getX(u),d=Mo(this,e,Os,a,g,m,p-1);d&&A.push(d)}}else{let u=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let g=u,m=p-1;g<m;g+=c){let d=Mo(this,e,Os,a,g,g+1,g);d&&A.push(d)}if(this.isLineLoop){let g=Mo(this,e,Os,a,p-1,u,p-1);g&&A.push(g)}}}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Mo(n,e,A,t,i,s,r){let o=n.geometry.attributes.position;if(Bo.fromBufferAttribute(o,i),No.fromBufferAttribute(o,s),A.distanceSqToSegment(Bo,No,Fc,xu)>t)return;Fc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fc);if(!(c<e.near||c>e.far))return{distance:c,point:xu.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var _u=new R,vu=new R,nr=class extends fi{constructor(e,A){super(e,A),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let A=e.attributes.position,t=[];for(let i=0,s=A.count;i<s;i+=2)_u.fromBufferAttribute(A,i),vu.fromBufferAttribute(A,i+1),t[i]=i===0?0:t[i-1],t[i+1]=t[i]+_u.distanceTo(vu);e.setAttribute("lineDistance",new SA(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ir=class extends fi{constructor(e,A){super(e,A),this.isLineLoop=!0,this.type="LineLoop"}},is=class extends it{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yu=new be,Zc=new hi,So=new nt,wo=new R,sr=class extends hA{constructor(e=new DA,A=new is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,A){let t=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),So.copy(t.boundingSphere),So.applyMatrix4(i),So.radius+=s,e.ray.intersectsSphere(So)===!1)return;yu.copy(i).invert(),Zc.copy(e.ray).applyMatrix4(yu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=t.index,h=t.attributes.position;if(c!==null){let f=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let p=f,g=u;p<g;p++){let m=c.getX(p);wo.fromBufferAttribute(h,m),Mu(wo,m,a,i,e,A,this)}}else{let f=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let p=f,g=u;p<g;p++)wo.fromBufferAttribute(h,p),Mu(wo,p,a,i,e,A,this)}}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Mu(n,e,A,t,i,s,r){let o=Zc.distanceSqToPoint(n);if(o<A){let a=new R;Zc.closestPointToPoint(n,a),a.applyMatrix4(t);let c=i.ray.origin.distanceTo(a);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var rr=class extends dA{constructor(e,A,t,i,s,r,o,a,c){super(e,A,t,i,s,r,o,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class extends dA{constructor(e,A,t=kn,i,s,r,o=xA,a=xA,c,l=Ki){if(l!==Ki&&l!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,s,r,o,a,l,t,c),this.isDepthTexture=!0,this.image={width:e,height:A},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let A=super.toJSON(e);return this.compareFunction!==null&&(A.compareFunction=this.compareFunction),A}};var pi=class n extends DA{constructor(e=1,A=32,t=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:A,thetaStart:t,thetaLength:i},A=Math.max(3,A);let s=[],r=[],o=[],a=[],c=new R,l=new te;r.push(0,0,0),o.push(0,0,1),a.push(.5,.5);for(let h=0,f=3;h<=A;h++,f+=3){let u=t+h/A*i;c.x=e*Math.cos(u),c.y=e*Math.sin(u),r.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(r[f]/e+1)/2,l.y=(r[f+1]/e+1)/2,a.push(l.x,l.y)}for(let h=1;h<=A;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new SA(r,3)),this.setAttribute("normal",new SA(o,3)),this.setAttribute("uv",new SA(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var ut=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,A){let t=this.getUtoTmapping(e);return this.getPoint(t,A)}getPoints(e=5){let A=[];for(let t=0;t<=e;t++)A.push(this.getPoint(t/e));return A}getSpacedPoints(e=5){let A=[];for(let t=0;t<=e;t++)A.push(this.getPointAt(t/e));return A}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let A=[],t,i=this.getPoint(0),s=0;A.push(0);for(let r=1;r<=e;r++)t=this.getPoint(r/e),s+=t.distanceTo(i),A.push(s),i=t;return this.cacheArcLengths=A,A}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,A=null){let t=this.getLengths(),i=0,s=t.length,r;A?r=A:r=e*t[s-1];let o=0,a=s-1,c;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),c=t[i]-r,c<0)o=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,t[i]===r)return i/(s-1);let l=t[i],f=t[i+1]-l,u=(r-l)/f;return(i+u)/(s-1)}getTangent(e,A){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=A||(r.isVector2?new te:new R);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,A){let t=this.getUtoTmapping(e);return this.getTangent(t,A)}computeFrenetFrames(e,A=!1){let t=new R,i=[],s=[],r=[],o=new R,a=new be;for(let u=0;u<=e;u++){let p=u/e;i[u]=this.getTangentAt(p,new R)}s[0]=new R,r[0]=new R;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);l<=c&&(c=l,t.set(1,0,0)),h<=c&&(c=h,t.set(0,1,0)),f<=c&&t.set(0,0,1),o.crossVectors(i[0],t).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Oe(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,p))}r[u].crossVectors(i[u],s[u])}if(A===!0){let u=Math.acos(Oe(s[0].dot(s[e]),-1,1));u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let p=1;p<=e;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],u*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ss=class extends ut{constructor(e=0,A=0,t=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=A,this.xRadius=t,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,A=new te){let t=A,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=a-this.aX,u=c-this.aY;a=f*l-u*h+this.aX,c=f*h+u*l+this.aY}return t.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fo=class extends ss{constructor(e,A,t,i,s,r){super(e,A,t,t,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Ml(){let n=0,e=0,A=0,t=0;function i(s,r,o,a){n=s,e=o,A=-3*s+3*r-2*o-a,t=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,c){i(r,o,c*(o-s),c*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,c,l,h){let f=(r-s)/c-(o-s)/(c+l)+(o-r)/l,u=(o-r)/l-(a-r)/(l+h)+(a-o)/h;f*=l,u*=l,i(r,o,f,u)},calc:function(s){let r=s*s,o=r*s;return n+e*s+A*r+t*o}}}var bo=new R,Oc=new Ml,Hc=new Ml,zc=new Ml,Oo=class extends ut{constructor(e=[],A=!1,t="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=A,this.curveType=t,this.tension=i}getPoint(e,A=new R){let t=A,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let c,l;this.closed||o>0?c=i[(o-1)%s]:(bo.subVectors(i[0],i[1]).add(i[0]),c=bo);let h=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?l=i[(o+2)%s]:(bo.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(l),u);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Oc.initNonuniformCatmullRom(c.x,h.x,f.x,l.x,p,g,m),Hc.initNonuniformCatmullRom(c.y,h.y,f.y,l.y,p,g,m),zc.initNonuniformCatmullRom(c.z,h.z,f.z,l.z,p,g,m)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,h.x,f.x,l.x,this.tension),Hc.initCatmullRom(c.y,h.y,f.y,l.y,this.tension),zc.initCatmullRom(c.z,h.z,f.z,l.z,this.tension));return t.set(Oc.calc(a),Hc.calc(a),zc.calc(a)),t}copy(e){super.copy(e),this.points=[];for(let A=0,t=e.points.length;A<t;A++){let i=e.points[A];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let A=0,t=this.points.length;A<t;A++){let i=this.points[A];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let A=0,t=e.points.length;A<t;A++){let i=e.points[A];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Su(n,e,A,t,i){let s=(t-e)*.5,r=(i-A)*.5,o=n*n,a=n*o;return(2*A-2*t+s+r)*a+(-3*A+3*t-2*s-r)*o+s*n+A}function zp(n,e){let A=1-n;return A*A*e}function kp(n,e){return 2*(1-n)*n*e}function Vp(n,e){return n*n*e}function Gs(n,e,A,t){return zp(n,e)+kp(n,A)+Vp(n,t)}function Gp(n,e){let A=1-n;return A*A*A*e}function Wp(n,e){let A=1-n;return 3*A*A*n*e}function Xp(n,e){return 3*(1-n)*n*n*e}function qp(n,e){return n*n*n*e}function Ws(n,e,A,t,i){return Gp(n,e)+Wp(n,A)+Xp(n,t)+qp(n,i)}var or=class extends ut{constructor(e=new te,A=new te,t=new te,i=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=A,this.v2=t,this.v3=i}getPoint(e,A=new te){let t=A,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return t.set(Ws(e,i.x,s.x,r.x,o.x),Ws(e,i.y,s.y,r.y,o.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ho=class extends ut{constructor(e=new R,A=new R,t=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=A,this.v2=t,this.v3=i}getPoint(e,A=new R){let t=A,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return t.set(Ws(e,i.x,s.x,r.x,o.x),Ws(e,i.y,s.y,r.y,o.y),Ws(e,i.z,s.z,r.z,o.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ar=class extends ut{constructor(e=new te,A=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=A}getPoint(e,A=new te){let t=A;return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,A){return this.getPoint(e,A)}getTangent(e,A=new te){return A.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,A){return this.getTangent(e,A)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends ut{constructor(e=new R,A=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=A}getPoint(e,A=new R){let t=A;return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,A){return this.getPoint(e,A)}getTangent(e,A=new R){return A.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,A){return this.getTangent(e,A)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends ut{constructor(e=new te,A=new te,t=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=A,this.v2=t}getPoint(e,A=new te){let t=A,i=this.v0,s=this.v1,r=this.v2;return t.set(Gs(e,i.x,s.x,r.x),Gs(e,i.y,s.y,r.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends ut{constructor(e=new R,A=new R,t=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=A,this.v2=t}getPoint(e,A=new R){let t=A,i=this.v0,s=this.v1,r=this.v2;return t.set(Gs(e,i.x,s.x,r.x),Gs(e,i.y,s.y,r.y),Gs(e,i.z,s.z,r.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lr=class extends ut{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,A=new te){let t=A,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],c=i[r],l=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return t.set(Su(o,a.x,c.x,l.x,h.x),Su(o,a.y,c.y,l.y,h.y)),t}copy(e){super.copy(e),this.points=[];for(let A=0,t=e.points.length;A<t;A++){let i=e.points[A];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let A=0,t=this.points.length;A<t;A++){let i=this.points[A];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let A=0,t=e.points.length;A<t;A++){let i=e.points[A];this.points.push(new te().fromArray(i))}return this}},wu=Object.freeze({__proto__:null,ArcCurve:Fo,CatmullRomCurve3:Oo,CubicBezierCurve:or,CubicBezierCurve3:Ho,EllipseCurve:ss,LineCurve:ar,LineCurve3:zo,QuadraticBezierCurve:cr,QuadraticBezierCurve3:ko,SplineCurve:lr}),Vo=class extends ut{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),A=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(A)){let t=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wu[t](A,e))}return this}getPoint(e,A){let t=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=t){let r=i[s]-t,o=this.curves[s],a=o.getLength(),c=a===0?0:1-r/a;return o.getPointAt(c,A)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],A=0;for(let t=0,i=this.curves.length;t<i;t++)A+=this.curves[t].getLength(),e.push(A);return this.cacheLengths=e,e}getSpacedPoints(e=40){let A=[];for(let t=0;t<=e;t++)A.push(this.getPoint(t/e));return this.autoClose&&A.push(A[0]),A}getPoints(e=12){let A=[],t;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let c=0;c<a.length;c++){let l=a[c];t&&t.equals(l)||(A.push(l),t=l)}}return this.autoClose&&A.length>1&&!A[A.length-1].equals(A[0])&&A.push(A[0]),A}copy(e){super.copy(e),this.curves=[];for(let A=0,t=e.curves.length;A<t;A++){let i=e.curves[A];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let A=0,t=this.curves.length;A<t;A++){let i=this.curves[A];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let A=0,t=e.curves.length;A<t;A++){let i=e.curves[A];this.curves.push(new wu[i.type]().fromJSON(i))}return this}},hr=class extends Vo{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let A=1,t=e.length;A<t;A++)this.lineTo(e[A].x,e[A].y);return this}moveTo(e,A){return this.currentPoint.set(e,A),this}lineTo(e,A){let t=new ar(this.currentPoint.clone(),new te(e,A));return this.curves.push(t),this.currentPoint.set(e,A),this}quadraticCurveTo(e,A,t,i){let s=new cr(this.currentPoint.clone(),new te(e,A),new te(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}bezierCurveTo(e,A,t,i,s,r){let o=new or(this.currentPoint.clone(),new te(e,A),new te(t,i),new te(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let A=[this.currentPoint.clone()].concat(e),t=new lr(A);return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,A,t,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,A+a,t,i,s,r),this}absarc(e,A,t,i,s,r){return this.absellipse(e,A,t,t,i,s,r),this}ellipse(e,A,t,i,s,r,o,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,A+l,t,i,s,r,o,a),this}absellipse(e,A,t,i,s,r,o,a){let c=new ss(e,A,t,i,s,r,o,a);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rs=class extends hr{constructor(e){super(e),this.uuid=wt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let A=[];for(let t=0,i=this.holes.length;t<i;t++)A[t]=this.holes[t].getPoints(e);return A}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let A=0,t=e.holes.length;A<t;A++){let i=e.holes[A];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let A=0,t=this.holes.length;A<t;A++){let i=this.holes[A];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let A=0,t=e.holes.length;A<t;A++){let i=e.holes[A];this.holes.push(new hr().fromJSON(i))}return this}};function Yp(n,e,A=2){let t=e&&e.length,i=t?e[0]*A:n.length,s=Sf(n,0,i,A,!0),r=[];if(!s||s.next===s.prev)return r;let o,a,c;if(t&&(s=jp(n,e,s,A)),n.length>80*A){o=1/0,a=1/0;let l=-1/0,h=-1/0;for(let f=A;f<i;f+=A){let u=n[f],p=n[f+1];u<o&&(o=u),p<a&&(a=p),u>l&&(l=u),p>h&&(h=p)}c=Math.max(l-o,h-a),c=c!==0?32767/c:0}return ur(s,r,A,o,a,c,0),r}function Sf(n,e,A,t,i){let s;if(i===cm(n,e,A,t)>0)for(let r=e;r<A;r+=t)s=bu(r/t|0,n[r],n[r+1],s);else for(let r=A-t;r>=e;r-=t)s=bu(r/t|0,n[r],n[r+1],s);return s&&os(s,s.next)&&(dr(s),s=s.next),s}function mi(n,e){if(!n)return n;e||(e=n);let A=n,t;do if(t=!1,!A.steiner&&(os(A,A.next)||gA(A.prev,A,A.next)===0)){if(dr(A),A=e=A.prev,A===A.next)break;t=!0}else A=A.next;while(t||A!==e);return e}function ur(n,e,A,t,i,s,r){if(!n)return;!r&&s&&nm(n,t,i,s);let o=n;for(;n.prev!==n.next;){let a=n.prev,c=n.next;if(s?Kp(n,t,i,s):Zp(n)){e.push(a.i,n.i,c.i),dr(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=$p(mi(n),e),ur(n,e,A,t,i,s,2)):r===2&&Jp(n,e,A,t,i,s):ur(mi(n),e,A,t,i,s,1);break}}}function Zp(n){let e=n.prev,A=n,t=n.next;if(gA(e,A,t)>=0)return!1;let i=e.x,s=A.x,r=t.x,o=e.y,a=A.y,c=t.y,l=Math.min(i,s,r),h=Math.min(o,a,c),f=Math.max(i,s,r),u=Math.max(o,a,c),p=t.next;for(;p!==e;){if(p.x>=l&&p.x<=f&&p.y>=h&&p.y<=u&&zs(i,o,s,a,r,c,p.x,p.y)&&gA(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Kp(n,e,A,t){let i=n.prev,s=n,r=n.next;if(gA(i,s,r)>=0)return!1;let o=i.x,a=s.x,c=r.x,l=i.y,h=s.y,f=r.y,u=Math.min(o,a,c),p=Math.min(l,h,f),g=Math.max(o,a,c),m=Math.max(l,h,f),d=Kc(u,p,e,A,t),S=Kc(g,m,e,A,t),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=d&&_&&_.z<=S;){if(y.x>=u&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==r&&zs(o,l,a,h,c,f,y.x,y.y)&&gA(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=u&&_.x<=g&&_.y>=p&&_.y<=m&&_!==i&&_!==r&&zs(o,l,a,h,c,f,_.x,_.y)&&gA(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=u&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==r&&zs(o,l,a,h,c,f,y.x,y.y)&&gA(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=S;){if(_.x>=u&&_.x<=g&&_.y>=p&&_.y<=m&&_!==i&&_!==r&&zs(o,l,a,h,c,f,_.x,_.y)&&gA(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $p(n,e){let A=n;do{let t=A.prev,i=A.next.next;!os(t,i)&&bf(t,A,A.next,i)&&fr(t,i)&&fr(i,t)&&(e.push(t.i,A.i,i.i),dr(A),dr(A.next),A=n=i),A=A.next}while(A!==n);return mi(A)}function Jp(n,e,A,t,i,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&rm(r,o)){let a=Tf(r,o);r=mi(r,r.next),a=mi(a,a.next),ur(r,e,A,t,i,s,0),ur(a,e,A,t,i,s,0);return}o=o.next}r=r.next}while(r!==n)}function jp(n,e,A,t){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*t,a=s<r-1?e[s+1]*t:n.length,c=Sf(n,o,a,t,!1);c===c.next&&(c.steiner=!0),i.push(sm(c))}i.sort(Qp);for(let s=0;s<i.length;s++)A=em(i[s],A);return A}function Qp(n,e){let A=n.x-e.x;if(A===0&&(A=n.y-e.y,A===0)){let t=(n.next.y-n.y)/(n.next.x-n.x),i=(e.next.y-e.y)/(e.next.x-e.x);A=t-i}return A}function em(n,e){let A=Am(n,e);if(!A)return e;let t=Tf(A,n);return mi(t,t.next),mi(A,A.next)}function Am(n,e){let A=e,t=n.x,i=n.y,s=-1/0,r;if(os(n,A))return A;do{if(os(n,A.next))return A.next;if(i<=A.y&&i>=A.next.y&&A.next.y!==A.y){let h=A.x+(i-A.y)*(A.next.x-A.x)/(A.next.y-A.y);if(h<=t&&h>s&&(s=h,r=A.x<A.next.x?A:A.next,h===t))return r}A=A.next}while(A!==e);if(!r)return null;let o=r,a=r.x,c=r.y,l=1/0;A=r;do{if(t>=A.x&&A.x>=a&&t!==A.x&&wf(i<c?t:s,i,a,c,i<c?s:t,i,A.x,A.y)){let h=Math.abs(i-A.y)/(t-A.x);fr(A,n)&&(h<l||h===l&&(A.x>r.x||A.x===r.x&&tm(r,A)))&&(r=A,l=h)}A=A.next}while(A!==o);return r}function tm(n,e){return gA(n.prev,n,e.prev)<0&&gA(e.next,n,n.next)<0}function nm(n,e,A,t){let i=n;do i.z===0&&(i.z=Kc(i.x,i.y,e,A,t)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,im(i)}function im(n){let e,A=1;do{let t=n,i;n=null;let s=null;for(e=0;t;){e++;let r=t,o=0;for(let c=0;c<A&&(o++,r=r.nextZ,!!r);c++);let a=A;for(;o>0||a>0&&r;)o!==0&&(a===0||!r||t.z<=r.z)?(i=t,t=t.nextZ,o--):(i=r,r=r.nextZ,a--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;t=r}s.nextZ=null,A*=2}while(e>1);return n}function Kc(n,e,A,t,i){return n=(n-A)*i|0,e=(e-t)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function sm(n){let e=n,A=n;do(e.x<A.x||e.x===A.x&&e.y<A.y)&&(A=e),e=e.next;while(e!==n);return A}function wf(n,e,A,t,i,s,r,o){return(i-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(t-o)>=(A-r)*(e-o)&&(A-r)*(s-o)>=(i-r)*(t-o)}function zs(n,e,A,t,i,s,r,o){return!(n===r&&e===o)&&wf(n,e,A,t,i,s,r,o)}function rm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!om(n,e)&&(fr(n,e)&&fr(e,n)&&am(n,e)&&(gA(n.prev,n,e.prev)||gA(n,e.prev,e))||os(n,e)&&gA(n.prev,n,n.next)>0&&gA(e.prev,e,e.next)>0)}function gA(n,e,A){return(e.y-n.y)*(A.x-e.x)-(e.x-n.x)*(A.y-e.y)}function os(n,e){return n.x===e.x&&n.y===e.y}function bf(n,e,A,t){let i=Eo(gA(n,e,A)),s=Eo(gA(n,e,t)),r=Eo(gA(A,t,n)),o=Eo(gA(A,t,e));return!!(i!==s&&r!==o||i===0&&To(n,A,e)||s===0&&To(n,t,e)||r===0&&To(A,n,t)||o===0&&To(A,e,t))}function To(n,e,A){return e.x<=Math.max(n.x,A.x)&&e.x>=Math.min(n.x,A.x)&&e.y<=Math.max(n.y,A.y)&&e.y>=Math.min(n.y,A.y)}function Eo(n){return n>0?1:n<0?-1:0}function om(n,e){let A=n;do{if(A.i!==n.i&&A.next.i!==n.i&&A.i!==e.i&&A.next.i!==e.i&&bf(A,A.next,n,e))return!0;A=A.next}while(A!==n);return!1}function fr(n,e){return gA(n.prev,n,n.next)<0?gA(n,e,n.next)>=0&&gA(n,n.prev,e)>=0:gA(n,e,n.prev)<0||gA(n,n.next,e)<0}function am(n,e){let A=n,t=!1,i=(n.x+e.x)/2,s=(n.y+e.y)/2;do A.y>s!=A.next.y>s&&A.next.y!==A.y&&i<(A.next.x-A.x)*(s-A.y)/(A.next.y-A.y)+A.x&&(t=!t),A=A.next;while(A!==n);return t}function Tf(n,e){let A=$c(n.i,n.x,n.y),t=$c(e.i,e.x,e.y),i=n.next,s=e.prev;return n.next=e,e.prev=n,A.next=i,i.prev=A,t.next=A,A.prev=t,s.next=t,t.prev=s,t}function bu(n,e,A,t){let i=$c(n,e,A);return t?(i.next=t.next,i.prev=t,t.next.prev=i,t.next=i):(i.prev=i,i.next=i),i}function dr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $c(n,e,A){return{i:n,x:e,y:A,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cm(n,e,A,t){let i=0;for(let s=e,r=A-t;s<A;s+=t)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var Jc=class{static triangulate(e,A,t=2){return Yp(e,A,t)}},Yi=class n{static area(e){let A=e.length,t=0;for(let i=A-1,s=0;s<A;i=s++)t+=e[i].x*e[s].y-e[s].x*e[i].y;return t*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,A){let t=[],i=[],s=[];Tu(e),Eu(t,e);let r=e.length;A.forEach(Tu);for(let a=0;a<A.length;a++)i.push(r),r+=A[a].length,Eu(t,A[a]);let o=Jc.triangulate(t,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}};function Tu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Eu(n,e){for(let A=0;A<e.length;A++)n.push(e[A].x),n.push(e[A].y)}var LA=class n extends DA{constructor(e=1,A=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:A,widthSegments:t,heightSegments:i};let s=e/2,r=A/2,o=Math.floor(t),a=Math.floor(i),c=o+1,l=a+1,h=e/o,f=A/a,u=[],p=[],g=[],m=[];for(let d=0;d<l;d++){let S=d*f-r;for(let y=0;y<c;y++){let _=y*h-s;p.push(_,-S,0),g.push(0,0,1),m.push(y/o),m.push(1-d/a)}}for(let d=0;d<a;d++)for(let S=0;S<o;S++){let y=S+c*d,_=S+c*(d+1),C=S+1+c*(d+1),T=S+1+c*d;u.push(y,_,T),u.push(_,C,T)}this.setIndex(u),this.setAttribute("position",new SA(p,3)),this.setAttribute("normal",new SA(g,3)),this.setAttribute("uv",new SA(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var pr=class n extends DA{constructor(e=new rs([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),A=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:A};let t=[],i=[],s=[],r=[],o=0,a=0;if(Array.isArray(e)===!1)c(e);else for(let l=0;l<e.length;l++)c(e[l]),this.addGroup(o,a,l),o+=a,a=0;this.setIndex(t),this.setAttribute("position",new SA(i,3)),this.setAttribute("normal",new SA(s,3)),this.setAttribute("uv",new SA(r,2));function c(l){let h=i.length/3,f=l.extractPoints(A),u=f.shape,p=f.holes;Yi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,d=p.length;m<d;m++){let S=p[m];Yi.isClockWise(S)===!0&&(p[m]=S.reverse())}let g=Yi.triangulateShape(u,p);for(let m=0,d=p.length;m<d;m++){let S=p[m];u=u.concat(S)}for(let m=0,d=u.length;m<d;m++){let S=u[m];i.push(S.x,S.y,0),s.push(0,0,1),r.push(S.x,S.y)}for(let m=0,d=g.length;m<d;m++){let S=g[m],y=S[0]+h,_=S[1]+h,C=S[2]+h;t.push(y,_,C),a+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),A=this.parameters.shapes;return lm(A,e)}static fromJSON(e,A){let t=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=A[e.shapes[i]];t.push(r)}return new n(t,e.curveSegments)}};function lm(n,e){if(e.shapes=[],Array.isArray(n))for(let A=0,t=n.length;A<t;A++){let i=n[A];e.shapes.push(i.uuid)}else e.shapes.push(n.uuid);return e}var mr=class n extends DA{constructor(e=1,A=32,t=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:A,heightSegments:t,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},A=Math.max(3,Math.floor(A)),t=Math.max(2,Math.floor(t));let a=Math.min(r+o,Math.PI),c=0,l=[],h=new R,f=new R,u=[],p=[],g=[],m=[];for(let d=0;d<=t;d++){let S=[],y=d/t,_=0;d===0&&r===0?_=.5/A:d===t&&a===Math.PI&&(_=-.5/A);for(let C=0;C<=A;C++){let T=C/A;h.x=-e*Math.cos(i+T*s)*Math.sin(r+y*o),h.y=e*Math.cos(r+y*o),h.z=e*Math.sin(i+T*s)*Math.sin(r+y*o),p.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),m.push(T+_,1-y),S.push(c++)}l.push(S)}for(let d=0;d<t;d++)for(let S=0;S<A;S++){let y=l[d][S+1],_=l[d][S],C=l[d+1][S],T=l[d+1][S+1];(d!==0||r>0)&&u.push(y,_,T),(d!==t-1||a<Math.PI)&&u.push(_,C,T)}this.setIndex(u),this.setAttribute("position",new SA(p,3)),this.setAttribute("normal",new SA(g,3)),this.setAttribute("uv",new SA(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var as=class extends OA{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},HA=class extends it{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},KA=class extends HA{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(A){this.ior=(1+.4*A)/(1-.4*A)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Go=class extends it{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wo=class extends it{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ro(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function um(n){function e(i,s){return n[i]-n[s]}let A=n.length,t=new Array(A);for(let i=0;i!==A;++i)t[i]=i;return t.sort(e),t}function Ru(n,e,A){let t=n.length,i=new n.constructor(t);for(let s=0,r=0;r!==t;++s){let o=A[s]*e;for(let a=0;a!==e;++a)i[r++]=n[o+a]}return i}function Ef(n,e,A,t){let i=1,s=n[0];for(;s!==void 0&&s[t]===void 0;)s=n[i++];if(s===void 0)return;let r=s[t];if(r!==void 0)if(Array.isArray(r))do r=s[t],r!==void 0&&(e.push(s.time),A.push(...r)),s=n[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[t],r!==void 0&&(e.push(s.time),r.toArray(A,A.length)),s=n[i++];while(s!==void 0);else do r=s[t],r!==void 0&&(e.push(s.time),A.push(r)),s=n[i++];while(s!==void 0)}var xn=class{constructor(e,A,t,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new A.constructor(t),this.sampleValues=A,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(e){let A=this.parameterPositions,t=this._cachedIndex,i=A[t],s=A[t-1];t:{e:{let r;A:{n:if(!(e<i)){for(let o=t+2;;){if(i===void 0){if(e<s)break n;return t=A.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===o)break;if(s=i,i=A[++t],e<i)break e}r=A.length;break A}if(!(e>=s)){let o=A[1];e<o&&(t=2,s=o);for(let a=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===a)break;if(i=s,s=A[--t-1],e>=s)break e}r=t,t=0;break A}break t}for(;t<r;){let o=t+r>>>1;e<A[o]?r=o:t=o+1}if(i=A[t],s=A[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=A.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,i)}return this.interpolate_(t,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let A=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)A[r]=t[s+r];return A}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends xn{constructor(e,A,t,i){super(e,A,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(e,A,t){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Xc:s=e,o=2*A-t;break;case qc:s=i.length-2,o=A+i[s]-i[s+1];break;default:s=e,o=t}if(a===void 0)switch(this.getSettings_().endingEnd){case Xc:r=e,a=2*t-A;break;case qc:r=1,a=t+i[1]-i[0];break;default:r=e-1,a=A}let c=(t-A)*.5,l=this.valueSize;this._weightPrev=c/(A-o),this._weightNext=c/(a-t),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,l=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(t-A)/(i-A),g=p*p,m=g*p,d=-f*m+2*f*g-f*p,S=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,y=(-1-u)*m+(1.5+u)*g+.5*p,_=u*m-u*g;for(let C=0;C!==o;++C)s[C]=d*r[l+C]+S*r[c+C]+y*r[a+C]+_*r[h+C];return s}},qo=class extends xn{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,l=(t-A)/(i-A),h=1-l;for(let f=0;f!==o;++f)s[f]=r[c+f]*h+r[a+f]*l;return s}},Yo=class extends xn{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rt=class{constructor(e,A,t,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(A===void 0||A.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(A,this.TimeBufferType),this.values=Ro(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let A=e.constructor,t;if(A.toJSON!==this.toJSON)t=A.toJSON(e);else{t={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(t.interpolation=i)}return t.type=e.ValueTypeName,t}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let A;switch(e){case ai:A=this.InterpolantFactoryMethodDiscrete;break;case ci:A=this.InterpolantFactoryMethodLinear;break;case Co:A=this.InterpolantFactoryMethodSmooth;break}if(A===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=A,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ai;case this.InterpolantFactoryMethodLinear:return ci;case this.InterpolantFactoryMethodSmooth:return Co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let A=this.times;for(let t=0,i=A.length;t!==i;++t)A[t]+=e}return this}scale(e){if(e!==1){let A=this.times;for(let t=0,i=A.length;t!==i;++t)A[t]*=e}return this}trim(e,A){let t=this.times,i=t.length,s=0,r=i-1;for(;s!==i&&t[s]<e;)++s;for(;r!==-1&&t[r]>A;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=t.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,A=this.getValueSize();A-Math.floor(A)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let t=this.times,i=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=t[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&hm(i))for(let o=0,a=i.length;o!==a;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),A=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===Co,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(i)a=!0;else{let h=o*t,f=h-t,u=h+t;for(let p=0;p!==t;++p){let g=A[h+p];if(g!==A[f+p]||g!==A[u+p]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let h=o*t,f=r*t;for(let u=0;u!==t;++u)A[f+u]=A[h+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*t,a=r*t,c=0;c!==t;++c)A[a+c]=A[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=A.slice(0,r*t)):(this.times=e,this.values=A),this}clone(){let e=this.times.slice(),A=this.values.slice(),t=this.constructor,i=new t(this.name,e,A);return i.createInterpolant=this.createInterpolant,i}};rt.prototype.ValueTypeName="";rt.prototype.TimeBufferType=Float32Array;rt.prototype.ValueBufferType=Float32Array;rt.prototype.DefaultInterpolation=ci;var _n=class extends rt{constructor(e,A,t){super(e,A,t)}};_n.prototype.ValueTypeName="bool";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=ai;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends rt{constructor(e,A,t,i){super(e,A,t,i)}};gr.prototype.ValueTypeName="color";var $t=class extends rt{constructor(e,A,t,i){super(e,A,t,i)}};$t.prototype.ValueTypeName="number";var Zo=class extends xn{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(t-A)/(i-A),c=e*o;for(let l=c+o;c!==l;c+=4)Tt.slerpFlat(s,0,r,c-o,r,c,a);return s}},Jt=class extends rt{constructor(e,A,t,i){super(e,A,t,i)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};Jt.prototype.ValueTypeName="quaternion";Jt.prototype.InterpolantFactoryMethodSmooth=void 0;var vn=class extends rt{constructor(e,A,t){super(e,A,t)}};vn.prototype.ValueTypeName="string";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=ai;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var jt=class extends rt{constructor(e,A,t,i){super(e,A,t,i)}};jt.prototype.ValueTypeName="vector";var xr=class{constructor(e="",A=-1,t=[],i=of){this.name=e,this.tracks=t,this.duration=A,this.blendMode=i,this.uuid=wt(),this.duration<0&&this.resetDuration()}static parse(e){let A=[],t=e.tracks,i=1/(e.fps||1);for(let r=0,o=t.length;r!==o;++r)A.push(dm(t[r]).scale(i));let s=new this(e.name,e.duration,A,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let A=[],t=e.tracks,i={name:e.name,duration:e.duration,tracks:A,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=t.length;s!==r;++s)A.push(rt.toJSON(t[s]));return i}static CreateFromMorphTargetSequence(e,A,t,i){let s=A.length,r=[];for(let o=0;o<s;o++){let a=[],c=[];a.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let l=um(a);a=Ru(a,1,l),c=Ru(c,1,l),!i&&a[0]===0&&(a.push(s),c.push(c[0])),r.push(new $t(".morphTargetInfluences["+A[o].name+"]",a,c).scale(1/t))}return new this(e,-1,r)}static findByName(e,A){let t=e;if(!Array.isArray(e)){let i=e;t=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<t.length;i++)if(t[i].name===A)return t[i];return null}static CreateClipsFromMorphTargetSequences(e,A,t){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.name.match(s);if(l&&l.length>1){let h=l[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let r=[];for(let o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],A,t));return r}static parseAnimation(e,A){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(h,f,u,p,g){if(u.length!==0){let m=[],d=[];Ef(u,m,d,p),m.length!==0&&g.push(new h(f,m,d))}},i=[],s=e.name||"default",r=e.fps||30,o=e.blendMode,a=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let u={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let g=0;g<f[p].morphTargets.length;g++)u[f[p].morphTargets[g]]=-1;for(let g in u){let m=[],d=[];for(let S=0;S!==f[p].morphTargets.length;++S){let y=f[p];m.push(y.time),d.push(y.morphTarget===g?1:0)}i.push(new $t(".morphTargetInfluence["+g+"]",m,d))}a=u.length*r}else{let u=".bones["+A[h].name+"]";t(jt,u+".position",f,"pos",i),t(Jt,u+".quaternion",f,"rot",i),t(jt,u+".scale",f,"scl",i)}}return i.length===0?null:new this(s,a,i,o)}resetDuration(){let e=this.tracks,A=0;for(let t=0,i=e.length;t!==i;++t){let s=this.tracks[t];A=Math.max(A,s.times[s.times.length-1])}return this.duration=A,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let A=0;A<this.tracks.length;A++)e=e&&this.tracks[A].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let A=0;A<this.tracks.length;A++)e.push(this.tracks[A].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function fm(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $t;case"vector":case"vector2":case"vector3":case"vector4":return jt;case"color":return gr;case"quaternion":return Jt;case"bool":case"boolean":return _n;case"string":return vn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function dm(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=fm(n.type);if(n.times===void 0){let A=[],t=[];Ef(n.keys,A,t,"value"),n.times=A,n.values=t}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var dn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ko=class{constructor(e,A,t){let i=this,s=!1,r=0,o=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=A,this.onError=t,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,o),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return a?a(l):l},this.setURLModifier=function(l){return a=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,f=c.length;h<f;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return p}return null}}},Rf=new Ko,Qt=class{constructor(e){this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,A){let t=this;return new Promise(function(i,s){t.load(e,i,A,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qt.DEFAULT_MATERIAL_NAME="__DEFAULT";var un={},jc=class extends Error{constructor(e,A){super(e),this.response=A}},cs=class extends Qt{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,A,t,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=dn.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{A&&A(s),this.manager.itemEnd(e)},0),s;if(un[e]!==void 0){un[e].push({onLoad:A,onProgress:t,onError:i});return}un[e]=[],un[e].push({onLoad:A,onProgress:t,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,a=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=un[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,p=u!==0,g=0,m=new ReadableStream({start(d){S();function S(){h.read().then(({done:y,value:_})=>{if(y)d.close();else{g+=_.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:u});for(let T=0,P=l.length;T<P;T++){let I=l[T];I.onProgress&&I.onProgress(C)}d.enqueue(_),S()}},y=>{d.error(y)})}}});return new Response(m)}else throw new jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(l=>new DOMParser().parseFromString(l,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(p=>u.decode(p))}}}).then(c=>{dn.add(e,c);let l=un[e];delete un[e];for(let h=0,f=l.length;h<f;h++){let u=l[h];u.onLoad&&u.onLoad(c)}}).catch(c=>{let l=un[e];if(l===void 0)throw this.manager.itemError(e),c;delete un[e];for(let h=0,f=l.length;h<f;h++){let u=l[h];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var $o=class extends Qt{constructor(e){super(e)}load(e,A,t,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=dn.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){A&&A(r),s.manager.itemEnd(e)},0),r;let o=$i("img");function a(){l(),dn.add(e,this),A&&A(this),s.manager.itemEnd(e)}function c(h){l(),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){o.removeEventListener("load",a,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var _r=class extends Qt{constructor(e){super(e)}load(e,A,t,i){let s=new dA,r=new $o(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,A!==void 0&&A(s)},t,i),s}},ls=class extends hA{constructor(e,A=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=A}dispose(){}copy(e,A){return super.copy(e,A),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let A=super.toJSON(e);return A.object.color=this.color.getHex(),A.object.intensity=this.intensity,this.groundColor!==void 0&&(A.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(A.object.distance=this.distance),this.angle!==void 0&&(A.object.angle=this.angle),this.decay!==void 0&&(A.object.decay=this.decay),this.penumbra!==void 0&&(A.object.penumbra=this.penumbra),this.shadow!==void 0&&(A.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(A.object.target=this.target.uuid),A}};var kc=new be,Cu=new R,Pu=new R,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=dt,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hn,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let A=this.camera,t=this.matrix;Cu.setFromMatrixPosition(e.matrixWorld),A.position.copy(Cu),Pu.setFromMatrixPosition(e.target.matrixWorld),A.lookAt(Pu),A.updateMatrixWorld(),kc.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qc=class extends vr{constructor(){super(new MA(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let A=this.camera,t=li*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||A.far;(t!==A.fov||i!==A.aspect||s!==A.far)&&(A.fov=t,A.aspect=i,A.far=s,A.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},gi=class extends ls{constructor(e,A,t=0,i=Math.PI/3,s=0,r=2){super(e,A),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hA.DEFAULT_UP),this.updateMatrix(),this.target=new hA,this.distance=t,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Qc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,A){return super.copy(e,A),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Du=new be,Hs=new R,Vc=new R,el=class extends vr{constructor(){super(new MA(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,A=0){let t=this.camera,i=this.matrix,s=e.distance||t.far;s!==t.far&&(t.far=s,t.updateProjectionMatrix()),Hs.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hs),Vc.copy(t.position),Vc.add(this._cubeDirections[A]),t.up.copy(this._cubeUps[A]),t.lookAt(Vc),t.updateMatrixWorld(),i.makeTranslation(-Hs.x,-Hs.y,-Hs.z),Du.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du)}},yr=class extends ls{constructor(e,A,t=0,i=2){super(e,A),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=i,this.shadow=new el}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,A){return super.copy(e,A),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ft=class extends js{constructor(e=-1,A=1,t=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=A,this.top=t,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,A){return super.copy(e,A),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,A,t,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=A,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),A=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=t-e,r=t+e,o=i+A,a=i-A;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=l*this.view.offsetY,a=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let A=super.toJSON(e);return A.object.zoom=this.zoom,A.object.left=this.left,A.object.right=this.right,A.object.top=this.top,A.object.bottom=this.bottom,A.object.near=this.near,A.object.far=this.far,this.view!==null&&(A.object.view=Object.assign({},this.view)),A}},Al=class extends vr{constructor(){super(new ft(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends ls{constructor(e,A){super(e,A),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hA.DEFAULT_UP),this.updateMatrix(),this.target=new hA,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yn=class{static extractUrlBase(e){let A=e.lastIndexOf("/");return A===-1?"./":e.slice(0,A+1)}static resolveURL(e,A){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(A)&&/^\//.test(e)&&(A=A.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:A+e)}},Sr=class extends DA{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var wr=class extends Qt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,A,t,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=dn.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{A&&A(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){A&&A(r),s.manager.itemEnd(e)},0),r}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let a=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return dn.add(e,c),A&&A(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),dn.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});dn.add(e,a),s.manager.itemStart(e)}};var Jo=class extends MA{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Sl="\\[\\]\\.:\\/",pm=new RegExp("["+Sl+"]","g"),wl="[^"+Sl+"]",mm="[^"+Sl.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",wl),xm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),ym=new RegExp("^"+gm+xm+_m+vm+"$"),Mm=["material","materials","bones","map"],tl=class{constructor(e,A,t){let i=t||aA.parseTrackName(A);this._targetGroup=e,this._bindings=e.subscribe_(A,i)}getValue(e,A){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(e,A)}setValue(e,A){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(e,A)}bind(){let e=this._bindings;for(let A=this._targetGroup.nCachedObjects_,t=e.length;A!==t;++A)e[A].bind()}unbind(){let e=this._bindings;for(let A=this._targetGroup.nCachedObjects_,t=e.length;A!==t;++A)e[A].unbind()}},aA=class n{constructor(e,A,t){this.path=A,this.parsedPath=t||n.parseTrackName(A),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,A,t){return e&&e.isAnimationObjectGroup?new n.Composite(e,A,t):new n(e,A,t)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(e){let A=ym.exec(e);if(A===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let t={nodeName:A[2],objectName:A[3],objectIndex:A[4],propertyName:A[5],propertyIndex:A[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=t.nodeName.substring(i+1);Mm.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return t}static findNode(e,A){if(A===void 0||A===""||A==="."||A===-1||A===e.name||A===e.uuid)return e;if(e.skeleton){let t=e.skeleton.getBoneByName(A);if(t!==void 0)return t}if(e.children){let t=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===A||o.uuid===A)return o;let a=t(o.children);if(a)return a}return null},i=t(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,A){e[A]=this.targetObject[this.propertyName]}_getValue_array(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)e[A++]=t[i]}_getValue_arrayElement(e,A){e[A]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,A){this.resolvedProperty.toArray(e,A)}_setValue_direct(e,A){this.targetObject[this.propertyName]=e[A]}_setValue_direct_setNeedsUpdate(e,A){this.targetObject[this.propertyName]=e[A],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,A){this.targetObject[this.propertyName]=e[A],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++]}_setValue_array_setNeedsUpdate(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,A){this.resolvedProperty[this.propertyIndex]=e[A]}_setValue_arrayElement_setNeedsUpdate(e,A){this.resolvedProperty[this.propertyIndex]=e[A],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,A){this.resolvedProperty[this.propertyIndex]=e[A],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,A){this.resolvedProperty.fromArray(e,A)}_setValue_fromArray_setNeedsUpdate(e,A){this.resolvedProperty.fromArray(e,A),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,A){this.resolvedProperty.fromArray(e,A),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,A){this.bind(),this.getValue(e,A)}_setValue_unbound(e,A){this.bind(),this.setValue(e,A)}bind(){let e=this.node,A=this.parsedPath,t=A.objectName,i=A.propertyName,s=A.propertyIndex;if(e||(e=n.findNode(this.rootNode,A.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let c=A.objectIndex;switch(t){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[t]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=A.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};aA.Composite=tl;aA.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};aA.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};aA.prototype.GetterByBindingType=[aA.prototype._getValue_direct,aA.prototype._getValue_array,aA.prototype._getValue_arrayElement,aA.prototype._getValue_toArray];aA.prototype.SetterByBindingTypeAndVersioning=[[aA.prototype._setValue_direct,aA.prototype._setValue_direct_setNeedsUpdate,aA.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[aA.prototype._setValue_array,aA.prototype._setValue_array_setNeedsUpdate,aA.prototype._setValue_array_setMatrixWorldNeedsUpdate],[aA.prototype._setValue_arrayElement,aA.prototype._setValue_arrayElement_setNeedsUpdate,aA.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[aA.prototype._setValue_fromArray,aA.prototype._setValue_fromArray_setNeedsUpdate,aA.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);var br=class extends ui{constructor(e,A,t=1){super(e,A),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=t}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let A=super.clone(e);return A.meshPerAttribute=this.meshPerAttribute,A}toJSON(e){let A=super.toJSON(e);return A.isInstancedInterleavedBuffer=!0,A.meshPerAttribute=this.meshPerAttribute,A}};function bl(n,e,A,t){let i=Sm(t);switch(A){case ul:return n*e;case Vn:return n*e/i.components*i.byteLength;case fa:return n*e/i.components*i.byteLength;case dl:return n*e*2/i.components*i.byteLength;case da:return n*e*2/i.components*i.byteLength;case fl:return n*e*3/i.components*i.byteLength;case zA:return n*e*4/i.components*i.byteLength;case pa:return n*e*4/i.components*i.byteLength;case Rr:case Cr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pr:case Dr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ga:case _a:return Math.max(n,16)*Math.max(e,8)/4;case ma:case xa:return Math.max(n,8)*Math.max(e,8)/2;case va:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ba:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Da:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case La:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ba:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Na:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ir:case Fa:case Oa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pl:case Ha:return Math.ceil(n/4)*Math.ceil(e/4)*8;case za:case ka:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${A} format.`)}function Sm(n){switch(n){case dt:case cl:return{byteLength:1,components:1};case fs:case ll:case XA:return{byteLength:2,components:1};case ha:case ua:return{byteLength:2,components:4};case kn:case la:case Rt:return{byteLength:4,components:1};case hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jf(){let n=null,e=!1,A=null,t=null;function i(s,r){A(s,r),t=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&A!==null&&(t=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(t),e=!1},setAnimationLoop:function(s){A=s},setContext:function(s){n=s}}}function wm(n){let e=new WeakMap;function A(o,a){let c=o.array,l=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(a,f),n.bufferData(a,c,l),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function t(o,a,c){let l=a.array,h=a.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,l);else{h.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<h.length;u++){let p=h[f],g=h[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,h[f]=g)}h.length=f+1;for(let u=0,p=h.length;u<p;u++){let g=h[u];n.bufferSubData(c,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,A(o,a));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(c.buffer,o,a),c.version=o.version}}return{get:i,remove:s,update:r}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Om=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zm=`#define PI 3.141592653589793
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
} // validated`,Km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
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
#endif`,Sg=`struct PhysicalMaterial {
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
}`,wg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,I0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,H0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,k0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,J0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:bm,alphahash_pars_fragment:Tm,alphamap_fragment:Em,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Dm,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:Um,begin_vertex:Bm,beginnormal_vertex:Nm,bsdfs:Fm,iridescence_fragment:Om,bumpmap_pars_fragment:Hm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Gm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:Zm,cube_uv_reflection_fragment:Km,defaultnormal_vertex:$m,displacementmap_pars_vertex:Jm,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:eg,colorspace_fragment:Ag,colorspace_pars_fragment:tg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:og,fog_vertex:ag,fog_pars_vertex:cg,fog_fragment:lg,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:fg,lights_lambert_fragment:dg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:_g,lights_phong_fragment:vg,lights_phong_pars_fragment:yg,lights_physical_fragment:Mg,lights_physical_pars_fragment:Sg,lights_fragment_begin:wg,lights_fragment_maps:bg,lights_fragment_end:Tg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Pg,map_fragment:Dg,map_pars_fragment:Ig,map_particle_fragment:Lg,map_particle_pars_fragment:Ug,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Hg,morphtarget_pars_vertex:zg,morphtarget_vertex:kg,normal_fragment_begin:Vg,normal_fragment_maps:Gg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Jg,opaque_fragment:jg,packing:Qg,premultiplied_alpha_fragment:e0,project_vertex:A0,dithering_fragment:t0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:o0,shadowmap_vertex:a0,shadowmask_pars_fragment:c0,skinbase_vertex:l0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:f0,specularmap_fragment:d0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:x0,transmission_pars_fragment:_0,uv_pars_fragment:v0,uv_pars_vertex:y0,uv_vertex:M0,worldpos_vertex:S0,background_vert:w0,background_frag:b0,backgroundCube_vert:T0,backgroundCube_frag:E0,cube_vert:R0,cube_frag:C0,depth_vert:P0,depth_frag:D0,distanceRGBA_vert:I0,distanceRGBA_frag:L0,equirect_vert:U0,equirect_frag:B0,linedashed_vert:N0,linedashed_frag:F0,meshbasic_vert:O0,meshbasic_frag:H0,meshlambert_vert:z0,meshlambert_frag:k0,meshmatcap_vert:V0,meshmatcap_frag:G0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:Z0,meshphysical_frag:K0,meshtoon_vert:$0,meshtoon_frag:J0,points_vert:j0,points_frag:Q0,shadow_vert:ex,shadow_frag:Ax,sprite_vert:tx,sprite_frag:nx},ne={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},An={basic:{uniforms:$A([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:$A([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Me(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:$A([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:$A([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:$A([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new Me(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:$A([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:$A([ne.points,ne.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:$A([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:$A([ne.common,ne.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:$A([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:$A([ne.sprite,ne.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:$A([ne.common,ne.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:$A([ne.lights,ne.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};An.physical={uniforms:$A([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Wa={r:0,b:0,g:0},yi=new zt,ix=new be;function sx(n,e,A,t,i,s,r){let o=new Me(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?A:e).get(_)),_}function g(y){let _=!1,C=p(y);C===null?d(o,a):C&&C.isColor&&(d(C,1),_=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){let C=p(_);C&&(C.isCubeTexture||C.mapping===Er)?(l===void 0&&(l=new Ge(new Et(1,1,1),new OA({name:"BackgroundCubeMaterial",uniforms:vi(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:WA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),yi.copy(_.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),l.material.uniforms.envMap.value=C,l.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(yi)),l.material.toneMapped=Ve.getTransfer(C.colorSpace)!==nA,(h!==C||f!==C.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=C,f=C.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ge(new LA(2,2),new OA({name:"BackgroundMaterial",uniforms:vi(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(C.colorSpace)!==nA,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=C,f=C.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,_){y.getRGB(Wa,yl(n)),t.buffers.color.setClear(Wa.r,Wa.g,Wa.b,_,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,d(o,a)},render:g,addToRenderList:m,dispose:S}}function rx(n,e){let A=n.getParameter(n.MAX_VERTEX_ATTRIBS),t={},i=f(null),s=i,r=!1;function o(x,E,N,O,G){let K=!1,W=h(O,N,E);s!==W&&(s=W,c(s.object)),K=u(x,O,N,G),K&&p(x,O,N,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,_(x,E,N,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function a(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function l(x){return n.deleteVertexArray(x)}function h(x,E,N){let O=N.wireframe===!0,G=t[x.id];G===void 0&&(G={},t[x.id]=G);let K=G[E.id];K===void 0&&(K={},G[E.id]=K);let W=K[O];return W===void 0&&(W=f(a()),K[O]=W),W}function f(x){let E=[],N=[],O=[];for(let G=0;G<A;G++)E[G]=0,N[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:O,object:x,attributes:{},index:null}}function u(x,E,N,O){let G=s.attributes,K=E.attributes,W=0,q=N.getAttributes();for(let z in q)if(q[z].location>=0){let le=G[z],xe=K[z];if(xe===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(xe=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(xe=x.instanceColor)),le===void 0||le.attribute!==xe||xe&&le.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function p(x,E,N,O){let G={},K=E.attributes,W=0,q=N.getAttributes();for(let z in q)if(q[z].location>=0){let le=K[z];le===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(le=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(le=x.instanceColor));let xe={};xe.attribute=le,le&&le.data&&(xe.data=le.data),G[z]=xe,W++}s.attributes=G,s.attributesNum=W,s.index=O}function g(){let x=s.newAttributes;for(let E=0,N=x.length;E<N;E++)x[E]=0}function m(x){d(x,0)}function d(x,E){let N=s.newAttributes,O=s.enabledAttributes,G=s.attributeDivisors;N[x]=1,O[x]===0&&(n.enableVertexAttribArray(x),O[x]=1),G[x]!==E&&(n.vertexAttribDivisor(x,E),G[x]=E)}function S(){let x=s.newAttributes,E=s.enabledAttributes;for(let N=0,O=E.length;N<O;N++)E[N]!==x[N]&&(n.disableVertexAttribArray(N),E[N]=0)}function y(x,E,N,O,G,K,W){W===!0?n.vertexAttribIPointer(x,E,N,G,K):n.vertexAttribPointer(x,E,N,O,G,K)}function _(x,E,N,O){g();let G=O.attributes,K=N.getAttributes(),W=E.defaultAttributeValues;for(let q in K){let z=K[q];if(z.location>=0){let ee=G[q];if(ee===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(ee=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(ee=x.instanceColor)),ee!==void 0){let le=ee.normalized,xe=ee.itemSize,ze=e.get(ee);if(ze===void 0)continue;let oA=ze.buffer,Y=ze.type,Ae=ze.bytesPerElement,pe=Y===n.INT||Y===n.UNSIGNED_INT||ee.gpuType===la;if(ee.isInterleavedBufferAttribute){let se=ee.data,Se=se.stride,Je=ee.offset;if(se.isInstancedInterleavedBuffer){for(let Re=0;Re<z.locationSize;Re++)d(z.location+Re,se.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Re=0;Re<z.locationSize;Re++)m(z.location+Re);n.bindBuffer(n.ARRAY_BUFFER,oA);for(let Re=0;Re<z.locationSize;Re++)y(z.location+Re,xe/z.locationSize,Y,le,Se*Ae,(Je+xe/z.locationSize*Re)*Ae,pe)}else{if(ee.isInstancedBufferAttribute){for(let se=0;se<z.locationSize;se++)d(z.location+se,ee.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let se=0;se<z.locationSize;se++)m(z.location+se);n.bindBuffer(n.ARRAY_BUFFER,oA);for(let se=0;se<z.locationSize;se++)y(z.location+se,xe/z.locationSize,Y,le,xe*Ae,xe/z.locationSize*se*Ae,pe)}}else if(W!==void 0){let le=W[q];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(z.location,le);break;case 3:n.vertexAttrib3fv(z.location,le);break;case 4:n.vertexAttrib4fv(z.location,le);break;default:n.vertexAttrib1fv(z.location,le)}}}}S()}function C(){I();for(let x in t){let E=t[x];for(let N in E){let O=E[N];for(let G in O)l(O[G].object),delete O[G];delete E[N]}delete t[x]}}function T(x){if(t[x.id]===void 0)return;let E=t[x.id];for(let N in E){let O=E[N];for(let G in O)l(O[G].object),delete O[G];delete E[N]}delete t[x.id]}function P(x){for(let E in t){let N=t[E];if(N[x.id]===void 0)continue;let O=N[x.id];for(let G in O)l(O[G].object),delete O[G];delete N[x.id]}}function I(){w(),r=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function ox(n,e,A){let t;function i(c){t=c}function s(c,l){n.drawArrays(t,c,l),A.update(l,t,1)}function r(c,l,h){h!==0&&(n.drawArraysInstanced(t,c,l,h),A.update(l,t,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];A.update(u,t,1)}function a(c,l,h,f){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<c.length;p++)r(c[p],l[p],f[p]);else{u.multiDrawArraysInstancedWEBGL(t,c,0,l,0,f,0,h);let p=0;for(let g=0;g<h;g++)p+=l[g]*f[g];A.update(p,t,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function ax(n,e,A,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){return!(P!==zA&&t.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let I=P===XA&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==dt&&t.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Rt&&!I)}function a(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=A.precision!==void 0?A.precision:"highp",l=a(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let h=A.logarithmicDepthBuffer===!0,f=A.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:C,maxSamples:T}}function cx(n){let e=this,A=null,t=0,i=!1,s=!1,r=new Mt,o=new Ue,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let u=h.length!==0||f||t!==0||i;return i=f,t=h.length,u},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){A=l(h,f,0)},this.setState=function(h,f,u){let p=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!i||p===null||p.length===0||s&&!m)s?l(null):c();else{let S=s?0:t,y=S*4,_=d.clippingState||null;a.value=_,_=l(p,f,y,u);for(let C=0;C!==y;++C)_[C]=A[C];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){a.value!==A&&(a.value=A,a.needsUpdate=t>0),e.numPlanes=t,e.numIntersection=0}function l(h,f,u,p){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=a.value,p!==!0||m===null){let d=u+g*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=u;y!==g;++y,_+=4)r.copy(h[y]).applyMatrix4(S,o),r.normal.toArray(m,_),m[_+3]=r.constant}a.value=m,a.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function lx(n){let e=new WeakMap;function A(r,o){return o===hs?r.mapping=xi:o===ca&&(r.mapping=_i),r}function t(r){if(r&&r.isTexture){let o=r.mapping;if(o===hs||o===ca)if(e.has(r)){let a=e.get(r).texture;return A(a,r.mapping)}else{let a=r.image;if(a&&a.height>0){let c=new es(a.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",i),A(c.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function s(){e=new WeakMap}return{get:t,dispose:s}}var _s=4,Cf=[.125,.215,.35,.446,.526,.582],wi=20,Tl=new ft,Pf=new Me,El=null,Rl=0,Cl=0,Pl=!1,Si=(1+Math.sqrt(5))/2,xs=1/Si,Df=[new R(-Si,xs,0),new R(Si,xs,0),new R(-xs,0,Si),new R(xs,0,Si),new R(0,Si,-xs),new R(0,Si,xs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],hx=new R,ys=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,A=0,t=.1,i=100,s={}){let{size:r=256,position:o=hx}=s;El=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,t,i,a,o),A>0&&this._blur(a,0,0,A),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,A=null){return this._fromTexture(e,A)}fromCubemap(e,A=null){return this._fromTexture(e,A)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Rl,Cl),this._renderer.xr.enabled=Pl,e.scissorTest=!1,Xa(e,0,0,e.width,e.height)}_fromTexture(e,A){e.mapping===xi||e.mapping===_i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=A||this._allocateTargets();return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),A=4*this._cubeSize,t={magFilter:rA,minFilter:rA,generateMipmaps:!1,type:XA,format:zA,colorSpace:GA,depthBuffer:!1},i=If(e,A,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==A){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(e,A,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ux(s)),this._blurMaterial=fx(s,e,A)}return i}_compileMaterial(e){let A=new Ge(this._lodPlanes[0],e);this._renderer.compile(A,Tl)}_sceneToCubeUV(e,A,t,i,s){let a=new MA(90,1,A,t),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Pf),h.toneMapping=Vt,h.autoClear=!1;let p=new st({name:"PMREM.Background",side:WA,depthWrite:!1,depthTest:!1}),g=new Ge(new Et,p),m=!1,d=e.background;d?d.isColor&&(p.color.copy(d),e.background=null,m=!0):(p.color.copy(Pf),m=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(a.up.set(0,c[S],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[S],s.y,s.z)):y===1?(a.up.set(0,0,c[S]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[S],s.z)):(a.up.set(0,c[S],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[S]));let _=this._cubeSize;Xa(i,y*_,S>2?_:0,_,_),h.setRenderTarget(i),m&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=d}_textureToCubeUV(e,A){let t=this._renderer,i=e.mapping===xi||e.mapping===_i;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Ge(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;Xa(A,0,0,3*a,2*a),t.setRenderTarget(A),t.render(r,Tl)}_applyPMREM(e){let A=this._renderer,t=A.autoClear;A.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Df[(i-s-1)%Df.length];this._blur(e,s-1,s,r,o)}A.autoClear=t}_blur(e,A,t,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,A,t,i,"latitudinal",s),this._halfBlur(r,e,t,t,i,"longitudinal",s)}_halfBlur(e,A,t,i,s,r,o){let a=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new Ge(this._lodPlanes[i],c),f=c.uniforms,u=this._sizeLods[t]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*wi-1),g=s/p,m=isFinite(s)?1+Math.floor(l*g):wi;m>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);let d=[],S=0;for(let P=0;P<wi;++P){let I=P/g,w=Math.exp(-I*I/2);d.push(w),P===0?S+=w:P<m&&(S+=2*w)}for(let P=0;P<d.length;P++)d[P]=d[P]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-t;let _=this._sizeLods[i],C=3*_*(i>y-_s?i-y+_s:0),T=4*(this._cubeSize-_);Xa(A,C,T,3*_,2*_),a.setRenderTarget(A),a.render(h,Tl)}};function ux(n){let e=[],A=[],t=[],i=n,s=n-_s+1+Cf.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);A.push(o);let a=1/o;r>n-_s?a=Cf[r-n+_s-1]:r===0&&(a=0),t.push(a);let c=1/(o-2),l=-c,h=1+c,f=[l,l,h,l,h,h,l,l,h,h,l,h],u=6,p=6,g=3,m=2,d=1,S=new Float32Array(g*p*u),y=new Float32Array(m*p*u),_=new Float32Array(d*p*u);for(let T=0;T<u;T++){let P=T%3*2/3-1,I=T>2?0:-1,w=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];S.set(w,g*p*T),y.set(f,m*p*T);let x=[T,T,T,T,T,T];_.set(x,d*p*T)}let C=new DA;C.setAttribute("position",new sA(S,g)),C.setAttribute("uv",new sA(y,m)),C.setAttribute("faceIndex",new sA(_,d)),e.push(C),i>_s&&i--}return{lodPlanes:e,sizeLods:A,sigmas:t}}function If(n,e,A){let t=new IA(n,e,A);return t.texture.mapping=Er,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function Xa(n,e,A,t,i){n.viewport.set(e,A,t,i),n.scissor.set(e,A,t,i)}function fx(n,e,A){let t=new Float32Array(wi),i=new R(0,1,0);return new OA({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/A,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Lf(){return new OA({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Uf(){return new OA({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function dx(n){let e=new WeakMap,A=null;function t(o){if(o&&o.isTexture){let a=o.mapping,c=a===hs||a===ca,l=a===xi||a===_i;if(c||l){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return A===null&&(A=new ys(n)),h=c?A.fromEquirectangular(o,h):A.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let u=o.image;return c&&u&&u.height>0||l&&u&&i(u)?(A===null&&(A=new ys(n)),h=c?A.fromEquirectangular(o):A.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let a=0,c=6;for(let l=0;l<c;l++)o[l]!==void 0&&a++;return a===c}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap,A!==null&&(A.dispose(),A=null)}return{get:t,dispose:r}}function px(n){let e={};function A(t){if(e[t]!==void 0)return e[t];let i;switch(t){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(t)}return e[t]=i,i}return{has:function(t){return A(t)!==null},init:function(){A("EXT_color_buffer_float"),A("WEBGL_clip_cull_distance"),A("OES_texture_float_linear"),A("EXT_color_buffer_half_float"),A("WEBGL_multisampled_render_to_texture"),A("WEBGL_render_shared_exponent")},get:function(t){let i=A(t);return i===null&&Br("THREE.WebGLRenderer: "+t+" extension not supported."),i}}}function mx(n,e,A,t){let i={},s=new WeakMap;function r(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",r),delete i[f.id];let u=s.get(f);u&&(e.remove(u),s.delete(f)),t.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,A.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,A.memory.geometries++),f}function a(h){let f=h.attributes;for(let u in f)e.update(f[u],n.ARRAY_BUFFER)}function c(h){let f=[],u=h.index,p=h.attributes.position,g=0;if(u!==null){let S=u.array;g=u.version;for(let y=0,_=S.length;y<_;y+=3){let C=S[y+0],T=S[y+1],P=S[y+2];f.push(C,T,T,P,P,C)}}else if(p!==void 0){let S=p.array;g=p.version;for(let y=0,_=S.length/3-1;y<_;y+=3){let C=y+0,T=y+1,P=y+2;f.push(C,T,T,P,P,C)}}else return;let m=new(vl(f)?Js:$s)(f,1);m.version=g;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function l(h){let f=s.get(h);if(f){let u=h.index;u!==null&&f.version<u.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:a,getWireframeAttribute:l}}function gx(n,e,A){let t;function i(f){t=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function a(f,u){n.drawElements(t,u,s,f*r),A.update(u,t,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(t,u,s,f*r,p),A.update(u,t,p))}function l(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,u,0,s,f,0,p);let m=0;for(let d=0;d<p;d++)m+=u[d];A.update(m,t,1)}function h(f,u,p,g){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/r,u[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(t,u,0,s,f,0,g,0,p);let d=0;for(let S=0;S<p;S++)d+=u[S]*g[S];A.update(d,t,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function xx(n){let e={geometries:0,textures:0},A={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,r,o){switch(A.calls++,r){case n.TRIANGLES:A.triangles+=o*(s/3);break;case n.LINES:A.lines+=o*(s/2);break;case n.LINE_STRIP:A.lines+=o*(s-1);break;case n.LINE_LOOP:A.lines+=o*s;break;case n.POINTS:A.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){A.calls=0,A.triangles=0,A.points=0,A.lines=0}return{memory:e,render:A,programs:null,autoReset:!0,reset:i,update:t}}function _x(n,e,A){let t=new WeakMap,i=new Le;function s(r,o,a){let c=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=l!==void 0?l.length:0,f=t.get(o);if(f===void 0||f.count!==h){let w=function(){P.dispose(),t.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let _=o.attributes.position.count*y,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*C*4*h),P=new ji(T,_,C,h);P.type=Rt,P.needsUpdate=!0;let I=y*4;for(let x=0;x<h;x++){let E=m[x],N=d[x],O=S[x],G=_*C*4*x;for(let K=0;K<E.count;K++){let W=K*I;u===!0&&(i.fromBufferAttribute(E,K),T[G+W+0]=i.x,T[G+W+1]=i.y,T[G+W+2]=i.z,T[G+W+3]=0),p===!0&&(i.fromBufferAttribute(N,K),T[G+W+4]=i.x,T[G+W+5]=i.y,T[G+W+6]=i.z,T[G+W+7]=0),g===!0&&(i.fromBufferAttribute(O,K),T[G+W+8]=i.x,T[G+W+9]=i.y,T[G+W+10]=i.z,T[G+W+11]=O.itemSize===4?i.w:1)}}f={count:h,texture:P,size:new te(_,C)},t.set(o,f),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,A);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let p=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(n,"morphTargetBaseInfluence",p),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",f.texture,A),a.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function vx(n,e,A,t){let i=new WeakMap;function s(a){let c=t.render.frame,l=a.geometry,h=e.get(a,l);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==c&&(A.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&A.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,c))),a.isSkinnedMesh){let f=a.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function r(){i=new WeakMap}function o(a){let c=a.target;c.removeEventListener("dispose",o),A.remove(c.instanceMatrix),c.instanceColor!==null&&A.remove(c.instanceColor)}return{update:s,dispose:r}}var Qf=new dA,Bf=new di(1,1),ed=new ji,Ad=new Uo,td=new Qs,Nf=[],Ff=[],Of=new Float32Array(16),Hf=new Float32Array(9),zf=new Float32Array(4);function Ms(n,e,A){let t=n[0];if(t<=0||t>0)return n;let i=e*A,s=Nf[i];if(s===void 0&&(s=new Float32Array(i),Nf[i]=s),e!==0){t.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=A,n[r].toArray(s,o)}return s}function UA(n,e){if(n.length!==e.length)return!1;for(let A=0,t=n.length;A<t;A++)if(n[A]!==e[A])return!1;return!0}function BA(n,e){for(let A=0,t=e.length;A<t;A++)n[A]=e[A]}function Za(n,e){let A=Ff[e];A===void 0&&(A=new Int32Array(e),Ff[e]=A);for(let t=0;t!==e;++t)A[t]=n.allocateTextureUnit();return A}function yx(n,e){let A=this.cache;A[0]!==e&&(n.uniform1f(this.addr,e),A[0]=e)}function Mx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(UA(A,e))return;n.uniform2fv(this.addr,e),BA(A,e)}}function Sx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else if(e.r!==void 0)(A[0]!==e.r||A[1]!==e.g||A[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),A[0]=e.r,A[1]=e.g,A[2]=e.b);else{if(UA(A,e))return;n.uniform3fv(this.addr,e),BA(A,e)}}function wx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(UA(A,e))return;n.uniform4fv(this.addr,e),BA(A,e)}}function bx(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(UA(A,e))return;n.uniformMatrix2fv(this.addr,!1,e),BA(A,e)}else{if(UA(A,t))return;zf.set(t),n.uniformMatrix2fv(this.addr,!1,zf),BA(A,t)}}function Tx(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(UA(A,e))return;n.uniformMatrix3fv(this.addr,!1,e),BA(A,e)}else{if(UA(A,t))return;Hf.set(t),n.uniformMatrix3fv(this.addr,!1,Hf),BA(A,t)}}function Ex(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(UA(A,e))return;n.uniformMatrix4fv(this.addr,!1,e),BA(A,e)}else{if(UA(A,t))return;Of.set(t),n.uniformMatrix4fv(this.addr,!1,Of),BA(A,t)}}function Rx(n,e){let A=this.cache;A[0]!==e&&(n.uniform1i(this.addr,e),A[0]=e)}function Cx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(UA(A,e))return;n.uniform2iv(this.addr,e),BA(A,e)}}function Px(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else{if(UA(A,e))return;n.uniform3iv(this.addr,e),BA(A,e)}}function Dx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(UA(A,e))return;n.uniform4iv(this.addr,e),BA(A,e)}}function Ix(n,e){let A=this.cache;A[0]!==e&&(n.uniform1ui(this.addr,e),A[0]=e)}function Lx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(UA(A,e))return;n.uniform2uiv(this.addr,e),BA(A,e)}}function Ux(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else{if(UA(A,e))return;n.uniform3uiv(this.addr,e),BA(A,e)}}function Bx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(UA(A,e))return;n.uniform4uiv(this.addr,e),BA(A,e)}}function Nx(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(Bf.compareFunction=xl,s=Bf):s=Qf,A.setTexture2D(e||s,i)}function Fx(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTexture3D(e||Ad,i)}function Ox(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTextureCube(e||td,i)}function Hx(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTexture2DArray(e||ed,i)}function zx(n){switch(n){case 5126:return yx;case 35664:return Mx;case 35665:return Sx;case 35666:return wx;case 35674:return bx;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Dx;case 5125:return Ix;case 36294:return Lx;case 36295:return Ux;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Hx}}function kx(n,e){n.uniform1fv(this.addr,e)}function Vx(n,e){let A=Ms(e,this.size,2);n.uniform2fv(this.addr,A)}function Gx(n,e){let A=Ms(e,this.size,3);n.uniform3fv(this.addr,A)}function Wx(n,e){let A=Ms(e,this.size,4);n.uniform4fv(this.addr,A)}function Xx(n,e){let A=Ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,A)}function qx(n,e){let A=Ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,A)}function Yx(n,e){let A=Ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,A)}function Zx(n,e){n.uniform1iv(this.addr,e)}function Kx(n,e){n.uniform2iv(this.addr,e)}function $x(n,e){n.uniform3iv(this.addr,e)}function Jx(n,e){n.uniform4iv(this.addr,e)}function jx(n,e){n.uniform1uiv(this.addr,e)}function Qx(n,e){n.uniform2uiv(this.addr,e)}function e_(n,e){n.uniform3uiv(this.addr,e)}function A_(n,e){n.uniform4uiv(this.addr,e)}function t_(n,e,A){let t=this.cache,i=e.length,s=Za(A,i);UA(t,s)||(n.uniform1iv(this.addr,s),BA(t,s));for(let r=0;r!==i;++r)A.setTexture2D(e[r]||Qf,s[r])}function n_(n,e,A){let t=this.cache,i=e.length,s=Za(A,i);UA(t,s)||(n.uniform1iv(this.addr,s),BA(t,s));for(let r=0;r!==i;++r)A.setTexture3D(e[r]||Ad,s[r])}function i_(n,e,A){let t=this.cache,i=e.length,s=Za(A,i);UA(t,s)||(n.uniform1iv(this.addr,s),BA(t,s));for(let r=0;r!==i;++r)A.setTextureCube(e[r]||td,s[r])}function s_(n,e,A){let t=this.cache,i=e.length,s=Za(A,i);UA(t,s)||(n.uniform1iv(this.addr,s),BA(t,s));for(let r=0;r!==i;++r)A.setTexture2DArray(e[r]||ed,s[r])}function r_(n){switch(n){case 5126:return kx;case 35664:return Vx;case 35665:return Gx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return Kx;case 35668:case 35672:return $x;case 35669:case 35673:return Jx;case 5125:return jx;case 36294:return Qx;case 36295:return e_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}var Il=class{constructor(e,A,t){this.id=e,this.addr=t,this.cache=[],this.type=A.type,this.setValue=zx(A.type)}},Ll=class{constructor(e,A,t){this.id=e,this.addr=t,this.cache=[],this.type=A.type,this.size=A.size,this.setValue=r_(A.type)}},Ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,A,t){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,A[o.id],t)}}},Dl=/(\w+)(\])?(\[|\.)?/g;function kf(n,e){n.seq.push(e),n.map[e.id]=e}function o_(n,e,A){let t=n.name,i=t.length;for(Dl.lastIndex=0;;){let s=Dl.exec(t),r=Dl.lastIndex,o=s[1],a=s[2]==="]",c=s[3];if(a&&(o=o|0),c===void 0||c==="["&&r+2===i){kf(A,c===void 0?new Il(o,n,e):new Ll(o,n,e));break}else{let h=A.map[o];h===void 0&&(h=new Ul(o),kf(A,h)),A=h}}}var vs=class{constructor(e,A){this.seq=[],this.map={};let t=e.getProgramParameter(A,e.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let s=e.getActiveUniform(A,i),r=e.getUniformLocation(A,s.name);o_(s,r,this)}}setValue(e,A,t,i){let s=this.map[A];s!==void 0&&s.setValue(e,t,i)}setOptional(e,A,t){let i=A[t];i!==void 0&&this.setValue(e,t,i)}static upload(e,A,t,i){for(let s=0,r=A.length;s!==r;++s){let o=A[s],a=t[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,A){let t=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in A&&t.push(r)}return t}};function Vf(n,e,A){let t=n.createShader(e);return n.shaderSource(t,A),n.compileShader(t),t}var a_=37297,c_=0;function l_(n,e){let A=n.split(`
`),t=[],i=Math.max(e-6,0),s=Math.min(e+6,A.length);for(let r=i;r<s;r++){let o=r+1;t.push(`${o===e?">":" "} ${o}: ${A[r]}`)}return t.join(`
`)}var Gf=new Ue;function h_(n){Ve._getMatrix(Gf,Ve.workingColorSpace,n);let e=`mat3( ${Gf.elements.map(A=>A.toFixed(4))} )`;switch(Ve.getTransfer(n)){case Xs:return[e,"LinearTransferOETF"];case nA:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wf(n,e,A){let t=n.getShaderParameter(e,n.COMPILE_STATUS),i=n.getShaderInfoLog(e).trim();if(t&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let r=parseInt(s[1]);return A.toUpperCase()+`

`+i+`

`+l_(n.getShaderSource(e),r)}else return i}function u_(n,e){let A=h_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${A[1]}( vec4( value.rgb * ${A[0]}, value.a ) );`,"}"].join(`
`)}function f_(n,e){let A;switch(e){case ju:A="Linear";break;case Qu:A="Reinhard";break;case ef:A="Cineon";break;case Af:A="ACESFilmic";break;case nf:A="AgX";break;case sf:A="Neutral";break;case tf:A="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),A="Linear"}return"vec3 "+n+"( vec3 color ) { return "+A+"ToneMapping( color ); }"}var qa=new R;function d_(){Ve.getLuminanceCoefficients(qa);let n=qa.x.toFixed(4),e=qa.y.toFixed(4),A=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${A} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function m_(n){let e=[];for(let A in n){let t=n[A];t!==!1&&e.push("#define "+A+" "+t)}return e.join(`
`)}function g_(n,e){let A={},t=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let s=n.getActiveAttrib(e,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),A[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return A}function Nr(n){return n!==""}function Xf(n,e){let A=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,A).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(n){return n.replace(x_,v_)}var __=new Map;function v_(n,e){let A=Be[e];if(A===void 0){let t=__.get(e);if(t!==void 0)A=Be[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t);else throw new Error("Can not resolve #include <"+e+">")}return Bl(A)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(n){return n.replace(y_,M_)}function M_(n,e,A,t){let i="";for(let s=parseInt(e);s<parseInt(A);s++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Zf(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function S_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===il?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===en&&(e="SHADOWMAP_TYPE_VSM"),e}function w_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xi:case _i:e="ENVMAP_TYPE_CUBE";break;case Er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _i:e="ENVMAP_MODE_REFRACTION";break}return e}function T_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ol:e="ENVMAP_BLENDING_MULTIPLY";break;case $u:e="ENVMAP_BLENDING_MIX";break;case Ju:e="ENVMAP_BLENDING_ADD";break}return e}function E_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let A=Math.log2(e)-2,t=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,A),7*16)),texelHeight:t,maxMip:A}}function R_(n,e,A,t){let i=n.getContext(),s=A.defines,r=A.vertexShader,o=A.fragmentShader,a=S_(A),c=w_(A),l=b_(A),h=T_(A),f=E_(A),u=p_(A),p=m_(s),g=i.createProgram(),m,d,S=A.glslVersion?"#version "+A.glslVersion+`
`:"";A.isRawShaderMaterial?(m=["#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,p].filter(Nr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,p].filter(Nr).join(`
`),d.length>0&&(d+=`
`)):(m=[Zf(A),"#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,p,A.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",A.batching?"#define USE_BATCHING":"",A.batchingColor?"#define USE_BATCHING_COLOR":"",A.instancing?"#define USE_INSTANCING":"",A.instancingColor?"#define USE_INSTANCING_COLOR":"",A.instancingMorph?"#define USE_INSTANCING_MORPH":"",A.useFog&&A.fog?"#define USE_FOG":"",A.useFog&&A.fogExp2?"#define FOG_EXP2":"",A.map?"#define USE_MAP":"",A.envMap?"#define USE_ENVMAP":"",A.envMap?"#define "+l:"",A.lightMap?"#define USE_LIGHTMAP":"",A.aoMap?"#define USE_AOMAP":"",A.bumpMap?"#define USE_BUMPMAP":"",A.normalMap?"#define USE_NORMALMAP":"",A.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",A.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",A.displacementMap?"#define USE_DISPLACEMENTMAP":"",A.emissiveMap?"#define USE_EMISSIVEMAP":"",A.anisotropy?"#define USE_ANISOTROPY":"",A.anisotropyMap?"#define USE_ANISOTROPYMAP":"",A.clearcoatMap?"#define USE_CLEARCOATMAP":"",A.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",A.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",A.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",A.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",A.specularMap?"#define USE_SPECULARMAP":"",A.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",A.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",A.roughnessMap?"#define USE_ROUGHNESSMAP":"",A.metalnessMap?"#define USE_METALNESSMAP":"",A.alphaMap?"#define USE_ALPHAMAP":"",A.alphaHash?"#define USE_ALPHAHASH":"",A.transmission?"#define USE_TRANSMISSION":"",A.transmissionMap?"#define USE_TRANSMISSIONMAP":"",A.thicknessMap?"#define USE_THICKNESSMAP":"",A.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",A.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",A.mapUv?"#define MAP_UV "+A.mapUv:"",A.alphaMapUv?"#define ALPHAMAP_UV "+A.alphaMapUv:"",A.lightMapUv?"#define LIGHTMAP_UV "+A.lightMapUv:"",A.aoMapUv?"#define AOMAP_UV "+A.aoMapUv:"",A.emissiveMapUv?"#define EMISSIVEMAP_UV "+A.emissiveMapUv:"",A.bumpMapUv?"#define BUMPMAP_UV "+A.bumpMapUv:"",A.normalMapUv?"#define NORMALMAP_UV "+A.normalMapUv:"",A.displacementMapUv?"#define DISPLACEMENTMAP_UV "+A.displacementMapUv:"",A.metalnessMapUv?"#define METALNESSMAP_UV "+A.metalnessMapUv:"",A.roughnessMapUv?"#define ROUGHNESSMAP_UV "+A.roughnessMapUv:"",A.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+A.anisotropyMapUv:"",A.clearcoatMapUv?"#define CLEARCOATMAP_UV "+A.clearcoatMapUv:"",A.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+A.clearcoatNormalMapUv:"",A.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+A.clearcoatRoughnessMapUv:"",A.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+A.iridescenceMapUv:"",A.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+A.iridescenceThicknessMapUv:"",A.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+A.sheenColorMapUv:"",A.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+A.sheenRoughnessMapUv:"",A.specularMapUv?"#define SPECULARMAP_UV "+A.specularMapUv:"",A.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+A.specularColorMapUv:"",A.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+A.specularIntensityMapUv:"",A.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+A.transmissionMapUv:"",A.thicknessMapUv?"#define THICKNESSMAP_UV "+A.thicknessMapUv:"",A.vertexTangents&&A.flatShading===!1?"#define USE_TANGENT":"",A.vertexColors?"#define USE_COLOR":"",A.vertexAlphas?"#define USE_COLOR_ALPHA":"",A.vertexUv1s?"#define USE_UV1":"",A.vertexUv2s?"#define USE_UV2":"",A.vertexUv3s?"#define USE_UV3":"",A.pointsUvs?"#define USE_POINTS_UV":"",A.flatShading?"#define FLAT_SHADED":"",A.skinning?"#define USE_SKINNING":"",A.morphTargets?"#define USE_MORPHTARGETS":"",A.morphNormals&&A.flatShading===!1?"#define USE_MORPHNORMALS":"",A.morphColors?"#define USE_MORPHCOLORS":"",A.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+A.morphTextureStride:"",A.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+A.morphTargetsCount:"",A.doubleSided?"#define DOUBLE_SIDED":"",A.flipSided?"#define FLIP_SIDED":"",A.shadowMapEnabled?"#define USE_SHADOWMAP":"",A.shadowMapEnabled?"#define "+a:"",A.sizeAttenuation?"#define USE_SIZEATTENUATION":"",A.numLightProbes>0?"#define USE_LIGHT_PROBES":"",A.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",A.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),d=[Zf(A),"#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,p,A.useFog&&A.fog?"#define USE_FOG":"",A.useFog&&A.fogExp2?"#define FOG_EXP2":"",A.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",A.map?"#define USE_MAP":"",A.matcap?"#define USE_MATCAP":"",A.envMap?"#define USE_ENVMAP":"",A.envMap?"#define "+c:"",A.envMap?"#define "+l:"",A.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",A.lightMap?"#define USE_LIGHTMAP":"",A.aoMap?"#define USE_AOMAP":"",A.bumpMap?"#define USE_BUMPMAP":"",A.normalMap?"#define USE_NORMALMAP":"",A.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",A.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",A.emissiveMap?"#define USE_EMISSIVEMAP":"",A.anisotropy?"#define USE_ANISOTROPY":"",A.anisotropyMap?"#define USE_ANISOTROPYMAP":"",A.clearcoat?"#define USE_CLEARCOAT":"",A.clearcoatMap?"#define USE_CLEARCOATMAP":"",A.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",A.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",A.dispersion?"#define USE_DISPERSION":"",A.iridescence?"#define USE_IRIDESCENCE":"",A.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",A.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",A.specularMap?"#define USE_SPECULARMAP":"",A.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",A.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",A.roughnessMap?"#define USE_ROUGHNESSMAP":"",A.metalnessMap?"#define USE_METALNESSMAP":"",A.alphaMap?"#define USE_ALPHAMAP":"",A.alphaTest?"#define USE_ALPHATEST":"",A.alphaHash?"#define USE_ALPHAHASH":"",A.sheen?"#define USE_SHEEN":"",A.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",A.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",A.transmission?"#define USE_TRANSMISSION":"",A.transmissionMap?"#define USE_TRANSMISSIONMAP":"",A.thicknessMap?"#define USE_THICKNESSMAP":"",A.vertexTangents&&A.flatShading===!1?"#define USE_TANGENT":"",A.vertexColors||A.instancingColor||A.batchingColor?"#define USE_COLOR":"",A.vertexAlphas?"#define USE_COLOR_ALPHA":"",A.vertexUv1s?"#define USE_UV1":"",A.vertexUv2s?"#define USE_UV2":"",A.vertexUv3s?"#define USE_UV3":"",A.pointsUvs?"#define USE_POINTS_UV":"",A.gradientMap?"#define USE_GRADIENTMAP":"",A.flatShading?"#define FLAT_SHADED":"",A.doubleSided?"#define DOUBLE_SIDED":"",A.flipSided?"#define FLIP_SIDED":"",A.shadowMapEnabled?"#define USE_SHADOWMAP":"",A.shadowMapEnabled?"#define "+a:"",A.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",A.numLightProbes>0?"#define USE_LIGHT_PROBES":"",A.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",A.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",A.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",A.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",A.toneMapping!==Vt?"#define TONE_MAPPING":"",A.toneMapping!==Vt?Be.tonemapping_pars_fragment:"",A.toneMapping!==Vt?f_("toneMapping",A.toneMapping):"",A.dithering?"#define DITHERING":"",A.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,u_("linearToOutputTexel",A.outputColorSpace),d_(),A.useDepthPacking?"#define DEPTH_PACKING "+A.depthPacking:"",`
`].filter(Nr).join(`
`)),r=Bl(r),r=Xf(r,A),r=qf(r,A),o=Bl(o),o=Xf(o,A),o=qf(o,A),r=Yf(r),o=Yf(o),A.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",A.glslVersion===gs?"":"layout(location = 0) out highp vec4 pc_fragColor;",A.glslVersion===gs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=S+m+r,_=S+d+o,C=Vf(i,i.VERTEX_SHADER,y),T=Vf(i,i.FRAGMENT_SHADER,_);i.attachShader(g,C),i.attachShader(g,T),A.index0AttributeName!==void 0?i.bindAttribLocation(g,0,A.index0AttributeName):A.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function P(E){if(n.debug.checkShaderErrors){let N=i.getProgramInfoLog(g).trim(),O=i.getShaderInfoLog(C).trim(),G=i.getShaderInfoLog(T).trim(),K=!0,W=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,g,C,T);else{let q=Wf(i,C,"vertex"),z=Wf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+q+`
`+z)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||G==="")&&(W=!1);W&&(E.diagnostics={runnable:K,programLog:N,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:d}})}i.deleteShader(C),i.deleteShader(T),I=new vs(i,g),w=g_(i,g)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let x=A.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(g,a_)),x},this.destroy=function(){t.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=A.shaderType,this.name=A.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=T,this}var C_=0,Nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let A=e.vertexShader,t=e.fragmentShader,i=this._getShaderStage(A),s=this._getShaderStage(t),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let A=this.materialCache.get(e);for(let t of A)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let A=this.materialCache,t=A.get(e);return t===void 0&&(t=new Set,A.set(e,t)),t}_getShaderStage(e){let A=this.shaderCache,t=A.get(e);return t===void 0&&(t=new Fl(e),A.set(e,t)),t}},Fl=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};function P_(n,e,A,t,i,s,r){let o=new Zs,a=new Nl,c=new Set,l=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,x,E,N,O){let G=N.fog,K=O.geometry,W=w.isMeshStandardMaterial?N.environment:null,q=(w.isMeshStandardMaterial?A:e).get(w.envMap||W),z=q&&q.mapping===Er?q.image.height:null,ee=p[w.type];w.precision!==null&&(u=i.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let le=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xe=le!==void 0?le.length:0,ze=0;K.morphAttributes.position!==void 0&&(ze=1),K.morphAttributes.normal!==void 0&&(ze=2),K.morphAttributes.color!==void 0&&(ze=3);let oA,Y,Ae,pe;if(ee){let AA=An[ee];oA=AA.vertexShader,Y=AA.fragmentShader}else oA=w.vertexShader,Y=w.fragmentShader,a.update(w),Ae=a.getVertexShaderID(w),pe=a.getFragmentShaderID(w);let se=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Je=O.isInstancedMesh===!0,Re=O.isBatchedMesh===!0,RA=!!w.map,mA=!!w.matcap,We=!!q,D=!!w.aoMap,xt=!!w.lightMap,Ye=!!w.bumpMap,Xe=!!w.normalMap,_e=!!w.displacementMap,lA=!!w.emissiveMap,ge=!!w.metalnessMap,b=!!w.roughnessMap,v=w.anisotropy>0,F=w.clearcoat>0,Z=w.dispersion>0,J=w.iridescence>0,X=w.sheen>0,me=w.transmission>0,re=v&&!!w.anisotropyMap,we=F&&!!w.clearcoatMap,Te=F&&!!w.clearcoatNormalMap,j=F&&!!w.clearcoatRoughnessMap,ue=J&&!!w.iridescenceMap,Ee=J&&!!w.iridescenceThicknessMap,Pe=X&&!!w.sheenColorMap,fe=X&&!!w.sheenRoughnessMap,qe=!!w.specularMap,Fe=!!w.specularColorMap,cA=!!w.specularIntensityMap,L=me&&!!w.transmissionMap,oe=me&&!!w.thicknessMap,V=!!w.gradientMap,$=!!w.alphaMap,ce=w.alphaTest>0,ae=!!w.alphaHash,Ne=!!w.extensions,vA=Vt;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(vA=n.toneMapping);let qA={shaderID:ee,shaderType:w.type,shaderName:w.name,vertexShader:oA,fragmentShader:Y,defines:w.defines,customVertexShaderID:Ae,customFragmentShaderID:pe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Re,batchingColor:Re&&O._colorsTexture!==null,instancing:Je,instancingColor:Je&&O.instanceColor!==null,instancingMorph:Je&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:GA,alphaToCoverage:!!w.alphaToCoverage,map:RA,matcap:mA,envMap:We,envMapMode:We&&q.mapping,envMapCubeUVHeight:z,aoMap:D,lightMap:xt,bumpMap:Ye,normalMap:Xe,displacementMap:f&&_e,emissiveMap:lA,normalMapObjectSpace:Xe&&w.normalMapType===lf,normalMapTangentSpace:Xe&&w.normalMapType===gl,metalnessMap:ge,roughnessMap:b,anisotropy:v,anisotropyMap:re,clearcoat:F,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:j,dispersion:Z,iridescence:J,iridescenceMap:ue,iridescenceThicknessMap:Ee,sheen:X,sheenColorMap:Pe,sheenRoughnessMap:fe,specularMap:qe,specularColorMap:Fe,specularIntensityMap:cA,transmission:me,transmissionMap:L,thicknessMap:oe,gradientMap:V,opaque:w.transparent===!1&&w.blending===ri&&w.alphaToCoverage===!1,alphaMap:$,alphaTest:ce,alphaHash:ae,combine:w.combine,mapUv:RA&&g(w.map.channel),aoMapUv:D&&g(w.aoMap.channel),lightMapUv:xt&&g(w.lightMap.channel),bumpMapUv:Ye&&g(w.bumpMap.channel),normalMapUv:Xe&&g(w.normalMap.channel),displacementMapUv:_e&&g(w.displacementMap.channel),emissiveMapUv:lA&&g(w.emissiveMap.channel),metalnessMapUv:ge&&g(w.metalnessMap.channel),roughnessMapUv:b&&g(w.roughnessMap.channel),anisotropyMapUv:re&&g(w.anisotropyMap.channel),clearcoatMapUv:we&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Te&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:fe&&g(w.sheenRoughnessMap.channel),specularMapUv:qe&&g(w.specularMap.channel),specularColorMapUv:Fe&&g(w.specularColorMap.channel),specularIntensityMapUv:cA&&g(w.specularIntensityMap.channel),transmissionMapUv:L&&g(w.transmissionMap.channel),thicknessMapUv:oe&&g(w.thicknessMap.channel),alphaMapUv:$&&g(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Xe||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(RA||$),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Se,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ze,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:vA,decodeVideoTexture:RA&&w.map.isVideoTexture===!0&&Ve.getTransfer(w.map.colorSpace)===nA,decodeVideoTextureEmissive:lA&&w.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(w.emissiveMap.colorSpace)===nA,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===wA,flipSided:w.side===WA,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ne&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&w.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qA.vertexUv1s=c.has(1),qA.vertexUv2s=c.has(2),qA.vertexUv3s=c.has(3),c.clear(),qA}function d(w){let x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(let E in w.defines)x.push(E),x.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(S(x,w),y(x,w),x.push(n.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function S(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function y(w,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let x=p[w.type],E;if(x){let N=An[x];E=Ga.clone(N.uniforms)}else E=w.uniforms;return E}function C(w,x){let E;for(let N=0,O=l.length;N<O;N++){let G=l[N];if(G.cacheKey===x){E=G,++E.usedTimes;break}}return E===void 0&&(E=new R_(n,x,w,s),l.push(E)),E}function T(w){if(--w.usedTimes===0){let x=l.indexOf(w);l[x]=l[l.length-1],l.pop(),w.destroy()}}function P(w){a.remove(w)}function I(){a.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:C,releaseProgram:T,releaseShaderCache:P,programs:l,dispose:I}}function D_(){let n=new WeakMap;function e(r){return n.has(r)}function A(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:e,get:A,remove:t,update:i,dispose:s}}function I_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Kf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $f(){let n=[],e=0,A=[],t=[],i=[];function s(){e=0,A.length=0,t.length=0,i.length=0}function r(h,f,u,p,g,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:u,groupOrder:p,renderOrder:h.renderOrder,z:g,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=u,d.groupOrder=p,d.renderOrder=h.renderOrder,d.z=g,d.group=m),e++,d}function o(h,f,u,p,g,m){let d=r(h,f,u,p,g,m);u.transmission>0?t.push(d):u.transparent===!0?i.push(d):A.push(d)}function a(h,f,u,p,g,m){let d=r(h,f,u,p,g,m);u.transmission>0?t.unshift(d):u.transparent===!0?i.unshift(d):A.unshift(d)}function c(h,f){A.length>1&&A.sort(h||I_),t.length>1&&t.sort(f||Kf),i.length>1&&i.sort(f||Kf)}function l(){for(let h=e,f=n.length;h<f;h++){let u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:A,transmissive:t,transparent:i,init:s,push:o,unshift:a,finish:l,sort:c}}function L_(){let n=new WeakMap;function e(t,i){let s=n.get(t),r;return s===void 0?(r=new $f,n.set(t,[r])):i>=s.length?(r=new $f,s.push(r)):r=s[i],r}function A(){n=new WeakMap}return{get:e,dispose:A}}function U_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let A;switch(e.type){case"DirectionalLight":A={direction:new R,color:new Me};break;case"SpotLight":A={position:new R,direction:new R,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":A={position:new R,color:new Me,distance:0,decay:0};break;case"HemisphereLight":A={direction:new R,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":A={color:new Me,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=A,A}}}function B_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let A;switch(e.type){case"DirectionalLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=A,A}}}var N_=0;function F_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function O_(n){let e=new U_,A=B_(),t={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)t.probe.push(new R);let i=new R,s=new be,r=new be;function o(c){let l=0,h=0,f=0;for(let w=0;w<9;w++)t.probe[w].set(0,0,0);let u=0,p=0,g=0,m=0,d=0,S=0,y=0,_=0,C=0,T=0,P=0;c.sort(F_);for(let w=0,x=c.length;w<x;w++){let E=c[w],N=E.color,O=E.intensity,G=E.distance,K=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)l+=N.r*O,h+=N.g*O,f+=N.b*O;else if(E.isLightProbe){for(let W=0;W<9;W++)t.probe[W].addScaledVector(E.sh.coefficients[W],O);P++}else if(E.isDirectionalLight){let W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let q=E.shadow,z=A.get(E);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,t.directionalShadow[u]=z,t.directionalShadowMap[u]=K,t.directionalShadowMatrix[u]=E.shadow.matrix,S++}t.directional[u]=W,u++}else if(E.isSpotLight){let W=e.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(N).multiplyScalar(O),W.distance=G,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,t.spot[g]=W;let q=E.shadow;if(E.map&&(t.spotLightMap[C]=E.map,C++,q.updateMatrices(E),E.castShadow&&T++),t.spotLightMatrix[g]=q.matrix,E.castShadow){let z=A.get(E);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,t.spotShadow[g]=z,t.spotShadowMap[g]=K,_++}g++}else if(E.isRectAreaLight){let W=e.get(E);W.color.copy(N).multiplyScalar(O),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),t.rectArea[m]=W,m++}else if(E.isPointLight){let W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){let q=E.shadow,z=A.get(E);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,t.pointShadow[p]=z,t.pointShadowMap[p]=K,t.pointShadowMatrix[p]=E.shadow.matrix,y++}t.point[p]=W,p++}else if(E.isHemisphereLight){let W=e.get(E);W.skyColor.copy(E.color).multiplyScalar(O),W.groundColor.copy(E.groundColor).multiplyScalar(O),t.hemi[d]=W,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(t.rectAreaLTC1=ne.LTC_FLOAT_1,t.rectAreaLTC2=ne.LTC_FLOAT_2):(t.rectAreaLTC1=ne.LTC_HALF_1,t.rectAreaLTC2=ne.LTC_HALF_2)),t.ambient[0]=l,t.ambient[1]=h,t.ambient[2]=f;let I=t.hash;(I.directionalLength!==u||I.pointLength!==p||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==S||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==C||I.numLightProbes!==P)&&(t.directional.length=u,t.spot.length=g,t.rectArea.length=m,t.point.length=p,t.hemi.length=d,t.directionalShadow.length=S,t.directionalShadowMap.length=S,t.pointShadow.length=y,t.pointShadowMap.length=y,t.spotShadow.length=_,t.spotShadowMap.length=_,t.directionalShadowMatrix.length=S,t.pointShadowMatrix.length=y,t.spotLightMatrix.length=_+C-T,t.spotLightMap.length=C,t.numSpotLightShadowsWithMaps=T,t.numLightProbes=P,I.directionalLength=u,I.pointLength=p,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=S,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=C,I.numLightProbes=P,t.version=N_++)}function a(c,l){let h=0,f=0,u=0,p=0,g=0,m=l.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){let y=c[d];if(y.isDirectionalLight){let _=t.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=t.spot[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let _=t.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(y.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),p++}else if(y.isPointLight){let _=t.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=t.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:a,state:t}}function Jf(n){let e=new O_(n),A=[],t=[];function i(l){c.camera=l,A.length=0,t.length=0}function s(l){A.push(l)}function r(l){t.push(l)}function o(){e.setup(A)}function a(l){e.setupView(A,l)}let c={lightsArray:A,shadowsArray:t,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:a,pushLight:s,pushShadow:r}}function H_(n){let e=new WeakMap;function A(i,s=0){let r=e.get(i),o;return r===void 0?(o=new Jf(n),e.set(i,[o])):s>=r.length?(o=new Jf(n),r.push(o)):o=r[s],o}function t(){e=new WeakMap}return{get:A,dispose:t}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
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
}`;function V_(n,e,A){let t=new Hn,i=new te,s=new te,r=new Le,o=new Go({depthPacking:cf}),a=new Wo,c={},l=A.maxTextureSize,h={[Ht]:WA,[WA]:Ht,[wA]:wA},f=new OA({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:z_,fragmentShader:k_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new DA;p.setAttribute("position",new sA(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ge(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let d=this.type;this.render=function(T,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),x=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Mn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=d!==en&&this.type===en,G=d===en&&this.type!==en;for(let K=0,W=T.length;K<W;K++){let q=T[K],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let ee=z.getFrameExtents();if(i.multiply(ee),s.copy(z.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(s.x=Math.floor(l/ee.x),i.x=s.x*ee.x,z.mapSize.x=s.x),i.y>l&&(s.y=Math.floor(l/ee.y),i.y=s.y*ee.y,z.mapSize.y=s.y)),z.map===null||O===!0||G===!0){let xe=this.type!==en?{minFilter:xA,magFilter:xA}:{};z.map!==null&&z.map.dispose(),z.map=new IA(i.x,i.y,xe),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let le=z.getViewportCount();for(let xe=0;xe<le;xe++){let ze=z.getViewport(xe);r.set(s.x*ze.x,s.y*ze.y,s.x*ze.z,s.y*ze.w),N.viewport(r),z.updateMatrices(q,xe),t=z.getFrustum(),_(P,I,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===en&&S(z,I),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(w,x,E)};function S(T,P){let I=e.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new IA(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,I,f,g,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,I,u,g,null)}function y(T,P,I,w){let x=null,E=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)x=E;else if(x=I.isPointLight===!0?a:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let N=x.uuid,O=P.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let K=G[O];K===void 0&&(K=x.clone(),G[O]=K,P.addEventListener("dispose",C)),x=K}if(x.visible=P.visible,x.wireframe=P.wireframe,w===en?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:h[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=n.properties.get(x);N.light=I}return x}function _(T,P,I,w,x){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===en)&&(!T.frustumCulled||t.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let O=e.update(T),G=T.material;if(Array.isArray(G)){let K=O.groups;for(let W=0,q=K.length;W<q;W++){let z=K[W],ee=G[z.materialIndex];if(ee&&ee.visible){let le=y(T,ee,w,x);T.onBeforeShadow(n,T,P,I,O,le,z),n.renderBufferDirect(I,null,O,le,T,z),T.onAfterShadow(n,T,P,I,O,le,z)}}}else if(G.visible){let K=y(T,G,w,x);T.onBeforeShadow(n,T,P,I,O,K,null),n.renderBufferDirect(I,null,O,K,T,null),T.onAfterShadow(n,T,P,I,O,K,null)}}let N=T.children;for(let O=0,G=N.length;O<G;O++)_(N[O],P,I,w,x)}function C(T){T.target.removeEventListener("dispose",C);for(let I in c){let w=c[I],x=T.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}var G_={[ta]:na,[ia]:oa,[sa]:aa,[oi]:ra,[na]:ta,[oa]:ia,[aa]:sa,[ra]:oi};function W_(n,e){function A(){let L=!1,oe=new Le,V=null,$=new Le(0,0,0,0);return{setMask:function(ce){V!==ce&&!L&&(n.colorMask(ce,ce,ce,ce),V=ce)},setLocked:function(ce){L=ce},setClear:function(ce,ae,Ne,vA,qA){qA===!0&&(ce*=vA,ae*=vA,Ne*=vA),oe.set(ce,ae,Ne,vA),$.equals(oe)===!1&&(n.clearColor(ce,ae,Ne,vA),$.copy(oe))},reset:function(){L=!1,V=null,$.set(-1,0,0,0)}}}function t(){let L=!1,oe=!1,V=null,$=null,ce=null;return{setReversed:function(ae){if(oe!==ae){let Ne=e.get("EXT_clip_control");ae?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),oe=ae;let vA=ce;ce=null,this.setClear(vA)}},getReversed:function(){return oe},setTest:function(ae){ae?se(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(ae){V!==ae&&!L&&(n.depthMask(ae),V=ae)},setFunc:function(ae){if(oe&&(ae=G_[ae]),$!==ae){switch(ae){case ta:n.depthFunc(n.NEVER);break;case na:n.depthFunc(n.ALWAYS);break;case ia:n.depthFunc(n.LESS);break;case oi:n.depthFunc(n.LEQUAL);break;case sa:n.depthFunc(n.EQUAL);break;case ra:n.depthFunc(n.GEQUAL);break;case oa:n.depthFunc(n.GREATER);break;case aa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=ae}},setLocked:function(ae){L=ae},setClear:function(ae){ce!==ae&&(oe&&(ae=1-ae),n.clearDepth(ae),ce=ae)},reset:function(){L=!1,V=null,$=null,ce=null,oe=!1}}}function i(){let L=!1,oe=null,V=null,$=null,ce=null,ae=null,Ne=null,vA=null,qA=null;return{setTest:function(AA){L||(AA?se(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(AA){oe!==AA&&!L&&(n.stencilMask(AA),oe=AA)},setFunc:function(AA,Lt,rn){(V!==AA||$!==Lt||ce!==rn)&&(n.stencilFunc(AA,Lt,rn),V=AA,$=Lt,ce=rn)},setOp:function(AA,Lt,rn){(ae!==AA||Ne!==Lt||vA!==rn)&&(n.stencilOp(AA,Lt,rn),ae=AA,Ne=Lt,vA=rn)},setLocked:function(AA){L=AA},setClear:function(AA){qA!==AA&&(n.clearStencil(AA),qA=AA)},reset:function(){L=!1,oe=null,V=null,$=null,ce=null,ae=null,Ne=null,vA=null,qA=null}}}let s=new A,r=new t,o=new i,a=new WeakMap,c=new WeakMap,l={},h={},f=new WeakMap,u=[],p=null,g=!1,m=null,d=null,S=null,y=null,_=null,C=null,T=null,P=new Me(0,0,0),I=0,w=!1,x=null,E=null,N=null,O=null,G=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,q=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=q>=2);let ee=null,le={},xe=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),oA=new Le().fromArray(xe),Y=new Le().fromArray(ze);function Ae(L,oe,V,$){let ce=new Uint8Array(4),ae=n.createTexture();n.bindTexture(L,ae),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<V;Ne++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(oe+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ae}let pe={};pe[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),se(n.DEPTH_TEST),r.setFunc(oi),Ye(!1),Xe(nl),se(n.CULL_FACE),D(Mn);function se(L){l[L]!==!0&&(n.enable(L),l[L]=!0)}function Se(L){l[L]!==!1&&(n.disable(L),l[L]=!1)}function Je(L,oe){return h[L]!==oe?(n.bindFramebuffer(L,oe),h[L]=oe,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=oe),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Re(L,oe){let V=u,$=!1;if(L){V=f.get(oe),V===void 0&&(V=[],f.set(oe,V));let ce=L.textures;if(V.length!==ce.length||V[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Ne=ce.length;ae<Ne;ae++)V[ae]=n.COLOR_ATTACHMENT0+ae;V.length=ce.length,$=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,$=!0);$&&n.drawBuffers(V)}function RA(L){return p!==L?(n.useProgram(L),p=L,!0):!1}let mA={[Zt]:n.FUNC_ADD,[Uu]:n.FUNC_SUBTRACT,[Bu]:n.FUNC_REVERSE_SUBTRACT};mA[Nu]=n.MIN,mA[Fu]=n.MAX;let We={[Ou]:n.ZERO,[Aa]:n.ONE,[Hu]:n.SRC_COLOR,[Po]:n.SRC_ALPHA,[Xu]:n.SRC_ALPHA_SATURATE,[Gu]:n.DST_COLOR,[ku]:n.DST_ALPHA,[zu]:n.ONE_MINUS_SRC_COLOR,[Zi]:n.ONE_MINUS_SRC_ALPHA,[Wu]:n.ONE_MINUS_DST_COLOR,[Vu]:n.ONE_MINUS_DST_ALPHA,[qu]:n.CONSTANT_COLOR,[Yu]:n.ONE_MINUS_CONSTANT_COLOR,[Zu]:n.CONSTANT_ALPHA,[Ku]:n.ONE_MINUS_CONSTANT_ALPHA};function D(L,oe,V,$,ce,ae,Ne,vA,qA,AA){if(L===Mn){g===!0&&(Se(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),L!==ea){if(L!==m||AA!==w){if((d!==Zt||_!==Zt)&&(n.blendEquation(n.FUNC_ADD),d=Zt,_=Zt),AA)switch(L){case ri:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFunc(n.ONE,n.ONE);break;case sl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,y=null,C=null,T=null,P.set(0,0,0),I=0,m=L,w=AA}return}ce=ce||oe,ae=ae||V,Ne=Ne||$,(oe!==d||ce!==_)&&(n.blendEquationSeparate(mA[oe],mA[ce]),d=oe,_=ce),(V!==S||$!==y||ae!==C||Ne!==T)&&(n.blendFuncSeparate(We[V],We[$],We[ae],We[Ne]),S=V,y=$,C=ae,T=Ne),(vA.equals(P)===!1||qA!==I)&&(n.blendColor(vA.r,vA.g,vA.b,qA),P.copy(vA),I=qA),m=L,w=!1}function xt(L,oe){L.side===wA?Se(n.CULL_FACE):se(n.CULL_FACE);let V=L.side===WA;oe&&(V=!V),Ye(V),L.blending===ri&&L.transparent===!1?D(Mn):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);let $=L.stencilWrite;o.setTest($),$&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),lA(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(L){x!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),x=L)}function Xe(L){L!==Iu?(se(n.CULL_FACE),L!==E&&(L===nl?n.cullFace(n.BACK):L===Lu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),E=L}function _e(L){L!==N&&(W&&n.lineWidth(L),N=L)}function lA(L,oe,V){L?(se(n.POLYGON_OFFSET_FILL),(O!==oe||G!==V)&&(n.polygonOffset(oe,V),O=oe,G=V)):Se(n.POLYGON_OFFSET_FILL)}function ge(L){L?se(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function b(L){L===void 0&&(L=n.TEXTURE0+K-1),ee!==L&&(n.activeTexture(L),ee=L)}function v(L,oe,V){V===void 0&&(ee===null?V=n.TEXTURE0+K-1:V=ee);let $=le[V];$===void 0&&($={type:void 0,texture:void 0},le[V]=$),($.type!==L||$.texture!==oe)&&(ee!==V&&(n.activeTexture(V),ee=V),n.bindTexture(L,oe||pe[L]),$.type=L,$.texture=oe)}function F(){let L=le[ee];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(L){oA.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),oA.copy(L))}function fe(L){Y.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function qe(L,oe){let V=c.get(oe);V===void 0&&(V=new WeakMap,c.set(oe,V));let $=V.get(L);$===void 0&&($=n.getUniformBlockIndex(oe,L.name),V.set(L,$))}function Fe(L,oe){let $=c.get(oe).get(L);a.get(oe)!==$&&(n.uniformBlockBinding(oe,$,L.__bindingPointIndex),a.set(oe,$))}function cA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},ee=null,le={},h={},f=new WeakMap,u=[],p=null,g=!1,m=null,d=null,S=null,y=null,_=null,C=null,T=null,P=new Me(0,0,0),I=0,w=!1,x=null,E=null,N=null,O=null,G=null,oA.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:se,disable:Se,bindFramebuffer:Je,drawBuffers:Re,useProgram:RA,setBlending:D,setMaterial:xt,setFlipSided:Ye,setCullFace:Xe,setLineWidth:_e,setPolygonOffset:lA,setScissorTest:ge,activeTexture:b,bindTexture:v,unbindTexture:F,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:ue,texImage3D:Ee,updateUBOMapping:qe,uniformBlockBinding:Fe,texStorage2D:Te,texStorage3D:j,texSubImage2D:X,texSubImage3D:me,compressedTexSubImage2D:re,compressedTexSubImage3D:we,scissor:Pe,viewport:fe,reset:cA}}function X_(n,e,A,t,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,l=new WeakMap,h,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,v){return u?new OffscreenCanvas(b,v):$i("canvas")}function g(b,v,F){let Z=1,J=ge(b);if((J.width>F||J.height>F)&&(Z=F/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let X=Math.floor(Z*J.width),me=Math.floor(Z*J.height);h===void 0&&(h=p(X,me));let re=v?p(X,me):h;return re.width=X,re.height=me,re.getContext("2d").drawImage(b,0,0,X,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+me+")."),re}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function m(b){return b.generateMipmaps}function d(b){n.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(b,v,F,Z,J=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let X=v;if(v===n.RED&&(F===n.FLOAT&&(X=n.R32F),F===n.HALF_FLOAT&&(X=n.R16F),F===n.UNSIGNED_BYTE&&(X=n.R8)),v===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.R8UI),F===n.UNSIGNED_SHORT&&(X=n.R16UI),F===n.UNSIGNED_INT&&(X=n.R32UI),F===n.BYTE&&(X=n.R8I),F===n.SHORT&&(X=n.R16I),F===n.INT&&(X=n.R32I)),v===n.RG&&(F===n.FLOAT&&(X=n.RG32F),F===n.HALF_FLOAT&&(X=n.RG16F),F===n.UNSIGNED_BYTE&&(X=n.RG8)),v===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RG8UI),F===n.UNSIGNED_SHORT&&(X=n.RG16UI),F===n.UNSIGNED_INT&&(X=n.RG32UI),F===n.BYTE&&(X=n.RG8I),F===n.SHORT&&(X=n.RG16I),F===n.INT&&(X=n.RG32I)),v===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGB8UI),F===n.UNSIGNED_SHORT&&(X=n.RGB16UI),F===n.UNSIGNED_INT&&(X=n.RGB32UI),F===n.BYTE&&(X=n.RGB8I),F===n.SHORT&&(X=n.RGB16I),F===n.INT&&(X=n.RGB32I)),v===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),F===n.UNSIGNED_INT&&(X=n.RGBA32UI),F===n.BYTE&&(X=n.RGBA8I),F===n.SHORT&&(X=n.RGBA16I),F===n.INT&&(X=n.RGBA32I)),v===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),v===n.RGBA){let me=J?Xs:Ve.getTransfer(Z);F===n.FLOAT&&(X=n.RGBA32F),F===n.HALF_FLOAT&&(X=n.RGBA16F),F===n.UNSIGNED_BYTE&&(X=me===nA?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(b,v){let F;return b?v===null||v===kn||v===ds?F=n.DEPTH24_STENCIL8:v===Rt?F=n.DEPTH32F_STENCIL8:v===fs&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===kn||v===ds?F=n.DEPTH_COMPONENT24:v===Rt?F=n.DEPTH_COMPONENT32F:v===fs&&(F=n.DEPTH_COMPONENT16),F}function C(b,v){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==xA&&b.minFilter!==rA?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function T(b){let v=b.target;v.removeEventListener("dispose",T),I(v),v.isVideoTexture&&l.delete(v)}function P(b){let v=b.target;v.removeEventListener("dispose",P),x(v)}function I(b){let v=t.get(b);if(v.__webglInit===void 0)return;let F=b.source,Z=f.get(F);if(Z){let J=Z[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(b),Object.keys(Z).length===0&&f.delete(F)}t.remove(b)}function w(b){let v=t.get(b);n.deleteTexture(v.__webglTexture);let F=b.source,Z=f.get(F);delete Z[v.__cacheKey],r.memory.textures--}function x(b){let v=t.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),t.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let J=0;J<v.__webglFramebuffer[Z].length;J++)n.deleteFramebuffer(v.__webglFramebuffer[Z][J]);else n.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)n.deleteFramebuffer(v.__webglFramebuffer[Z]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let F=b.textures;for(let Z=0,J=F.length;Z<J;Z++){let X=t.get(F[Z]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),r.memory.textures--),t.remove(F[Z])}t.remove(b)}let E=0;function N(){E=0}function O(){let b=E;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),E+=1,b}function G(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function K(b,v){let F=t.get(b);if(b.isVideoTexture&&_e(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){let Z=b.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,b,v);return}}A.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+v)}function W(b,v){let F=t.get(b);if(b.version>0&&F.__version!==b.version){Y(F,b,v);return}A.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+v)}function q(b,v){let F=t.get(b);if(b.version>0&&F.__version!==b.version){Y(F,b,v);return}A.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+v)}function z(b,v){let F=t.get(b);if(b.version>0&&F.__version!==b.version){Ae(F,b,v);return}A.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+v)}let ee={[bt]:n.REPEAT,[St]:n.CLAMP_TO_EDGE,[Fn]:n.MIRRORED_REPEAT},le={[xA]:n.NEAREST,[us]:n.NEAREST_MIPMAP_NEAREST,[Sn]:n.NEAREST_MIPMAP_LINEAR,[rA]:n.LINEAR,[zn]:n.LINEAR_MIPMAP_NEAREST,[ot]:n.LINEAR_MIPMAP_LINEAR},xe={[hf]:n.NEVER,[gf]:n.ALWAYS,[uf]:n.LESS,[xl]:n.LEQUAL,[ff]:n.EQUAL,[mf]:n.GEQUAL,[df]:n.GREATER,[pf]:n.NOTEQUAL};function ze(b,v){if(v.type===Rt&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===rA||v.magFilter===zn||v.magFilter===Sn||v.magFilter===ot||v.minFilter===rA||v.minFilter===zn||v.minFilter===Sn||v.minFilter===ot)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,ee[v.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,ee[v.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,ee[v.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,le[v.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,le[v.minFilter]),v.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,xe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===xA||v.minFilter!==Sn&&v.minFilter!==ot||v.type===Rt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||t.get(v).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),t.get(v).__currentAnisotropy=v.anisotropy}}}function oA(b,v){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",T));let Z=v.source,J=f.get(Z);J===void 0&&(J={},f.set(Z,J));let X=G(v);if(X!==b.__cacheKey){J[X]===void 0&&(J[X]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,F=!0),J[X].usedTimes++;let me=J[b.__cacheKey];me!==void 0&&(J[b.__cacheKey].usedTimes--,me.usedTimes===0&&w(v)),b.__cacheKey=X,b.__webglTexture=J[X].texture}return F}function Y(b,v,F){let Z=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=n.TEXTURE_3D);let J=oA(b,v),X=v.source;A.bindTexture(Z,b.__webglTexture,n.TEXTURE0+F);let me=t.get(X);if(X.version!==me.__version||J===!0){A.activeTexture(n.TEXTURE0+F);let re=Ve.getPrimaries(Ve.workingColorSpace),we=v.colorSpace===wn?null:Ve.getPrimaries(v.colorSpace),Te=v.colorSpace===wn||re===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let j=g(v.image,!1,i.maxTextureSize);j=lA(v,j);let ue=s.convert(v.format,v.colorSpace),Ee=s.convert(v.type),Pe=y(v.internalFormat,ue,Ee,v.colorSpace,v.isVideoTexture);ze(Z,v);let fe,qe=v.mipmaps,Fe=v.isVideoTexture!==!0,cA=me.__version===void 0||J===!0,L=X.dataReady,oe=C(v,j);if(v.isDepthTexture)Pe=_(v.format===ps,v.type),cA&&(Fe?A.texStorage2D(n.TEXTURE_2D,1,Pe,j.width,j.height):A.texImage2D(n.TEXTURE_2D,0,Pe,j.width,j.height,0,ue,Ee,null));else if(v.isDataTexture)if(qe.length>0){Fe&&cA&&A.texStorage2D(n.TEXTURE_2D,oe,Pe,qe[0].width,qe[0].height);for(let V=0,$=qe.length;V<$;V++)fe=qe[V],Fe?L&&A.texSubImage2D(n.TEXTURE_2D,V,0,0,fe.width,fe.height,ue,Ee,fe.data):A.texImage2D(n.TEXTURE_2D,V,Pe,fe.width,fe.height,0,ue,Ee,fe.data);v.generateMipmaps=!1}else Fe?(cA&&A.texStorage2D(n.TEXTURE_2D,oe,Pe,j.width,j.height),L&&A.texSubImage2D(n.TEXTURE_2D,0,0,0,j.width,j.height,ue,Ee,j.data)):A.texImage2D(n.TEXTURE_2D,0,Pe,j.width,j.height,0,ue,Ee,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Fe&&cA&&A.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Pe,qe[0].width,qe[0].height,j.depth);for(let V=0,$=qe.length;V<$;V++)if(fe=qe[V],v.format!==zA)if(ue!==null)if(Fe){if(L)if(v.layerUpdates.size>0){let ce=bl(fe.width,fe.height,v.format,v.type);for(let ae of v.layerUpdates){let Ne=fe.data.subarray(ae*ce/fe.data.BYTES_PER_ELEMENT,(ae+1)*ce/fe.data.BYTES_PER_ELEMENT);A.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,ae,fe.width,fe.height,1,ue,Ne)}v.clearLayerUpdates()}else A.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,fe.width,fe.height,j.depth,ue,fe.data)}else A.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Pe,fe.width,fe.height,j.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?L&&A.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,fe.width,fe.height,j.depth,ue,Ee,fe.data):A.texImage3D(n.TEXTURE_2D_ARRAY,V,Pe,fe.width,fe.height,j.depth,0,ue,Ee,fe.data)}else{Fe&&cA&&A.texStorage2D(n.TEXTURE_2D,oe,Pe,qe[0].width,qe[0].height);for(let V=0,$=qe.length;V<$;V++)fe=qe[V],v.format!==zA?ue!==null?Fe?L&&A.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,fe.width,fe.height,ue,fe.data):A.compressedTexImage2D(n.TEXTURE_2D,V,Pe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?L&&A.texSubImage2D(n.TEXTURE_2D,V,0,0,fe.width,fe.height,ue,Ee,fe.data):A.texImage2D(n.TEXTURE_2D,V,Pe,fe.width,fe.height,0,ue,Ee,fe.data)}else if(v.isDataArrayTexture)if(Fe){if(cA&&A.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Pe,j.width,j.height,j.depth),L)if(v.layerUpdates.size>0){let V=bl(j.width,j.height,v.format,v.type);for(let $ of v.layerUpdates){let ce=j.data.subarray($*V/j.data.BYTES_PER_ELEMENT,($+1)*V/j.data.BYTES_PER_ELEMENT);A.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,j.width,j.height,1,ue,Ee,ce)}v.clearLayerUpdates()}else A.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,Ee,j.data)}else A.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,j.width,j.height,j.depth,0,ue,Ee,j.data);else if(v.isData3DTexture)Fe?(cA&&A.texStorage3D(n.TEXTURE_3D,oe,Pe,j.width,j.height,j.depth),L&&A.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,Ee,j.data)):A.texImage3D(n.TEXTURE_3D,0,Pe,j.width,j.height,j.depth,0,ue,Ee,j.data);else if(v.isFramebufferTexture){if(cA)if(Fe)A.texStorage2D(n.TEXTURE_2D,oe,Pe,j.width,j.height);else{let V=j.width,$=j.height;for(let ce=0;ce<oe;ce++)A.texImage2D(n.TEXTURE_2D,ce,Pe,V,$,0,ue,Ee,null),V>>=1,$>>=1}}else if(qe.length>0){if(Fe&&cA){let V=ge(qe[0]);A.texStorage2D(n.TEXTURE_2D,oe,Pe,V.width,V.height)}for(let V=0,$=qe.length;V<$;V++)fe=qe[V],Fe?L&&A.texSubImage2D(n.TEXTURE_2D,V,0,0,ue,Ee,fe):A.texImage2D(n.TEXTURE_2D,V,Pe,ue,Ee,fe);v.generateMipmaps=!1}else if(Fe){if(cA){let V=ge(j);A.texStorage2D(n.TEXTURE_2D,oe,Pe,V.width,V.height)}L&&A.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Ee,j)}else A.texImage2D(n.TEXTURE_2D,0,Pe,ue,Ee,j);m(v)&&d(Z),me.__version=X.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Ae(b,v,F){if(v.image.length!==6)return;let Z=oA(b,v),J=v.source;A.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+F);let X=t.get(J);if(J.version!==X.__version||Z===!0){A.activeTexture(n.TEXTURE0+F);let me=Ve.getPrimaries(Ve.workingColorSpace),re=v.colorSpace===wn?null:Ve.getPrimaries(v.colorSpace),we=v.colorSpace===wn||me===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Te=v.isCompressedTexture||v.image[0].isCompressedTexture,j=v.image[0]&&v.image[0].isDataTexture,ue=[];for(let $=0;$<6;$++)!Te&&!j?ue[$]=g(v.image[$],!0,i.maxCubemapSize):ue[$]=j?v.image[$].image:v.image[$],ue[$]=lA(v,ue[$]);let Ee=ue[0],Pe=s.convert(v.format,v.colorSpace),fe=s.convert(v.type),qe=y(v.internalFormat,Pe,fe,v.colorSpace),Fe=v.isVideoTexture!==!0,cA=X.__version===void 0||Z===!0,L=J.dataReady,oe=C(v,Ee);ze(n.TEXTURE_CUBE_MAP,v);let V;if(Te){Fe&&cA&&A.texStorage2D(n.TEXTURE_CUBE_MAP,oe,qe,Ee.width,Ee.height);for(let $=0;$<6;$++){V=ue[$].mipmaps;for(let ce=0;ce<V.length;ce++){let ae=V[ce];v.format!==zA?Pe!==null?Fe?L&&A.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,0,0,ae.width,ae.height,Pe,ae.data):A.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,qe,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,0,0,ae.width,ae.height,Pe,fe,ae.data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,qe,ae.width,ae.height,0,Pe,fe,ae.data)}}}else{if(V=v.mipmaps,Fe&&cA){V.length>0&&oe++;let $=ge(ue[0]);A.texStorage2D(n.TEXTURE_CUBE_MAP,oe,qe,$.width,$.height)}for(let $=0;$<6;$++)if(j){Fe?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ue[$].width,ue[$].height,Pe,fe,ue[$].data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qe,ue[$].width,ue[$].height,0,Pe,fe,ue[$].data);for(let ce=0;ce<V.length;ce++){let Ne=V[ce].image[$].image;Fe?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,0,0,Ne.width,Ne.height,Pe,fe,Ne.data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,qe,Ne.width,Ne.height,0,Pe,fe,Ne.data)}}else{Fe?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Pe,fe,ue[$]):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qe,Pe,fe,ue[$]);for(let ce=0;ce<V.length;ce++){let ae=V[ce];Fe?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,0,0,Pe,fe,ae.image[$]):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,qe,Pe,fe,ae.image[$])}}}m(v)&&d(n.TEXTURE_CUBE_MAP),X.__version=J.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function pe(b,v,F,Z,J,X){let me=s.convert(F.format,F.colorSpace),re=s.convert(F.type),we=y(F.internalFormat,me,re,F.colorSpace),Te=t.get(v),j=t.get(F);if(j.__renderTarget=v,!Te.__hasExternalTextures){let ue=Math.max(1,v.width>>X),Ee=Math.max(1,v.height>>X);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?A.texImage3D(J,X,we,ue,Ee,v.depth,0,me,re,null):A.texImage2D(J,X,we,ue,Ee,0,me,re,null)}A.bindFramebuffer(n.FRAMEBUFFER,b),Xe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,J,j.__webglTexture,0,Ye(v)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,J,j.__webglTexture,X),A.bindFramebuffer(n.FRAMEBUFFER,null)}function se(b,v,F){if(n.bindRenderbuffer(n.RENDERBUFFER,b),v.depthBuffer){let Z=v.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,X=_(v.stencilBuffer,J),me=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=Ye(v);Xe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,X,v.width,v.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,X,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,X,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,b)}else{let Z=v.textures;for(let J=0;J<Z.length;J++){let X=Z[J],me=s.convert(X.format,X.colorSpace),re=s.convert(X.type),we=y(X.internalFormat,me,re,X.colorSpace),Te=Ye(v);F&&Xe(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,we,v.width,v.height):Xe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,we,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,we,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(A.bindFramebuffer(n.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=t.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),K(v.depthTexture,0);let J=Z.__webglTexture,X=Ye(v);if(v.depthTexture.format===Ki)Xe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(v.depthTexture.format===ps)Xe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Je(b){let v=t.get(b),F=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let Z=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=Z}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Z=b.texture.mipmaps;Z&&Z.length>0?Se(v.__webglFramebuffer[0],b):Se(v.__webglFramebuffer,b)}else if(F){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(A.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=n.createRenderbuffer(),se(v.__webglDepthbuffer[Z],b,!1);else{let J=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}else{let Z=b.texture.mipmaps;if(Z&&Z.length>0?A.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):A.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),se(v.__webglDepthbuffer,b,!1);else{let J=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}A.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(b,v,F){let Z=t.get(b);v!==void 0&&pe(Z.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Je(b)}function RA(b){let v=b.texture,F=t.get(b),Z=t.get(v);b.addEventListener("dispose",P);let J=b.textures,X=b.isWebGLCubeRenderTarget===!0,me=J.length>1;if(me||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=v.version,r.memory.textures++),X){F.__webglFramebuffer=[];for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[re]=[];for(let we=0;we<v.mipmaps.length;we++)F.__webglFramebuffer[re][we]=n.createFramebuffer()}else F.__webglFramebuffer[re]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let re=0;re<v.mipmaps.length;re++)F.__webglFramebuffer[re]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(me)for(let re=0,we=J.length;re<we;re++){let Te=t.get(J[re]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),r.memory.textures++)}if(b.samples>0&&Xe(b)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],A.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let re=0;re<J.length;re++){let we=J[re];F.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[re]);let Te=s.convert(we.format,we.colorSpace),j=s.convert(we.type),ue=y(we.internalFormat,Te,j,we.colorSpace,b.isXRRenderTarget===!0),Ee=Ye(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,ue,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,F.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),se(F.__webglDepthRenderbuffer,b,!0)),A.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){A.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ze(n.TEXTURE_CUBE_MAP,v);for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0)for(let we=0;we<v.mipmaps.length;we++)pe(F.__webglFramebuffer[re][we],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,we);else pe(F.__webglFramebuffer[re],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(v)&&d(n.TEXTURE_CUBE_MAP),A.unbindTexture()}else if(me){for(let re=0,we=J.length;re<we;re++){let Te=J[re],j=t.get(Te);A.bindTexture(n.TEXTURE_2D,j.__webglTexture),ze(n.TEXTURE_2D,Te),pe(F.__webglFramebuffer,b,Te,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,0),m(Te)&&d(n.TEXTURE_2D)}A.unbindTexture()}else{let re=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(re=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),A.bindTexture(re,Z.__webglTexture),ze(re,v),v.mipmaps&&v.mipmaps.length>0)for(let we=0;we<v.mipmaps.length;we++)pe(F.__webglFramebuffer[we],b,v,n.COLOR_ATTACHMENT0,re,we);else pe(F.__webglFramebuffer,b,v,n.COLOR_ATTACHMENT0,re,0);m(v)&&d(re),A.unbindTexture()}b.depthBuffer&&Je(b)}function mA(b){let v=b.textures;for(let F=0,Z=v.length;F<Z;F++){let J=v[F];if(m(J)){let X=S(b),me=t.get(J).__webglTexture;A.bindTexture(X,me),d(X),A.unbindTexture()}}}let We=[],D=[];function xt(b){if(b.samples>0){if(Xe(b)===!1){let v=b.textures,F=b.width,Z=b.height,J=n.COLOR_BUFFER_BIT,X=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=t.get(b),re=v.length>1;if(re)for(let Te=0;Te<v.length;Te++)A.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),A.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);A.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);let we=b.texture.mipmaps;we&&we.length>0?A.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):A.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Te=0;Te<v.length;Te++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[Te]);let j=t.get(v[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,F,Z,0,0,F,Z,J,n.NEAREST),a===!0&&(We.length=0,D.length=0,We.push(n.COLOR_ATTACHMENT0+Te),b.depthBuffer&&b.resolveDepthBuffer===!1&&(We.push(X),D.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(A.bindFramebuffer(n.READ_FRAMEBUFFER,null),A.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Te=0;Te<v.length;Te++){A.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,me.__webglColorRenderbuffer[Te]);let j=t.get(v[Te]).__webglTexture;A.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,j,0)}A.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&a){let v=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ye(b){return Math.min(i.maxSamples,b.samples)}function Xe(b){let v=t.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _e(b){let v=r.render.frame;l.get(b)!==v&&(l.set(b,v),b.update())}function lA(b,v){let F=b.colorSpace,Z=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==GA&&F!==wn&&(Ve.getTransfer(F)===nA?(Z!==zA||J!==dt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function ge(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=Re,this.setupRenderTarget=RA,this.updateRenderTargetMipmap=mA,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Xe}function q_(n,e){function A(t,i=wn){let s,r=Ve.getTransfer(i);if(t===dt)return n.UNSIGNED_BYTE;if(t===ha)return n.UNSIGNED_SHORT_4_4_4_4;if(t===ua)return n.UNSIGNED_SHORT_5_5_5_1;if(t===hl)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===cl)return n.BYTE;if(t===ll)return n.SHORT;if(t===fs)return n.UNSIGNED_SHORT;if(t===la)return n.INT;if(t===kn)return n.UNSIGNED_INT;if(t===Rt)return n.FLOAT;if(t===XA)return n.HALF_FLOAT;if(t===ul)return n.ALPHA;if(t===fl)return n.RGB;if(t===zA)return n.RGBA;if(t===Ki)return n.DEPTH_COMPONENT;if(t===ps)return n.DEPTH_STENCIL;if(t===Vn)return n.RED;if(t===fa)return n.RED_INTEGER;if(t===dl)return n.RG;if(t===da)return n.RG_INTEGER;if(t===pa)return n.RGBA_INTEGER;if(t===Rr||t===Cr||t===Pr||t===Dr)if(r===nA)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(t===Rr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(t===Rr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Cr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Pr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Dr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(t===ma||t===ga||t===xa||t===_a)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(t===ma)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ga)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===xa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===_a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(t===va||t===ya||t===Ma)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(t===va||t===ya)return r===nA?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===Ma)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(t===Sa||t===wa||t===ba||t===Ta||t===Ea||t===Ra||t===Ca||t===Pa||t===Da||t===Ia||t===La||t===Ua||t===Ba||t===Na)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(t===Sa)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===wa)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===ba)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Ta)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Ea)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ra)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ca)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Pa)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Da)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ia)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===La)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Ua)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ba)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Na)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(t===Ir||t===Fa||t===Oa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(t===Ir)return r===nA?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Fa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Oa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(t===pl||t===Ha||t===za||t===ka)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(t===Ir)return s.COMPRESSED_RED_RGTC1_EXT;if(t===Ha)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ka)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return t===ds?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}return{convert:A}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z_=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,A,t){if(this.texture===null){let i=new dA,s=e.properties.get(i);s.__webglTexture=A.texture,(A.depthNear!==t.depthNear||A.depthFar!==t.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let A=e.cameras[0].viewport,t=new OA({vertexShader:Y_,fragmentShader:Z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:A.z},depthHeight:{value:A.w}}});this.mesh=new Ge(new LA(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hl=class extends mn{constructor(e,A){super();let t=this,i=null,s=1,r=null,o="local-floor",a=1,c=null,l=null,h=null,f=null,u=null,p=null,g=new Ol,m=A.getContextAttributes(),d=null,S=null,y=[],_=[],C=new te,T=null,P=new MA;P.viewport=new Le;let I=new MA;I.viewport=new Le;let w=[P,I],x=new Jo,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Ae=y[Y];return Ae===void 0&&(Ae=new As,y[Y]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let Ae=y[Y];return Ae===void 0&&(Ae=new As,y[Y]=Ae),Ae.getGripSpace()},this.getHand=function(Y){let Ae=y[Y];return Ae===void 0&&(Ae=new As,y[Y]=Ae),Ae.getHandSpace()};function O(Y){let Ae=_.indexOf(Y.inputSource);if(Ae===-1)return;let pe=y[Ae];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,c||r),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",K);for(let Y=0;Y<y.length;Y++){let Ae=_[Y];Ae!==null&&(_[Y]=null,y[Y].disconnect(Ae))}E=null,N=null,g.reset(),e.setRenderTarget(d),u=null,f=null,h=null,i=null,S=null,oA.stop(),t.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",G),i.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await A.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,se=null,Se=null;m.depth&&(Se=m.stencil?A.DEPTH24_STENCIL8:A.DEPTH_COMPONENT24,pe=m.stencil?ps:Ki,se=m.stencil?ds:kn);let Je={colorFormat:A.RGBA8,depthFormat:Se,scaleFactor:s};h=new XRWebGLBinding(i,A),f=h.createProjectionLayer(Je),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new IA(f.textureWidth,f.textureHeight,{format:zA,type:dt,depthTexture:new di(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,A,pe),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new IA(u.framebufferWidth,u.framebufferHeight,{format:zA,type:dt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),c=null,r=await i.requestReferenceSpace(o),oA.setContext(i),oA.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Y){for(let Ae=0;Ae<Y.removed.length;Ae++){let pe=Y.removed[Ae],se=_.indexOf(pe);se>=0&&(_[se]=null,y[se].disconnect(pe))}for(let Ae=0;Ae<Y.added.length;Ae++){let pe=Y.added[Ae],se=_.indexOf(pe);if(se===-1){for(let Je=0;Je<y.length;Je++)if(Je>=_.length){_.push(pe),se=Je;break}else if(_[Je]===null){_[Je]=pe,se=Je;break}if(se===-1)break}let Se=y[se];Se&&Se.connect(pe)}}let W=new R,q=new R;function z(Y,Ae,pe){W.setFromMatrixPosition(Ae.matrixWorld),q.setFromMatrixPosition(pe.matrixWorld);let se=W.distanceTo(q),Se=Ae.projectionMatrix.elements,Je=pe.projectionMatrix.elements,Re=Se[14]/(Se[10]-1),RA=Se[14]/(Se[10]+1),mA=(Se[9]+1)/Se[5],We=(Se[9]-1)/Se[5],D=(Se[8]-1)/Se[0],xt=(Je[8]+1)/Je[0],Ye=Re*D,Xe=Re*xt,_e=se/(-D+xt),lA=_e*-D;if(Ae.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(lA),Y.translateZ(_e),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Se[10]===-1)Y.projectionMatrix.copy(Ae.projectionMatrix),Y.projectionMatrixInverse.copy(Ae.projectionMatrixInverse);else{let ge=Re+_e,b=RA+_e,v=Ye-lA,F=Xe+(se-lA),Z=mA*RA/b*ge,J=We*RA/b*ge;Y.projectionMatrix.makePerspective(v,F,Z,J,ge,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ee(Y,Ae){Ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Ae=Y.near,pe=Y.far;g.texture!==null&&(g.depthNear>0&&(Ae=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),x.near=I.near=P.near=Ae,x.far=I.far=P.far=pe,(E!==x.near||N!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,N=x.far),P.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,x.layers.mask=P.layers.mask|I.layers.mask;let se=Y.parent,Se=x.cameras;ee(x,se);for(let Je=0;Je<Se.length;Je++)ee(Se[Je],se);Se.length===2?z(x,P,I):x.projectionMatrix.copy(P.projectionMatrix),le(Y,x,se)};function le(Y,Ae,pe){pe===null?Y.matrix.copy(Ae.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Ae.projectionMatrix),Y.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=li*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&u===null))return a},this.setFoveation=function(Y){a=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let xe=null;function ze(Y,Ae){if(l=Ae.getViewerPose(c||r),p=Ae,l!==null){let pe=l.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let se=!1;pe.length!==x.cameras.length&&(x.cameras.length=0,se=!0);for(let Re=0;Re<pe.length;Re++){let RA=pe[Re],mA=null;if(u!==null)mA=u.getViewport(RA);else{let D=h.getViewSubImage(f,RA);mA=D.viewport,Re===0&&(e.setRenderTargetTextures(S,D.colorTexture,D.depthStencilTexture),e.setRenderTarget(S))}let We=w[Re];We===void 0&&(We=new MA,We.layers.enable(Re),We.viewport=new Le,w[Re]=We),We.matrix.fromArray(RA.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(RA.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(mA.x,mA.y,mA.width,mA.height),Re===0&&(x.matrix.copy(We.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),se===!0&&x.cameras.push(We)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let Re=h.getDepthInformation(pe[0]);Re&&Re.isValid&&Re.texture&&g.init(e,Re,i.renderState)}}for(let pe=0;pe<y.length;pe++){let se=_[pe],Se=y[pe];se!==null&&Se!==void 0&&Se.update(se,Ae,c||r)}xe&&xe(Y,Ae),Ae.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:Ae}),p=null}let oA=new jf;oA.setAnimationLoop(ze),this.setAnimationLoop=function(Y){xe=Y},this.dispose=function(){}}},Mi=new zt,K_=new be;function $_(n,e){function A(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function t(m,d){d.color.getRGB(m.fogColor.value,yl(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,S,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),l(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&u(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),p(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),g(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?a(m,d,S,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,A(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,A(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,A(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===WA&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,A(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===WA&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,A(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,A(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,A(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=e.get(d),y=S.envMap,_=S.envMapRotation;y&&(m.envMap.value=y,Mi.copy(_),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(Mi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,A(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,A(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,A(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function a(m,d,S,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=y*.5,d.map&&(m.map.value=d.map,A(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,A(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,A(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,A(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,A(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,A(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,A(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,A(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,A(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,A(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,A(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===WA&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,A(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,A(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,A(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,A(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,A(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,A(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,A(d.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let S=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:t,refreshMaterialUniforms:i}}function J_(n,e,A,t){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(S,y){let _=y.program;t.uniformBlockBinding(S,_)}function c(S,y){let _=i[S.id];_===void 0&&(p(S),_=l(S),i[S.id]=_,S.addEventListener("dispose",m));let C=y.program;t.updateUBOMapping(S,C);let T=e.render.frame;s[S.id]!==T&&(f(S),s[S.id]=T)}function l(S){let y=h();S.__bindingPointIndex=y;let _=n.createBuffer(),C=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function h(){for(let S=0;S<o;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let y=i[S.id],_=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,P=_.length;T<P;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,x=I.length;w<x;w++){let E=I[w];if(u(E,T,w,C)===!0){let N=E.__offset,O=Array.isArray(E.value)?E.value:[E.value],G=0;for(let K=0;K<O.length;K++){let W=O[K],q=g(W);typeof W=="number"||typeof W=="boolean"?(E.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,N+G,E.__data)):W.isMatrix3?(E.__data[0]=W.elements[0],E.__data[1]=W.elements[1],E.__data[2]=W.elements[2],E.__data[3]=0,E.__data[4]=W.elements[3],E.__data[5]=W.elements[4],E.__data[6]=W.elements[5],E.__data[7]=0,E.__data[8]=W.elements[6],E.__data[9]=W.elements[7],E.__data[10]=W.elements[8],E.__data[11]=0):(W.toArray(E.__data,G),G+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,y,_,C){let T=S.value,P=y+"_"+_;if(C[P]===void 0)return typeof T=="number"||typeof T=="boolean"?C[P]=T:C[P]=T.clone(),!0;{let I=C[P];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return C[P]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function p(S){let y=S.uniforms,_=0,C=16;for(let P=0,I=y.length;P<I;P++){let w=Array.isArray(y[P])?y[P]:[y[P]];for(let x=0,E=w.length;x<E;x++){let N=w[x],O=Array.isArray(N.value)?N.value:[N.value];for(let G=0,K=O.length;G<K;G++){let W=O[G],q=g(W),z=_%C,ee=z%q.boundary,le=z+ee;_+=ee,le!==0&&C-le<q.storage&&(_+=C-le),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=q.storage}}}let T=_%C;return T>0&&(_+=C-T),S.__size=_,S.__cache={},this}function g(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),n.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function d(){for(let S in i)n.deleteBuffer(i[S]);r=[],i={},s={}}return{bind:a,update:c,dispose:d}}var Ya=class{constructor(e={}){let{canvas:A=xf(),context:t=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=t.getContextAttributes().alpha}else u=r;let p=new Uint32Array(4),g=new Int32Array(4),m=null,d=null,S=[],y=[];this.domElement=A,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,C=!1;this._outputColorSpace=fA;let T=0,P=0,I=null,w=-1,x=null,E=new Le,N=new Le,O=null,G=new Me(0),K=0,W=A.width,q=A.height,z=1,ee=null,le=null,xe=new Le(0,0,W,q),ze=new Le(0,0,W,q),oA=!1,Y=new Hn,Ae=!1,pe=!1,se=new be,Se=new be,Je=new R,Re=new Le,RA={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mA=!1;function We(){return I===null?z:1}let D=t;function xt(M,U){return A.getContext(M,U)}try{let M={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in A&&A.setAttribute("data-engine",`three.js r${jo}`),A.addEventListener("webglcontextlost",$,!1),A.addEventListener("webglcontextrestored",ce,!1),A.addEventListener("webglcontextcreationerror",ae,!1),D===null){let U="webgl2";if(D=xt(U,M),D===null)throw xt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ye,Xe,_e,lA,ge,b,v,F,Z,J,X,me,re,we,Te,j,ue,Ee,Pe,fe,qe,Fe,cA,L;function oe(){Ye=new px(D),Ye.init(),Fe=new q_(D,Ye),Xe=new ax(D,Ye,e,Fe),_e=new W_(D,Ye),Xe.reverseDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),lA=new xx(D),ge=new D_,b=new X_(D,Ye,_e,ge,Xe,Fe,lA),v=new lx(_),F=new dx(_),Z=new wm(D),cA=new rx(D,Z),J=new mx(D,Z,lA,cA),X=new vx(D,J,Z,lA),Pe=new _x(D,Xe,b),j=new cx(ge),me=new P_(_,v,F,Ye,Xe,cA,j),re=new $_(_,ge),we=new L_,Te=new H_(Ye),Ee=new sx(_,v,F,_e,X,u,a),ue=new V_(_,X,Xe),L=new J_(D,lA,Xe,_e),fe=new ox(D,Ye,lA),qe=new gx(D,Ye,lA),lA.programs=me.programs,_.capabilities=Xe,_.extensions=Ye,_.properties=ge,_.renderLists=we,_.shadowMap=ue,_.state=_e,_.info=lA}oe();let V=new Hl(_,D);this.xr=V,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=Ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(M){M!==void 0&&(z=M,this.setSize(W,q,!1))},this.getSize=function(M){return M.set(W,q)},this.setSize=function(M,U,H=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,q=U,A.width=Math.floor(M*z),A.height=Math.floor(U*z),H===!0&&(A.style.width=M+"px",A.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(W*z,q*z).floor()},this.setDrawingBufferSize=function(M,U,H){W=M,q=U,z=H,A.width=Math.floor(M*H),A.height=Math.floor(U*H),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(E)},this.getViewport=function(M){return M.copy(xe)},this.setViewport=function(M,U,H,k){M.isVector4?xe.set(M.x,M.y,M.z,M.w):xe.set(M,U,H,k),_e.viewport(E.copy(xe).multiplyScalar(z).round())},this.getScissor=function(M){return M.copy(ze)},this.setScissor=function(M,U,H,k){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,U,H,k),_e.scissor(N.copy(ze).multiplyScalar(z).round())},this.getScissorTest=function(){return oA},this.setScissorTest=function(M){_e.setScissorTest(oA=M)},this.setOpaqueSort=function(M){ee=M},this.setTransparentSort=function(M){le=M},this.getClearColor=function(M){return M.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,H=!0){let k=0;if(M){let B=!1;if(I!==null){let Q=I.texture.format;B=Q===pa||Q===da||Q===fa}if(B){let Q=I.texture.type,ie=Q===dt||Q===kn||Q===fs||Q===ds||Q===ha||Q===ua,he=Ee.getClearColor(),de=Ee.getClearAlpha(),De=he.r,Ce=he.g,ve=he.b;ie?(p[0]=De,p[1]=Ce,p[2]=ve,p[3]=de,D.clearBufferuiv(D.COLOR,0,p)):(g[0]=De,g[1]=Ce,g[2]=ve,g[3]=de,D.clearBufferiv(D.COLOR,0,g))}else k|=D.COLOR_BUFFER_BIT}U&&(k|=D.DEPTH_BUFFER_BIT),H&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){A.removeEventListener("webglcontextlost",$,!1),A.removeEventListener("webglcontextrestored",ce,!1),A.removeEventListener("webglcontextcreationerror",ae,!1),Ee.dispose(),we.dispose(),Te.dispose(),ge.dispose(),v.dispose(),F.dispose(),X.dispose(),cA.dispose(),L.dispose(),me.dispose(),V.dispose(),V.removeEventListener("sessionstart",Oh),V.removeEventListener("sessionend",Hh),Qn.stop()};function $(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let M=lA.autoReset,U=ue.enabled,H=ue.autoUpdate,k=ue.needsUpdate,B=ue.type;oe(),lA.autoReset=M,ue.enabled=U,ue.autoUpdate=H,ue.needsUpdate=k,ue.type=B}function ae(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ne(M){let U=M.target;U.removeEventListener("dispose",Ne),vA(U)}function vA(M){qA(M),ge.remove(M)}function qA(M){let U=ge.get(M).programs;U!==void 0&&(U.forEach(function(H){me.releaseProgram(H)}),M.isShaderMaterial&&me.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,H,k,B,Q){U===null&&(U=RA);let ie=B.isMesh&&B.matrixWorld.determinant()<0,he=qd(M,U,H,k,B);_e.setMaterial(k,ie);let de=H.index,De=1;if(k.wireframe===!0){if(de=J.getWireframeAttribute(H),de===void 0)return;De=2}let Ce=H.drawRange,ve=H.attributes.position,Ze=Ce.start*De,je=(Ce.start+Ce.count)*De;Q!==null&&(Ze=Math.max(Ze,Q.start*De),je=Math.min(je,(Q.start+Q.count)*De)),de!==null?(Ze=Math.max(Ze,0),je=Math.min(je,de.count)):ve!=null&&(Ze=Math.max(Ze,0),je=Math.min(je,ve.count));let CA=je-Ze;if(CA<0||CA===1/0)return;cA.setup(B,k,he,H,de);let yA,$e=fe;if(de!==null&&(yA=Z.get(de),$e=qe,$e.setIndex(yA)),B.isMesh)k.wireframe===!0?(_e.setLineWidth(k.wireframeLinewidth*We()),$e.setMode(D.LINES)):$e.setMode(D.TRIANGLES);else if(B.isLine){let ye=k.linewidth;ye===void 0&&(ye=1),_e.setLineWidth(ye*We()),B.isLineSegments?$e.setMode(D.LINES):B.isLineLoop?$e.setMode(D.LINE_LOOP):$e.setMode(D.LINE_STRIP)}else B.isPoints?$e.setMode(D.POINTS):B.isSprite&&$e.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))$e.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ye=B._multiDrawStarts,kA=B._multiDrawCounts,Qe=B._multiDrawCount,Ut=de?Z.get(de).bytesPerElement:1,Ii=ge.get(k).currentProgram.getUniforms();for(let at=0;at<Qe;at++)Ii.setValue(D,"_gl_DrawID",at),$e.render(ye[at]/Ut,kA[at])}else if(B.isInstancedMesh)$e.renderInstances(Ze,CA,B.count);else if(H.isInstancedBufferGeometry){let ye=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,kA=Math.min(H.instanceCount,ye);$e.renderInstances(Ze,CA,kA)}else $e.render(Ze,CA)};function AA(M,U,H){M.transparent===!0&&M.side===wA&&M.forceSinglePass===!1?(M.side=WA,M.needsUpdate=!0,eo(M,U,H),M.side=Ht,M.needsUpdate=!0,eo(M,U,H),M.side=wA):eo(M,U,H)}this.compile=function(M,U,H=null){H===null&&(H=M),d=Te.get(H),d.init(U),y.push(d),H.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),M!==H&&M.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let k=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let Q=B.material;if(Q)if(Array.isArray(Q))for(let ie=0;ie<Q.length;ie++){let he=Q[ie];AA(he,H,B),k.add(he)}else AA(Q,H,B),k.add(Q)}),d=y.pop(),k},this.compileAsync=function(M,U,H=null){let k=this.compile(M,U,H);return new Promise(B=>{function Q(){if(k.forEach(function(ie){ge.get(ie).currentProgram.isReady()&&k.delete(ie)}),k.size===0){B(M);return}setTimeout(Q,10)}Ye.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Lt=null;function rn(M){Lt&&Lt(M)}function Oh(){Qn.stop()}function Hh(){Qn.start()}let Qn=new jf;Qn.setAnimationLoop(rn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(M){Lt=M,V.setAnimationLoop(M),M===null?Qn.stop():Qn.start()},V.addEventListener("sessionstart",Oh),V.addEventListener("sessionend",Hh),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(U),U=V.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,U,I),d=Te.get(M,y.length),d.init(U),y.push(d),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Se),pe=this.localClippingEnabled,Ae=j.init(this.clippingPlanes,pe),m=we.get(M,S.length),m.init(),S.push(m),V.enabled===!0&&V.isPresenting===!0){let Q=_.xr.getDepthSensingMesh();Q!==null&&fc(Q,U,-1/0,_.sortObjects)}fc(M,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ee,le),mA=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,mA&&Ee.addToRenderList(m,M),this.info.render.frame++,Ae===!0&&j.beginShadows();let H=d.state.shadowsArray;ue.render(H,M,U),Ae===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,B=m.transmissive;if(d.setupLights(),U.isArrayCamera){let Q=U.cameras;if(B.length>0)for(let ie=0,he=Q.length;ie<he;ie++){let de=Q[ie];kh(k,B,M,de)}mA&&Ee.render(M);for(let ie=0,he=Q.length;ie<he;ie++){let de=Q[ie];zh(m,M,de,de.viewport)}}else B.length>0&&kh(k,B,M,U),mA&&Ee.render(M),zh(m,M,U);I!==null&&P===0&&(b.updateMultisampleRenderTarget(I),b.updateRenderTargetMipmap(I)),M.isScene===!0&&M.onAfterRender(_,M,U),cA.resetDefaultState(),w=-1,x=null,y.pop(),y.length>0?(d=y[y.length-1],Ae===!0&&j.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function fc(M,U,H,k){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Y.intersectsSprite(M)){k&&Re.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Se);let ie=X.update(M),he=M.material;he.visible&&m.push(M,ie,he,H,Re.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Y.intersectsObject(M))){let ie=X.update(M),he=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Re.copy(M.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),Re.copy(ie.boundingSphere.center)),Re.applyMatrix4(M.matrixWorld).applyMatrix4(Se)),Array.isArray(he)){let de=ie.groups;for(let De=0,Ce=de.length;De<Ce;De++){let ve=de[De],Ze=he[ve.materialIndex];Ze&&Ze.visible&&m.push(M,ie,Ze,H,Re.z,ve)}}else he.visible&&m.push(M,ie,he,H,Re.z,null)}}let Q=M.children;for(let ie=0,he=Q.length;ie<he;ie++)fc(Q[ie],U,H,k)}function zh(M,U,H,k){let B=M.opaque,Q=M.transmissive,ie=M.transparent;d.setupLightsView(H),Ae===!0&&j.setGlobalState(_.clippingPlanes,H),k&&_e.viewport(E.copy(k)),B.length>0&&Qr(B,U,H),Q.length>0&&Qr(Q,U,H),ie.length>0&&Qr(ie,U,H),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function kh(M,U,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[k.id]===void 0&&(d.state.transmissionRenderTarget[k.id]=new IA(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?XA:dt,minFilter:ot,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let Q=d.state.transmissionRenderTarget[k.id],ie=k.viewport||E;Q.setSize(ie.z*_.transmissionResolutionScale,ie.w*_.transmissionResolutionScale);let he=_.getRenderTarget();_.setRenderTarget(Q),_.getClearColor(G),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),mA&&Ee.render(H);let de=_.toneMapping;_.toneMapping=Vt;let De=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),d.setupLightsView(k),Ae===!0&&j.setGlobalState(_.clippingPlanes,k),Qr(M,H,k),b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let ve=0,Ze=U.length;ve<Ze;ve++){let je=U[ve],CA=je.object,yA=je.geometry,$e=je.material,ye=je.group;if($e.side===wA&&CA.layers.test(k.layers)){let kA=$e.side;$e.side=WA,$e.needsUpdate=!0,Vh(CA,H,k,yA,$e,ye),$e.side=kA,$e.needsUpdate=!0,Ce=!0}}Ce===!0&&(b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q))}_.setRenderTarget(he),_.setClearColor(G,K),De!==void 0&&(k.viewport=De),_.toneMapping=de}function Qr(M,U,H){let k=U.isScene===!0?U.overrideMaterial:null;for(let B=0,Q=M.length;B<Q;B++){let ie=M[B],he=ie.object,de=ie.geometry,De=ie.group,Ce=ie.material;Ce.allowOverride===!0&&k!==null&&(Ce=k),he.layers.test(H.layers)&&Vh(he,U,H,de,Ce,De)}}function Vh(M,U,H,k,B,Q){M.onBeforeRender(_,U,H,k,B,Q),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(_,U,H,k,M,Q),B.transparent===!0&&B.side===wA&&B.forceSinglePass===!1?(B.side=WA,B.needsUpdate=!0,_.renderBufferDirect(H,U,k,B,M,Q),B.side=Ht,B.needsUpdate=!0,_.renderBufferDirect(H,U,k,B,M,Q),B.side=wA):_.renderBufferDirect(H,U,k,B,M,Q),M.onAfterRender(_,U,H,k,B,Q)}function eo(M,U,H){U.isScene!==!0&&(U=RA);let k=ge.get(M),B=d.state.lights,Q=d.state.shadowsArray,ie=B.state.version,he=me.getParameters(M,B.state,Q,U,H),de=me.getProgramCacheKey(he),De=k.programs;k.environment=M.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(M.isMeshStandardMaterial?F:v).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",Ne),De=new Map,k.programs=De);let Ce=De.get(de);if(Ce!==void 0){if(k.currentProgram===Ce&&k.lightsStateVersion===ie)return Wh(M,he),Ce}else he.uniforms=me.getUniforms(M),M.onBeforeCompile(he,_),Ce=me.acquireProgram(he,de),De.set(de,Ce),k.uniforms=he.uniforms;let ve=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ve.clippingPlanes=j.uniform),Wh(M,he),k.needsLights=Zd(M),k.lightsStateVersion=ie,k.needsLights&&(ve.ambientLightColor.value=B.state.ambient,ve.lightProbe.value=B.state.probe,ve.directionalLights.value=B.state.directional,ve.directionalLightShadows.value=B.state.directionalShadow,ve.spotLights.value=B.state.spot,ve.spotLightShadows.value=B.state.spotShadow,ve.rectAreaLights.value=B.state.rectArea,ve.ltc_1.value=B.state.rectAreaLTC1,ve.ltc_2.value=B.state.rectAreaLTC2,ve.pointLights.value=B.state.point,ve.pointLightShadows.value=B.state.pointShadow,ve.hemisphereLights.value=B.state.hemi,ve.directionalShadowMap.value=B.state.directionalShadowMap,ve.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ve.spotShadowMap.value=B.state.spotShadowMap,ve.spotLightMatrix.value=B.state.spotLightMatrix,ve.spotLightMap.value=B.state.spotLightMap,ve.pointShadowMap.value=B.state.pointShadowMap,ve.pointShadowMatrix.value=B.state.pointShadowMatrix),k.currentProgram=Ce,k.uniformsList=null,Ce}function Gh(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=vs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Wh(M,U){let H=ge.get(M);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function qd(M,U,H,k,B){U.isScene!==!0&&(U=RA),b.resetTextureUnits();let Q=U.fog,ie=k.isMeshStandardMaterial?U.environment:null,he=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:GA,de=(k.isMeshStandardMaterial?F:v).get(k.envMap||ie),De=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ce=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),ve=!!H.morphAttributes.position,Ze=!!H.morphAttributes.normal,je=!!H.morphAttributes.color,CA=Vt;k.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(CA=_.toneMapping);let yA=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,$e=yA!==void 0?yA.length:0,ye=ge.get(k),kA=d.state.lights;if(Ae===!0&&(pe===!0||M!==x)){let QA=M===x&&k.id===w;j.setState(k,M,QA)}let Qe=!1;k.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==kA.state.version||ye.outputColorSpace!==he||B.isBatchedMesh&&ye.batching===!1||!B.isBatchedMesh&&ye.batching===!0||B.isBatchedMesh&&ye.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ye.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ye.instancing===!1||!B.isInstancedMesh&&ye.instancing===!0||B.isSkinnedMesh&&ye.skinning===!1||!B.isSkinnedMesh&&ye.skinning===!0||B.isInstancedMesh&&ye.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ye.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ye.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ye.instancingMorph===!1&&B.morphTexture!==null||ye.envMap!==de||k.fog===!0&&ye.fog!==Q||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==j.numPlanes||ye.numIntersection!==j.numIntersection)||ye.vertexAlphas!==De||ye.vertexTangents!==Ce||ye.morphTargets!==ve||ye.morphNormals!==Ze||ye.morphColors!==je||ye.toneMapping!==CA||ye.morphTargetsCount!==$e)&&(Qe=!0):(Qe=!0,ye.__version=k.version);let Ut=ye.currentProgram;Qe===!0&&(Ut=eo(k,U,B));let Ii=!1,at=!1,Ds=!1,uA=Ut.getUniforms(),_t=ye.uniforms;if(_e.useProgram(Ut.program)&&(Ii=!0,at=!0,Ds=!0),k.id!==w&&(w=k.id,at=!0),Ii||x!==M){_e.buffers.depth.getReversed()?(se.copy(M.projectionMatrix),vf(se),yf(se),uA.setValue(D,"projectionMatrix",se)):uA.setValue(D,"projectionMatrix",M.projectionMatrix),uA.setValue(D,"viewMatrix",M.matrixWorldInverse);let tt=uA.map.cameraPosition;tt!==void 0&&tt.setValue(D,Je.setFromMatrixPosition(M.matrixWorld)),Xe.logarithmicDepthBuffer&&uA.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&uA.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,at=!0,Ds=!0)}if(B.isSkinnedMesh){uA.setOptional(D,B,"bindMatrix"),uA.setOptional(D,B,"bindMatrixInverse");let QA=B.skeleton;QA&&(QA.boneTexture===null&&QA.computeBoneTexture(),uA.setValue(D,"boneTexture",QA.boneTexture,b))}B.isBatchedMesh&&(uA.setOptional(D,B,"batchingTexture"),uA.setValue(D,"batchingTexture",B._matricesTexture,b),uA.setOptional(D,B,"batchingIdTexture"),uA.setValue(D,"batchingIdTexture",B._indirectTexture,b),uA.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&uA.setValue(D,"batchingColorTexture",B._colorsTexture,b));let vt=H.morphAttributes;if((vt.position!==void 0||vt.normal!==void 0||vt.color!==void 0)&&Pe.update(B,H,Ut),(at||ye.receiveShadow!==B.receiveShadow)&&(ye.receiveShadow=B.receiveShadow,uA.setValue(D,"receiveShadow",B.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(_t.envMap.value=de,_t.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(_t.envMapIntensity.value=U.environmentIntensity),at&&(uA.setValue(D,"toneMappingExposure",_.toneMappingExposure),ye.needsLights&&Yd(_t,Ds),Q&&k.fog===!0&&re.refreshFogUniforms(_t,Q),re.refreshMaterialUniforms(_t,k,z,q,d.state.transmissionRenderTarget[M.id]),vs.upload(D,Gh(ye),_t,b)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(vs.upload(D,Gh(ye),_t,b),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&uA.setValue(D,"center",B.center),uA.setValue(D,"modelViewMatrix",B.modelViewMatrix),uA.setValue(D,"normalMatrix",B.normalMatrix),uA.setValue(D,"modelMatrix",B.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let QA=k.uniformsGroups;for(let tt=0,dc=QA.length;tt<dc;tt++){let ei=QA[tt];L.update(ei,Ut),L.bind(ei,Ut)}}return Ut}function Yd(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Zd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,U,H){let k=ge.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ge.get(M.texture).__webglTexture=U,ge.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let H=ge.get(M);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};let Kd=D.createFramebuffer();this.setRenderTarget=function(M,U=0,H=0){I=M,T=U,P=H;let k=!0,B=null,Q=!1,ie=!1;if(M){let de=ge.get(M);if(de.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(D.FRAMEBUFFER,null),k=!1;else if(de.__webglFramebuffer===void 0)b.setupRenderTarget(M);else if(de.__hasExternalTextures)b.rebindTextures(M,ge.get(M.texture).__webglTexture,ge.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ve=M.depthTexture;if(de.__boundDepthTexture!==ve){if(ve!==null&&ge.has(ve)&&(M.width!==ve.image.width||M.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(M)}}let De=M.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ie=!0);let Ce=ge.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ce[U])?B=Ce[U][H]:B=Ce[U],Q=!0):M.samples>0&&b.useMultisampledRTT(M)===!1?B=ge.get(M).__webglMultisampledFramebuffer:Array.isArray(Ce)?B=Ce[H]:B=Ce,E.copy(M.viewport),N.copy(M.scissor),O=M.scissorTest}else E.copy(xe).multiplyScalar(z).floor(),N.copy(ze).multiplyScalar(z).floor(),O=oA;if(H!==0&&(B=Kd),_e.bindFramebuffer(D.FRAMEBUFFER,B)&&k&&_e.drawBuffers(M,B),_e.viewport(E),_e.scissor(N),_e.setScissorTest(O),Q){let de=ge.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,H)}else if(ie){let de=ge.get(M.texture),De=U;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,de.__webglTexture,H,De)}else if(M!==null&&H!==0){let de=ge.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(M,U,H,k,B,Q,ie){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=ge.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ie!==void 0&&(he=he[ie]),he){_e.bindFramebuffer(D.FRAMEBUFFER,he);try{let de=M.texture,De=de.format,Ce=de.type;if(!Xe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-k&&H>=0&&H<=M.height-B&&D.readPixels(U,H,k,B,Fe.convert(De),Fe.convert(Ce),Q)}finally{let de=I!==null?ge.get(I).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(M,U,H,k,B,Q,ie){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=ge.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ie!==void 0&&(he=he[ie]),he)if(U>=0&&U<=M.width-k&&H>=0&&H<=M.height-B){_e.bindFramebuffer(D.FRAMEBUFFER,he);let de=M.texture,De=de.format,Ce=de.type;if(!Xe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ve),D.bufferData(D.PIXEL_PACK_BUFFER,Q.byteLength,D.STREAM_READ),D.readPixels(U,H,k,B,Fe.convert(De),Fe.convert(Ce),0);let Ze=I!==null?ge.get(I).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,Ze);let je=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await _f(D,je,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ve),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Q),D.deleteBuffer(ve),D.deleteSync(je),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,H=0){let k=Math.pow(2,-H),B=Math.floor(M.image.width*k),Q=Math.floor(M.image.height*k),ie=U!==null?U.x:0,he=U!==null?U.y:0;b.setTexture2D(M,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,ie,he,B,Q),_e.unbindTexture()};let $d=D.createFramebuffer(),Jd=D.createFramebuffer();this.copyTextureToTexture=function(M,U,H=null,k=null,B=0,Q=null){Q===null&&(B!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=B,B=0):Q=0);let ie,he,de,De,Ce,ve,Ze,je,CA,yA=M.isCompressedTexture?M.mipmaps[Q]:M.image;if(H!==null)ie=H.max.x-H.min.x,he=H.max.y-H.min.y,de=H.isBox3?H.max.z-H.min.z:1,De=H.min.x,Ce=H.min.y,ve=H.isBox3?H.min.z:0;else{let vt=Math.pow(2,-B);ie=Math.floor(yA.width*vt),he=Math.floor(yA.height*vt),M.isDataArrayTexture?de=yA.depth:M.isData3DTexture?de=Math.floor(yA.depth*vt):de=1,De=0,Ce=0,ve=0}k!==null?(Ze=k.x,je=k.y,CA=k.z):(Ze=0,je=0,CA=0);let $e=Fe.convert(U.format),ye=Fe.convert(U.type),kA;U.isData3DTexture?(b.setTexture3D(U,0),kA=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(b.setTexture2DArray(U,0),kA=D.TEXTURE_2D_ARRAY):(b.setTexture2D(U,0),kA=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let Qe=D.getParameter(D.UNPACK_ROW_LENGTH),Ut=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ii=D.getParameter(D.UNPACK_SKIP_PIXELS),at=D.getParameter(D.UNPACK_SKIP_ROWS),Ds=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,yA.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yA.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,De),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ce),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ve);let uA=M.isDataArrayTexture||M.isData3DTexture,_t=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let vt=ge.get(M),QA=ge.get(U),tt=ge.get(vt.__renderTarget),dc=ge.get(QA.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,tt.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,dc.__webglFramebuffer);for(let ei=0;ei<de;ei++)uA&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.get(M).__webglTexture,B,ve+ei),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.get(U).__webglTexture,Q,CA+ei)),D.blitFramebuffer(De,Ce,ie,he,Ze,je,ie,he,D.DEPTH_BUFFER_BIT,D.NEAREST);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||ge.has(M)){let vt=ge.get(M),QA=ge.get(U);_e.bindFramebuffer(D.READ_FRAMEBUFFER,$d),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Jd);for(let tt=0;tt<de;tt++)uA?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,B,ve+tt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,B),_t?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,QA.__webglTexture,Q,CA+tt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,QA.__webglTexture,Q),B!==0?D.blitFramebuffer(De,Ce,ie,he,Ze,je,ie,he,D.COLOR_BUFFER_BIT,D.NEAREST):_t?D.copyTexSubImage3D(kA,Q,Ze,je,CA+tt,De,Ce,ie,he):D.copyTexSubImage2D(kA,Q,Ze,je,De,Ce,ie,he);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _t?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(kA,Q,Ze,je,CA,ie,he,de,$e,ye,yA.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(kA,Q,Ze,je,CA,ie,he,de,$e,yA.data):D.texSubImage3D(kA,Q,Ze,je,CA,ie,he,de,$e,ye,yA):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Q,Ze,je,ie,he,$e,ye,yA.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Q,Ze,je,yA.width,yA.height,$e,yA.data):D.texSubImage2D(D.TEXTURE_2D,Q,Ze,je,ie,he,$e,ye,yA);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ut),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ii),D.pixelStorei(D.UNPACK_SKIP_ROWS,at),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ds),Q===0&&U.generateMipmaps&&D.generateMipmap(kA),_e.unbindTexture()},this.copyTextureToTexture3D=function(M,U,H=null,k=null,B=0){return Br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,H,k,B)},this.initRenderTarget=function(M){ge.get(M).__webglFramebuffer===void 0&&b.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),_e.unbindTexture()},this.resetState=function(){T=0,P=0,I=null,_e.reset(),cA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let A=this.getContext();A.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),A.unpackColorSpace=Ve._getUnpackColorSpace()}};var tn={x:-6.1,y:-9.6,cell:.025,w:400,h:1148,radius:.154,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////4AAAAAAAAAAAAAPgAAAAAAAA/+AAAAAAAAAAAAAAAAAAAAD////////////////////gAAAAAAAAAAAAAfgAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAP///////////////////+AAAAAAAAAAAAAB/wAAAAAAAP/AAAAAAAAAAAAAAAAAAAAA/////////////////4H/4AAAAAAAAAAAAAH/AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAD////////////////+AH/gAAAAAAAAAAAAAf8AAAAAAAB/wAAAAAAAAAAAAAAAAAAAAP////////////////wAP+AAAAAAAAAAAAAB/wAAAAAAAH/AAAAAAAAAAAAAAAAAAAAA/////////////////AAP4AAAAAAAAAAAAAH/AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAD////////////////4AAfgAAAAAAAAAAAAA/8AAAAAAAB/4AAAAAAAAAAAAAAAAAAAAP////////////////gAAeAAAAAAAAAAAAAD/wAAAAAAAH/gAAAAAAAAAAAAAAAAAAAA////////////////8AAA4AAAAAAAAAAAAAf/AAAAAAAAf/AAAAAAAAAAAAAAAAAAAAD////////////////wAABgAAAAAAAAAAAAH/8AAAAAAAB//AAAAAAAAAAAAAAAAAAAAP///////////////+AAAAAAAAAAAAACAAD//wAAAAAAAH//gAAAAAAAAAAAAAAAAAAA////////////////wAAAAAAAAAAAAAMAAf//AAAAAAAAf/+AAAAAAAAAAAAAAAAAAAD///////////////+AAAAAAAAAAAAAA4AD//8AAAAAAAB//8AAAAAAAAAAAAAAAAAAAP///////////////4AAAAAAAAAAAAAD4A///wAAAAAAAP//wAAAAAAAAAAAAAAAAAAA////////////////AAAAAAAAAAAAAAP////+AAAAAAAA///AAAAAAAAAAAAAAAAAAAD///////////////4AAAAAAAAAAAAAA/////4AAAAAAAD//8AAAAAAAAAAAAAAAAAAAP///////////////gAAAAAAAAAAAAAD/////gAAAAAAAP//wAAAAAAAAAAAAAAAAAAA///////////////8AAAAAAAAAAAAAAP////+AAAAAAAA///AAAAAAAAAAAAAAAAAAAD///////////////gAAAAAAAAAAAAAA/////4AAAAAAAD//8AAAAAAAAAAAAAAAAAAAP//////////////+AAAAAAAAAAAAAAD/////gAAAAAAAP//wAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP////+AAAAAAAB///gAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAA//4AAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////gAAAAAAAAAAAAAA/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////+AAAABAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////8AAAAGAAAAAAAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////4AAAA+AAAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////wAAAH/////gAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////wAAA/////+AAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////gAAD/////4AAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////gAAf/////gAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////AAD//////AAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////AAf/////8AAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////+AD//////4AAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////+A///////4AAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////wAAA/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////////AAAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////8AAAf/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////wAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////////AAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////8AAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////4AAAAAAAf/////wAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////+AAAAAAAAD////8AAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAAAAAAAD////AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////wAAAAAAAAAAAAAAH///4AAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAAAAAf///gAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////+AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///gAAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP//+AAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAB///4AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAH///gAAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAf//+AAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAB///4AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAP///wAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////4AAAAAAAAAAAAAAAA////AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAH///+AAAH//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////gAAAAAAAAAAAAAAAA////+AAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAPwP/////gD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAA////////g/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///+AAAAAAAAAAAAAAD//////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAP/////////////+AAAAAAB///wAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAA//////////////4AAAAAAH///AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD//////////////gAAAAAAf//4AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////8AAAAAAD+AAAAAAB///gAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA//////AAAAAAAD4AAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////4AAAAAAAHgAAAAAAf//4AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////gAAAAAAAeAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//gAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD///+AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//gAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAAAAAA/8AAAMAAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAD/AAAAAAAAAAAABgAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAIAAAAAAAAAAAAAGAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAD///+AAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAP////gAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAB/////4AAAAAAAAAAAAAAAAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAH/////+AAAAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAB///////wAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAH///////AAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAB///////wAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAH///////AAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAD///////wAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAP///////AAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAB///////4AAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAf///////gAAAAAAAAAAAAAAAAAAP///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA///8AAAAAAAfgAAAAAAAAAAAAAAAAAAAAP/////////////4AAAAAAAAAAAAAAAAAAD///wAAAAAH/+AAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA///8AAAAAB//gAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAD///wAAAAAH/+AAAAAAAAAAAAAAAAAAAAA//////////////AAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD/////////////8AAAAAAAAAAAAAAAAAAA///8AAAAAB//gAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAD///4AAAAAD/+AAAAAAAAAAAAAAAAAAAAA//////////////AAAAAAAAAAAAAAAAAAAP///gAAAAAP/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA////AAAAAA//gAAAAAAAAAAAAAAAAAAAAP/////////////4AAAAAAAAAAAAAAAAAAD///8AAAAAD/+AAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAAAAP///4AAAAAP/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA////AAAAAB//gAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAD///8AAAAAH/+AAAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAAAAAP///gAAAAAP/4AAAAAAAAAAAAAAAAAAAAD///////////AAAAAAAAAAAAAAAAAAAAAA///+AAAAAA//gAAAAAAAAAAAAAAAAAAAAP//////////4AAAAAAAAAAAAAAAAAAAAAD///wAAAAAD/+AAAAAAAAAAAAAAAAAAAAA///////////gAAAAAAAAAAAAAAAAAAAAAP///AAAAAAP/4AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAA//gAAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAD/+AAAAAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAA//wAAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAD//AAAAAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAAP/+AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///+AAAAAA//+AAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///4AAAAAD/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAAP/////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA////AAAAAB/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///+AAAAAH/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA////AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///4AAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///gAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAD/////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///+AAAAAAD////8AAAAAAAAAAAAAAAAAf//////////wAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAH////wAAAAAAAAAAAAAAAAB///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAP////AAAAAAAAAAAAAAAAAP//////////8AAAAAAAAAAAAAAAAAAAAAA////gAAAAAA////+AAAAAAAAAAAAAAAAA///////////wAAAAAAAAAAAAAAAAAAAAAD////AAAAAAB////4AAAAAAAAAAAAAAAAD///////////AAAAAAAAAAAAAAAAAAAAAAP////AAAAAAH////wAAAAAAAAAAAAAAAAP//////////8AAAAAAAAAAAAAAAAAAAAAA/////AAAAAAf////wAAAAAAAAAAAAAAAA//////////wAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAB///////gAAAAAAAAAAAAAD/////////8AAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAD//////+AAAAAAAAAAAAAAP/////////gAAAAAAAAAAAAAAAAAAAAAAA/////8AAAAAH//////4AAAAAAAAAAAAAA/////////+AAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAAf//////wAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAA///////AAAAAAAAAAAAAAP/////////AAAAAAAAAAAAAAAAAAAAAAAA/////8AAAAAD//////+AAAAAAAAAAAAAB/////////8AAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAAP//////+AAAAAAAAAAAAAH/////////wAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAA////////8AAAAwAAAAAAA//////////AAAAAAAAAAAAAAAAAAAAAAAA/////+AAAAAD////////8AAAPwAAAAAAP/////////8AAAAAAAAAAAAAAAAAAAAAAAD/////4AAAAAP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAA///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAD//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAA//////////////////AAAP/////////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAH////////////////wAAAAAP///////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAf///////////////8AAAAAAP///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAD/g/+D/////g/+D//gAAAAAAf///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAP4A/gD////4A/gD/8AAAAAAA///////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////8AAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////+AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////4AAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////+AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////4AAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////8AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////wAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////gAAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////4AAAAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////+AAAAAAAAAAAAAAAAAAAAAAAAH/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////4AAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAB/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAH/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAAAf///8AAAAAAAAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAIAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAABgAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAOAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAAYAB4AAAAAAAAAAAAAAAAAAAAAf///////gAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AABwAfgAAAAAAAAAAAAAAAAAAAAB///////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAHwf+AAAAAAAAAAAAAAAAAAAAAP///////4AAAAAAAAAAAAAAAAAAAAAAAAAAB//+AAAf//4AAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAH//4AAB///gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAP//+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA///AAA///4AAAAAAAAAAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAH///gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AB///+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAA/gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////wAAAAAAH+AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////AAAAAAAf4AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////+AAAAAAD/gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////+AAAAAA/+AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////4AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////8AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////4AAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////wAAAAADAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////wAAAAA8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAB///4AH///////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAH///////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAH////////////////8AAB//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAB////////////////wAAH//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAB///////////////+AAAP/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAAD///////////////4AAA//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAf/+AAAAAAP///////////////gAAD//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAf//////////////+AAAP/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAAB///////////////4AAA//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA//+AAAAAAH///////////////gAAD//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//4AAAAAAP//////////////+AAAP//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAf//////////////8AAB//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAA///////////////wAAH//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAD///////////////gAA///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAH///////////////gAP/////////////AAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf//////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB///////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB///////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH///////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////4AD/////////////+AAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAH//////////4AAAAAAD/////////////4AAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAf/////////+AAAAAAAH/////////////gAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAB//////////wAAAAAAAf////////////+AAAAAAAAAAAAAAAAAAAAAAAH///AAAAAAAH/////////+AAAAAAAA/////////////4AAAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAf/////////4AAAAAAAD/////////////gAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAB//////////AAAAAAAAP////////////+AAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAH/////////8AAAAAAAA/////gAPAAAAB4AAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAf/////////wAAAAAAAD////4AAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB//////////AAAAAAAAH///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH/////////8AAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf/////////wAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB//////////AAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH/////////4AAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf/////////gAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAB/////////+AAAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAH/////////4AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAf/////////gAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAB/////////+AAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///AAAAAAAH/////////4AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAf/////////gAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAABgf///gAAAAAAB/////////+AAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAH/////////8AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAf//////4AAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAB//////+AAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAH/////AAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/BB/4AAAAAAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////4AAf///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////AAP///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////8AA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////8AAAH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////wAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAYAAB/////AAAAf//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///gAAH////8AAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAf////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///4AAB/////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAH////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////AAA/////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///8AAD/////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////4AAf////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////4AH/////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAAH//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAB////gfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAA///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////8AAD//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAP//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////AAA//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////8AAD/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/4AAAAH//////////////wAAP/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAf//////////////AAA/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAB//////////////8AAD/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//4AAAAH//////////////wAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAf//////////////AAA/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAD//////////////8AAB/////gAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAP/////wAAAAP//////4AH/////wAAD////+AAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAA//////AAAAA//////+AAH/////AAAP////4AAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAD/////8AAAAD//////wAAP////8AAAf////wAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAH/////wAAAAP//////AAA/////wAAB/////AAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAf/////AAAAB//////4AAB/////AAAD////+AAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAB/////8AAAAH//////gAAH////8AAAP////+AAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAH/////4AAAAf/////+AAAf////wAAA//////AAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAf/////gAAAB//////4AAB/////AAAB/////4AAAAAAAAAAAAAAAAAAAAAAGAAAAAAAB//////AAAAP//////gAAH////8AAAHgf///gAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAH//////AAAA//////+AAAf////wAAAYAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////8AAH//////4AAB/////AAABAA///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////AA///////wAAP////8AAAAAD///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////4P///////AAA/////wAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////8AAD/////AAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////wAAP////8AAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////AAA/////wAAAAAAH//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////8AAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////wAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////AAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////wAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////+AAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////4AAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////8AAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////wAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////wAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////AAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAB/////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAf/////////////////wAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAD//////////////////AAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAA//////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAP//////////////////wAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAB///////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAf//////////////////8AAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAD///////////////////wAAAAAA/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AA////////////////////AAAAAAD///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AH///////////////////8AAAAAAP///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wB////////////////////wAAAAAA/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAD/wf//////wAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8AAAAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////gAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////8AAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////wAAAAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAABwAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAHAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAMAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAwAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAADAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAMAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAwAAP/////gAf+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAHAAA/////4AAf4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAcAAD/////AAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAH////////gAAAAAAAAAAAAAAAABwAAP////8AAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAf///////+AAAAAAAAAAAAAAAAAHAAA/////gAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAcAAD////+AAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAABwAAP////4AAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAHAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAcAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAABAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////+AAAAAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////4AAAAAAAAAAAAAAAAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////8AAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///4AAAHAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAfwAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAB/gAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAH/gf/+D/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAA////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAD////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAf///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAH////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAD//////////AAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////gAAP/////////8AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////8AAD////+AAA//////////wAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////wAAP////4AAB//////////AAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////gAAH/////////+AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////8AAD////+AAAf/////////4AAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////wAAP////4AAB//////////wAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////gAAH//////////AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////8AAD////+AAAf/////////+AAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////4AAB//////////8AAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////+AAAf////wAAP//////////4AAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////4AAB/////AAA///////////wAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////+AAH///////////gAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////+AAAf////+AB////////////gAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////4AAB////////////////////4AAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////////////////////4AAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////////////////////wAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////8AAD/////////////////////wAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP////4AAf////////////////////4AAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA/////4AH////////////////////8AAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD///////////////////////////+AAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP///////////////////////////gAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA///////////////////////////wAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD//////////////////////////8AAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP//////////////////////////AAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA//////////////////////////wAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP/////////////gAf///////+AAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////4AAf///////wAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/////////////AAA///////+AAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////8AAD///////4AAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////gAAH///////AAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////////////+AAAf//////4AAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////4AAB///////AAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////4AH/////gAAH//////8AAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////+AAH////+AAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////wAAP////4AAB//////+AAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////gAAH//////wAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/AAAAAAB////+AAA///////AAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAPwAAAAAAH////4AAD//////4AAAAAAAAAAAAAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAB+AAAAAAAf////gAAP//////gAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAAAAAAAAAAAAH4AAAAAAB////+AAA//////8AAAAAAAAAAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAA/AAAAAAAH////4AAD/+AD//wAAAAAAAAAAAAAAAAAAAAAAAAAP/4AAAAAAAAAAAAAAH8AAAAAAAf////gAAPwAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAA//4AAAAAAAAAAAAAB/wAAAAAAB////+AAA4AAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAD////gAAAAAAB//////AAAAAAAH////4AAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP/////8AAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAA//////wAAAAAAB////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAD//////AAAAAAAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAH/////8AAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAAf/////wAAAAAAB////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAB//////AAAAAAAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAH/////8AAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAAf/////wAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////AAAAAAAB//////AAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///8AAAAAAAH/////8AAAAAAAf////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////wAAAAAAA//////wAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////AAAAAAAD////+AAAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP////gAAAAAAAAf////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAA////8AAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAD////wAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP///+AAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAA////4AAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAH////gAAAAAAAAH///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////AAAAAAAf///+AAAAAAAAAP///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAD////4AAAAAAAAAf//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////+AAAAAA/////AAAAAAAAAB///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////B/////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAB///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////4AAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////gAAAAAAAAH///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////AAAAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////AAAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////4AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////8AAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////wAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4DAMAwDgGAcB////////AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAB///////8AAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAB///////wAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAD///////AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAH//////8AAAAAAA////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAf//////wAAAAAAD////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAA///////AAAAAAAP////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAD//////8AAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAP//////4AAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAA///////gAAAAAAP/////8AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAD///////AAAAAAAf///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAP///////AAAAAAA///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAA///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAB///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAH//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////8AAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////AAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////gAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////AAAAAAAAAAAAAAD///Af//+AB//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP////////gf/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////AAAAAAAAAAAAAAD////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////AAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////+AAAAAAAAAAAAAAD////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOA////4AAAAAAAAAAAAAAP////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///wAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///4AAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAH/////AAAAAAAAAD/////wAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAf/////////////A//////wAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAB/////////////////////8AAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAH//////////////////////wAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAf//////////////////////8AAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAB///////////////////////+AAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAf////////////////////////AAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAB////////////////////////8AAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////AAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////8AAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////AAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////8AAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////AAAAAAAAAD///B////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////8AAAAAAAAAAHwAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////wAAAAAAAAAAEAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////AAAAAAAAAAAAAAAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////wAAAAAAAAAAAAAAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////+AAAAAAAAAAAAAAAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////4AAAAAAAAAAAAAAAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAAAAAAAAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAAAAAAAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAAAAAAAAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////gAAAAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////+AAAAAAAAAAAAAAAAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////8AAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD////A//////////8AAAAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///wA///////////wAAAAAAAAAAAAAAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////wAAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAAAAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgf//8B///wP//+B//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////8AAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////8AAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////+Af//////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////AAAAAf/8EAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////+AAAAH///8AQAAAAAAAAAAAAAAAAAAAB///////////////////////////////////8AAAAf/////AAAAAAAAAAAAAAAAAAAAH///////////////////////////////////wAAAA/////8AAAAAAAAAAAAAAAAAAAAf////////////////////////////////AD/gAAAB/////wAAAAAAAAAAAAAAAAAAAB////////////////////////////////wAD/AAAAD/////AAAAAAAAAAAAAAAAAAAAH///////////////////////////////+AAH+AAAAH////8AAAAAAAAAAAAAAAAAAAAf///////////////////////////////AAAP8AAAAP////wAAAAAAAAAAAAAAAAAAAB///////////////////////////////gAAAP4AAAAf////AAAAAAAAAAAAAAAAAAAAH//////////////////////////////4AAAAfwAAAAf///8AAAAAAAAAAAAAAAAAAAAf/////////////////////////////+AAAAB/gAAAAf///wAAAAAAAAAAAAAAAAAAAB//////////////////////////////wAAAAD/AAAAA////gAAAAAAAAAAAAAAAAAAAH//////////////////////////////AAAAAH/AAAAB///+AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAf/wAAAD///8AAAAAAAAAAAAAAAAAAAB//////////////////////////////gAAAAA//gAAAH///wAAAAAAAAAAAAAAAAAAAH/////////////////////////////+AAAAAD//gAAAH///AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAP//AAAAH//8AAAAAAAAAAAAAAAAAAAB//////////////////////////////gAAAAA//8AAAAP//wAAAAAAAAAAAAAAAAAAAH/////////////////////////////+AAAAAD//4AAAAf//AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAP//gAAAB//8AAAAAAAAAAAAAAAAAAAB//////////////////////////////wAAAAA///AAAAD//wAAAAAAAAAAAAAAAAAAAH//////////////////////////////AAAAAD//+AAAAH//AAAAAAAAAAAAAAAAAAAAf/////////////////////////////8AAAAAP//+AAAAf/+AAAAAAAAAAAAAAAAAAAB//////////////////////////////4AAAAA////AAAA//4AAAAAAAAAAAAAAAAAAAH//////////////////////////////gAAAAD///+AAAD//wAAAAAAAAAAAAAAAAAAAf//////////////////////////////AAAAAP///+AAAH//AAAAAAAAAAAAAAAAAAAB//////////////////////////////8AAAAA////8AAAP/+AAAAAAAAAAAAAAAAAAAH//////////////////////////////wAAAAD////4AAAf/8AAAAAAAAAAAAAAAAAAAf//////////////////////////////gAAAAP////wAAA//8AAAAAAAAAAAAAAAAAAAAf////////////////////////////+AAAAB/////gAAB//8AAAAAAAAAAAAAAAAAAAAf////////////////////////////4AAAAH/////AAAD//4AAAAAAAAAAAAAAAAAAAA/////////////////////////////wAAAA/////+AAAH//AAAAAAAAAAAAAAAAAAAAB/////////////////////////////AAAAP/////8AAAP/4AAAAAAAAAAAAAAAAAAAAH////////////////////////////8AAAD//////4AAA//gAAAAAAAAAAAAAAAAAAAAP////////////////////////////4AAA///////4AAB/8AAAAAAAAAAAAAAAAAAAAAf////////////////////////////gAA////////wAAH/wAAAAAAAAAAAAAAAAAAAAA/////////////////////////////AAf////////wAAf+AAAAAAAAAAAAAAAAAAAAAB/////////////////////////////AP/////////gAB/4AAAAAAAAAAAAAAAAAAAAAD////////////////////////////////////////AAH/gAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////+AA/+AAAAAAAAAAAAAAAAAAAAAAf///////////////////////////////////////+AD/4AAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////8Af/gAAAAAAAAAAAAAAAAAAAAAB////////////////////////////////////////8H/+AAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAA///////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////8A////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////AA///////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA///////////////////4AB///////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////gAAf//////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////8AAAf/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAB///////////////////wAAAP//wP/////////////gAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////AAAAP/8AP///////8D///+AAAAAAAAAAAAAAAAAAAAAAAAD///////////////////4AAAAf/gAf///////AD///4AAAAAAAAAAAAAAAAAAAAAAAD////////////////////gAAAA/4AB///////4AD///gAAAAAAAAAAAAAAAAAAAAAAB////////////////////+AAAAD/AAD///////gAH//+AAAAAAAAAAAAAAAAAAAAAAAP////////////////////wAAAAH8AAH//////8AAP//4AAAAAAAAAAAAAAAAAAAAAAB/////////////////////AAAAAfgAAP//////wAAf//gAAAAAAAAAAAAAAAAAAAAAAP////////////////////4AAAAB+AAA///////AAB//+AAAAAAAAAAAAAAAAAAAAAAD/////////////////////gAAAAHgAAB////AB8AAD//8AAAAAAAAAAAAAAAAAAAAAAf////////////////////+AAAAAYAAAH///wABwAAD//wAAAAAAAAAAAAAAAAAAAAAD/////////////////////4AAAAAAAAAf//+AADAAAH/wAAAAAAAAAAAAAAAAAAAAAAf/////////////////////gAAAAAAAAA///wAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAH//////////////////////AAAAAAAAAD//+AAAAAAAeAAAAAAAAAAAAAAAAAAAAAAA//////////////////////8AAAAAAAAAP//wAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAH//////////////////////4AAAAAAAAA///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////wAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////gAAAAAAAAH//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////+AAAAAAAAAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////4AAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////gAAAAAAAAH//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////////+AAAAAAAAAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////4AAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////wAAAAAAAAP//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////AAAAAAAAA//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////+AAAAEAAAH//4AAAAAAAAAAAAEAAAAAAAAAAAAAAAAf////////////////////////+AAAAYAAAf//wAAAAAAAAAAAAQAAAAAAAAAAAAAAAB//////////////////////////gAADgAAD///AAAAAAAAAAAADAAAAAAAAAAAAAAAAAH/////////////////////////AAAOAAAP//+AAAAAAAAAAAA8AAAAAAAAAAAAAAAAAH////////////////////////8AAB4AAB///8AAAAAAAAAAA/wAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA//wA////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAAD//wP////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAB////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAD////////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAH/////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAH/////////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAA//////////////AAAP///////////4D//////////8AAAAAAAAAAAAAAAAAAAAAAAAH/////////////8AAA///////////+AD//////////wAAAAAAAAAAAAAAAAAAAAAAAA//////////////wAAD///////////wAH//////////AAAAAAAAAAAAAAAAAAAAAAAAH//////////////AAAP//////////8AAP/////////8AAAAAAAAAAAAAAAAAAAAAAAA//////////////8AAA///////////gAAf/////////wAAAAAAAAAAAAAAAAAAAAAAAP//////////////wAAD//////////+AAA//////////AAAAAAAAAAAAAAAAAAAAAAAB///////////////AAAP//////////wAAD/////////8AAAAAAAAAAAAAAAAAAAAAAAH//////////////8AAA///////////AAAH/////////wAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAD//////////8AAAP/////////AAAAAAAAAAAAAAAAAAAAAAAP///////////////AAAP//////////wAAAf////////8AAAAAAAAAAAAAAAAAAAAAAB///////////////8AAA///////////AAAB/////////wAAAAAAAAAAAAAAAAAAAAAAH///////////////wAAD//////////+AAAD/////////AAAAAAAAAAAAAAAAAAAAAAA////////////////AAAP//////////4AAAP////////8AAAAAAAAAAAAAAAAAAAAAAP///////////////8AAA///////////gAAA/////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////+AAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////4AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////wAAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////AAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////8AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////wAAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////gAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////+AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////4AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////wAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////+AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////4AAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////wAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////+AAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////4AAP////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////wAA/////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD////////////AAH/////4H//AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////+AB/////+AH/8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////+Af/////wAP/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////////////+AAf/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////////////wAA/8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////////////+AAD/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////////////gAAH/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////////////8AAAf8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////////////gAAA/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////8AAAD/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////////////gAAAP8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////+AAAA/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////wAAAD/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////+AAAAP+AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////wAAAB/4AAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////AAAAH/wAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////4AAAA//wAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////AAAAD//+AAAAAAAAAAAAAAAAAAAB/////////////////wAAD/////////////////8AAAAf//4AAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////gAAAB///gAAAAAAAAAAAAAAAAAAAf////////////////8AAA/////////////////+AAAAH//+AAAAAAAAAAAAAAAAAAAB/////////////////wAAH/////////////////4AAAA///4AAAAAAAAAAAAAAAAAAAH/////////////////AAAf/////////////////gAAAD///gAAAAAAAAAAAAAAAAAAAf////////////////+AAD/////////////////+AAAAf//+AAAAAAAAAAAAAAAAAAAB/////////////////4AAP/////////////////4AAAD///4AAAAAAAAAAAAAAAAAAAH/////////////////wAB//////////////////wAAAf///gAAAAAAAAAAAAAAAAAAAf/////////////////wAf//////////////////AAAD///+AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////+AAA////4AAAAAAAAAAAAAAAAAAAH//////////////////////////////////////4AAP////AAAAAAAAAAAAAAAAAAAAf//////////////////////////////////////wAD////8AAAAAAAAAAAAAAAAAAAB///////////////////////////////////////wA/////wAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////wP/////AAAAAAAAAAAAAAAAAAAAf/////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf/////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf//////4A/////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////4AAf////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH/////+AAAf////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf/////gAAAf///////////////////////////////////8AAAAAAAAAAAAAAAAAAAB/////4AAAA////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH/////AAAAB////////////////////////////////////gAAAAAAAAAAAAAAAAAAAfgf//8AAAAD///////////////////////////////////+AAAAAAAAAAAAAAAAAAAB4Af//gAAAAP///////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAA//+AAAAAf///////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAD//4AAAAB///////wAf//////////////////////////4AAAAAAAAAAAAAAAAAAAAAH//AAAAAD//////8AAf///////////////////////////AAAAAAAAAAAAAAAAAAAAAf/8AAAAAP//////gAA///////////////////////////+AEAAAAAAAAAAAAAAAAAAB//gAAAAAf/////+AAD///////////////////////////+AQAAAAAAAAAAAAAAAAAAH/+AAAAAB//////wAAH//////////////////////////wAAAAAAAAAAAAAAAAAAAAAf/4AAAAAH//////AAAf/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAf/gAAAAAf/////8AAA//////////////////////////AAAAAAAAAAAAAAAAAAAAAAAf+AAAAAB//////wAAD/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAf4AAAAAH//////AAAP/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAf/////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAD//////AAAP////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAP/////8AAA/////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAA//////wAAD/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAD//////AAAP////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAP/////8AAA/////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAD//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAP/////8AAA/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAP+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAA/4AAAAAD//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAP/////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAf+AAAAAB//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAH//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAP/wAAAAA//////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAD//AAAAAP//+A//wAAD/+Af/////////////////////gAAAAAAAAAAAAAAAAAAAAAA//+AA//////gA//AAAP/gAf/////////////////////AAAAAAAAAAAAAAAAAAAAAAP//+B//////8AB/8AAA/8AAf////////////////////8AAAAAAAAAAAAAAAAAAAAAB///////////wAA/wAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAP//////////+AAA/AAAAAAAD/////////////////////AAAAAAAAAAAAAAAAAAAAAB///////////4AAA8AAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAAAP///////////gAAAwAAAAAAAf////////////////////gAAAAAAAAAAAAAAAAAAAGD///////////+AAABAAAAAAAB////////////////////+AAAAAAAAAAAAAAAAAAAAf////////////wAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAB/////////////AAAAAAAAAAAAf////////////////////gAAAAAAAAAAAAAAAAAAAH////////////4AAAAAAAAAAAB////////////////////+AAAAAAAAAAAAAAAAAAAAf////////////gAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAAAAf////////////////////wAAAAAAAAAAAAAAAAAAAH////////////wAAAAAAAAAAAB/////////////////////AAAAAAAAAAAAAAAAAAAAeA///////////AAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAABgA//////////4AAAAAAAAAAAA/////////////////////gAAAAAAAAAAAAAAAAAAAEAB//////////gAAAAAAAAAAAD////////////////////+AAAAAAAAAAAAAAAAAAAAQAH/////////8AAAAAAAAAAAAP////////////////////4AAAAAAAAAAAAAAAAAAAAAAP/////////wAAAAAAAAAAAA/////////////////////gAAAAAAAAAAAAAAAAAAAAAAf////////+AAAAAAAAAAAAD////////////////////+AAAAAAAAAAAAAAAAAAAAAAAf////////4AAAAAAAAAAAAP////////////////////8AAAAAAAAAAAAAAAAAAAAAAA/////////AAAAAAAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAAB////////4AAAAAAAAAAAAH/////////////////////gAAAAAAAAAAAAAAAAAAAAAAD////////AAAAAAAAAAAAAf////////////////////8AAAAAAAAAAAAAAAAAAAAAAAH///////8AAAAAAAAAAAAB/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAAAAAAAH////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAf////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAf//////4AAAAAAAAAAAAB/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAH////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAD/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAB//////wAAAAAAAAAAAAP////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAH//////AAAAAAAAAAAAA/////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAAD/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAAAAAP/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAD///////AAAAAAAAAAAAwP////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAQAAAAAAAAP////////////////////gAAAAAAAAAAAAAAAAAAAAAAAA////////gAAHAAAAAAAAAf////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD////////gAA8AAAAAAAAB/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAf////////gAPwAAAAAAAAD////////////////////8AAAAAAAAAAAAAAAAAAAAAAAB////////////AAAAAAAAAP////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAAAAAAAA/////////////////////AAAAAAAAAAAAAAAAAAAAAAAD////////////wAAAAAAAAB////////////////////8AAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAAAAAAH////////////////////wAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAf////////////////////AAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="};var Gt=[["Three-bed room",-.04,7.31,1.19,9.41,-.26,[[-.62,6.96,3.1,10.18]]],["Hallway",.01,.58,0,5.2,-.11,[[-.62,0,.62,6.96]]],["Entrance hall",-.25,-.87,1.82,-1.15,-.12,[[-.62,-2.54,1.86,0]]],["Living room",.57,-2.97,.82,-7.4,-.19,[[-3.98,-6.48,2.68,-2.54],[-.87,-8.16,2.68,-6.48]]],["Computer room",-.977,2.383,-3.86,3.104,-.21,[[-5.15,1.34,-.62,4.79]]],["Mint room",-1.017,5.991,-3.487,7.019,-.21,[[-4.95,4.79,-.62,8.52]]],["Pink bathroom",.93,5.72,2.86,5.76,-.35,[[.62,4.54,3.24,6.96]]],["Utility room",.05,3.56,1.81,3.64,-.28,[[.62,3.04,1.945,4.54]]],["Washroom",.853,1.124,1.82,1.145,-.48,[[.62,.36,2.14,1.86]]],["Drying area",-1.661,9.527,-2.441,8.911,-.17,[[-4.95,8.52,-.62,9.91]]],["Terrace",-3.2,10.45,-2.6,16.5,-.12,[[-4.95,9.91,-1.81,17.98],[-1.81,9.91,-.62,10.18]]],["Storage",-1.42,15.55,2.53,15.54,-.2,[[-1.81,13.36,3.1,17.98]]],["Small WC",1.295,2.19,1.291,2.976,-1.03,[[.62,1.86,2.14,3.04]]],["Dining area",-2.853,-3.607,-2.15,-5.97,-.31,[[-3.98,-6.48,-1.25,-2.54]]],["Computer desk",-3.223,3.126,-4.112,1.664,-.36,null],["Kitchen",-1.02,-.695,-3.58,-.146,-.206,[[-3.98,-2.54,-.62,1.34]]],["Enclosed balcony",-4.573,-1.847,-4.731,.941,-.179,[[-5.37,-2.54,-3.98,1.34]]],["Outer balcony",-4.75,-2.95,-4.8,-8.5,-.16,[[-5.37,-6.48,-3.98,-2.54]]],["Balcony corner",-5,-7.76,-1.75,-6.86,-.14,[[-5.37,-8.16,-.87,-6.48]]],["Refrigerator",-1.799,-.095,-2.139,-2.229,-.226,null],["Sink and cooker",-2.105,-1.172,-2.03,1.31,-.187,null],["Plant terrace",-2.246,11.74,2.24,11.74,-.13,[[-1.81,10.18,3.1,13.36]]]],j_=[0,1,2,18,17,13,3,4,5,6,7,8,9,11,21,10,12,15,16];function kl(n,e){for(let A of j_)for(let[t,i,s,r]of Gt[A][6])if(n>=t&&n<=s&&e>=i&&e<=r)return A;return 1}var Ct=[["Living doors",1.423,-2.54,-.67,0,89,!0],["Living doors",.057,-2.54,.67,0,-89,!1],["Hall door",-.433,0,.87,0,90,!0],["Washbasin",.62,.617,0,.786,-89,!0],["Tiled WC",.892,1.86,.718,0,88,!0],["Utility",.541,3.162,0,.796,157,!0],["Pink bath",.699,5.182,0,.796,-126,!0],["Computer bedroom",-.62,1.752,0,.816,89,!0],["Mint bedroom",-.62,5.352,0,.816,88,!0],["End bedroom",-.468,6.96,.796,0,88,!0],["Drying area access",-1.507,8.52,-.846,0,84,!0],["Terrace access",-1.187,9.91,-.806,0,94,!1],["Storage access",-1.81,16.073,0,-.806,89,!1],["Kitchen balcony",-3.98,-1.977,0,.844,-93,!0],["Outside balcony",-5.118,-2.54,.824,0,-90,!1],["Living balcony",-1.961,-6.48,.864,0,88,!1],["Laundry shutter",-2.353,8.632,.846,0,96,!0]].map(([n,e,A,t,i,s,r])=>({label:n,x:e,y:A,dx:t,dy:i,angle:s*Math.PI/180,init:+r,on:r,t:+r})),Q_=Uint8Array.from(atob(tn.bits),n=>n.charCodeAt(0)),ev=Math.ceil(tn.w/8),Vl=tn.radius;function Av(n,e){let A=Math.floor((n-tn.x)/tn.cell),t=Math.floor((e-tn.y)/tn.cell);return A<0||t<0||A>=tn.w||t>=tn.h?!1:(Q_[t*ev+(A>>3)]>>7-(A&7)&1)===1}function Or(n,e,A,t=n.t){let i=n.angle*t,s=Math.cos(i),r=Math.sin(i),o=s*n.dx-r*n.dy,a=r*n.dx+s*n.dy,c=Math.max(0,Math.min(1,((e-n.x)*o+(A-n.y)*a)/(o*o+a*a)));return[n.x+c*o,n.y+c*a]}function nd(n,e){if(!Av(n,e))return!1;for(let A of Ct){let[t,i]=Or(A,n,e);if((n-t)**2+(e-i)**2<(Vl+.019)**2)return!1}return!0}function Gl(n,e,A){let t=Math.ceil(Math.hypot(e,A)/.035);for(let i=0;i<t;i++)nd(n.x+e/t,n.y)&&(n.x+=e/t),nd(n.x,n.y+A/t)&&(n.y+=A/t)}var tv={23:13,24:2,25:4,26:4,27:4},Wl=23,Xl=24,Ka=[10,11],nv={13:[13,Wl],2:[2,Xl],10:Ka,11:Ka},ql=n=>nv[n]??[n],id=n=>Ka.includes(n)?Ka:[n],Ss=n=>(n=n===22?1:tv[n]??n,n===13?3:n===18?17:n===21?10:n),sd=[{group:25,name:"Main screen",at:[-3.519,1.866,1.063],face:[-.259,.966],reach:.3},{group:26,name:"Code screen",at:[-4.03,1.826,1.137],face:[.257,.966],reach:.26},{group:27,name:"T3 Code screen",at:[-4.462,1.99,.988],face:[.469,.883],reach:.24}],rd=n=>25+Number(/^desk_screen_(\d)/.exec(n)?.[1]??NaN);var bA=22;var iv=.44,Yl={0:[1.24,8.4,1.45],1:[0,3.5,1.42],2:[.62,-1.27,1.4],3:[.75,-5.1,1.4],4:[-2.9,3.05,1.4],5:[-2.95,6.6,1.4],6:[1.75,5.75,1.4],7:[1.15,3.62,1.4],8:[1.3,1.1,1.4],9:[-1.5,9.25,1.55],10:[-3.2,13.5,1.5],11:[.4,15.6,1.5],12:[1.25,2.4,1.5],13:[-2.3,-4.4,1.4],15:[-2.1,-.6,1.5],16:[-4.65,-.6,1.5],17:[-4.67,-4.5,1.5],18:[-3.2,-7.3,1.5],21:[.6,11.7,1.5]},sv={3:[-3.98,-8.16,2.68,-2.54],13:[-3.98,-6.48,2.68,-2.54],10:[-4.95,9.91,-1.81,17.98],21:[-4.95,10.18,3.1,13.36],18:[-5.37,-8.16,-.87,-6.48]},rv={10:7,17:7,18:7,21:7},od={3:[13,0,-1.25,1],13:[3,0,-1.25,-1],21:[10,0,-1.81,1],10:[21,0,-1.81,-1],17:[18,1,-6.48,1],18:[17,1,-6.48,-1]},ov=`
centroid varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
attribute vec2 lightUv;attribute float lightAt;
uniform highp sampler2D cornerLight;
`,av=`
#include <begin_vertex>
vLightUv=lightUv;
{int at=int(lightAt+.5);vCorner=texelFetch(cornerLight,ivec2(at%4096,at/4096),0).rgb;}
vPlace=(modelMatrix*vec4(transformed,1.)).xyz;
`,cv=(n,e)=>`
centroid varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
uniform sampler2D flatLight;uniform sampler2D plan;uniform highp sampler2DArray probes;
uniform vec4 planAt;uniform vec3 probeAt[${bA}],boxLo[${bA}],boxHi[${bA}],probeGain[${bA}],roomMean[${bA}];
uniform vec4 border[${bA}];uniform vec2 lampsOf[${bA}];uniform float exposure;
uniform vec4 lampAt[LAMPS],lampTone[LAMPS];uniform vec3 lampAim[LAMPS];
#ifdef OWN_LIGHT
uniform vec3 ownLight;
#endif
int hereRoom=255;vec3 baked=vec3(0.);float openness=1.,lightHere=0.;
float brightness(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
int roomAt(vec3 p){
  ivec2 c=ivec2(floor((p.xz-planAt.xy)*planAt.z)),size=textureSize(plan,0);
  if(c.x<0||c.y<0||c.x>=size.x||c.y>=size.y)return 255;
  return int(texelFetch(plan,c,0).r*255.+.5);
}
vec3 probeFace(float layer,vec3 dir,float mip){
  float face=getFace(dir),extra=max(cubeUV_minMipLevel-mip,0.);
  mip=max(mip,cubeUV_minMipLevel);
  float size=exp2(mip);
  highp vec2 uv=getUV(dir,face)*(size-2.)+1.;
  if(face>2.){uv.y+=size;face-=3.;}
  uv.x+=face*size+extra*3.*cubeUV_minTileSize;
  uv.y+=4.*(${n}.-size);
  return textureLod(probes,vec3(uv/vec2(${3*n}.,${4*n}.),layer),0.).rgb;
}
vec3 probeLook(int room,vec3 dir,float rough){
  vec3 lo=boxLo[room],hi=boxHi[room],p=clamp(vPlace,lo+.02,hi-.02);
  vec3 far=max((lo-p)/dir,(hi-p)/dir);
  dir=p+dir*min(min(far.x,far.y),far.z)-probeAt[room];
  float mip=clamp(roughnessToMip(rough),cubeUV_m0,${Math.log2(n)}.);
  ${e?"return probeFace(float(room),dir,floor(mip+.5))*probeGain[room];":"float whole=floor(mip);return mix(probeFace(float(room),dir,whole),probeFace(float(room),dir,whole+1.),mip-whole)*probeGain[room];"}
}
vec3 getIBLIrradiance(const in vec3 normal){return PI*baked*exposure;}
vec3 getIBLRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness){
  if(hereRoom>=${bA}${e?"||roughness>.74":""})return vec3(0.);
  vec3 dir=normalize(mix(reflect(-viewDir,normal),normal,roughness*roughness));
  dir=inverseTransformDirection(dir,viewMatrix)+vec3(1e-5);
  vec3 seen=probeLook(hereRoom,dir,roughness);
  ${e?"":`vec4 b=border[hereRoom];
  if(b.x>=0.){
    float inside=b.w*((b.y>.5?-vPlace.z:vPlace.x)-b.z),share=.5-.5*smoothstep(0.,.9,inside);
    if(share>0.)seen=mix(seen,probeLook(int(b.x+.5),dir,roughness),share);
  }`}
  return seen*openness;
}
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
  vec3 bent=normalize(cross(cross(bitangent,viewDir),bitangent));
  return getIBLRadiance(viewDir,normalize(mix(bent,normal,pow2(pow2(1.-anisotropy*(1.-roughness))))),roughness);
}
#endif
`,lv=`
vec3 lampShine(vec3 to,float d,float r,vec3 N,vec3 V,float nv,float rough,vec3 f0,float f90){
  float a=max(rough*rough,.0025);
  vec3 R=reflect(-V,N),off=dot(to,R)*R-to,l=normalize(to+off*min(1.,r/max(1e-4,length(off))));
  float nl=dot(N,l);
  if(nl<=0.)return vec3(0.);
  vec3 h=normalize(l+V);
  float wide=min(1.,a+.5*r/d);
  return F_Schlick(f0,f90,saturate(dot(V,h)))*(PI*nl*D_GGX(a,saturate(dot(N,h)))*V_GGX_SmithCorrelated(a,nl,nv)*a*a/(wide*wide));
}
`,hv=`
#include <lights_physical_fragment>
{
  vec3 away=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
  hereRoom=roomAt(vPlace+away*.05);
  #ifdef OWN_LIGHT
  baked=ownLight;
  #else
  baked=max(vLightUv.x>0.?texture2D(flatLight,vLightUv).rgb:vCorner,vec3(0.));
  #endif
  #if GLASS!=1
  if(hereRoom<${bA})openness=mix(.12,1.,smoothstep(0.,.6,brightness(baked)/max(1e-6,brightness(roomMean[hereRoom]))));
  #endif
  lightHere=brightness(baked);
  #if GLASS>0
  baked=vec3(0.);
  #endif
}
`,uv=Be.lights_fragment_begin.replace(/#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_SPOT_LIGHTS; i \+\+ \) \{[\s\S]*?#pragma unroll_loop_end/,n=>`if(spotLights[0].color.r>0.){
`+n.replace("RE_Direct( directLight,","if(directLight.visible) RE_Direct( directLight,")+`
}`),fv=`
#include <lights_fragment_end>
if(hereRoom<${bA}){
  vec3 G=inverseTransformDirection(nonPerturbedNormal,viewMatrix),N=inverseTransformDirection(normal,viewMatrix),V=normalize(cameraPosition-vPlace);
  float nv=max(dot(N,V),.001),plain=0.,bumpy=0.;
  vec3 shine=vec3(0.);
  #ifdef USE_CLEARCOAT
  vec3 C=inverseTransformDirection(clearcoatNormal,viewMatrix),coat=vec3(0.);
  #endif
  vec2 span=lampsOf[hereRoom];
  for(int i=int(span.x+.5);i<int(span.y+.5);i++){
    vec3 to=lampAt[i].xyz-vPlace;
    float rr=dot(to,to),d=sqrt(rr),r=lampAt[i].w;
    vec3 l=to/d;
    float power=1.+(lampTone[i].w-1.)*smoothstep(-.1,.45,-l.y);
    if(dot(lampAim[i],lampAim[i])>.25)power*=4.*max(0.,-dot(lampAim[i],l));
    vec3 tone=lampTone[i].rgb*(power/(rr+r*r+.02));
    float much=brightness(tone);
    if(much<1e-5)continue;
    plain+=much*max(0.,dot(G,l));bumpy+=much*max(0.,dot(N,l));
    shine+=tone*lampShine(to,d,r,N,V,nv,material.roughness,material.specularColor,material.specularF90);
    #ifdef USE_CLEARCOAT
    coat+=tone*lampShine(to,d,r,C,V,max(dot(C,V),.001),material.clearcoatRoughness,material.clearcoatF0,material.clearcoatF90);
    #endif
  }
  float all=lightHere,clear=smoothstep(.3,.9,all/max(1e-6,plain));
  #if GLASS==1
  clear=1.;
  #endif
  float direct=min(plain,all)*clear,rest=1.15*all-direct;
  reflectedLight.indirectDiffuse*=clamp((direct*bumpy/max(1e-6,plain)+rest)/max(1e-6,direct+rest),.35,1.9);
  reflectedLight.directSpecular+=shine*clear*exposure;
  #ifdef USE_CLEARCOAT
  clearcoatSpecularDirect+=coat*clear*exposure;
  #endif
}
`,dv=`
precision highp float;precision highp int;precision highp sampler2D;
in vec3 position;in vec4 dst,org,src;in vec2 gain;
uniform vec2 size;
flat out vec4 vOrg,vSrc,vDst;flat out vec2 vGain;
void main(){
  vGain=gain;vOrg=org;vSrc=src;vDst=dst;
  gl_Position=vec4(mix(dst.xy,dst.zw,position.xy)/size*2.-1.,0.,1.);
}`,pv=`
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D store;uniform vec2 scale;flat in vec4 vOrg,vSrc,vDst;flat in vec2 vGain;out vec4 color;
void main(){
  if(vGain.x==0.){color=vec4(0.,0.,0.,1.);return;}
  vec2 t=clamp((gl_FragCoord.xy/scale-.5-vOrg.xy)/vOrg.zw,0.,1.)*(vSrc.zw-1.);
  ivec2 o=ivec2(vSrc.xy),a=ivec2(t),b=min(a+1,ivec2(vSrc.zw)-1);vec2 f=t-vec2(a);
  vec3 c=mix(mix(texelFetch(store,o+a,0).rgb,texelFetch(store,o+ivec2(b.x,a.y),0).rgb,f.x),
             mix(texelFetch(store,o+ivec2(a.x,b.y),0).rgb,texelFetch(store,o+b,0).rgb,f.x),f.y);
  color=vec4(c*c*vGain.x,vGain.y);
}`,mv=`
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D store;flat in vec4 vOrg,vSrc,vDst;flat in vec2 vGain;out vec4 color;
void main(){
  vec3 c=texelFetch(store,ivec2(int(vSrc.x)+int(gl_FragCoord.x)-int(vDst.x),int(vSrc.y)),0).rgb;
  color=vec4(c*c*vGain.x,vGain.y);
}`;function gv(n,e,A){let t=e.length/14,i=new Map,s=new Uint32Array(t);for(let c=0,l=0;c<t;c++,l+=14){let h=e[l]+A*e[l+1];i.has(h)||i.set(h,i.size),s[c]=i.get(h)}let r=new Uint8Array(i.size),o=new br(new Uint16Array(t*12),12).setUsage(Va),a=new Kt(new Float32Array(t*2),2).setUsage(Va);for(let[c,l]of[["dst",0],["org",4],["src",8]])n.setAttribute(c,new On(o,4,l));return n.setAttribute("gain",a),(c,l)=>{r.fill(0);for(let f=0,u=12;f<t;f++,u+=14)l[e[u]]&&(r[s[f]]=1);let h=0;for(let f=0,u=0;f<t;f++,u+=14){let p=s[f];if(!r[p])continue;let g=c[e[u+12]],m=r[p]===1;if(!(!g&&!m)){r[p]=2;for(let d=0;d<12;d++)o.array[h*12+d]=e[u+d];a.array[h*2]=g*(e[u+13]/65535)**2*64,a.array[h*2+1]=+m,h++}}if(n.instanceCount=h,h)for(let f of[o,a])f.clearUpdateRanges(),f.addUpdateRange(0,h*(f.stride??f.itemSize)),f.needsUpdate=!0;return h}}function Hr(n){let e=new dA(n);return e.flipY=!1,e.generateMipmaps=!1,e.minFilter=e.magFilter=xA,e.needsUpdate=!0,e}var Gn=(n,e=()=>new R)=>Array.from({length:n},e),ad=new ft(-1,1,1,-1,0,2),$a=class{constructor(e,A,t,i,s,r={}){this.renderer=e,this.probeSize=r.probeSize??256,this.fast=!!r.fast;let o=r.flatScale??1;this.fragmentHead=cv(this.probeSize,this.fast);let a=new DataView(A).getUint32(t,!0),c=this.head=JSON.parse(new TextDecoder().decode(new Uint8Array(A,t+4,a))),l=t+4+a,h=(x,E)=>{let N=new x(A,l,E);return l+=N.byteLength+3&-4,N},f=h(Uint16Array,c.flatRows*14).slice(),u=h(Uint16Array,c.cornerRows*7),p=h(Uint8Array,c.plan.w*c.plan.h).slice();this.records=new Map;for(let x=0;x<c.pieces;x++){let[E,N,O,G,K,W,q,z]=h(Uint32Array,8),ee=h(z?Uint32Array:Uint16Array,q);this.records.set(E*65536+N,{count:O,base:G,sample:ee,uv:h(Uint16Array,2*(O+K)),source:h(Uint32Array,K),moves:h(Uint32Array,2*W)})}this.plan=p;let g=new gn(p,c.plan.w,c.plan.h,Vn);g.needsUpdate=!0;let m=Math.max(1,Math.round(c.width*o)),d=Math.max(1,Math.round(c.flatHeight*o)),S=(x,E,N)=>new IA(x,E,{type:XA,format:zA,minFilter:N,magFilter:N,depthBuffer:!1,generateMipmaps:!1});this.flat=S(m,d,rA),this.corner=S(c.width,c.cornerHeight,xA),this.weights=new Float32Array(c.channels.length),this.changed=new Uint8Array(c.channels.length),this.initial=!0;let y=i.isTexture?i:Hr(i),_=s.isTexture?s:Hr(s);this.jobs=[this.job(this.flat,y,pv,f,new te(c.width,c.flatHeight),new te(m/c.width,d/c.flatHeight)),this.job(this.corner,_,mv,this.widen(u),new te(c.width,c.cornerHeight),new te(1,1))],this.lamps=c.lamps.filter(x=>!x.to||x.group===22).sort((x,E)=>Ss(x.group)-Ss(E.group));let C=Gn(bA,()=>new te);for(let x=0;x<bA;x++){let E=Ss(x),N=this.lamps.findIndex(O=>Ss(O.group)===E);N>=0&&C[x].set(N,N+this.lamps.filter(O=>Ss(O.group)===E).length)}let T=x=>new R(x[0],x[2],-x[1]),P=x=>x.to?x.at.map((E,N)=>(E+x.to[N])/2):x.at,I=x=>sv[x]??Gt[x][6]?.[0]??[0,0,1,1],w=Gn(bA);this.uniforms={flatLight:{value:this.flat.texture},cornerLight:{value:this.corner.texture},plan:{value:g},exposure:{value:iv},planAt:{value:new Le(c.plan.x,c.plan.z,1/c.plan.cell,0)},probes:{value:null},probeGain:{value:Gn(bA,()=>new R(1,1,1))},roomMean:{value:w},probeAt:{value:Gn(bA).map((x,E)=>Yl[E]?T(Yl[E]):x)},boxLo:{value:Gn(bA).map((x,E)=>x.set(I(E)[0],0,-I(E)[3]))},boxHi:{value:Gn(bA).map((x,E)=>x.set(I(E)[2],rv[E]??c.tall?.[E]??2.65,-I(E)[1]))},border:{value:Gn(bA,()=>new Le(-1)).map((x,E)=>od[E]?x.set(...od[E]):x)},lampsOf:{value:C},lampAt:{value:this.lamps.map(x=>{let E=T(P(x));return new Le(E.x,E.y,E.z,x.radius)})},lampTone:{value:this.lamps.map(x=>new Le(0,0,0,x.up??1))},lampAim:{value:this.lamps.map(x=>x.aim?T(x.aim):new R)}},this.spots=(c.spots[0]?.[2]??[]).map(()=>({value:new R})),this.captured=Gn(bA),this.queue=[],this.step=0,this.setupProbes()}widen(e){let A=e.length/7,t=new Uint16Array(A*14);for(let i=0;i<A;i++){let[s,r,o,a,c,l,h]=e.subarray(i*7,i*7+7);t.set([s,r,s+o,r+1,0,0,0,0,a,c,o,1,l,h],i*14)}return t}job(e,A,t,i,s,r){let o=new Sr;o.setAttribute("position",new sA(new Float32Array([0,0,0,1,0,0,0,1,0,1,1,0]),3)),o.setIndex([0,1,2,2,1,3]);let a=gv(o,i,s.x),c=new as({glslVersion:gs,vertexShader:dv,fragmentShader:t,depthTest:!1,depthWrite:!1,transparent:!0,blending:ea,blendEquation:Zt,blendSrc:Aa,blendDst:Zi,uniforms:{store:{value:A},size:{value:s},scale:{value:r}}}),l=new Ge(o,c),h=new kt;return l.frustumCulled=!1,h.add(l),{target:e,scene:h,prepare:a}}attach(e){let A=new Set;e.scene.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial)return;let i=e.parser.associations.get(t),s=this.records.get(i.meshes*65536+i.primitives);if(!s)throw Error("Missing surface lighting for "+t.name);this.geometry(t.geometry,s),A.has(t.material)||(A.add(t.material),this.hook(t.material,null,t.material.name==="window glass"?1:t.material.userData.glass?2:0))}),this.records.clear()}attachBaked(e){let A=new Set;e.scene.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial)return;let i=t.geometry;i.attributes._light_uv&&(i.setAttribute("lightUv",i.attributes._light_uv),i.deleteAttribute("_light_uv")),i.attributes._light_at&&(i.setAttribute("lightAt",i.attributes._light_at),i.deleteAttribute("_light_at")),A.has(t.material)||(A.add(t.material),this.hook(t.material,null,t.material.name==="window glass"?1:t.material.userData.glass?2:0))})}geometry(e,{count:A,base:t,sample:i,uv:s,source:r,moves:o}){if(e.attributes.position.count!==A)throw Error("The light was made for another model");if(r.length){let c=A+r.length,l=new Uint32Array(e.index.array);for(let[h,f]of Object.entries(e.attributes)){let u=f.itemSize,p=new f.array.constructor(c*u);p.set(f.array);for(let g=0;g<r.length;g++)for(let m=0;m<u;m++)p[(A+g)*u+m]=f.array[r[g]*u+m];e.setAttribute(h,new sA(p,u,f.normalized))}for(let h=0;h<o.length;h+=2)l[o[h]]=o[h+1];e.setIndex(new sA(c>65535?l:new Uint16Array(l),1))}e.setAttribute("lightUv",new sA(s.slice(),2,!0));let a=new Float32Array(A+r.length);for(let c=0;c<i.length;c++)a[c]=t+i[c];e.setAttribute("lightAt",new sA(a,1))}hook(e,A,t=0){let i=e.transparent&&e.opacity<.8&&e.roughness<.4&&!t,s=e.userData.extra;(i||t===2)&&(e.premultipliedAlpha=!0);let r=!e.transparent&&e.userData.mark,o=this.fragmentHead;e.onBeforeCompile=a=>{s?.apply(a),Object.assign(a.uniforms,this.uniforms),A&&(a.uniforms.ownLight=A),r&&(a.uniforms.lampMark=r,a.fragmentShader=`uniform float lampMark;
`+a.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a+=lampMark;`));let c=(A?`#define OWN_LIGHT
`:"")+"#define GLASS "+t+`
#define LAMPS `+Math.max(1,this.lamps.length)+`
`;a.vertexShader=a.vertexShader.replace("#include <common>",A?`varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
#include <common>`:ov+"#include <common>").replace("#include <begin_vertex>",A?`#include <begin_vertex>
vLightUv=vec2(0.);vCorner=vec3(0.);vPlace=(modelMatrix*vec4(transformed,1.)).xyz;`:av),a.fragmentShader=a.fragmentShader.replace("#include <envmap_physical_pars_fragment>",c+(A?o.replace("centroid ",""):o)).replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+lv).replace("#include <lights_physical_fragment>",hv).replace("#include <lights_fragment_begin>",uv).replace("#include <lights_fragment_end>",fv),t===2&&(a.fragmentShader=a.fragmentShader.replace("#include <premultiplied_alpha_fragment>","gl_FragColor.a=mix(diffuseColor.a,1.,.06+.94*pow(1.-saturate(abs(dot(normal,geometryViewDir))),5.));")),i&&(a.fragmentShader=a.fragmentShader.replace("#include <transmission_fragment>",`totalSpecular/=max(diffuseColor.a,.02);
#include <transmission_fragment>`))},e.customProgramCacheKey=()=>"house light p"+this.probeSize+(this.fast?" f":"")+(A?" own":"")+" glass"+t+(i?" shiny":"")+(s?" "+s.key:"")+(r?" lamp":""),e.needsUpdate=!0}lampPower(e){return this.head.lamps.reduce((A,t)=>A+(t.group===e?t.power*(.2126*t.color[0]+.7152*t.color[1]+.0722*t.color[2]):0),0)*this.uniforms.exposure.value}update(e,A){let{head:t,uniforms:i,weights:s,changed:r,renderer:o}=this,a=h=>h<0?1:e[h];t.channels.forEach((h,f)=>{let u=h.sign*a(h.group);for(let[p,g]of h.doors)u*=g?A[p].t:1-A[p].t;r[f]=this.initial||s[f]!==Math.fround(u),s[f]=u});let c=o.autoClear;try{o.autoClear=this.initial;for(let{target:h,scene:f,prepare:u}of this.jobs)u(s,r)&&(o.setRenderTarget(h),o.render(f,ad));this.initial=!1}finally{o.autoClear=c,o.setRenderTarget(null)}let l=(h,f)=>{for(let u of f)u.set(0,0,0);for(let[u,p,g]of h){let m=a(u)*(p<0?1:Math.abs(A[p].t-A[p].init));m&&g.forEach((d,S)=>{f[S].x+=m*d[0],f[S].y+=m*d[1],f[S].z+=m*d[2]})}for(let u of f)u.max(xv)};l(t.rooms,i.roomMean.value),l(t.spots,this.spots.map(h=>h.value)),this.lamps.forEach((h,f)=>{let u=h.power*a(h.group),p=i.lampTone.value[f];p.x=h.color[0]*u,p.y=h.color[1]*u,p.z=h.color[2]*u}),this.gains()}gains(){let e=this.uniforms;for(let A=0;A<bA;A++){let t=e.roomMean.value[A],i=this.captured[A];e.probeGain.value[A].set((t.x+1e-4)/(i.x+1e-4),(t.y+1e-4)/(i.y+1e-4),(t.z+1e-4)/(i.z+1e-4)).clampScalar(0,12)}}setupProbes(){let e=this.renderer,A=this.probeSize;this.cube=new es(A,{type:XA,generateMipmaps:!1,minFilter:rA,magFilter:rA}),this.eye=new Qi(.04,90,this.cube),this.eye.coordinateSystem=e.coordinateSystem,this.eye.updateCoordinateSystem(),this.blur=new ys(e),this.layers=new Ys(3*A,4*A,bA,{depthBuffer:!1}),Object.assign(this.layers.texture,{type:XA,format:zA,minFilter:rA,magFilter:rA,generateMipmaps:!1}),e.setRenderTarget(this.cube),e.clear(),e.setRenderTarget(null),this.pm=this.blur.fromCubemap(this.cube.texture);let t=new as({glslVersion:gs,depthTest:!1,depthWrite:!1,uniforms:{img:{value:this.pm.texture}},vertexShader:"in vec3 position;void main(){gl_Position=vec4(position.xy*2.-1.,0.,1.);}",fragmentShader:"precision highp float;uniform highp sampler2D img;out vec4 c;void main(){c=texelFetch(img,ivec2(gl_FragCoord.xy),0);}"}),i=new Ge(new DA().setAttribute("position",new sA(new Float32Array([0,0,0,2,0,0,0,2,0]),3)),t);i.frustumCulled=!1,this.copy=new kt,this.copy.add(i);for(let s=0;s<bA;s++)e.setRenderTarget(this.layers,s),e.clear();e.setRenderTarget(null),this.uniforms.probes.value=this.layers.texture,this.environment=this.pm.texture}roomAt(e,A){let t=this.head.plan,i=Math.floor((e-t.x)/t.cell),s=Math.floor((A-t.z)/t.cell);return i<0||s<0||i>=t.w||s>=t.h?255:this.plan[s*t.w+i]}stale(e,A=[]){let t=this.uniforms.roomMean.value,i=o=>{let a=t[o],c=this.captured[o];return Math.max(Math.abs(a.x-c.x)/(c.x+.004),Math.abs(a.y-c.y)/(c.y+.004),Math.abs(a.z-c.z)/(c.z+.004))},s=Object.keys(Yl).map(Number).filter(o=>A.includes(o)||i(o)>.05),r=new R(e.x,e.y,e.z);s.sort((o,a)=>this.uniforms.probeAt.value[o].distanceTo(r)-this.uniforms.probeAt.value[a].distanceTo(r)),this.queue=s,this.step=0}capture(e,A,t){if(!this.queue.length)return!1;let i=this.queue[0],s=this.renderer;return this.eye.position.copy(this.uniforms.probeAt.value[i]),this.eye.updateMatrixWorld(),A(this.eye.position),s.setRenderTarget(this.cube,this.step),s.render(e,this.eye.children[this.step]),s.setRenderTarget(null),t(),++this.step<6?!1:(this.step=0,this.queue.shift(),this.blur.fromCubemap(this.cube.texture,this.pm),s.setRenderTarget(this.layers,i),s.render(this.copy,ad),s.setRenderTarget(null),this.captured[i].copy(this.uniforms.roomMean.value[i]),this.gains(),!0)}},xv=new R;var _v=[[-2.54,-3.95,.02],[-2.54,1.46,2.65],[0,.47,1.83],[.36,.65,2.11],[1.34,-5.12,-.65],[3.04,.65,2.11],[4.54,.65,3.21],[4.79,-5.12,-.65],[6.96,.37,3.21],[8.52,-4.92,-2.39],[8.52,-1.47,-.65],[10.18,1.17,3.07],[13.36,-.99,3.07]],vv=[[-.62,-2.5,-1.12],[-.62,.03,1.71],[-.62,2.61,5.31],[-.62,6.21,6.93],[-.62,6.99,8.49],[-.62,8.55,10.15],[.62,.03,.58],[.62,1.44,3.12],[.62,4,5.14],[.62,6.02,6.93],[2.14,.39,3.01],[3.24,4.57,6.93]];function cd(n,e,A,t,i,s,r,o,a,c){for(let l=0;l<n.length;l++){let h=n[l],f=h[0];if(!(e<f&&i>f||e>f&&s<f))continue;let u=(f-e)/(i-e),p=(f-e)/(s-e),g=Math.max(u,p),m=Math.min(u,p);if(!(A+(r-A)*(r<A?g:m)<=h[1])&&!(A+(o-A)*(o>A?g:m)>=h[2])&&t+(a-t)*g>.01&&t+(c-t)*g<2.61)return!0}return!1}function ld(n,e,A){if(!A.intersectsBox(n))return!1;let{min:t,max:i}=n;return!cd(_v,-e.z,e.x,e.y,-i.z,-t.z,t.x,i.x,t.y,i.y)&&!cd(vv,e.x,-e.z,e.y,t.x,i.x,-i.z,-t.z,t.y,i.y)}function hd(n,e,A){let t=[],i=new Hn,s=new be,r=new R;n.traverse(a=>{a.visible&&a.isMesh&&a.name.includes("batch_")&&t.push({mesh:a,box:a.geometry.boundingBox.clone().applyMatrix4(a.matrixWorld).expandByScalar(.01)})});let o=!1;return(a,c,l)=>{if(!A()){if(o)for(let f of t)f.mesh.visible=!0;o=!1;return}o=!0,i.setFromProjectionMatrix(s.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)),r.setFromMatrixPosition(l.matrixWorld);let h=a.shadowMap.needsUpdate?e.shadow:null;h&&h.updateMatrices(e);for(let{mesh:f,box:u}of t)f.visible=ld(u,r,i)||!!(h&&f.castShadow&&ld(u,e.position,h.getFrustum()))}}var yv="varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",Zl=n=>new OA({depthTest:!1,depthWrite:!1,vertexShader:yv,fragmentShader:n,uniforms:{img:{value:null},wide:{value:null},px:{value:new te}}}),Ja=class{constructor(e=!1){this.mobile=e,this.first=Zl(`varying vec2 at;uniform sampler2D img;uniform vec2 px;
   vec3 lamp(vec2 p){vec4 c=texture2D(img,p);return min(c.rgb,vec3(6.))*max(c.a-3.,0.);}
   void main(){gl_FragColor=vec4(.25*(lamp(at+px*vec2(-1.,-1.))+lamp(at+px*vec2(1.,-1.))+lamp(at+px*vec2(-1.,1.))+lamp(at+px*vec2(1.,1.))),1.);}`),this.down=Zl(`varying vec2 at;uniform sampler2D img;uniform vec2 px;
   void main(){vec3 c=4.*texture2D(img,at).rgb;
    for(int i=0;i<4;i++)c+=texture2D(img,at+px*vec2(i<2?-1.:1.,i%2==0?-1.:1.)).rgb;
    gl_FragColor=vec4(c/8.,1.);}`),this.up=Zl(`varying vec2 at;uniform sampler2D img,wide;uniform vec2 px;
   void main(){vec3 c=vec3(0.);
    for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)c+=texture2D(wide,at+px*vec2(x,y)).rgb*float((2-abs(x))*(2-abs(y)));
    gl_FragColor=vec4(texture2D(img,at).rgb+c/16.,1.);}`),this.quad=new Ge(new LA(2,2),this.first),this.quad.frustumCulled=!1,this.scene=new kt,this.scene.add(this.quad),this.eye=new ft(-1,1,1,-1,0,2),this.small=[],this.sum=[]}resize(e,A){for(let i of[...this.small,...this.sum])i.dispose();this.small=[],this.sum=[];let t=(i,s)=>new IA(i,s,{type:XA,format:zA,depthBuffer:!1,generateMipmaps:!1});if(this.mobile){e=Math.max(1,e>>2),A=Math.max(1,A>>2);for(let i=0;i<3&&A>=12;i++)this.small.push(t(e,A)),this.sum.push(t(e,A)),e=Math.max(1,e>>1),A=Math.max(1,A>>1)}else for(;A>20;)e=Math.max(1,e>>1),A=Math.max(1,A>>1),this.small.push(t(e,A)),this.sum.push(t(e,A));this.sum.pop()?.dispose()}get texture(){return(this.sum[0]??this.small[0]).texture}draw(e,A,t,i,s,r=null){this.quad.material=A,A.uniforms.img.value=i,A.uniforms.wide.value=r,A.uniforms.px.value.set(1/s.width,1/s.height),e.setRenderTarget(t),e.render(this.scene,this.eye)}render(e,A){let{small:t,sum:i}=this;this.draw(e,this.first,t[0],A.texture,A);for(let s=1;s<t.length;s++)this.draw(e,this.down,t[s],t[s-1].texture,t[s-1]);for(let s=i.length-1;s>=0;s--){let r=i[s+1]??t[s+1];this.draw(e,this.up,i[s],t[s].texture,r,r.texture)}e.setRenderTarget(null)}};var Wn={about:"Picture finishing measured from the video of the real house: brightness curve over log2(light) from -13 to 6, white balance and colour strength. Used by walk.mjs and the Godot build.",from:-13,to:6,white:[1,1,1],colour:1.15,curve:[0,1e-5,2e-5,5e-5,9e-5,14e-5,21e-5,28e-5,36e-5,46e-5,56e-5,68e-5,8e-4,94e-5,.00108,.00123,.00139,.00157,.00175,.00193,.00213,.00234,.00255,.00277,.003,.00329,.00371,.00422,.00484,.00554,.00631,.00716,.00805,.009,.00998,.01098,.012,.01305,.01414,.01531,.01655,.01787,.0193,.02084,.0225,.0243,.02624,.02834,.03061,.03307,.03587,.03951,.04393,.04902,.05465,.06071,.06725,.07506,.084,.0937,.10383,.11404,.12456,.1356,.14717,.15931,.17204,.18543,.19949,.21415,.22936,.24505,.26117,.27765,.29457,.3124,.33096,.34996,.36917,.38884,.40894,.42928,.44978,.47057,.49161,.5129,.53443,.55615,.578,.60018,.62264,.64496,.66671,.68806,.70893,.72877,.74768,.76582,.78284,.79871,.81387,.8277,.83963,.85059,.86096,.87072,.87983,.8883,.89607,.90315,.90963,.91587,.92186,.92757,.933,.9381,.94286,.94725,.95125,.95484,.958,.96088,.96365,.96632,.96888,.97132,.97365,.97586,.97795,.97992,.98176,.98347,.98505,.9865,.98781,.98898,.99,.99095,.99189,.99281,.99371,.99457,.9954,.99618,.9969,.99757,.99818,.9987,.99915,.99951,.99978,.99994,1]};var Kl=[{room:23,label:"Middle lights",at:[-.447,-2.6,1.475],face:[0,-1]},{room:13,label:"Dining chandelier",at:[-.357,-2.6,1.475],face:[0,-1]},{room:3,label:"Living room chandelier",at:[-.267,-2.6,1.475],face:[0,-1]},{room:24,label:"Entrance ceiling strip",at:[-.3,-2.472,1.24],face:[0,1]},{room:2,label:"Entrance hanging lamp",at:[1.765,-1.081,1.27],face:[-1,0],size:[.55,.8]},{room:1,label:"Hallway",at:[.558,.3,1.15],face:[-1,0]},{room:1,label:"Hallway",at:[.56,6.246,1.12],face:[-1,0]},{room:15,label:"Kitchen",at:[-.697,-.04,1.14],face:[-1,0]},{room:16,label:"Enclosed balcony",at:[-4.04,-2.2,1.18],face:[-1,0]},{room:4,label:"Computer room",at:[-.687,2.868,1.153],face:[-1,0]},{room:5,label:"Mint room",at:[-.699,6.305,1.08],face:[-1,0]},{room:0,label:"Three-bed room",at:[.56,7.02,1.18],face:[0,1]},{room:8,label:"Washroom",at:[.688,1.62,1.16],face:[1,0]},{room:12,label:"Small WC",at:[.688,2.18,1.16],face:[1,0]},{room:7,label:"Utility room",at:[1.05,3.1,1.18],face:[0,1]},{room:7,label:"Utility room",at:[.56,4.35,1.15],face:[-1,0]},{room:6,label:"Pink bathroom",at:[.68,4.82,1.16],face:[1,0]},{room:6,label:"Pink bathroom",at:[.56,4.72,1.14],face:[-1,0]},{room:9,label:"Drying area",at:[-.68,8.95,1.16],face:[-1,0]},{room:10,label:"Terrace",at:[-.82,10.045,1.44],face:[0,1]},{room:17,label:"Outer balcony",at:[-2.076,-6.54,1.25],face:[0,-1]}];var ud=[{room:2,label:"Entrance clock",at:[.74,-2.425,2.275],face:[0,1],style:"entrance"},{room:3,label:"Living room clock",at:[2.545,-5.5305,1.9604],face:[-1,0],style:"gilt"},{room:15,label:"Kitchen clock",at:[-2.775,-2.4265,2.2],face:[0,1],style:"kitchen"},{room:4,label:"Computer room clock",at:[-4.025,1.5602,1.939],face:[0,1],style:"cupcake"},{room:0,label:"End bedroom clock",at:[.867,7.0525,1.707],face:[0,1],style:"bedroom"},{room:15,label:"Microwave",at:[-2.8245,-1.868,1.0257],face:[0,1],digital:[.098,.0345]}];var Wt=(n,e,A,t)=>[[-e,-t],[e,-t],[e*1.1,0],[A,n],[-A,n],[-e*1.1,0]],ja=(n,e,A)=>{let t=[[e*.55,-A*.62],[e*1.25,-A*.8],[e*1.25,-A*.98],[e*.5,-A*1.14]],i=[[e*.75,0],[e*.55,n*.42],[e*.9,n*.5],[e*.5,n*.54],[e*1.7,n*.63],[e*1.55,n*.69],[e*.62,n*.8],[e*.16,n]],s=[...t.reverse(),...i];return[...s,...s.map(([r,o])=>[-r,o]).reverse()]},bv={entrance:{hands:[[Wt(.066,.0034,.0016,.014),1315861],[Wt(.103,.0027,.0011,.016),1315861],[Wt(.108,8e-4,4e-4,.026),8200224]],cap:[.0052,1315861],rise:.0016,gap:.0012},gilt:{hands:[[ja(.058,.0043,.02),14267994],[ja(.094,.004,.022),14928266],[Wt(.099,7e-4,4e-4,.03),12032597]],cap:[.0042,2762274],rise:.002,gap:.0016,metal:.35},kitchen:{hands:[[Wt(.058,.0036,.0019,.012),15921644],[Wt(.094,.003,.0012,.014),15921644],[Wt(.098,7e-4,4e-4,.028),14276818]],cap:[.0046,15921644],rise:.0016,gap:.0013},cupcake:{hands:[[ja(.066,.005,.02),1184020],[ja(.097,.0046,.023),1184020],[Wt(.092,9e-4,5e-4,.032),1184020]],cap:[.0052,9276560],rise:.0012,gap:.0012},bedroom:{hands:[[Wt(.078,.0036,.0015,.014),11569733],[Wt(.112,.003,.0012,.018),11569733],[Wt(.116,9e-4,5e-4,.03),11569733]],cap:[.0062,11569733],rise:.0045,gap:.0024,metal:.3}},Tv=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];function fd(n,e,A){let t=ud.map(({label:r,at:[o,a,c],face:[l,h],style:f,digital:u},p)=>{let g=new VA;if(g.name=r,g.position.set(o,c,-a),g.rotation.y=Math.atan2(l,-h),n.add(g),u){let w=document.createElement("canvas");w.width=256,w.height=90;let x=new rr(w);x.colorSpace=fA,x.anisotropy=4;let E=new HA({color:0,emissive:16777215,emissiveMap:x,emissiveIntensity:.55,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});e.hook(E,{value:new R});let N=new Ge(new LA(...u),E);return N.position.z=.0016,g.add(N),{g,canvas:w,map:x}}let{hands:m,cap:d,rise:S,gap:y,metal:_=0}=bv[f],C=e.spots[A+p],T=w=>{let x=new HA({color:w,roughness:.42,metalness:_,side:wA});return e.hook(x,C),x},P=m.map(([w,x],E)=>{let N=new Ge(new pr(new rs(w.map(O=>new te(...O)))),T(x));return N.position.z=S+E*y,N.name=["hour hand","minute hand","second hand"][E],g.add(N),N}),I=new Ge(new pi(d[0],20),T(d[1]));return I.position.z=S+2.6*y,g.add(I),{g,turning:P}}),i=-1,s=({canvas:r,map:o},a,c,l)=>{let h=r.getContext("2d");h.fillStyle="#010304",h.fillRect(0,0,256,90),h.fillStyle="#37b6ff";let f=(u,p,g,m)=>{h.beginPath(),h.roundRect(u,p,g,m,3),h.fill()};if([a/10|0,a%10,c/10|0,c%10].forEach((u,p)=>{if(p===0&&u===0)return;let g=(a>9?44:23)+p*42+(p>1?14:0),m=Tv[u];m.includes("a")&&f(g+4,14,20,6),m.includes("g")&&f(g+4,42,20,6),m.includes("d")&&f(g+4,70,20,6),m.includes("f")&&f(g,18,6,25),m.includes("b")&&f(g+22,18,6,25),m.includes("e")&&f(g,47,6,25),m.includes("c")&&f(g+22,47,6,25)}),l%2===0){let u=a>9?125:104;f(u,31,6,6),f(u,53,6,6)}o.needsUpdate=!0};return r=>{let o=new Date,a=Math.floor(o/1e3);if(a===i)return!1;i=a;let c=o.getSeconds(),l=o.getMinutes(),h=o.getHours(),f=[(h%12+l/60+c/3600)/12,(l+c/60)/60,c/60];for(let u of t)u.canvas?s(u,h,l,c):u.turning.forEach((p,g)=>{p.rotation.z=-f[g]*2*Math.PI});return t.some(u=>u.g.position.distanceToSquared(r)<64)}}function Qa(n,e=!1){let A=n[0].index!==null,t=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,a=new DA,c=0;for(let l=0;l<n.length;++l){let h=n[l],f=0;if(A!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in h.attributes){if(!t.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(h.attributes[u]),f++}if(f!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in h.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.morphAttributes[u])}if(e){let u;if(A)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,u,l),c+=u}}if(A){let l=0,h=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let p=0;p<u.count;++p)h.push(u.getX(p)+l);l+=n[f].attributes.position.count}a.setIndex(h)}for(let l in s){let h=dd(s[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;a.setAttribute(l,h)}for(let l in r){let h=r[l][0].length;if(h===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[l]=[];for(let f=0;f<h;++f){let u=[];for(let g=0;g<r[l].length;++g)u.push(r[l][g][f]);let p=dd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;a.morphAttributes[l].push(p)}}return a}function dd(n){let e,A,t,i=-1,s=0;for(let c=0;c<n.length;++c){let l=n[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(A===void 0&&(A=l.itemSize),A!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=l.normalized),t!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*A}let r=new e(s),o=new sA(r,A,t),a=0;for(let c=0;c<n.length;++c){let l=n[c];if(l.isInterleavedBufferAttribute){let h=a/A;for(let f=0,u=l.count;f<u;f++)for(let p=0;p<A;p++){let g=l.getComponent(f,p);o.setComponent(f+h,p,g)}}else r.set(l.array,a);a+=l.count*A}return i!==void 0&&(o.gpuType=i),o}function $l(n,e){if(e===ml)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ms||e===Lr){let A=n.getIndex();if(A===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),A=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let t=A.count-2,i=[];if(e===ms)for(let r=1;r<=t;r++)i.push(A.getX(0)),i.push(A.getX(r)),i.push(A.getX(r+1));else for(let r=0;r<t;r++)r%2===0?(i.push(A.getX(r)),i.push(A.getX(r+1)),i.push(A.getX(r+2))):(i.push(A.getX(r+2)),i.push(A.getX(r+1)),i.push(A.getX(r)));i.length/3!==t&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var bn=class n extends Ge{constructor(e,A={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new MA;let t=this,i=A.color!==void 0?new Me(A.color):new Me(8355711),s=A.textureWidth||512,r=A.textureHeight||512,o=A.clipBias||0,a=A.shader||n.ReflectorShader,c=A.multisample!==void 0?A.multisample:4,l=new Mt,h=new R,f=new R,u=new R,p=new be,g=new R(0,0,-1),m=new Le,d=new R,S=new R,y=new Le,_=new be,C=this.camera,T=new IA(s,r,{samples:c,type:XA}),P=new OA({name:a.name!==void 0?a.name:"unspecified",uniforms:Ga.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});P.uniforms.tDiffuse.value=T.texture,P.uniforms.color.value=i,P.uniforms.textureMatrix.value=_,this.material=P,this.onBeforeRender=function(I,w,x){if(f.setFromMatrixPosition(t.matrixWorld),u.setFromMatrixPosition(x.matrixWorld),p.extractRotation(t.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),d.subVectors(f,u),d.dot(h)>0===!0&&this.forceUpdate===!1)return;d.reflect(h).negate(),d.add(f),p.extractRotation(x.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(u),S.subVectors(f,g),S.reflect(h).negate(),S.add(f),C.position.copy(d),C.up.set(0,1,0),C.up.applyMatrix4(p),C.up.reflect(h),C.lookAt(S),C.far=x.far,C.updateMatrixWorld(),C.projectionMatrix.copy(x.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(C.projectionMatrix),_.multiply(C.matrixWorldInverse),_.multiply(t.matrixWorld),l.setFromNormalAndCoplanarPoint(h,f),l.applyMatrix4(C.matrixWorldInverse),m.set(l.normal.x,l.normal.y,l.normal.z,l.constant);let N=C.projectionMatrix;y.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],y.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],y.z=-1,y.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(y)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-o,N.elements[14]=m.w,t.visible=!1;let O=I.getRenderTarget(),G=I.xr.enabled,K=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(T),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(w,C),I.xr.enabled=G,I.shadowMap.autoUpdate=K,I.setRenderTarget(O);let W=x.viewport;W!==void 0&&I.state.viewport(W),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),t.material.dispose()}}};bn.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ec=class extends Qt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(A){return new nh(A)}),this.register(function(A){return new ih(A)}),this.register(function(A){return new fh(A)}),this.register(function(A){return new dh(A)}),this.register(function(A){return new ph(A)}),this.register(function(A){return new rh(A)}),this.register(function(A){return new oh(A)}),this.register(function(A){return new ah(A)}),this.register(function(A){return new ch(A)}),this.register(function(A){return new th(A)}),this.register(function(A){return new lh(A)}),this.register(function(A){return new sh(A)}),this.register(function(A){return new uh(A)}),this.register(function(A){return new hh(A)}),this.register(function(A){return new eh(A)}),this.register(function(A){return new mh(A)}),this.register(function(A){return new gh(A)})}load(e,A,t,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=yn.extractUrlBase(e);r=yn.resolveURL(c,this.path)}else r=yn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},a=new cs(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{s.parse(c,r,function(l){A(l),s.manager.itemEnd(e)},o)}catch(l){o(l)}},t,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,A,t,i){let s,r={},o={},a=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===_d){try{r[ke.KHR_BINARY_GLTF]=new xh(e)}catch(h){i&&i(h);return}s=JSON.parse(r[ke.KHR_BINARY_GLTF].content)}else s=JSON.parse(a.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new bh(s,{path:A||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let h=this.pluginCallbacks[l](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let l=0;l<s.extensionsUsed.length;++l){let h=s.extensionsUsed[l],f=s.extensionsRequired||[];switch(h){case ke.KHR_MATERIALS_UNLIT:r[h]=new Ah;break;case ke.KHR_DRACO_MESH_COMPRESSION:r[h]=new _h(s,this.dracoLoader);break;case ke.KHR_TEXTURE_TRANSFORM:r[h]=new vh;break;case ke.KHR_MESH_QUANTIZATION:r[h]=new yh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(t,i)}parseAsync(e,A){let t=this;return new Promise(function(i,s){t.parse(e,A,i,s)})}};function Ev(){let n={};return{get:function(e){return n[e]},add:function(e,A){n[e]=A},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},eh=class{constructor(e){this.parser=e,this.name=ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,A=this.parser.json.nodes||[];for(let t=0,i=A.length;t<i;t++){let s=A[t];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let A=this.parser,t="light:"+e,i=A.cache.get(t);if(i)return i;let s=A.json,a=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,l=new Me(16777215);a.color!==void 0&&l.setRGB(a.color[0],a.color[1],a.color[2],GA);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new Mr(l),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new yr(l),c.distance=h;break;case"spot":c=new gi(l),c.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),Tn(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=A.createUniqueName(a.name||"light_"+e),i=Promise.resolve(c),A.cache.add(t,i),i}getDependency(e,A){if(e==="light")return this._loadLight(A)}createNodeAttachment(e){let A=this,t=this.parser,s=t.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(a){return t._getNodeRef(A.cache,o,a)})}},Ah=class{constructor(){this.name=ke.KHR_MATERIALS_UNLIT}getMaterialType(){return st}extendParams(e,A,t){let i=[];e.color=new Me(1,1,1),e.opacity=1;let s=A.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],GA),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(t.assignTexture(e,"map",s.baseColorTexture,fA))}return Promise.all(i)}},th=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(A.emissiveIntensity=s),Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(A.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(t.assignTexture(A,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(A.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(t.assignTexture(A,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(t.assignTexture(A,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let o=r.clearcoatNormalTexture.scale;A.clearcoatNormalScale=new te(o,o)}return Promise.all(s)}},ih=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return A.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(A.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(t.assignTexture(A,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(A.iridescenceIOR=r.iridescenceIor),A.iridescenceThicknessRange===void 0&&(A.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(A.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(A.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(t.assignTexture(A,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}},rh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];A.sheenColor=new Me(0,0,0),A.sheenRoughness=0,A.sheen=1;let r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){let o=r.sheenColorFactor;A.sheenColor.setRGB(o[0],o[1],o[2],GA)}return r.sheenRoughnessFactor!==void 0&&(A.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(t.assignTexture(A,"sheenColorMap",r.sheenColorTexture,fA)),r.sheenRoughnessTexture!==void 0&&s.push(t.assignTexture(A,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}},oh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(A.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(t.assignTexture(A,"transmissionMap",r.transmissionTexture)),Promise.all(s)}},ah=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];A.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(t.assignTexture(A,"thicknessMap",r.thicknessTexture)),A.attenuationDistance=r.attenuationDistance||1/0;let o=r.attenuationColor||[1,1,1];return A.attenuationColor=new Me().setRGB(o[0],o[1],o[2],GA),Promise.all(s)}},ch=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return A.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},lh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];A.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(t.assignTexture(A,"specularIntensityMap",r.specularTexture));let o=r.specularColorFactor||[1,1,1];return A.specularColor=new Me().setRGB(o[0],o[1],o[2],GA),r.specularColorTexture!==void 0&&s.push(t.assignTexture(A,"specularColorMap",r.specularColorTexture,fA)),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=ke.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return A.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(t.assignTexture(A,"bumpMap",r.bumpTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(A.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(A.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(t.assignTexture(A,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=ke.KHR_TEXTURE_BASISU}loadTexture(e){let A=this.parser,t=A.json,i=t.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=A.options.ktx2Loader;if(!r){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return A.loadTextureImage(e,s.source,r)}},dh=class{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_WEBP}loadTexture(e){let A=this.name,t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[A])return null;let r=s.extensions[A],o=i.images[r.source],a=t.textureLoader;if(o.uri){let c=t.options.manager.getHandler(o.uri);c!==null&&(a=c)}return t.loadTextureImage(e,r.source,a)}},ph=class{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_AVIF}loadTexture(e){let A=this.name,t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[A])return null;let r=s.extensions[A],o=i.images[r.source],a=t.textureLoader;if(o.uri){let c=t.options.manager.getHandler(o.uri);c!==null&&(a=c)}return t.loadTextureImage(e,r.source,a)}},mh=class{constructor(e){this.name=ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let A=this.parser.json,t=A.bufferViews[e];if(t.extensions&&t.extensions[this.name]){let i=t.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(A.extensionsRequired&&A.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let a=i.byteOffset||0,c=i.byteLength||0,l=i.count,h=i.byteStride,f=new Uint8Array(o,a,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(l,h,f,i.mode,i.filter).then(function(u){return u.buffer}):r.ready.then(function(){let u=new ArrayBuffer(l*h);return r.decodeGltfBuffer(new Uint8Array(u),l,h,f,i.mode,i.filter),u})})}else return null}},gh=class{constructor(e){this.name=ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let A=this.parser.json,t=A.nodes[e];if(!t.extensions||!t.extensions[this.name]||t.mesh===void 0)return null;let i=A.meshes[t.mesh];for(let c of i.primitives)if(c.mode!==Pt.TRIANGLES&&c.mode!==Pt.TRIANGLE_STRIP&&c.mode!==Pt.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=t.extensions[this.name].attributes,o=[],a={};for(let c in r)o.push(this.parser.getDependency("accessor",r[c]).then(l=>(a[c]=l,a[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let l=c.pop(),h=l.isGroup?l.children:[l],f=c[0].count,u=[];for(let p of h){let g=new be,m=new R,d=new Tt,S=new R(1,1,1),y=new tr(p.geometry,p.material,f);for(let _=0;_<f;_++)a.TRANSLATION&&m.fromBufferAttribute(a.TRANSLATION,_),a.ROTATION&&d.fromBufferAttribute(a.ROTATION,_),a.SCALE&&S.fromBufferAttribute(a.SCALE,_),y.setMatrixAt(_,g.compose(m,d,S));for(let _ in a)if(_==="_COLOR_0"){let C=a[_];y.instanceColor=new Kt(C.array,C.itemSize,C.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,a[_]);hA.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),u.push(y)}return l.isGroup?(l.clear(),l.add(...u),l):u[0]}))}},_d="glTF",zr=12,pd={JSON:1313821514,BIN:5130562},xh=class{constructor(e){this.name=ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let A=new DataView(e,0,zr),t=new TextDecoder;if(this.header={magic:t.decode(new Uint8Array(e.slice(0,4))),version:A.getUint32(4,!0),length:A.getUint32(8,!0)},this.header.magic!==_d)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-zr,s=new DataView(e,zr),r=0;for(;r<i;){let o=s.getUint32(r,!0);r+=4;let a=s.getUint32(r,!0);if(r+=4,a===pd.JSON){let c=new Uint8Array(e,zr+r,o);this.content=t.decode(c)}else if(a===pd.BIN){let c=zr+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_h=class{constructor(e,A){if(!A)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=A,this.dracoLoader.preload()}decodePrimitive(e,A){let t=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},a={},c={};for(let l in r){let h=Sh[l]||l.toLowerCase();o[h]=r[l]}for(let l in e.attributes){let h=Sh[l]||l.toLowerCase();if(r[l]!==void 0){let f=t.accessors[e.attributes[l]],u=bs[f.componentType];c[h]=u.name,a[h]=f.normalized===!0}}return A.getDependency("bufferView",s).then(function(l){return new Promise(function(h,f){i.decodeDracoFile(l,function(u){for(let p in u.attributes){let g=u.attributes[p],m=a[p];m!==void 0&&(g.normalized=m)}h(u)},o,c,GA,f)})})}},vh=class{constructor(){this.name=ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,A){return(A.texCoord===void 0||A.texCoord===e.channel)&&A.offset===void 0&&A.rotation===void 0&&A.scale===void 0||(e=e.clone(),A.texCoord!==void 0&&(e.channel=A.texCoord),A.offset!==void 0&&e.offset.fromArray(A.offset),A.rotation!==void 0&&(e.rotation=A.rotation),A.scale!==void 0&&e.repeat.fromArray(A.scale),e.needsUpdate=!0),e}},yh=class{constructor(){this.name=ke.KHR_MESH_QUANTIZATION}},Ac=class extends xn{constructor(e,A,t,i){super(e,A,t,i)}copySampleValue_(e){let A=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)A[r]=t[s+r];return A}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=o*2,c=o*3,l=i-A,h=(t-A)/l,f=h*h,u=f*h,p=e*c,g=p-c,m=-2*u+3*f,d=u-f,S=1-m,y=d-f+h;for(let _=0;_!==o;_++){let C=r[g+_+o],T=r[g+_+a]*l,P=r[p+_+o],I=r[p+_]*l;s[_]=S*C+y*T+m*P+d*I}return s}},Rv=new Tt,Mh=class extends Ac{interpolate_(e,A,t,i){let s=super.interpolate_(e,A,t,i);return Rv.fromArray(s).normalize().toArray(s),s}},Pt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},md={9728:xA,9729:rA,9984:us,9985:zn,9986:Sn,9987:ot},gd={33071:St,33648:Fn,10497:bt},Jl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Sh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cv={CUBICSPLINE:void 0,LINEAR:ci,STEP:ai},jl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Pv(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new HA({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ht})),n.DefaultMaterial}function bi(n,e,A){for(let t in A.extensions)n[t]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[t]=A.extensions[t])}function Tn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Dv(n,e,A){let t=!1,i=!1,s=!1;for(let c=0,l=e.length;c<l;c++){let h=e[c];if(h.POSITION!==void 0&&(t=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),t&&i&&s)break}if(!t&&!i&&!s)return Promise.resolve(n);let r=[],o=[],a=[];for(let c=0,l=e.length;c<l;c++){let h=e[c];if(t){let f=h.POSITION!==void 0?A.getDependency("accessor",h.POSITION):n.attributes.position;r.push(f)}if(i){let f=h.NORMAL!==void 0?A.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(f)}if(s){let f=h.COLOR_0!==void 0?A.getDependency("accessor",h.COLOR_0):n.attributes.color;a.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a)]).then(function(c){let l=c[0],h=c[1],f=c[2];return t&&(n.morphAttributes.position=l),i&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function Iv(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let A=0,t=e.weights.length;A<t;A++)n.morphTargetInfluences[A]=e.weights[A];if(e.extras&&Array.isArray(e.extras.targetNames)){let A=e.extras.targetNames;if(n.morphTargetInfluences.length===A.length){n.morphTargetDictionary={};for(let t=0,i=A.length;t<i;t++)n.morphTargetDictionary[A[t]]=t}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lv(n){let e,A=n.extensions&&n.extensions[ke.KHR_DRACO_MESH_COMPRESSION];if(A?e="draco:"+A.bufferView+":"+A.indices+":"+Ql(A.attributes):e=n.indices+":"+Ql(n.attributes)+":"+n.mode,n.targets!==void 0)for(let t=0,i=n.targets.length;t<i;t++)e+=":"+Ql(n.targets[t]);return e}function Ql(n){let e="",A=Object.keys(n).sort();for(let t=0,i=A.length;t<i;t++)e+=A[t]+":"+n[A[t]]+";";return e}function wh(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Uv(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Bv=new be,bh=class{constructor(e={},A={}){this.json=e,this.extensions={},this.plugins={},this.options=A,this.cache=new Ev,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let t=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){let o=navigator.userAgent;t=/^((?!chrome|android).)*safari/i.test(o)===!0;let a=o.match(/Version\/(\d+)/);i=t&&a?parseInt(a[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||t&&i<17||s&&r<98?this.textureLoader=new _r(this.options.manager):this.textureLoader=new wr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,A){let t=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([t.getDependencies("scene"),t.getDependencies("animation"),t.getDependencies("camera")])}).then(function(r){let o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:t,userData:{}};return bi(s,o,i),Tn(o,i),Promise.all(t._invokeAll(function(a){return a.afterRoot&&a.afterRoot(o)})).then(function(){for(let a of o.scenes)a.updateMatrixWorld();e(o)})}).catch(A)}_markDefs(){let e=this.json.nodes||[],A=this.json.skins||[],t=this.json.meshes||[];for(let i=0,s=A.length;i<s;i++){let r=A[i].joints;for(let o=0,a=r.length;o<a;o++)e[r[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(t[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,A){A!==void 0&&(e.refs[A]===void 0&&(e.refs[A]=e.uses[A]=0),e.refs[A]++)}_getNodeRef(e,A,t){if(e.refs[A]<=1)return t;let i=t.clone(),s=(r,o)=>{let a=this.associations.get(r);a!=null&&this.associations.set(o,a);for(let[c,l]of r.children.entries())s(l,o.children[c])};return s(t,i),i.name+="_instance_"+e.uses[A]++,i}_invokeOne(e){let A=Object.values(this.plugins);A.push(this);for(let t=0;t<A.length;t++){let i=e(A[t]);if(i)return i}return null}_invokeAll(e){let A=Object.values(this.plugins);A.unshift(this);let t=[];for(let i=0;i<A.length;i++){let s=e(A[i]);s&&t.push(s)}return t}getDependency(e,A){let t=e+":"+A,i=this.cache.get(t);if(!i){switch(e){case"scene":i=this.loadScene(A);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(A)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(A)});break;case"accessor":i=this.loadAccessor(A);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(A)});break;case"buffer":i=this.loadBuffer(A);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(A)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(A)});break;case"skin":i=this.loadSkin(A);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(A)});break;case"camera":i=this.loadCamera(A);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,A)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(t,i)}return i}getDependencies(e){let A=this.cache.get(e);if(!A){let t=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];A=Promise.all(i.map(function(s,r){return t.getDependency(e,r)})),this.cache.add(e,A)}return A}loadBuffer(e){let A=this.json.buffers[e],t=this.fileLoader;if(A.type&&A.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+A.type+" buffer type is not supported.");if(A.uri===void 0&&e===0)return Promise.resolve(this.extensions[ke.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){t.load(yn.resolveURL(A.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+A.uri+'".'))})})}loadBufferView(e){let A=this.json.bufferViews[e];return this.getDependency("buffer",A.buffer).then(function(t){let i=A.byteLength||0,s=A.byteOffset||0;return t.slice(s,s+i)})}loadAccessor(e){let A=this,t=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=Jl[i.type],o=bs[i.componentType],a=i.normalized===!0,c=new o(i.count*r);return Promise.resolve(new sA(c,r,a))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],a=Jl[i.type],c=bs[i.componentType],l=c.BYTES_PER_ELEMENT,h=l*a,f=i.byteOffset||0,u=i.bufferView!==void 0?t.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,g,m;if(u&&u!==h){let d=Math.floor(f/u),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,y=A.cache.get(S);y||(g=new c(o,d*u,i.count*u/l),y=new ui(g,u/l),A.cache.add(S,y)),m=new On(y,a,f%u/l,p)}else o===null?g=new c(i.count*a):g=new c(o,f,i.count*a),m=new sA(g,a,p);if(i.sparse!==void 0){let d=Jl.SCALAR,S=bs[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,C=new S(r[1],y,i.sparse.count*d),T=new c(r[2],_,i.sparse.count*a);o!==null&&(m=new sA(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,I=C.length;P<I;P++){let w=C[P];if(m.setX(w,T[P*a]),a>=2&&m.setY(w,T[P*a+1]),a>=3&&m.setZ(w,T[P*a+2]),a>=4&&m.setW(w,T[P*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let A=this.json,t=this.options,s=A.textures[e].source,r=A.images[s],o=this.textureLoader;if(r.uri){let a=t.manager.getHandler(r.uri);a!==null&&(o=a)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,A,t){let i=this,s=this.json,r=s.textures[e],o=s.images[A],a=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(A,t).then(function(l){l.flipY=!1,l.name=r.name||o.name||"",l.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(l.name=o.uri);let f=(s.samplers||{})[r.sampler]||{};return l.magFilter=md[f.magFilter]||rA,l.minFilter=md[f.minFilter]||ot,l.wrapS=gd[f.wrapS]||bt,l.wrapT=gd[f.wrapT]||bt,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==xA&&l.minFilter!==rA,i.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,A){let t=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let r=i.images[e],o=self.URL||self.webkitURL,a=r.uri||"",c=!1;if(r.bufferView!==void 0)a=t.getDependency("bufferView",r.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:r.mimeType});return a=o.createObjectURL(f),a});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let l=Promise.resolve(a).then(function(h){return new Promise(function(f,u){let p=f;A.isImageBitmapLoader===!0&&(p=function(g){let m=new dA(g);m.needsUpdate=!0,f(m)}),A.load(yn.resolveURL(h,s.path),p,void 0,u)})}).then(function(h){return c===!0&&o.revokeObjectURL(a),Tn(h,r),h.userData.mimeType=r.mimeType||Uv(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),h});return this.sourceCache[e]=l,l}assignTexture(e,A,t,i){let s=this;return this.getDependency("texture",t.index).then(function(r){if(!r)return null;if(t.texCoord!==void 0&&t.texCoord>0&&(r=r.clone(),r.channel=t.texCoord),s.extensions[ke.KHR_TEXTURE_TRANSFORM]){let o=t.extensions!==void 0?t.extensions[ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let a=s.associations.get(r);r=s.extensions[ke.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,a)}}return i!==void 0&&(r.colorSpace=i),e[A]=r,r})}assignFinalMaterial(e){let A=e.geometry,t=e.material,i=A.attributes.tangent===void 0,s=A.attributes.color!==void 0,r=A.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+t.uuid,a=this.cache.get(o);a||(a=new is,it.prototype.copy.call(a,t),a.color.copy(t.color),a.map=t.map,a.sizeAttenuation=!1,this.cache.add(o,a)),t=a}else if(e.isLine){let o="LineBasicMaterial:"+t.uuid,a=this.cache.get(o);a||(a=new ns,it.prototype.copy.call(a,t),a.color.copy(t.color),a.map=t.map,this.cache.add(o,a)),t=a}if(i||s||r){let o="ClonedMaterial:"+t.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let a=this.cache.get(o);a||(a=t.clone(),s&&(a.vertexColors=!0),r&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(o,a),this.associations.set(a,this.associations.get(t))),t=a}e.material=t}getMaterialType(){return HA}loadMaterial(e){let A=this,t=this.json,i=this.extensions,s=t.materials[e],r,o={},a=s.extensions||{},c=[];if(a[ke.KHR_MATERIALS_UNLIT]){let h=i[ke.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(o,s,A))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],GA),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(A.assignTexture(o,"map",h.baseColorTexture,fA)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(A.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(A.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=wA);let l=s.alphaMode||jl.OPAQUE;if(l===jl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===jl.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==st&&(c.push(A.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new te(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==st&&(c.push(A.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==st){let h=s.emissiveFactor;o.emissive=new Me().setRGB(h[0],h[1],h[2],GA)}return s.emissiveTexture!==void 0&&r!==st&&c.push(A.assignTexture(o,"emissiveMap",s.emissiveTexture,fA)),Promise.all(c).then(function(){let h=new r(o);return s.name&&(h.name=s.name),Tn(h,s),A.associations.set(h,{materials:e}),s.extensions&&bi(i,h,s),h})}createUniqueName(e){let A=aA.sanitizeNodeName(e||"");return A in this.nodeNamesUsed?A+"_"+ ++this.nodeNamesUsed[A]:(this.nodeNamesUsed[A]=0,A)}loadGeometries(e){let A=this,t=this.extensions,i=this.primitiveCache;function s(o){return t[ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,A).then(function(a){return xd(a,o,A)})}let r=[];for(let o=0,a=e.length;o<a;o++){let c=e[o],l=Lv(c),h=i[l];if(h)r.push(h.promise);else{let f;c.extensions&&c.extensions[ke.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=xd(new DA,c,A),i[l]={primitive:c,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){let A=this,t=this.json,i=this.extensions,s=t.meshes[e],r=s.primitives,o=[];for(let a=0,c=r.length;a<c;a++){let l=r[a].material===void 0?Pv(this.cache):this.getDependency("material",r[a].material);o.push(l)}return o.push(A.loadGeometries(r)),Promise.all(o).then(function(a){let c=a.slice(0,a.length-1),l=a[a.length-1],h=[];for(let u=0,p=l.length;u<p;u++){let g=l[u],m=r[u],d,S=c[u];if(m.mode===Pt.TRIANGLES||m.mode===Pt.TRIANGLE_STRIP||m.mode===Pt.TRIANGLE_FAN||m.mode===void 0)d=s.isSkinnedMesh===!0?new er(g,S):new Ge(g,S),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Pt.TRIANGLE_STRIP?d.geometry=$l(d.geometry,Lr):m.mode===Pt.TRIANGLE_FAN&&(d.geometry=$l(d.geometry,ms));else if(m.mode===Pt.LINES)d=new nr(g,S);else if(m.mode===Pt.LINE_STRIP)d=new fi(g,S);else if(m.mode===Pt.LINE_LOOP)d=new ir(g,S);else if(m.mode===Pt.POINTS)d=new sr(g,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&Iv(d,s),d.name=A.createUniqueName(s.name||"mesh_"+e),Tn(d,s),m.extensions&&bi(i,d,m),A.assignFinalMaterial(d),h.push(d)}for(let u=0,p=h.length;u<p;u++)A.associations.set(h[u],{meshes:e,primitives:u});if(h.length===1)return s.extensions&&bi(i,h[0],s),h[0];let f=new VA;s.extensions&&bi(i,f,s),A.associations.set(f,{meshes:e});for(let u=0,p=h.length;u<p;u++)f.add(h[u]);return f})}loadCamera(e){let A,t=this.json.cameras[e],i=t[t.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return t.type==="perspective"?A=new MA(Ur.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):t.type==="orthographic"&&(A=new ft(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),t.name&&(A.name=this.createUniqueName(t.name)),Tn(A,t),Promise.resolve(A)}loadSkin(e){let A=this.json.skins[e],t=[];for(let i=0,s=A.joints.length;i<s;i++)t.push(this._loadNodeShallow(A.joints[i]));return A.inverseBindMatrices!==void 0?t.push(this.getDependency("accessor",A.inverseBindMatrices)):t.push(null),Promise.all(t).then(function(i){let s=i.pop(),r=i,o=[],a=[];for(let c=0,l=r.length;c<l;c++){let h=r[c];if(h){o.push(h);let f=new be;s!==null&&f.fromArray(s.array,c*16),a.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',A.joints[c])}return new Ar(o,a)})}loadAnimation(e){let A=this.json,t=this,i=A.animations[e],s=i.name?i.name:"animation_"+e,r=[],o=[],a=[],c=[],l=[];for(let h=0,f=i.channels.length;h<f;h++){let u=i.channels[h],p=i.samplers[u.sampler],g=u.target,m=g.node,d=i.parameters!==void 0?i.parameters[p.input]:p.input,S=i.parameters!==void 0?i.parameters[p.output]:p.output;g.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),a.push(this.getDependency("accessor",S)),c.push(p),l.push(g))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l)]).then(function(h){let f=h[0],u=h[1],p=h[2],g=h[3],m=h[4],d=[];for(let S=0,y=f.length;S<y;S++){let _=f[S],C=u[S],T=p[S],P=g[S],I=m[S];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let w=t._createAnimationTracks(_,C,T,P,I);if(w)for(let x=0;x<w.length;x++)d.push(w[x])}return new xr(s,void 0,d)})}createNodeMesh(e){let A=this.json,t=this,i=A.nodes[e];return i.mesh===void 0?null:t.getDependency("mesh",i.mesh).then(function(s){let r=t._getNodeRef(t.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let a=0,c=i.weights.length;a<c;a++)o.morphTargetInfluences[a]=i.weights[a]}),r})}loadNode(e){let A=this.json,t=this,i=A.nodes[e],s=t._loadNodeShallow(e),r=[],o=i.children||[];for(let c=0,l=o.length;c<l;c++)r.push(t.getDependency("node",o[c]));let a=i.skin===void 0?Promise.resolve(null):t.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),a]).then(function(c){let l=c[0],h=c[1],f=c[2];f!==null&&l.traverse(function(u){u.isSkinnedMesh&&u.bind(f,Bv)});for(let u=0,p=h.length;u<p;u++)l.add(h[u]);return l})}_loadNodeShallow(e){let A=this.json,t=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=A.nodes[e],r=s.name?i.createUniqueName(s.name):"",o=[],a=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&o.push(a),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let l;if(s.isBone===!0?l=new ts:c.length>1?l=new VA:c.length===1?l=c[0]:l=new hA,l!==c[0])for(let h=0,f=c.length;h<f;h++)l.add(c[h]);if(s.name&&(l.userData.name=s.name,l.name=r),Tn(l,s),s.extensions&&bi(t,l,s),s.matrix!==void 0){let h=new be;h.fromArray(s.matrix),l.applyMatrix4(h)}else s.translation!==void 0&&l.position.fromArray(s.translation),s.rotation!==void 0&&l.quaternion.fromArray(s.rotation),s.scale!==void 0&&l.scale.fromArray(s.scale);return i.associations.has(l)||i.associations.set(l,{}),i.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let A=this.extensions,t=this.json.scenes[e],i=this,s=new VA;t.name&&(s.name=i.createUniqueName(t.name)),Tn(s,t),t.extensions&&bi(A,s,t);let r=t.nodes||[],o=[];for(let a=0,c=r.length;a<c;a++)o.push(i.getDependency("node",r[a]));return Promise.all(o).then(function(a){for(let l=0,h=a.length;l<h;l++)s.add(a[l]);let c=l=>{let h=new Map;for(let[f,u]of i.associations)(f instanceof it||f instanceof dA)&&h.set(f,u);return l.traverse(f=>{let u=i.associations.get(f);u!=null&&h.set(f,u)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,A,t,i,s){let r=[],o=e.name?e.name:e.uuid,a=[];Xn[s.path]===Xn.weights?e.traverse(function(f){f.morphTargetInfluences&&a.push(f.name?f.name:f.uuid)}):a.push(o);let c;switch(Xn[s.path]){case Xn.weights:c=$t;break;case Xn.rotation:c=Jt;break;case Xn.translation:case Xn.scale:c=jt;break;default:switch(t.itemSize){case 1:c=$t;break;case 2:case 3:default:c=jt;break}break}let l=i.interpolation!==void 0?Cv[i.interpolation]:ci,h=this._getArrayFromAccessor(t);for(let f=0,u=a.length;f<u;f++){let p=new c(a[f]+"."+Xn[s.path],A.array,h,l);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),r.push(p)}return r}_getArrayFromAccessor(e){let A=e.array;if(e.normalized){let t=wh(A.constructor),i=new Float32Array(A.length);for(let s=0,r=A.length;s<r;s++)i[s]=A[s]*t;A=i}return A}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(t){let i=this instanceof Jt?Mh:Ac;return new i(this.times,this.values,this.getValueSize()/3,t)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Nv(n,e,A){let t=e.attributes,i=new ht;if(t.POSITION!==void 0){let o=A.json.accessors[t.POSITION],a=o.min,c=o.max;if(a!==void 0&&c!==void 0){if(i.set(new R(a[0],a[1],a[2]),new R(c[0],c[1],c[2])),o.normalized){let l=wh(bs[o.componentType]);i.min.multiplyScalar(l),i.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new R,a=new R;for(let c=0,l=s.length;c<l;c++){let h=s[c];if(h.POSITION!==void 0){let f=A.json.accessors[h.POSITION],u=f.min,p=f.max;if(u!==void 0&&p!==void 0){if(a.setX(Math.max(Math.abs(u[0]),Math.abs(p[0]))),a.setY(Math.max(Math.abs(u[1]),Math.abs(p[1]))),a.setZ(Math.max(Math.abs(u[2]),Math.abs(p[2]))),f.normalized){let g=wh(bs[f.componentType]);a.multiplyScalar(g)}o.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}n.boundingBox=i;let r=new nt;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,n.boundingSphere=r}function xd(n,e,A){let t=e.attributes,i=[];function s(r,o){return A.getDependency("accessor",r).then(function(a){n.setAttribute(o,a)})}for(let r in t){let o=Sh[r]||r.toLowerCase();o in n.attributes||i.push(s(t[r],o))}if(e.indices!==void 0&&!n.index){let r=A.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});i.push(r)}return Ve.workingColorSpace!==GA&&"COLOR_0"in t&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ve.workingColorSpace}" not supported.`),Tn(n,e),Nv(n,e,A),Promise.all(i).then(function(){return e.targets!==void 0?Dv(n,e.targets,A):n})}var He=n=>document.getElementById(n),NA=He("screen"),Zn=He("menu"),Fv=He("places"),Ov=He("status"),vd=He("bar"),yd=He("pct"),Th=He("action"),Vr=new Set,Pd=[],Dd=[],eA=window.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in window&&navigator.maxTouchPoints>0,gt=eA;gt&&document.body.classList.add("touch");var Dt=()=>new Promise(n=>requestAnimationFrame(()=>setTimeout(n,0))),jA=new kt,EA=new MA(innerWidth>innerHeight?84:96,1,.026,120);EA.rotation.order="YXZ";var Ie={x:0,y:0,yaw:0,pitch:0,height:1.56},sn=Ur.clamp,iA,Cn,Kn,Ke,mt=-1,qt=-1,Ti=!1,Yn,pA=!0,It=!eA,tc=0,kr=!1,Id=0,pt=1.56,Ch=!1,Ph=0,$r="",Jr=0,_A,rc,$n,Pi=!0,nc=!0,lc=new Set,Md=!1,JA=0,Sd=0,Xt=innerWidth>innerHeight?84:96,Cs=Xt,qn=0,Gr=!1,Di=!1,TA={id:null,cx:0,cy:0,x:0,y:0,max:48},At=new Map,Ri=0,Jn=new Array(28).fill(!0),qr=new Float32Array(28).fill(1),Yr=!0,wd=new R,bd=new R,Ps=new Set,Ld=[[3,2],[3,2],[1,2],[1,8],[8,12],[1,7],[1,6],[1,4],[1,5],[1,0],[5,9],[9,10],[10,11],[15,16],[16,17],[13,18],[5,9]],Ci=[],Ud=()=>!1,Zr=[],En=null;function Bd(){try{En??=new(window.AudioContext||window.webkitAudioContext)}catch{}}function Nd(n){try{if(En||Bd(),!En)return;En.state==="suspended"&&En.resume();let e=En.currentTime,A=En.createOscillator(),t=En.createGain();A.type="triangle",A.frequency.setValueAtTime(n?920:640,e),A.frequency.exponentialRampToValueAtTime(n?220:150,e+.028),t.gain.setValueAtTime(.14,e),t.gain.exponentialRampToValueAtTime(1e-4,e+.032),A.connect(t),t.connect(En.destination),A.start(e),A.stop(e+.035)}catch{}}var Hv=[.03,.034,.04],Xr,Fd=new kt,zv=new ft(-1,1,1,-1,0,2);function nn(n,e){Ov.textContent=n,vd&&e!=null&&(vd.style.width=Math.round(sn(e,0,1)*100)+"%"),yd&&e!=null&&(yd.textContent=Math.round(sn(e,0,1)*100)+"%")}function hc(n){He("loader").hidden=!1,nn(n,1)}window.addEventListener("error",n=>{He("loader").hidden||hc("Error: "+(n.message||"unexpected script error"))});window.addEventListener("unhandledrejection",n=>{He("loader").hidden||hc("Load error: "+(n.reason?.message||String(n.reason||"unknown")))});function kv(){iA=new Ya({canvas:NA,antialias:!1,alpha:!1,powerPreference:eA?"default":"high-performance"}),NA.addEventListener("webglcontextlost",s=>{s.preventDefault(),hc("Graphics memory ran low on this device. Tap reload to reopen the house.")},!1),iA.shadowMap.enabled=!0,iA.shadowMap.type=Qo,iA.shadowMap.autoUpdate=!1,iA.shadowMap.needsUpdate=!1,iA.toneMapping=Vt,iA.outputColorSpace=fA;let n=iA.capabilities.maxTextureSize;n<8192&&console.warn("GPU maxTextureSize is",n,"(< 8192); baked light maps may downscale.");let e=iA.extensions.has("EXT_color_buffer_float"),A=iA.extensions.has("EXT_color_buffer_half_float");e&&iA.extensions.get("EXT_color_buffer_float"),A&&iA.extensions.get("EXT_color_buffer_half_float");let t=e||A;Cn=new IA(1,1,{type:t?XA:dt,depthTexture:new di(1,1),depthBuffer:!0});let i=new gn(Uint16Array.from(Wn.curve,Ks.toHalfFloat),Wn.curve.length,1,Vn,XA);i.minFilter=i.magFilter=rA,i.needsUpdate=!0,Kn=new OA({depthTest:!1,depthWrite:!1,uniforms:{img:{value:Cn.texture},depth:{value:Cn.depthTexture},pixel:{value:new te},projection:{value:new te},hq:{value:1},aa:{value:0},glow:{value:null},glare:{value:new R},curve:{value:i},look:{value:new Le(...Wn.white,Wn.colour)}},defines:{CURVE_FROM:Wn.from.toFixed(1),CURVE_TO:Wn.to.toFixed(1),CURVE_SIZE:Wn.curve.length.toFixed(1)},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 coord;
 uniform sampler2D img,depth,glow,curve;
 uniform vec4 look;
 uniform vec3 glare;
 uniform vec2 pixel,projection;
 uniform float hq,aa;
 vec3 viewPos(vec2 uv){
    float z=0.026/(1.-texture2D(depth,uv).r*(1.-0.026/120.));
    return vec3((uv-.5)*projection*z,-z);
 }
 vec3 tone(vec3 v){
    v*=look.rgb;
    v=max(mix(vec3(dot(v,vec3(.2126,.7152,.0722))),v,look.a),vec3(1e-7));
    v=clamp((log2(v)-CURVE_FROM)/(CURVE_TO-CURVE_FROM),0.,1.)*(1.-1./CURVE_SIZE)+.5/CURVE_SIZE;
    return vec3(texture2D(curve,vec2(v.r,.5)).r,texture2D(curve,vec2(v.g,.5)).r,texture2D(curve,vec2(v.b,.5)).r);
 }
 void main(){
    vec3 p=viewPos(coord);
    vec3 albedo=texture2D(img,coord).rgb;
    float occ=0.;
    if(hq>.5&&p.z>-9.){
      vec3 a=viewPos(coord+vec2(pixel.x,0))-p,b=p-viewPos(coord-vec2(pixel.x,0));
      vec3 c=viewPos(coord+vec2(0,pixel.y))-p,d=p-viewPos(coord-vec2(0,pixel.y));
      vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d)+vec3(.0000000001));
      float rnd=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      for(int i=0;i<16;i++){
        float q=(float(i)+.8)/16.;
        float t=float(i)*2.4+rnd*2.8;
        vec2 off=vec2(cos(t),sin(t))*(.008+.095*q*q)/projection/max(.45,-p.z);
        vec3 delta=viewPos(clamp(coord+off,vec2(.001),vec2(.999)))-p;
        float r=max(.001,length(delta));
        occ+=max(0.,dot(n,delta)/r-.055-.0012/r)*(1.-smoothstep(.03,.15,r));
      }
      occ=min(.18,occ*.028);
    }
    vec3 gAdd=texture2D(glow,coord).rgb*glare;
    vec3 rgb=tone(albedo*(1.-occ)+gAdd);
    if(aa>.5){
      vec3 luma=vec3(.299,.587,.114);
      float lM=dot(rgb,luma);
      vec3 cNW=tone(texture2D(img,coord+vec2(-pixel.x,-pixel.y)).rgb+gAdd);
      vec3 cNE=tone(texture2D(img,coord+vec2( pixel.x,-pixel.y)).rgb+gAdd);
      vec3 cSW=tone(texture2D(img,coord+vec2(-pixel.x, pixel.y)).rgb+gAdd);
      vec3 cSE=tone(texture2D(img,coord+vec2( pixel.x, pixel.y)).rgb+gAdd);
      float lNW=dot(cNW,luma),lNE=dot(cNE,luma),lSW=dot(cSW,luma),lSE=dot(cSE,luma);
      float lMin=min(lM,min(min(lNW,lNE),min(lSW,lSE)));
      float lMax=max(lM,max(max(lNW,lNE),max(lSW,lSE)));
      if(lMax-lMin>max(.0312,lMax*.125)){
        vec2 dir=vec2(-((lNW+lNE)-(lSW+lSE)),(lNW+lSW)-(lNE+lSE));
        float dR=max((lNW+lNE+lSW+lSE)*.03125,.0078125);
        float rcp=1./(min(abs(dir.x),abs(dir.y))+dR);
        dir=clamp(dir*rcp,vec2(-6.),vec2(6.))*pixel;
        vec3 rgbA=.5*(tone(texture2D(img,coord+dir*(1./3.-.5)).rgb+gAdd)+tone(texture2D(img,coord+dir*(2./3.-.5)).rgb+gAdd));
        vec3 rgbB=rgbA*.5+.25*(tone(texture2D(img,coord+dir*-.5).rgb+gAdd)+tone(texture2D(img,coord+dir*.5).rgb+gAdd));
        float lB=dot(rgbB,luma);
        rgb=(lB<lMin||lB>lMax)?rgbA:rgbB;
      }
    }
    vec2 xy=coord*2.-1.;
    rgb*=1.-.045*dot(xy,xy);
    rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
    gl_FragColor=vec4(rgb,1.);
 }`}),Xr=new Ja(eA),Fd.add(new Ge(new LA(2,2),Kn)),Dh()}function Dh(){let n=window.innerWidth,e=window.innerHeight,t=Math.min(devicePixelRatio,It?eA?2:1.2:eA?1.65:.85,(It?1920:eA?1400:1250)/Math.max(1,n));Cn.samples=It?Math.min(4,iA.capabilities.maxSamples):0,iA.setPixelRatio(t),iA.setSize(n,e,!1),Cn.setSize(NA.width,NA.height),Cn.dispose(),EA.aspect=n/Math.max(1,e),Ih(),Kn.uniforms.pixel.value.set(1/NA.width,1/NA.height),Kn.uniforms.hq.value=It?1:0,Kn.uniforms.aa.value=Cn.samples===0?1:0,Xr.resize(NA.width,NA.height),Kn.uniforms.glow.value=Xr.texture,Kn.uniforms.glare.value.fromArray(Hv).divideScalar(Xr.small.length),pA=!0}function Ih(){EA.fov=Cs,EA.updateProjectionMatrix();let n=2*Math.tan(EA.fov*Math.PI/360);Kn.uniforms.projection.value.set(n*EA.aspect,n),pA=!0}function Vv(n){$n=new Ge(new mr(56,48,24),new st({map:n,side:WA,depthWrite:!1,fog:!1,toneMapped:!1})),$n.renderOrder=10,$n.frustumCulled=!1,jA.add($n)}function Gv(){jA.environment=Ke.environment,_A=new gi(16775920,0,15,Math.PI/7.2,.42,1.6),_A.castShadow=!0,_A.shadow.mapSize.set(eA?512:1024,eA?512:1024),_A.shadow.bias=-4e-4,_A.shadow.normalBias=.02,_A.shadow.camera.near=.08,_A.shadow.camera.far=16,rc=new hA,jA.add(_A),jA.add(rc),_A.target=rc}function Wv(){!Yr||!_A.intensity&&_A.shadow.map||(wd.set(0,0,-1).applyQuaternion(EA.quaternion),bd.set(1,0,0).applyQuaternion(EA.quaternion),_A.position.copy(EA.position).addScaledVector(bd,.09),_A.position.y-=.08,rc.position.copy(EA.position).addScaledVector(wd,5),iA.shadowMap.needsUpdate=!0,Yr=!1)}function Od(){Ke.update(qr,Ct);for(let{lit:n,room:e}of Nh){let A=Ke.uniforms.roomMean.value[e];n.value=Math.min(1,(A.x+A.y+A.z)*Ke.uniforms.exposure.value)}for(let n of Ci){let e=qr[n.roomId];n.mat.emissiveIntensity=n.baseEmissive*e,n.mark.value=n.glow*e,n.baseColor&&n.mat.color.copy(n.baseColor).multiplyScalar(n.offDim+(1-n.offDim)*e)}}function uc(n){for(let{pane:e}of Rn)e.visible=!1;for(let e of Ci)e.point&&(e.mesh.visible=!1);uc.flash=_A.intensity,_A.intensity=0,$n&&$n.position.copy(n)}function Hd(){for(let n of Ci)n.point&&(n.mesh.visible=!0);_A.intensity=uc.flash}var Xv={14:4,19:15,20:15,18:17,21:10};function jn(n){return Xv[n]??n}var Kr=n=>ql(jn(n)).some(e=>Jn[e]);function Bh(){Dd.forEach((n,e)=>{if(!n)return;let A=Kr(e);n.hidden=!Ps.has(jn(e)),n.setAttribute("aria-pressed",String(A)),n.textContent=A?"\u{1F4A1}":"\u25CB",n.title=(A?"Turn OFF ":"Turn ON ")+Gt[e][0]+" light"});for(let n of Zr){let e=Jn[n.roomId];n.targetRot=e?.15:-.15;let A=n.bx-Ie.x,t=n.by-Ie.y;(eA||Math.hypot(A,t)>2.45||A*Math.sin(Ie.yaw)+t*Math.cos(Ie.yaw)<=0)&&(n.rocker.rotation.x=n.targetRot),n.ledMat.emissive.setHex(e?16767886:6035470),n.ledMat.emissiveIntensity=e?.95:.35}jr()}function jr(){let n=jn(qt>=0?qt:mt>=0?mt:3),e=He("m-light"),A=He("m-flash"),t=He("m-crouch");e&&e.classList.toggle("active",Kr(n)&&Ps.has(n)),A&&A.classList.toggle("active",!!(_A&&_A.intensity>0)),t&&t.classList.toggle("active",Di)}function Lh(n,e){let A=jn(n);if(!Ps.has(A)){$r=Gt[n][0]+" has no lamp",Jr=performance.now()+1200;return}zd(ql(A),e,Gt[A][0]+" light")}function zd(n,e,A){for(let t of n)Jn[t]=e,qr[t]=+e;Pi=!0,JA=performance.now(),Bh(),Nd(e),$r=A+"  \xB7  "+(e?"ON":"OFF"),Jr=JA+1200}function Eh(n){for(let e of Ps)Jn[e]=n,qr[e]=+n;qr[22]=+n,Pi=!0,JA=performance.now(),Nd(n),n||(_A.intensity=16),$r=n?"All room lights  \xB7  ON":"All room lights  \xB7  OFF (Flashlight ON)",Jr=JA+1500,Bh()}function kd(){_A.intensity=_A.intensity>0?0:16,JA=performance.now(),$r="Flashlight  \xB7  "+(_A.intensity>0?"ON":"OFF"),Jr=JA+1200,jr(),pA=!0}var Nh=[];function Vd(n,e){n.uniforms.lit={value:1},n.fragmentShader=`uniform float lit;
`+n.fragmentShader,Nh.push({lit:n.uniforms.lit,room:e})}var Rn=[];function Ei(n,e,A,t,i,s,r,o=0,a=!1){let c=new bn(a?new pi(i/2,48):new LA(i,s),{textureWidth:eA?512:1024,textureHeight:eA?360:720,color:13291728,clipBias:0,multisample:eA?0:4});c.material.fragmentShader=c.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","blendOverlay( base.rgb, color ), max(1.,.8*base.a)"),c.position.set(e,t,-A),c.rotation.y=r*Math.PI/180,c.rotation.x=o*Math.PI/180,c.visible=!1,Rn.push({pane:c,room:n}),jA.add(c)}function Rh(n,e,A,t,i,s,r=jA){let o=new bn(e,{textureWidth:512,textureHeight:352,multisample:0});o.position.set(A,i,-t),o.rotation.y=s;let a=o.material;a.transparent=!0,a.depthWrite=!1,o.renderOrder=2,a.vertexShader=`varying vec3 rayToEye;
`+a.vertexShader.replace("#include <logdepthbuf_vertex>",`
   rayToEye=normalize(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
   rayToEye.z=dot(rayToEye,mat3(modelMatrix)*vec3(0.,0.,1.));
   #include <logdepthbuf_vertex>
 `),a.fragmentShader=`varying vec3 rayToEye;
`+a.fragmentShader.replace("vec4( blendOverlay( base.rgb, color ), 1.0 )","vec4(vec3(.008,.012,.014)*lit+.73*base.rgb, .29+.52*pow(1.-clamp(rayToEye.z,0.,1.),3.))"),Vd(a,n),r.add(o),Rn.push({pane:o,room:n})}var qv=new Set(["3,13","2,15","17,18","10,21","0,21","9,10","10,11","11,21","5,9","15,16","16,17","13,17","13,18","3,18"]);function Yv(n,e,A,t){return n>e&&([n,e]=[e,n]),qv.has(n+","+e)?!0:Ct.some((i,s)=>{let[r,o]=Ld[s];if(i.t<.01||Math.min(r,o)!==n||Math.max(r,o)!==e)return!1;let[a,c]=Or(i,A,t,0);return Math.hypot(A-a,t-c)<.16})}function Zv(n){let e=EA.position;if(!n.points){n.pane.updateWorldMatrix(!0,!1),n.pane.geometry.computeBoundingBox();let{min:t,max:i}=n.pane.geometry.boundingBox;n.points=[0,.17,.33,.5,.67,.83,1].map(s=>new R(t.x+(i.x-t.x)*s,(t.y+i.y)/2,.05))}let A=new R;return n.points.some(t=>{A.copy(t).applyMatrix4(n.pane.matrixWorld);let i=Math.ceil(Math.hypot(A.x-e.x,A.z-e.z)/.05),s=Ke.roomAt(e.x,e.z);for(let r=1;r<=i;r++){let o=e.x+(A.x-e.x)*r/i,a=e.z+(A.z-e.z)*r/i,c=Ke.roomAt(o,a);if(c===s||c===255||s===255){s=c;continue}if(!Yv(s,c,o,-a))return!1;s=c}return!0})}function Gd(){if(Md)return;Md=!0,Ei(2,1.218,-.124,1.327,.53,.905,0),Ei(6,1.307,6.83,1.536,.624,.809,0),Ei(8,2.017,1.11,1.519,.697,.815,-90),Ei(0,1.744,10.11,1.18,.35,.776,0),Ei(0,1.166,9.814,1.096,.337,.337,0,-6,!0),Ei(4,-2.386,1.485,.947,1.304,.368,180),Ei(5,-.801,6.9,1.24,1.002,.868,-90);let n=new LA(.394,2.225),e=new bn(Qa([n,n.clone().translate(1.353,0,0)]),{textureWidth:eA?512:1024,textureHeight:eA?360:720,color:11383731,multisample:eA?0:4});e.position.set(-2.915,1.171,3.281),jA.add(e),Rn.push({room:13,pane:e});let A=Qa([-1,1].flatMap(r=>[new LA(.038,.857).translate(.428*r,0,0),new LA(.825,.037).translate(0,.411*r,0)])),t=new bn(A,{textureWidth:512,textureHeight:384,color:9606808,multisample:0});t.position.set(2.536,1.961,5.536),t.rotation.y=-Math.PI/2,Rn.push({room:3,pane:t}),jA.add(t);let i=new bn(new LA(1.437,.807),{textureWidth:512,textureHeight:384,multisample:0});i.material.fragmentShader=i.material.fragmentShader.replace("blendOverlay( base.rgb, color )","vec3(.006,.007,.012)*lit+.053*min(base.rgb,vec3(1.6))"),Vd(i.material,3),i.position.set(2.3924,.953,5.536),i.rotation.y=-Math.PI/2,Rn.push({room:3,pane:i}),jA.add(i);let s=Qa([0,1,2,3].map(r=>{let o=r%2===1?.048:.021;return new LA(.685-.06-o*2,1.35-.061-o*2).translate((1.5-r)*.685,0,0)}));Rh(10,s,-3.42,9.926,1.485,Math.PI),Rh(10,new LA(.628,1.434),-.008,-.404,1.319,-Math.PI/2,Ct[12].obj),Rh(21,new LA(.466,.969),-1.33,13.344,1.614,0);for(let{pane:r}of Rn){r.visible=!1;let o=r.onBeforeRender;r.onBeforeRender=function(...a){let c=Rn.filter(l=>l.pane.visible&&l.pane!==r);for(let l of c)l.pane.visible=!1;try{o.apply(this,a)}finally{for(let l of c)l.pane.visible=!0}}}if(Ke)for(let{lit:r,room:o}of Nh){let a=Ke.uniforms.roomMean.value[o];r.value=Math.min(1,(a.x+a.y+a.z)*Ke.uniforms.exposure.value)}}function Kv(){let n=new Et(.082,.082,.0055),e=new Et(.072,.072,.0045),A=new Et(.053,.053,.002),t=new Et(.049,.049,.0055),i=new Et(.012,.0018,.0015);Kl.forEach(({room:s,label:r,at:[o,a,c],face:[l,h],size:f=[1,1]},u)=>{let p=new VA;p.position.set(o+l*.002,c,-(a+h*.002)),p.rotation.y=Math.atan2(l,-h),p.scale.set(...f,1);let g=new HA({color:2368031,roughness:.75,metalness:.02}),m=new HA({color:15460061,roughness:.36,metalness:.03}),d=new HA({color:15920870,roughness:.3,metalness:.03}),S=new HA({color:16184300,roughness:.26,metalness:.03}),y=new Ge(n,m);y.position.z=.0025;let _=new Ge(e,d);_.position.z=.0052;let C=new Ge(A,g);C.position.z=.007;let T=new VA;T.position.z=.0082,T.rotation.x=.15;let P=new Ge(t,S),I=new HA({color:2630946,emissive:16767886,emissiveIntensity:.95,roughness:.35}),w=new Ge(i,I);w.position.set(0,-.017,.0028),T.add(P,w),p.add(y,_,C,T),jA.add(p);for(let x of[g,m,d,S,I])Ke.hook(x,Ke.spots[u]);Zr.push({roomId:s,label:r,bx:o,by:a,bz:c,nx:l,ny:h,group:p,rocker:T,targetRot:.15,rimMat:d,ledMat:I})});for(let{group:s,name:r,at:[o,a,c],face:[l,h],reach:f}of sd){let u=new HA;Zr.push({roomId:s,label:r,screen:!0,reach:f,bx:o,by:a,bz:c,nx:l,ny:h,group:null,rocker:new VA,targetRot:0,rimMat:u,ledMat:u})}}var Ts=null;function Wd(){let{x:n,y:e,height:A,yaw:t,pitch:i}=Ie,s=Math.cos(i),r=Math.sin(i),o=Math.sin(t)*s,a=Math.cos(t)*s,c=r,l=null,h=9;for(let g of Zr){let m=g.bx-n,d=g.by-e,S=g.bz-A,y=Math.hypot(m,d,S);if(y>2.45||y<.1)continue;let _=(m*o+d*a+S*c)/y,C=y*Math.sqrt(Math.max(0,1-_*_)),T=-(m*g.nx+d*g.ny)/Math.max(.001,Math.hypot(m,d));if(_<(gt||g.reach?.88:.92)||C>(g.reach??(gt?.24:.18))||T<.08)continue;let P=C+.15*y;P<h&&(h=P,l=g)}if(l)return{type:"switch",sw:l};let f=null,u=3,p=[[9],[2,3,5,6,7,8,9],[0,1,2],[0,1,15],[7],[8,10,16],[6],[5],[3,4],[10,11,16],[11,12],[12],[4],[0,1,15],[],[13],[13,14],[14],[15],[],[],[]];for(let g of p[qt]||[]){let m=Ct[g],d=m.x+.5*m.dx-n,S=m.y+.5*m.dy-e,[y,_]=Or(m,n,e),C=Math.max(.001,Math.hypot(d,S)),T=(d*Math.sin(t)+S*Math.cos(t))/C,P=((y-n)*Math.sin(t)+(_-e)*Math.cos(t))/Math.max(.001,Math.hypot(n-y,e-_));if(Math.max(T,P)<.73||C>1.67)continue;let I=Math.min(C,Math.hypot(n-y,e-_))+.82*(1-Math.max(T,P));I<1.61&&I<u&&(f=m,u=I)}return f?{type:"door",door:f}:null}var Xd=n=>n.label+(/(lights|chandelier|strip|lamp|screen)$/.test(n.label)?"":" light");function oc(){let n=Wd();if(!n)return!1;if(n.type==="switch"){let{roomId:e}=n.sw;return zd(id(e),!Jn[e],Xd(n.sw)),!0}return n.door.on=!n.door.on,pA=!0,!0}function $v(n){for(let e of Ct){if(e.t===+e.on)continue;let A=e.t+sn(+e.on-e.t,-n*1.61,n*1.61),[t,i]=Or(e,Ie.x,Ie.y,A);Math.hypot(Ie.x-t,Ie.y-i)<Vl+.019?(e.on=!e.on,Id=performance.now()+1300):(e.t=A,e.obj.rotation.y=(e.t-e.init)*e.angle,Pi=!0,Yr=!0,lc.add(e)),pA=!0}}var Wr;function Jv(n){n.scene.updateMatrixWorld(!0);let e=new Map,A=[],t=new KA({name:"window glass",color:0,roughness:.04,metalness:0,ior:1.8,transparent:!0,blending:Tr,depthWrite:!1,side:wA}),i=(o,a)=>{o.geometry.computeBoundingBox();let c=new R;o.geometry.boundingBox.getCenter(c).applyMatrix4(o.matrixWorld);let l=c.x,h=-c.z;return/dining bulb/i.test(a)?Wl:/Foyer shafts/i.test(a)?Xl:/\.001/i.test(a)&&h>-6.6&&h<-2.4&&l<0||l<-.55&&l>-4&&h>-6.5&&h<-2.54?13:jn(kl(l,h))},s=o=>{let a=o.attributes.position,c=o.index,l=new R,h=new R,f=new R,u=0;for(let p=0;p<(c?c.count:a.count);p+=3)l.fromBufferAttribute(a,c?c.getX(p):p),h.fromBufferAttribute(a,c?c.getX(p+1):p+1).sub(l),f.fromBufferAttribute(a,c?c.getX(p+2):p+2).sub(l),u+=h.cross(f).length()/2;return u},r=(o,a,c,l=.22)=>{let h=o.material,f=h.userData.mark={value:0};Ci.push({mesh:o,mat:h,mark:f,flux:s(o.geometry)*c*(.2126*h.emissive.r+.7152*h.emissive.g+.0722*h.emissive.b),roomId:a,baseEmissive:c,point:!/Cove|led/i.test(o.material.name),baseColor:o.material.color?o.material.color.clone():null,offDim:l})};n.scene.traverse(o=>{if(o.isLight){A.push(o);return}let a=n.parser.associations.get(o)?.nodes,c=n.parser.json.nodes[a]?.name||o.userData.name||o.parent?.userData.name||"";if(c&&!e.has(c)&&e.set(c,o),c==="Silk / balcony sliding net"&&(Wr={mesh:o,center:o.position.x}),!o.isMesh)return;let l=o.material,h=l.name==="TerraceSpeckle";l.map&&(l.map.anisotropy=Math.min(h?2:eA?4:6,iA.capabilities.getMaxAnisotropy())),l.normalMap&&(l.normalMap.anisotropy=Math.min(h?1:eA?2:3,iA.capabilities.getMaxAnisotropy()));let f=l.color;if("transmission"in l&&l.transmission>0&&Math.min(f.r,f.g,f.b)>.88&&l.roughness<.1&&l.name!=="living_walls_bead"&&(Object.assign(l,{transmission:0,transparent:!0,opacity:.04,roughness:.03,ior:1.8,depthWrite:!1}),f.setRGB(0,0,0),l.userData.glass=!0),"transmission"in l&&l.transmission>0&&(l.transmission=0,l.transparent=!0,l.opacity=l.name==="k7JugPET"?.45:l.name==="living_walls_drop"?.58:l.name.includes("Smoke")||l.name==="Hammered"||l.name==="Wash6Ripple"||l.name==="frost"?.56:.16,l.depthWrite=!1,l.envMapIntensity=1.55,o.castShadow=!1),(l.name==="living_walls_goldplate"||l.name==="living_walls_goldrim"||l.name==="chrome"||l.name==="bathChrome"||l.name==="foyerChrome"||l.name==="silverFrame"||l.name==="Brushed"||l.name==="screen"||l.name==="Oak"||l.name==="Stone"||l.name==="BathTile"||l.name==="Kitchen6Marble")&&(l.envMapIntensity=l.name==="living_walls_goldplate"||l.name==="screen"?1.5:1.15),o.castShadow=!["light","Sky","blue","glass","frost","chrome","living_walls_goldplate","living_walls_goldrim","living_walls_rose","living_walls_drop","living_walls_bead","living_walls_goldcap"].includes(l.name)&&!/pendant|chandelier|ceiling rose|stepped plaster medallion/i.test(c),o.receiveShadow=!0,l.name==="Void"||/^Light switches/i.test(c)||/^Light switches/i.test(o.parent?.name||"")){o.visible=!1;return}if(l.name==="night"){o.material=t,o.castShadow=!1,o.receiveShadow=!1;return}if(l.name==="Sky"&&(o.castShadow=!1,o.receiveShadow=!1,l.side=wA,l.map&&(o.material=new st({map:l.map,side:wA}))),(l.name==="Lace"||l.name==="v7_living_sheer"||l.name==="v7_foyer_voile"||l.name==="v7_kitchen_sheer_leaf"||l.name==="living_walls_voile"||l.name==="living_walls_satin"||l.name==="parlour_folding_lace")&&(l.emissive&&(l.emissive.setHex(0),l.emissiveIntensity=0),(l.name==="Lace"||l.name==="v7_living_sheer"||l.name==="v7_foyer_voile"||l.name==="v7_kitchen_sheer_leaf")&&(l.transparent=!0,l.opacity=l.name==="v7_foyer_voile"?.86:l.name==="v7_kitchen_sheer_leaf"?.66:l.name==="Lace"?.84:.95,l.depthWrite=l.opacity>.9,l.side=wA,l.forceSinglePass=!0,o.castShadow=!1)),l.name==="Hammered"&&(l.transparent=!0,l.opacity=.72,l.roughness=.2,l.depthWrite=!1,l.side=wA,o.castShadow=!1),l.transparent&&l.opacity<.85&&(l.depthWrite=!1,o.castShadow=!1),l.name==="Souvenirs"&&(l.roughness=.43),["GiltDial","MapleKeys","MaroonUnit","DoorInsert","CameraWood","LogSlice"].includes(l.name)&&(l.roughness=.56,"clearcoat"in l&&(l.clearcoat=.04)),l.name==="ice"&&/fluted blue glass/.test(c)){o.material=new HA({name:"ice",color:7314872,emissive:9819391,roughness:.2,side:wA}),o.material.userData.extra={key:"flutes",apply(p){p.vertexShader=`varying vec2 vLocalXZ;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLocalXZ=position.xz;`),p.fragmentShader=`varying vec2 vLocalXZ;
`+p.fragmentShader.replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          totalEmissiveRadiance*=.79+.79*smoothstep(.13,.238,length(vLocalXZ))+.13*cos(36.*atan(vLocalXZ.y,vLocalXZ.x));
        `)}},r(o,2,1,1);return}if(/^desk_screen_/.test(l.name)){let p=l.clone();o.material=p,p.emissiveMap=p.map,p.map=null,p.emissive.set(16777215),p.color.setRGB(.012,.012,.014),p.roughness=.22,p.emissiveIntensity=1.15,r(o,rd(l.name),1.15,1),Object.assign(Ci.at(-1),{screen:!0,point:!1});return}let u=/Pendant|Bedroom light|opal ceiling|Gallery ceiling|surface lamp|exterior oval lamp|lamp holder|Foyer shafts/i.test(c);if((["light","living_walls_led","lightCove","milkGlass","sconce","fluoro","opal","honeyGlass","living_walls_drop","living_walls_plate"].includes(l.name)||l.name==="white"&&u)&&!/Television|Cable management/i.test(c)){let p=l.clone();o.material=p;let g=p.emissiveIntensity||0,m=.25;l.name==="light"?(p.emissive.set(16774622),g=5.1,m=.18):l.name==="living_walls_led"?(p.emissive.set(16774885),g=Math.max(g,2.4),m=.16):l.name==="white"&&/Pendant|dining bulb/i.test(c)?(p.emissive.set(16773078),g=.49,m=.28):l.name==="honeyGlass"?(p.emissive.set(16761429),g=.49,m=.35):l.name==="living_walls_drop"?(p.envMapIntensity=1.58,p.roughness=.12,g=.36,m=.45):l.name==="living_walls_plate"?(p.emissive.set(16760652),g=.28,m=.65):l.name==="lightCove"?(g=Math.max(g,1.8),m=.18):l.name==="opal"||l.name==="milkGlass"||l.name==="fluoro"?(g=Math.max(g,1.6),m=.22):m=.32,p.emissiveIntensity=g,r(o,i(o,c),g,m)}if(l.name==="mirror"&&(l.roughness=.18,l.envMapIntensity=1.52),(l.name==="study_arm_grey"||l.name==="study_arm_side")&&(l.envMapIntensity=1.55),l.name==="study_notes"&&l.color.setRGB(.96,.927,.81),l.name==="parlour_folding_lace"&&(l.alphaTest=.17,l.depthWrite=!0,l.side=wA,l.forceSinglePass=!0),l.name==="blue"||l.name==="v7_foyer_zapper"){let p=l.clone();o.material=p,l.name==="blue"?p.emissive.set(15615):(p.emissive.set(16777215),p.emissiveMap||(p.emissiveMap=p.map)),p.emissiveIntensity=l.name==="blue"?2:5,r(o,22,p.emissiveIntensity,.3)}});for(let o of A)o.parent?.remove(o);for(let o of Ci){let a=Ke.lampPower(o.roomId),c=Ci.reduce((l,h)=>l+(h.roomId===o.roomId?h.flux:0),0);o.glow=o.mat.transparent||!c?0:o.roomId===22?5:2+Math.min(150,4*Math.PI*a/c),o.screen&&(o.glow=.5)}Ct.forEach((o,a)=>{if(o.obj=e.get(o.label+" / "+(a===1?"paired":"hinged")+" leaf"),!o.obj)throw Error("Missing door "+o.label)}),jA.add(n.scene)}function jv(n){let e=new Set,A=t=>{!t||e.has(t)||(e.add(t),t.onUpload(function(){this.array=null}))};n.traverse(t=>{if(!t.isMesh||!t.geometry)return;let i=t.geometry;i.boundingSphere||i.computeBoundingSphere(),i.boundingBox||i.computeBoundingBox();for(let s in i.attributes)A(i.attributes[s]);A(i.index)})}function ic(n){Fh(),Yr=!0,JA=performance.now();let[,e,A,t,i,s]=Gt[n];for(let r of Ct){let o=(n===17||n===18)&&r===Ct[14]?1:r.init;r.t!==o&&(Pi=!0,lc.add(r)),r.on=!!o,r.t=o,r.obj.rotation.y=(o-r.init)*r.angle}if(Object.assign(Ie,{x:e,y:A,yaw:Math.atan2(t-e,i-A),pitch:s,height:Ch?pt:n===7?1.29:pt}),mt=n,qt=-1,pA=!0,Ph=0,Di=!1,Rs(!1),He("room").textContent=Gt[n][0],jr(),NA.focus(),Ke&&Ke.queue.length){let r=jn(n),o=Ke.queue.indexOf(r);o>0&&(Ke.queue.splice(o,1),Ke.queue.unshift(r),Ke.step=0)}}function Rs(n){Zn.hidden=!n,n&&(document.exitPointerLock?.(),Fh()),Pd.forEach((e,A)=>e.setAttribute("aria-current",String(A===mt)))}function Fh(){Vr.clear(),Yn=null,Gr=!1,At.clear(),Ri=0,TA.id=null,TA.x=TA.y=0,Uh()}function sc(n,e){if(!n&&!e)return;JA=performance.now();let A=Cs/Math.max(30,Xt);Ie.yaw+=n*.0022*A,Ie.pitch=sn(Ie.pitch-e*.0022*A,-1.47,1.47),pA=!0}function Uh(){let n=He("joy-knob");n&&(n.style.transform=`translate(${TA.x*TA.max}px, ${TA.y*TA.max}px)`)}function Qv(){let n=He("joy-pad");if(n){let t=s=>{let r=n.getBoundingClientRect(),o=r.left+r.width/2,a=r.top+r.height/2,c=s.clientX-o,l=s.clientY-a,h=Math.hypot(c,l);h>TA.max&&(c=c/h*TA.max,l=l/h*TA.max),TA.x=c/TA.max,TA.y=l/TA.max,Uh()};n.addEventListener("pointerdown",s=>{if(Zn.hidden){s.preventDefault(),s.stopPropagation(),JA=performance.now(),TA.id=s.pointerId;try{n.setPointerCapture(s.pointerId)}catch{}t(s)}}),n.addEventListener("pointermove",s=>{s.pointerId===TA.id&&(s.preventDefault(),s.stopPropagation(),JA=performance.now(),t(s))});let i=s=>{s.pointerId===TA.id&&(TA.id=null,TA.x=TA.y=0,Uh())};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i)}He("m-use")?.addEventListener("click",t=>{t.stopPropagation(),oc()}),He("m-flash")?.addEventListener("click",t=>{t.stopPropagation(),kd()}),He("m-light")?.addEventListener("click",t=>{t.stopPropagation();let i=jn(qt>=0?qt:mt>=0?mt:3);Lh(i,!Kr(i))}),He("m-crouch")?.addEventListener("click",t=>{t.stopPropagation(),Di=!Di,jr(),pA=!0});let e=He("fullscreen");e&&(document.documentElement.requestFullscreen?(e.onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.().catch(()=>{})},document.addEventListener("fullscreenchange",()=>{e.textContent=document.fullscreenElement?"Exit Full":"Fullscreen"})):e.hidden=!0);let A=He("touch-toggle");A&&(A.textContent=gt?"Touch HUD: ON":"Touch HUD: OFF",A.onclick=()=>{gt=!gt,document.body.classList.toggle("touch",gt),A.textContent=gt?"Touch HUD: ON":"Touch HUD: OFF"})}function ey(){let n=[7,9,1,2,4,6,5,3,10,11,8,12,13,14,15,16,17,18,19,20,21,22],e=["07","09","01","02","04","06","05","03","10","11","08","12","13","14","15","16","17","18","19","20","21","22"];Gt.forEach(([u],p)=>{let g=document.createElement("div");g.className="place-row",g.style.order=n[p];let m=document.createElement("button");m.className="jump",m.innerHTML="<span>"+e[p]+"</span>"+u,m.onclick=()=>ic(p);let d=document.createElement("button");d.className="sw",d.setAttribute("aria-pressed","true"),d.textContent="\u{1F4A1}",d.title="Toggle "+u+" light",d.onclick=S=>{S.stopPropagation(),Lh(p,!Kr(p))},g.appendChild(m),g.appendChild(d),Pd.push(m),Dd.push(d),Fv.appendChild(g)});let A=He("fov");A.value=String(Math.round(Xt));let t=()=>{Xt=Number(A.value),Cs=sn(Xt-(Xt-34)*(Gr?Math.max(qn,.72):qn),32,Xt),He("degrees").textContent=Xt+"\xB0",Ih()};A.oninput=t,t(),He("all-on").onclick=()=>Eh(!0),He("all-off").onclick=()=>Eh(!1);let i=He("eye"),s=He("heightval"),r=(u,p=!0)=>{pt=sn(Number(u),.5,2.35),p&&(Ch=!0),i&&(i.value=pt.toFixed(2)),s&&(s.textContent=pt.toFixed(2)+" m"),pA=!0};i&&(i.value=pt.toFixed(2),s&&(s.textContent=pt.toFixed(2)+" m"),i.oninput=()=>{r(i.value,!0),Ie.height=pt}),He("rooms").onclick=()=>Rs(!0),He("close").onclick=()=>Rs(!1);let o=He("quality");o.textContent=It?"High detail":"Performance",o.onclick=()=>{It=!It,It&&Gd(),o.textContent=It?"High detail":"Performance",Dh()},He("reset").onclick=()=>ic(mt),Qv(),window.addEventListener("resize",Dh),window.addEventListener("blur",Fh),window.addEventListener("keydown",u=>{if(!(u.ctrlKey||u.metaKey||u.altKey)){if(u.code==="Escape"){Rs(!1);return}if(u.code==="KeyM"&&!u.repeat){Rs(Zn.hidden);return}if(Zn.hidden){if(u.code==="KeyR"){ic(3);return}if(u.code==="KeyH"&&!u.repeat){kr=!kr,pA=!0;return}if(u.code==="KeyE"&&!u.repeat&&oc(),u.code==="KeyF"&&!u.repeat){kd();return}if(u.code==="KeyL"&&!u.repeat){let p=jn(qt>=0?qt:mt>=0?mt:3);Lh(p,!Kr(p));return}if(u.code==="KeyK"&&!u.repeat){let p=[...Ps].some(g=>Jn[g]);Eh(!p);return}(u.code.startsWith("Arrow")||u.code==="PageUp"||u.code==="PageDown")&&u.preventDefault(),Vr.add(u.code)}}}),window.addEventListener("keyup",u=>Vr.delete(u.code)),document.addEventListener("pointerlockchange",()=>{Ti=document.pointerLockElement===NA,Yn=null,document.body.classList.toggle("playing",Ti),He("start").textContent=Ti?"Mouse to look":"Click to look around",Ti||(Vr.clear(),kr=!1),tc=performance.now()}),NA.addEventListener("contextmenu",u=>u.preventDefault()),NA.addEventListener("pointerdown",u=>{if(!Zn.hidden){Rs(!1);return}if(u.pointerType==="touch"){gt||(gt=!0,document.body.classList.add("touch")),u.preventDefault(),JA=performance.now();try{NA.setPointerCapture(u.pointerId)}catch{}if(At.set(u.pointerId,{x:u.clientX,y:u.clientY,t:JA,moved:0,tap:!0}),At.size>=2){for(let m of At.values())m.tap=!1;let[p,g]=[...At.values()];Ri=Math.hypot(p.x-g.x,p.y-g.y)}return}if(u.button===2){Gr=!0,pA=!0;return}if(Ti){u.button===0&&oc();return}if(Yn={x:u.clientX,y:u.clientY},u.pointerType==="mouse")try{NA.requestPointerLock?.()?.catch(()=>{})}catch{}}),NA.addEventListener("pointermove",u=>{if(u.pointerType==="touch"){let p=At.get(u.pointerId);if(!p)return;u.preventDefault(),JA=performance.now();let g=u.clientX-p.x,m=u.clientY-p.y;if(p.moved+=Math.hypot(g,m),p.x=u.clientX,p.y=u.clientY,At.size===2){let[d,S]=[...At.values()],y=Math.hypot(d.x-S.x,d.y-S.y);Ri>0&&(qn=sn(qn+(y-Ri)*.004,0,1),pA=!0),Ri=y}else At.size===1&&sc(g*1.55,m*1.45);return}});let a=u=>{let p=At.get(u.pointerId);if(p){if(At.delete(u.pointerId),JA=performance.now(),At.size<2&&(Ri=0),At.size===2){let[g,m]=[...At.values()];Ri=Math.hypot(g.x-m.x,g.y-m.y)}u.type==="pointerup"&&p.tap&&p.moved<8&&JA-p.t<260&&Zn.hidden&&oc()}};NA.addEventListener("pointerup",a),NA.addEventListener("pointercancel",a),NA.addEventListener("lostpointercapture",a),window.addEventListener("pointerup",u=>{u.button===2&&(Gr=!1,pA=!0),Yn=null}),NA.addEventListener("wheel",u=>{Zn.hidden&&(u.preventDefault(),qn=sn(qn+(u.deltaY<0?.14:-.14),0,1),pA=!0)},{passive:!1}),document.addEventListener("pointermove",u=>{u.pointerType!=="touch"&&(Ti?sc(u.movementX,u.movementY):Yn&&(sc(u.clientX-Yn.x,u.clientY-Yn.y),Yn={x:u.clientX,y:u.clientY}))}),ic(3),Pi=!1,nc=!1,eA&&Ke.stale({x:Ie.x,y:Ie.height,z:-Ie.y},[...Array(22).keys()].filter(u=>u!==3));let c=performance.now(),l=!0,h=null;function f(u){let p=sn((u-c)*.001,.001,.084);c=u;let g=q=>Number(Vr.has(q)),m=g("KeyW")-g("KeyS"),d=g("KeyD")-g("KeyA"),S=g("ArrowRight")-g("ArrowLeft"),y=g("ArrowDown")-g("ArrowUp");(S||y)&&sc(S*p*715,y*p*509);let _=-TA.y,C=TA.x,T=Math.hypot(_,C);if(m||d){let q=p*(g("ShiftLeft")?2.74:g("KeyC")||Di?.838:1.565)/Math.hypot(m,d),z=Math.sin(Ie.yaw),ee=Math.cos(Ie.yaw);Gl(Ie,(m*z+d*ee)*q,(m*ee-d*z)*q),pA=!0}else if(T>.08){let q=Di?.95:(T>.86?2.45:1.65)*Math.min(1,T),z=p*q/T,ee=Math.sin(Ie.yaw),le=Math.cos(Ie.yaw);Gl(Ie,(_*ee+C*le)*z,(_*le-C*ee)*z),pA=!0}let P=(g("KeyQ")||g("PageUp")||g("BracketRight")||g("Equal"))-(g("KeyZ")||g("PageDown")||g("BracketLeft")||g("Minus"));P&&(r(pt+P*p*.85,!0),Ie.height=pt,Ph=u+1100,tc=u);let I=g("KeyC")||Di?Math.max(.42,pt-.53):mt===7&&!m&&!d&&T<=.08&&!Ch?1.29:pt;Math.abs(I-Ie.height)>.002&&(Ie.height+=(I-Ie.height)*Math.min(1,p*12),pA=!0);let w=Gr||g("KeyV")?Math.max(qn,.72):qn,x=sn(Xt-(Xt-34)*w,32,Xt);Math.abs(x-Cs)>.03&&(Cs+=(x-Cs)*Math.min(1,p*10),Ih());for(let q of Zr){let z=q.targetRot-q.rocker.rotation.x;Math.abs(z)>.002&&(q.rocker.rotation.x+=z*Math.min(1,p*20),pA=!0)}$v(p),Ud(EA.position)&&(pA=!0),Pi?(Od(),Pi=!1,nc=!0,pA=!0):nc&&(Ke.stale({x:Ie.x,y:Ie.height,z:-Ie.y},[...lc].flatMap(q=>Ld[Ct.indexOf(q)])),lc.clear(),nc=!1);let E=pA||At.size>0||T>.08||u-JA<350;if(Ke.queue.length&&!E&&(!eA||u-Sd>90)&&(Sd=u,Ke.capture(jA,uc,Hd)&&(pA=!0)),pA){if(Wr){let ee=Math.min(1,Ct[15].t*2.6);Wr.mesh.position.x=Wr.center-.618*ee,Wr.mesh.scale.x=1-.85*ee}(EA.position.x!==Ie.x||EA.position.y!==Ie.height||EA.position.z!==-Ie.y||EA.rotation.x!==Ie.pitch||EA.rotation.y!==-Ie.yaw)&&(Yr=!0),EA.position.set(Ie.x,Ie.height,-Ie.y),EA.rotation.set(Ie.pitch,-Ie.yaw,0,"YXZ"),$n&&$n.position.copy(EA.position),Wv();let q=kl(Ie.x,Ie.y);mt===7&&q===1&&Ie.x>-.1&&Math.abs(Ie.y-3.56)<.28&&(q=7),q!==qt&&(qt>=0&&(mt=q),qt=q,He("room").textContent=Gt[mt][0],jr(),tc=u),h=Wd();let z=h?.type==="switch"?h.sw:null;z!==Ts&&(Ts&&(Ts.rimMat.emissive.setHex(0),Ts.rimMat.emissiveIntensity=0),z&&(z.rimMat.emissive.setHex(15910509),z.rimMat.emissiveIntensity=.32),Ts=z);for(let ee of Rn)ee.pane.visible=It&&Zv(ee);iA.setRenderTarget(Cn),iA.render(jA,EA),Xr.render(iA,Cn),iA.setRenderTarget(null),iA.render(Fd,zv),pA=!1,l&&(He("loader").hidden=!0,He("cover").hidden=!0,He("ui").hidden=!1,l=!1)}let N=Ts,O=He("point");O&&(O.classList.toggle("hover-sw",!!N),O.classList.toggle("hover-door",h?.type==="door"));let G=He("m-use");if(G){G.classList.toggle("ready-sw",!!N),G.classList.toggle("ready-door",h?.type==="door");let q=N?(N.screen?"Screen ":"Light ")+(Jn[N.roomId]?"OFF":"ON"):h?.type==="door"?h.door.on?"Close":"Open":"Use";G.textContent!==q&&(G.textContent=q)}let K="";if(u<Id)K="Step back to swing the door";else if(u<Jr)K=$r;else if(u<Ph)K="Eye height  \xB7  "+pt.toFixed(2)+" m";else if(h)if(h.type==="switch"){let q=Jn[h.sw.roomId];K=(gt?"Tap \xB7 ":"E / Click \xB7 ")+Xd(h.sw)+" ("+(q?"ON \u2192 OFF":"OFF \u2192 ON")+")"}else{let q=h.door;K=(gt?"Tap \xB7 ":"E \xB7 ")+(q.on?"Close ":"Open ")+(q.label.toLowerCase()+(q.label==="Living doors"||q.label==="Laundry shutter"?"":" door")).replace("door door","door")}(kr||!Zn.hidden)&&(K=""),Th.textContent!==K&&(Th.textContent=K,Th.hidden=!K);let W=kr||!gt&&Ti&&u-tc>4050;document.body.classList.toggle("quiet",W),requestAnimationFrame(f)}f(performance.now())}async function Es(n,e){let A=await fetch(n);if(!A.ok)throw Error(`HTTP ${A.status} loading ${n}`);if(!A.body){let a=new Uint8Array(await A.arrayBuffer());return e(a.byteLength),a}let t=A.body.getReader(),i=[],s=0;for(;;){let{done:a,value:c}=await t.read();if(a)break;i.push(c),s+=c.byteLength,e(c.byteLength)}let r=new Uint8Array(s),o=0;for(let a of i)r.set(a,o),o+=a.byteLength;return r}async function Td(n){let e=new Blob(n).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(e).arrayBuffer()}async function ac(n,e="image/webp"){let A=new Blob([n],{type:e});if(typeof createImageBitmap=="function")try{return await createImageBitmap(A)}catch{}let t=URL.createObjectURL(A),i=new Image;i.decoding="async",i.src=t;try{await i.decode()}finally{URL.revokeObjectURL(t)}return i}function cc(n){if(n)if(typeof n.close=="function")try{n.close()}catch{}else typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement&&(n.src="")}var Ed={9728:xA,9729:rA,9984:us,9985:zn,9986:Sn,9987:ot},Rd={33071:St,33648:Fn,10497:bt};function Ay(){return n=>({name:"WEB_TEXTURE_PACK",loadTexture(e){let A=n.json,t=A.textures[e],i=t.source;if(i===void 0)return null;let s=A.images[i]||{},r=(A.samplers||[])[t.sampler]||{},o=new dA;return o.flipY=!1,o.name=t.name||s.name||"",o.magFilter=Ed[r.magFilter]||rA,o.minFilter=Ed[r.minFilter]||ot,o.wrapS=Rd[r.wrapS]||bt,o.wrapT=Rd[r.wrapT]||bt,o.generateMipmaps=o.minFilter!==xA&&o.minFilter!==rA,o.userData.imgIdx=i,n.associations.set(o,{textures:e}),Promise.resolve(o)}})}async function ty(n,e,A){let i=new DataView(n.buffer,n.byteOffset,n.byteLength).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),r=4+i,o=new Map,a=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","clearcoatMap","clearcoatNormalMap","clearcoatRoughnessMap","specularColorMap","specularIntensityMap","transmissionMap","thicknessMap","sheenColorMap","sheenRoughnessMap"];e.traverse(h=>{if(!h.isMesh||!h.material)return;let f=Array.isArray(h.material)?h.material:[h.material];for(let u of f)for(let p of a){let g=u[p];if(g&&g.userData&&g.userData.imgIdx!==void 0){let m=g.userData.imgIdx,d=o.get(m);d||(d=new Set,o.set(m,d)),d.add(g)}}});let c=[...o.keys()],l=eA?6:16;for(let h=0;h<c.length;h+=l){let f=c.slice(h,h+l),u=await Promise.all(f.map(async p=>{let[g,m,d]=s[p],S=await ac(n.subarray(r+g,r+g+m),d);return[p,S]}));for(let[p,g]of u){let m=[...o.get(p)];for(let d of m)d.image=g,d.needsUpdate=!0;for(let d of m)iA.initTexture(d);cc(g)}A(Math.min(c.length,h+f.length),c.length),await Dt()}}async function ny(){kv(),nn("Loading manifest\u2026",.01);let n=await(await fetch("assets/manifest.json")).json(),e=eA&&Array.isArray(n.modelMobileParts)&&n.modelMobileParts.length>0&&!!n.lightMobile,A=e?n.modelMobileParts:n.modelParts,t=e?n.lightMobile:n.light,i=eA?n.skyMobile:n.skyDesktop,s=eA?n.texturesMobile:n.texturesDesktop,r=A.reduce((x,E)=>x+E.bytes,0)+s.bytes+t.bytes+n.flat.bytes+n.corner.bytes+i.bytes,o=0,a=x=>{o+=x;let E=(o/1e6).toFixed(1),N=(r/1e6).toFixed(1);nn(`Downloading house\u2026 ${E} / ${N} MB`,.02+.66*(o/Math.max(1,r)))},[c,l,h,f,u,p]=await Promise.all([Promise.all(A.map(x=>Es(x.file,a))),Es(s.file,a),Es(t.file,a),Es(n.flat.file,a),Es(n.corner.file,a),Es(i.file,a)]);nn("Uploading baked light maps\u2026",.7),await Dt();let g=await ac(f,"image/webp");f=null;let m=Hr(g);iA.initTexture(m),cc(g),g=null,await Dt(),g=await ac(u,"image/webp"),u=null;let d=Hr(g);iA.initTexture(d),cc(g),g=null,await Dt(),g=await ac(p,"image/webp"),p=null;let S=new dA(g);S.colorSpace=fA,S.mapping=hs,S.minFilter=rA,S.magFilter=rA,S.generateMipmaps=!1,S.anisotropy=Math.min(eA?2:8,iA.capabilities.getMaxAnisotropy()),S.needsUpdate=!0,iA.initTexture(S),cc(g),g=null,Vv(S),nn("Decompressing 3D geometry\u2026",.75),await Dt();let y=await Td(c);c.length=0,c=null,nn("Building 3D rooms\u2026",.8),await Dt();let _=new ec;_.register(Ay());let C=await _.parseAsync(y,"");y=null,await Dt(),nn("Preparing room lighting\u2026",.83),await Dt();let T=await Td([h]);h=null,Ke=new $a(iA,T,0,m,d,{probeSize:eA?128:256,flatScale:eA?.75:1,fast:eA}),Ps=new Set(Ke.head.lamps.map(x=>x.group).filter(x=>x!==22)),Jv(C),e?Ke.attachBaked(C):Ke.attach(C),T=null,C.parser?.cache?.removeAll(),C.parser=null;let P=C.scene;C=null,jv(P),await Dt(),Gv(),e&&(jA.onBeforeRender=hd(P,_A,()=>!It)),It&&Gd(),Kv(),Ud=fd(jA,Ke,Kl.length),Bh(),Od(),nn("Loading textures\u2026 0%",.86),await Dt(),await ty(l,P,(x,E)=>{nn(`Loading textures\u2026 ${x} / ${E}`,.86+.09*(x/Math.max(1,E)))}),l=null,await Dt(),Bd(),eA?(Ke.queue=[3],Ke.step=0):Ke.stale(EA.position,[...Array(22).keys()]);let I=Ke.queue.length*6,w=0;for(;Ke.queue.length;)Ke.capture(jA,uc,Hd),w++,nn(`Warming up lighting\u2026 ${Math.round(100*w/Math.max(1,I))}%`,.95+.05*Math.min(1,w/Math.max(1,I))),(eA||w%3===0)&&await Dt();ey()}ny().catch(n=>{console.error(n),hc("Could not open the house. Use current Chrome, Safari or Edge with WebGL2 enabled. "+(n?.message||n))});})();
