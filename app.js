(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Aa="176";var Nu=0,cl=1,Fu=2;var ll=1,ta=2,tn=3,Ht=0,GA=1,_A=2,Sn=0,ri=1,Pr=2,hl=3,ul=4,na=5,Kt=100,Ou=101,Hu=102,zu=103,ku=104,Vu=200,ia=201,Gu=202,Wu=203,Lo=204,Zi=205,Xu=206,qu=207,Yu=208,Zu=209,Ku=210,$u=211,Ju=212,ju=213,Qu=214,sa=0,ra=1,oa=2,oi=3,aa=4,ca=5,la=6,ha=7,fl=0,ef=1,Af=2,Vt=0,tf=1,nf=2,sf=3,rf=4,of=5,af=6,cf=7,Kc="attached",lf="detached",dl=300,xi=301,_i=302,us=303,ua=304,Dr=306,Rt=1e3,Tt=1001,Nn=1002,xA=1003,fs=1004;var wn=1005;var oA=1006,On=1007;var ot=1008;var mt=1009,pl=1010,ml=1011,ds=1012,fa=1013,Hn=1014,at=1015,WA=1016,da=1017,pa=1018,ps=1020,gl=35902,xl=1021,_l=1022,LA=1023,Ki=1026,ms=1027,zn=1028,ma=1029,vl=1030,ga=1031;var xa=1033,Ir=33776,Lr=33777,Ur=33778,Br=33779,_a=35840,va=35841,ya=35842,Ma=35843,Sa=36196,wa=37492,ba=37496,Ta=37808,Ea=37809,Ra=37810,Ca=37811,Pa=37812,Da=37813,Ia=37814,La=37815,Ua=37816,Ba=37817,Na=37818,Fa=37819,Oa=37820,Ha=37821,Nr=36492,za=36494,ka=36495,yl=36283,Va=36284,Ga=36285,Wa=36286;var ai=2300,ci=2301,Io=2302,$c=2400,Jc=2401,jc=2402,hf=2500;var Ml=0,Fr=1,gs=2,uf=3200,ff=3201;var Sl=0,df=1,bn="",fA="srgb",VA="srgb-linear",Ks="linear",iA="srgb";var si=7680;var Qc=519,pf=512,mf=513,gf=514,wl=515,xf=516,_f=517,vf=518,yf=519,Uo=35044,Xa=35048;var xs="300 es",Zt=2e3,$s=2001;var xn=class{addEventListener(e,A){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[e]===void 0&&(t[e]=[]),t[e].indexOf(A)===-1&&t[e].push(A)}hasEventListener(e,A){let t=this._listeners;return t===void 0?!1:t[e]!==void 0&&t[e].indexOf(A)!==-1}removeEventListener(e,A){let t=this._listeners;if(t===void 0)return;let i=t[e];if(i!==void 0){let s=i.indexOf(A);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let A=this._listeners;if(A===void 0)return;let t=A[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},YA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,Xs=Math.PI/180,li=180/Math.PI;function Et(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(YA[n&255]+YA[n>>8&255]+YA[n>>16&255]+YA[n>>24&255]+"-"+YA[e&255]+YA[e>>8&255]+"-"+YA[e>>16&15|64]+YA[e>>24&255]+"-"+YA[A&63|128]+YA[A>>8&255]+"-"+YA[A>>16&255]+YA[A>>24&255]+YA[t&255]+YA[t>>8&255]+YA[t>>16&255]+YA[t>>24&255]).toLowerCase()}function Oe(n,e,A){return Math.max(e,Math.min(A,n))}function bl(n,e){return(n%e+e)%e}function tp(n,e,A,t,i){return t+(n-e)*(i-t)/(A-e)}function np(n,e,A){return n!==e?(A-n)/(e-n):0}function qs(n,e,A){return(1-A)*n+A*e}function ip(n,e,A,t){return qs(n,e,1-Math.exp(-A*t))}function sp(n,e=1){return e-Math.abs(bl(n,e*2)-e)}function rp(n,e,A){return n<=e?0:n>=A?1:(n=(n-e)/(A-e),n*n*(3-2*n))}function op(n,e,A){return n<=e?0:n>=A?1:(n=(n-e)/(A-e),n*n*n*(n*(n*6-15)+10))}function ap(n,e){return n+Math.floor(Math.random()*(e-n+1))}function cp(n,e){return n+Math.random()*(e-n)}function lp(n){return n*(.5-Math.random())}function hp(n){n!==void 0&&(Kh=n);let e=Kh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function up(n){return n*Xs}function fp(n){return n*li}function dp(n){return(n&n-1)===0&&n!==0}function pp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gp(n,e,A,t,i){let s=Math.cos,r=Math.sin,o=s(A/2),a=r(A/2),c=s((e+t)/2),h=r((e+t)/2),l=s((e-t)/2),f=r((e-t)/2),u=s((t-e)/2),m=r((t-e)/2);switch(i){case"XYX":n.set(o*h,a*l,a*f,o*c);break;case"YZY":n.set(a*f,o*h,a*l,o*c);break;case"ZXZ":n.set(a*l,a*f,o*h,o*c);break;case"XZX":n.set(o*h,a*m,a*u,o*c);break;case"YXY":n.set(a*u,o*h,a*m,o*c);break;case"ZYZ":n.set(a*m,a*u,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nA(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Or={DEG2RAD:Xs,RAD2DEG:li,generateUUID:Et,clamp:Oe,euclideanModulo:bl,mapLinear:tp,inverseLerp:np,lerp:qs,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:op,randInt:ap,randFloat:cp,randFloatSpread:lp,seededRandom:hp,degToRad:up,radToDeg:fp,isPowerOfTwo:dp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:nA,denormalize:Ot},ne=class n{constructor(e=0,A=0){n.prototype.isVector2=!0,this.x=e,this.y=A}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,A){return this.x=e,this.y=A,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let A=this.x,t=this.y,i=e.elements;return this.x=i[0]*A+i[3]*t+i[6],this.y=i[1]*A+i[4]*t+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,A){return this.x=Oe(this.x,e.x,A.x),this.y=Oe(this.y,e.y,A.y),this}clampScalar(e,A){return this.x=Oe(this.x,e,A),this.y=Oe(this.y,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Oe(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let A=Math.sqrt(this.lengthSq()*e.lengthSq());if(A===0)return Math.PI/2;let t=this.dot(e)/A;return Math.acos(Oe(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let A=this.x-e.x,t=this.y-e.y;return A*A+t*t}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this}rotateAround(e,A){let t=Math.cos(A),i=Math.sin(A),s=this.x-e.x,r=this.y-e.y;return this.x=s*t-r*i+e.x,this.y=s*i+r*t+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class n{constructor(e,A,t,i,s,r,o,a,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,A,t,i,s,r,o,a,c)}set(e,A,t,i,s,r,o,a,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=A,h[4]=s,h[5]=a,h[6]=t,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let A=this.elements,t=e.elements;return A[0]=t[0],A[1]=t[1],A[2]=t[2],A[3]=t[3],A[4]=t[4],A[5]=t[5],A[6]=t[6],A[7]=t[7],A[8]=t[8],this}extractBasis(e,A,t){return e.setFromMatrix3Column(this,0),A.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let A=e.elements;return this.set(A[0],A[4],A[8],A[1],A[5],A[9],A[2],A[6],A[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,A){let t=e.elements,i=A.elements,s=this.elements,r=t[0],o=t[3],a=t[6],c=t[1],h=t[4],l=t[7],f=t[2],u=t[5],m=t[8],g=i[0],p=i[3],d=i[6],S=i[1],y=i[4],x=i[7],R=i[2],T=i[5],C=i[8];return s[0]=r*g+o*S+a*R,s[3]=r*p+o*y+a*T,s[6]=r*d+o*x+a*C,s[1]=c*g+h*S+l*R,s[4]=c*p+h*y+l*T,s[7]=c*d+h*x+l*C,s[2]=f*g+u*S+m*R,s[5]=f*p+u*y+m*T,s[8]=f*d+u*x+m*C,this}multiplyScalar(e){let A=this.elements;return A[0]*=e,A[3]*=e,A[6]*=e,A[1]*=e,A[4]*=e,A[7]*=e,A[2]*=e,A[5]*=e,A[8]*=e,this}determinant(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],h=e[8];return A*r*h-A*o*c-t*s*h+t*o*a+i*s*c-i*r*a}invert(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],h=e[8],l=h*r-o*c,f=o*a-h*s,u=c*s-r*a,m=A*l+t*f+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=l*g,e[1]=(i*c-h*t)*g,e[2]=(o*t-i*r)*g,e[3]=f*g,e[4]=(h*A-i*a)*g,e[5]=(i*s-o*A)*g,e[6]=u*g,e[7]=(t*a-c*A)*g,e[8]=(r*A-t*s)*g,this}transpose(){let e,A=this.elements;return e=A[1],A[1]=A[3],A[3]=e,e=A[2],A[2]=A[6],A[6]=e,e=A[5],A[5]=A[7],A[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let A=this.elements;return e[0]=A[0],e[1]=A[3],e[2]=A[6],e[3]=A[1],e[4]=A[4],e[5]=A[7],e[6]=A[2],e[7]=A[5],e[8]=A[8],this}setUvTransform(e,A,t,i,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(t*a,t*c,-t*(a*r+c*o)+r+e,-i*c,i*a,-i*(-c*r+a*o)+o+A,0,0,1),this}scale(e,A){return this.premultiply(yc.makeScale(e,A)),this}rotate(e){return this.premultiply(yc.makeRotation(-e)),this}translate(e,A){return this.premultiply(yc.makeTranslation(e,A)),this}makeTranslation(e,A){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,A,0,0,1),this}makeRotation(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,-t,0,t,A,0,0,0,1),this}makeScale(e,A){return this.set(e,0,0,0,A,0,0,0,1),this}equals(e){let A=this.elements,t=e.elements;for(let i=0;i<9;i++)if(A[i]!==t[i])return!1;return!0}fromArray(e,A=0){for(let t=0;t<9;t++)this.elements[t]=e[t+A];return this}toArray(e=[],A=0){let t=this.elements;return e[A]=t[0],e[A+1]=t[1],e[A+2]=t[2],e[A+3]=t[3],e[A+4]=t[4],e[A+5]=t[5],e[A+6]=t[6],e[A+7]=t[7],e[A+8]=t[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yc=new Ue;function Tl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $i(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mf(){let n=$i("canvas");return n.style.display="block",n}var $h={};function Hr(n){n in $h||($h[n]=!0,console.warn(n))}function Sf(n,e,A){return new Promise(function(t,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,A);break;default:t()}}setTimeout(s,A)})}function wf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Jh=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let n={enabled:!0,workingColorSpace:VA,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===iA&&(i.r=gn(i.r),i.g=gn(i.g),i.b=gn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===iA&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bn?Ks:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],A=[.2126,.7152,.0722],t=[.3127,.329];return n.define({[VA]:{primaries:e,whitePoint:t,transfer:Ks,toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:A,workingColorSpaceConfig:{unpackColorSpace:fA},outputColorSpaceConfig:{drawingBufferColorSpace:fA}},[fA]:{primaries:e,whitePoint:t,transfer:iA,toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:A,outputColorSpaceConfig:{drawingBufferColorSpace:fA}}}),n}var Ge=xp();function gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Li,Bo=class{static getDataURL(e,A="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Li===void 0&&(Li=$i("canvas")),Li.width=e.width,Li.height=e.height;let i=Li.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Li}return t.toDataURL(A)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let A=$i("canvas");A.width=e.width,A.height=e.height;let t=A.getContext("2d");t.drawImage(e,0,0,e.width,e.height);let i=t.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=gn(s[r]/255)*255;return t.putImageData(i,0,0),A}else if(e.data){let A=e.data.slice(0);for(let t=0;t<A.length;t++)A instanceof Uint8Array||A instanceof Uint8ClampedArray?A[t]=Math.floor(gn(A[t]/255)*255):A[t]=gn(A[t]);return{data:A,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_p=0,Ji=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Et(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let A=e===void 0||typeof e=="string";if(!A&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Mc(i[r].image)):s.push(Mc(i[r]))}else s=Mc(i);t.url=s}return A||(e.images[this.uuid]=t),t}};function Mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vp=0,dA=class n extends xn{constructor(e=n.DEFAULT_IMAGE,A=n.DEFAULT_MAPPING,t=Tt,i=Tt,s=oA,r=ot,o=LA,a=mt,c=n.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Et(),this.name="",this.source=new Ji(e),this.mipmaps=[],this.mapping=A,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let A=e===void 0||typeof e=="string";if(!A&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),A||(e.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rt:e.x=e.x-Math.floor(e.x);break;case Tt:e.x=e.x<0?0:1;break;case Nn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rt:e.y=e.y-Math.floor(e.y);break;case Tt:e.y=e.y<0?0:1;break;case Nn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dA.DEFAULT_IMAGE=null;dA.DEFAULT_MAPPING=dl;dA.DEFAULT_ANISOTROPY=1;var Le=class n{constructor(e=0,A=0,t=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=A,this.z=t,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,A,t,i){return this.x=e,this.y=A,this.z=t,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;case 2:this.z=A;break;case 3:this.w=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this.z=e.z+A.z,this.w=e.w+A.w,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this.z+=e.z*A,this.w+=e.w*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this.z=e.z-A.z,this.w=e.w-A.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let A=this.x,t=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*A+r[4]*t+r[8]*i+r[12]*s,this.y=r[1]*A+r[5]*t+r[9]*i+r[13]*s,this.z=r[2]*A+r[6]*t+r[10]*i+r[14]*s,this.w=r[3]*A+r[7]*t+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let A=Math.sqrt(1-e.w*e.w);return A<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/A,this.y=e.y/A,this.z=e.z/A),this}setAxisAngleFromRotationMatrix(e){let A,t,i,s,a=e.elements,c=a[0],h=a[4],l=a[8],f=a[1],u=a[5],m=a[9],g=a[2],p=a[6],d=a[10];if(Math.abs(h-f)<.01&&Math.abs(l-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(l+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;A=Math.PI;let y=(c+1)/2,x=(u+1)/2,R=(d+1)/2,T=(h+f)/4,C=(l+g)/4,I=(m+p)/4;return y>x&&y>R?y<.01?(t=0,i=.707106781,s=.707106781):(t=Math.sqrt(y),i=T/t,s=C/t):x>R?x<.01?(t=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),t=T/i,s=I/i):R<.01?(t=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),t=C/s,i=I/s),this.set(t,i,s,A),this}let S=Math.sqrt((p-m)*(p-m)+(l-g)*(l-g)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(l-g)/S,this.z=(f-h)/S,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){let A=e.elements;return this.x=A[12],this.y=A[13],this.z=A[14],this.w=A[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,A){return this.x=Oe(this.x,e.x,A.x),this.y=Oe(this.y,e.y,A.y),this.z=Oe(this.z,e.z,A.z),this.w=Oe(this.w,e.w,A.w),this}clampScalar(e,A){return this.x=Oe(this.x,e,A),this.y=Oe(this.y,e,A),this.z=Oe(this.z,e,A),this.w=Oe(this.w,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Oe(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this.z+=(e.z-this.z)*A,this.w+=(e.w-this.w)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this.z=e.z+(A.z-e.z)*t,this.w=e.w+(A.w-e.w)*t,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this.z=e[A+2],this.w=e[A+3],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e[A+2]=this.z,e[A+3]=this.w,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this.z=e.getZ(A),this.w=e.getW(A),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends xn{constructor(e=1,A=1,t={}){super(),this.isRenderTarget=!0,this.width=e,this.height=A,this.depth=t.depth?t.depth:1,this.scissor=new Le(0,0,e,A),this.scissorTest=!1,this.viewport=new Le(0,0,e,A);let i={width:e,height:A,depth:this.depth};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},t);let s=new dA(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);s.flipY=!1,s.generateMipmaps=t.generateMipmaps,s.internalFormat=t.internalFormat,this.textures=[];let r=t.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,A,t=1){if(this.width!==e||this.height!==A||this.depth!==t){this.width=e,this.height=A,this.depth=t;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=A,this.textures[i].image.depth=t;this.dispose()}this.viewport.set(0,0,e,A),this.scissor.set(0,0,e,A)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let A=0,t=e.textures.length;A<t;A++){this.textures[A]=e.textures[A].clone(),this.textures[A].isRenderTargetTexture=!0,this.textures[A].renderTarget=this;let i=Object.assign({},e.textures[A].image);this.textures[A].source=new Ji(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},DA=class extends No{constructor(e=1,A=1,t={}){super(e,A,t),this.isWebGLRenderTarget=!0}},ji=class extends dA{constructor(e=null,A=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:A,height:t,depth:i},this.magFilter=xA,this.minFilter=xA,this.wrapR=Tt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Js=class extends DA{constructor(e=1,A=1,t=1,i={}){super(e,A,i),this.isWebGLArrayRenderTarget=!0,this.depth=t,this.texture=new ji(null,e,A,t),this.texture.isRenderTargetTexture=!0}},Fo=class extends dA{constructor(e=null,A=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:A,height:t,depth:i},this.magFilter=xA,this.minFilter=xA,this.wrapR=Tt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ct=class{constructor(e=0,A=0,t=0,i=1){this.isQuaternion=!0,this._x=e,this._y=A,this._z=t,this._w=i}static slerpFlat(e,A,t,i,s,r,o){let a=t[i+0],c=t[i+1],h=t[i+2],l=t[i+3],f=s[r+0],u=s[r+1],m=s[r+2],g=s[r+3];if(o===0){e[A+0]=a,e[A+1]=c,e[A+2]=h,e[A+3]=l;return}if(o===1){e[A+0]=f,e[A+1]=u,e[A+2]=m,e[A+3]=g;return}if(l!==g||a!==f||c!==u||h!==m){let p=1-o,d=a*f+c*u+h*m+l*g,S=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let R=Math.sqrt(y),T=Math.atan2(R,d*S);p=Math.sin(p*T)/R,o=Math.sin(o*T)/R}let x=o*S;if(a=a*p+f*x,c=c*p+u*x,h=h*p+m*x,l=l*p+g*x,p===1-o){let R=1/Math.sqrt(a*a+c*c+h*h+l*l);a*=R,c*=R,h*=R,l*=R}}e[A]=a,e[A+1]=c,e[A+2]=h,e[A+3]=l}static multiplyQuaternionsFlat(e,A,t,i,s,r){let o=t[i],a=t[i+1],c=t[i+2],h=t[i+3],l=s[r],f=s[r+1],u=s[r+2],m=s[r+3];return e[A]=o*m+h*l+a*u-c*f,e[A+1]=a*m+h*f+c*l-o*u,e[A+2]=c*m+h*u+o*f-a*l,e[A+3]=h*m-o*l-a*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,A,t,i){return this._x=e,this._y=A,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,A=!0){let t=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,c=o(t/2),h=o(i/2),l=o(s/2),f=a(t/2),u=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=f*h*l+c*u*m,this._y=c*u*l-f*h*m,this._z=c*h*m+f*u*l,this._w=c*h*l-f*u*m;break;case"YXZ":this._x=f*h*l+c*u*m,this._y=c*u*l-f*h*m,this._z=c*h*m-f*u*l,this._w=c*h*l+f*u*m;break;case"ZXY":this._x=f*h*l-c*u*m,this._y=c*u*l+f*h*m,this._z=c*h*m+f*u*l,this._w=c*h*l-f*u*m;break;case"ZYX":this._x=f*h*l-c*u*m,this._y=c*u*l+f*h*m,this._z=c*h*m-f*u*l,this._w=c*h*l+f*u*m;break;case"YZX":this._x=f*h*l+c*u*m,this._y=c*u*l+f*h*m,this._z=c*h*m-f*u*l,this._w=c*h*l-f*u*m;break;case"XZY":this._x=f*h*l-c*u*m,this._y=c*u*l-f*h*m,this._z=c*h*m+f*u*l,this._w=c*h*l+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return A===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,A){let t=A/2,i=Math.sin(t);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(e){let A=e.elements,t=A[0],i=A[4],s=A[8],r=A[1],o=A[5],a=A[9],c=A[2],h=A[6],l=A[10],f=t+o+l;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-a)*u,this._y=(s-c)*u,this._z=(r-i)*u}else if(t>o&&t>l){let u=2*Math.sqrt(1+t-o-l);this._w=(h-a)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+c)/u}else if(o>l){let u=2*Math.sqrt(1+o-t-l);this._w=(s-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(a+h)/u}else{let u=2*Math.sqrt(1+l-t-o);this._w=(r-i)/u,this._x=(s+c)/u,this._y=(a+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,A){let t=e.dot(A)+1;return t<Number.EPSILON?(t=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=t):(this._x=0,this._y=-e.z,this._z=e.y,this._w=t)):(this._x=e.y*A.z-e.z*A.y,this._y=e.z*A.x-e.x*A.z,this._z=e.x*A.y-e.y*A.x,this._w=t),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,A){let t=this.angleTo(e);if(t===0)return this;let i=Math.min(1,A/t);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,A){let t=e._x,i=e._y,s=e._z,r=e._w,o=A._x,a=A._y,c=A._z,h=A._w;return this._x=t*h+r*o+i*c-s*a,this._y=i*h+r*a+s*o-t*c,this._z=s*h+r*c+t*a-i*o,this._w=r*h-t*o-i*a-s*c,this._onChangeCallback(),this}slerp(e,A){if(A===0)return this;if(A===1)return this.copy(e);let t=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+t*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=t,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-A;return this._w=u*r+A*this._w,this._x=u*t+A*this._x,this._y=u*i+A*this._y,this._z=u*s+A*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,o),l=Math.sin((1-A)*h)/c,f=Math.sin(A*h)/c;return this._w=r*l+this._w*f,this._x=t*l+this._x*f,this._y=i*l+this._y*f,this._z=s*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,A,t){return this.copy(e).slerp(A,t)}random(){let e=2*Math.PI*Math.random(),A=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(A),s*Math.cos(A))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,A=0){return this._x=e[A],this._y=e[A+1],this._z=e[A+2],this._w=e[A+3],this._onChangeCallback(),this}toArray(e=[],A=0){return e[A]=this._x,e[A+1]=this._y,e[A+2]=this._z,e[A+3]=this._w,e}fromBufferAttribute(e,A){return this._x=e.getX(A),this._y=e.getY(A),this._z=e.getZ(A),this._w=e.getW(A),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class n{constructor(e=0,A=0,t=0){n.prototype.isVector3=!0,this.x=e,this.y=A,this.z=t}set(e,A,t){return t===void 0&&(t=this.z),this.x=e,this.y=A,this.z=t,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;case 2:this.z=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this.z=e.z+A.z,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this.z+=e.z*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this.z=e.z-A.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,A){return this.x=e.x*A.x,this.y=e.y*A.y,this.z=e.z*A.z,this}applyEuler(e){return this.applyQuaternion(Qh.setFromEuler(e))}applyAxisAngle(e,A){return this.applyQuaternion(Qh.setFromAxisAngle(e,A))}applyMatrix3(e){let A=this.x,t=this.y,i=this.z,s=e.elements;return this.x=s[0]*A+s[3]*t+s[6]*i,this.y=s[1]*A+s[4]*t+s[7]*i,this.z=s[2]*A+s[5]*t+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let A=this.x,t=this.y,i=this.z,s=e.elements,r=1/(s[3]*A+s[7]*t+s[11]*i+s[15]);return this.x=(s[0]*A+s[4]*t+s[8]*i+s[12])*r,this.y=(s[1]*A+s[5]*t+s[9]*i+s[13])*r,this.z=(s[2]*A+s[6]*t+s[10]*i+s[14])*r,this}applyQuaternion(e){let A=this.x,t=this.y,i=this.z,s=e.x,r=e.y,o=e.z,a=e.w,c=2*(r*i-o*t),h=2*(o*A-s*i),l=2*(s*t-r*A);return this.x=A+a*c+r*l-o*h,this.y=t+a*h+o*c-s*l,this.z=i+a*l+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let A=this.x,t=this.y,i=this.z,s=e.elements;return this.x=s[0]*A+s[4]*t+s[8]*i,this.y=s[1]*A+s[5]*t+s[9]*i,this.z=s[2]*A+s[6]*t+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,A){return this.x=Oe(this.x,e.x,A.x),this.y=Oe(this.y,e.y,A.y),this.z=Oe(this.z,e.z,A.z),this}clampScalar(e,A){return this.x=Oe(this.x,e,A),this.y=Oe(this.y,e,A),this.z=Oe(this.z,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Oe(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this.z+=(e.z-this.z)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this.z=e.z+(A.z-e.z)*t,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,A){let t=e.x,i=e.y,s=e.z,r=A.x,o=A.y,a=A.z;return this.x=i*a-s*o,this.y=s*r-t*a,this.z=t*o-i*r,this}projectOnVector(e){let A=e.lengthSq();if(A===0)return this.set(0,0,0);let t=e.dot(this)/A;return this.copy(e).multiplyScalar(t)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let A=Math.sqrt(this.lengthSq()*e.lengthSq());if(A===0)return Math.PI/2;let t=this.dot(e)/A;return Math.acos(Oe(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let A=this.x-e.x,t=this.y-e.y,i=this.z-e.z;return A*A+t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,A,t){let i=Math.sin(A)*e;return this.x=i*Math.sin(t),this.y=Math.cos(A)*e,this.z=i*Math.cos(t),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,A,t){return this.x=e*Math.sin(A),this.y=t,this.z=e*Math.cos(A),this}setFromMatrixPosition(e){let A=e.elements;return this.x=A[12],this.y=A[13],this.z=A[14],this}setFromMatrixScale(e){let A=this.setFromMatrixColumn(e,0).length(),t=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=A,this.y=t,this.z=i,this}setFromMatrixColumn(e,A){return this.fromArray(e.elements,A*4)}setFromMatrix3Column(e,A){return this.fromArray(e.elements,A*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this.z=e[A+2],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e[A+2]=this.z,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this.z=e.getZ(A),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,A=Math.random()*2-1,t=Math.sqrt(1-A*A);return this.x=t*Math.cos(e),this.y=A,this.z=t*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new E,Qh=new Ct,et=class{constructor(e=new E(1/0,1/0,1/0),A=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=A}set(e,A){return this.min.copy(e),this.max.copy(A),this}setFromArray(e){this.makeEmpty();for(let A=0,t=e.length;A<t;A+=3)this.expandByPoint(Bt.fromArray(e,A));return this}setFromBufferAttribute(e){this.makeEmpty();for(let A=0,t=e.count;A<t;A++)this.expandByPoint(Bt.fromBufferAttribute(e,A));return this}setFromPoints(e){this.makeEmpty();for(let A=0,t=e.length;A<t;A++)this.expandByPoint(e[A]);return this}setFromCenterAndSize(e,A){let t=Bt.copy(A).multiplyScalar(.5);return this.min.copy(e).sub(t),this.max.copy(e).add(t),this}setFromObject(e,A=!1){return this.makeEmpty(),this.expandByObject(e,A)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,A=!1){e.updateWorldMatrix(!1,!1);let t=e.geometry;if(t!==void 0){let s=t.getAttribute("position");if(A===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Bt):Bt.fromBufferAttribute(s,r),Bt.applyMatrix4(e.matrixWorld),this.expandByPoint(Bt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],A);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,A){return A.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bt),Bt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let A,t;return e.normal.x>0?(A=e.normal.x*this.min.x,t=e.normal.x*this.max.x):(A=e.normal.x*this.max.x,t=e.normal.x*this.min.x),e.normal.y>0?(A+=e.normal.y*this.min.y,t+=e.normal.y*this.max.y):(A+=e.normal.y*this.max.y,t+=e.normal.y*this.min.y),e.normal.z>0?(A+=e.normal.z*this.min.z,t+=e.normal.z*this.max.z):(A+=e.normal.z*this.max.z,t+=e.normal.z*this.min.z),A<=-e.constant&&t>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),so.subVectors(this.max,Ns),Ui.subVectors(e.a,Ns),Bi.subVectors(e.b,Ns),Ni.subVectors(e.c,Ns),Cn.subVectors(Bi,Ui),Pn.subVectors(Ni,Bi),Ai.subVectors(Ui,Ni);let A=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Ai.z,Ai.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Ai.z,0,-Ai.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Ai.y,Ai.x,0];return!wc(A,Ui,Bi,Ni,so)||(A=[1,0,0,0,1,0,0,0,1],!wc(A,Ui,Bi,Ni,so))?!1:(ro.crossVectors(Cn,Pn),A=[ro.x,ro.y,ro.z],wc(A,Ui,Bi,Ni,so))}clampPoint(e,A){return A.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},cn=[new E,new E,new E,new E,new E,new E,new E,new E],Bt=new E,io=new et,Ui=new E,Bi=new E,Ni=new E,Cn=new E,Pn=new E,Ai=new E,Ns=new E,so=new E,ro=new E,ti=new E;function wc(n,e,A,t,i){for(let s=0,r=n.length-3;s<=r;s+=3){ti.fromArray(n,s);let o=i.x*Math.abs(ti.x)+i.y*Math.abs(ti.y)+i.z*Math.abs(ti.z),a=e.dot(ti),c=A.dot(ti),h=t.dot(ti);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>o)return!1}return!0}var yp=new et,Fs=new E,bc=new E,nt=class{constructor(e=new E,A=-1){this.isSphere=!0,this.center=e,this.radius=A}set(e,A){return this.center.copy(e),this.radius=A,this}setFromPoints(e,A){let t=this.center;A!==void 0?t.copy(A):yp.setFromPoints(e).getCenter(t);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,t.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let A=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=A*A}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,A){let t=this.center.distanceToSquared(e);return A.copy(e),t>this.radius*this.radius&&(A.sub(this.center).normalize(),A.multiplyScalar(this.radius).add(this.center)),A}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let A=Fs.lengthSq();if(A>this.radius*this.radius){let t=Math.sqrt(A),i=(t-this.radius)*.5;this.center.addScaledVector(Fs,i/t),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(bc)),this.expandByPoint(Fs.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ln=new E,Tc=new E,oo=new E,Dn=new E,Ec=new E,ao=new E,Rc=new E,hi=class{constructor(e=new E,A=new E(0,0,-1)){this.origin=e,this.direction=A}set(e,A){return this.origin.copy(e),this.direction.copy(A),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,A){return A.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ln)),this}closestPointToPoint(e,A){A.subVectors(e,this.origin);let t=A.dot(this.direction);return t<0?A.copy(this.origin):A.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let A=ln.subVectors(e,this.origin).dot(this.direction);return A<0?this.origin.distanceToSquared(e):(ln.copy(this.origin).addScaledVector(this.direction,A),ln.distanceToSquared(e))}distanceSqToSegment(e,A,t,i){Tc.copy(e).add(A).multiplyScalar(.5),oo.copy(A).sub(e).normalize(),Dn.copy(this.origin).sub(Tc);let s=e.distanceTo(A)*.5,r=-this.direction.dot(oo),o=Dn.dot(this.direction),a=-Dn.dot(oo),c=Dn.lengthSq(),h=Math.abs(1-r*r),l,f,u,m;if(h>0)if(l=r*a-o,f=r*o-a,m=s*h,l>=0)if(f>=-m)if(f<=m){let g=1/h;l*=g,f*=g,u=l*(l+r*f+2*o)+f*(r*l+f+2*a)+c}else f=s,l=Math.max(0,-(r*f+o)),u=-l*l+f*(f+2*a)+c;else f=-s,l=Math.max(0,-(r*f+o)),u=-l*l+f*(f+2*a)+c;else f<=-m?(l=Math.max(0,-(-r*s+o)),f=l>0?-s:Math.min(Math.max(-s,-a),s),u=-l*l+f*(f+2*a)+c):f<=m?(l=0,f=Math.min(Math.max(-s,-a),s),u=f*(f+2*a)+c):(l=Math.max(0,-(r*s+o)),f=l>0?s:Math.min(Math.max(-s,-a),s),u=-l*l+f*(f+2*a)+c);else f=r>0?-s:s,l=Math.max(0,-(r*f+o)),u=-l*l+f*(f+2*a)+c;return t&&t.copy(this.origin).addScaledVector(this.direction,l),i&&i.copy(Tc).addScaledVector(oo,f),u}intersectSphere(e,A){ln.subVectors(e.center,this.origin);let t=ln.dot(this.direction),i=ln.dot(ln)-t*t,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=t-r,a=t+r;return a<0?null:o<0?this.at(a,A):this.at(o,A)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let A=e.normal.dot(this.direction);if(A===0)return e.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(e.normal)+e.constant)/A;return t>=0?t:null}intersectPlane(e,A){let t=this.distanceToPlane(e);return t===null?null:this.at(t,A)}intersectsPlane(e){let A=e.distanceToPoint(this.origin);return A===0||e.normal.dot(this.direction)*A<0}intersectBox(e,A){let t,i,s,r,o,a,c=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,f=this.origin;return c>=0?(t=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(t=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),t>r||s>i||((s>t||isNaN(t))&&(t=s),(r<i||isNaN(i))&&(i=r),l>=0?(o=(e.min.z-f.z)*l,a=(e.max.z-f.z)*l):(o=(e.max.z-f.z)*l,a=(e.min.z-f.z)*l),t>a||o>i)||((o>t||t!==t)&&(t=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(t>=0?t:i,A)}intersectsBox(e){return this.intersectBox(e,ln)!==null}intersectTriangle(e,A,t,i,s){Ec.subVectors(A,e),ao.subVectors(t,e),Rc.crossVectors(Ec,ao);let r=this.direction.dot(Rc),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Dn.subVectors(this.origin,e);let a=o*this.direction.dot(ao.crossVectors(Dn,ao));if(a<0)return null;let c=o*this.direction.dot(Ec.cross(Dn));if(c<0||a+c>r)return null;let h=-o*Dn.dot(Rc);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class n{constructor(e,A,t,i,s,r,o,a,c,h,l,f,u,m,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,A,t,i,s,r,o,a,c,h,l,f,u,m,g,p)}set(e,A,t,i,s,r,o,a,c,h,l,f,u,m,g,p){let d=this.elements;return d[0]=e,d[4]=A,d[8]=t,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=a,d[2]=c,d[6]=h,d[10]=l,d[14]=f,d[3]=u,d[7]=m,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let A=this.elements,t=e.elements;return A[0]=t[0],A[1]=t[1],A[2]=t[2],A[3]=t[3],A[4]=t[4],A[5]=t[5],A[6]=t[6],A[7]=t[7],A[8]=t[8],A[9]=t[9],A[10]=t[10],A[11]=t[11],A[12]=t[12],A[13]=t[13],A[14]=t[14],A[15]=t[15],this}copyPosition(e){let A=this.elements,t=e.elements;return A[12]=t[12],A[13]=t[13],A[14]=t[14],this}setFromMatrix3(e){let A=e.elements;return this.set(A[0],A[3],A[6],0,A[1],A[4],A[7],0,A[2],A[5],A[8],0,0,0,0,1),this}extractBasis(e,A,t){return e.setFromMatrixColumn(this,0),A.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(e,A,t){return this.set(e.x,A.x,t.x,0,e.y,A.y,t.y,0,e.z,A.z,t.z,0,0,0,0,1),this}extractRotation(e){let A=this.elements,t=e.elements,i=1/Fi.setFromMatrixColumn(e,0).length(),s=1/Fi.setFromMatrixColumn(e,1).length(),r=1/Fi.setFromMatrixColumn(e,2).length();return A[0]=t[0]*i,A[1]=t[1]*i,A[2]=t[2]*i,A[3]=0,A[4]=t[4]*s,A[5]=t[5]*s,A[6]=t[6]*s,A[7]=0,A[8]=t[8]*r,A[9]=t[9]*r,A[10]=t[10]*r,A[11]=0,A[12]=0,A[13]=0,A[14]=0,A[15]=1,this}makeRotationFromEuler(e){let A=this.elements,t=e.x,i=e.y,s=e.z,r=Math.cos(t),o=Math.sin(t),a=Math.cos(i),c=Math.sin(i),h=Math.cos(s),l=Math.sin(s);if(e.order==="XYZ"){let f=r*h,u=r*l,m=o*h,g=o*l;A[0]=a*h,A[4]=-a*l,A[8]=c,A[1]=u+m*c,A[5]=f-g*c,A[9]=-o*a,A[2]=g-f*c,A[6]=m+u*c,A[10]=r*a}else if(e.order==="YXZ"){let f=a*h,u=a*l,m=c*h,g=c*l;A[0]=f+g*o,A[4]=m*o-u,A[8]=r*c,A[1]=r*l,A[5]=r*h,A[9]=-o,A[2]=u*o-m,A[6]=g+f*o,A[10]=r*a}else if(e.order==="ZXY"){let f=a*h,u=a*l,m=c*h,g=c*l;A[0]=f-g*o,A[4]=-r*l,A[8]=m+u*o,A[1]=u+m*o,A[5]=r*h,A[9]=g-f*o,A[2]=-r*c,A[6]=o,A[10]=r*a}else if(e.order==="ZYX"){let f=r*h,u=r*l,m=o*h,g=o*l;A[0]=a*h,A[4]=m*c-u,A[8]=f*c+g,A[1]=a*l,A[5]=g*c+f,A[9]=u*c-m,A[2]=-c,A[6]=o*a,A[10]=r*a}else if(e.order==="YZX"){let f=r*a,u=r*c,m=o*a,g=o*c;A[0]=a*h,A[4]=g-f*l,A[8]=m*l+u,A[1]=l,A[5]=r*h,A[9]=-o*h,A[2]=-c*h,A[6]=u*l+m,A[10]=f-g*l}else if(e.order==="XZY"){let f=r*a,u=r*c,m=o*a,g=o*c;A[0]=a*h,A[4]=-l,A[8]=c*h,A[1]=f*l+g,A[5]=r*h,A[9]=u*l-m,A[2]=m*l-u,A[6]=o*h,A[10]=g*l+f}return A[3]=0,A[7]=0,A[11]=0,A[12]=0,A[13]=0,A[14]=0,A[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,Sp)}lookAt(e,A,t){let i=this.elements;return ht.subVectors(e,A),ht.lengthSq()===0&&(ht.z=1),ht.normalize(),In.crossVectors(t,ht),In.lengthSq()===0&&(Math.abs(t.z)===1?ht.x+=1e-4:ht.z+=1e-4,ht.normalize(),In.crossVectors(t,ht)),In.normalize(),co.crossVectors(ht,In),i[0]=In.x,i[4]=co.x,i[8]=ht.x,i[1]=In.y,i[5]=co.y,i[9]=ht.y,i[2]=In.z,i[6]=co.z,i[10]=ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,A){let t=e.elements,i=A.elements,s=this.elements,r=t[0],o=t[4],a=t[8],c=t[12],h=t[1],l=t[5],f=t[9],u=t[13],m=t[2],g=t[6],p=t[10],d=t[14],S=t[3],y=t[7],x=t[11],R=t[15],T=i[0],C=i[4],I=i[8],w=i[12],v=i[1],D=i[5],k=i[9],H=i[13],G=i[2],$=i[6],W=i[10],X=i[14],L=i[3],Y=i[7],Ae=i[11],me=i[15];return s[0]=r*T+o*v+a*G+c*L,s[4]=r*C+o*D+a*$+c*Y,s[8]=r*I+o*k+a*W+c*Ae,s[12]=r*w+o*H+a*X+c*me,s[1]=h*T+l*v+f*G+u*L,s[5]=h*C+l*D+f*$+u*Y,s[9]=h*I+l*k+f*W+u*Ae,s[13]=h*w+l*H+f*X+u*me,s[2]=m*T+g*v+p*G+d*L,s[6]=m*C+g*D+p*$+d*Y,s[10]=m*I+g*k+p*W+d*Ae,s[14]=m*w+g*H+p*X+d*me,s[3]=S*T+y*v+x*G+R*L,s[7]=S*C+y*D+x*$+R*Y,s[11]=S*I+y*k+x*W+R*Ae,s[15]=S*w+y*H+x*X+R*me,this}multiplyScalar(e){let A=this.elements;return A[0]*=e,A[4]*=e,A[8]*=e,A[12]*=e,A[1]*=e,A[5]*=e,A[9]*=e,A[13]*=e,A[2]*=e,A[6]*=e,A[10]*=e,A[14]*=e,A[3]*=e,A[7]*=e,A[11]*=e,A[15]*=e,this}determinant(){let e=this.elements,A=e[0],t=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],c=e[13],h=e[2],l=e[6],f=e[10],u=e[14],m=e[3],g=e[7],p=e[11],d=e[15];return m*(+s*a*l-i*c*l-s*o*f+t*c*f+i*o*u-t*a*u)+g*(+A*a*u-A*c*f+s*r*f-i*r*u+i*c*h-s*a*h)+p*(+A*c*l-A*o*u-s*r*l+t*r*u+s*o*h-t*c*h)+d*(-i*o*h-A*a*l+A*o*f+i*r*l-t*r*f+t*a*h)}transpose(){let e=this.elements,A;return A=e[1],e[1]=e[4],e[4]=A,A=e[2],e[2]=e[8],e[8]=A,A=e[6],e[6]=e[9],e[9]=A,A=e[3],e[3]=e[12],e[12]=A,A=e[7],e[7]=e[13],e[13]=A,A=e[11],e[11]=e[14],e[14]=A,this}setPosition(e,A,t){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=A,i[14]=t),this}invert(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],h=e[8],l=e[9],f=e[10],u=e[11],m=e[12],g=e[13],p=e[14],d=e[15],S=l*p*c-g*f*c+g*a*u-o*p*u-l*a*d+o*f*d,y=m*f*c-h*p*c-m*a*u+r*p*u+h*a*d-r*f*d,x=h*g*c-m*l*c+m*o*u-r*g*u-h*o*d+r*l*d,R=m*l*a-h*g*a-m*o*f+r*g*f+h*o*p-r*l*p,T=A*S+t*y+i*x+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=S*C,e[1]=(g*f*s-l*p*s-g*i*u+t*p*u+l*i*d-t*f*d)*C,e[2]=(o*p*s-g*a*s+g*i*c-t*p*c-o*i*d+t*a*d)*C,e[3]=(l*a*s-o*f*s-l*i*c+t*f*c+o*i*u-t*a*u)*C,e[4]=y*C,e[5]=(h*p*s-m*f*s+m*i*u-A*p*u-h*i*d+A*f*d)*C,e[6]=(m*a*s-r*p*s-m*i*c+A*p*c+r*i*d-A*a*d)*C,e[7]=(r*f*s-h*a*s+h*i*c-A*f*c-r*i*u+A*a*u)*C,e[8]=x*C,e[9]=(m*l*s-h*g*s-m*t*u+A*g*u+h*t*d-A*l*d)*C,e[10]=(r*g*s-m*o*s+m*t*c-A*g*c-r*t*d+A*o*d)*C,e[11]=(h*o*s-r*l*s-h*t*c+A*l*c+r*t*u-A*o*u)*C,e[12]=R*C,e[13]=(h*g*i-m*l*i+m*t*f-A*g*f-h*t*p+A*l*p)*C,e[14]=(m*o*i-r*g*i-m*t*a+A*g*a+r*t*p-A*o*p)*C,e[15]=(r*l*i-h*o*i+h*t*a-A*l*a-r*t*f+A*o*f)*C,this}scale(e){let A=this.elements,t=e.x,i=e.y,s=e.z;return A[0]*=t,A[4]*=i,A[8]*=s,A[1]*=t,A[5]*=i,A[9]*=s,A[2]*=t,A[6]*=i,A[10]*=s,A[3]*=t,A[7]*=i,A[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,A=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],t=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(A,t,i))}makeTranslation(e,A,t){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,A,0,0,1,t,0,0,0,1),this}makeRotationX(e){let A=Math.cos(e),t=Math.sin(e);return this.set(1,0,0,0,0,A,-t,0,0,t,A,0,0,0,0,1),this}makeRotationY(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,0,t,0,0,1,0,0,-t,0,A,0,0,0,0,1),this}makeRotationZ(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,-t,0,0,t,A,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,A){let t=Math.cos(A),i=Math.sin(A),s=1-t,r=e.x,o=e.y,a=e.z,c=s*r,h=s*o;return this.set(c*r+t,c*o-i*a,c*a+i*o,0,c*o+i*a,h*o+t,h*a-i*r,0,c*a-i*o,h*a+i*r,s*a*a+t,0,0,0,0,1),this}makeScale(e,A,t){return this.set(e,0,0,0,0,A,0,0,0,0,t,0,0,0,0,1),this}makeShear(e,A,t,i,s,r){return this.set(1,t,s,0,e,1,r,0,A,i,1,0,0,0,0,1),this}compose(e,A,t){let i=this.elements,s=A._x,r=A._y,o=A._z,a=A._w,c=s+s,h=r+r,l=o+o,f=s*c,u=s*h,m=s*l,g=r*h,p=r*l,d=o*l,S=a*c,y=a*h,x=a*l,R=t.x,T=t.y,C=t.z;return i[0]=(1-(g+d))*R,i[1]=(u+x)*R,i[2]=(m-y)*R,i[3]=0,i[4]=(u-x)*T,i[5]=(1-(f+d))*T,i[6]=(p+S)*T,i[7]=0,i[8]=(m+y)*C,i[9]=(p-S)*C,i[10]=(1-(f+g))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,A,t){let i=this.elements,s=Fi.set(i[0],i[1],i[2]).length(),r=Fi.set(i[4],i[5],i[6]).length(),o=Fi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Nt.copy(this);let c=1/s,h=1/r,l=1/o;return Nt.elements[0]*=c,Nt.elements[1]*=c,Nt.elements[2]*=c,Nt.elements[4]*=h,Nt.elements[5]*=h,Nt.elements[6]*=h,Nt.elements[8]*=l,Nt.elements[9]*=l,Nt.elements[10]*=l,A.setFromRotationMatrix(Nt),t.x=s,t.y=r,t.z=o,this}makePerspective(e,A,t,i,s,r,o=Zt){let a=this.elements,c=2*s/(A-e),h=2*s/(t-i),l=(A+e)/(A-e),f=(t+i)/(t-i),u,m;if(o===Zt)u=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===$s)u=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=l,a[12]=0,a[1]=0,a[5]=h,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,A,t,i,s,r,o=Zt){let a=this.elements,c=1/(A-e),h=1/(t-i),l=1/(r-s),f=(A+e)*c,u=(t+i)*h,m,g;if(o===Zt)m=(r+s)*l,g=-2*l;else if(o===$s)m=s*l,g=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-f,a[1]=0,a[5]=2*h,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=g,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let A=this.elements,t=e.elements;for(let i=0;i<16;i++)if(A[i]!==t[i])return!1;return!0}fromArray(e,A=0){for(let t=0;t<16;t++)this.elements[t]=e[t+A];return this}toArray(e=[],A=0){let t=this.elements;return e[A]=t[0],e[A+1]=t[1],e[A+2]=t[2],e[A+3]=t[3],e[A+4]=t[4],e[A+5]=t[5],e[A+6]=t[6],e[A+7]=t[7],e[A+8]=t[8],e[A+9]=t[9],e[A+10]=t[10],e[A+11]=t[11],e[A+12]=t[12],e[A+13]=t[13],e[A+14]=t[14],e[A+15]=t[15],e}},Fi=new E,Nt=new be,Mp=new E(0,0,0),Sp=new E(1,1,1),In=new E,co=new E,ht=new E,eu=new be,Au=new Ct,zt=class n{constructor(e=0,A=0,t=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=A,this._z=t,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,A,t,i=this._order){return this._x=e,this._y=A,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,A=this._order,t=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],c=i[5],h=i[9],l=i[2],f=i[6],u=i[10];switch(A){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+A)}return this._order=A,t===!0&&this._onChangeCallback(),this}setFromQuaternion(e,A,t){return eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eu,A,t)}setFromVector3(e,A=this._order){return this.set(e.x,e.y,e.z,A)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],A=0){return e[A]=this._x,e[A+1]=this._y,e[A+2]=this._z,e[A+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zt.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wp=0,tu=new E,Oi=new Ct,hn=new be,lo=new E,Os=new E,bp=new E,Tp=new Ct,nu=new E(1,0,0),iu=new E(0,1,0),su=new E(0,0,1),ru={type:"added"},Ep={type:"removed"},Hi={type:"childadded",child:null},Cc={type:"childremoved",child:null},hA=class n extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Et(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new E,A=new zt,t=new Ct,i=new E(1,1,1);function s(){t.setFromEuler(A,!1)}function r(){A.setFromQuaternion(t,void 0,!1)}A._onChange(s),t._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:A},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new Ue}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,A){this.quaternion.setFromAxisAngle(e,A)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,A){return Oi.setFromAxisAngle(e,A),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,A){return Oi.setFromAxisAngle(e,A),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,A){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(A)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,A,t){e.isVector3?lo.copy(e):lo.set(e,A,t);let i=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Os,lo,this.up):hn.lookAt(lo,Os,this.up),this.quaternion.setFromRotationMatrix(hn),i&&(hn.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(hn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.add(arguments[A]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ru),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let A=this.children.indexOf(e);return A!==-1&&(e.parent=null,this.children.splice(A,1),e.dispatchEvent(Ep),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ru),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,A){if(this[e]===A)return this;for(let t=0,i=this.children.length;t<i;t++){let r=this.children[t].getObjectByProperty(e,A);if(r!==void 0)return r}}getObjectsByProperty(e,A,t=[]){this[e]===A&&t.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,A,t);return t}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let A=this.matrixWorld.elements;return e.set(A[8],A[9],A[10]).normalize()}raycast(){}traverse(e){e(this);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].traverseVisible(e)}traverseAncestors(e){let A=this.parent;A!==null&&(e(A),A.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].updateMatrixWorld(e)}updateWorldMatrix(e,A){let t=this.parent;if(e===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),A===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let A=e===void 0||typeof e=="string",t={};A&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let l=a[c];s(e.shapes,l)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(A){let o=r(e.geometries),a=r(e.materials),c=r(e.textures),h=r(e.images),l=r(e.shapes),f=r(e.skeletons),u=r(e.animations),m=r(e.nodes);o.length>0&&(t.geometries=o),a.length>0&&(t.materials=a),c.length>0&&(t.textures=c),h.length>0&&(t.images=h),l.length>0&&(t.shapes=l),f.length>0&&(t.skeletons=f),u.length>0&&(t.animations=u),m.length>0&&(t.nodes=m)}return t.object=i,t;function r(o){let a=[];for(let c in o){let h=o[c];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,A=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),A===!0)for(let t=0;t<e.children.length;t++){let i=e.children[t];this.add(i.clone())}return this}};hA.DEFAULT_UP=new E(0,1,0);hA.DEFAULT_MATRIX_AUTO_UPDATE=!0;hA.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ft=new E,un=new E,Pc=new E,fn=new E,zi=new E,ki=new E,ou=new E,Dc=new E,Ic=new E,Lc=new E,Uc=new Le,Bc=new Le,Nc=new Le,Bn=class n{constructor(e=new E,A=new E,t=new E){this.a=e,this.b=A,this.c=t}static getNormal(e,A,t,i){i.subVectors(t,A),Ft.subVectors(e,A),i.cross(Ft);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,A,t,i,s){Ft.subVectors(i,A),un.subVectors(t,A),Pc.subVectors(e,A);let r=Ft.dot(Ft),o=Ft.dot(un),a=Ft.dot(Pc),c=un.dot(un),h=un.dot(Pc),l=r*c-o*o;if(l===0)return s.set(0,0,0),null;let f=1/l,u=(c*a-o*h)*f,m=(r*h-o*a)*f;return s.set(1-u-m,m,u)}static containsPoint(e,A,t,i){return this.getBarycoord(e,A,t,i,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(e,A,t,i,s,r,o,a){return this.getBarycoord(e,A,t,i,fn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,fn.x),a.addScaledVector(r,fn.y),a.addScaledVector(o,fn.z),a)}static getInterpolatedAttribute(e,A,t,i,s,r){return Uc.setScalar(0),Bc.setScalar(0),Nc.setScalar(0),Uc.fromBufferAttribute(e,A),Bc.fromBufferAttribute(e,t),Nc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Uc,s.x),r.addScaledVector(Bc,s.y),r.addScaledVector(Nc,s.z),r}static isFrontFacing(e,A,t,i){return Ft.subVectors(t,A),un.subVectors(e,A),Ft.cross(un).dot(i)<0}set(e,A,t){return this.a.copy(e),this.b.copy(A),this.c.copy(t),this}setFromPointsAndIndices(e,A,t,i){return this.a.copy(e[A]),this.b.copy(e[t]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,A,t,i){return this.a.fromBufferAttribute(e,A),this.b.fromBufferAttribute(e,t),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ft.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Ft.cross(un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,A){return n.getBarycoord(e,this.a,this.b,this.c,A)}getInterpolation(e,A,t,i,s){return n.getInterpolation(e,this.a,this.b,this.c,A,t,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,A){let t=this.a,i=this.b,s=this.c,r,o;zi.subVectors(i,t),ki.subVectors(s,t),Dc.subVectors(e,t);let a=zi.dot(Dc),c=ki.dot(Dc);if(a<=0&&c<=0)return A.copy(t);Ic.subVectors(e,i);let h=zi.dot(Ic),l=ki.dot(Ic);if(h>=0&&l<=h)return A.copy(i);let f=a*l-h*c;if(f<=0&&a>=0&&h<=0)return r=a/(a-h),A.copy(t).addScaledVector(zi,r);Lc.subVectors(e,s);let u=zi.dot(Lc),m=ki.dot(Lc);if(m>=0&&u<=m)return A.copy(s);let g=u*c-a*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),A.copy(t).addScaledVector(ki,o);let p=h*m-u*l;if(p<=0&&l-h>=0&&u-m>=0)return ou.subVectors(s,i),o=(l-h)/(l-h+(u-m)),A.copy(i).addScaledVector(ou,o);let d=1/(p+g+f);return r=g*d,o=f*d,A.copy(t).addScaledVector(zi,r).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Fc(n,e,A){return A<0&&(A+=1),A>1&&(A-=1),A<1/6?n+(e-n)*6*A:A<1/2?e:A<2/3?n+(e-n)*6*(2/3-A):n}var Me=class{constructor(e,A,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,A,t)}set(e,A,t){if(A===void 0&&t===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,A,t);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,A=fA){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.toWorkingColorSpace(this,A),this}setRGB(e,A,t,i=Ge.workingColorSpace){return this.r=e,this.g=A,this.b=t,Ge.toWorkingColorSpace(this,i),this}setHSL(e,A,t,i=Ge.workingColorSpace){if(e=bl(e,1),A=Oe(A,0,1),t=Oe(t,0,1),A===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+A):t+A-t*A,r=2*t-s;this.r=Fc(r,s,e+1/3),this.g=Fc(r,s,e),this.b=Fc(r,s,e-1/3)}return Ge.toWorkingColorSpace(this,i),this}setStyle(e,A=fA){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,A);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,A);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,A);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,A);if(r===6)return this.setHex(parseInt(s,16),A);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,A);return this}setColorName(e,A=fA){let t=Tf[e.toLowerCase()];return t!==void 0?this.setHex(t,A):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fA){return Ge.fromWorkingColorSpace(ZA.copy(this),e),Math.round(Oe(ZA.r*255,0,255))*65536+Math.round(Oe(ZA.g*255,0,255))*256+Math.round(Oe(ZA.b*255,0,255))}getHexString(e=fA){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,A=Ge.workingColorSpace){Ge.fromWorkingColorSpace(ZA.copy(this),A);let t=ZA.r,i=ZA.g,s=ZA.b,r=Math.max(t,i,s),o=Math.min(t,i,s),a,c,h=(o+r)/2;if(o===r)a=0,c=0;else{let l=r-o;switch(c=h<=.5?l/(r+o):l/(2-r-o),r){case t:a=(i-s)/l+(i<s?6:0);break;case i:a=(s-t)/l+2;break;case s:a=(t-i)/l+4;break}a/=6}return e.h=a,e.s=c,e.l=h,e}getRGB(e,A=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(ZA.copy(this),A),e.r=ZA.r,e.g=ZA.g,e.b=ZA.b,e}getStyle(e=fA){Ge.fromWorkingColorSpace(ZA.copy(this),e);let A=ZA.r,t=ZA.g,i=ZA.b;return e!==fA?`color(${e} ${A.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(A*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(e,A,t){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+A,Ln.l+t)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,A){return this.r=e.r+A.r,this.g=e.g+A.g,this.b=e.b+A.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,A){return this.r+=(e.r-this.r)*A,this.g+=(e.g-this.g)*A,this.b+=(e.b-this.b)*A,this}lerpColors(e,A,t){return this.r=e.r+(A.r-e.r)*t,this.g=e.g+(A.g-e.g)*t,this.b=e.b+(A.b-e.b)*t,this}lerpHSL(e,A){this.getHSL(Ln),e.getHSL(ho);let t=qs(Ln.h,ho.h,A),i=qs(Ln.s,ho.s,A),s=qs(Ln.l,ho.l,A);return this.setHSL(t,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let A=this.r,t=this.g,i=this.b,s=e.elements;return this.r=s[0]*A+s[3]*t+s[6]*i,this.g=s[1]*A+s[4]*t+s[7]*i,this.b=s[2]*A+s[5]*t+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,A=0){return this.r=e[A],this.g=e[A+1],this.b=e[A+2],this}toArray(e=[],A=0){return e[A]=this.r,e[A+1]=this.g,e[A+2]=this.b,e}fromBufferAttribute(e,A){return this.r=e.getX(A),this.g=e.getY(A),this.b=e.getZ(A),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ZA=new Me;Me.NAMES=Tf;var Rp=0,it=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Et(),this.name="",this.type="Material",this.blending=ri,this.side=Ht,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Zi,this.blendEquation=Kt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let A in e){let t=e[A];if(t===void 0){console.warn(`THREE.Material: parameter '${A}' has value of undefined.`);continue}let i=this[A];if(i===void 0){console.warn(`THREE.Material: '${A}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[A]=t}}toJSON(e){let A=e===void 0||typeof e=="string";A&&(e={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(e).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(e).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(e).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(e).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(e).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(t.blending=this.blending),this.side!==Ht&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==Lo&&(t.blendSrc=this.blendSrc),this.blendDst!==Zi&&(t.blendDst=this.blendDst),this.blendEquation!==Kt&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==oi&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qc&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(t.stencilFail=this.stencilFail),this.stencilZFail!==si&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(A){let s=i(e.textures),r=i(e.images);s.length>0&&(t.textures=s),r.length>0&&(t.images=r)}return t}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let A=e.clippingPlanes,t=null;if(A!==null){let i=A.length;t=new Array(i);for(let s=0;s!==i;++s)t[s]=A[s].clone()}return this.clippingPlanes=t,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},st=class extends it{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pn=Cp();function Cp(){let n=new ArrayBuffer(4),e=new Float32Array(n),A=new Uint32Array(n),t=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(t[a]=0,t[a|256]=32768,i[a]=24,i[a|256]=24):c<-14?(t[a]=1024>>-c-14,t[a|256]=1024>>-c-14|32768,i[a]=-c-1,i[a|256]=-c-1):c<=15?(t[a]=c+15<<10,t[a|256]=c+15<<10|32768,i[a]=13,i[a|256]=13):c<128?(t[a]=31744,t[a|256]=64512,i[a]=24,i[a|256]=24):(t[a]=31744,t[a|256]=64512,i[a]=13,i[a|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[a]=c|h}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)r[a]=a<<23;r[31]=1199570944,r[32]=2147483648;for(let a=33;a<63;++a)r[a]=2147483648+(a-32<<23);r[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(o[a]=1024);return{floatView:e,uint32View:A,baseTable:t,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:o}}function Pp(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Oe(n,-65504,65504),pn.floatView[0]=n;let e=pn.uint32View[0],A=e>>23&511;return pn.baseTable[A]+((e&8388607)>>pn.shiftTable[A])}function Dp(n){let e=n>>10;return pn.uint32View[0]=pn.mantissaTable[pn.offsetTable[e]+(n&1023)]+pn.exponentTable[e],pn.floatView[0]}var Qs=class{static toHalfFloat(e){return Pp(e)}static fromHalfFloat(e){return Dp(e)}},CA=new E,uo=new ne,Ip=0,eA=class{constructor(e,A,t=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=e,this.itemSize=A,this.count=e!==void 0?e.length/A:0,this.normalized=t,this.usage=Uo,this.updateRanges=[],this.gpuType=at,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,A){this.updateRanges.push({start:e,count:A})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,A,t){e*=this.itemSize,t*=A.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=A.array[t+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let A=0,t=this.count;A<t;A++)uo.fromBufferAttribute(this,A),uo.applyMatrix3(e),this.setXY(A,uo.x,uo.y);else if(this.itemSize===3)for(let A=0,t=this.count;A<t;A++)CA.fromBufferAttribute(this,A),CA.applyMatrix3(e),this.setXYZ(A,CA.x,CA.y,CA.z);return this}applyMatrix4(e){for(let A=0,t=this.count;A<t;A++)CA.fromBufferAttribute(this,A),CA.applyMatrix4(e),this.setXYZ(A,CA.x,CA.y,CA.z);return this}applyNormalMatrix(e){for(let A=0,t=this.count;A<t;A++)CA.fromBufferAttribute(this,A),CA.applyNormalMatrix(e),this.setXYZ(A,CA.x,CA.y,CA.z);return this}transformDirection(e){for(let A=0,t=this.count;A<t;A++)CA.fromBufferAttribute(this,A),CA.transformDirection(e),this.setXYZ(A,CA.x,CA.y,CA.z);return this}set(e,A=0){return this.array.set(e,A),this}getComponent(e,A){let t=this.array[e*this.itemSize+A];return this.normalized&&(t=Ot(t,this.array)),t}setComponent(e,A,t){return this.normalized&&(t=nA(t,this.array)),this.array[e*this.itemSize+A]=t,this}getX(e){let A=this.array[e*this.itemSize];return this.normalized&&(A=Ot(A,this.array)),A}setX(e,A){return this.normalized&&(A=nA(A,this.array)),this.array[e*this.itemSize]=A,this}getY(e){let A=this.array[e*this.itemSize+1];return this.normalized&&(A=Ot(A,this.array)),A}setY(e,A){return this.normalized&&(A=nA(A,this.array)),this.array[e*this.itemSize+1]=A,this}getZ(e){let A=this.array[e*this.itemSize+2];return this.normalized&&(A=Ot(A,this.array)),A}setZ(e,A){return this.normalized&&(A=nA(A,this.array)),this.array[e*this.itemSize+2]=A,this}getW(e){let A=this.array[e*this.itemSize+3];return this.normalized&&(A=Ot(A,this.array)),A}setW(e,A){return this.normalized&&(A=nA(A,this.array)),this.array[e*this.itemSize+3]=A,this}setXY(e,A,t){return e*=this.itemSize,this.normalized&&(A=nA(A,this.array),t=nA(t,this.array)),this.array[e+0]=A,this.array[e+1]=t,this}setXYZ(e,A,t,i){return e*=this.itemSize,this.normalized&&(A=nA(A,this.array),t=nA(t,this.array),i=nA(i,this.array)),this.array[e+0]=A,this.array[e+1]=t,this.array[e+2]=i,this}setXYZW(e,A,t,i,s){return e*=this.itemSize,this.normalized&&(A=nA(A,this.array),t=nA(t,this.array),i=nA(i,this.array),s=nA(s,this.array)),this.array[e+0]=A,this.array[e+1]=t,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uo&&(e.usage=this.usage),e}};var er=class extends eA{constructor(e,A,t){super(new Uint16Array(e),A,t)}};var Ar=class extends eA{constructor(e,A,t){super(new Uint32Array(e),A,t)}};var SA=class extends eA{constructor(e,A,t){super(new Float32Array(e),A,t)}},Lp=0,wt=new be,Oc=new hA,Vi=new E,ut=new et,Hs=new et,FA=new E,PA=class n extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Et(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tl(e)?Ar:er)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,A){return this.attributes[e]=A,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,A,t=0){this.groups.push({start:e,count:A,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(e,A){this.drawRange.start=e,this.drawRange.count=A}applyMatrix4(e){let A=this.attributes.position;A!==void 0&&(A.applyMatrix4(e),A.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new Ue().getNormalMatrix(e);t.applyNormalMatrix(s),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wt.makeRotationFromQuaternion(e),this.applyMatrix4(wt),this}rotateX(e){return wt.makeRotationX(e),this.applyMatrix4(wt),this}rotateY(e){return wt.makeRotationY(e),this.applyMatrix4(wt),this}rotateZ(e){return wt.makeRotationZ(e),this.applyMatrix4(wt),this}translate(e,A,t){return wt.makeTranslation(e,A,t),this.applyMatrix4(wt),this}scale(e,A,t){return wt.makeScale(e,A,t),this.applyMatrix4(wt),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let A=this.getAttribute("position");if(A===void 0){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}this.setAttribute("position",new SA(t,3))}else{let t=Math.min(e.length,A.count);for(let i=0;i<t;i++){let s=e[i];A.setXYZ(i,s.x,s.y,s.z||0)}e.length>A.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),A.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new et);let e=this.attributes.position,A=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),A)for(let t=0,i=A.length;t<i;t++){let s=A[t];ut.setFromBufferAttribute(s),this.morphTargetsRelative?(FA.addVectors(this.boundingBox.min,ut.min),this.boundingBox.expandByPoint(FA),FA.addVectors(this.boundingBox.max,ut.max),this.boundingBox.expandByPoint(FA)):(this.boundingBox.expandByPoint(ut.min),this.boundingBox.expandByPoint(ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nt);let e=this.attributes.position,A=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){let t=this.boundingSphere.center;if(ut.setFromBufferAttribute(e),A)for(let s=0,r=A.length;s<r;s++){let o=A[s];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(FA.addVectors(ut.min,Hs.min),ut.expandByPoint(FA),FA.addVectors(ut.max,Hs.max),ut.expandByPoint(FA)):(ut.expandByPoint(Hs.min),ut.expandByPoint(Hs.max))}ut.getCenter(t);let i=0;for(let s=0,r=e.count;s<r;s++)FA.fromBufferAttribute(e,s),i=Math.max(i,t.distanceToSquared(FA));if(A)for(let s=0,r=A.length;s<r;s++){let o=A[s],a=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)FA.fromBufferAttribute(o,c),a&&(Vi.fromBufferAttribute(e,c),FA.add(Vi)),i=Math.max(i,t.distanceToSquared(FA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,A=this.attributes;if(e===null||A.position===void 0||A.normal===void 0||A.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=A.position,i=A.normal,s=A.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new eA(new Float32Array(4*t.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let I=0;I<t.count;I++)o[I]=new E,a[I]=new E;let c=new E,h=new E,l=new E,f=new ne,u=new ne,m=new ne,g=new E,p=new E;function d(I,w,v){c.fromBufferAttribute(t,I),h.fromBufferAttribute(t,w),l.fromBufferAttribute(t,v),f.fromBufferAttribute(s,I),u.fromBufferAttribute(s,w),m.fromBufferAttribute(s,v),h.sub(c),l.sub(c),u.sub(f),m.sub(f);let D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(l,-u.y).multiplyScalar(D),p.copy(l).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(D),o[I].add(g),o[w].add(g),o[v].add(g),a[I].add(p),a[w].add(p),a[v].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,w=S.length;I<w;++I){let v=S[I],D=v.start,k=v.count;for(let H=D,G=D+k;H<G;H+=3)d(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let y=new E,x=new E,R=new E,T=new E;function C(I){R.fromBufferAttribute(i,I),T.copy(R);let w=o[I];y.copy(w),y.sub(R.multiplyScalar(R.dot(w))).normalize(),x.crossVectors(T,w);let D=x.dot(a[I])<0?-1:1;r.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,w=S.length;I<w;++I){let v=S[I],D=v.start,k=v.count;for(let H=D,G=D+k;H<G;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,A=this.getAttribute("position");if(A!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new eA(new Float32Array(A.count*3),3),this.setAttribute("normal",t);else for(let f=0,u=t.count;f<u;f++)t.setXYZ(f,0,0,0);let i=new E,s=new E,r=new E,o=new E,a=new E,c=new E,h=new E,l=new E;if(e)for(let f=0,u=e.count;f<u;f+=3){let m=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(A,m),s.fromBufferAttribute(A,g),r.fromBufferAttribute(A,p),h.subVectors(r,s),l.subVectors(i,s),h.cross(l),o.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),c.fromBufferAttribute(t,p),o.add(h),a.add(h),c.add(h),t.setXYZ(m,o.x,o.y,o.z),t.setXYZ(g,a.x,a.y,a.z),t.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=A.count;f<u;f+=3)i.fromBufferAttribute(A,f+0),s.fromBufferAttribute(A,f+1),r.fromBufferAttribute(A,f+2),h.subVectors(r,s),l.subVectors(i,s),h.cross(l),t.setXYZ(f+0,h.x,h.y,h.z),t.setXYZ(f+1,h.x,h.y,h.z),t.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let A=0,t=e.count;A<t;A++)FA.fromBufferAttribute(e,A),FA.normalize(),e.setXYZ(A,FA.x,FA.y,FA.z)}toNonIndexed(){function e(o,a){let c=o.array,h=o.itemSize,l=o.normalized,f=new c.constructor(a.length*h),u=0,m=0;for(let g=0,p=a.length;g<p;g++){o.isInterleavedBufferAttribute?u=a[g]*o.data.stride+o.offset:u=a[g]*h;for(let d=0;d<h;d++)f[m++]=c[u++]}return new eA(f,h,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let A=new n,t=this.index.array,i=this.attributes;for(let o in i){let a=i[o],c=e(a,t);A.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let h=0,l=c.length;h<l;h++){let f=c[h],u=e(f,t);a.push(u)}A.morphAttributes[o]=a}A.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];A.addGroup(c.start,c.count,c.materialIndex)}return A}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let A=this.index;A!==null&&(e.data.index={type:A.array.constructor.name,array:Array.prototype.slice.call(A.array)});let t=this.attributes;for(let a in t){let c=t[a];e.data.attributes[a]=c.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let l=0,f=c.length;l<f;l++){let u=c[l];h.push(u.toJSON(e.data))}h.length>0&&(i[a]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let A={};this.name=e.name;let t=e.index;t!==null&&this.setIndex(t.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(A))}let s=e.morphAttributes;for(let c in s){let h=[],l=s[c];for(let f=0,u=l.length;f<u;f++)h.push(l[f].clone(A));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let l=r[c];this.addGroup(l.start,l.count,l.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},au=new be,ni=new hi,fo=new nt,cu=new E,po=new E,mo=new E,go=new E,Hc=new E,xo=new E,lu=new E,_o=new E,ke=class extends hA{constructor(e=new PA,A=new st){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,A){let t=this.geometry,i=t.attributes.position,s=t.morphAttributes.position,r=t.morphTargetsRelative;A.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){xo.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let h=o[a],l=s[a];h!==0&&(Hc.fromBufferAttribute(l,e),r?xo.addScaledVector(Hc,h):xo.addScaledVector(Hc.sub(A),h))}A.add(xo)}return A}raycast(e,A){let t=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),fo.copy(t.boundingSphere),fo.applyMatrix4(s),ni.copy(e.ray).recast(e.near),!(fo.containsPoint(ni.origin)===!1&&(ni.intersectSphere(fo,cu)===null||ni.origin.distanceToSquared(cu)>(e.far-e.near)**2))&&(au.copy(s).invert(),ni.copy(e.ray).applyMatrix4(au),!(t.boundingBox!==null&&ni.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(e,A,ni)))}_computeIntersections(e,A,t){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,l=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){let p=f[m],d=r[p.materialIndex],S=Math.max(p.start,u.start),y=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let x=S,R=y;x<R;x+=3){let T=o.getX(x),C=o.getX(x+1),I=o.getX(x+2);i=vo(this,d,e,t,c,h,l,T,C,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,A.push(i))}}else{let m=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let p=m,d=g;p<d;p+=3){let S=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);i=vo(this,r,e,t,c,h,l,S,y,x),i&&(i.faceIndex=Math.floor(p/3),A.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){let p=f[m],d=r[p.materialIndex],S=Math.max(p.start,u.start),y=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let x=S,R=y;x<R;x+=3){let T=x,C=x+1,I=x+2;i=vo(this,d,e,t,c,h,l,T,C,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,A.push(i))}}else{let m=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let p=m,d=g;p<d;p+=3){let S=p,y=p+1,x=p+2;i=vo(this,r,e,t,c,h,l,S,y,x),i&&(i.faceIndex=Math.floor(p/3),A.push(i))}}}};function Up(n,e,A,t,i,s,r,o){let a;if(e.side===GA?a=t.intersectTriangle(r,s,i,!0,o):a=t.intersectTriangle(i,s,r,e.side===Ht,o),a===null)return null;_o.copy(o),_o.applyMatrix4(n.matrixWorld);let c=A.ray.origin.distanceTo(_o);return c<A.near||c>A.far?null:{distance:c,point:_o.clone(),object:n}}function vo(n,e,A,t,i,s,r,o,a,c){n.getVertexPosition(o,po),n.getVertexPosition(a,mo),n.getVertexPosition(c,go);let h=Up(n,e,A,t,po,mo,go,lu);if(h){let l=new E;Bn.getBarycoord(lu,po,mo,go,l),i&&(h.uv=Bn.getInterpolatedAttribute(i,o,a,c,l,new ne)),s&&(h.uv1=Bn.getInterpolatedAttribute(s,o,a,c,l,new ne)),r&&(h.normal=Bn.getInterpolatedAttribute(r,o,a,c,l,new E),h.normal.dot(t.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:a,c,normal:new E,materialIndex:0};Bn.getNormal(po,mo,go,f.normal),h.face=f,h.barycoord=l}return h}var Pt=class n extends PA{constructor(e=1,A=1,t=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:A,depth:t,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],h=[],l=[],f=0,u=0;m("z","y","x",-1,-1,t,A,e,r,s,0),m("z","y","x",1,-1,t,A,-e,r,s,1),m("x","z","y",1,1,e,t,A,i,r,2),m("x","z","y",1,-1,e,t,-A,i,r,3),m("x","y","z",1,-1,e,A,t,i,s,4),m("x","y","z",-1,-1,e,A,-t,i,s,5),this.setIndex(a),this.setAttribute("position",new SA(c,3)),this.setAttribute("normal",new SA(h,3)),this.setAttribute("uv",new SA(l,2));function m(g,p,d,S,y,x,R,T,C,I,w){let v=x/C,D=R/I,k=x/2,H=R/2,G=T/2,$=C+1,W=I+1,X=0,L=0,Y=new E;for(let Ae=0;Ae<W;Ae++){let me=Ae*D-H;for(let He=0;He<$;He++){let Je=He*v-k;Y[g]=Je*S,Y[p]=me*y,Y[d]=G,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[p]=0,Y[d]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),l.push(He/C),l.push(1-Ae/I),X+=1}}for(let Ae=0;Ae<I;Ae++)for(let me=0;me<C;me++){let He=f+me+$*Ae,Je=f+me+$*(Ae+1),Z=f+(me+1)+$*(Ae+1),te=f+(me+1)+$*Ae;a.push(He,Je,te),a.push(Je,Z,te),L+=6}o.addGroup(u,L,w),u+=L,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vi(n){let e={};for(let A in n){e[A]={};for(let t in n[A]){let i=n[A][t];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[A][t]=null):e[A][t]=i.clone():Array.isArray(i)?e[A][t]=i.slice():e[A][t]=i}}return e}function $A(n){let e={};for(let A=0;A<n.length;A++){let t=vi(n[A]);for(let i in t)e[i]=t[i]}return e}function Bp(n){let e=[];for(let A=0;A<n.length;A++)e.push(n[A].clone());return e}function El(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var qa={clone:vi,merge:$A},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,OA=class extends it{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vi(e.uniforms),this.uniformsGroups=Bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let A=super.toJSON(e);A.glslVersion=this.glslVersion,A.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?A.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?A.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?A.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?A.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?A.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?A.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?A.uniforms[i]={type:"m4",value:r.toArray()}:A.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(A.defines=this.defines),A.vertexShader=this.vertexShader,A.fragmentShader=this.fragmentShader,A.lights=this.lights,A.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(A.extensions=t),A}},tr=class extends hA{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Zt}copy(e,A){return super.copy(e,A),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,A){super.updateWorldMatrix(e,A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new E,hu=new ne,uu=new ne,MA=class extends tr{constructor(e=50,A=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=A,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,A){return super.copy(e,A),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let A=.5*this.getFilmHeight()/e;this.fov=li*2*Math.atan(A),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return li*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,A,t){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,A){return this.getViewBounds(e,hu,uu),A.subVectors(uu,hu)}setViewOffset(e,A,t,i,s,r){this.aspect=e/A,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=A,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,A=e*Math.tan(Xs*.5*this.fov)/this.zoom,t=2*A,i=this.aspect*t,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/a,A-=r.offsetY*t/c,i*=r.width/a,t*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,A,A-t,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let A=super.toJSON(e);return A.object.fov=this.fov,A.object.zoom=this.zoom,A.object.near=this.near,A.object.far=this.far,A.object.focus=this.focus,A.object.aspect=this.aspect,this.view!==null&&(A.object.view=Object.assign({},this.view)),A.object.filmGauge=this.filmGauge,A.object.filmOffset=this.filmOffset,A}},Gi=-90,Wi=1,Qi=class extends hA{constructor(e,A,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new MA(Gi,Wi,e,A);i.layers=this.layers,this.add(i);let s=new MA(Gi,Wi,e,A);s.layers=this.layers,this.add(s);let r=new MA(Gi,Wi,e,A);r.layers=this.layers,this.add(r);let o=new MA(Gi,Wi,e,A);o.layers=this.layers,this.add(o);let a=new MA(Gi,Wi,e,A);a.layers=this.layers,this.add(a);let c=new MA(Gi,Wi,e,A);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,A=this.children.concat(),[t,i,s,r,o,a]=A;for(let c of A)this.remove(c);if(e===Zt)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===$s)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of A)this.add(c),c.updateMatrixWorld()}update(e,A){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,c,h]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,e.setRenderTarget(t,0,i),e.render(A,s),e.setRenderTarget(t,1,i),e.render(A,r),e.setRenderTarget(t,2,i),e.render(A,o),e.setRenderTarget(t,3,i),e.render(A,a),e.setRenderTarget(t,4,i),e.render(A,c),t.texture.generateMipmaps=g,e.setRenderTarget(t,5,i),e.render(A,h),e.setRenderTarget(l,f,u),e.xr.enabled=m,t.texture.needsPMREMUpdate=!0}},nr=class extends dA{constructor(e=[],A=xi,t,i,s,r,o,a,c,h){super(e,A,t,i,s,r,o,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},es=class extends DA{constructor(e=1,A={}){super(e,e,A),this.isWebGLCubeRenderTarget=!0;let t={width:e,height:e,depth:1},i=[t,t,t,t,t,t];this.texture=new nr(i,A.mapping,A.wrapS,A.wrapT,A.magFilter,A.minFilter,A.format,A.type,A.anisotropy,A.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=A.generateMipmaps!==void 0?A.generateMipmaps:!1,this.texture.minFilter=A.minFilter!==void 0?A.minFilter:oA}fromEquirectangularTexture(e,A){this.texture.type=A.type,this.texture.colorSpace=A.colorSpace,this.texture.generateMipmaps=A.generateMipmaps,this.texture.minFilter=A.minFilter,this.texture.magFilter=A.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pt(5,5,5),s=new OA({name:"CubemapFromEquirect",uniforms:vi(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:GA,blending:Sn});s.uniforms.tEquirect.value=A;let r=new ke(i,s),o=A.minFilter;return A.minFilter===ot&&(A.minFilter=oA),new Qi(1,10,this).update(e,r),A.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,A=!0,t=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(A,t,i);e.setRenderTarget(s)}},kA=class extends hA{constructor(){super(),this.isGroup=!0,this.type="Group"}},Op={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kA,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kA,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kA,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let A=this._hand;if(A)for(let t of e.hand.values())this._getHandJoint(A,t)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,A,t){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,c=this._hand;if(e&&A.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let p=A.getJointPose(g,t),d=this._getHandJoint(c,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],f=h.position.distanceTo(l.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=A.getPose(e.gripSpace,t),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=A.getPose(e.targetRaySpace,t),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,A){if(e.joints[A.jointName]===void 0){let t=new kA;t.matrixAutoUpdate=!1,t.visible=!1,e.joints[A.jointName]=t,e.add(t)}return e.joints[A.jointName]}};var kt=class extends hA{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zt,this.environmentIntensity=1,this.environmentRotation=new zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,A){return super.copy(e,A),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let A=super.toJSON(e);return this.fog!==null&&(A.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(A.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(A.object.backgroundIntensity=this.backgroundIntensity),A.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(A.object.environmentIntensity=this.environmentIntensity),A.object.environmentRotation=this.environmentRotation.toArray(),A}},ui=class{constructor(e,A){this.isInterleavedBuffer=!0,this.array=e,this.stride=A,this.count=e!==void 0?e.length/A:0,this.usage=Uo,this.updateRanges=[],this.version=0,this.uuid=Et()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,A){this.updateRanges.push({start:e,count:A})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,A,t){e*=this.stride,t*=A.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=A.array[t+i];return this}set(e,A=0){return this.array.set(e,A),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Et()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let A=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(A,this.stride);return t.setUsage(this.usage),t}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Et()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},QA=new E,Fn=class n{constructor(e,A,t,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=A,this.offset=t,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let A=0,t=this.data.count;A<t;A++)QA.fromBufferAttribute(this,A),QA.applyMatrix4(e),this.setXYZ(A,QA.x,QA.y,QA.z);return this}applyNormalMatrix(e){for(let A=0,t=this.count;A<t;A++)QA.fromBufferAttribute(this,A),QA.applyNormalMatrix(e),this.setXYZ(A,QA.x,QA.y,QA.z);return this}transformDirection(e){for(let A=0,t=this.count;A<t;A++)QA.fromBufferAttribute(this,A),QA.transformDirection(e),this.setXYZ(A,QA.x,QA.y,QA.z);return this}getComponent(e,A){let t=this.array[e*this.data.stride+this.offset+A];return this.normalized&&(t=Ot(t,this.array)),t}setComponent(e,A,t){return this.normalized&&(t=nA(t,this.array)),this.data.array[e*this.data.stride+this.offset+A]=t,this}setX(e,A){return this.normalized&&(A=nA(A,this.array)),this.data.array[e*this.data.stride+this.offset]=A,this}setY(e,A){return this.normalized&&(A=nA(A,this.array)),this.data.array[e*this.data.stride+this.offset+1]=A,this}setZ(e,A){return this.normalized&&(A=nA(A,this.array)),this.data.array[e*this.data.stride+this.offset+2]=A,this}setW(e,A){return this.normalized&&(A=nA(A,this.array)),this.data.array[e*this.data.stride+this.offset+3]=A,this}getX(e){let A=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(A=Ot(A,this.array)),A}getY(e){let A=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(A=Ot(A,this.array)),A}getZ(e){let A=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(A=Ot(A,this.array)),A}getW(e){let A=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(A=Ot(A,this.array)),A}setXY(e,A,t){return e=e*this.data.stride+this.offset,this.normalized&&(A=nA(A,this.array),t=nA(t,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this}setXYZ(e,A,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(A=nA(A,this.array),t=nA(t,this.array),i=nA(i,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this.data.array[e+2]=i,this}setXYZW(e,A,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(A=nA(A,this.array),t=nA(t,this.array),i=nA(i,this.array),s=nA(s,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let A=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)A.push(this.data.array[i+s])}return new eA(new this.array.constructor(A),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let A=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)A.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:A,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var fu=new E,du=new Le,pu=new Le,Hp=new E,mu=new be,yo=new E,zc=new nt,gu=new be,kc=new hi,ir=class extends ke{constructor(e,A){super(e,A),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kc,this.bindMatrix=new be,this.bindMatrixInverse=new be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new et),this.boundingBox.makeEmpty();let A=e.getAttribute("position");for(let t=0;t<A.count;t++)this.getVertexPosition(t,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nt),this.boundingSphere.makeEmpty();let A=e.getAttribute("position");for(let t=0;t<A.count;t++)this.getVertexPosition(t,yo),this.boundingSphere.expandByPoint(yo)}copy(e,A){return super.copy(e,A),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,A){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(i),e.ray.intersectsSphere(zc)!==!1&&(gu.copy(i).invert(),kc.copy(e.ray).applyMatrix4(gu),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,A,kc)))}getVertexPosition(e,A){return super.getVertexPosition(e,A),this.applyBoneTransform(e,A),A}bind(e,A){this.skeleton=e,A===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),A=this.matrixWorld),this.bindMatrix.copy(A),this.bindMatrixInverse.copy(A).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Le,A=this.geometry.attributes.skinWeight;for(let t=0,i=A.count;t<i;t++){e.fromBufferAttribute(A,t);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),A.setXYZW(t,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,A){let t=this.skeleton,i=this.geometry;du.fromBufferAttribute(i.attributes.skinIndex,e),pu.fromBufferAttribute(i.attributes.skinWeight,e),fu.copy(A).applyMatrix4(this.bindMatrix),A.set(0,0,0);for(let s=0;s<4;s++){let r=pu.getComponent(s);if(r!==0){let o=du.getComponent(s);mu.multiplyMatrices(t.bones[o].matrixWorld,t.boneInverses[o]),A.addScaledVector(Hp.copy(fu).applyMatrix4(mu),r)}}return A.applyMatrix4(this.bindMatrixInverse)}},ts=class extends hA{constructor(){super(),this.isBone=!0,this.type="Bone"}},$t=class extends dA{constructor(e=null,A=1,t=1,i,s,r,o,a,c=xA,h=xA,l,f){super(null,r,o,a,c,h,i,s,l,f),this.isDataTexture=!0,this.image={data:e,width:A,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xu=new be,zp=new be,sr=class n{constructor(e=[],A=[]){this.uuid=Et(),this.bones=e.slice(0),this.boneInverses=A,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,A=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),A.length===0)this.calculateInverses();else if(e.length!==A.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,A=this.bones.length;e<A;e++){let t=new be;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,A=this.bones.length;e<A;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,A=this.bones.length;e<A;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,A=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:zp;xu.multiplyMatrices(o,A[s]),xu.toArray(t,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let A=new Float32Array(e*e*4);A.set(this.boneMatrices);let t=new $t(A,e,e,LA,at);return t.needsUpdate=!0,this.boneMatrices=A,this.boneTexture=t,this}getBoneByName(e){for(let A=0,t=this.bones.length;A<t;A++){let i=this.bones[A];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,A){this.uuid=e.uuid;for(let t=0,i=e.bones.length;t<i;t++){let s=e.bones[t],r=A[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new ts),this.bones.push(r),this.boneInverses.push(new be().fromArray(e.boneInverses[t]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let A=this.bones,t=this.boneInverses;for(let i=0,s=A.length;i<s;i++){let r=A[i];e.bones.push(r.uuid);let o=t[i];e.boneInverses.push(o.toArray())}return e}},Jt=class extends eA{constructor(e,A,t,i=1){super(e,A,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xi=new be,_u=new be,Mo=[],vu=new et,kp=new be,zs=new ke,ks=new nt,rr=class extends ke{constructor(e,A,t){super(e,A),this.isInstancedMesh=!0,this.instanceMatrix=new Jt(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,kp)}computeBoundingBox(){let e=this.geometry,A=this.count;this.boundingBox===null&&(this.boundingBox=new et),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<A;t++)this.getMatrixAt(t,Xi),vu.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(vu)}computeBoundingSphere(){let e=this.geometry,A=this.count;this.boundingSphere===null&&(this.boundingSphere=new nt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<A;t++)this.getMatrixAt(t,Xi),ks.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(ks)}copy(e,A){return super.copy(e,A),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,A){A.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,A){A.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,A){let t=A.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t.length+1,r=e*s+1;for(let o=0;o<t.length;o++)t[o]=i[r+o]}raycast(e,A){let t=this.matrixWorld,i=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(t),e.ray.intersectsSphere(ks)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xi),_u.multiplyMatrices(t,Xi),zs.matrixWorld=_u,zs.raycast(e,Mo);for(let r=0,o=Mo.length;r<o;r++){let a=Mo[r];a.instanceId=s,a.object=this,A.push(a)}Mo.length=0}}setColorAt(e,A){this.instanceColor===null&&(this.instanceColor=new Jt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),A.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,A){A.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,A){let t=A.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new $t(new Float32Array(i*this.count),i,this.count,zn,at));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<t.length;c++)r+=t[c];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;s[a]=o,s.set(t,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vc=new E,Vp=new E,Gp=new Ue,bt=class{constructor(e=new E(1,0,0),A=0){this.isPlane=!0,this.normal=e,this.constant=A}set(e,A){return this.normal.copy(e),this.constant=A,this}setComponents(e,A,t,i){return this.normal.set(e,A,t),this.constant=i,this}setFromNormalAndCoplanarPoint(e,A){return this.normal.copy(e),this.constant=-A.dot(this.normal),this}setFromCoplanarPoints(e,A,t){let i=Vc.subVectors(t,A).cross(Vp.subVectors(e,A)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,A){return A.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,A){let t=e.delta(Vc),i=this.normal.dot(t);if(i===0)return this.distanceToPoint(e.start)===0?A.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:A.copy(e.start).addScaledVector(t,s)}intersectsLine(e){let A=this.distanceToPoint(e.start),t=this.distanceToPoint(e.end);return A<0&&t>0||t<0&&A>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,A){let t=A||Gp.getNormalMatrix(e),i=this.coplanarPoint(Vc).applyMatrix4(e),s=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ii=new nt,So=new E,ns=class{constructor(e=new bt,A=new bt,t=new bt,i=new bt,s=new bt,r=new bt){this.planes=[e,A,t,i,s,r]}set(e,A,t,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(A),o[2].copy(t),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let A=this.planes;for(let t=0;t<6;t++)A[t].copy(e.planes[t]);return this}setFromProjectionMatrix(e,A=Zt){let t=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],a=i[3],c=i[4],h=i[5],l=i[6],f=i[7],u=i[8],m=i[9],g=i[10],p=i[11],d=i[12],S=i[13],y=i[14],x=i[15];if(t[0].setComponents(a-s,f-c,p-u,x-d).normalize(),t[1].setComponents(a+s,f+c,p+u,x+d).normalize(),t[2].setComponents(a+r,f+h,p+m,x+S).normalize(),t[3].setComponents(a-r,f-h,p-m,x-S).normalize(),t[4].setComponents(a-o,f-l,p-g,x-y).normalize(),A===Zt)t[5].setComponents(a+o,f+l,p+g,x+y).normalize();else if(A===$s)t[5].setComponents(o,l,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+A);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let A=e.geometry;A.boundingSphere===null&&A.computeBoundingSphere(),ii.copy(A.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){let A=this.planes,t=e.center,i=-e.radius;for(let s=0;s<6;s++)if(A[s].distanceToPoint(t)<i)return!1;return!0}intersectsBox(e){let A=this.planes;for(let t=0;t<6;t++){let i=A[t];if(So.x=i.normal.x>0?e.max.x:e.min.x,So.y=i.normal.y>0?e.max.y:e.min.y,So.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let A=this.planes;for(let t=0;t<6;t++)if(A[t].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var is=class extends it{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Oo=new E,Ho=new E,yu=new be,Vs=new hi,wo=new nt,Gc=new E,Mu=new E,fi=class extends hA{constructor(e=new PA,A=new is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let A=e.attributes.position,t=[0];for(let i=1,s=A.count;i<s;i++)Oo.fromBufferAttribute(A,i-1),Ho.fromBufferAttribute(A,i),t[i]=t[i-1],t[i]+=Oo.distanceTo(Ho);e.setAttribute("lineDistance",new SA(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,A){let t=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),wo.copy(t.boundingSphere),wo.applyMatrix4(i),wo.radius+=s,e.ray.intersectsSphere(wo)===!1)return;yu.copy(i).invert(),Vs.copy(e.ray).applyMatrix4(yu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=this.isLineSegments?2:1,h=t.index,f=t.attributes.position;if(h!==null){let u=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let g=u,p=m-1;g<p;g+=c){let d=h.getX(g),S=h.getX(g+1),y=bo(this,e,Vs,a,d,S,g);y&&A.push(y)}if(this.isLineLoop){let g=h.getX(m-1),p=h.getX(u),d=bo(this,e,Vs,a,g,p,m-1);d&&A.push(d)}}else{let u=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let g=u,p=m-1;g<p;g+=c){let d=bo(this,e,Vs,a,g,g+1,g);d&&A.push(d)}if(this.isLineLoop){let g=bo(this,e,Vs,a,m-1,u,m-1);g&&A.push(g)}}}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function bo(n,e,A,t,i,s,r){let o=n.geometry.attributes.position;if(Oo.fromBufferAttribute(o,i),Ho.fromBufferAttribute(o,s),A.distanceSqToSegment(Oo,Ho,Gc,Mu)>t)return;Gc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Gc);if(!(c<e.near||c>e.far))return{distance:c,point:Mu.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Su=new E,wu=new E,or=class extends fi{constructor(e,A){super(e,A),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let A=e.attributes.position,t=[];for(let i=0,s=A.count;i<s;i+=2)Su.fromBufferAttribute(A,i),wu.fromBufferAttribute(A,i+1),t[i]=i===0?0:t[i-1],t[i+1]=t[i]+Su.distanceTo(wu);e.setAttribute("lineDistance",new SA(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ar=class extends fi{constructor(e,A){super(e,A),this.isLineLoop=!0,this.type="LineLoop"}},ss=class extends it{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bu=new be,el=new hi,To=new nt,Eo=new E,cr=class extends hA{constructor(e=new PA,A=new ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,A){let t=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),To.copy(t.boundingSphere),To.applyMatrix4(i),To.radius+=s,e.ray.intersectsSphere(To)===!1)return;bu.copy(i).invert(),el.copy(e.ray).applyMatrix4(bu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=t.index,l=t.attributes.position;if(c!==null){let f=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let m=f,g=u;m<g;m++){let p=c.getX(m);Eo.fromBufferAttribute(l,p),Tu(Eo,p,a,i,e,A,this)}}else{let f=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let m=f,g=u;m<g;m++)Eo.fromBufferAttribute(l,m),Tu(Eo,m,a,i,e,A,this)}}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Tu(n,e,A,t,i,s,r){let o=el.distanceSqToPoint(n);if(o<A){let a=new E;el.closestPointToPoint(n,a),a.applyMatrix4(t);let c=i.ray.origin.distanceTo(a);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var lr=class extends dA{constructor(e,A,t,i,s,r,o,a,c){super(e,A,t,i,s,r,o,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class extends dA{constructor(e,A,t=Hn,i,s,r,o=xA,a=xA,c,h=Ki){if(h!==Ki&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,s,r,o,a,h,t,c),this.isDepthTexture=!0,this.image={width:e,height:A},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let A=super.toJSON(e);return this.compareFunction!==null&&(A.compareFunction=this.compareFunction),A}};var pi=class n extends PA{constructor(e=1,A=32,t=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:A,thetaStart:t,thetaLength:i},A=Math.max(3,A);let s=[],r=[],o=[],a=[],c=new E,h=new ne;r.push(0,0,0),o.push(0,0,1),a.push(.5,.5);for(let l=0,f=3;l<=A;l++,f+=3){let u=t+l/A*i;c.x=e*Math.cos(u),c.y=e*Math.sin(u),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,a.push(h.x,h.y)}for(let l=1;l<=A;l++)s.push(l,l+1,0);this.setIndex(s),this.setAttribute("position",new SA(r,3)),this.setAttribute("normal",new SA(o,3)),this.setAttribute("uv",new SA(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var ft=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,A){let t=this.getUtoTmapping(e);return this.getPoint(t,A)}getPoints(e=5){let A=[];for(let t=0;t<=e;t++)A.push(this.getPoint(t/e));return A}getSpacedPoints(e=5){let A=[];for(let t=0;t<=e;t++)A.push(this.getPointAt(t/e));return A}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let A=[],t,i=this.getPoint(0),s=0;A.push(0);for(let r=1;r<=e;r++)t=this.getPoint(r/e),s+=t.distanceTo(i),A.push(s),i=t;return this.cacheArcLengths=A,A}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,A=null){let t=this.getLengths(),i=0,s=t.length,r;A?r=A:r=e*t[s-1];let o=0,a=s-1,c;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),c=t[i]-r,c<0)o=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,t[i]===r)return i/(s-1);let h=t[i],f=t[i+1]-h,u=(r-h)/f;return(i+u)/(s-1)}getTangent(e,A){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=A||(r.isVector2?new ne:new E);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,A){let t=this.getUtoTmapping(e);return this.getTangent(t,A)}computeFrenetFrames(e,A=!1){let t=new E,i=[],s=[],r=[],o=new E,a=new be;for(let u=0;u<=e;u++){let m=u/e;i[u]=this.getTangentAt(m,new E)}s[0]=new E,r[0]=new E;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),l=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,t.set(1,0,0)),l<=c&&(c=l,t.set(0,1,0)),f<=c&&t.set(0,0,1),o.crossVectors(i[0],t).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Oe(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,m))}r[u].crossVectors(i[u],s[u])}if(A===!0){let u=Math.acos(Oe(s[0].dot(s[e]),-1,1));u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let m=1;m<=e;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rs=class extends ft{constructor(e=0,A=0,t=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=A,this.xRadius=t,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,A=new ne){let t=A,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=a-this.aX,u=c-this.aY;a=f*h-u*l+this.aX,c=f*l+u*h+this.aY}return t.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zo=class extends rs{constructor(e,A,t,i,s,r){super(e,A,t,t,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Rl(){let n=0,e=0,A=0,t=0;function i(s,r,o,a){n=s,e=o,A=-3*s+3*r-2*o-a,t=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,c){i(r,o,c*(o-s),c*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,c,h,l){let f=(r-s)/c-(o-s)/(c+h)+(o-r)/h,u=(o-r)/h-(a-r)/(h+l)+(a-o)/l;f*=h,u*=h,i(r,o,f,u)},calc:function(s){let r=s*s,o=r*s;return n+e*s+A*r+t*o}}}var Ro=new E,Wc=new Rl,Xc=new Rl,qc=new Rl,ko=class extends ft{constructor(e=[],A=!1,t="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=A,this.curveType=t,this.tension=i}getPoint(e,A=new E){let t=A,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Ro.subVectors(i[0],i[1]).add(i[0]),c=Ro);let l=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Ro.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(l),u),g=Math.pow(l.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),Wc.initNonuniformCatmullRom(c.x,l.x,f.x,h.x,m,g,p),Xc.initNonuniformCatmullRom(c.y,l.y,f.y,h.y,m,g,p),qc.initNonuniformCatmullRom(c.z,l.z,f.z,h.z,m,g,p)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,l.x,f.x,h.x,this.tension),Xc.initCatmullRom(c.y,l.y,f.y,h.y,this.tension),qc.initCatmullRom(c.z,l.z,f.z,h.z,this.tension));return t.set(Wc.calc(a),Xc.calc(a),qc.calc(a)),t}copy(e){super.copy(e),this.points=[];for(let A=0,t=e.points.length;A<t;A++){let i=e.points[A];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let A=0,t=this.points.length;A<t;A++){let i=this.points[A];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let A=0,t=e.points.length;A<t;A++){let i=e.points[A];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eu(n,e,A,t,i){let s=(t-e)*.5,r=(i-A)*.5,o=n*n,a=n*o;return(2*A-2*t+s+r)*a+(-3*A+3*t-2*s-r)*o+s*n+A}function Wp(n,e){let A=1-n;return A*A*e}function Xp(n,e){return 2*(1-n)*n*e}function qp(n,e){return n*n*e}function Ys(n,e,A,t){return Wp(n,e)+Xp(n,A)+qp(n,t)}function Yp(n,e){let A=1-n;return A*A*A*e}function Zp(n,e){let A=1-n;return 3*A*A*n*e}function Kp(n,e){return 3*(1-n)*n*n*e}function $p(n,e){return n*n*n*e}function Zs(n,e,A,t,i){return Yp(n,e)+Zp(n,A)+Kp(n,t)+$p(n,i)}var hr=class extends ft{constructor(e=new ne,A=new ne,t=new ne,i=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=A,this.v2=t,this.v3=i}getPoint(e,A=new ne){let t=A,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return t.set(Zs(e,i.x,s.x,r.x,o.x),Zs(e,i.y,s.y,r.y,o.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends ft{constructor(e=new E,A=new E,t=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=A,this.v2=t,this.v3=i}getPoint(e,A=new E){let t=A,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return t.set(Zs(e,i.x,s.x,r.x,o.x),Zs(e,i.y,s.y,r.y,o.y),Zs(e,i.z,s.z,r.z,o.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ur=class extends ft{constructor(e=new ne,A=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=A}getPoint(e,A=new ne){let t=A;return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,A){return this.getPoint(e,A)}getTangent(e,A=new ne){return A.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,A){return this.getTangent(e,A)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends ft{constructor(e=new E,A=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=A}getPoint(e,A=new E){let t=A;return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,A){return this.getPoint(e,A)}getTangent(e,A=new E){return A.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,A){return this.getTangent(e,A)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends ft{constructor(e=new ne,A=new ne,t=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=A,this.v2=t}getPoint(e,A=new ne){let t=A,i=this.v0,s=this.v1,r=this.v2;return t.set(Ys(e,i.x,s.x,r.x),Ys(e,i.y,s.y,r.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends ft{constructor(e=new E,A=new E,t=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=A,this.v2=t}getPoint(e,A=new E){let t=A,i=this.v0,s=this.v1,r=this.v2;return t.set(Ys(e,i.x,s.x,r.x),Ys(e,i.y,s.y,r.y),Ys(e,i.z,s.z,r.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends ft{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,A=new ne){let t=A,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],l=i[r>i.length-3?i.length-1:r+2];return t.set(Eu(o,a.x,c.x,h.x,l.x),Eu(o,a.y,c.y,h.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let A=0,t=e.points.length;A<t;A++){let i=e.points[A];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let A=0,t=this.points.length;A<t;A++){let i=this.points[A];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let A=0,t=e.points.length;A<t;A++){let i=e.points[A];this.points.push(new ne().fromArray(i))}return this}},Ru=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:ko,CubicBezierCurve:hr,CubicBezierCurve3:Vo,EllipseCurve:rs,LineCurve:ur,LineCurve3:Go,QuadraticBezierCurve:fr,QuadraticBezierCurve3:Wo,SplineCurve:dr}),Xo=class extends ft{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),A=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(A)){let t=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ru[t](A,e))}return this}getPoint(e,A){let t=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=t){let r=i[s]-t,o=this.curves[s],a=o.getLength(),c=a===0?0:1-r/a;return o.getPointAt(c,A)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],A=0;for(let t=0,i=this.curves.length;t<i;t++)A+=this.curves[t].getLength(),e.push(A);return this.cacheLengths=e,e}getSpacedPoints(e=40){let A=[];for(let t=0;t<=e;t++)A.push(this.getPoint(t/e));return this.autoClose&&A.push(A[0]),A}getPoints(e=12){let A=[],t;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let c=0;c<a.length;c++){let h=a[c];t&&t.equals(h)||(A.push(h),t=h)}}return this.autoClose&&A.length>1&&!A[A.length-1].equals(A[0])&&A.push(A[0]),A}copy(e){super.copy(e),this.curves=[];for(let A=0,t=e.curves.length;A<t;A++){let i=e.curves[A];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let A=0,t=this.curves.length;A<t;A++){let i=this.curves[A];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let A=0,t=e.curves.length;A<t;A++){let i=e.curves[A];this.curves.push(new Ru[i.type]().fromJSON(i))}return this}},pr=class extends Xo{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let A=1,t=e.length;A<t;A++)this.lineTo(e[A].x,e[A].y);return this}moveTo(e,A){return this.currentPoint.set(e,A),this}lineTo(e,A){let t=new ur(this.currentPoint.clone(),new ne(e,A));return this.curves.push(t),this.currentPoint.set(e,A),this}quadraticCurveTo(e,A,t,i){let s=new fr(this.currentPoint.clone(),new ne(e,A),new ne(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}bezierCurveTo(e,A,t,i,s,r){let o=new hr(this.currentPoint.clone(),new ne(e,A),new ne(t,i),new ne(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let A=[this.currentPoint.clone()].concat(e),t=new dr(A);return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,A,t,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,A+a,t,i,s,r),this}absarc(e,A,t,i,s,r){return this.absellipse(e,A,t,t,i,s,r),this}ellipse(e,A,t,i,s,r,o,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,A+h,t,i,s,r,o,a),this}absellipse(e,A,t,i,s,r,o,a){let c=new rs(e,A,t,i,s,r,o,a);if(this.curves.length>0){let l=c.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},os=class extends pr{constructor(e){super(e),this.uuid=Et(),this.type="Shape",this.holes=[]}getPointsHoles(e){let A=[];for(let t=0,i=this.holes.length;t<i;t++)A[t]=this.holes[t].getPoints(e);return A}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let A=0,t=e.holes.length;A<t;A++){let i=e.holes[A];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let A=0,t=this.holes.length;A<t;A++){let i=this.holes[A];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let A=0,t=e.holes.length;A<t;A++){let i=e.holes[A];this.holes.push(new pr().fromJSON(i))}return this}};function Jp(n,e,A=2){let t=e&&e.length,i=t?e[0]*A:n.length,s=Ef(n,0,i,A,!0),r=[];if(!s||s.next===s.prev)return r;let o,a,c;if(t&&(s=tm(n,e,s,A)),n.length>80*A){o=1/0,a=1/0;let h=-1/0,l=-1/0;for(let f=A;f<i;f+=A){let u=n[f],m=n[f+1];u<o&&(o=u),m<a&&(a=m),u>h&&(h=u),m>l&&(l=m)}c=Math.max(h-o,l-a),c=c!==0?32767/c:0}return mr(s,r,A,o,a,c,0),r}function Ef(n,e,A,t,i){let s;if(i===fm(n,e,A,t)>0)for(let r=e;r<A;r+=t)s=Cu(r/t|0,n[r],n[r+1],s);else for(let r=A-t;r>=e;r-=t)s=Cu(r/t|0,n[r],n[r+1],s);return s&&as(s,s.next)&&(xr(s),s=s.next),s}function mi(n,e){if(!n)return n;e||(e=n);let A=n,t;do if(t=!1,!A.steiner&&(as(A,A.next)||gA(A.prev,A,A.next)===0)){if(xr(A),A=e=A.prev,A===A.next)break;t=!0}else A=A.next;while(t||A!==e);return e}function mr(n,e,A,t,i,s,r){if(!n)return;!r&&s&&om(n,t,i,s);let o=n;for(;n.prev!==n.next;){let a=n.prev,c=n.next;if(s?Qp(n,t,i,s):jp(n)){e.push(a.i,n.i,c.i),xr(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=em(mi(n),e),mr(n,e,A,t,i,s,2)):r===2&&Am(n,e,A,t,i,s):mr(mi(n),e,A,t,i,s,1);break}}}function jp(n){let e=n.prev,A=n,t=n.next;if(gA(e,A,t)>=0)return!1;let i=e.x,s=A.x,r=t.x,o=e.y,a=A.y,c=t.y,h=Math.min(i,s,r),l=Math.min(o,a,c),f=Math.max(i,s,r),u=Math.max(o,a,c),m=t.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=l&&m.y<=u&&Ws(i,o,s,a,r,c,m.x,m.y)&&gA(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qp(n,e,A,t){let i=n.prev,s=n,r=n.next;if(gA(i,s,r)>=0)return!1;let o=i.x,a=s.x,c=r.x,h=i.y,l=s.y,f=r.y,u=Math.min(o,a,c),m=Math.min(h,l,f),g=Math.max(o,a,c),p=Math.max(h,l,f),d=Al(u,m,e,A,t),S=Al(g,p,e,A,t),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=d&&x&&x.z<=S;){if(y.x>=u&&y.x<=g&&y.y>=m&&y.y<=p&&y!==i&&y!==r&&Ws(o,h,a,l,c,f,y.x,y.y)&&gA(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=g&&x.y>=m&&x.y<=p&&x!==i&&x!==r&&Ws(o,h,a,l,c,f,x.x,x.y)&&gA(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=u&&y.x<=g&&y.y>=m&&y.y<=p&&y!==i&&y!==r&&Ws(o,h,a,l,c,f,y.x,y.y)&&gA(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=u&&x.x<=g&&x.y>=m&&x.y<=p&&x!==i&&x!==r&&Ws(o,h,a,l,c,f,x.x,x.y)&&gA(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function em(n,e){let A=n;do{let t=A.prev,i=A.next.next;!as(t,i)&&Cf(t,A,A.next,i)&&gr(t,i)&&gr(i,t)&&(e.push(t.i,A.i,i.i),xr(A),xr(A.next),A=n=i),A=A.next}while(A!==n);return mi(A)}function Am(n,e,A,t,i,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&lm(r,o)){let a=Pf(r,o);r=mi(r,r.next),a=mi(a,a.next),mr(r,e,A,t,i,s,0),mr(a,e,A,t,i,s,0);return}o=o.next}r=r.next}while(r!==n)}function tm(n,e,A,t){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*t,a=s<r-1?e[s+1]*t:n.length,c=Ef(n,o,a,t,!1);c===c.next&&(c.steiner=!0),i.push(cm(c))}i.sort(nm);for(let s=0;s<i.length;s++)A=im(i[s],A);return A}function nm(n,e){let A=n.x-e.x;if(A===0&&(A=n.y-e.y,A===0)){let t=(n.next.y-n.y)/(n.next.x-n.x),i=(e.next.y-e.y)/(e.next.x-e.x);A=t-i}return A}function im(n,e){let A=sm(n,e);if(!A)return e;let t=Pf(A,n);return mi(t,t.next),mi(A,A.next)}function sm(n,e){let A=e,t=n.x,i=n.y,s=-1/0,r;if(as(n,A))return A;do{if(as(n,A.next))return A.next;if(i<=A.y&&i>=A.next.y&&A.next.y!==A.y){let l=A.x+(i-A.y)*(A.next.x-A.x)/(A.next.y-A.y);if(l<=t&&l>s&&(s=l,r=A.x<A.next.x?A:A.next,l===t))return r}A=A.next}while(A!==e);if(!r)return null;let o=r,a=r.x,c=r.y,h=1/0;A=r;do{if(t>=A.x&&A.x>=a&&t!==A.x&&Rf(i<c?t:s,i,a,c,i<c?s:t,i,A.x,A.y)){let l=Math.abs(i-A.y)/(t-A.x);gr(A,n)&&(l<h||l===h&&(A.x>r.x||A.x===r.x&&rm(r,A)))&&(r=A,h=l)}A=A.next}while(A!==o);return r}function rm(n,e){return gA(n.prev,n,e.prev)<0&&gA(e.next,n,n.next)<0}function om(n,e,A,t){let i=n;do i.z===0&&(i.z=Al(i.x,i.y,e,A,t)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,am(i)}function am(n){let e,A=1;do{let t=n,i;n=null;let s=null;for(e=0;t;){e++;let r=t,o=0;for(let c=0;c<A&&(o++,r=r.nextZ,!!r);c++);let a=A;for(;o>0||a>0&&r;)o!==0&&(a===0||!r||t.z<=r.z)?(i=t,t=t.nextZ,o--):(i=r,r=r.nextZ,a--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;t=r}s.nextZ=null,A*=2}while(e>1);return n}function Al(n,e,A,t,i){return n=(n-A)*i|0,e=(e-t)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function cm(n){let e=n,A=n;do(e.x<A.x||e.x===A.x&&e.y<A.y)&&(A=e),e=e.next;while(e!==n);return A}function Rf(n,e,A,t,i,s,r,o){return(i-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(t-o)>=(A-r)*(e-o)&&(A-r)*(s-o)>=(i-r)*(t-o)}function Ws(n,e,A,t,i,s,r,o){return!(n===r&&e===o)&&Rf(n,e,A,t,i,s,r,o)}function lm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!hm(n,e)&&(gr(n,e)&&gr(e,n)&&um(n,e)&&(gA(n.prev,n,e.prev)||gA(n,e.prev,e))||as(n,e)&&gA(n.prev,n,n.next)>0&&gA(e.prev,e,e.next)>0)}function gA(n,e,A){return(e.y-n.y)*(A.x-e.x)-(e.x-n.x)*(A.y-e.y)}function as(n,e){return n.x===e.x&&n.y===e.y}function Cf(n,e,A,t){let i=Po(gA(n,e,A)),s=Po(gA(n,e,t)),r=Po(gA(A,t,n)),o=Po(gA(A,t,e));return!!(i!==s&&r!==o||i===0&&Co(n,A,e)||s===0&&Co(n,t,e)||r===0&&Co(A,n,t)||o===0&&Co(A,e,t))}function Co(n,e,A){return e.x<=Math.max(n.x,A.x)&&e.x>=Math.min(n.x,A.x)&&e.y<=Math.max(n.y,A.y)&&e.y>=Math.min(n.y,A.y)}function Po(n){return n>0?1:n<0?-1:0}function hm(n,e){let A=n;do{if(A.i!==n.i&&A.next.i!==n.i&&A.i!==e.i&&A.next.i!==e.i&&Cf(A,A.next,n,e))return!0;A=A.next}while(A!==n);return!1}function gr(n,e){return gA(n.prev,n,n.next)<0?gA(n,e,n.next)>=0&&gA(n,n.prev,e)>=0:gA(n,e,n.prev)<0||gA(n,n.next,e)<0}function um(n,e){let A=n,t=!1,i=(n.x+e.x)/2,s=(n.y+e.y)/2;do A.y>s!=A.next.y>s&&A.next.y!==A.y&&i<(A.next.x-A.x)*(s-A.y)/(A.next.y-A.y)+A.x&&(t=!t),A=A.next;while(A!==n);return t}function Pf(n,e){let A=tl(n.i,n.x,n.y),t=tl(e.i,e.x,e.y),i=n.next,s=e.prev;return n.next=e,e.prev=n,A.next=i,i.prev=A,t.next=A,A.prev=t,s.next=t,t.prev=s,t}function Cu(n,e,A,t){let i=tl(n,e,A);return t?(i.next=t.next,i.prev=t,t.next.prev=i,t.next=i):(i.prev=i,i.next=i),i}function xr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tl(n,e,A){return{i:n,x:e,y:A,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fm(n,e,A,t){let i=0;for(let s=e,r=A-t;s<A;s+=t)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var nl=class{static triangulate(e,A,t=2){return Jp(e,A,t)}},Yi=class n{static area(e){let A=e.length,t=0;for(let i=A-1,s=0;s<A;i=s++)t+=e[i].x*e[s].y-e[s].x*e[i].y;return t*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,A){let t=[],i=[],s=[];Pu(e),Du(t,e);let r=e.length;A.forEach(Pu);for(let a=0;a<A.length;a++)i.push(r),r+=A[a].length,Du(t,A[a]);let o=nl.triangulate(t,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}};function Pu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Du(n,e){for(let A=0;A<e.length;A++)n.push(e[A].x),n.push(e[A].y)}var dt=class n extends PA{constructor(e=1,A=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:A,widthSegments:t,heightSegments:i};let s=e/2,r=A/2,o=Math.floor(t),a=Math.floor(i),c=o+1,h=a+1,l=e/o,f=A/a,u=[],m=[],g=[],p=[];for(let d=0;d<h;d++){let S=d*f-r;for(let y=0;y<c;y++){let x=y*l-s;m.push(x,-S,0),g.push(0,0,1),p.push(y/o),p.push(1-d/a)}}for(let d=0;d<a;d++)for(let S=0;S<o;S++){let y=S+c*d,x=S+c*(d+1),R=S+1+c*(d+1),T=S+1+c*d;u.push(y,x,T),u.push(x,R,T)}this.setIndex(u),this.setAttribute("position",new SA(m,3)),this.setAttribute("normal",new SA(g,3)),this.setAttribute("uv",new SA(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class n extends PA{constructor(e=new os([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),A=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:A};let t=[],i=[],s=[],r=[],o=0,a=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,a,h),o+=a,a=0;this.setIndex(t),this.setAttribute("position",new SA(i,3)),this.setAttribute("normal",new SA(s,3)),this.setAttribute("uv",new SA(r,2));function c(h){let l=i.length/3,f=h.extractPoints(A),u=f.shape,m=f.holes;Yi.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,d=m.length;p<d;p++){let S=m[p];Yi.isClockWise(S)===!0&&(m[p]=S.reverse())}let g=Yi.triangulateShape(u,m);for(let p=0,d=m.length;p<d;p++){let S=m[p];u=u.concat(S)}for(let p=0,d=u.length;p<d;p++){let S=u[p];i.push(S.x,S.y,0),s.push(0,0,1),r.push(S.x,S.y)}for(let p=0,d=g.length;p<d;p++){let S=g[p],y=S[0]+l,x=S[1]+l,R=S[2]+l;t.push(y,x,R),a+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),A=this.parameters.shapes;return dm(A,e)}static fromJSON(e,A){let t=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=A[e.shapes[i]];t.push(r)}return new n(t,e.curveSegments)}};function dm(n,e){if(e.shapes=[],Array.isArray(n))for(let A=0,t=n.length;A<t;A++){let i=n[A];e.shapes.push(i.uuid)}else e.shapes.push(n.uuid);return e}var vr=class n extends PA{constructor(e=1,A=32,t=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:A,heightSegments:t,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},A=Math.max(3,Math.floor(A)),t=Math.max(2,Math.floor(t));let a=Math.min(r+o,Math.PI),c=0,h=[],l=new E,f=new E,u=[],m=[],g=[],p=[];for(let d=0;d<=t;d++){let S=[],y=d/t,x=0;d===0&&r===0?x=.5/A:d===t&&a===Math.PI&&(x=-.5/A);for(let R=0;R<=A;R++){let T=R/A;l.x=-e*Math.cos(i+T*s)*Math.sin(r+y*o),l.y=e*Math.cos(r+y*o),l.z=e*Math.sin(i+T*s)*Math.sin(r+y*o),m.push(l.x,l.y,l.z),f.copy(l).normalize(),g.push(f.x,f.y,f.z),p.push(T+x,1-y),S.push(c++)}h.push(S)}for(let d=0;d<t;d++)for(let S=0;S<A;S++){let y=h[d][S+1],x=h[d][S],R=h[d+1][S],T=h[d+1][S+1];(d!==0||r>0)&&u.push(y,x,T),(d!==t-1||a<Math.PI)&&u.push(x,R,T)}this.setIndex(u),this.setAttribute("position",new SA(m,3)),this.setAttribute("normal",new SA(g,3)),this.setAttribute("uv",new SA(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cs=class extends OA{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},IA=class extends it{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},KA=class extends IA{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(A){this.ior=(1+.4*A)/(1-.4*A)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qo=class extends it{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yo=class extends it{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function pm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mm(n){function e(i,s){return n[i]-n[s]}let A=n.length,t=new Array(A);for(let i=0;i!==A;++i)t[i]=i;return t.sort(e),t}function Iu(n,e,A){let t=n.length,i=new n.constructor(t);for(let s=0,r=0;r!==t;++s){let o=A[s]*e;for(let a=0;a!==e;++a)i[r++]=n[o+a]}return i}function Df(n,e,A,t){let i=1,s=n[0];for(;s!==void 0&&s[t]===void 0;)s=n[i++];if(s===void 0)return;let r=s[t];if(r!==void 0)if(Array.isArray(r))do r=s[t],r!==void 0&&(e.push(s.time),A.push(...r)),s=n[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[t],r!==void 0&&(e.push(s.time),r.toArray(A,A.length)),s=n[i++];while(s!==void 0);else do r=s[t],r!==void 0&&(e.push(s.time),A.push(r)),s=n[i++];while(s!==void 0)}var _n=class{constructor(e,A,t,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new A.constructor(t),this.sampleValues=A,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(e){let A=this.parameterPositions,t=this._cachedIndex,i=A[t],s=A[t-1];t:{e:{let r;A:{n:if(!(e<i)){for(let o=t+2;;){if(i===void 0){if(e<s)break n;return t=A.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===o)break;if(s=i,i=A[++t],e<i)break e}r=A.length;break A}if(!(e>=s)){let o=A[1];e<o&&(t=2,s=o);for(let a=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===a)break;if(i=s,s=A[--t-1],e>=s)break e}r=t,t=0;break A}break t}for(;t<r;){let o=t+r>>>1;e<A[o]?r=o:t=o+1}if(i=A[t],s=A[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=A.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,i)}return this.interpolate_(t,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let A=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)A[r]=t[s+r];return A}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends _n{constructor(e,A,t,i){super(e,A,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,A,t){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:s=e,o=2*A-t;break;case jc:s=i.length-2,o=A+i[s]-i[s+1];break;default:s=e,o=t}if(a===void 0)switch(this.getSettings_().endingEnd){case Jc:r=e,a=2*t-A;break;case jc:r=1,a=t+i[1]-i[0];break;default:r=e-1,a=A}let c=(t-A)*.5,h=this.valueSize;this._weightPrev=c/(A-o),this._weightNext=c/(a-t),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,h=this._offsetPrev,l=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(t-A)/(i-A),g=m*m,p=g*m,d=-f*p+2*f*g-f*m,S=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*m+1,y=(-1-u)*p+(1.5+u)*g+.5*m,x=u*p-u*g;for(let R=0;R!==o;++R)s[R]=d*r[h+R]+S*r[c+R]+y*r[a+R]+x*r[l+R];return s}},Ko=class extends _n{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,h=(t-A)/(i-A),l=1-h;for(let f=0;f!==o;++f)s[f]=r[c+f]*l+r[a+f]*h;return s}},$o=class extends _n{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rt=class{constructor(e,A,t,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(A===void 0||A.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(A,this.TimeBufferType),this.values=Do(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let A=e.constructor,t;if(A.toJSON!==this.toJSON)t=A.toJSON(e);else{t={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(t.interpolation=i)}return t.type=e.ValueTypeName,t}InterpolantFactoryMethodDiscrete(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let A;switch(e){case ai:A=this.InterpolantFactoryMethodDiscrete;break;case ci:A=this.InterpolantFactoryMethodLinear;break;case Io:A=this.InterpolantFactoryMethodSmooth;break}if(A===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=A,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ai;case this.InterpolantFactoryMethodLinear:return ci;case this.InterpolantFactoryMethodSmooth:return Io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let A=this.times;for(let t=0,i=A.length;t!==i;++t)A[t]+=e}return this}scale(e){if(e!==1){let A=this.times;for(let t=0,i=A.length;t!==i;++t)A[t]*=e}return this}trim(e,A){let t=this.times,i=t.length,s=0,r=i-1;for(;s!==i&&t[s]<e;)++s;for(;r!==-1&&t[r]>A;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=t.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,A=this.getValueSize();A-Math.floor(A)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let t=this.times,i=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=t[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&pm(i))for(let o=0,a=i.length;o!==a;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),A=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===Io,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)a=!0;else{let l=o*t,f=l-t,u=l+t;for(let m=0;m!==t;++m){let g=A[l+m];if(g!==A[f+m]||g!==A[u+m]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let l=o*t,f=r*t;for(let u=0;u!==t;++u)A[f+u]=A[l+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*t,a=r*t,c=0;c!==t;++c)A[a+c]=A[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=A.slice(0,r*t)):(this.times=e,this.values=A),this}clone(){let e=this.times.slice(),A=this.values.slice(),t=this.constructor,i=new t(this.name,e,A);return i.createInterpolant=this.createInterpolant,i}};rt.prototype.ValueTypeName="";rt.prototype.TimeBufferType=Float32Array;rt.prototype.ValueBufferType=Float32Array;rt.prototype.DefaultInterpolation=ci;var vn=class extends rt{constructor(e,A,t){super(e,A,t)}};vn.prototype.ValueTypeName="bool";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=ai;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends rt{constructor(e,A,t,i){super(e,A,t,i)}};yr.prototype.ValueTypeName="color";var jt=class extends rt{constructor(e,A,t,i){super(e,A,t,i)}};jt.prototype.ValueTypeName="number";var Jo=class extends _n{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(t-A)/(i-A),c=e*o;for(let h=c+o;c!==h;c+=4)Ct.slerpFlat(s,0,r,c-o,r,c,a);return s}},Qt=class extends rt{constructor(e,A,t,i){super(e,A,t,i)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};Qt.prototype.ValueTypeName="quaternion";Qt.prototype.InterpolantFactoryMethodSmooth=void 0;var yn=class extends rt{constructor(e,A,t){super(e,A,t)}};yn.prototype.ValueTypeName="string";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=ai;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var en=class extends rt{constructor(e,A,t,i){super(e,A,t,i)}};en.prototype.ValueTypeName="vector";var Mr=class{constructor(e="",A=-1,t=[],i=hf){this.name=e,this.tracks=t,this.duration=A,this.blendMode=i,this.uuid=Et(),this.duration<0&&this.resetDuration()}static parse(e){let A=[],t=e.tracks,i=1/(e.fps||1);for(let r=0,o=t.length;r!==o;++r)A.push(xm(t[r]).scale(i));let s=new this(e.name,e.duration,A,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let A=[],t=e.tracks,i={name:e.name,duration:e.duration,tracks:A,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=t.length;s!==r;++s)A.push(rt.toJSON(t[s]));return i}static CreateFromMorphTargetSequence(e,A,t,i){let s=A.length,r=[];for(let o=0;o<s;o++){let a=[],c=[];a.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=mm(a);a=Iu(a,1,h),c=Iu(c,1,h),!i&&a[0]===0&&(a.push(s),c.push(c[0])),r.push(new jt(".morphTargetInfluences["+A[o].name+"]",a,c).scale(1/t))}return new this(e,-1,r)}static findByName(e,A){let t=e;if(!Array.isArray(e)){let i=e;t=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<t.length;i++)if(t[i].name===A)return t[i];return null}static CreateClipsFromMorphTargetSequences(e,A,t){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,a=e.length;o<a;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let l=h[1],f=i[l];f||(i[l]=f=[]),f.push(c)}}let r=[];for(let o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],A,t));return r}static parseAnimation(e,A){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(l,f,u,m,g){if(u.length!==0){let p=[],d=[];Df(u,p,d,m),p.length!==0&&g.push(new l(f,p,d))}},i=[],s=e.name||"default",r=e.fps||30,o=e.blendMode,a=e.length||-1,c=e.hierarchy||[];for(let l=0;l<c.length;l++){let f=c[l].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let u={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)u[f[m].morphTargets[g]]=-1;for(let g in u){let p=[],d=[];for(let S=0;S!==f[m].morphTargets.length;++S){let y=f[m];p.push(y.time),d.push(y.morphTarget===g?1:0)}i.push(new jt(".morphTargetInfluence["+g+"]",p,d))}a=u.length*r}else{let u=".bones["+A[l].name+"]";t(en,u+".position",f,"pos",i),t(Qt,u+".quaternion",f,"rot",i),t(en,u+".scale",f,"scl",i)}}return i.length===0?null:new this(s,a,i,o)}resetDuration(){let e=this.tracks,A=0;for(let t=0,i=e.length;t!==i;++t){let s=this.tracks[t];A=Math.max(A,s.times[s.times.length-1])}return this.duration=A,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let A=0;A<this.tracks.length;A++)e=e&&this.tracks[A].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let A=0;A<this.tracks.length;A++)e.push(this.tracks[A].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function gm(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return jt;case"vector":case"vector2":case"vector3":case"vector4":return en;case"color":return yr;case"quaternion":return Qt;case"bool":case"boolean":return vn;case"string":return yn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function xm(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gm(n.type);if(n.times===void 0){let A=[],t=[];Df(n.keys,A,t,"value"),n.times=A,n.values=t}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var mn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},jo=class{constructor(e,A,t){let i=this,s=!1,r=0,o=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=A,this.onError=t,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,l){return c.push(h,l),this},this.removeHandler=function(h){let l=c.indexOf(h);return l!==-1&&c.splice(l,2),this},this.getHandler=function(h){for(let l=0,f=c.length;l<f;l+=2){let u=c[l],m=c[l+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},If=new jo,An=class{constructor(e){this.manager=e!==void 0?e:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,A){let t=this;return new Promise(function(i,s){t.load(e,i,A,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};An.DEFAULT_MATERIAL_NAME="__DEFAULT";var dn={},il=class extends Error{constructor(e,A){super(e),this.response=A}},ls=class extends An{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,A,t,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=mn.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{A&&A(s),this.manager.itemEnd(e)},0),s;if(dn[e]!==void 0){dn[e].push({onLoad:A,onProgress:t,onError:i});return}dn[e]=[],dn[e].push({onLoad:A,onProgress:t,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,a=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=dn[e],l=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,m=u!==0,g=0,p=new ReadableStream({start(d){S();function S(){l.read().then(({done:y,value:x})=>{if(y)d.close();else{g+=x.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:u});for(let T=0,C=h.length;T<C;T++){let I=h[T];I.onProgress&&I.onProgress(R)}d.enqueue(x),S()}},y=>{d.error(y)})}}});return new Response(p)}else throw new il(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let l=/charset="?([^;"\s]*)"?/i.exec(o),f=l&&l[1]?l[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(m=>u.decode(m))}}}).then(c=>{mn.add(e,c);let h=dn[e];delete dn[e];for(let l=0,f=h.length;l<f;l++){let u=h[l];u.onLoad&&u.onLoad(c)}}).catch(c=>{let h=dn[e];if(h===void 0)throw this.manager.itemError(e),c;delete dn[e];for(let l=0,f=h.length;l<f;l++){let u=h[l];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Qo=class extends An{constructor(e){super(e)}load(e,A,t,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=mn.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){A&&A(r),s.manager.itemEnd(e)},0),r;let o=$i("img");function a(){h(),mn.add(e,this),A&&A(this),s.manager.itemEnd(e)}function c(l){h(),i&&i(l),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",a,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Sr=class extends An{constructor(e){super(e)}load(e,A,t,i){let s=new dA,r=new Qo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,A!==void 0&&A(s)},t,i),s}},hs=class extends hA{constructor(e,A=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=A}dispose(){}copy(e,A){return super.copy(e,A),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let A=super.toJSON(e);return A.object.color=this.color.getHex(),A.object.intensity=this.intensity,this.groundColor!==void 0&&(A.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(A.object.distance=this.distance),this.angle!==void 0&&(A.object.angle=this.angle),this.decay!==void 0&&(A.object.decay=this.decay),this.penumbra!==void 0&&(A.object.penumbra=this.penumbra),this.shadow!==void 0&&(A.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(A.object.target=this.target.uuid),A}};var Yc=new be,Lu=new E,Uu=new E,wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=mt,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let A=this.camera,t=this.matrix;Lu.setFromMatrixPosition(e.matrixWorld),A.position.copy(Lu),Uu.setFromMatrixPosition(e.target.matrixWorld),A.lookAt(Uu),A.updateMatrixWorld(),Yc.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sl=class extends wr{constructor(){super(new MA(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let A=this.camera,t=li*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||A.far;(t!==A.fov||i!==A.aspect||s!==A.far)&&(A.fov=t,A.aspect=i,A.far=s,A.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},gi=class extends hs{constructor(e,A,t=0,i=Math.PI/3,s=0,r=2){super(e,A),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hA.DEFAULT_UP),this.updateMatrix(),this.target=new hA,this.distance=t,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new sl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,A){return super.copy(e,A),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bu=new be,Gs=new E,Zc=new E,rl=class extends wr{constructor(){super(new MA(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,A=0){let t=this.camera,i=this.matrix,s=e.distance||t.far;s!==t.far&&(t.far=s,t.updateProjectionMatrix()),Gs.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gs),Zc.copy(t.position),Zc.add(this._cubeDirections[A]),t.up.copy(this._cubeUps[A]),t.lookAt(Zc),t.updateMatrixWorld(),i.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu)}},br=class extends hs{constructor(e,A,t=0,i=2){super(e,A),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=i,this.shadow=new rl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,A){return super.copy(e,A),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pt=class extends tr{constructor(e=-1,A=1,t=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=A,this.top=t,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,A){return super.copy(e,A),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,A,t,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=A,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),A=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=t-e,r=t+e,o=i+A,a=i-A;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,a=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let A=super.toJSON(e);return A.object.zoom=this.zoom,A.object.left=this.left,A.object.right=this.right,A.object.top=this.top,A.object.bottom=this.bottom,A.object.near=this.near,A.object.far=this.far,this.view!==null&&(A.object.view=Object.assign({},this.view)),A}},ol=class extends wr{constructor(){super(new pt(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends hs{constructor(e,A){super(e,A),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hA.DEFAULT_UP),this.updateMatrix(),this.target=new hA,this.shadow=new ol}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mn=class{static extractUrlBase(e){let A=e.lastIndexOf("/");return A===-1?"./":e.slice(0,A+1)}static resolveURL(e,A){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(A)&&/^\//.test(e)&&(A=A.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:A+e)}},Er=class extends PA{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rr=class extends An{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,A,t,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=mn.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{A&&A(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){A&&A(r),s.manager.itemEnd(e)},0),r}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let a=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return mn.add(e,c),A&&A(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),mn.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});mn.add(e,a),s.manager.itemStart(e)}};var ea=class extends MA{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cl="\\[\\]\\.:\\/",_m=new RegExp("["+Cl+"]","g"),Pl="[^"+Cl+"]",vm="[^"+Cl.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",Pl),Mm=/(WCOD+)?/.source.replace("WCOD",vm),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),bm=new RegExp("^"+ym+Mm+Sm+wm+"$"),Tm=["material","materials","bones","map"],al=class{constructor(e,A,t){let i=t||aA.parseTrackName(A);this._targetGroup=e,this._bindings=e.subscribe_(A,i)}getValue(e,A){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(e,A)}setValue(e,A){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(e,A)}bind(){let e=this._bindings;for(let A=this._targetGroup.nCachedObjects_,t=e.length;A!==t;++A)e[A].bind()}unbind(){let e=this._bindings;for(let A=this._targetGroup.nCachedObjects_,t=e.length;A!==t;++A)e[A].unbind()}},aA=class n{constructor(e,A,t){this.path=A,this.parsedPath=t||n.parseTrackName(A),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,A,t){return e&&e.isAnimationObjectGroup?new n.Composite(e,A,t):new n(e,A,t)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(e){let A=bm.exec(e);if(A===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let t={nodeName:A[2],objectName:A[3],objectIndex:A[4],propertyName:A[5],propertyIndex:A[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=t.nodeName.substring(i+1);Tm.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return t}static findNode(e,A){if(A===void 0||A===""||A==="."||A===-1||A===e.name||A===e.uuid)return e;if(e.skeleton){let t=e.skeleton.getBoneByName(A);if(t!==void 0)return t}if(e.children){let t=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===A||o.uuid===A)return o;let a=t(o.children);if(a)return a}return null},i=t(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,A){e[A]=this.targetObject[this.propertyName]}_getValue_array(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)e[A++]=t[i]}_getValue_arrayElement(e,A){e[A]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,A){this.resolvedProperty.toArray(e,A)}_setValue_direct(e,A){this.targetObject[this.propertyName]=e[A]}_setValue_direct_setNeedsUpdate(e,A){this.targetObject[this.propertyName]=e[A],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,A){this.targetObject[this.propertyName]=e[A],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++]}_setValue_array_setNeedsUpdate(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,A){this.resolvedProperty[this.propertyIndex]=e[A]}_setValue_arrayElement_setNeedsUpdate(e,A){this.resolvedProperty[this.propertyIndex]=e[A],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,A){this.resolvedProperty[this.propertyIndex]=e[A],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,A){this.resolvedProperty.fromArray(e,A)}_setValue_fromArray_setNeedsUpdate(e,A){this.resolvedProperty.fromArray(e,A),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,A){this.resolvedProperty.fromArray(e,A),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,A){this.bind(),this.getValue(e,A)}_setValue_unbound(e,A){this.bind(),this.setValue(e,A)}bind(){let e=this.node,A=this.parsedPath,t=A.objectName,i=A.propertyName,s=A.propertyIndex;if(e||(e=n.findNode(this.rootNode,A.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let c=A.objectIndex;switch(t){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[t]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=A.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};aA.Composite=al;aA.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};aA.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};aA.prototype.GetterByBindingType=[aA.prototype._getValue_direct,aA.prototype._getValue_array,aA.prototype._getValue_arrayElement,aA.prototype._getValue_toArray];aA.prototype.SetterByBindingTypeAndVersioning=[[aA.prototype._setValue_direct,aA.prototype._setValue_direct_setNeedsUpdate,aA.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[aA.prototype._setValue_array,aA.prototype._setValue_array_setNeedsUpdate,aA.prototype._setValue_array_setMatrixWorldNeedsUpdate],[aA.prototype._setValue_arrayElement,aA.prototype._setValue_arrayElement_setNeedsUpdate,aA.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[aA.prototype._setValue_fromArray,aA.prototype._setValue_fromArray_setNeedsUpdate,aA.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);var Cr=class extends ui{constructor(e,A,t=1){super(e,A),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=t}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let A=super.clone(e);return A.meshPerAttribute=this.meshPerAttribute,A}toJSON(e){let A=super.toJSON(e);return A.isInstancedInterleavedBuffer=!0,A.meshPerAttribute=this.meshPerAttribute,A}};function Dl(n,e,A,t){let i=Em(t);switch(A){case xl:return n*e;case zn:return n*e/i.components*i.byteLength;case ma:return n*e/i.components*i.byteLength;case vl:return n*e*2/i.components*i.byteLength;case ga:return n*e*2/i.components*i.byteLength;case _l:return n*e*3/i.components*i.byteLength;case LA:return n*e*4/i.components*i.byteLength;case xa:return n*e*4/i.components*i.byteLength;case Ir:case Lr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Br:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case va:case Ma:return Math.max(n,16)*Math.max(e,8)/4;case _a:case ya:return Math.max(n,8)*Math.max(e,8)/2;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case La:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Na:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Nr:case za:case ka:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yl:case Va:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ga:case Wa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${A} format.`)}function Em(n){switch(n){case mt:case pl:return{byteLength:1,components:1};case ds:case ml:case WA:return{byteLength:2,components:1};case da:case pa:return{byteLength:2,components:4};case Hn:case fa:case at:return{byteLength:4,components:1};case gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Aa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function td(){let n=null,e=!1,A=null,t=null;function i(s,r){A(s,r),t=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&A!==null&&(t=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(t),e=!1},setAnimationLoop:function(s){A=s},setContext:function(s){n=s}}}function Rm(n){let e=new WeakMap;function A(o,a){let c=o.array,h=o.usage,l=c.byteLength,f=n.createBuffer();n.bindBuffer(a,f),n.bufferData(a,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:l}}function t(o,a,c){let h=a.array,l=a.updateRanges;if(n.bindBuffer(c,o),l.length===0)n.bufferSubData(c,0,h);else{l.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<l.length;u++){let m=l[f],g=l[u];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,l[f]=g)}l.length=f+1;for(let u=0,m=l.length;u<m;u++){let g=l[u];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,A(o,a));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(c.buffer,o,a),c.version=o.version}}return{get:i,remove:s,update:r}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Eg=`struct PhysicalMaterial {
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
}`,Rg=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Og=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,K0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,J0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,Ax=`#define TOON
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
}`,tx=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ox=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Cm,alphahash_pars_fragment:Pm,alphamap_fragment:Dm,alphamap_pars_fragment:Im,alphatest_fragment:Lm,alphatest_pars_fragment:Um,aomap_fragment:Bm,aomap_pars_fragment:Nm,batching_pars_vertex:Fm,batching_vertex:Om,begin_vertex:Hm,beginnormal_vertex:zm,bsdfs:km,iridescence_fragment:Vm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Km,color_pars_vertex:$m,color_vertex:Jm,common:jm,cube_uv_reflection_fragment:Qm,defaultnormal_vertex:eg,displacementmap_pars_vertex:Ag,displacementmap_vertex:tg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:og,envmap_common_pars_fragment:ag,envmap_pars_fragment:cg,envmap_pars_vertex:lg,envmap_physical_pars_fragment:yg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:fg,fog_fragment:dg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:_g,lights_pars_begin:vg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:wg,lights_phong_pars_fragment:bg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Rg,lights_fragment_maps:Cg,lights_fragment_end:Pg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Ug,map_fragment:Bg,map_pars_fragment:Ng,map_particle_fragment:Fg,map_particle_pars_fragment:Og,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:zg,morphinstance_vertex:kg,morphcolor_vertex:Vg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Kg,normal_vertex:$g,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:e0,iridescence_pars_fragment:A0,opaque_fragment:t0,packing:n0,premultiplied_alpha_fragment:i0,project_vertex:s0,dithering_fragment:r0,dithering_pars_fragment:o0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:h0,shadowmap_vertex:u0,shadowmask_pars_fragment:f0,skinbase_vertex:d0,skinning_pars_vertex:p0,skinning_vertex:m0,skinnormal_vertex:g0,specularmap_fragment:x0,specularmap_pars_fragment:_0,tonemapping_fragment:v0,tonemapping_pars_fragment:y0,transmission_fragment:M0,transmission_pars_fragment:S0,uv_pars_fragment:w0,uv_pars_vertex:b0,uv_vertex:T0,worldpos_vertex:E0,background_vert:R0,background_frag:C0,backgroundCube_vert:P0,backgroundCube_frag:D0,cube_vert:I0,cube_frag:L0,depth_vert:U0,depth_frag:B0,distanceRGBA_vert:N0,distanceRGBA_frag:F0,equirect_vert:O0,equirect_frag:H0,linedashed_vert:z0,linedashed_frag:k0,meshbasic_vert:V0,meshbasic_frag:G0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:K0,meshphong_vert:$0,meshphong_frag:J0,meshphysical_vert:j0,meshphysical_frag:Q0,meshtoon_vert:ex,meshtoon_frag:Ax,points_vert:tx,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ox},ie={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},nn={basic:{uniforms:$A([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:$A([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Me(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:$A([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:$A([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:$A([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Me(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:$A([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:$A([ie.points,ie.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:$A([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:$A([ie.common,ie.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:$A([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:$A([ie.sprite,ie.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:$A([ie.common,ie.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:$A([ie.lights,ie.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};nn.physical={uniforms:$A([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Ya={r:0,b:0,g:0},yi=new zt,ax=new be;function cx(n,e,A,t,i,s,r){let o=new Me(0),a=s===!0?0:1,c,h,l=null,f=0,u=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?A:e).get(x)),x}function g(y){let x=!1,R=m(y);R===null?d(o,a):R&&R.isColor&&(d(R,1),x=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,x){let R=m(x);R&&(R.isCubeTexture||R.mapping===Dr)?(h===void 0&&(h=new ke(new Pt(1,1,1),new OA({name:"BackgroundCubeMaterial",uniforms:vi(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:GA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),yi.copy(x.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(yi)),h.material.toneMapped=Ge.getTransfer(R.colorSpace)!==iA,(l!==R||f!==R.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,l=R,f=R.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ke(new dt(2,2),new OA({name:"BackgroundMaterial",uniforms:vi(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(R.colorSpace)!==iA,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(l!==R||f!==R.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,l=R,f=R.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,x){y.getRGB(Ya,El(n)),t.buffers.color.setClear(Ya.r,Ya.g,Ya.b,x,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),a=x,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,d(o,a)},render:g,addToRenderList:p,dispose:S}}function lx(n,e){let A=n.getParameter(n.MAX_VERTEX_ATTRIBS),t={},i=f(null),s=i,r=!1;function o(v,D,k,H,G){let $=!1,W=l(H,k,D);s!==W&&(s=W,c(s.object)),$=u(v,H,k,G),$&&m(v,H,k,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,x(v,D,k,H),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function a(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function l(v,D,k){let H=k.wireframe===!0,G=t[v.id];G===void 0&&(G={},t[v.id]=G);let $=G[D.id];$===void 0&&($={},G[D.id]=$);let W=$[H];return W===void 0&&(W=f(a()),$[H]=W),W}function f(v){let D=[],k=[],H=[];for(let G=0;G<A;G++)D[G]=0,k[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:H,object:v,attributes:{},index:null}}function u(v,D,k,H){let G=s.attributes,$=D.attributes,W=0,X=k.getAttributes();for(let L in X)if(X[L].location>=0){let Ae=G[L],me=$[L];if(me===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(me=v.instanceColor)),Ae===void 0||Ae.attribute!==me||me&&Ae.data!==me.data)return!0;W++}return s.attributesNum!==W||s.index!==H}function m(v,D,k,H){let G={},$=D.attributes,W=0,X=k.getAttributes();for(let L in X)if(X[L].location>=0){let Ae=$[L];Ae===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(Ae=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(Ae=v.instanceColor));let me={};me.attribute=Ae,Ae&&Ae.data&&(me.data=Ae.data),G[L]=me,W++}s.attributes=G,s.attributesNum=W,s.index=H}function g(){let v=s.newAttributes;for(let D=0,k=v.length;D<k;D++)v[D]=0}function p(v){d(v,0)}function d(v,D){let k=s.newAttributes,H=s.enabledAttributes,G=s.attributeDivisors;k[v]=1,H[v]===0&&(n.enableVertexAttribArray(v),H[v]=1),G[v]!==D&&(n.vertexAttribDivisor(v,D),G[v]=D)}function S(){let v=s.newAttributes,D=s.enabledAttributes;for(let k=0,H=D.length;k<H;k++)D[k]!==v[k]&&(n.disableVertexAttribArray(k),D[k]=0)}function y(v,D,k,H,G,$,W){W===!0?n.vertexAttribIPointer(v,D,k,G,$):n.vertexAttribPointer(v,D,k,H,G,$)}function x(v,D,k,H){g();let G=H.attributes,$=k.getAttributes(),W=D.defaultAttributeValues;for(let X in $){let L=$[X];if(L.location>=0){let Y=G[X];if(Y===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),Y!==void 0){let Ae=Y.normalized,me=Y.itemSize,He=e.get(Y);if(He===void 0)continue;let Je=He.buffer,Z=He.type,te=He.bytesPerElement,pe=Z===n.INT||Z===n.UNSIGNED_INT||Y.gpuType===fa;if(Y.isInterleavedBufferAttribute){let se=Y.data,Se=se.stride,$e=Y.offset;if(se.isInstancedInterleavedBuffer){for(let Re=0;Re<L.locationSize;Re++)d(L.location+Re,se.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Re=0;Re<L.locationSize;Re++)p(L.location+Re);n.bindBuffer(n.ARRAY_BUFFER,Je);for(let Re=0;Re<L.locationSize;Re++)y(L.location+Re,me/L.locationSize,Z,Ae,Se*te,($e+me/L.locationSize*Re)*te,pe)}else{if(Y.isInstancedBufferAttribute){for(let se=0;se<L.locationSize;se++)d(L.location+se,Y.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<L.locationSize;se++)p(L.location+se);n.bindBuffer(n.ARRAY_BUFFER,Je);for(let se=0;se<L.locationSize;se++)y(L.location+se,me/L.locationSize,Z,Ae,me*te,me/L.locationSize*se*te,pe)}}else if(W!==void 0){let Ae=W[X];if(Ae!==void 0)switch(Ae.length){case 2:n.vertexAttrib2fv(L.location,Ae);break;case 3:n.vertexAttrib3fv(L.location,Ae);break;case 4:n.vertexAttrib4fv(L.location,Ae);break;default:n.vertexAttrib1fv(L.location,Ae)}}}}S()}function R(){I();for(let v in t){let D=t[v];for(let k in D){let H=D[k];for(let G in H)h(H[G].object),delete H[G];delete D[k]}delete t[v]}}function T(v){if(t[v.id]===void 0)return;let D=t[v.id];for(let k in D){let H=D[k];for(let G in H)h(H[G].object),delete H[G];delete D[k]}delete t[v.id]}function C(v){for(let D in t){let k=t[D];if(k[v.id]===void 0)continue;let H=k[v.id];for(let G in H)h(H[G].object),delete H[G];delete k[v.id]}}function I(){w(),r=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:p,disableUnusedAttributes:S}}function hx(n,e,A){let t;function i(c){t=c}function s(c,h){n.drawArrays(t,c,h),A.update(h,t,1)}function r(c,h,l){l!==0&&(n.drawArraysInstanced(t,c,h,l),A.update(h,t,l))}function o(c,h,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,c,0,h,0,l);let u=0;for(let m=0;m<l;m++)u+=h[m];A.update(u,t,1)}function a(c,h,l,f){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)r(c[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(t,c,0,h,0,f,0,l);let m=0;for(let g=0;g<l;g++)m+=h[g]*f[g];A.update(m,t,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function ux(n,e,A,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==LA&&t.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let I=C===WA&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==mt&&t.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==at&&!I)}function a(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=A.precision!==void 0?A.precision:"highp",h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let l=A.logarithmicDepthBuffer===!0,f=A.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:l,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function fx(n){let e=this,A=null,t=0,i=!1,s=!1,r=new bt,o=new Ue,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){let u=l.length!==0||f||t!==0||i;return i=f,t=l.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,f){A=h(l,f,0)},this.setState=function(l,f,u){let m=l.clippingPlanes,g=l.clipIntersection,p=l.clipShadows,d=n.get(l);if(!i||m===null||m.length===0||s&&!p)s?h(null):c();else{let S=s?0:t,y=S*4,x=d.clippingState||null;a.value=x,x=h(m,f,y,u);for(let R=0;R!==y;++R)x[R]=A[R];d.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){a.value!==A&&(a.value=A,a.needsUpdate=t>0),e.numPlanes=t,e.numIntersection=0}function h(l,f,u,m){let g=l!==null?l.length:0,p=null;if(g!==0){if(p=a.value,m!==!0||p===null){let d=u+g*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,x=u;y!==g;++y,x+=4)r.copy(l[y]).applyMatrix4(S,o),r.normal.toArray(p,x),p[x+3]=r.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function dx(n){let e=new WeakMap;function A(r,o){return o===us?r.mapping=xi:o===ua&&(r.mapping=_i),r}function t(r){if(r&&r.isTexture){let o=r.mapping;if(o===us||o===ua)if(e.has(r)){let a=e.get(r).texture;return A(a,r.mapping)}else{let a=r.image;if(a&&a.height>0){let c=new es(a.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",i),A(c.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function s(){e=new WeakMap}return{get:t,dispose:s}}var vs=4,Lf=[.125,.215,.35,.446,.526,.582],wi=20,Il=new pt,Uf=new Me,Ll=null,Ul=0,Bl=0,Nl=!1,Si=(1+Math.sqrt(5))/2,_s=1/Si,Bf=[new E(-Si,_s,0),new E(Si,_s,0),new E(-_s,0,Si),new E(_s,0,Si),new E(0,Si,-_s),new E(0,Si,_s),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],px=new E,Ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,A=0,t=.1,i=100,s={}){let{size:r=256,position:o=px}=s;Ll=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,t,i,a,o),A>0&&this._blur(a,0,0,A),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,A=null){return this._fromTexture(e,A)}fromCubemap(e,A=null){return this._fromTexture(e,A)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ll,Ul,Bl),this._renderer.xr.enabled=Nl,e.scissorTest=!1,Za(e,0,0,e.width,e.height)}_fromTexture(e,A){e.mapping===xi||e.mapping===_i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ll=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=A||this._allocateTargets();return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),A=4*this._cubeSize,t={magFilter:oA,minFilter:oA,generateMipmaps:!1,type:WA,format:LA,colorSpace:VA,depthBuffer:!1},i=Nf(e,A,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==A){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nf(e,A,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mx(s)),this._blurMaterial=gx(s,e,A)}return i}_compileMaterial(e){let A=new ke(this._lodPlanes[0],e);this._renderer.compile(A,Il)}_sceneToCubeUV(e,A,t,i,s){let a=new MA(90,1,A,t),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,u=l.toneMapping;l.getClearColor(Uf),l.toneMapping=Vt,l.autoClear=!1;let m=new st({name:"PMREM.Background",side:GA,depthWrite:!1,depthTest:!1}),g=new ke(new Pt,m),p=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,p=!0):(m.color.copy(Uf),p=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(a.up.set(0,c[S],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+h[S],s.y,s.z)):y===1?(a.up.set(0,0,c[S]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+h[S],s.z)):(a.up.set(0,c[S],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+h[S]));let x=this._cubeSize;Za(i,y*x,S>2?x:0,x,x),l.setRenderTarget(i),p&&l.render(g,a),l.render(e,a)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=u,l.autoClear=f,e.background=d}_textureToCubeUV(e,A){let t=this._renderer,i=e.mapping===xi||e.mapping===_i;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ff());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new ke(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;Za(A,0,0,3*a,2*a),t.setRenderTarget(A),t.render(r,Il)}_applyPMREM(e){let A=this._renderer,t=A.autoClear;A.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Bf[(i-s-1)%Bf.length];this._blur(e,s-1,s,r,o)}A.autoClear=t}_blur(e,A,t,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,A,t,i,"latitudinal",s),this._halfBlur(r,e,t,t,i,"longitudinal",s)}_halfBlur(e,A,t,i,s,r,o){let a=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,l=new ke(this._lodPlanes[i],c),f=c.uniforms,u=this._sizeLods[t]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*wi-1),g=s/m,p=isFinite(s)?1+Math.floor(h*g):wi;p>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${wi}`);let d=[],S=0;for(let C=0;C<wi;++C){let I=C/g,w=Math.exp(-I*I/2);d.push(w),C===0?S+=w:C<p&&(S+=2*w)}for(let C=0;C<d.length;C++)d[C]=d[C]/S;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-t;let x=this._sizeLods[i],R=3*x*(i>y-vs?i-y+vs:0),T=4*(this._cubeSize-x);Za(A,R,T,3*x,2*x),a.setRenderTarget(A),a.render(l,Il)}};function mx(n){let e=[],A=[],t=[],i=n,s=n-vs+1+Lf.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);A.push(o);let a=1/o;r>n-vs?a=Lf[r-n+vs-1]:r===0&&(a=0),t.push(a);let c=1/(o-2),h=-c,l=1+c,f=[h,h,l,h,l,l,h,h,l,l,h,l],u=6,m=6,g=3,p=2,d=1,S=new Float32Array(g*m*u),y=new Float32Array(p*m*u),x=new Float32Array(d*m*u);for(let T=0;T<u;T++){let C=T%3*2/3-1,I=T>2?0:-1,w=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];S.set(w,g*m*T),y.set(f,p*m*T);let v=[T,T,T,T,T,T];x.set(v,d*m*T)}let R=new PA;R.setAttribute("position",new eA(S,g)),R.setAttribute("uv",new eA(y,p)),R.setAttribute("faceIndex",new eA(x,d)),e.push(R),i>vs&&i--}return{lodPlanes:e,sizeLods:A,sigmas:t}}function Nf(n,e,A){let t=new DA(n,e,A);return t.texture.mapping=Dr,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function Za(n,e,A,t,i){n.viewport.set(e,A,t,i),n.scissor.set(e,A,t,i)}function gx(n,e,A){let t=new Float32Array(wi),i=new E(0,1,0);return new OA({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/A,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Ff(){return new OA({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Of(){return new OA({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function xx(n){let e=new WeakMap,A=null;function t(o){if(o&&o.isTexture){let a=o.mapping,c=a===us||a===ua,h=a===xi||a===_i;if(c||h){let l=e.get(o),f=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return A===null&&(A=new Ms(n)),l=c?A.fromEquirectangular(o,l):A.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),l.texture;if(l!==void 0)return l.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&i(u)?(A===null&&(A=new Ms(n)),l=c?A.fromEquirectangular(o):A.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),o.addEventListener("dispose",s),l.texture):null}}}return o}function i(o){let a=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&a++;return a===c}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap,A!==null&&(A.dispose(),A=null)}return{get:t,dispose:r}}function _x(n){let e={};function A(t){if(e[t]!==void 0)return e[t];let i;switch(t){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(t)}return e[t]=i,i}return{has:function(t){return A(t)!==null},init:function(){A("EXT_color_buffer_float"),A("WEBGL_clip_cull_distance"),A("OES_texture_float_linear"),A("EXT_color_buffer_half_float"),A("WEBGL_multisampled_render_to_texture"),A("WEBGL_render_shared_exponent")},get:function(t){let i=A(t);return i===null&&Hr("THREE.WebGLRenderer: "+t+" extension not supported."),i}}}function vx(n,e,A,t){let i={},s=new WeakMap;function r(l){let f=l.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete i[f.id];let u=s.get(f);u&&(e.remove(u),s.delete(f)),t.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,A.memory.geometries--}function o(l,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,A.memory.geometries++),f}function a(l){let f=l.attributes;for(let u in f)e.update(f[u],n.ARRAY_BUFFER)}function c(l){let f=[],u=l.index,m=l.attributes.position,g=0;if(u!==null){let S=u.array;g=u.version;for(let y=0,x=S.length;y<x;y+=3){let R=S[y+0],T=S[y+1],C=S[y+2];f.push(R,T,T,C,C,R)}}else if(m!==void 0){let S=m.array;g=m.version;for(let y=0,x=S.length/3-1;y<x;y+=3){let R=y+0,T=y+1,C=y+2;f.push(R,T,T,C,C,R)}}else return;let p=new(Tl(f)?Ar:er)(f,1);p.version=g;let d=s.get(l);d&&e.remove(d),s.set(l,p)}function h(l){let f=s.get(l);if(f){let u=l.index;u!==null&&f.version<u.version&&c(l)}else c(l);return s.get(l)}return{get:o,update:a,getWireframeAttribute:h}}function yx(n,e,A){let t;function i(f){t=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function a(f,u){n.drawElements(t,u,s,f*r),A.update(u,t,1)}function c(f,u,m){m!==0&&(n.drawElementsInstanced(t,u,s,f*r,m),A.update(u,t,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,u,0,s,f,0,m);let p=0;for(let d=0;d<m;d++)p+=u[d];A.update(p,t,1)}function l(f,u,m,g){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/r,u[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(t,u,0,s,f,0,g,0,m);let d=0;for(let S=0;S<m;S++)d+=u[S]*g[S];A.update(d,t,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=l}function Mx(n){let e={geometries:0,textures:0},A={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,r,o){switch(A.calls++,r){case n.TRIANGLES:A.triangles+=o*(s/3);break;case n.LINES:A.lines+=o*(s/2);break;case n.LINE_STRIP:A.lines+=o*(s-1);break;case n.LINE_LOOP:A.lines+=o*s;break;case n.POINTS:A.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){A.calls=0,A.triangles=0,A.points=0,A.lines=0}return{memory:e,render:A,programs:null,autoReset:!0,reset:i,update:t}}function Sx(n,e,A){let t=new WeakMap,i=new Le;function s(r,o,a){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=h!==void 0?h.length:0,f=t.get(o);if(f===void 0||f.count!==l){let w=function(){C.dispose(),t.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],y=0;u===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let x=o.attributes.position.count*y,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*R*4*l),C=new ji(T,x,R,l);C.type=at,C.needsUpdate=!0;let I=y*4;for(let v=0;v<l;v++){let D=p[v],k=d[v],H=S[v],G=x*R*4*v;for(let $=0;$<D.count;$++){let W=$*I;u===!0&&(i.fromBufferAttribute(D,$),T[G+W+0]=i.x,T[G+W+1]=i.y,T[G+W+2]=i.z,T[G+W+3]=0),m===!0&&(i.fromBufferAttribute(k,$),T[G+W+4]=i.x,T[G+W+5]=i.y,T[G+W+6]=i.z,T[G+W+7]=0),g===!0&&(i.fromBufferAttribute(H,$),T[G+W+8]=i.x,T[G+W+9]=i.y,T[G+W+10]=i.z,T[G+W+11]=H.itemSize===4?i.w:1)}}f={count:l,texture:C,size:new ne(x,R)},t.set(o,f),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,A);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let m=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(n,"morphTargetBaseInfluence",m),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",f.texture,A),a.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function wx(n,e,A,t){let i=new WeakMap;function s(a){let c=t.render.frame,h=a.geometry,l=e.get(a,h);if(i.get(l)!==c&&(e.update(l),i.set(l,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==c&&(A.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&A.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,c))),a.isSkinnedMesh){let f=a.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return l}function r(){i=new WeakMap}function o(a){let c=a.target;c.removeEventListener("dispose",o),A.remove(c.instanceMatrix),c.instanceColor!==null&&A.remove(c.instanceColor)}return{update:s,dispose:r}}var nd=new dA,Hf=new di(1,1),id=new ji,sd=new Fo,rd=new nr,zf=[],kf=[],Vf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function Ss(n,e,A){let t=n[0];if(t<=0||t>0)return n;let i=e*A,s=zf[i];if(s===void 0&&(s=new Float32Array(i),zf[i]=s),e!==0){t.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=A,n[r].toArray(s,o)}return s}function UA(n,e){if(n.length!==e.length)return!1;for(let A=0,t=n.length;A<t;A++)if(n[A]!==e[A])return!1;return!0}function BA(n,e){for(let A=0,t=e.length;A<t;A++)n[A]=e[A]}function Ja(n,e){let A=kf[e];A===void 0&&(A=new Int32Array(e),kf[e]=A);for(let t=0;t!==e;++t)A[t]=n.allocateTextureUnit();return A}function bx(n,e){let A=this.cache;A[0]!==e&&(n.uniform1f(this.addr,e),A[0]=e)}function Tx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(UA(A,e))return;n.uniform2fv(this.addr,e),BA(A,e)}}function Ex(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else if(e.r!==void 0)(A[0]!==e.r||A[1]!==e.g||A[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),A[0]=e.r,A[1]=e.g,A[2]=e.b);else{if(UA(A,e))return;n.uniform3fv(this.addr,e),BA(A,e)}}function Rx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(UA(A,e))return;n.uniform4fv(this.addr,e),BA(A,e)}}function Cx(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(UA(A,e))return;n.uniformMatrix2fv(this.addr,!1,e),BA(A,e)}else{if(UA(A,t))return;Wf.set(t),n.uniformMatrix2fv(this.addr,!1,Wf),BA(A,t)}}function Px(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(UA(A,e))return;n.uniformMatrix3fv(this.addr,!1,e),BA(A,e)}else{if(UA(A,t))return;Gf.set(t),n.uniformMatrix3fv(this.addr,!1,Gf),BA(A,t)}}function Dx(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(UA(A,e))return;n.uniformMatrix4fv(this.addr,!1,e),BA(A,e)}else{if(UA(A,t))return;Vf.set(t),n.uniformMatrix4fv(this.addr,!1,Vf),BA(A,t)}}function Ix(n,e){let A=this.cache;A[0]!==e&&(n.uniform1i(this.addr,e),A[0]=e)}function Lx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(UA(A,e))return;n.uniform2iv(this.addr,e),BA(A,e)}}function Ux(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else{if(UA(A,e))return;n.uniform3iv(this.addr,e),BA(A,e)}}function Bx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(UA(A,e))return;n.uniform4iv(this.addr,e),BA(A,e)}}function Nx(n,e){let A=this.cache;A[0]!==e&&(n.uniform1ui(this.addr,e),A[0]=e)}function Fx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(UA(A,e))return;n.uniform2uiv(this.addr,e),BA(A,e)}}function Ox(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else{if(UA(A,e))return;n.uniform3uiv(this.addr,e),BA(A,e)}}function Hx(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(UA(A,e))return;n.uniform4uiv(this.addr,e),BA(A,e)}}function zx(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(Hf.compareFunction=wl,s=Hf):s=nd,A.setTexture2D(e||s,i)}function kx(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTexture3D(e||sd,i)}function Vx(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTextureCube(e||rd,i)}function Gx(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTexture2DArray(e||id,i)}function Wx(n){switch(n){case 5126:return bx;case 35664:return Tx;case 35665:return Ex;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Dx;case 5124:case 35670:return Ix;case 35667:case 35671:return Lx;case 35668:case 35672:return Ux;case 35669:case 35673:return Bx;case 5125:return Nx;case 36294:return Fx;case 36295:return Ox;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Xx(n,e){n.uniform1fv(this.addr,e)}function qx(n,e){let A=Ss(e,this.size,2);n.uniform2fv(this.addr,A)}function Yx(n,e){let A=Ss(e,this.size,3);n.uniform3fv(this.addr,A)}function Zx(n,e){let A=Ss(e,this.size,4);n.uniform4fv(this.addr,A)}function Kx(n,e){let A=Ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,A)}function $x(n,e){let A=Ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,A)}function Jx(n,e){let A=Ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,A)}function jx(n,e){n.uniform1iv(this.addr,e)}function Qx(n,e){n.uniform2iv(this.addr,e)}function e_(n,e){n.uniform3iv(this.addr,e)}function A_(n,e){n.uniform4iv(this.addr,e)}function t_(n,e){n.uniform1uiv(this.addr,e)}function n_(n,e){n.uniform2uiv(this.addr,e)}function i_(n,e){n.uniform3uiv(this.addr,e)}function s_(n,e){n.uniform4uiv(this.addr,e)}function r_(n,e,A){let t=this.cache,i=e.length,s=Ja(A,i);UA(t,s)||(n.uniform1iv(this.addr,s),BA(t,s));for(let r=0;r!==i;++r)A.setTexture2D(e[r]||nd,s[r])}function o_(n,e,A){let t=this.cache,i=e.length,s=Ja(A,i);UA(t,s)||(n.uniform1iv(this.addr,s),BA(t,s));for(let r=0;r!==i;++r)A.setTexture3D(e[r]||sd,s[r])}function a_(n,e,A){let t=this.cache,i=e.length,s=Ja(A,i);UA(t,s)||(n.uniform1iv(this.addr,s),BA(t,s));for(let r=0;r!==i;++r)A.setTextureCube(e[r]||rd,s[r])}function c_(n,e,A){let t=this.cache,i=e.length,s=Ja(A,i);UA(t,s)||(n.uniform1iv(this.addr,s),BA(t,s));for(let r=0;r!==i;++r)A.setTexture2DArray(e[r]||id,s[r])}function l_(n){switch(n){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return Kx;case 35675:return $x;case 35676:return Jx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return e_;case 35669:case 35673:return A_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return c_}}var Ol=class{constructor(e,A,t){this.id=e,this.addr=t,this.cache=[],this.type=A.type,this.setValue=Wx(A.type)}},Hl=class{constructor(e,A,t){this.id=e,this.addr=t,this.cache=[],this.type=A.type,this.size=A.size,this.setValue=l_(A.type)}},zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,A,t){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,A[o.id],t)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Xf(n,e){n.seq.push(e),n.map[e.id]=e}function h_(n,e,A){let t=n.name,i=t.length;for(Fl.lastIndex=0;;){let s=Fl.exec(t),r=Fl.lastIndex,o=s[1],a=s[2]==="]",c=s[3];if(a&&(o=o|0),c===void 0||c==="["&&r+2===i){Xf(A,c===void 0?new Ol(o,n,e):new Hl(o,n,e));break}else{let l=A.map[o];l===void 0&&(l=new zl(o),Xf(A,l)),A=l}}}var ys=class{constructor(e,A){this.seq=[],this.map={};let t=e.getProgramParameter(A,e.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let s=e.getActiveUniform(A,i),r=e.getUniformLocation(A,s.name);h_(s,r,this)}}setValue(e,A,t,i){let s=this.map[A];s!==void 0&&s.setValue(e,t,i)}setOptional(e,A,t){let i=A[t];i!==void 0&&this.setValue(e,t,i)}static upload(e,A,t,i){for(let s=0,r=A.length;s!==r;++s){let o=A[s],a=t[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,A){let t=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in A&&t.push(r)}return t}};function qf(n,e,A){let t=n.createShader(e);return n.shaderSource(t,A),n.compileShader(t),t}var u_=37297,f_=0;function d_(n,e){let A=n.split(`
`),t=[],i=Math.max(e-6,0),s=Math.min(e+6,A.length);for(let r=i;r<s;r++){let o=r+1;t.push(`${o===e?">":" "} ${o}: ${A[r]}`)}return t.join(`
`)}var Yf=new Ue;function p_(n){Ge._getMatrix(Yf,Ge.workingColorSpace,n);let e=`mat3( ${Yf.elements.map(A=>A.toFixed(4))} )`;switch(Ge.getTransfer(n)){case Ks:return[e,"LinearTransferOETF"];case iA:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zf(n,e,A){let t=n.getShaderParameter(e,n.COMPILE_STATUS),i=n.getShaderInfoLog(e).trim();if(t&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let r=parseInt(s[1]);return A.toUpperCase()+`

`+i+`

`+d_(n.getShaderSource(e),r)}else return i}function m_(n,e){let A=p_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${A[1]}( vec4( value.rgb * ${A[0]}, value.a ) );`,"}"].join(`
`)}function g_(n,e){let A;switch(e){case tf:A="Linear";break;case nf:A="Reinhard";break;case sf:A="Cineon";break;case rf:A="ACESFilmic";break;case af:A="AgX";break;case cf:A="Neutral";break;case of:A="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),A="Linear"}return"vec3 "+n+"( vec3 color ) { return "+A+"ToneMapping( color ); }"}var Ka=new E;function x_(){Ge.getLuminanceCoefficients(Ka);let n=Ka.x.toFixed(4),e=Ka.y.toFixed(4),A=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${A} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function v_(n){let e=[];for(let A in n){let t=n[A];t!==!1&&e.push("#define "+A+" "+t)}return e.join(`
`)}function y_(n,e){let A={},t=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let s=n.getActiveAttrib(e,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),A[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return A}function zr(n){return n!==""}function Kf(n,e){let A=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,A).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $f(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(n){return n.replace(M_,w_)}var S_=new Map;function w_(n,e){let A=Be[e];if(A===void 0){let t=S_.get(e);if(t!==void 0)A=Be[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t);else throw new Error("Can not resolve #include <"+e+">")}return kl(A)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(n){return n.replace(b_,T_)}function T_(n,e,A,t){let i="";for(let s=parseInt(e);s<parseInt(A);s++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function jf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function E_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ll?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ta?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===tn&&(e="SHADOWMAP_TYPE_VSM"),e}function R_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xi:case _i:e="ENVMAP_TYPE_CUBE";break;case Dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _i:e="ENVMAP_MODE_REFRACTION";break}return e}function P_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fl:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case Af:e="ENVMAP_BLENDING_ADD";break}return e}function D_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let A=Math.log2(e)-2,t=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,A),7*16)),texelHeight:t,maxMip:A}}function I_(n,e,A,t){let i=n.getContext(),s=A.defines,r=A.vertexShader,o=A.fragmentShader,a=E_(A),c=R_(A),h=C_(A),l=P_(A),f=D_(A),u=__(A),m=v_(s),g=i.createProgram(),p,d,S=A.glslVersion?"#version "+A.glslVersion+`
`:"";A.isRawShaderMaterial?(p=["#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m].filter(zr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m].filter(zr).join(`
`),d.length>0&&(d+=`
`)):(p=[jf(A),"#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m,A.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",A.batching?"#define USE_BATCHING":"",A.batchingColor?"#define USE_BATCHING_COLOR":"",A.instancing?"#define USE_INSTANCING":"",A.instancingColor?"#define USE_INSTANCING_COLOR":"",A.instancingMorph?"#define USE_INSTANCING_MORPH":"",A.useFog&&A.fog?"#define USE_FOG":"",A.useFog&&A.fogExp2?"#define FOG_EXP2":"",A.map?"#define USE_MAP":"",A.envMap?"#define USE_ENVMAP":"",A.envMap?"#define "+h:"",A.lightMap?"#define USE_LIGHTMAP":"",A.aoMap?"#define USE_AOMAP":"",A.bumpMap?"#define USE_BUMPMAP":"",A.normalMap?"#define USE_NORMALMAP":"",A.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",A.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",A.displacementMap?"#define USE_DISPLACEMENTMAP":"",A.emissiveMap?"#define USE_EMISSIVEMAP":"",A.anisotropy?"#define USE_ANISOTROPY":"",A.anisotropyMap?"#define USE_ANISOTROPYMAP":"",A.clearcoatMap?"#define USE_CLEARCOATMAP":"",A.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",A.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",A.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",A.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",A.specularMap?"#define USE_SPECULARMAP":"",A.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",A.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",A.roughnessMap?"#define USE_ROUGHNESSMAP":"",A.metalnessMap?"#define USE_METALNESSMAP":"",A.alphaMap?"#define USE_ALPHAMAP":"",A.alphaHash?"#define USE_ALPHAHASH":"",A.transmission?"#define USE_TRANSMISSION":"",A.transmissionMap?"#define USE_TRANSMISSIONMAP":"",A.thicknessMap?"#define USE_THICKNESSMAP":"",A.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",A.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",A.mapUv?"#define MAP_UV "+A.mapUv:"",A.alphaMapUv?"#define ALPHAMAP_UV "+A.alphaMapUv:"",A.lightMapUv?"#define LIGHTMAP_UV "+A.lightMapUv:"",A.aoMapUv?"#define AOMAP_UV "+A.aoMapUv:"",A.emissiveMapUv?"#define EMISSIVEMAP_UV "+A.emissiveMapUv:"",A.bumpMapUv?"#define BUMPMAP_UV "+A.bumpMapUv:"",A.normalMapUv?"#define NORMALMAP_UV "+A.normalMapUv:"",A.displacementMapUv?"#define DISPLACEMENTMAP_UV "+A.displacementMapUv:"",A.metalnessMapUv?"#define METALNESSMAP_UV "+A.metalnessMapUv:"",A.roughnessMapUv?"#define ROUGHNESSMAP_UV "+A.roughnessMapUv:"",A.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+A.anisotropyMapUv:"",A.clearcoatMapUv?"#define CLEARCOATMAP_UV "+A.clearcoatMapUv:"",A.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+A.clearcoatNormalMapUv:"",A.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+A.clearcoatRoughnessMapUv:"",A.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+A.iridescenceMapUv:"",A.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+A.iridescenceThicknessMapUv:"",A.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+A.sheenColorMapUv:"",A.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+A.sheenRoughnessMapUv:"",A.specularMapUv?"#define SPECULARMAP_UV "+A.specularMapUv:"",A.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+A.specularColorMapUv:"",A.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+A.specularIntensityMapUv:"",A.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+A.transmissionMapUv:"",A.thicknessMapUv?"#define THICKNESSMAP_UV "+A.thicknessMapUv:"",A.vertexTangents&&A.flatShading===!1?"#define USE_TANGENT":"",A.vertexColors?"#define USE_COLOR":"",A.vertexAlphas?"#define USE_COLOR_ALPHA":"",A.vertexUv1s?"#define USE_UV1":"",A.vertexUv2s?"#define USE_UV2":"",A.vertexUv3s?"#define USE_UV3":"",A.pointsUvs?"#define USE_POINTS_UV":"",A.flatShading?"#define FLAT_SHADED":"",A.skinning?"#define USE_SKINNING":"",A.morphTargets?"#define USE_MORPHTARGETS":"",A.morphNormals&&A.flatShading===!1?"#define USE_MORPHNORMALS":"",A.morphColors?"#define USE_MORPHCOLORS":"",A.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+A.morphTextureStride:"",A.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+A.morphTargetsCount:"",A.doubleSided?"#define DOUBLE_SIDED":"",A.flipSided?"#define FLIP_SIDED":"",A.shadowMapEnabled?"#define USE_SHADOWMAP":"",A.shadowMapEnabled?"#define "+a:"",A.sizeAttenuation?"#define USE_SIZEATTENUATION":"",A.numLightProbes>0?"#define USE_LIGHT_PROBES":"",A.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",A.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),d=[jf(A),"#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m,A.useFog&&A.fog?"#define USE_FOG":"",A.useFog&&A.fogExp2?"#define FOG_EXP2":"",A.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",A.map?"#define USE_MAP":"",A.matcap?"#define USE_MATCAP":"",A.envMap?"#define USE_ENVMAP":"",A.envMap?"#define "+c:"",A.envMap?"#define "+h:"",A.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",A.lightMap?"#define USE_LIGHTMAP":"",A.aoMap?"#define USE_AOMAP":"",A.bumpMap?"#define USE_BUMPMAP":"",A.normalMap?"#define USE_NORMALMAP":"",A.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",A.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",A.emissiveMap?"#define USE_EMISSIVEMAP":"",A.anisotropy?"#define USE_ANISOTROPY":"",A.anisotropyMap?"#define USE_ANISOTROPYMAP":"",A.clearcoat?"#define USE_CLEARCOAT":"",A.clearcoatMap?"#define USE_CLEARCOATMAP":"",A.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",A.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",A.dispersion?"#define USE_DISPERSION":"",A.iridescence?"#define USE_IRIDESCENCE":"",A.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",A.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",A.specularMap?"#define USE_SPECULARMAP":"",A.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",A.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",A.roughnessMap?"#define USE_ROUGHNESSMAP":"",A.metalnessMap?"#define USE_METALNESSMAP":"",A.alphaMap?"#define USE_ALPHAMAP":"",A.alphaTest?"#define USE_ALPHATEST":"",A.alphaHash?"#define USE_ALPHAHASH":"",A.sheen?"#define USE_SHEEN":"",A.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",A.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",A.transmission?"#define USE_TRANSMISSION":"",A.transmissionMap?"#define USE_TRANSMISSIONMAP":"",A.thicknessMap?"#define USE_THICKNESSMAP":"",A.vertexTangents&&A.flatShading===!1?"#define USE_TANGENT":"",A.vertexColors||A.instancingColor||A.batchingColor?"#define USE_COLOR":"",A.vertexAlphas?"#define USE_COLOR_ALPHA":"",A.vertexUv1s?"#define USE_UV1":"",A.vertexUv2s?"#define USE_UV2":"",A.vertexUv3s?"#define USE_UV3":"",A.pointsUvs?"#define USE_POINTS_UV":"",A.gradientMap?"#define USE_GRADIENTMAP":"",A.flatShading?"#define FLAT_SHADED":"",A.doubleSided?"#define DOUBLE_SIDED":"",A.flipSided?"#define FLIP_SIDED":"",A.shadowMapEnabled?"#define USE_SHADOWMAP":"",A.shadowMapEnabled?"#define "+a:"",A.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",A.numLightProbes>0?"#define USE_LIGHT_PROBES":"",A.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",A.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",A.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",A.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",A.toneMapping!==Vt?"#define TONE_MAPPING":"",A.toneMapping!==Vt?Be.tonemapping_pars_fragment:"",A.toneMapping!==Vt?g_("toneMapping",A.toneMapping):"",A.dithering?"#define DITHERING":"",A.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,m_("linearToOutputTexel",A.outputColorSpace),x_(),A.useDepthPacking?"#define DEPTH_PACKING "+A.depthPacking:"",`
`].filter(zr).join(`
`)),r=kl(r),r=Kf(r,A),r=$f(r,A),o=kl(o),o=Kf(o,A),o=$f(o,A),r=Jf(r),o=Jf(o),A.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",A.glslVersion===xs?"":"layout(location = 0) out highp vec4 pc_fragColor;",A.glslVersion===xs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=S+p+r,x=S+d+o,R=qf(i,i.VERTEX_SHADER,y),T=qf(i,i.FRAGMENT_SHADER,x);i.attachShader(g,R),i.attachShader(g,T),A.index0AttributeName!==void 0?i.bindAttribLocation(g,0,A.index0AttributeName):A.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function C(D){if(n.debug.checkShaderErrors){let k=i.getProgramInfoLog(g).trim(),H=i.getShaderInfoLog(R).trim(),G=i.getShaderInfoLog(T).trim(),$=!0,W=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,g,R,T);else{let X=Zf(i,R,"vertex"),L=Zf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+X+`
`+L)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||G==="")&&(W=!1);W&&(D.diagnostics={runnable:$,programLog:k,vertexShader:{log:H,prefix:p},fragmentShader:{log:G,prefix:d}})}i.deleteShader(R),i.deleteShader(T),I=new ys(i,g),w=y_(i,g)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let v=A.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(g,u_)),v},this.destroy=function(){t.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=A.shaderType,this.name=A.shaderName,this.id=f_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=T,this}var L_=0,Vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let A=e.vertexShader,t=e.fragmentShader,i=this._getShaderStage(A),s=this._getShaderStage(t),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let A=this.materialCache.get(e);for(let t of A)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let A=this.materialCache,t=A.get(e);return t===void 0&&(t=new Set,A.set(e,t)),t}_getShaderStage(e){let A=this.shaderCache,t=A.get(e);return t===void 0&&(t=new Gl(e),A.set(e,t)),t}},Gl=class{constructor(e){this.id=L_++,this.code=e,this.usedTimes=0}};function U_(n,e,A,t,i,s,r){let o=new js,a=new Vl,c=new Set,h=[],l=i.logarithmicDepthBuffer,f=i.vertexTextures,u=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,v,D,k,H){let G=k.fog,$=H.geometry,W=w.isMeshStandardMaterial?k.environment:null,X=(w.isMeshStandardMaterial?A:e).get(w.envMap||W),L=X&&X.mapping===Dr?X.image.height:null,Y=m[w.type];w.precision!==null&&(u=i.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let Ae=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,me=Ae!==void 0?Ae.length:0,He=0;$.morphAttributes.position!==void 0&&(He=1),$.morphAttributes.normal!==void 0&&(He=2),$.morphAttributes.color!==void 0&&(He=3);let Je,Z,te,pe;if(Y){let tA=nn[Y];Je=tA.vertexShader,Z=tA.fragmentShader}else Je=w.vertexShader,Z=w.fragmentShader,a.update(w),te=a.getVertexShaderID(w),pe=a.getFragmentShaderID(w);let se=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),$e=H.isInstancedMesh===!0,Re=H.isBatchedMesh===!0,EA=!!w.map,mA=!!w.matcap,We=!!X,P=!!w.aoMap,yt=!!w.lightMap,Ye=!!w.bumpMap,Xe=!!w.normalMap,_e=!!w.displacementMap,lA=!!w.emissiveMap,xe=!!w.metalnessMap,b=!!w.roughnessMap,_=w.anisotropy>0,F=w.clearcoat>0,K=w.dispersion>0,j=w.iridescence>0,q=w.sheen>0,ge=w.transmission>0,oe=_&&!!w.anisotropyMap,we=F&&!!w.clearcoatMap,Te=F&&!!w.clearcoatNormalMap,Q=F&&!!w.clearcoatRoughnessMap,ue=j&&!!w.iridescenceMap,Ee=j&&!!w.iridescenceThicknessMap,Pe=q&&!!w.sheenColorMap,fe=q&&!!w.sheenRoughnessMap,qe=!!w.specularMap,Fe=!!w.specularColorMap,cA=!!w.specularIntensityMap,U=ge&&!!w.transmissionMap,ae=ge&&!!w.thicknessMap,V=!!w.gradientMap,J=!!w.alphaMap,le=w.alphaTest>0,ce=!!w.alphaHash,Ne=!!w.extensions,vA=Vt;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(vA=n.toneMapping);let qA={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:Je,fragmentShader:Z,defines:w.defines,customVertexShaderID:te,customFragmentShaderID:pe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Re,batchingColor:Re&&H._colorsTexture!==null,instancing:$e,instancingColor:$e&&H.instanceColor!==null,instancingMorph:$e&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:VA,alphaToCoverage:!!w.alphaToCoverage,map:EA,matcap:mA,envMap:We,envMapMode:We&&X.mapping,envMapCubeUVHeight:L,aoMap:P,lightMap:yt,bumpMap:Ye,normalMap:Xe,displacementMap:f&&_e,emissiveMap:lA,normalMapObjectSpace:Xe&&w.normalMapType===df,normalMapTangentSpace:Xe&&w.normalMapType===Sl,metalnessMap:xe,roughnessMap:b,anisotropy:_,anisotropyMap:oe,clearcoat:F,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Q,dispersion:K,iridescence:j,iridescenceMap:ue,iridescenceThicknessMap:Ee,sheen:q,sheenColorMap:Pe,sheenRoughnessMap:fe,specularMap:qe,specularColorMap:Fe,specularIntensityMap:cA,transmission:ge,transmissionMap:U,thicknessMap:ae,gradientMap:V,opaque:w.transparent===!1&&w.blending===ri&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:le,alphaHash:ce,combine:w.combine,mapUv:EA&&g(w.map.channel),aoMapUv:P&&g(w.aoMap.channel),lightMapUv:yt&&g(w.lightMap.channel),bumpMapUv:Ye&&g(w.bumpMap.channel),normalMapUv:Xe&&g(w.normalMap.channel),displacementMapUv:_e&&g(w.displacementMap.channel),emissiveMapUv:lA&&g(w.emissiveMap.channel),metalnessMapUv:xe&&g(w.metalnessMap.channel),roughnessMapUv:b&&g(w.roughnessMap.channel),anisotropyMapUv:oe&&g(w.anisotropyMap.channel),clearcoatMapUv:we&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Te&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:fe&&g(w.sheenRoughnessMap.channel),specularMapUv:qe&&g(w.specularMap.channel),specularColorMapUv:Fe&&g(w.specularColorMap.channel),specularIntensityMapUv:cA&&g(w.specularIntensityMap.channel),transmissionMapUv:U&&g(w.transmissionMap.channel),thicknessMapUv:ae&&g(w.thicknessMap.channel),alphaMapUv:J&&g(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Xe||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(EA||J),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:Se,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:He,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:vA,decodeVideoTexture:EA&&w.map.isVideoTexture===!0&&Ge.getTransfer(w.map.colorSpace)===iA,decodeVideoTextureEmissive:lA&&w.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(w.emissiveMap.colorSpace)===iA,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_A,flipSided:w.side===GA,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ne&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&w.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qA.vertexUv1s=c.has(1),qA.vertexUv2s=c.has(2),qA.vertexUv3s=c.has(3),c.clear(),qA}function d(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)v.push(D),v.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(S(v,w),y(v,w),v.push(n.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function S(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function y(w,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let v=m[w.type],D;if(v){let k=nn[v];D=qa.clone(k.uniforms)}else D=w.uniforms;return D}function R(w,v){let D;for(let k=0,H=h.length;k<H;k++){let G=h[k];if(G.cacheKey===v){D=G,++D.usedTimes;break}}return D===void 0&&(D=new I_(n,v,w,s),h.push(D)),D}function T(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function C(w){a.remove(w)}function I(){a.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function B_(){let n=new WeakMap;function e(r){return n.has(r)}function A(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:e,get:A,remove:t,update:i,dispose:s}}function N_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ed(){let n=[],e=0,A=[],t=[],i=[];function s(){e=0,A.length=0,t.length=0,i.length=0}function r(l,f,u,m,g,p){let d=n[e];return d===void 0?(d={id:l.id,object:l,geometry:f,material:u,groupOrder:m,renderOrder:l.renderOrder,z:g,group:p},n[e]=d):(d.id=l.id,d.object=l,d.geometry=f,d.material=u,d.groupOrder=m,d.renderOrder=l.renderOrder,d.z=g,d.group=p),e++,d}function o(l,f,u,m,g,p){let d=r(l,f,u,m,g,p);u.transmission>0?t.push(d):u.transparent===!0?i.push(d):A.push(d)}function a(l,f,u,m,g,p){let d=r(l,f,u,m,g,p);u.transmission>0?t.unshift(d):u.transparent===!0?i.unshift(d):A.unshift(d)}function c(l,f){A.length>1&&A.sort(l||N_),t.length>1&&t.sort(f||Qf),i.length>1&&i.sort(f||Qf)}function h(){for(let l=e,f=n.length;l<f;l++){let u=n[l];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:A,transmissive:t,transparent:i,init:s,push:o,unshift:a,finish:h,sort:c}}function F_(){let n=new WeakMap;function e(t,i){let s=n.get(t),r;return s===void 0?(r=new ed,n.set(t,[r])):i>=s.length?(r=new ed,s.push(r)):r=s[i],r}function A(){n=new WeakMap}return{get:e,dispose:A}}function O_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let A;switch(e.type){case"DirectionalLight":A={direction:new E,color:new Me};break;case"SpotLight":A={position:new E,direction:new E,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":A={position:new E,color:new Me,distance:0,decay:0};break;case"HemisphereLight":A={direction:new E,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":A={color:new Me,position:new E,halfWidth:new E,halfHeight:new E};break}return n[e.id]=A,A}}}function H_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let A;switch(e.type){case"DirectionalLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=A,A}}}var z_=0;function k_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function V_(n){let e=new O_,A=H_(),t={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)t.probe.push(new E);let i=new E,s=new be,r=new be;function o(c){let h=0,l=0,f=0;for(let w=0;w<9;w++)t.probe[w].set(0,0,0);let u=0,m=0,g=0,p=0,d=0,S=0,y=0,x=0,R=0,T=0,C=0;c.sort(k_);for(let w=0,v=c.length;w<v;w++){let D=c[w],k=D.color,H=D.intensity,G=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*H,l+=k.g*H,f+=k.b*H;else if(D.isLightProbe){for(let W=0;W<9;W++)t.probe[W].addScaledVector(D.sh.coefficients[W],H);C++}else if(D.isDirectionalLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,L=A.get(D);L.shadowIntensity=X.intensity,L.shadowBias=X.bias,L.shadowNormalBias=X.normalBias,L.shadowRadius=X.radius,L.shadowMapSize=X.mapSize,t.directionalShadow[u]=L,t.directionalShadowMap[u]=$,t.directionalShadowMatrix[u]=D.shadow.matrix,S++}t.directional[u]=W,u++}else if(D.isSpotLight){let W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(k).multiplyScalar(H),W.distance=G,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,t.spot[g]=W;let X=D.shadow;if(D.map&&(t.spotLightMap[R]=D.map,R++,X.updateMatrices(D),D.castShadow&&T++),t.spotLightMatrix[g]=X.matrix,D.castShadow){let L=A.get(D);L.shadowIntensity=X.intensity,L.shadowBias=X.bias,L.shadowNormalBias=X.normalBias,L.shadowRadius=X.radius,L.shadowMapSize=X.mapSize,t.spotShadow[g]=L,t.spotShadowMap[g]=$,x++}g++}else if(D.isRectAreaLight){let W=e.get(D);W.color.copy(k).multiplyScalar(H),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),t.rectArea[p]=W,p++}else if(D.isPointLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let X=D.shadow,L=A.get(D);L.shadowIntensity=X.intensity,L.shadowBias=X.bias,L.shadowNormalBias=X.normalBias,L.shadowRadius=X.radius,L.shadowMapSize=X.mapSize,L.shadowCameraNear=X.camera.near,L.shadowCameraFar=X.camera.far,t.pointShadow[m]=L,t.pointShadowMap[m]=$,t.pointShadowMatrix[m]=D.shadow.matrix,y++}t.point[m]=W,m++}else if(D.isHemisphereLight){let W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(H),W.groundColor.copy(D.groundColor).multiplyScalar(H),t.hemi[d]=W,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(t.rectAreaLTC1=ie.LTC_FLOAT_1,t.rectAreaLTC2=ie.LTC_FLOAT_2):(t.rectAreaLTC1=ie.LTC_HALF_1,t.rectAreaLTC2=ie.LTC_HALF_2)),t.ambient[0]=h,t.ambient[1]=l,t.ambient[2]=f;let I=t.hash;(I.directionalLength!==u||I.pointLength!==m||I.spotLength!==g||I.rectAreaLength!==p||I.hemiLength!==d||I.numDirectionalShadows!==S||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==R||I.numLightProbes!==C)&&(t.directional.length=u,t.spot.length=g,t.rectArea.length=p,t.point.length=m,t.hemi.length=d,t.directionalShadow.length=S,t.directionalShadowMap.length=S,t.pointShadow.length=y,t.pointShadowMap.length=y,t.spotShadow.length=x,t.spotShadowMap.length=x,t.directionalShadowMatrix.length=S,t.pointShadowMatrix.length=y,t.spotLightMatrix.length=x+R-T,t.spotLightMap.length=R,t.numSpotLightShadowsWithMaps=T,t.numLightProbes=C,I.directionalLength=u,I.pointLength=m,I.spotLength=g,I.rectAreaLength=p,I.hemiLength=d,I.numDirectionalShadows=S,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=R,I.numLightProbes=C,t.version=z_++)}function a(c,h){let l=0,f=0,u=0,m=0,g=0,p=h.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){let y=c[d];if(y.isDirectionalLight){let x=t.directional[l];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),l++}else if(y.isSpotLight){let x=t.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),u++}else if(y.isRectAreaLight){let x=t.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),r.identity(),s.copy(y.matrixWorld),s.premultiply(p),r.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){let x=t.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let x=t.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:o,setupView:a,state:t}}function Ad(n){let e=new V_(n),A=[],t=[];function i(h){c.camera=h,A.length=0,t.length=0}function s(h){A.push(h)}function r(h){t.push(h)}function o(){e.setup(A)}function a(h){e.setupView(A,h)}let c={lightsArray:A,shadowsArray:t,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:a,pushLight:s,pushShadow:r}}function G_(n){let e=new WeakMap;function A(i,s=0){let r=e.get(i),o;return r===void 0?(o=new Ad(n),e.set(i,[o])):s>=r.length?(o=new Ad(n),r.push(o)):o=r[s],o}function t(){e=new WeakMap}return{get:A,dispose:t}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`;function q_(n,e,A){let t=new ns,i=new ne,s=new ne,r=new Le,o=new qo({depthPacking:ff}),a=new Yo,c={},h=A.maxTextureSize,l={[Ht]:GA,[GA]:Ht,[_A]:_A},f=new OA({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new PA;m.setAttribute("position",new eA(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ke(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ll;let d=this.type;this.render=function(T,C,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),v=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Sn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let H=d!==tn&&this.type===tn,G=d===tn&&this.type!==tn;for(let $=0,W=T.length;$<W;$++){let X=T[$],L=X.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let Y=L.getFrameExtents();if(i.multiply(Y),s.copy(L.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Y.x),i.x=s.x*Y.x,L.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Y.y),i.y=s.y*Y.y,L.mapSize.y=s.y)),L.map===null||H===!0||G===!0){let me=this.type!==tn?{minFilter:xA,magFilter:xA}:{};L.map!==null&&L.map.dispose(),L.map=new DA(i.x,i.y,me),L.map.texture.name=X.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let Ae=L.getViewportCount();for(let me=0;me<Ae;me++){let He=L.getViewport(me);r.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),k.viewport(r),L.updateMatrices(X,me),t=L.getFrustum(),x(C,I,L.camera,X,this.type)}L.isPointLightShadow!==!0&&this.type===tn&&S(L,I),L.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(w,v,D)};function S(T,C){let I=e.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new DA(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,I,f,g,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,I,u,g,null)}function y(T,C,I,w){let v=null,D=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)v=D;else if(v=I.isPointLight===!0?a:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let k=v.uuid,H=C.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let $=G[H];$===void 0&&($=v.clone(),G[H]=$,C.addEventListener("dispose",R)),v=$}if(v.visible=C.visible,v.wireframe=C.wireframe,w===tn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:l[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=n.properties.get(v);k.light=I}return v}function x(T,C,I,w,v){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===tn)&&(!T.frustumCulled||t.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let H=e.update(T),G=T.material;if(Array.isArray(G)){let $=H.groups;for(let W=0,X=$.length;W<X;W++){let L=$[W],Y=G[L.materialIndex];if(Y&&Y.visible){let Ae=y(T,Y,w,v);T.onBeforeShadow(n,T,C,I,H,Ae,L),n.renderBufferDirect(I,null,H,Ae,T,L),T.onAfterShadow(n,T,C,I,H,Ae,L)}}}else if(G.visible){let $=y(T,G,w,v);T.onBeforeShadow(n,T,C,I,H,$,null),n.renderBufferDirect(I,null,H,$,T,null),T.onAfterShadow(n,T,C,I,H,$,null)}}let k=T.children;for(let H=0,G=k.length;H<G;H++)x(k[H],C,I,w,v)}function R(T){T.target.removeEventListener("dispose",R);for(let I in c){let w=c[I],v=T.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var Y_={[sa]:ra,[oa]:la,[aa]:ha,[oi]:ca,[ra]:sa,[la]:oa,[ha]:aa,[ca]:oi};function Z_(n,e){function A(){let U=!1,ae=new Le,V=null,J=new Le(0,0,0,0);return{setMask:function(le){V!==le&&!U&&(n.colorMask(le,le,le,le),V=le)},setLocked:function(le){U=le},setClear:function(le,ce,Ne,vA,qA){qA===!0&&(le*=vA,ce*=vA,Ne*=vA),ae.set(le,ce,Ne,vA),J.equals(ae)===!1&&(n.clearColor(le,ce,Ne,vA),J.copy(ae))},reset:function(){U=!1,V=null,J.set(-1,0,0,0)}}}function t(){let U=!1,ae=!1,V=null,J=null,le=null;return{setReversed:function(ce){if(ae!==ce){let Ne=e.get("EXT_clip_control");ce?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ae=ce;let vA=le;le=null,this.setClear(vA)}},getReversed:function(){return ae},setTest:function(ce){ce?se(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(ce){V!==ce&&!U&&(n.depthMask(ce),V=ce)},setFunc:function(ce){if(ae&&(ce=Y_[ce]),J!==ce){switch(ce){case sa:n.depthFunc(n.NEVER);break;case ra:n.depthFunc(n.ALWAYS);break;case oa:n.depthFunc(n.LESS);break;case oi:n.depthFunc(n.LEQUAL);break;case aa:n.depthFunc(n.EQUAL);break;case ca:n.depthFunc(n.GEQUAL);break;case la:n.depthFunc(n.GREATER);break;case ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=ce}},setLocked:function(ce){U=ce},setClear:function(ce){le!==ce&&(ae&&(ce=1-ce),n.clearDepth(ce),le=ce)},reset:function(){U=!1,V=null,J=null,le=null,ae=!1}}}function i(){let U=!1,ae=null,V=null,J=null,le=null,ce=null,Ne=null,vA=null,qA=null;return{setTest:function(tA){U||(tA?se(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(tA){ae!==tA&&!U&&(n.stencilMask(tA),ae=tA)},setFunc:function(tA,Lt,an){(V!==tA||J!==Lt||le!==an)&&(n.stencilFunc(tA,Lt,an),V=tA,J=Lt,le=an)},setOp:function(tA,Lt,an){(ce!==tA||Ne!==Lt||vA!==an)&&(n.stencilOp(tA,Lt,an),ce=tA,Ne=Lt,vA=an)},setLocked:function(tA){U=tA},setClear:function(tA){qA!==tA&&(n.clearStencil(tA),qA=tA)},reset:function(){U=!1,ae=null,V=null,J=null,le=null,ce=null,Ne=null,vA=null,qA=null}}}let s=new A,r=new t,o=new i,a=new WeakMap,c=new WeakMap,h={},l={},f=new WeakMap,u=[],m=null,g=!1,p=null,d=null,S=null,y=null,x=null,R=null,T=null,C=new Me(0,0,0),I=0,w=!1,v=null,D=null,k=null,H=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,X=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(L)[1]),W=X>=1):L.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),W=X>=2);let Y=null,Ae={},me=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),Je=new Le().fromArray(me),Z=new Le().fromArray(He);function te(U,ae,V,J){let le=new Uint8Array(4),ce=n.createTexture();n.bindTexture(U,ce),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<V;Ne++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(ae+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ce}let pe={};pe[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),se(n.DEPTH_TEST),r.setFunc(oi),Ye(!1),Xe(cl),se(n.CULL_FACE),P(Sn);function se(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Se(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function $e(U,ae){return l[U]!==ae?(n.bindFramebuffer(U,ae),l[U]=ae,U===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=ae),U===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Re(U,ae){let V=u,J=!1;if(U){V=f.get(ae),V===void 0&&(V=[],f.set(ae,V));let le=U.textures;if(V.length!==le.length||V[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ne=le.length;ce<Ne;ce++)V[ce]=n.COLOR_ATTACHMENT0+ce;V.length=le.length,J=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,J=!0);J&&n.drawBuffers(V)}function EA(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let mA={[Kt]:n.FUNC_ADD,[Ou]:n.FUNC_SUBTRACT,[Hu]:n.FUNC_REVERSE_SUBTRACT};mA[zu]=n.MIN,mA[ku]=n.MAX;let We={[Vu]:n.ZERO,[ia]:n.ONE,[Gu]:n.SRC_COLOR,[Lo]:n.SRC_ALPHA,[Ku]:n.SRC_ALPHA_SATURATE,[Yu]:n.DST_COLOR,[Xu]:n.DST_ALPHA,[Wu]:n.ONE_MINUS_SRC_COLOR,[Zi]:n.ONE_MINUS_SRC_ALPHA,[Zu]:n.ONE_MINUS_DST_COLOR,[qu]:n.ONE_MINUS_DST_ALPHA,[$u]:n.CONSTANT_COLOR,[Ju]:n.ONE_MINUS_CONSTANT_COLOR,[ju]:n.CONSTANT_ALPHA,[Qu]:n.ONE_MINUS_CONSTANT_ALPHA};function P(U,ae,V,J,le,ce,Ne,vA,qA,tA){if(U===Sn){g===!0&&(Se(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),U!==na){if(U!==p||tA!==w){if((d!==Kt||x!==Kt)&&(n.blendEquation(n.FUNC_ADD),d=Kt,x=Kt),tA)switch(U){case ri:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pr:n.blendFunc(n.ONE,n.ONE);break;case hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ul:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ul:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,y=null,R=null,T=null,C.set(0,0,0),I=0,p=U,w=tA}return}le=le||ae,ce=ce||V,Ne=Ne||J,(ae!==d||le!==x)&&(n.blendEquationSeparate(mA[ae],mA[le]),d=ae,x=le),(V!==S||J!==y||ce!==R||Ne!==T)&&(n.blendFuncSeparate(We[V],We[J],We[ce],We[Ne]),S=V,y=J,R=ce,T=Ne),(vA.equals(C)===!1||qA!==I)&&(n.blendColor(vA.r,vA.g,vA.b,qA),C.copy(vA),I=qA),p=U,w=!1}function yt(U,ae){U.side===_A?Se(n.CULL_FACE):se(n.CULL_FACE);let V=U.side===GA;ae&&(V=!V),Ye(V),U.blending===ri&&U.transparent===!1?P(Sn):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);let J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),lA(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(U){v!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),v=U)}function Xe(U){U!==Nu?(se(n.CULL_FACE),U!==D&&(U===cl?n.cullFace(n.BACK):U===Fu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),D=U}function _e(U){U!==k&&(W&&n.lineWidth(U),k=U)}function lA(U,ae,V){U?(se(n.POLYGON_OFFSET_FILL),(H!==ae||G!==V)&&(n.polygonOffset(ae,V),H=ae,G=V)):Se(n.POLYGON_OFFSET_FILL)}function xe(U){U?se(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function b(U){U===void 0&&(U=n.TEXTURE0+$-1),Y!==U&&(n.activeTexture(U),Y=U)}function _(U,ae,V){V===void 0&&(Y===null?V=n.TEXTURE0+$-1:V=Y);let J=Ae[V];J===void 0&&(J={type:void 0,texture:void 0},Ae[V]=J),(J.type!==U||J.texture!==ae)&&(Y!==V&&(n.activeTexture(V),Y=V),n.bindTexture(U,ae||pe[U]),J.type=U,J.texture=ae)}function F(){let U=Ae[Y];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(U){Je.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Je.copy(U))}function fe(U){Z.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function qe(U,ae){let V=c.get(ae);V===void 0&&(V=new WeakMap,c.set(ae,V));let J=V.get(U);J===void 0&&(J=n.getUniformBlockIndex(ae,U.name),V.set(U,J))}function Fe(U,ae){let J=c.get(ae).get(U);a.get(ae)!==J&&(n.uniformBlockBinding(ae,J,U.__bindingPointIndex),a.set(ae,J))}function cA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Y=null,Ae={},l={},f=new WeakMap,u=[],m=null,g=!1,p=null,d=null,S=null,y=null,x=null,R=null,T=null,C=new Me(0,0,0),I=0,w=!1,v=null,D=null,k=null,H=null,G=null,Je.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:se,disable:Se,bindFramebuffer:$e,drawBuffers:Re,useProgram:EA,setBlending:P,setMaterial:yt,setFlipSided:Ye,setCullFace:Xe,setLineWidth:_e,setPolygonOffset:lA,setScissorTest:xe,activeTexture:b,bindTexture:_,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:j,texImage2D:ue,texImage3D:Ee,updateUBOMapping:qe,uniformBlockBinding:Fe,texStorage2D:Te,texStorage3D:Q,texSubImage2D:q,texSubImage3D:ge,compressedTexSubImage2D:oe,compressedTexSubImage3D:we,scissor:Pe,viewport:fe,reset:cA}}function K_(n,e,A,t,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,l,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,_){return u?new OffscreenCanvas(b,_):$i("canvas")}function g(b,_,F){let K=1,j=xe(b);if((j.width>F||j.height>F)&&(K=F/Math.max(j.width,j.height)),K<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let q=Math.floor(K*j.width),ge=Math.floor(K*j.height);l===void 0&&(l=m(q,ge));let oe=_?m(q,ge):l;return oe.width=q,oe.height=ge,oe.getContext("2d").drawImage(b,0,0,q,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+ge+")."),oe}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),b;return b}function p(b){return b.generateMipmaps}function d(b){n.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(b,_,F,K,j=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let q=_;if(_===n.RED&&(F===n.FLOAT&&(q=n.R32F),F===n.HALF_FLOAT&&(q=n.R16F),F===n.UNSIGNED_BYTE&&(q=n.R8)),_===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.R8UI),F===n.UNSIGNED_SHORT&&(q=n.R16UI),F===n.UNSIGNED_INT&&(q=n.R32UI),F===n.BYTE&&(q=n.R8I),F===n.SHORT&&(q=n.R16I),F===n.INT&&(q=n.R32I)),_===n.RG&&(F===n.FLOAT&&(q=n.RG32F),F===n.HALF_FLOAT&&(q=n.RG16F),F===n.UNSIGNED_BYTE&&(q=n.RG8)),_===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.RG8UI),F===n.UNSIGNED_SHORT&&(q=n.RG16UI),F===n.UNSIGNED_INT&&(q=n.RG32UI),F===n.BYTE&&(q=n.RG8I),F===n.SHORT&&(q=n.RG16I),F===n.INT&&(q=n.RG32I)),_===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.RGB8UI),F===n.UNSIGNED_SHORT&&(q=n.RGB16UI),F===n.UNSIGNED_INT&&(q=n.RGB32UI),F===n.BYTE&&(q=n.RGB8I),F===n.SHORT&&(q=n.RGB16I),F===n.INT&&(q=n.RGB32I)),_===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),F===n.UNSIGNED_INT&&(q=n.RGBA32UI),F===n.BYTE&&(q=n.RGBA8I),F===n.SHORT&&(q=n.RGBA16I),F===n.INT&&(q=n.RGBA32I)),_===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),_===n.RGBA){let ge=j?Ks:Ge.getTransfer(K);F===n.FLOAT&&(q=n.RGBA32F),F===n.HALF_FLOAT&&(q=n.RGBA16F),F===n.UNSIGNED_BYTE&&(q=ge===iA?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(b,_){let F;return b?_===null||_===Hn||_===ps?F=n.DEPTH24_STENCIL8:_===at?F=n.DEPTH32F_STENCIL8:_===ds&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hn||_===ps?F=n.DEPTH_COMPONENT24:_===at?F=n.DEPTH_COMPONENT32F:_===ds&&(F=n.DEPTH_COMPONENT16),F}function R(b,_){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==xA&&b.minFilter!==oA?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function T(b){let _=b.target;_.removeEventListener("dispose",T),I(_),_.isVideoTexture&&h.delete(_)}function C(b){let _=b.target;_.removeEventListener("dispose",C),v(_)}function I(b){let _=t.get(b);if(_.__webglInit===void 0)return;let F=b.source,K=f.get(F);if(K){let j=K[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(b),Object.keys(K).length===0&&f.delete(F)}t.remove(b)}function w(b){let _=t.get(b);n.deleteTexture(_.__webglTexture);let F=b.source,K=f.get(F);delete K[_.__cacheKey],r.memory.textures--}function v(b){let _=t.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),t.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let j=0;j<_.__webglFramebuffer[K].length;j++)n.deleteFramebuffer(_.__webglFramebuffer[K][j]);else n.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)n.deleteFramebuffer(_.__webglFramebuffer[K]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=b.textures;for(let K=0,j=F.length;K<j;K++){let q=t.get(F[K]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),r.memory.textures--),t.remove(F[K])}t.remove(b)}let D=0;function k(){D=0}function H(){let b=D;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),D+=1,b}function G(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function $(b,_){let F=t.get(b);if(b.isVideoTexture&&_e(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){let K=b.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(F,b,_);return}}A.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+_)}function W(b,_){let F=t.get(b);if(b.version>0&&F.__version!==b.version){Z(F,b,_);return}A.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+_)}function X(b,_){let F=t.get(b);if(b.version>0&&F.__version!==b.version){Z(F,b,_);return}A.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+_)}function L(b,_){let F=t.get(b);if(b.version>0&&F.__version!==b.version){te(F,b,_);return}A.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+_)}let Y={[Rt]:n.REPEAT,[Tt]:n.CLAMP_TO_EDGE,[Nn]:n.MIRRORED_REPEAT},Ae={[xA]:n.NEAREST,[fs]:n.NEAREST_MIPMAP_NEAREST,[wn]:n.NEAREST_MIPMAP_LINEAR,[oA]:n.LINEAR,[On]:n.LINEAR_MIPMAP_NEAREST,[ot]:n.LINEAR_MIPMAP_LINEAR},me={[pf]:n.NEVER,[yf]:n.ALWAYS,[mf]:n.LESS,[wl]:n.LEQUAL,[gf]:n.EQUAL,[vf]:n.GEQUAL,[xf]:n.GREATER,[_f]:n.NOTEQUAL};function He(b,_){if(_.type===at&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===oA||_.magFilter===On||_.magFilter===wn||_.magFilter===ot||_.minFilter===oA||_.minFilter===On||_.minFilter===wn||_.minFilter===ot)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,Y[_.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Y[_.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Y[_.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,Ae[_.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,Ae[_.minFilter]),_.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,me[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===xA||_.minFilter!==wn&&_.minFilter!==ot||_.type===at&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||t.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),t.get(_).__currentAnisotropy=_.anisotropy}}}function Je(b,_){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",T));let K=_.source,j=f.get(K);j===void 0&&(j={},f.set(K,j));let q=G(_);if(q!==b.__cacheKey){j[q]===void 0&&(j[q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,F=!0),j[q].usedTimes++;let ge=j[b.__cacheKey];ge!==void 0&&(j[b.__cacheKey].usedTimes--,ge.usedTimes===0&&w(_)),b.__cacheKey=q,b.__webglTexture=j[q].texture}return F}function Z(b,_,F){let K=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=n.TEXTURE_3D);let j=Je(b,_),q=_.source;A.bindTexture(K,b.__webglTexture,n.TEXTURE0+F);let ge=t.get(q);if(q.version!==ge.__version||j===!0){A.activeTexture(n.TEXTURE0+F);let oe=Ge.getPrimaries(Ge.workingColorSpace),we=_.colorSpace===bn?null:Ge.getPrimaries(_.colorSpace),Te=_.colorSpace===bn||oe===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Q=g(_.image,!1,i.maxTextureSize);Q=lA(_,Q);let ue=s.convert(_.format,_.colorSpace),Ee=s.convert(_.type),Pe=y(_.internalFormat,ue,Ee,_.colorSpace,_.isVideoTexture);He(K,_);let fe,qe=_.mipmaps,Fe=_.isVideoTexture!==!0,cA=ge.__version===void 0||j===!0,U=q.dataReady,ae=R(_,Q);if(_.isDepthTexture)Pe=x(_.format===ms,_.type),cA&&(Fe?A.texStorage2D(n.TEXTURE_2D,1,Pe,Q.width,Q.height):A.texImage2D(n.TEXTURE_2D,0,Pe,Q.width,Q.height,0,ue,Ee,null));else if(_.isDataTexture)if(qe.length>0){Fe&&cA&&A.texStorage2D(n.TEXTURE_2D,ae,Pe,qe[0].width,qe[0].height);for(let V=0,J=qe.length;V<J;V++)fe=qe[V],Fe?U&&A.texSubImage2D(n.TEXTURE_2D,V,0,0,fe.width,fe.height,ue,Ee,fe.data):A.texImage2D(n.TEXTURE_2D,V,Pe,fe.width,fe.height,0,ue,Ee,fe.data);_.generateMipmaps=!1}else Fe?(cA&&A.texStorage2D(n.TEXTURE_2D,ae,Pe,Q.width,Q.height),U&&A.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,ue,Ee,Q.data)):A.texImage2D(n.TEXTURE_2D,0,Pe,Q.width,Q.height,0,ue,Ee,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Fe&&cA&&A.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Pe,qe[0].width,qe[0].height,Q.depth);for(let V=0,J=qe.length;V<J;V++)if(fe=qe[V],_.format!==LA)if(ue!==null)if(Fe){if(U)if(_.layerUpdates.size>0){let le=Dl(fe.width,fe.height,_.format,_.type);for(let ce of _.layerUpdates){let Ne=fe.data.subarray(ce*le/fe.data.BYTES_PER_ELEMENT,(ce+1)*le/fe.data.BYTES_PER_ELEMENT);A.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,ce,fe.width,fe.height,1,ue,Ne)}_.clearLayerUpdates()}else A.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,fe.width,fe.height,Q.depth,ue,fe.data)}else A.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Pe,fe.width,fe.height,Q.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?U&&A.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,fe.width,fe.height,Q.depth,ue,Ee,fe.data):A.texImage3D(n.TEXTURE_2D_ARRAY,V,Pe,fe.width,fe.height,Q.depth,0,ue,Ee,fe.data)}else{Fe&&cA&&A.texStorage2D(n.TEXTURE_2D,ae,Pe,qe[0].width,qe[0].height);for(let V=0,J=qe.length;V<J;V++)fe=qe[V],_.format!==LA?ue!==null?Fe?U&&A.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,fe.width,fe.height,ue,fe.data):A.compressedTexImage2D(n.TEXTURE_2D,V,Pe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?U&&A.texSubImage2D(n.TEXTURE_2D,V,0,0,fe.width,fe.height,ue,Ee,fe.data):A.texImage2D(n.TEXTURE_2D,V,Pe,fe.width,fe.height,0,ue,Ee,fe.data)}else if(_.isDataArrayTexture)if(Fe){if(cA&&A.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Pe,Q.width,Q.height,Q.depth),U)if(_.layerUpdates.size>0){let V=Dl(Q.width,Q.height,_.format,_.type);for(let J of _.layerUpdates){let le=Q.data.subarray(J*V/Q.data.BYTES_PER_ELEMENT,(J+1)*V/Q.data.BYTES_PER_ELEMENT);A.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,Q.width,Q.height,1,ue,Ee,le)}_.clearLayerUpdates()}else A.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ue,Ee,Q.data)}else A.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,Q.width,Q.height,Q.depth,0,ue,Ee,Q.data);else if(_.isData3DTexture)Fe?(cA&&A.texStorage3D(n.TEXTURE_3D,ae,Pe,Q.width,Q.height,Q.depth),U&&A.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ue,Ee,Q.data)):A.texImage3D(n.TEXTURE_3D,0,Pe,Q.width,Q.height,Q.depth,0,ue,Ee,Q.data);else if(_.isFramebufferTexture){if(cA)if(Fe)A.texStorage2D(n.TEXTURE_2D,ae,Pe,Q.width,Q.height);else{let V=Q.width,J=Q.height;for(let le=0;le<ae;le++)A.texImage2D(n.TEXTURE_2D,le,Pe,V,J,0,ue,Ee,null),V>>=1,J>>=1}}else if(qe.length>0){if(Fe&&cA){let V=xe(qe[0]);A.texStorage2D(n.TEXTURE_2D,ae,Pe,V.width,V.height)}for(let V=0,J=qe.length;V<J;V++)fe=qe[V],Fe?U&&A.texSubImage2D(n.TEXTURE_2D,V,0,0,ue,Ee,fe):A.texImage2D(n.TEXTURE_2D,V,Pe,ue,Ee,fe);_.generateMipmaps=!1}else if(Fe){if(cA){let V=xe(Q);A.texStorage2D(n.TEXTURE_2D,ae,Pe,V.width,V.height)}U&&A.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Ee,Q)}else A.texImage2D(n.TEXTURE_2D,0,Pe,ue,Ee,Q);p(_)&&d(K),ge.__version=q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function te(b,_,F){if(_.image.length!==6)return;let K=Je(b,_),j=_.source;A.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+F);let q=t.get(j);if(j.version!==q.__version||K===!0){A.activeTexture(n.TEXTURE0+F);let ge=Ge.getPrimaries(Ge.workingColorSpace),oe=_.colorSpace===bn?null:Ge.getPrimaries(_.colorSpace),we=_.colorSpace===bn||ge===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Te=_.isCompressedTexture||_.image[0].isCompressedTexture,Q=_.image[0]&&_.image[0].isDataTexture,ue=[];for(let J=0;J<6;J++)!Te&&!Q?ue[J]=g(_.image[J],!0,i.maxCubemapSize):ue[J]=Q?_.image[J].image:_.image[J],ue[J]=lA(_,ue[J]);let Ee=ue[0],Pe=s.convert(_.format,_.colorSpace),fe=s.convert(_.type),qe=y(_.internalFormat,Pe,fe,_.colorSpace),Fe=_.isVideoTexture!==!0,cA=q.__version===void 0||K===!0,U=j.dataReady,ae=R(_,Ee);He(n.TEXTURE_CUBE_MAP,_);let V;if(Te){Fe&&cA&&A.texStorage2D(n.TEXTURE_CUBE_MAP,ae,qe,Ee.width,Ee.height);for(let J=0;J<6;J++){V=ue[J].mipmaps;for(let le=0;le<V.length;le++){let ce=V[le];_.format!==LA?Pe!==null?Fe?U&&A.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,le,0,0,ce.width,ce.height,Pe,ce.data):A.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,le,qe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?U&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,le,0,0,ce.width,ce.height,Pe,fe,ce.data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,le,qe,ce.width,ce.height,0,Pe,fe,ce.data)}}}else{if(V=_.mipmaps,Fe&&cA){V.length>0&&ae++;let J=xe(ue[0]);A.texStorage2D(n.TEXTURE_CUBE_MAP,ae,qe,J.width,J.height)}for(let J=0;J<6;J++)if(Q){Fe?U&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ue[J].width,ue[J].height,Pe,fe,ue[J].data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,ue[J].width,ue[J].height,0,Pe,fe,ue[J].data);for(let le=0;le<V.length;le++){let Ne=V[le].image[J].image;Fe?U&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,le+1,0,0,Ne.width,Ne.height,Pe,fe,Ne.data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,le+1,qe,Ne.width,Ne.height,0,Pe,fe,Ne.data)}}else{Fe?U&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pe,fe,ue[J]):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,Pe,fe,ue[J]);for(let le=0;le<V.length;le++){let ce=V[le];Fe?U&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,le+1,0,0,Pe,fe,ce.image[J]):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,le+1,qe,Pe,fe,ce.image[J])}}}p(_)&&d(n.TEXTURE_CUBE_MAP),q.__version=j.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function pe(b,_,F,K,j,q){let ge=s.convert(F.format,F.colorSpace),oe=s.convert(F.type),we=y(F.internalFormat,ge,oe,F.colorSpace),Te=t.get(_),Q=t.get(F);if(Q.__renderTarget=_,!Te.__hasExternalTextures){let ue=Math.max(1,_.width>>q),Ee=Math.max(1,_.height>>q);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?A.texImage3D(j,q,we,ue,Ee,_.depth,0,ge,oe,null):A.texImage2D(j,q,we,ue,Ee,0,ge,oe,null)}A.bindFramebuffer(n.FRAMEBUFFER,b),Xe(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,j,Q.__webglTexture,0,Ye(_)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,j,Q.__webglTexture,q),A.bindFramebuffer(n.FRAMEBUFFER,null)}function se(b,_,F){if(n.bindRenderbuffer(n.RENDERBUFFER,b),_.depthBuffer){let K=_.depthTexture,j=K&&K.isDepthTexture?K.type:null,q=x(_.stencilBuffer,j),ge=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=Ye(_);Xe(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,q,_.width,_.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,q,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,q,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,b)}else{let K=_.textures;for(let j=0;j<K.length;j++){let q=K[j],ge=s.convert(q.format,q.colorSpace),oe=s.convert(q.type),we=y(q.internalFormat,ge,oe,q.colorSpace),Te=Ye(_);F&&Xe(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,we,_.width,_.height):Xe(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,we,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,we,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(A.bindFramebuffer(n.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=t.get(_.depthTexture);K.__renderTarget=_,(!K.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let j=K.__webglTexture,q=Ye(_);if(_.depthTexture.format===Ki)Xe(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(_.depthTexture.format===ms)Xe(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function $e(b){let _=t.get(b),F=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let K=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",j)};K.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=K}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let K=b.texture.mipmaps;K&&K.length>0?Se(_.__webglFramebuffer[0],b):Se(_.__webglFramebuffer,b)}else if(F){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(A.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=n.createRenderbuffer(),se(_.__webglDepthbuffer[K],b,!1);else{let j=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,q)}}else{let K=b.texture.mipmaps;if(K&&K.length>0?A.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):A.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),se(_.__webglDepthbuffer,b,!1);else{let j=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,q)}}A.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(b,_,F){let K=t.get(b);_!==void 0&&pe(K.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&$e(b)}function EA(b){let _=b.texture,F=t.get(b),K=t.get(_);b.addEventListener("dispose",C);let j=b.textures,q=b.isWebGLCubeRenderTarget===!0,ge=j.length>1;if(ge||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=_.version,r.memory.textures++),q){F.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[oe]=[];for(let we=0;we<_.mipmaps.length;we++)F.__webglFramebuffer[oe][we]=n.createFramebuffer()}else F.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)F.__webglFramebuffer[oe]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(ge)for(let oe=0,we=j.length;oe<we;oe++){let Te=t.get(j[oe]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),r.memory.textures++)}if(b.samples>0&&Xe(b)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],A.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let oe=0;oe<j.length;oe++){let we=j[oe];F.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[oe]);let Te=s.convert(we.format,we.colorSpace),Q=s.convert(we.type),ue=y(we.internalFormat,Te,Q,we.colorSpace,b.isXRRenderTarget===!0),Ee=Ye(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,ue,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,F.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),se(F.__webglDepthRenderbuffer,b,!0)),A.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){A.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),He(n.TEXTURE_CUBE_MAP,_);for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)pe(F.__webglFramebuffer[oe][we],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we);else pe(F.__webglFramebuffer[oe],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(_)&&d(n.TEXTURE_CUBE_MAP),A.unbindTexture()}else if(ge){for(let oe=0,we=j.length;oe<we;oe++){let Te=j[oe],Q=t.get(Te);A.bindTexture(n.TEXTURE_2D,Q.__webglTexture),He(n.TEXTURE_2D,Te),pe(F.__webglFramebuffer,b,Te,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,0),p(Te)&&d(n.TEXTURE_2D)}A.unbindTexture()}else{let oe=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(oe=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),A.bindTexture(oe,K.__webglTexture),He(oe,_),_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)pe(F.__webglFramebuffer[we],b,_,n.COLOR_ATTACHMENT0,oe,we);else pe(F.__webglFramebuffer,b,_,n.COLOR_ATTACHMENT0,oe,0);p(_)&&d(oe),A.unbindTexture()}b.depthBuffer&&$e(b)}function mA(b){let _=b.textures;for(let F=0,K=_.length;F<K;F++){let j=_[F];if(p(j)){let q=S(b),ge=t.get(j).__webglTexture;A.bindTexture(q,ge),d(q),A.unbindTexture()}}}let We=[],P=[];function yt(b){if(b.samples>0){if(Xe(b)===!1){let _=b.textures,F=b.width,K=b.height,j=n.COLOR_BUFFER_BIT,q=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=t.get(b),oe=_.length>1;if(oe)for(let Te=0;Te<_.length;Te++)A.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),A.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);A.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);let we=b.texture.mipmaps;we&&we.length>0?A.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):A.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Te=0;Te<_.length;Te++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Te]);let Q=t.get(_[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,F,K,0,0,F,K,j,n.NEAREST),a===!0&&(We.length=0,P.length=0,We.push(n.COLOR_ATTACHMENT0+Te),b.depthBuffer&&b.resolveDepthBuffer===!1&&(We.push(q),P.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(A.bindFramebuffer(n.READ_FRAMEBUFFER,null),A.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Te=0;Te<_.length;Te++){A.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Te]);let Q=t.get(_[Te]).__webglTexture;A.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Q,0)}A.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&a){let _=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Ye(b){return Math.min(i.maxSamples,b.samples)}function Xe(b){let _=t.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function _e(b){let _=r.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function lA(b,_){let F=b.colorSpace,K=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==VA&&F!==bn&&(Ge.getTransfer(F)===iA?(K!==LA||j!==mt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function xe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=X,this.setTextureCube=L,this.rebindTextures=Re,this.setupRenderTarget=EA,this.updateRenderTargetMipmap=mA,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Xe}function $_(n,e){function A(t,i=bn){let s,r=Ge.getTransfer(i);if(t===mt)return n.UNSIGNED_BYTE;if(t===da)return n.UNSIGNED_SHORT_4_4_4_4;if(t===pa)return n.UNSIGNED_SHORT_5_5_5_1;if(t===gl)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===pl)return n.BYTE;if(t===ml)return n.SHORT;if(t===ds)return n.UNSIGNED_SHORT;if(t===fa)return n.INT;if(t===Hn)return n.UNSIGNED_INT;if(t===at)return n.FLOAT;if(t===WA)return n.HALF_FLOAT;if(t===xl)return n.ALPHA;if(t===_l)return n.RGB;if(t===LA)return n.RGBA;if(t===Ki)return n.DEPTH_COMPONENT;if(t===ms)return n.DEPTH_STENCIL;if(t===zn)return n.RED;if(t===ma)return n.RED_INTEGER;if(t===vl)return n.RG;if(t===ga)return n.RG_INTEGER;if(t===xa)return n.RGBA_INTEGER;if(t===Ir||t===Lr||t===Ur||t===Br)if(r===iA)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(t===Ir)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(t===Ir)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Lr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ur)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Br)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(t===_a||t===va||t===ya||t===Ma)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(t===_a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===va)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ma)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(t===Sa||t===wa||t===ba)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(t===Sa||t===wa)return r===iA?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===ba)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(t===Ta||t===Ea||t===Ra||t===Ca||t===Pa||t===Da||t===Ia||t===La||t===Ua||t===Ba||t===Na||t===Fa||t===Oa||t===Ha)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(t===Ta)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Ea)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ra)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Ca)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Pa)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Da)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ia)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===La)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ua)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ba)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Na)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Fa)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Oa)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ha)return r===iA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(t===Nr||t===za||t===ka)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(t===Nr)return r===iA?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===za)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ka)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(t===yl||t===Va||t===Ga||t===Wa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(t===Nr)return s.COMPRESSED_RED_RGTC1_EXT;if(t===Va)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Wa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return t===ps?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}return{convert:A}}var J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,A,t){if(this.texture===null){let i=new dA,s=e.properties.get(i);s.__webglTexture=A.texture,(A.depthNear!==t.depthNear||A.depthFar!==t.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let A=e.cameras[0].viewport,t=new OA({vertexShader:J_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:A.z},depthHeight:{value:A.w}}});this.mesh=new ke(new dt(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends xn{constructor(e,A){super();let t=this,i=null,s=1,r=null,o="local-floor",a=1,c=null,h=null,l=null,f=null,u=null,m=null,g=new Wl,p=A.getContextAttributes(),d=null,S=null,y=[],x=[],R=new ne,T=null,C=new MA;C.viewport=new Le;let I=new MA;I.viewport=new Le;let w=[C,I],v=new ea,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=y[Z];return te===void 0&&(te=new As,y[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=y[Z];return te===void 0&&(te=new As,y[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=y[Z];return te===void 0&&(te=new As,y[Z]=te),te.getHandSpace()};function H(Z){let te=x.indexOf(Z.inputSource);if(te===-1)return;let pe=y[te];pe!==void 0&&(pe.update(Z.inputSource,Z.frame,c||r),pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",$);for(let Z=0;Z<y.length;Z++){let te=x[Z];te!==null&&(x[Z]=null,y[Z].disconnect(te))}D=null,k=null,g.reset(),e.setRenderTarget(d),u=null,f=null,l=null,i=null,S=null,Je.stop(),t.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return l},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",G),i.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await A.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,se=null,Se=null;p.depth&&(Se=p.stencil?A.DEPTH24_STENCIL8:A.DEPTH_COMPONENT24,pe=p.stencil?ms:Ki,se=p.stencil?ps:Hn);let $e={colorFormat:A.RGBA8,depthFormat:Se,scaleFactor:s};l=new XRWebGLBinding(i,A),f=l.createProjectionLayer($e),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new DA(f.textureWidth,f.textureHeight,{format:LA,type:mt,depthTexture:new di(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,A,pe),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new DA(u.framebufferWidth,u.framebufferHeight,{format:LA,type:mt,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),c=null,r=await i.requestReferenceSpace(o),Je.setContext(i),Je.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Z){for(let te=0;te<Z.removed.length;te++){let pe=Z.removed[te],se=x.indexOf(pe);se>=0&&(x[se]=null,y[se].disconnect(pe))}for(let te=0;te<Z.added.length;te++){let pe=Z.added[te],se=x.indexOf(pe);if(se===-1){for(let $e=0;$e<y.length;$e++)if($e>=x.length){x.push(pe),se=$e;break}else if(x[$e]===null){x[$e]=pe,se=$e;break}if(se===-1)break}let Se=y[se];Se&&Se.connect(pe)}}let W=new E,X=new E;function L(Z,te,pe){W.setFromMatrixPosition(te.matrixWorld),X.setFromMatrixPosition(pe.matrixWorld);let se=W.distanceTo(X),Se=te.projectionMatrix.elements,$e=pe.projectionMatrix.elements,Re=Se[14]/(Se[10]-1),EA=Se[14]/(Se[10]+1),mA=(Se[9]+1)/Se[5],We=(Se[9]-1)/Se[5],P=(Se[8]-1)/Se[0],yt=($e[8]+1)/$e[0],Ye=Re*P,Xe=Re*yt,_e=se/(-P+yt),lA=_e*-P;if(te.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(lA),Z.translateZ(_e),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Se[10]===-1)Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let xe=Re+_e,b=EA+_e,_=Ye-lA,F=Xe+(se-lA),K=mA*EA/b*xe,j=We*EA/b*xe;Z.projectionMatrix.makePerspective(_,F,K,j,xe,b),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Y(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let te=Z.near,pe=Z.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),v.near=I.near=C.near=te,v.far=I.far=C.far=pe,(D!==v.near||k!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),D=v.near,k=v.far),C.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,v.layers.mask=C.layers.mask|I.layers.mask;let se=Z.parent,Se=v.cameras;Y(v,se);for(let $e=0;$e<Se.length;$e++)Y(Se[$e],se);Se.length===2?L(v,C,I):v.projectionMatrix.copy(C.projectionMatrix),Ae(Z,v,se)};function Ae(Z,te,pe){pe===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=li*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&u===null))return a},this.setFoveation=function(Z){a=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let me=null;function He(Z,te){if(h=te.getViewerPose(c||r),m=te,h!==null){let pe=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let se=!1;pe.length!==v.cameras.length&&(v.cameras.length=0,se=!0);for(let Re=0;Re<pe.length;Re++){let EA=pe[Re],mA=null;if(u!==null)mA=u.getViewport(EA);else{let P=l.getViewSubImage(f,EA);mA=P.viewport,Re===0&&(e.setRenderTargetTextures(S,P.colorTexture,P.depthStencilTexture),e.setRenderTarget(S))}let We=w[Re];We===void 0&&(We=new MA,We.layers.enable(Re),We.viewport=new Le,w[Re]=We),We.matrix.fromArray(EA.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(EA.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(mA.x,mA.y,mA.width,mA.height),Re===0&&(v.matrix.copy(We.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),se===!0&&v.cameras.push(We)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&l){let Re=l.getDepthInformation(pe[0]);Re&&Re.isValid&&Re.texture&&g.init(e,Re,i.renderState)}}for(let pe=0;pe<y.length;pe++){let se=x[pe],Se=y[pe];se!==null&&Se!==void 0&&Se.update(se,te,c||r)}me&&me(Z,te),te.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:te}),m=null}let Je=new td;Je.setAnimationLoop(He),this.setAnimationLoop=function(Z){me=Z},this.dispose=function(){}}},Mi=new zt,Q_=new be;function ev(n,e){function A(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function t(p,d){d.color.getRGB(p.fogColor.value,El(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,S,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),l(p,d)):d.isMeshPhongMaterial?(s(p,d),h(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&u(p,d,x)):d.isMeshMatcapMaterial?(s(p,d),m(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),g(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?a(p,d,S,y):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,A(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,A(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,A(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===GA&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,A(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===GA&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,A(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,A(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,A(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let S=e.get(d),y=S.envMap,x=S.envMapRotation;y&&(p.envMap.value=y,Mi.copy(x),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),p.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(Mi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,A(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,A(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,A(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function a(p,d,S,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*S,p.scale.value=y*.5,d.map&&(p.map.value=d.map,A(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,A(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,A(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,A(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function l(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,A(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,A(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function u(p,d,S){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,A(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,A(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,A(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,A(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,A(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===GA&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,A(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,A(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,A(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,A(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,A(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,A(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,A(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){let S=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:t,refreshMaterialUniforms:i}}function Av(n,e,A,t){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(S,y){let x=y.program;t.uniformBlockBinding(S,x)}function c(S,y){let x=i[S.id];x===void 0&&(m(S),x=h(S),i[S.id]=x,S.addEventListener("dispose",p));let R=y.program;t.updateUBOMapping(S,R);let T=e.render.frame;s[S.id]!==T&&(f(S),s[S.id]=T)}function h(S){let y=l();S.__bindingPointIndex=y;let x=n.createBuffer(),R=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function l(){for(let S=0;S<o;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let y=i[S.id],x=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,C=x.length;T<C;T++){let I=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,v=I.length;w<v;w++){let D=I[w];if(u(D,T,w,R)===!0){let k=D.__offset,H=Array.isArray(D.value)?D.value:[D.value],G=0;for(let $=0;$<H.length;$++){let W=H[$],X=g(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,k+G,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,G),G+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,y,x,R){let T=S.value,C=y+"_"+x;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{let I=R[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function m(S){let y=S.uniforms,x=0,R=16;for(let C=0,I=y.length;C<I;C++){let w=Array.isArray(y[C])?y[C]:[y[C]];for(let v=0,D=w.length;v<D;v++){let k=w[v],H=Array.isArray(k.value)?k.value:[k.value];for(let G=0,$=H.length;G<$;G++){let W=H[G],X=g(W),L=x%R,Y=L%X.boundary,Ae=L+Y;x+=Y,Ae!==0&&R-Ae<X.storage&&(x+=R-Ae),k.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=X.storage}}}let T=x%R;return T>0&&(x+=R-T),S.__size=x,S.__cache={},this}function g(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function p(S){let y=S.target;y.removeEventListener("dispose",p);let x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function d(){for(let S in i)n.deleteBuffer(i[S]);r=[],i={},s={}}return{bind:a,update:c,dispose:d}}var $a=class{constructor(e={}){let{canvas:A=Mf(),context:t=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=t.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),g=new Int32Array(4),p=null,d=null,S=[],y=[];this.domElement=A,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,R=!1;this._outputColorSpace=fA;let T=0,C=0,I=null,w=-1,v=null,D=new Le,k=new Le,H=null,G=new Me(0),$=0,W=A.width,X=A.height,L=1,Y=null,Ae=null,me=new Le(0,0,W,X),He=new Le(0,0,W,X),Je=!1,Z=new ns,te=!1,pe=!1,se=new be,Se=new be,$e=new E,Re=new Le,EA={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mA=!1;function We(){return I===null?L:1}let P=t;function yt(M,B){return A.getContext(M,B)}try{let M={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in A&&A.setAttribute("data-engine",`three.js r${Aa}`),A.addEventListener("webglcontextlost",J,!1),A.addEventListener("webglcontextrestored",le,!1),A.addEventListener("webglcontextcreationerror",ce,!1),P===null){let B="webgl2";if(P=yt(B,M),P===null)throw yt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ye,Xe,_e,lA,xe,b,_,F,K,j,q,ge,oe,we,Te,Q,ue,Ee,Pe,fe,qe,Fe,cA,U;function ae(){Ye=new _x(P),Ye.init(),Fe=new $_(P,Ye),Xe=new ux(P,Ye,e,Fe),_e=new Z_(P,Ye),Xe.reverseDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),lA=new Mx(P),xe=new B_,b=new K_(P,Ye,_e,xe,Xe,Fe,lA),_=new dx(x),F=new xx(x),K=new Rm(P),cA=new lx(P,K),j=new vx(P,K,lA,cA),q=new wx(P,j,K,lA),Pe=new Sx(P,Xe,b),Q=new fx(xe),ge=new U_(x,_,F,Ye,Xe,cA,Q),oe=new ev(x,xe),we=new F_,Te=new G_(Ye),Ee=new cx(x,_,F,_e,q,u,a),ue=new q_(x,q,Xe),U=new Av(P,lA,Xe,_e),fe=new hx(P,Ye,lA),qe=new yx(P,Ye,lA),lA.programs=ge.programs,x.capabilities=Xe,x.extensions=Ye,x.properties=xe,x.renderLists=we,x.shadowMap=ue,x.state=_e,x.info=lA}ae();let V=new Xl(x,P);this.xr=V,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let M=Ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(M){M!==void 0&&(L=M,this.setSize(W,X,!1))},this.getSize=function(M){return M.set(W,X)},this.setSize=function(M,B,O=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,X=B,A.width=Math.floor(M*L),A.height=Math.floor(B*L),O===!0&&(A.style.width=M+"px",A.style.height=B+"px"),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(W*L,X*L).floor()},this.setDrawingBufferSize=function(M,B,O){W=M,X=B,L=O,A.width=Math.floor(M*O),A.height=Math.floor(B*O),this.setViewport(0,0,M,B)},this.getCurrentViewport=function(M){return M.copy(D)},this.getViewport=function(M){return M.copy(me)},this.setViewport=function(M,B,O,z){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,B,O,z),_e.viewport(D.copy(me).multiplyScalar(L).round())},this.getScissor=function(M){return M.copy(He)},this.setScissor=function(M,B,O,z){M.isVector4?He.set(M.x,M.y,M.z,M.w):He.set(M,B,O,z),_e.scissor(k.copy(He).multiplyScalar(L).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(M){_e.setScissorTest(Je=M)},this.setOpaqueSort=function(M){Y=M},this.setTransparentSort=function(M){Ae=M},this.getClearColor=function(M){return M.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,O=!0){let z=0;if(M){let N=!1;if(I!==null){let ee=I.texture.format;N=ee===xa||ee===ga||ee===ma}if(N){let ee=I.texture.type,re=ee===mt||ee===Hn||ee===ds||ee===ps||ee===da||ee===pa,he=Ee.getClearColor(),de=Ee.getClearAlpha(),De=he.r,Ce=he.g,ve=he.b;re?(m[0]=De,m[1]=Ce,m[2]=ve,m[3]=de,P.clearBufferuiv(P.COLOR,0,m)):(g[0]=De,g[1]=Ce,g[2]=ve,g[3]=de,P.clearBufferiv(P.COLOR,0,g))}else z|=P.COLOR_BUFFER_BIT}B&&(z|=P.DEPTH_BUFFER_BIT),O&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){A.removeEventListener("webglcontextlost",J,!1),A.removeEventListener("webglcontextrestored",le,!1),A.removeEventListener("webglcontextcreationerror",ce,!1),Ee.dispose(),we.dispose(),Te.dispose(),xe.dispose(),_.dispose(),F.dispose(),q.dispose(),cA.dispose(),U.dispose(),ge.dispose(),V.dispose(),V.removeEventListener("sessionstart",Vh),V.removeEventListener("sessionend",Gh),Qn.stop()};function J(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let M=lA.autoReset,B=ue.enabled,O=ue.autoUpdate,z=ue.needsUpdate,N=ue.type;ae(),lA.autoReset=M,ue.enabled=B,ue.autoUpdate=O,ue.needsUpdate=z,ue.type=N}function ce(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ne(M){let B=M.target;B.removeEventListener("dispose",Ne),vA(B)}function vA(M){qA(M),xe.remove(M)}function qA(M){let B=xe.get(M).programs;B!==void 0&&(B.forEach(function(O){ge.releaseProgram(O)}),M.isShaderMaterial&&ge.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,O,z,N,ee){B===null&&(B=EA);let re=N.isMesh&&N.matrixWorld.determinant()<0,he=$d(M,B,O,z,N);_e.setMaterial(z,re);let de=O.index,De=1;if(z.wireframe===!0){if(de=j.getWireframeAttribute(O),de===void 0)return;De=2}let Ce=O.drawRange,ve=O.attributes.position,Ze=Ce.start*De,je=(Ce.start+Ce.count)*De;ee!==null&&(Ze=Math.max(Ze,ee.start*De),je=Math.min(je,(ee.start+ee.count)*De)),de!==null?(Ze=Math.max(Ze,0),je=Math.min(je,de.count)):ve!=null&&(Ze=Math.max(Ze,0),je=Math.min(je,ve.count));let RA=je-Ze;if(RA<0||RA===1/0)return;cA.setup(N,z,he,O,de);let yA,Ke=fe;if(de!==null&&(yA=K.get(de),Ke=qe,Ke.setIndex(yA)),N.isMesh)z.wireframe===!0?(_e.setLineWidth(z.wireframeLinewidth*We()),Ke.setMode(P.LINES)):Ke.setMode(P.TRIANGLES);else if(N.isLine){let ye=z.linewidth;ye===void 0&&(ye=1),_e.setLineWidth(ye*We()),N.isLineSegments?Ke.setMode(P.LINES):N.isLineLoop?Ke.setMode(P.LINE_LOOP):Ke.setMode(P.LINE_STRIP)}else N.isPoints?Ke.setMode(P.POINTS):N.isSprite&&Ke.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ke.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))Ke.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let ye=N._multiDrawStarts,zA=N._multiDrawCounts,Qe=N._multiDrawCount,Ut=de?K.get(de).bytesPerElement:1,Ii=xe.get(z).currentProgram.getUniforms();for(let lt=0;lt<Qe;lt++)Ii.setValue(P,"_gl_DrawID",lt),Ke.render(ye[lt]/Ut,zA[lt])}else if(N.isInstancedMesh)Ke.renderInstances(Ze,RA,N.count);else if(O.isInstancedBufferGeometry){let ye=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,zA=Math.min(O.instanceCount,ye);Ke.renderInstances(Ze,RA,zA)}else Ke.render(Ze,RA)};function tA(M,B,O){M.transparent===!0&&M.side===_A&&M.forceSinglePass===!1?(M.side=GA,M.needsUpdate=!0,no(M,B,O),M.side=Ht,M.needsUpdate=!0,no(M,B,O),M.side=_A):no(M,B,O)}this.compile=function(M,B,O=null){O===null&&(O=M),d=Te.get(O),d.init(B),y.push(d),O.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),M!==O&&M.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let z=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ee=N.material;if(ee)if(Array.isArray(ee))for(let re=0;re<ee.length;re++){let he=ee[re];tA(he,O,N),z.add(he)}else tA(ee,O,N),z.add(ee)}),d=y.pop(),z},this.compileAsync=function(M,B,O=null){let z=this.compile(M,B,O);return new Promise(N=>{function ee(){if(z.forEach(function(re){xe.get(re).currentProgram.isReady()&&z.delete(re)}),z.size===0){N(M);return}setTimeout(ee,10)}Ye.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Lt=null;function an(M){Lt&&Lt(M)}function Vh(){Qn.stop()}function Gh(){Qn.start()}let Qn=new td;Qn.setAnimationLoop(an),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(M){Lt=M,V.setAnimationLoop(M),M===null?Qn.stop():Qn.start()},V.addEventListener("sessionstart",Vh),V.addEventListener("sessionend",Gh),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(B),B=V.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,B,I),d=Te.get(M,y.length),d.init(B),y.push(d),Se.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(Se),pe=this.localClippingEnabled,te=Q.init(this.clippingPlanes,pe),p=we.get(M,S.length),p.init(),S.push(p),V.enabled===!0&&V.isPresenting===!0){let ee=x.xr.getDepthSensingMesh();ee!==null&&_c(ee,B,-1/0,x.sortObjects)}_c(M,B,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Y,Ae),mA=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,mA&&Ee.addToRenderList(p,M),this.info.render.frame++,te===!0&&Q.beginShadows();let O=d.state.shadowsArray;ue.render(O,M,B),te===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=p.opaque,N=p.transmissive;if(d.setupLights(),B.isArrayCamera){let ee=B.cameras;if(N.length>0)for(let re=0,he=ee.length;re<he;re++){let de=ee[re];Xh(z,N,M,de)}mA&&Ee.render(M);for(let re=0,he=ee.length;re<he;re++){let de=ee[re];Wh(p,M,de,de.viewport)}}else N.length>0&&Xh(z,N,M,B),mA&&Ee.render(M),Wh(p,M,B);I!==null&&C===0&&(b.updateMultisampleRenderTarget(I),b.updateRenderTargetMipmap(I)),M.isScene===!0&&M.onAfterRender(x,M,B),cA.resetDefaultState(),w=-1,v=null,y.pop(),y.length>0?(d=y[y.length-1],te===!0&&Q.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function _c(M,B,O,z){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)O=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Z.intersectsSprite(M)){z&&Re.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Se);let re=q.update(M),he=M.material;he.visible&&p.push(M,re,he,O,Re.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Z.intersectsObject(M))){let re=q.update(M),he=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Re.copy(M.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Re.copy(re.boundingSphere.center)),Re.applyMatrix4(M.matrixWorld).applyMatrix4(Se)),Array.isArray(he)){let de=re.groups;for(let De=0,Ce=de.length;De<Ce;De++){let ve=de[De],Ze=he[ve.materialIndex];Ze&&Ze.visible&&p.push(M,re,Ze,O,Re.z,ve)}}else he.visible&&p.push(M,re,he,O,Re.z,null)}}let ee=M.children;for(let re=0,he=ee.length;re<he;re++)_c(ee[re],B,O,z)}function Wh(M,B,O,z){let N=M.opaque,ee=M.transmissive,re=M.transparent;d.setupLightsView(O),te===!0&&Q.setGlobalState(x.clippingPlanes,O),z&&_e.viewport(D.copy(z)),N.length>0&&to(N,B,O),ee.length>0&&to(ee,B,O),re.length>0&&to(re,B,O),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Xh(M,B,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[z.id]===void 0&&(d.state.transmissionRenderTarget[z.id]=new DA(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?WA:mt,minFilter:ot,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let ee=d.state.transmissionRenderTarget[z.id],re=z.viewport||D;ee.setSize(re.z*x.transmissionResolutionScale,re.w*x.transmissionResolutionScale);let he=x.getRenderTarget();x.setRenderTarget(ee),x.getClearColor(G),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),mA&&Ee.render(O);let de=x.toneMapping;x.toneMapping=Vt;let De=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),d.setupLightsView(z),te===!0&&Q.setGlobalState(x.clippingPlanes,z),to(M,O,z),b.updateMultisampleRenderTarget(ee),b.updateRenderTargetMipmap(ee),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let ve=0,Ze=B.length;ve<Ze;ve++){let je=B[ve],RA=je.object,yA=je.geometry,Ke=je.material,ye=je.group;if(Ke.side===_A&&RA.layers.test(z.layers)){let zA=Ke.side;Ke.side=GA,Ke.needsUpdate=!0,qh(RA,O,z,yA,Ke,ye),Ke.side=zA,Ke.needsUpdate=!0,Ce=!0}}Ce===!0&&(b.updateMultisampleRenderTarget(ee),b.updateRenderTargetMipmap(ee))}x.setRenderTarget(he),x.setClearColor(G,$),De!==void 0&&(z.viewport=De),x.toneMapping=de}function to(M,B,O){let z=B.isScene===!0?B.overrideMaterial:null;for(let N=0,ee=M.length;N<ee;N++){let re=M[N],he=re.object,de=re.geometry,De=re.group,Ce=re.material;Ce.allowOverride===!0&&z!==null&&(Ce=z),he.layers.test(O.layers)&&qh(he,B,O,de,Ce,De)}}function qh(M,B,O,z,N,ee){M.onBeforeRender(x,B,O,z,N,ee),M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(x,B,O,z,M,ee),N.transparent===!0&&N.side===_A&&N.forceSinglePass===!1?(N.side=GA,N.needsUpdate=!0,x.renderBufferDirect(O,B,z,N,M,ee),N.side=Ht,N.needsUpdate=!0,x.renderBufferDirect(O,B,z,N,M,ee),N.side=_A):x.renderBufferDirect(O,B,z,N,M,ee),M.onAfterRender(x,B,O,z,N,ee)}function no(M,B,O){B.isScene!==!0&&(B=EA);let z=xe.get(M),N=d.state.lights,ee=d.state.shadowsArray,re=N.state.version,he=ge.getParameters(M,N.state,ee,B,O),de=ge.getProgramCacheKey(he),De=z.programs;z.environment=M.isMeshStandardMaterial?B.environment:null,z.fog=B.fog,z.envMap=(M.isMeshStandardMaterial?F:_).get(M.envMap||z.environment),z.envMapRotation=z.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",Ne),De=new Map,z.programs=De);let Ce=De.get(de);if(Ce!==void 0){if(z.currentProgram===Ce&&z.lightsStateVersion===re)return Zh(M,he),Ce}else he.uniforms=ge.getUniforms(M),M.onBeforeCompile(he,x),Ce=ge.acquireProgram(he,de),De.set(de,Ce),z.uniforms=he.uniforms;let ve=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ve.clippingPlanes=Q.uniform),Zh(M,he),z.needsLights=jd(M),z.lightsStateVersion=re,z.needsLights&&(ve.ambientLightColor.value=N.state.ambient,ve.lightProbe.value=N.state.probe,ve.directionalLights.value=N.state.directional,ve.directionalLightShadows.value=N.state.directionalShadow,ve.spotLights.value=N.state.spot,ve.spotLightShadows.value=N.state.spotShadow,ve.rectAreaLights.value=N.state.rectArea,ve.ltc_1.value=N.state.rectAreaLTC1,ve.ltc_2.value=N.state.rectAreaLTC2,ve.pointLights.value=N.state.point,ve.pointLightShadows.value=N.state.pointShadow,ve.hemisphereLights.value=N.state.hemi,ve.directionalShadowMap.value=N.state.directionalShadowMap,ve.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ve.spotShadowMap.value=N.state.spotShadowMap,ve.spotLightMatrix.value=N.state.spotLightMatrix,ve.spotLightMap.value=N.state.spotLightMap,ve.pointShadowMap.value=N.state.pointShadowMap,ve.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Ce,z.uniformsList=null,Ce}function Yh(M){if(M.uniformsList===null){let B=M.currentProgram.getUniforms();M.uniformsList=ys.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function Zh(M,B){let O=xe.get(M);O.outputColorSpace=B.outputColorSpace,O.batching=B.batching,O.batchingColor=B.batchingColor,O.instancing=B.instancing,O.instancingColor=B.instancingColor,O.instancingMorph=B.instancingMorph,O.skinning=B.skinning,O.morphTargets=B.morphTargets,O.morphNormals=B.morphNormals,O.morphColors=B.morphColors,O.morphTargetsCount=B.morphTargetsCount,O.numClippingPlanes=B.numClippingPlanes,O.numIntersection=B.numClipIntersection,O.vertexAlphas=B.vertexAlphas,O.vertexTangents=B.vertexTangents,O.toneMapping=B.toneMapping}function $d(M,B,O,z,N){B.isScene!==!0&&(B=EA),b.resetTextureUnits();let ee=B.fog,re=z.isMeshStandardMaterial?B.environment:null,he=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:VA,de=(z.isMeshStandardMaterial?F:_).get(z.envMap||re),De=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ce=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ve=!!O.morphAttributes.position,Ze=!!O.morphAttributes.normal,je=!!O.morphAttributes.color,RA=Vt;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(RA=x.toneMapping);let yA=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ke=yA!==void 0?yA.length:0,ye=xe.get(z),zA=d.state.lights;if(te===!0&&(pe===!0||M!==v)){let jA=M===v&&z.id===w;Q.setState(z,M,jA)}let Qe=!1;z.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==zA.state.version||ye.outputColorSpace!==he||N.isBatchedMesh&&ye.batching===!1||!N.isBatchedMesh&&ye.batching===!0||N.isBatchedMesh&&ye.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&ye.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&ye.instancing===!1||!N.isInstancedMesh&&ye.instancing===!0||N.isSkinnedMesh&&ye.skinning===!1||!N.isSkinnedMesh&&ye.skinning===!0||N.isInstancedMesh&&ye.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ye.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ye.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ye.instancingMorph===!1&&N.morphTexture!==null||ye.envMap!==de||z.fog===!0&&ye.fog!==ee||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Q.numPlanes||ye.numIntersection!==Q.numIntersection)||ye.vertexAlphas!==De||ye.vertexTangents!==Ce||ye.morphTargets!==ve||ye.morphNormals!==Ze||ye.morphColors!==je||ye.toneMapping!==RA||ye.morphTargetsCount!==Ke)&&(Qe=!0):(Qe=!0,ye.__version=z.version);let Ut=ye.currentProgram;Qe===!0&&(Ut=no(z,B,N));let Ii=!1,lt=!1,Bs=!1,uA=Ut.getUniforms(),Mt=ye.uniforms;if(_e.useProgram(Ut.program)&&(Ii=!0,lt=!0,Bs=!0),z.id!==w&&(w=z.id,lt=!0),Ii||v!==M){_e.buffers.depth.getReversed()?(se.copy(M.projectionMatrix),wf(se),bf(se),uA.setValue(P,"projectionMatrix",se)):uA.setValue(P,"projectionMatrix",M.projectionMatrix),uA.setValue(P,"viewMatrix",M.matrixWorldInverse);let tt=uA.map.cameraPosition;tt!==void 0&&tt.setValue(P,$e.setFromMatrixPosition(M.matrixWorld)),Xe.logarithmicDepthBuffer&&uA.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&uA.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,lt=!0,Bs=!0)}if(N.isSkinnedMesh){uA.setOptional(P,N,"bindMatrix"),uA.setOptional(P,N,"bindMatrixInverse");let jA=N.skeleton;jA&&(jA.boneTexture===null&&jA.computeBoneTexture(),uA.setValue(P,"boneTexture",jA.boneTexture,b))}N.isBatchedMesh&&(uA.setOptional(P,N,"batchingTexture"),uA.setValue(P,"batchingTexture",N._matricesTexture,b),uA.setOptional(P,N,"batchingIdTexture"),uA.setValue(P,"batchingIdTexture",N._indirectTexture,b),uA.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&uA.setValue(P,"batchingColorTexture",N._colorsTexture,b));let St=O.morphAttributes;if((St.position!==void 0||St.normal!==void 0||St.color!==void 0)&&Pe.update(N,O,Ut),(lt||ye.receiveShadow!==N.receiveShadow)&&(ye.receiveShadow=N.receiveShadow,uA.setValue(P,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Mt.envMap.value=de,Mt.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&B.environment!==null&&(Mt.envMapIntensity.value=B.environmentIntensity),lt&&(uA.setValue(P,"toneMappingExposure",x.toneMappingExposure),ye.needsLights&&Jd(Mt,Bs),ee&&z.fog===!0&&oe.refreshFogUniforms(Mt,ee),oe.refreshMaterialUniforms(Mt,z,L,X,d.state.transmissionRenderTarget[M.id]),ys.upload(P,Yh(ye),Mt,b)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ys.upload(P,Yh(ye),Mt,b),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&uA.setValue(P,"center",N.center),uA.setValue(P,"modelViewMatrix",N.modelViewMatrix),uA.setValue(P,"normalMatrix",N.normalMatrix),uA.setValue(P,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let jA=z.uniformsGroups;for(let tt=0,vc=jA.length;tt<vc;tt++){let ei=jA[tt];U.update(ei,Ut),U.bind(ei,Ut)}}return Ut}function Jd(M,B){M.ambientLightColor.needsUpdate=B,M.lightProbe.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function jd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,B,O){let z=xe.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),xe.get(M.texture).__webglTexture=B,xe.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:O,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){let O=xe.get(M);O.__webglFramebuffer=B,O.__useDefaultFramebuffer=B===void 0};let Qd=P.createFramebuffer();this.setRenderTarget=function(M,B=0,O=0){I=M,T=B,C=O;let z=!0,N=null,ee=!1,re=!1;if(M){let de=xe.get(M);if(de.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(P.FRAMEBUFFER,null),z=!1;else if(de.__webglFramebuffer===void 0)b.setupRenderTarget(M);else if(de.__hasExternalTextures)b.rebindTextures(M,xe.get(M.texture).__webglTexture,xe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ve=M.depthTexture;if(de.__boundDepthTexture!==ve){if(ve!==null&&xe.has(ve)&&(M.width!==ve.image.width||M.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(M)}}let De=M.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(re=!0);let Ce=xe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ce[B])?N=Ce[B][O]:N=Ce[B],ee=!0):M.samples>0&&b.useMultisampledRTT(M)===!1?N=xe.get(M).__webglMultisampledFramebuffer:Array.isArray(Ce)?N=Ce[O]:N=Ce,D.copy(M.viewport),k.copy(M.scissor),H=M.scissorTest}else D.copy(me).multiplyScalar(L).floor(),k.copy(He).multiplyScalar(L).floor(),H=Je;if(O!==0&&(N=Qd),_e.bindFramebuffer(P.FRAMEBUFFER,N)&&z&&_e.drawBuffers(M,N),_e.viewport(D),_e.scissor(k),_e.setScissorTest(H),ee){let de=xe.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,de.__webglTexture,O)}else if(re){let de=xe.get(M.texture),De=B;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,de.__webglTexture,O,De)}else if(M!==null&&O!==0){let de=xe.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,de.__webglTexture,O)}w=-1},this.readRenderTargetPixels=function(M,B,O,z,N,ee,re){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&re!==void 0&&(he=he[re]),he){_e.bindFramebuffer(P.FRAMEBUFFER,he);try{let de=M.texture,De=de.format,Ce=de.type;if(!Xe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-z&&O>=0&&O<=M.height-N&&P.readPixels(B,O,z,N,Fe.convert(De),Fe.convert(Ce),ee)}finally{let de=I!==null?xe.get(I).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(M,B,O,z,N,ee,re){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&re!==void 0&&(he=he[re]),he)if(B>=0&&B<=M.width-z&&O>=0&&O<=M.height-N){_e.bindFramebuffer(P.FRAMEBUFFER,he);let de=M.texture,De=de.format,Ce=de.type;if(!Xe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ve),P.bufferData(P.PIXEL_PACK_BUFFER,ee.byteLength,P.STREAM_READ),P.readPixels(B,O,z,N,Fe.convert(De),Fe.convert(Ce),0);let Ze=I!==null?xe.get(I).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,Ze);let je=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Sf(P,je,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ve),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ee),P.deleteBuffer(ve),P.deleteSync(je),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,O=0){let z=Math.pow(2,-O),N=Math.floor(M.image.width*z),ee=Math.floor(M.image.height*z),re=B!==null?B.x:0,he=B!==null?B.y:0;b.setTexture2D(M,0),P.copyTexSubImage2D(P.TEXTURE_2D,O,0,0,re,he,N,ee),_e.unbindTexture()};let ep=P.createFramebuffer(),Ap=P.createFramebuffer();this.copyTextureToTexture=function(M,B,O=null,z=null,N=0,ee=null){ee===null&&(N!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let re,he,de,De,Ce,ve,Ze,je,RA,yA=M.isCompressedTexture?M.mipmaps[ee]:M.image;if(O!==null)re=O.max.x-O.min.x,he=O.max.y-O.min.y,de=O.isBox3?O.max.z-O.min.z:1,De=O.min.x,Ce=O.min.y,ve=O.isBox3?O.min.z:0;else{let St=Math.pow(2,-N);re=Math.floor(yA.width*St),he=Math.floor(yA.height*St),M.isDataArrayTexture?de=yA.depth:M.isData3DTexture?de=Math.floor(yA.depth*St):de=1,De=0,Ce=0,ve=0}z!==null?(Ze=z.x,je=z.y,RA=z.z):(Ze=0,je=0,RA=0);let Ke=Fe.convert(B.format),ye=Fe.convert(B.type),zA;B.isData3DTexture?(b.setTexture3D(B,0),zA=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(b.setTexture2DArray(B,0),zA=P.TEXTURE_2D_ARRAY):(b.setTexture2D(B,0),zA=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let Qe=P.getParameter(P.UNPACK_ROW_LENGTH),Ut=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ii=P.getParameter(P.UNPACK_SKIP_PIXELS),lt=P.getParameter(P.UNPACK_SKIP_ROWS),Bs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,yA.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yA.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,De),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ce),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ve);let uA=M.isDataArrayTexture||M.isData3DTexture,Mt=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){let St=xe.get(M),jA=xe.get(B),tt=xe.get(St.__renderTarget),vc=xe.get(jA.__renderTarget);_e.bindFramebuffer(P.READ_FRAMEBUFFER,tt.__webglFramebuffer),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,vc.__webglFramebuffer);for(let ei=0;ei<de;ei++)uA&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(M).__webglTexture,N,ve+ei),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(B).__webglTexture,ee,RA+ei)),P.blitFramebuffer(De,Ce,re,he,Ze,je,re,he,P.DEPTH_BUFFER_BIT,P.NEAREST);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||M.isRenderTargetTexture||xe.has(M)){let St=xe.get(M),jA=xe.get(B);_e.bindFramebuffer(P.READ_FRAMEBUFFER,ep),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ap);for(let tt=0;tt<de;tt++)uA?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.__webglTexture,N,ve+tt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,St.__webglTexture,N),Mt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,jA.__webglTexture,ee,RA+tt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,jA.__webglTexture,ee),N!==0?P.blitFramebuffer(De,Ce,re,he,Ze,je,re,he,P.COLOR_BUFFER_BIT,P.NEAREST):Mt?P.copyTexSubImage3D(zA,ee,Ze,je,RA+tt,De,Ce,re,he):P.copyTexSubImage2D(zA,ee,Ze,je,De,Ce,re,he);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Mt?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(zA,ee,Ze,je,RA,re,he,de,Ke,ye,yA.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(zA,ee,Ze,je,RA,re,he,de,Ke,yA.data):P.texSubImage3D(zA,ee,Ze,je,RA,re,he,de,Ke,ye,yA):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ee,Ze,je,re,he,Ke,ye,yA.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ee,Ze,je,yA.width,yA.height,Ke,yA.data):P.texSubImage2D(P.TEXTURE_2D,ee,Ze,je,re,he,Ke,ye,yA);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ut),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ii),P.pixelStorei(P.UNPACK_SKIP_ROWS,lt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Bs),ee===0&&B.generateMipmaps&&P.generateMipmap(zA),_e.unbindTexture()},this.copyTextureToTexture3D=function(M,B,O=null,z=null,N=0){return Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,B,O,z,N)},this.initRenderTarget=function(M){xe.get(M).__webglFramebuffer===void 0&&b.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),_e.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,_e.reset(),cA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let A=this.getContext();A.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(e),A.unpackColorSpace=Ge._getUnpackColorSpace()}};var sn={x:-6.1,y:-9.6,cell:.025,w:400,h:1148,radius:.154,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////4AAAAAAAAAAAAAPgAAAAAAAA/+AAAAAAAAAAAAAAAAAAAAD////////////////////gAAAAAAAAAAAAAfgAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAP///////////////////+AAAAAAAAAAAAAB/wAAAAAAAP/AAAAAAAAAAAAAAAAAAAAA/////////////////4H/4AAAAAAAAAAAAAH/AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAD////////////////+AH/gAAAAAAAAAAAAAf8AAAAAAAB/wAAAAAAAAAAAAAAAAAAAAP////////////////wAP+AAAAAAAAAAAAAB/wAAAAAAAH/AAAAAAAAAAAAAAAAAAAAA/////////////////AAP4AAAAAAAAAAAAAH/AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAD////////////////4AAfgAAAAAAAAAAAAA/8AAAAAAAB/4AAAAAAAAAAAAAAAAAAAAP////////////////gAAeAAAAAAAAAAAAAD/wAAAAAAAH/gAAAAAAAAAAAAAAAAAAAA////////////////8AAA4AAAAAAAAAAAAAf/AAAAAAAAf/AAAAAAAAAAAAAAAAAAAAD////////////////wAABgAAAAAAAAAAAAH/8AAAAAAAB//AAAAAAAAAAAAAAAAAAAAP///////////////+AAAAAAAAAAAAACAAD//wAAAAAAAH//gAAAAAAAAAAAAAAAAAAA////////////////wAAAAAAAAAAAAAMAAf//AAAAAAAAf/+AAAAAAAAAAAAAAAAAAAD///////////////+AAAAAAAAAAAAAA4AD//8AAAAAAAB//8AAAAAAAAAAAAAAAAAAAP///////////////4AAAAAAAAAAAAAD4A///wAAAAAAAP//wAAAAAAAAAAAAAAAAAAA////////////////AAAAAAAAAAAAAAP////+AAAAAAAA///AAAAAAAAAAAAAAAAAAAD///////////////4AAAAAAAAAAAAAA/////4AAAAAAAD//8AAAAAAAAAAAAAAAAAAAP///////////////gAAAAAAAAAAAAAD/////gAAAAAAAP//wAAAAAAAAAAAAAAAAAAA///////////////8AAAAAAAAAAAAAAP////+AAAAAAAA///AAAAAAAAAAAAAAAAAAAD///////////////gAAAAAAAAAAAAAA/////4AAAAAAAD//8AAAAAAAAAAAAAAAAAAAP//////////////+AAAAAAAAAAAAAAD/////gAAAAAAAP//wAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP////+AAAAAAAB///gAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAA//4AAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////gAAAAAAAAAAAAAA/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////+AAAABAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////8AAAAGAAAAAAAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////4AAAA+AAAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////wAAAH/////gAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////wAAA/////+AAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////gAAD/////4AAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////gAAf/////gAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////AAD//////AAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////AAf/////8AAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////+AD//////4AAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////+A///////4AAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////wAAA/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////////AAAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////8AAAf/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////wAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////////AAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////8AAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////4AAAAAAAf/////wAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////+AAAAAAAAD////8AAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAAAAAAAD////AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////wAAAAAAAAAAAAAAH///4AAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAAAAAf///gAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////+AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///gAAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP//+AAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAB///4AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAH///gAAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAf//+AAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAB///4AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAP///wAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////4AAAAAAAAAAAAAAAA////AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAH///+AAAH//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////gAAAAAAAAAAAAAAAA////+AAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAPwP/////gD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAA////////g/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///+AAAAAAAAAAAAAAD//////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAP/////////////+AAAAAAB///wAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAA//////////////4AAAAAAH///AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD//////////////gAAAAAAf//4AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////8AAAAAAD+AAAAAAB///gAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA//////AAAAAAAD4AAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////4AAAAAAAHgAAAAAAf//4AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////gAAAAAAAeAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//gAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD///+AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//gAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAAAAAA/8AAAMAAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAD/AAAAAAAAAAAABgAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAIAAAAAAAAAAAAAGAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAD///+AAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAP////gAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAB/////4AAAAAAAAAAAAAAAAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAH/////+AAAAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAB///////wAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAH///////AAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAB///////wAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAH///////AAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAD///////wAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAP///////AAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAB///////4AAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAf///////gAAAAAAAAAAAAAAAAAAP///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA///8AAAAAAAfgAAAAAAAAAAAAAAAAAAAAP/////////////4AAAAAAAAAAAAAAAAAAD///wAAAAAH/+AAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA///8AAAAAB//gAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAD///wAAAAAH/+AAAAAAAAAAAAAAAAAAAAA//////////////AAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD/////////////8AAAAAAAAAAAAAAAAAAA///8AAAAAB//gAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAD///4AAAAAD/+AAAAAAAAAAAAAAAAAAAAA//////////////AAAAAAAAAAAAAAAAAAAP///gAAAAAP/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA////AAAAAA//gAAAAAAAAAAAAAAAAAAAAP/////////////4AAAAAAAAAAAAAAAAAAD///8AAAAAD/+AAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAAAAP///4AAAAAP/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA////AAAAAB//gAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAD///8AAAAAH/+AAAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAAAAAP///gAAAAAP/4AAAAAAAAAAAAAAAAAAAAD///////////AAAAAAAAAAAAAAAAAAAAAA///+AAAAAA//gAAAAAAAAAAAAAAAAAAAAP//////////4AAAAAAAAAAAAAAAAAAAAAD///wAAAAAD/+AAAAAAAAAAAAAAAAAAAAA///////////gAAAAAAAAAAAAAAAAAAAAAP///AAAAAAP/4AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAA//gAAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAD/+AAAAAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAA//wAAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAD//AAAAAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAAP/+AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///+AAAAAA//+AAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///4AAAAAD/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAAP/////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA////AAAAAB/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///+AAAAAH/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA////AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///4AAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///gAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAD/////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///+AAAAAAD////8AAAAAAAAAAAAAAAAAf//////////wAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAH////wAAAAAAAAAAAAAAAAB///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAP////AAAAAAAAAAAAAAAAAP//////////8AAAAAAAAAAAAAAAAAAAAAA////gAAAAAA////+AAAAAAAAAAAAAAAAA///////////wAAAAAAAAAAAAAAAAAAAAAD////AAAAAAB////4AAAAAAAAAAAAAAAAD///////////AAAAAAAAAAAAAAAAAAAAAAP////AAAAAAH////wAAAAAAAAAAAAAAAAP//////////8AAAAAAAAAAAAAAAAAAAAAA/////AAAAAAf////wAAAAAAAAAAAAAAAA//////////wAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAB///////gAAAAAAAAAAAAAD/////////8AAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAD//////+AAAAAAAAAAAAAAP/////////gAAAAAAAAAAAAAAAAAAAAAAA/////8AAAAAH//////4AAAAAAAAAAAAAA/////////+AAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAAf//////wAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAA///////AAAAAAAAAAAAAAP/////////AAAAAAAAAAAAAAAAAAAAAAAA/////8AAAAAD//////+AAAAAAAAAAAAAB/////////8AAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAAP//////+AAAAAAAAAAAAAH/////////wAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAA////////8AAAAwAAAAAAA//////////AAAAAAAAAAAAAAAAAAAAAAAA/////+AAAAAD////////8AAAPwAAAAAAP/////////8AAAAAAAAAAAAAAAAAAAAAAAD/////4AAAAAP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAA///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAD//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAA//////////////////AAAP/////////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAH////////////////wAAAAAP///////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAf///////////////8AAAAAAP///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAD/g/+D/////g/+D//gAAAAAAf///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAP4A/gD////4A/gD/8AAAAAAA///////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////8AAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////+AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////4AAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////+AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////4AAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////8AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////wAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////gAAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////4AAAAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////+AAAAAAAAAAAAAAAAAAAAAAAAH/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////4AAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAB/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAH/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAAAf///8AAAAAAAAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAIAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAABgAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAOAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAAYAB4AAAAAAAAAAAAAAAAAAAAAf///////gAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AABwAfgAAAAAAAAAAAAAAAAAAAAB///////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAHwf+AAAAAAAAAAAAAAAAAAAAAP///////4AAAAAAAAAAAAAAAAAAAAAAAAAAB//+AAAf//4AAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAH//4AAB///gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAP//+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA///AAA///4AAAAAAAAAAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAH///gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AB///+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAA/gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////wAAAAAAH+AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////AAAAAAAf4AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////+AAAAAAD/gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////+AAAAAA/+AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////4AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////8AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////4AAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////wAAAAADAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////wAAAAA8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAB///4AH///////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAH///////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAH////////////////8AAB//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAB////////////////wAAH//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAB///////////////+AAAP/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAAD///////////////4AAA//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAf/+AAAAAAP///////////////gAAD//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAf//////////////+AAAP/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAAB///////////////4AAA//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA//+AAAAAAH///////////////gAAD//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//4AAAAAAP//////////////+AAAP//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAf//////////////8AAB//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAA///////////////wAAH//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAD///////////////gAA///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAH///////////////gAP/////////////AAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf//////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB///////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB///////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH///////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////4AD/////////////+AAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAH//////////4AAAAAAD/////////////4AAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAf/////////+AAAAAAAH/////////////gAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAB//////////wAAAAAAAf////////////+AAAAAAAAAAAAAAAAAAAAAAAH///AAAAAAAH/////////+AAAAAAAA/////////////4AAAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAf/////////4AAAAAAAD/////////////gAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAB//////////AAAAAAAAP////////////+AAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAH/////////8AAAAAAAA/////gAPAAAAB4AAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAf/////////wAAAAAAAD////4AAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB//////////AAAAAAAAH///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH/////////8AAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf/////////wAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB//////////AAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH/////////4AAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf/////////gAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAB/////////+AAAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAH/////////4AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAf/////////gAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAB/////////+AAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///AAAAAAAH/////////4AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAf/////////gAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAABgf///gAAAAAAB/////////+AAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAH/////////8AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAf//////4AAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAB//////+AAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAH/////AAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/BB/4AAAAAAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////4AAf///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////AAP///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////8AA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////8AAAH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////wAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAYAAB/////AAAAf//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///gAAH////8AAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAf////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///4AAB/////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAH////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////AAA/////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///8AAD/////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////4AAf////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////4AH/////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAAH//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAB////gfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAA///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////8AAD//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAP//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////AAA//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////8AAD/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/4AAAAH//////////////wAAP/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAf//////////////AAA/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAB//////////////8AAD/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//4AAAAH//////////////wAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAf//////////////AAA/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAD//////////////8AAB/////gAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAP/////wAAAAP//////4AH/////wAAD////+AAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAA//////AAAAA//////+AAH/////AAAP////4AAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAD/////8AAAAD//////wAAP////8AAAf////wAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAH/////wAAAAP//////AAA/////wAAB/////AAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAf/////AAAAB//////4AAB/////AAAD////+AAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAB/////8AAAAH//////gAAH////8AAAP////+AAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAH/////4AAAAf/////+AAAf////wAAA//////AAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAf/////gAAAB//////4AAB/////AAAB/////4AAAAAAAAAAAAAAAAAAAAAAGAAAAAAAB//////AAAAP//////gAAH////8AAAHgf///gAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAH//////AAAA//////+AAAf////wAAAYAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////8AAH//////4AAB/////AAABAA///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////AA///////wAAP////8AAAAAD///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////4P///////AAA/////wAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////8AAD/////AAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////wAAP////8AAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////AAA/////wAAAAAAH//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////8AAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////wAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////AAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////wAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////+AAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////4AAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////8AAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////wAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////wAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////AAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAB/////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAf/////////////////wAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAD//////////////////AAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAA//////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAP//////////////////wAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAB///////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAf//////////////////8AAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAD///////////////////wAAAAAA/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AA////////////////////AAAAAAD///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AH///////////////////8AAAAAAP///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wB////////////////////wAAAAAA/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAD/wf//////wAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8AAAAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////gAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////8AAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////wAAAAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAABwAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAHAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAMAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAwAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAADAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAMAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAwAAP/////gAf+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAHAAA/////4AAf4AAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAcAAD/////AAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAH////////gAAAAAAAAAAAAAAAABwAAP////8AAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAf///////+AAAAAAAAAAAAAAAAAHAAA/////gAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAcAAD////+AAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAABwAAP////4AAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAHAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAcAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAABAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////+AAAAAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////4AAAAAAAAAAAAAAAAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////8AAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///4AAAHAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAA/+D/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAD/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAB///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAD/////////AAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////gAAAf////////8AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////8AAD////8AAAD/////////wAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////wAAP////wAAAf/////////AAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////AAAD/////////8AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////8AAD////8AAAP/////////wAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////wAAP////wAAB//////////AAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////AAAH/////////8AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////8AAD////8AAAf/////////wAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////wAAB//////////AAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////+AAAf////gAAP/////////+AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////4AAB////+AAA//////////4AAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////8AAH//////////wAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////+AAAf////8AB///////////gAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////4AAB///////////////////AAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH//////////////////+AAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA///////////////////8AAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////8AAD///////////////////8AAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP////4AAf//////////////////+AAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA/////4AH///////////////////gAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD//////////////////////////8AAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP//////////////////////////AAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA//////////////////////////wAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP///////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/////////////8AP///////+AAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP/////////////AAP///////wAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////wAAf//////+AAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////////////+AAA///////wAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////4AAD//////+AAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////AAAH//////4AAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////////////8AAAf//////AAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////wAAB//////4AAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////4AH/////AAAH//////gAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////+AAH////8AAAf/////8AAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////wAAP////wAAB//////wAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////AAAH/////+AAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/AAAAAAB////+AAA//////4AAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAPwAAAAAAH////4AAD//////AAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAB+AAAAAAAf////gAAP/////4AAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAH4AAAAAAB////+AAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAD/4AAAAAAAAAAAAAAA/AAAAAAAH////4AAB/+AD/8AAAAAAAAAAAAAAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAH8AAAAAAAf////gAAHwAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAAAAAAAAAAAAB/wAAAAAAB////+AAAYAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAD//ADgAAAAAAB//////AAAAAAAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP/////8AAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAA//////wAAAAAAB////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAD//////AAAAAAAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAH/////8AAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAAf/////wAAAAAAB////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAB//////AAAAAAAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAH/////8AAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAAf/////wAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////AAAAAAAB//////AAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///8AAAAAAAH/////8AAAAAAAf////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAA////+AAAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////AAAAAAAD////gAAAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP///8AAAAAAAAAf////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///4AAAAAAA////gAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAD///+AAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///+AAAAAAAP///wAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///4AAAAAAA////AAAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAH///8AAAAAAAAAH///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////AAAAAAAf///wAAAAAAAAAP///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///+AAAAAAD////AAAAAAAAAAf//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///+AAAAAA////8AAAAAAAAAB///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////B/////wAAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////AAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////8AAAAAAAAAB///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////wAAAAAAAAAH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////AAAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////+AAAAAAAAAH///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAP///////////////4AAAAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwD////////////////wAAAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////wAAAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////////8AAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////wAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4DAMAwDgGAcB////////AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAB///////8AAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAB///////wAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAD///////AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAH//////8AAAAAAA////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAf//////wAAAAAAD////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAA///////AAAAAAAP////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAD//////8AAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAP//////4AAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAA///////gAAAAAAP/////8AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAD///////AAAAAAAf///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAP///////AAAAAAA///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAA///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAB///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAH//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////AAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////wAAAAAAAAAAAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////gAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////4AAAAAAAAAAAAAD///Af//+AB//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////AAAAAAAAAAAAAAP////////gf/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////8AAAAAAAAAAAAAA////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////gAAAAAAAAAAAAAD////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAAAAP///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAAA////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////gAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////+AAAAAAAAAAAAAAD////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOA////4AAAAAAAAAAAAAAP////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///wAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///4AAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////8AAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////wAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////AAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAB/AAAAAAAAA8AEAA/////8AAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAH/A//////wP///wP/////8AAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAf////////////////////8AAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAB/////////////////////8AAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAH//////////////////////+AAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////AAAAAAAAAAD///B////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////gAAAAAAAAAAHwAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////gAAAAAAAAAAEAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////AAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////wA//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///8AA//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAB/////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///8AAB/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///gAAD/////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///+AAAP////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///wAAAf////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///AAAB/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAH////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAf////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/+AAAB/////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4AAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgf//8B///wP//+B//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////8AAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////8AAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////+Af//////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////AAAAAf/8EAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////+AAAAH///8AQAAAAAAAAAAAAAAAAAAAB///////////////////////////////////8AAAAf/////AAAAAAAAAAAAAAAAAAAAH///////////////////////////////////wAAAA/////8AAAAAAAAAAAAAAAAAAAAf////////////////////////////////AD/gAAAB/////wAAAAAAAAAAAAAAAAAAAB////////////////////////////////wAD/AAAAD/////AAAAAAAAAAAAAAAAAAAAH///////////////////////////////+AAH+AAAAH////8AAAAAAAAAAAAAAAAAAAAf///////////////////////////////AAAP8AAAAP////wAAAAAAAAAAAAAAAAAAAB///////////////////////////////gAAAP4AAAAf////AAAAAAAAAAAAAAAAAAAAH//////////////////////////////4AAAAfwAAAAf///8AAAAAAAAAAAAAAAAAAAAf/////////////////////////////+AAAAB/gAAAAf///wAAAAAAAAAAAAAAAAAAAB//////////////////////////////wAAAAD/AAAAA////gAAAAAAAAAAAAAAAAAAAH//////////////////////////////AAAAAH/AAAAB///+AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAf/wAAAD///8AAAAAAAAAAAAAAAAAAAB//////////////////////////////gAAAAA//gAAAH///wAAAAAAAAAAAAAAAAAAAH/////////////////////////////+AAAAAD//gAAAH///AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAP//AAAAH//8AAAAAAAAAAAAAAAAAAAB//////////////////////////////gAAAAA//8AAAAP//wAAAAAAAAAAAAAAAAAAAH/////////////////////////////+AAAAAD//4AAAAf//AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAP//gAAAB//8AAAAAAAAAAAAAAAAAAAB//////////////////////////////wAAAAA///AAAAD//wAAAAAAAAAAAAAAAAAAAH//////////////////////////////AAAAAD//+AAAAH//AAAAAAAAAAAAAAAAAAAAf/////////////////////////////8AAAAAP//+AAAAf/+AAAAAAAAAAAAAAAAAAAB//////////////////////////////4AAAAA////AAAA//4AAAAAAAAAAAAAAAAAAAH//////////////////////////////gAAAAD///+AAAD//wAAAAAAAAAAAAAAAAAAAf//////////////////////////////AAAAAP///+AAAH//AAAAAAAAAAAAAAAAAAAB//////////////////////////////8AAAAA////8AAAP/+AAAAAAAAAAAAAAAAAAAH//////////////////////////////wAAAAD////4AAAf/8AAAAAAAAAAAAAAAAAAAf//////////////////////////////gAAAAP////wAAA//8AAAAAAAAAAAAAAAAAAAAf////////////////////////////+AAAAB/////gAAB//8AAAAAAAAAAAAAAAAAAAAf////////////////////////////4AAAAH/////AAAD//4AAAAAAAAAAAAAAAAAAAA/////////////////////////////wAAAA/////+AAAH//AAAAAAAAAAAAAAAAAAAAB/////////////////////////////AAAAP/////8AAAP/4AAAAAAAAAAAAAAAAAAAAH////////////////////////////8AAAD//////4AAA//gAAAAAAAAAAAAAAAAAAAAP////////////////////////////4AAA///////4AAB/8AAAAAAAAAAAAAAAAAAAAAf////////////////////////////gAA////////wAAH/wAAAAAAAAAAAAAAAAAAAAA/////////////////////////////AAf////////wAAf+AAAAAAAAAAAAAAAAAAAAAB/////////////////////////////AP/////////gAB/4AAAAAAAAAAAAAAAAAAAAAD////////////////////////////////////////AAH/gAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////+AA/+AAAAAAAAAAAAAAAAAAAAAAf///////////////////////////////////////+AD/4AAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////8Af/gAAAAAAAAAAAAAAAAAAAAAB////////////////////////////////////////8H/+AAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAA///////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////8A////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////AA///////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA///////////////////4AB///////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////gAAf//////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////8AAAf/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAB///////////////////wAAAP//wP/////////////gAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////AAAAP/8AP///////8D///+AAAAAAAAAAAAAAAAAAAAAAAAD///////////////////4AAAAf/gAf///////AD///4AAAAAAAAAAAAAAAAAAAAAAAD////////////////////gAAAA/4AB///////4AD///gAAAAAAAAAAAAAAAAAAAAAAB////////////////////+AAAAD/AAD///////gAH//+AAAAAAAAAAAAAAAAAAAAAAAP////////////////////wAAAAH8AAH//////8AAP//4AAAAAAAAAAAAAAAAAAAAAAB/////////////////////AAAAAfgAAP//////wAAf//gAAAAAAAAAAAAAAAAAAAAAAP////////////////////4AAAAB+AAA///////AAB//+AAAAAAAAAAAAAAAAAAAAAAD/////////////////////gAAAAHgAAB////AB8AAD//8AAAAAAAAAAAAAAAAAAAAAAf////////////////////+AAAAAYAAAH///wABwAAD//wAAAAAAAAAAAAAAAAAAAAAD/////////////////////4AAAAAAAAAf//+AADAAAH/wAAAAAAAAAAAAAAAAAAAAAAf/////////////////////gAAAAAAAAA///wAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAH//////////////////////AAAAAAAAAD//+AAAAAAAeAAAAAAAAAAAAAAAAAAAAAAA//////////////////////8AAAAAAAAAP//wAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAH//////////////////////4AAAAAAAAA///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////wAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////gAAAAAAAAH//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////+AAAAAAAAAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////4AAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////gAAAAAAAAH//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////////+AAAAAAAAAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////4AAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////wAAAAAAAAP//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////AAAAAAAAA//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////+AAAAEAAAH//4AAAAAAAAAAAAEAAAAAAAAAAAAAAAAf////////////////////////+AAAAYAAAf//wAAAAAAAAAAAAQAAAAAAAAAAAAAAAB//////////////////////////gAADgAAD///AAAAAAAAAAAADAAAAAAAAAAAAAAAAAH/////////////////////////AAAOAAAP//+AAAAAAAAAAAA8AAAAAAAAAAAAAAAAAH////////////////////////8AAB4AAB///8AAAAAAAAAAA/wAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA//wA////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAAD//wP////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAB////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAD////////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAH/////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAH/////////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAA//////////////AAAP///////////4D//////////8AAAAAAAAAAAAAAAAAAAAAAAAH/////////////8AAA///////////+AD//////////wAAAAAAAAAAAAAAAAAAAAAAAA//////////////wAAD///////////wAH//////////AAAAAAAAAAAAAAAAAAAAAAAAH//////////////AAAP//////////8AAP/////////8AAAAAAAAAAAAAAAAAAAAAAAA//////////////8AAA///////////gAAf/////////wAAAAAAAAAAAAAAAAAAAAAAAP//////////////wAAD//////////+AAA//////////AAAAAAAAAAAAAAAAAAAAAAAB///////////////AAAP//////////wAAD/////////8AAAAAAAAAAAAAAAAAAAAAAAH//////////////8AAA///////////AAAH/////////wAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAD//////////8AAAP/////////AAAAAAAAAAAAAAAAAAAAAAAP///////////////AAAP//////////wAAAf////////8AAAAAAAAAAAAAAAAAAAAAAB///////////////8AAA///////////AAAB/////////wAAAAAAAAAAAAAAAAAAAAAAH///////////////wAAD//////////+AAAD/////////AAAAAAAAAAAAAAAAAAAAAAA////////////////AAAP//////////4AAAP////////8AAAAAAAAAAAAAAAAAAAAAAP///////////////8AAA///////////gAAA/////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////+AAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////4AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////wAAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////AAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////8AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////wAAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////gAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////+AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////4AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////wAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////+AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////4AAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////wAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////+AAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////4AAP////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////wAA/////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD////////////AAH/////4H//AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////+AB/////+AH/8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////+Af/////wAP/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////////////+AAf/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////////////wAA/8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////////////+AAD/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////////////gAAH/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////////////8AAAf8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////////////gAAA/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////8AAAD/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////////////gAAAP8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////+AAAA/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////wAAAD/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////+AAAAP+AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////wAAAB/4AAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////AAAAH/wAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////4AAAA//wAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////AAAAD//+AAAAAAAAAAAAAAAAAAAB/////////////////wAAD/////////////////8AAAAf//4AAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////gAAAB///gAAAAAAAAAAAAAAAAAAAf////////////////8AAA/////////////////+AAAAH//+AAAAAAAAAAAAAAAAAAAB/////////////////wAAH/////////////////4AAAA///4AAAAAAAAAAAAAAAAAAAH/////////////////AAAf/////////////////gAAAD///gAAAAAAAAAAAAAAAAAAAf////////////////+AAD/////////////////+AAAAf//+AAAAAAAAAAAAAAAAAAAB/////////////////4AAP/////////////////4AAAD///4AAAAAAAAAAAAAAAAAAAH/////////////////wAB//////////////////wAAAf///gAAAAAAAAAAAAAAAAAAAf/////////////////wAf//////////////////AAAD///+AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////+AAA////4AAAAAAAAAAAAAAAAAAAH//////////////////////////////////////4AAP////AAAAAAAAAAAAAAAAAAAAf//////////////////////////////////////wAD////8AAAAAAAAAAAAAAAAAAAB///////////////////////////////////////wA/////wAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////wP/////AAAAAAAAAAAAAAAAAAAAf/////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf/////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf//////4A/////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////4AAf////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH/////+AAAf////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf/////gAAAf///////////////////////////////////8AAAAAAAAAAAAAAAAAAAB/////4AAAA////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH/////AAAAB////////////////////////////////////gAAAAAAAAAAAAAAAAAAAfgf//8AAAAD///////////////////////////////////+AAAAAAAAAAAAAAAAAAAB4Af//gAAAAP///////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAA//+AAAAAf///////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAD//4AAAAB///////wAf//////////////////////////4AAAAAAAAAAAAAAAAAAAAAH//AAAAAD//////8AAf///////////////////////////AAAAAAAAAAAAAAAAAAAAAf/8AAAAAP//////gAA///////////////////////////+AEAAAAAAAAAAAAAAAAAAB//gAAAAAf/////+AAD///////////////////////////+AQAAAAAAAAAAAAAAAAAAH/+AAAAAB//////wAAH//////////////////////////wAAAAAAAAAAAAAAAAAAAAAf/4AAAAAH//////AAAf/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAf/gAAAAAf/////8AAA//////////////////////////AAAAAAAAAAAAAAAAAAAAAAAf+AAAAAB//////wAAD/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAf4AAAAAH//////AAAP/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAf/////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAD//////AAAP////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAP/////8AAA/////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAA//////wAAD/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAD//////AAAP////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAP/////8AAA/////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAD//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAP/////8AAA/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAP+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAA/4AAAAAD//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAP/////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAf+AAAAAB//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAH//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAP/wAAAAA//////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAD//AAAAAP//+A//wAAD/+Af/////////////////////gAAAAAAAAAAAAAAAAAAAAAA//+AA//////gA//AAAP/gAf/////////////////////AAAAAAAAAAAAAAAAAAAAAAP//+B//////8AB/8AAA/8AAf////////////////////8AAAAAAAAAAAAAAAAAAAAAB///////////wAA/wAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAP//////////+AAA/AAAAAAAD/////////////////////AAAAAAAAAAAAAAAAAAAAAB///////////4AAA8AAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAAAP///////////gAAAwAAAAAAAf////////////////////gAAAAAAAAAAAAAAAAAAAGD///////////+AAABAAAAAAAB////////////////////+AAAAAAAAAAAAAAAAAAAAf////////////wAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAB/////////////AAAAAAAAAAAAf////////////////////gAAAAAAAAAAAAAAAAAAAH////////////4AAAAAAAAAAAB////////////////////+AAAAAAAAAAAAAAAAAAAAf////////////gAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAAAAf////////////////////wAAAAAAAAAAAAAAAAAAAH////////////wAAAAAAAAAAAB/////////////////////AAAAAAAAAAAAAAAAAAAAeA///////////AAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAABgA//////////4AAAAAAAAAAAA/////////////////////gAAAAAAAAAAAAAAAAAAAEAB//////////gAAAAAAAAAAAD////////////////////+AAAAAAAAAAAAAAAAAAAAQAH/////////8AAAAAAAAAAAAP////////////////////4AAAAAAAAAAAAAAAAAAAAAAP/////////wAAAAAAAAAAAA/////////////////////gAAAAAAAAAAAAAAAAAAAAAAf////////+AAAAAAAAAAAAD////////////////////+AAAAAAAAAAAAAAAAAAAAAAAf////////4AAAAAAAAAAAAP////////////////////8AAAAAAAAAAAAAAAAAAAAAAA/////////AAAAAAAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAAB////////4AAAAAAAAAAAAH/////////////////////gAAAAAAAAAAAAAAAAAAAAAAD////////AAAAAAAAAAAAAf////////////////////8AAAAAAAAAAAAAAAAAAAAAAAH///////8AAAAAAAAAAAAB/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAAAAAAAH////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAf////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAf//////4AAAAAAAAAAAAB/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAH////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAD/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAB//////wAAAAAAAAAAAAP////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAH//////AAAAAAAAAAAAA/////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAAD/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAAAAAP/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAD///////AAAAAAAAAAAAwP////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAQAAAAAAAAP////////////////////gAAAAAAAAAAAAAAAAAAAAAAAA////////gAAHAAAAAAAAAf////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD////////gAA8AAAAAAAAB/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAf////////gAPwAAAAAAAAD////////////////////8AAAAAAAAAAAAAAAAAAAAAAAB////////////AAAAAAAAAP////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAAAAAAAA/////////////////////AAAAAAAAAAAAAAAAAAAAAAAD////////////wAAAAAAAAB////////////////////8AAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAAAAAAH////////////////////wAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAf////////////////////AAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="};var Gt=[["Three-bed room",-.04,7.31,1.19,9.41,-.26,[[-.62,6.96,3.1,10.18]]],["Hallway",.01,.58,0,5.2,-.11,[[-.62,0,.62,6.96]]],["Entrance hall",-.25,-.87,1.82,-1.15,-.12,[[-.62,-2.54,1.86,0]]],["Living room",.57,-2.97,.82,-7.4,-.19,[[-3.98,-6.48,2.68,-2.54],[-.87,-8.16,2.68,-6.48]]],["Computer room",-.977,2.383,-3.86,3.104,-.21,[[-5.15,1.34,-.62,4.79]]],["Mint room",-1.017,5.991,-3.487,7.019,-.21,[[-4.95,4.79,-.62,8.52]]],["Pink bathroom",.93,5.72,2.86,5.76,-.35,[[.62,4.54,3.24,6.96]]],["Utility room",.05,3.56,1.81,3.64,-.28,[[.62,3.04,1.945,4.54]]],["Washroom",.853,1.124,1.82,1.145,-.48,[[.62,.36,2.14,1.86]]],["Drying area",-1.661,9.527,-2.441,8.911,-.17,[[-4.95,8.52,-.62,9.91]]],["Terrace",-3.2,10.45,-2.6,16.5,-.12,[[-4.95,9.91,-1.81,17.98],[-1.81,9.91,-.62,10.18]]],["Storage",-1.42,15.55,2.53,15.54,-.2,[[-1.81,13.36,3.1,17.98]]],["Small WC",1.295,2.19,1.291,2.976,-1.03,[[.62,1.86,2.14,3.04]]],["Dining area",-2.853,-3.607,-2.15,-5.97,-.31,[[-3.98,-6.48,-1.25,-2.54]]],["Computer desk",-3.223,3.126,-4.112,1.664,-.36,null],["Kitchen",-1.02,-.695,-3.58,-.146,-.206,[[-3.98,-2.54,-.62,1.34]]],["Enclosed balcony",-4.573,-1.847,-4.731,.941,-.179,[[-5.37,-2.54,-3.98,1.34]]],["Outer balcony",-4.75,-2.95,-4.8,-8.5,-.16,[[-5.37,-6.48,-3.98,-2.54]]],["Balcony corner",-5,-7.76,-1.75,-6.86,-.14,[[-5.37,-8.16,-.87,-6.48]]],["Refrigerator",-1.799,-.095,-2.139,-2.229,-.226,null],["Sink and cooker",-2.105,-1.172,-2.03,1.31,-.187,null],["Plant terrace",-2.246,11.74,2.24,11.74,-.13,[[-1.81,10.18,3.1,13.36]]]],tv=[0,1,2,18,17,13,3,4,5,6,7,8,9,11,21,10,12,15,16];function Yl(n,e){for(let A of tv)for(let[t,i,s,r]of Gt[A][6])if(n>=t&&n<=s&&e>=i&&e<=r)return A;return 1}var gt=[["Living doors",1.423,-2.54,-.67,0,89,!0],["Living doors",.057,-2.54,.67,0,-89,!1],["Hall door",-.433,0,.87,0,90,!0],["Washbasin",.62,.617,0,.786,-89,!0],["Tiled WC",.892,1.86,.718,0,88,!0],["Utility",.541,3.162,0,.796,157,!0],["Pink bath",.699,5.182,0,.796,-93,!0],["Computer bedroom",-.62,1.752,0,.816,89,!0],["Mint bedroom",-.62,5.352,0,.816,88,!0],["End bedroom",-.468,6.96,.796,0,88,!0],["Drying area access",-1.507,8.52,-.846,0,84,!0],["Terrace access",-1.187,9.91,-.806,0,94,!1],["Storage access",-1.81,16.073,0,-.806,89,!1],["Kitchen balcony",-3.98,-1.977,0,.844,-93,!0],["Outside balcony",-5.118,-2.54,.824,0,-90,!1],["Living balcony",-1.961,-6.48,.864,0,88,!1],["Laundry shutter",-2.353,8.632,.846,0,87,!0]].map(([n,e,A,t,i,s,r])=>({label:n,x:e,y:A,dx:t,dy:i,angle:s*Math.PI/180,init:+r,on:r,t:+r})),nv=Uint8Array.from(atob(sn.bits),n=>n.charCodeAt(0)),iv=Math.ceil(sn.w/8),Zl=sn.radius;function sv(n,e){let A=Math.floor((n-sn.x)/sn.cell),t=Math.floor((e-sn.y)/sn.cell);return A<0||t<0||A>=sn.w||t>=sn.h?!1:(nv[t*iv+(A>>3)]>>7-(A&7)&1)===1}function Vr(n,e,A,t=n.t){let i=n.angle*t,s=Math.cos(i),r=Math.sin(i),o=s*n.dx-r*n.dy,a=r*n.dx+s*n.dy,c=Math.max(0,Math.min(1,((e-n.x)*o+(A-n.y)*a)/(o*o+a*a)));return[n.x+c*o,n.y+c*a]}function od(n,e){if(!sv(n,e))return!1;for(let A of gt){let[t,i]=Vr(A,n,e);if((n-t)**2+(e-i)**2<(Zl+.019)**2)return!1}return!0}function Kl(n,e,A){let t=Math.ceil(Math.hypot(e,A)/.035);for(let i=0;i<t;i++)od(n.x+e/t,n.y)&&(n.x+=e/t),od(n.x,n.y+A/t)&&(n.y+=A/t)}var rv={23:13,24:2,25:4,26:4,27:4},$l=23,Jl=24,ja=[10,11],ov={13:[13,$l],2:[2,Jl],10:ja,11:ja},jl=n=>ov[n]??[n],ad=n=>ja.includes(n)?ja:[n],ws=n=>(n=n===22?1:rv[n]??n,n===13?3:n===18?17:n===21?10:n),cd=[{group:25,name:"Main screen",at:[-3.519,1.866,1.063],face:[-.259,.966],reach:.3},{group:26,name:"Code screen",at:[-4.03,1.826,1.137],face:[.257,.966],reach:.26},{group:27,name:"T3 Code screen",at:[-4.462,1.99,.988],face:[.469,.883],reach:.24}],ld=n=>25+Number(/^desk_screen_(\d)/.exec(n)?.[1]??NaN);var XA=22;var av=.44,Ql={0:[1.24,8.4,1.45],1:[0,3.5,1.42],2:[.62,-1.27,1.4],3:[.75,-5.1,1.4],4:[-2.9,3.05,1.4],5:[-2.95,6.6,1.4],6:[1.75,5.75,1.4],7:[1.15,3.62,1.4],8:[1.3,1.1,1.4],9:[-1.5,9.25,1.55],10:[-3.2,13.5,1.5],11:[.4,15.6,1.5],12:[1.25,2.4,1.5],13:[-2.3,-4.4,1.4],15:[-2.1,-.6,1.5],16:[-4.65,-.6,1.5],17:[-4.67,-4.5,1.5],18:[-3.2,-7.3,1.5],21:[.6,11.7,1.5]},cv={3:[-3.98,-8.16,2.68,-2.54],13:[-3.98,-6.48,2.68,-2.54],10:[-4.95,9.91,-1.81,17.98],21:[-4.95,10.18,3.1,13.36],18:[-5.37,-8.16,-.87,-6.48]},lv={10:7,17:7,18:7,21:7},hd={3:[13,0,-1.25,1],13:[3,0,-1.25,-1],21:[10,0,-1.81,1],10:[21,0,-1.81,-1],17:[18,1,-6.48,1],18:[17,1,-6.48,-1]},hv=`
centroid varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
attribute vec2 lightUv;attribute float lightAt;
uniform highp sampler2D cornerLight;
`,uv=`
#include <begin_vertex>
vLightUv=lightUv;
{int at=int(lightAt+.5);vCorner=texelFetch(cornerLight,ivec2(at%4096,at/4096),0).rgb;}
vPlace=(modelMatrix*vec4(transformed,1.)).xyz;
`,fv=(n,e)=>`
centroid varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
uniform sampler2D flatLight;uniform sampler2D plan;uniform highp sampler2DArray probes;
uniform vec4 planAt;uniform float exposure;
// Everything the rooms and lamps say about themselves, one column each. Sent once per change of light instead of
// with every material of every frame.
uniform highp sampler2D facts;
vec4 fact(int row,int i){return texelFetch(facts,ivec2(i,row),0);}
#define probeAt(r) fact(0,r).xyz
#define boxLo(r) fact(1,r).xyz
#define boxHi(r) fact(2,r).xyz
#define probeGain(r) fact(3,r).xyz
#define roomMean(r) fact(4,r).xyz
#define border(r) fact(5,r)
#define lampsOf(r) fact(6,r).xy
#define lampAt(i) fact(7,i)
#define lampTone(i) fact(8,i)
#define lampAim(i) fact(9,i).xyz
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
  vec3 lo=boxLo(room),hi=boxHi(room),p=clamp(vPlace,lo+.02,hi-.02);
  vec3 far=max((lo-p)/dir,(hi-p)/dir);
  dir=p+dir*min(min(far.x,far.y),far.z)-probeAt(room);
  float mip=clamp(roughnessToMip(rough),cubeUV_m0,${Math.log2(n)}.);
  ${e?"return probeFace(float(room),dir,floor(mip+.5))*probeGain(room);":"float whole=floor(mip);return mix(probeFace(float(room),dir,whole),probeFace(float(room),dir,whole+1.),mip-whole)*probeGain(room);"}
}
vec3 getIBLIrradiance(const in vec3 normal){return PI*baked*exposure;}
vec3 getIBLRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness){
  if(hereRoom>=${XA}${e?"||roughness>.74":""})return vec3(0.);
  vec3 dir=normalize(mix(reflect(-viewDir,normal),normal,roughness*roughness));
  dir=inverseTransformDirection(dir,viewMatrix)+vec3(1e-5);
  vec3 seen=probeLook(hereRoom,dir,roughness);
  ${e?"":`vec4 b=border(hereRoom);
  if(b.x>=0.){
    float inside=b.w*((b.y>.5?-vPlace.z:vPlace.x)-b.z),share=.5-.5*smoothstep(0.,.9,inside);
    if(share>0.)seen=mix(seen,probeLook(int(b.x+.5),dir,roughness),share);
  }`}
  #if GLASS==1||GLASS==2
  seen*=.34;
  #endif
  return seen*openness;
}
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
  vec3 bent=normalize(cross(cross(bitangent,viewDir),bitangent));
  return getIBLRadiance(viewDir,normalize(mix(bent,normal,pow2(pow2(1.-anisotropy*(1.-roughness))))),roughness);
}
#endif
`,bi={vary:"varying vec2 vDimple;",vertex:"vDimple=vec2(position.x+position.z,position.y);",head:`varying vec2 vDimple;
float dot2(vec2 v){return dot(v,v);}
vec2 toss(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
float dimple(vec2 p){
  vec2 c=floor(p),f=p-c;float sum=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);sum+=exp(-5.5*dot2(g+toss(c+g)-f));}
  return -log(sum)/5.5;
}
vec2 dent=vec2(0.);
`,normal:`
  {vec2 p=vDimple*vec2(92.,74.);float e=.09,h=dimple(p);
   dent=vec2(dimple(p+vec2(e,0.))-h,dimple(p+vec2(0.,e))-h)/e;
   float far=smoothstep(.9,5.,length(vViewPosition));dent*=mix(1.,.45,far);
   vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),side=normalize(cross(up,normal));
   normal=normalize(normal-.34*(side*dent.x+up*dent.y));}
`,light:`
  {vec3 G=inverseTransformDirection(nonPerturbedNormal,viewMatrix),N=inverseTransformDirection(normal,viewMatrix),V=normalize(cameraPosition-vPlace);
   int back=roomAt(vPlace-G*.11);
   if(back<${XA}){
     vec3 dir=normalize(-V-(N-G)*1.5)+vec3(1e-5);
     vec3 through=probeLook(back,dir,.42)*vec3(.80,.88,.86)*(.62+.5*dimple(vDimple*vec2(92.,74.)));
     reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*.55+through*.6;
   }}
`},dv=`
vec3 lampShine(vec3 to,float d,float r,vec3 N,vec3 V,float nv,float rough,vec3 f0,float f90){
  float a=max(rough*rough,.0025);
  vec3 R=reflect(-V,N),off=dot(to,R)*R-to,l=normalize(to+off*min(1.,r/max(1e-4,length(off))));
  float nl=dot(N,l);
  if(nl<=0.)return vec3(0.);
  vec3 h=normalize(l+V);
  float wide=min(1.,a+.5*r/d);
  return F_Schlick(f0,f90,saturate(dot(V,h)))*(PI*nl*D_GGX(a,saturate(dot(N,h)))*V_GGX_SmithCorrelated(a,nl,nv)*a*a/(wide*wide));
}
`,pv=`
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
  if(hereRoom<${XA})openness=mix(.12,1.,smoothstep(0.,.6,brightness(baked)/max(1e-6,brightness(roomMean(hereRoom)))));
  #endif
  lightHere=brightness(baked);
  #if GLASS==1||GLASS==2
  baked=vec3(0.);
  #endif
}
`,mv=Be.lights_fragment_begin.replace(/#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_SPOT_LIGHTS; i \+\+ \) \{[\s\S]*?#pragma unroll_loop_end/,n=>`if(spotLights[0].color.r>0.){
`+n.replace("RE_Direct( directLight,","if(directLight.visible) RE_Direct( directLight,")+`
}`),gv=`
#include <lights_fragment_end>
if(hereRoom<${XA}){
  vec3 G=inverseTransformDirection(nonPerturbedNormal,viewMatrix),N=inverseTransformDirection(normal,viewMatrix),V=normalize(cameraPosition-vPlace);
  float nv=max(dot(N,V),.001),plain=0.,bumpy=0.;
  vec3 shine=vec3(0.);
  #ifdef USE_CLEARCOAT
  vec3 C=inverseTransformDirection(clearcoatNormal,viewMatrix),coat=vec3(0.);
  #endif
  vec2 span=lampsOf(hereRoom);
  for(int i=int(span.x+.5);i<int(span.y+.5);i++){
    vec3 to=lampAt(i).xyz-vPlace;
    float rr=dot(to,to),d=sqrt(rr),r=lampAt(i).w;
    vec3 l=to/d;
    float power=1.+(lampTone(i).w-1.)*smoothstep(-.1,.45,-l.y);
    if(dot(lampAim(i),lampAim(i))>.25)power*=4.*max(0.,-dot(lampAim(i),l));
    vec3 tone=lampTone(i).rgb*(power/(rr+r*r+.02));
    float much=brightness(tone);
    if(much<1e-5)continue;
    plain+=much*max(0.,dot(G,l));bumpy+=much*max(0.,dot(N,l));
    shine+=tone*lampShine(to,d,r,N,V,nv,material.roughness,material.specularColor,material.specularF90);
    #ifdef USE_CLEARCOAT
    coat+=tone*lampShine(to,d,r,C,V,max(dot(C,V),.001),material.clearcoatRoughness,material.clearcoatF0,material.clearcoatF90);
    #endif
  }
  #if GLASS==1||GLASS==2
  shine*=.4;
  #endif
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
`,xv=`
precision highp float;precision highp int;precision highp sampler2D;
in vec3 position;in vec4 dst,org,src;in vec2 gain;
uniform vec2 size;
flat out vec4 vOrg,vSrc,vDst;flat out vec2 vGain;
void main(){
  vGain=gain;vOrg=org;vSrc=src;vDst=dst;
  gl_Position=vec4(mix(dst.xy,dst.zw,position.xy)/size*2.-1.,0.,1.);
}`,_v=`
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D store;uniform vec2 scale;flat in vec4 vOrg,vSrc,vDst;flat in vec2 vGain;out vec4 color;
void main(){
  if(vGain.x==0.){color=vec4(0.,0.,0.,1.);return;}
  vec2 t=clamp((gl_FragCoord.xy/scale-.5-vOrg.xy)/vOrg.zw,0.,1.)*(vSrc.zw-1.);
  ivec2 o=ivec2(vSrc.xy),a=ivec2(t),b=min(a+1,ivec2(vSrc.zw)-1);vec2 f=t-vec2(a);
  vec3 c=mix(mix(texelFetch(store,o+a,0).rgb,texelFetch(store,o+ivec2(b.x,a.y),0).rgb,f.x),
             mix(texelFetch(store,o+ivec2(a.x,b.y),0).rgb,texelFetch(store,o+b,0).rgb,f.x),f.y);
  color=vec4(c*c*vGain.x,vGain.y);
}`,vv=`
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D store;flat in vec4 vOrg,vSrc,vDst;flat in vec2 vGain;out vec4 color;
void main(){
  vec3 c=texelFetch(store,ivec2(int(vSrc.x)+int(gl_FragCoord.x)-int(vDst.x),int(vSrc.y)),0).rgb;
  color=vec4(c*c*vGain.x,vGain.y);
}`;function yv(n,e,A){let t=e.length/14,i=new Map,s=new Uint32Array(t);for(let c=0,h=0;c<t;c++,h+=14){let l=e[h]+A*e[h+1];i.has(l)||i.set(l,i.size),s[c]=i.get(l)}let r=new Uint8Array(i.size),o=new Cr(new Uint16Array(t*12),12).setUsage(Xa),a=new Jt(new Float32Array(t*2),2).setUsage(Xa);for(let[c,h]of[["dst",0],["org",4],["src",8]])n.setAttribute(c,new Fn(o,4,h));return n.setAttribute("gain",a),(c,h)=>{r.fill(0);for(let f=0,u=12;f<t;f++,u+=14)h[e[u]]&&(r[s[f]]=1);let l=0;for(let f=0,u=0;f<t;f++,u+=14){let m=s[f];if(!r[m])continue;let g=c[e[u+12]],p=r[m]===1;if(!(!g&&!p)){r[m]=2;for(let d=0;d<12;d++)o.array[l*12+d]=e[u+d];a.array[l*2]=g*(e[u+13]/65535)**2*64,a.array[l*2+1]=+p,l++}}if(n.instanceCount=l,l)for(let f of[o,a])f.clearUpdateRanges(),f.addUpdateRange(0,l*(f.stride??f.itemSize)),f.needsUpdate=!0;return l}}function Gr(n){let e=new dA(n);return e.flipY=!1,e.generateMipmaps=!1,e.minFilter=e.magFilter=xA,e.needsUpdate=!0,e}var kn=(n,e=()=>new E)=>Array.from({length:n},e),ud=new pt(-1,1,1,-1,0,2),Qa=class{constructor(e,A,t,i,s,r={}){this.renderer=e,this.probeSize=r.probeSize??256,this.fast=!!r.fast;let o=r.flatScale??1;this.fragmentHead=fv(this.probeSize,this.fast);let a=new DataView(A).getUint32(t,!0),c=this.head=JSON.parse(new TextDecoder().decode(new Uint8Array(A,t+4,a))),h=t+4+a,l=(L,Y)=>{let Ae=new L(A,h,Y);return h+=Ae.byteLength+3&-4,Ae},f=l(Uint16Array,c.flatRows*14).slice(),u=l(Uint16Array,c.cornerRows*7),m=l(Uint8Array,c.plan.w*c.plan.h).slice();this.records=new Map;for(let L=0;L<c.pieces;L++){let[Y,Ae,me,He,Je,Z,te,pe]=l(Uint32Array,8),se=l(pe?Uint32Array:Uint16Array,te);this.records.set(Y*65536+Ae,{count:me,base:He,sample:se,uv:l(Uint16Array,2*(me+Je)),source:l(Uint32Array,Je),moves:l(Uint32Array,2*Z)})}this.plan=m;let g=new $t(m,c.plan.w,c.plan.h,zn);g.needsUpdate=!0;let p=Math.max(1,Math.round(c.width*o)),d=Math.max(1,Math.round(c.flatHeight*o)),S=(L,Y,Ae)=>new DA(L,Y,{type:WA,format:LA,minFilter:Ae,magFilter:Ae,depthBuffer:!1,generateMipmaps:!1});this.flat=S(p,d,oA),this.corner=S(c.width,c.cornerHeight,xA),this.weights=new Float32Array(c.channels.length),this.changed=new Uint8Array(c.channels.length),this.initial=!0;let y=i.isTexture?i:Gr(i),x=s.isTexture?s:Gr(s);this.jobs=[this.job(this.flat,y,_v,f,new ne(c.width,c.flatHeight),new ne(p/c.width,d/c.flatHeight)),this.job(this.corner,x,vv,this.widen(u),new ne(c.width,c.cornerHeight),new ne(1,1))],this.lamps=c.lamps.filter(L=>!L.to||L.group===22).sort((L,Y)=>ws(L.group)-ws(Y.group));let R=kn(XA,()=>new ne);for(let L=0;L<XA;L++){let Y=ws(L),Ae=this.lamps.findIndex(me=>ws(me.group)===Y);Ae>=0&&R[L].set(Ae,Ae+this.lamps.filter(me=>ws(me.group)===Y).length)}let T=L=>new E(L[0],L[2],-L[1]),C=L=>L.to?L.at.map((Y,Ae)=>(Y+L.to[Ae])/2):L.at,I=L=>cv[L]??Gt[L][6]?.[0]??[0,0,1,1],w=kn(XA);this.uniforms={flatLight:{value:this.flat.texture},cornerLight:{value:this.corner.texture},plan:{value:g},exposure:{value:av},planAt:{value:new Le(c.plan.x,c.plan.z,1/c.plan.cell,0)},probes:{value:null},probeGain:{value:kn(XA,()=>new E(1,1,1))},roomMean:{value:w},probeAt:{value:kn(XA).map((L,Y)=>Ql[Y]?T(Ql[Y]):L)},boxLo:{value:kn(XA).map((L,Y)=>L.set(I(Y)[0],0,-I(Y)[3]))},boxHi:{value:kn(XA).map((L,Y)=>L.set(I(Y)[2],lv[Y]??c.tall?.[Y]??2.65,-I(Y)[1]))},border:{value:kn(XA,()=>new Le(-1)).map((L,Y)=>hd[Y]?L.set(...hd[Y]):L)},lampsOf:{value:R},lampAt:{value:this.lamps.map(L=>{let Y=T(C(L));return new Le(Y.x,Y.y,Y.z,L.radius)})},lampTone:{value:this.lamps.map(L=>new Le(0,0,0,L.up??1))},lampAim:{value:this.lamps.map(L=>L.aim?T(L.aim):new E)}};let{flatLight:v,cornerLight:D,plan:k,exposure:H,planAt:G,probes:$,...W}=this.uniforms;this.rows="probeAt,boxLo,boxHi,probeGain,roomMean,border,lampsOf,lampAt,lampTone,lampAim".split(",").map(L=>W[L].value);let X=Math.max(XA,this.lamps.length);this.sheet=new $t(new Float32Array(X*this.rows.length*4),X,this.rows.length,LA,at),this.shared={flatLight:v,cornerLight:D,plan:k,exposure:H,planAt:G,probes:$,facts:{value:this.sheet}},this.spots=(c.spots[0]?.[2]??[]).map(()=>({value:new E})),this.captured=kn(XA),this.queue=[],this.step=0,this.setupProbes()}widen(e){let A=e.length/7,t=new Uint16Array(A*14);for(let i=0;i<A;i++){let[s,r,o,a,c,h,l]=e.subarray(i*7,i*7+7);t.set([s,r,s+o,r+1,0,0,0,0,a,c,o,1,h,l],i*14)}return t}job(e,A,t,i,s,r){let o=new Er;o.setAttribute("position",new eA(new Float32Array([0,0,0,1,0,0,0,1,0,1,1,0]),3)),o.setIndex([0,1,2,2,1,3]);let a=yv(o,i,s.x),c=new cs({glslVersion:xs,vertexShader:xv,fragmentShader:t,depthTest:!1,depthWrite:!1,transparent:!0,blending:na,blendEquation:Kt,blendSrc:ia,blendDst:Zi,uniforms:{store:{value:A},size:{value:s},scale:{value:r}}}),h=new ke(o,c),l=new kt;return h.frustumCulled=!1,l.add(h),{target:e,scene:l,prepare:a}}attach(e){let A=new Set;e.scene.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial)return;let i=e.parser.associations.get(t),s=this.records.get(i.meshes*65536+i.primitives);if(!s)throw Error("Missing surface lighting for "+t.name);this.geometry(t.geometry,s),A.has(t.material)||(A.add(t.material),this.hook(t.material,null,t.material.name==="window glass"?1:t.material.userData.thick?3:t.material.userData.glass?2:0))}),this.records.clear()}attachBaked(e){let A=new Set;e.scene.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial)return;let i=t.geometry;i.attributes._light_uv&&(i.setAttribute("lightUv",i.attributes._light_uv),i.deleteAttribute("_light_uv")),i.attributes._light_at&&(i.setAttribute("lightAt",i.attributes._light_at),i.deleteAttribute("_light_at")),A.has(t.material)||(A.add(t.material),this.hook(t.material,null,t.material.name==="window glass"?1:t.material.userData.thick?3:t.material.userData.glass?2:0))})}geometry(e,{count:A,base:t,sample:i,uv:s,source:r,moves:o}){if(e.attributes.position.count!==A)throw Error("The light was made for another model");if(r.length){let c=A+r.length,h=new Uint32Array(e.index.array);for(let[l,f]of Object.entries(e.attributes)){let u=f.itemSize,m=new f.array.constructor(c*u);m.set(f.array);for(let g=0;g<r.length;g++)for(let p=0;p<u;p++)m[(A+g)*u+p]=f.array[r[g]*u+p];e.setAttribute(l,new eA(m,u,f.normalized))}for(let l=0;l<o.length;l+=2)h[o[l]]=o[l+1];e.setIndex(new eA(c>65535?h:new Uint16Array(h),1))}e.setAttribute("lightUv",new eA(s.slice(),2,!0));let a=new Float32Array(A+r.length);for(let c=0;c<i.length;c++)a[c]=t+i[c];e.setAttribute("lightAt",new eA(a,1))}hook(e,A,t=0){let i=e.transparent&&e.opacity<.8&&e.roughness<.4&&!t,s=e.userData.extra;(i||t===2)&&(e.premultipliedAlpha=!0);let r=!e.transparent&&e.userData.mark,o=this.fragmentHead,a=t===3;e.onBeforeCompile=c=>{s?.apply(c),Object.assign(c.uniforms,this.shared),A&&(c.uniforms.ownLight=A),r&&(c.uniforms.lampMark=r,c.fragmentShader=`uniform float lampMark;
`+c.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a+=lampMark;`));let h=(A?`#define OWN_LIGHT
`:"")+"#define GLASS "+t+`
#define LAMPS `+Math.max(1,this.lamps.length)+`
`;c.vertexShader=c.vertexShader.replace("#include <common>",A?`varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
#include <common>`:hv+"#include <common>").replace("#include <begin_vertex>",A?`#include <begin_vertex>
vLightUv=vec2(0.);vCorner=vec3(0.);vPlace=(modelMatrix*vec4(transformed,1.)).xyz;`:uv),c.fragmentShader=c.fragmentShader.replace("#include <envmap_physical_pars_fragment>",h+(A?o.replace("centroid ",""):o)).replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+dv).replace("#include <lights_physical_fragment>",pv).replace("#include <lights_fragment_begin>",mv).replace("#include <lights_fragment_end>",gv),a&&(c.vertexShader=bi.vary+`
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+bi.vertex),c.vertexShader.includes(bi.vertex)||(c.vertexShader=c.vertexShader.replace("vPlace=(modelMatrix",bi.vertex+`
vPlace=(modelMatrix`)),c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+bi.normal).replace("uniform sampler2D flatLight;",bi.head+"uniform sampler2D flatLight;").replace("vec3 totalDiffuse",bi.light+`
vec3 totalDiffuse`)),t===2&&(c.fragmentShader=c.fragmentShader.replace("#include <premultiplied_alpha_fragment>","gl_FragColor.a=mix(diffuseColor.a,1.,.04+.5*pow(1.-saturate(abs(dot(normal,geometryViewDir))),5.));")),i&&(c.fragmentShader=c.fragmentShader.replace("#include <transmission_fragment>",`totalSpecular/=max(diffuseColor.a,.02);
#include <transmission_fragment>`))},e.customProgramCacheKey=()=>"house light p"+this.probeSize+(this.fast?" f":"")+(A?" own":"")+" glass"+t+(i?" shiny":"")+(s?" "+s.key:"")+(r?" lamp":""),e.needsUpdate=!0}lampPower(e){return this.head.lamps.reduce((A,t)=>A+(t.group===e?t.power*(.2126*t.color[0]+.7152*t.color[1]+.0722*t.color[2]):0),0)*this.uniforms.exposure.value}update(e,A){let{head:t,uniforms:i,weights:s,changed:r,renderer:o}=this,a=l=>l<0?1:e[l];t.channels.forEach((l,f)=>{let u=l.sign*a(l.group);for(let[m,g]of l.doors)u*=g?A[m].t:1-A[m].t;r[f]=this.initial||s[f]!==Math.fround(u),s[f]=u});let c=o.autoClear;try{o.autoClear=this.initial;for(let{target:l,scene:f,prepare:u}of this.jobs)u(s,r)&&(o.setRenderTarget(l),o.render(f,ud));this.initial=!1}finally{o.autoClear=c,o.setRenderTarget(null)}let h=(l,f)=>{for(let u of f)u.set(0,0,0);for(let[u,m,g]of l){let p=a(u)*(m<0?1:Math.abs(A[m].t-A[m].init));p&&g.forEach((d,S)=>{f[S].x+=p*d[0],f[S].y+=p*d[1],f[S].z+=p*d[2]})}for(let u of f)u.max(Mv)};h(t.rooms,i.roomMean.value),h(t.spots,this.spots.map(l=>l.value)),this.lamps.forEach((l,f)=>{let u=l.power*a(l.group),m=i.lampTone.value[f];m.x=l.color[0]*u,m.y=l.color[1]*u,m.z=l.color[2]*u}),this.gains()}gains(){let e=this.uniforms;for(let i=0;i<XA;i++){let s=e.roomMean.value[i],r=this.captured[i];e.probeGain.value[i].set((s.x+1e-4)/(r.x+1e-4),(s.y+1e-4)/(r.y+1e-4),(s.z+1e-4)/(r.z+1e-4)).clampScalar(0,12)}let{data:A,width:t}=this.sheet.image;this.rows.forEach((i,s)=>i.forEach((r,o)=>{let a=4*(s*t+o);A[a]=r.x,A[a+1]=r.y,A[a+2]=r.z??0,A[a+3]=r.w??0})),this.sheet.needsUpdate=!0}setupProbes(){let e=this.renderer,A=this.probeSize;this.cube=new es(A,{type:WA,generateMipmaps:!1,minFilter:oA,magFilter:oA}),this.eye=new Qi(.04,90,this.cube),this.eye.coordinateSystem=e.coordinateSystem,this.eye.updateCoordinateSystem(),this.blur=new Ms(e),this.layers=new Js(3*A,4*A,XA,{depthBuffer:!1}),Object.assign(this.layers.texture,{type:WA,format:LA,minFilter:oA,magFilter:oA,generateMipmaps:!1}),e.setRenderTarget(this.cube),e.clear(),e.setRenderTarget(null),this.pm=this.blur.fromCubemap(this.cube.texture);let t=new cs({glslVersion:xs,depthTest:!1,depthWrite:!1,uniforms:{img:{value:this.pm.texture}},vertexShader:"in vec3 position;void main(){gl_Position=vec4(position.xy*2.-1.,0.,1.);}",fragmentShader:"precision highp float;uniform highp sampler2D img;out vec4 c;void main(){c=texelFetch(img,ivec2(gl_FragCoord.xy),0);}"}),i=new ke(new PA().setAttribute("position",new eA(new Float32Array([0,0,0,2,0,0,0,2,0]),3)),t);i.frustumCulled=!1,this.copy=new kt,this.copy.add(i);for(let s=0;s<XA;s++)e.setRenderTarget(this.layers,s),e.clear();e.setRenderTarget(null),this.uniforms.probes.value=this.layers.texture,this.environment=this.pm.texture}roomAt(e,A){let t=this.head.plan,i=Math.floor((e-t.x)/t.cell),s=Math.floor((A-t.z)/t.cell);return i<0||s<0||i>=t.w||s>=t.h?255:this.plan[s*t.w+i]}stale(e,A=[]){let t=this.uniforms.roomMean.value,i=o=>{let a=t[o],c=this.captured[o];return Math.max(Math.abs(a.x-c.x)/(c.x+.004),Math.abs(a.y-c.y)/(c.y+.004),Math.abs(a.z-c.z)/(c.z+.004))},s=Object.keys(Ql).map(Number).filter(o=>A.includes(o)||i(o)>.05),r=new E(e.x,e.y,e.z);s.sort((o,a)=>this.uniforms.probeAt.value[o].distanceTo(r)-this.uniforms.probeAt.value[a].distanceTo(r)),this.queue=s,this.step=0}capture(e,A,t){if(!this.queue.length)return!1;let i=this.queue[0],s=this.renderer;return this.eye.position.copy(this.uniforms.probeAt.value[i]),this.eye.updateMatrixWorld(),A(this.eye.position),s.setRenderTarget(this.cube,this.step),s.render(e,this.eye.children[this.step]),s.setRenderTarget(null),t(),++this.step<6?!1:(this.step=0,this.queue.shift(),this.blur.fromCubemap(this.cube.texture,this.pm),s.setRenderTarget(this.layers,i),s.render(this.copy,ud),s.setRenderTarget(null),this.captured[i].copy(this.uniforms.roomMean.value[i]),this.gains(),!0)}},Mv=new E;function ec(n,e=!1){let A=n[0].index!==null,t=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,a=new PA,c=0;for(let h=0;h<n.length;++h){let l=n[h],f=0;if(A!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in l.attributes){if(!t.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(l.attributes[u]),f++}if(f!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in l.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(l.morphAttributes[u])}if(e){let u;if(A)u=l.index.count;else if(l.attributes.position!==void 0)u=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,u,h),c+=u}}if(A){let h=0,l=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let m=0;m<u.count;++m)l.push(u.getX(m)+h);h+=n[f].attributes.position.count}a.setIndex(l)}for(let h in s){let l=fd(s[h]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,l)}for(let h in r){let l=r[h][0].length;if(l===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<l;++f){let u=[];for(let g=0;g<r[h].length;++g)u.push(r[h][g][f]);let m=fd(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(m)}}return a}function fd(n){let e,A,t,i=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(A===void 0&&(A=h.itemSize),A!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=h.normalized),t!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*A}let r=new e(s),o=new eA(r,A,t),a=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let l=a/A;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<A;m++){let g=h.getComponent(f,m);o.setComponent(f+l,m,g)}}else r.set(h.array,a);a+=h.count*A}return i!==void 0&&(o.gpuType=i),o}function eh(n,e){if(e===Ml)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===gs||e===Fr){let A=n.getIndex();if(A===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),A=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let t=A.count-2,i=[];if(e===gs)for(let r=1;r<=t;r++)i.push(A.getX(0)),i.push(A.getX(r)),i.push(A.getX(r+1));else for(let r=0;r<t;r++)r%2===0?(i.push(A.getX(r)),i.push(A.getX(r+1)),i.push(A.getX(r+2))):(i.push(A.getX(r+2)),i.push(A.getX(r+1)),i.push(A.getX(r)));i.length/3!==t&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Sv=[[-2.54,-3.95,.02],[-2.54,1.46,2.65],[0,.47,1.83],[.36,.65,2.11],[1.34,-5.12,-.65],[3.04,.65,2.11],[4.54,.65,3.21],[4.79,-5.12,-.65],[6.96,.37,3.21],[8.52,-4.92,-2.39],[8.52,-1.47,-.65],[10.18,1.17,3.07],[13.36,-.99,3.07]],wv=[[-.62,-2.5,-1.12],[-.62,.03,1.71],[-.62,2.61,5.31],[-.62,6.21,6.93],[-.62,6.99,8.49],[-.62,8.55,10.15],[.62,.03,.58],[.62,1.44,3.12],[.62,4,5.14],[.62,6.02,6.93],[2.14,.39,3.01],[3.24,4.57,6.93]],dd=-7,pd=-10,Ac=.2,HA=70,Ts=150,md=1440,tc=class{constructor(){this.items=[],this.on=!0,this.pane=null,this.grid=new Uint8Array(HA*Ts),this.sum=new Uint32Array((HA+1)*(Ts+1)),this.last=null,this.shown=[0,0]}add(e,A=()=>0){e.updateMatrixWorld(!0),e.traverse(t=>{if(!t.isMesh||!t.visible||t.isReflector)return;let i=t.geometry;i.boundingBox||i.computeBoundingBox();let s=i.boundingBox.clone().applyMatrix4(t.matrixWorld),r=A(t)+.02,o=u=>Math.floor((u-dd)/Ac),a=u=>Math.floor((u-pd)/Ac),c=o(s.min.x-r),h=o(s.max.x+r),l=a(-s.max.z-r),f=a(-s.min.z+r);c<0||l<0||h>=HA||f>=Ts||this.items.push({mesh:t,i0:c,i1:h+1,j0:l*(HA+1),j1:(f+1)*(HA+1)})})}ray(e,A,t,i,s){let r=40;for(let[a,c,h]of Sv){if(!i)break;let l=(a-A)/i;if(l>s&&l<r){let f=e+t*l;f>c&&f<h&&(r=l)}}for(let[a,c,h]of wv){if(!t)break;let l=(a-e)/t;if(l>s&&l<r){let f=A+i*l;f>c&&f<h&&(r=l)}}let o=this.grid;for(let a=s;a<=r+.1;a+=.1){let c=Math.floor((e+t*a-dd)/Ac),h=Math.floor((A+i*a-pd)/Ac);if(c<1||h<1||c>=HA-1||h>=Ts-1){if(a>s+20)break;continue}o[h*HA+c]=1}}look(e,A){let t=e.x,i=-e.z;if(this.grid.fill(0),A){let o=A.geometry.boundingBox??(A.geometry.computeBoundingBox(),A.geometry.boundingBox),a=360,c=new E;for(let h=0;h<=a;h++){c.set(o.min.x-.01+(o.max.x-o.min.x+.02)*h/a,0,0).applyMatrix4(A.matrixWorld);let l=c.x-t,f=-c.z-i,u=Math.hypot(l,f)||1;this.ray(t,i,l/u,f/u,u+.02)}}else for(let o=0;o<md;o++){let a=2*Math.PI*o/md;this.ray(t,i,Math.cos(a),Math.sin(a),0)}let{grid:s,sum:r}=this;for(let o=0;o<Ts;o++){let a=0;for(let c=0;c<HA;c++){let h=o*HA+c,l=s[h];!l&&c&&o&&c<HA-1&&o<Ts-1&&(l=s[h-1]|s[h+1]|s[h-HA]|s[h+HA]|s[h-HA-1]|s[h-HA+1]|s[h+HA-1]|s[h+HA+1]),a+=l,r[(o+1)*(HA+1)+c+1]=r[o*(HA+1)+c+1]+a}}}apply(e){let A=new E().setFromMatrixPosition(e.matrixWorld),t=this.pane,i=this.on?A.x.toFixed(3)+","+A.z.toFixed(3)+(t?t.id:""):"all";if(i===this.last)return;if(this.last=i,!this.on){for(let o of this.items)o.mesh.visible=!0;return}this.look(A,t);let{sum:s}=this,r=0;for(let o of this.items)(o.mesh.visible=s[o.j1+o.i1]-s[o.j0+o.i1]-s[o.j1+o.i0]+s[o.j0+o.i0]>0)&&r++;this.shown=[r,this.items.length]}};function gd(n,e,A){n.updateMatrixWorld(!0);let t=new Map,i=new be().copy(n.matrixWorld).invert(),s=new be,r=new et;n.traverse(a=>{if(!a.isMesh||!a.visible||a.material.transparent||a.children.length)return;for(let u=a;u;u=u.parent)if(A.has(u))return;let c=a.geometry;if(c.boundingBox||c.computeBoundingBox(),r.copy(c.boundingBox).applyMatrix4(a.matrixWorld),Math.max(r.max.x-r.min.x,r.max.z-r.min.z)>4.2)return;let h=Object.keys(c.attributes).sort(),l=e((r.min.x+r.max.x)/2,(r.min.z+r.max.z)/2);if(h.some(u=>c.attributes[u].isInterleavedBufferAttribute))return;let f=[a.material.uuid,l,a.castShadow,a.receiveShadow,h.map(u=>u+c.attributes[u].array.constructor.name+c.attributes[u].normalized)].join();t.has(f)||t.set(f,[]),t.get(f).push(a)});let o=0;for(let a of t.values()){if(a.length<2)continue;let c=a.map(f=>{let u=f.geometry.clone();s.multiplyMatrices(i,f.matrixWorld),u.applyMatrix4(s);let m=u.attributes.position.count,g=u.index?new Uint32Array(u.index.array):Uint32Array.from({length:m},(p,d)=>d);if(s.determinant()<0)for(let p=0;p<g.length;p+=3)[g[p],g[p+1]]=[g[p+1],g[p]];return u.setIndex(new eA(g,1)),u.morphAttributes={},u}),h=ec(c);if(!h)continue;let l=new ke(h,a[0].material);l.name="joined "+a[0].material.name,l.castShadow=a[0].castShadow,l.receiveShadow=a[0].receiveShadow;for(let f of a)f.removeFromParent();for(let f of c)f.dispose();n.add(l),o+=a.length-1}return o}var bv="varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",Ah=n=>new OA({depthTest:!1,depthWrite:!1,vertexShader:bv,fragmentShader:n,uniforms:{img:{value:null},wide:{value:null},px:{value:new ne}}}),nc=class{constructor(e=!1){this.mobile=e,this.first=Ah(`varying vec2 at;uniform sampler2D img;uniform vec2 px;
   vec3 lamp(vec2 p){vec4 c=texture2D(img,p);return min(c.rgb,vec3(6.))*max(c.a-3.,0.);}
   void main(){gl_FragColor=vec4(.25*(lamp(at+px*vec2(-1.,-1.))+lamp(at+px*vec2(1.,-1.))+lamp(at+px*vec2(-1.,1.))+lamp(at+px*vec2(1.,1.))),1.);}`),this.down=Ah(`varying vec2 at;uniform sampler2D img;uniform vec2 px;
   void main(){vec3 c=4.*texture2D(img,at).rgb;
    for(int i=0;i<4;i++)c+=texture2D(img,at+px*vec2(i<2?-1.:1.,i%2==0?-1.:1.)).rgb;
    gl_FragColor=vec4(c/8.,1.);}`),this.up=Ah(`varying vec2 at;uniform sampler2D img,wide;uniform vec2 px;
   void main(){vec3 c=vec3(0.);
    for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)c+=texture2D(wide,at+px*vec2(x,y)).rgb*float((2-abs(x))*(2-abs(y)));
    gl_FragColor=vec4(texture2D(img,at).rgb+c/16.,1.);}`),this.quad=new ke(new dt(2,2),this.first),this.quad.frustumCulled=!1,this.scene=new kt,this.scene.add(this.quad),this.eye=new pt(-1,1,1,-1,0,2),this.small=[],this.sum=[]}resize(e,A){for(let i of[...this.small,...this.sum])i.dispose();this.small=[],this.sum=[];let t=(i,s)=>new DA(i,s,{type:WA,format:LA,depthBuffer:!1,generateMipmaps:!1});if(this.mobile){e=Math.max(1,e>>2),A=Math.max(1,A>>2);for(let i=0;i<3&&A>=12;i++)this.small.push(t(e,A)),this.sum.push(t(e,A)),e=Math.max(1,e>>1),A=Math.max(1,A>>1)}else for(;A>20;)e=Math.max(1,e>>1),A=Math.max(1,A>>1),this.small.push(t(e,A)),this.sum.push(t(e,A));this.sum.pop()?.dispose()}get texture(){return(this.sum[0]??this.small[0]).texture}draw(e,A,t,i,s,r=null){this.quad.material=A,A.uniforms.img.value=i,A.uniforms.wide.value=r,A.uniforms.px.value.set(1/s.width,1/s.height),e.setRenderTarget(t),e.render(this.scene,this.eye)}render(e,A){let{small:t,sum:i}=this;this.draw(e,this.first,t[0],A.texture,A);for(let s=1;s<t.length;s++)this.draw(e,this.down,t[s],t[s-1].texture,t[s-1]);for(let s=i.length-1;s>=0;s--){let r=i[s+1]??t[s+1];this.draw(e,this.up,i[s],t[s].texture,r,r.texture)}e.setRenderTarget(null)}};var Vn={about:"Picture finishing measured from the video of the real house: brightness curve over log2(light) from -13 to 6, white balance and colour strength. Used by walk.mjs and the Godot build.",from:-13,to:6,white:[1,1,1],colour:1.15,curve:[0,1e-5,2e-5,5e-5,9e-5,14e-5,21e-5,28e-5,36e-5,46e-5,56e-5,68e-5,8e-4,94e-5,.00108,.00123,.00139,.00157,.00175,.00193,.00213,.00234,.00255,.00277,.003,.00329,.00371,.00422,.00484,.00554,.00631,.00716,.00805,.009,.00998,.01098,.012,.01305,.01414,.01531,.01655,.01787,.0193,.02084,.0225,.0243,.02624,.02834,.03061,.03307,.03587,.03951,.04393,.04902,.05465,.06071,.06725,.07506,.084,.0937,.10383,.11404,.12456,.1356,.14717,.15931,.17204,.18543,.19949,.21415,.22936,.24505,.26117,.27765,.29457,.3124,.33096,.34996,.36917,.38884,.40894,.42928,.44978,.47057,.49161,.5129,.53443,.55615,.578,.60018,.62264,.64496,.66671,.68806,.70893,.72877,.74768,.76582,.78284,.79871,.81387,.8277,.83963,.85059,.86096,.87072,.87983,.8883,.89607,.90315,.90963,.91587,.92186,.92757,.933,.9381,.94286,.94725,.95125,.95484,.958,.96088,.96365,.96632,.96888,.97132,.97365,.97586,.97795,.97992,.98176,.98347,.98505,.9865,.98781,.98898,.99,.99095,.99189,.99281,.99371,.99457,.9954,.99618,.9969,.99757,.99818,.9987,.99915,.99951,.99978,.99994,1]};var th=[{room:23,label:"Middle lights",at:[-.447,-2.6,1.475],face:[0,-1]},{room:13,label:"Dining chandelier",at:[-.357,-2.6,1.475],face:[0,-1]},{room:3,label:"Living room chandelier",at:[-.267,-2.6,1.475],face:[0,-1]},{room:24,label:"Entrance ceiling strip",at:[-.3,-2.472,1.24],face:[0,1]},{room:2,label:"Entrance hanging lamp",at:[1.765,-1.081,1.27],face:[-1,0],size:[.55,.8]},{room:1,label:"Hallway",at:[.558,.3,1.15],face:[-1,0]},{room:1,label:"Hallway",at:[.56,6.246,1.12],face:[-1,0]},{room:15,label:"Kitchen",at:[-.697,-.04,1.14],face:[-1,0]},{room:16,label:"Enclosed balcony",at:[-4.04,-2.2,1.18],face:[-1,0]},{room:4,label:"Computer room",at:[-.687,2.868,1.153],face:[-1,0]},{room:5,label:"Mint room",at:[-.699,6.305,1.08],face:[-1,0]},{room:0,label:"Three-bed room",at:[.56,7.02,1.18],face:[0,1]},{room:8,label:"Washroom",at:[.688,1.62,1.16],face:[1,0]},{room:12,label:"Small WC",at:[.688,2.18,1.16],face:[1,0]},{room:7,label:"Utility room",at:[1.05,3.1,1.18],face:[0,1]},{room:7,label:"Utility room",at:[.56,4.35,1.15],face:[-1,0]},{room:6,label:"Pink bathroom",at:[.68,4.82,1.16],face:[1,0]},{room:6,label:"Pink bathroom",at:[.56,4.72,1.14],face:[-1,0]},{room:9,label:"Drying area",at:[-.68,8.95,1.16],face:[-1,0]},{room:10,label:"Terrace",at:[-.82,10.045,1.44],face:[0,1]},{room:17,label:"Outer balcony",at:[-2.076,-6.54,1.25],face:[0,-1]}];var xd=[{room:2,label:"Entrance clock",at:[.74,-2.425,2.275],face:[0,1],style:"entrance"},{room:3,label:"Living room clock",at:[2.545,-5.5305,1.9604],face:[-1,0],style:"gilt"},{room:15,label:"Kitchen clock",at:[-2.775,-2.4265,2.2],face:[0,1],style:"kitchen"},{room:4,label:"Computer room clock",at:[-4.025,1.5602,1.939],face:[0,1],style:"cupcake"},{room:0,label:"End bedroom clock",at:[.867,7.0525,1.707],face:[0,1],style:"bedroom"},{room:15,label:"Microwave",at:[-2.8245,-1.868,1.0257],face:[0,1],digital:[.098,.0345]}];var Wt=(n,e,A,t)=>[[-e,-t],[e,-t],[e*1.1,0],[A,n],[-A,n],[-e*1.1,0]],ic=(n,e,A)=>{let t=[[e*.55,-A*.62],[e*1.25,-A*.8],[e*1.25,-A*.98],[e*.5,-A*1.14]],i=[[e*.75,0],[e*.55,n*.42],[e*.9,n*.5],[e*.5,n*.54],[e*1.7,n*.63],[e*1.55,n*.69],[e*.62,n*.8],[e*.16,n]],s=[...t.reverse(),...i];return[...s,...s.map(([r,o])=>[-r,o]).reverse()]},Cv={entrance:{hands:[[Wt(.066,.0034,.0016,.014),1315861],[Wt(.103,.0027,.0011,.016),1315861],[Wt(.108,8e-4,4e-4,.026),8200224]],cap:[.0052,1315861],rise:.0016,gap:.0012},gilt:{hands:[[ic(.058,.0043,.02),14267994],[ic(.094,.004,.022),14928266],[Wt(.099,7e-4,4e-4,.03),12032597]],cap:[.0042,2762274],rise:.002,gap:.0016,metal:.35},kitchen:{hands:[[Wt(.058,.0036,.0019,.012),15921644],[Wt(.094,.003,.0012,.014),15921644],[Wt(.098,7e-4,4e-4,.028),14276818]],cap:[.0046,15921644],rise:.0016,gap:.0013},cupcake:{hands:[[ic(.066,.005,.02),1184020],[ic(.097,.0046,.023),1184020],[Wt(.092,9e-4,5e-4,.032),1184020]],cap:[.0052,9276560],rise:.0012,gap:.0012},bedroom:{hands:[[Wt(.078,.0036,.0015,.014),11569733],[Wt(.112,.003,.0012,.018),11569733],[Wt(.116,9e-4,5e-4,.03),11569733]],cap:[.0062,11569733],rise:.0045,gap:.0024,metal:.3}},Pv=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];function _d(n,e,A){let t=xd.map(({label:r,at:[o,a,c],face:[h,l],style:f,digital:u},m)=>{let g=new kA;if(g.name=r,g.position.set(o,c,-a),g.rotation.y=Math.atan2(h,-l),n.add(g),u){let w=document.createElement("canvas");w.width=256,w.height=90;let v=new lr(w);v.colorSpace=fA,v.anisotropy=4;let D=new IA({color:0,emissive:16777215,emissiveMap:v,emissiveIntensity:.55,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});e.hook(D,{value:new E});let k=new ke(new dt(...u),D);return k.position.z=.0016,g.add(k),{g,canvas:w,map:v}}let{hands:p,cap:d,rise:S,gap:y,metal:x=0}=Cv[f],R=e.spots[A+m],T=w=>{let v=new IA({color:w,roughness:.42,metalness:x,side:_A});return e.hook(v,R),v},C=p.map(([w,v],D)=>{let k=new ke(new _r(new os(w.map(H=>new ne(...H)))),T(v));return k.position.z=S+D*y,k.name=["hour hand","minute hand","second hand"][D],g.add(k),k}),I=new ke(new pi(d[0],20),T(d[1]));return I.position.z=S+2.6*y,g.add(I),{g,turning:C}}),i=-1,s=({canvas:r,map:o},a,c,h)=>{let l=r.getContext("2d");l.fillStyle="#010304",l.fillRect(0,0,256,90),l.fillStyle="#37b6ff";let f=(u,m,g,p)=>{l.beginPath(),l.roundRect(u,m,g,p,3),l.fill()};if([a/10|0,a%10,c/10|0,c%10].forEach((u,m)=>{if(m===0&&u===0)return;let g=(a>9?44:23)+m*42+(m>1?14:0),p=Pv[u];p.includes("a")&&f(g+4,14,20,6),p.includes("g")&&f(g+4,42,20,6),p.includes("d")&&f(g+4,70,20,6),p.includes("f")&&f(g,18,6,25),p.includes("b")&&f(g+22,18,6,25),p.includes("e")&&f(g,47,6,25),p.includes("c")&&f(g+22,47,6,25)}),h%2===0){let u=a>9?125:104;f(u,31,6,6),f(u,53,6,6)}o.needsUpdate=!0};return r=>{let o=new Date,a=Math.floor(o/1e3);if(a===i)return!1;i=a;let c=o.getSeconds(),h=o.getMinutes(),l=o.getHours(),f=[(l%12+h/60+c/3600)/12,(h+c/60)/60,c/60];for(let u of t)u.canvas?s(u,l,h,c):u.turning.forEach((m,g)=>{m.rotation.z=-f[g]*2*Math.PI});return t.some(u=>u.g.position.distanceToSquared(r)<64)}}var Es=class n extends ke{constructor(e,A={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new MA;let t=this,i=A.color!==void 0?new Me(A.color):new Me(8355711),s=A.textureWidth||512,r=A.textureHeight||512,o=A.clipBias||0,a=A.shader||n.ReflectorShader,c=A.multisample!==void 0?A.multisample:4,h=new bt,l=new E,f=new E,u=new E,m=new be,g=new E(0,0,-1),p=new Le,d=new E,S=new E,y=new Le,x=new be,R=this.camera,T=new DA(s,r,{samples:c,type:WA}),C=new OA({name:a.name!==void 0?a.name:"unspecified",uniforms:qa.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});C.uniforms.tDiffuse.value=T.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(I,w,v){if(f.setFromMatrixPosition(t.matrixWorld),u.setFromMatrixPosition(v.matrixWorld),m.extractRotation(t.matrixWorld),l.set(0,0,1),l.applyMatrix4(m),d.subVectors(f,u),d.dot(l)>0===!0&&this.forceUpdate===!1)return;d.reflect(l).negate(),d.add(f),m.extractRotation(v.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(u),S.subVectors(f,g),S.reflect(l).negate(),S.add(f),R.position.copy(d),R.up.set(0,1,0),R.up.applyMatrix4(m),R.up.reflect(l),R.lookAt(S),R.far=v.far,R.updateMatrixWorld(),R.projectionMatrix.copy(v.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(R.projectionMatrix),x.multiply(R.matrixWorldInverse),x.multiply(t.matrixWorld),h.setFromNormalAndCoplanarPoint(l,f),h.applyMatrix4(R.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let k=R.projectionMatrix;y.x=(Math.sign(p.x)+k.elements[8])/k.elements[0],y.y=(Math.sign(p.y)+k.elements[9])/k.elements[5],y.z=-1,y.w=(1+k.elements[10])/k.elements[14],p.multiplyScalar(2/p.dot(y)),k.elements[2]=p.x,k.elements[6]=p.y,k.elements[10]=p.z+1-o,k.elements[14]=p.w,t.visible=!1;let H=I.getRenderTarget(),G=I.xr.enabled,$=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(T),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(w,R),I.xr.enabled=G,I.shadowMap.autoUpdate=$,I.setRenderTarget(H);let W=v.viewport;W!==void 0&&I.state.viewport(W),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),t.material.dispose()}}};Es.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var sc=class extends An{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(A){return new ch(A)}),this.register(function(A){return new lh(A)}),this.register(function(A){return new _h(A)}),this.register(function(A){return new vh(A)}),this.register(function(A){return new yh(A)}),this.register(function(A){return new uh(A)}),this.register(function(A){return new fh(A)}),this.register(function(A){return new dh(A)}),this.register(function(A){return new ph(A)}),this.register(function(A){return new ah(A)}),this.register(function(A){return new mh(A)}),this.register(function(A){return new hh(A)}),this.register(function(A){return new xh(A)}),this.register(function(A){return new gh(A)}),this.register(function(A){return new rh(A)}),this.register(function(A){return new Mh(A)}),this.register(function(A){return new Sh(A)})}load(e,A,t,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=Mn.extractUrlBase(e);r=Mn.resolveURL(c,this.path)}else r=Mn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},a=new ls(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{s.parse(c,r,function(h){A(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},t,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,A,t,i){let s,r={},o={},a=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===wd){try{r[Ve.KHR_BINARY_GLTF]=new wh(e)}catch(l){i&&i(l);return}s=JSON.parse(r[Ve.KHR_BINARY_GLTF].content)}else s=JSON.parse(a.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Dh(s,{path:A||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let l=this.pluginCallbacks[h](c);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[l.name]=l,r[l.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let l=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(l){case Ve.KHR_MATERIALS_UNLIT:r[l]=new oh;break;case Ve.KHR_DRACO_MESH_COMPRESSION:r[l]=new bh(s,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:r[l]=new Th;break;case Ve.KHR_MESH_QUANTIZATION:r[l]=new Eh;break;default:f.indexOf(l)>=0&&o[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(t,i)}parseAsync(e,A){let t=this;return new Promise(function(i,s){t.parse(e,A,i,s)})}};function Dv(){let n={};return{get:function(e){return n[e]},add:function(e,A){n[e]=A},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},rh=class{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,A=this.parser.json.nodes||[];for(let t=0,i=A.length;t<i;t++){let s=A[t];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let A=this.parser,t="light:"+e,i=A.cache.get(t);if(i)return i;let s=A.json,a=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Me(16777215);a.color!==void 0&&h.setRGB(a.color[0],a.color[1],a.color[2],VA);let l=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new Tr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new br(h),c.distance=l;break;case"spot":c=new gi(h),c.distance=l,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),Tn(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=A.createUniqueName(a.name||"light_"+e),i=Promise.resolve(c),A.cache.add(t,i),i}getDependency(e,A){if(e==="light")return this._loadLight(A)}createNodeAttachment(e){let A=this,t=this.parser,s=t.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(a){return t._getNodeRef(A.cache,o,a)})}},oh=class{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return st}extendParams(e,A,t){let i=[];e.color=new Me(1,1,1),e.opacity=1;let s=A.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],VA),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(t.assignTexture(e,"map",s.baseColorTexture,fA))}return Promise.all(i)}},ah=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(A.emissiveIntensity=s),Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(A.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(t.assignTexture(A,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(A.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(t.assignTexture(A,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(t.assignTexture(A,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let o=r.clearcoatNormalTexture.scale;A.clearcoatNormalScale=new ne(o,o)}return Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return A.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},hh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(A.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(t.assignTexture(A,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(A.iridescenceIOR=r.iridescenceIor),A.iridescenceThicknessRange===void 0&&(A.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(A.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(A.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(t.assignTexture(A,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];A.sheenColor=new Me(0,0,0),A.sheenRoughness=0,A.sheen=1;let r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){let o=r.sheenColorFactor;A.sheenColor.setRGB(o[0],o[1],o[2],VA)}return r.sheenRoughnessFactor!==void 0&&(A.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(t.assignTexture(A,"sheenColorMap",r.sheenColorTexture,fA)),r.sheenRoughnessTexture!==void 0&&s.push(t.assignTexture(A,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(A.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(t.assignTexture(A,"transmissionMap",r.transmissionTexture)),Promise.all(s)}},dh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];A.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(t.assignTexture(A,"thicknessMap",r.thicknessTexture)),A.attenuationDistance=r.attenuationDistance||1/0;let o=r.attenuationColor||[1,1,1];return A.attenuationColor=new Me().setRGB(o[0],o[1],o[2],VA),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return A.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];A.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(t.assignTexture(A,"specularIntensityMap",r.specularTexture));let o=r.specularColorFactor||[1,1,1];return A.specularColor=new Me().setRGB(o[0],o[1],o[2],VA),r.specularColorTexture!==void 0&&s.push(t.assignTexture(A,"specularColorMap",r.specularColorTexture,fA)),Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return A.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(t.assignTexture(A,"bumpMap",r.bumpTexture)),Promise.all(s)}},xh=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:KA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(A.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(A.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(t.assignTexture(A,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}},_h=class{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){let A=this.parser,t=A.json,i=t.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=A.options.ktx2Loader;if(!r){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return A.loadTextureImage(e,s.source,r)}},vh=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP}loadTexture(e){let A=this.name,t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[A])return null;let r=s.extensions[A],o=i.images[r.source],a=t.textureLoader;if(o.uri){let c=t.options.manager.getHandler(o.uri);c!==null&&(a=c)}return t.loadTextureImage(e,r.source,a)}},yh=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF}loadTexture(e){let A=this.name,t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[A])return null;let r=s.extensions[A],o=i.images[r.source],a=t.textureLoader;if(o.uri){let c=t.options.manager.getHandler(o.uri);c!==null&&(a=c)}return t.loadTextureImage(e,r.source,a)}},Mh=class{constructor(e){this.name=Ve.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let A=this.parser.json,t=A.bufferViews[e];if(t.extensions&&t.extensions[this.name]){let i=t.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(A.extensionsRequired&&A.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let a=i.byteOffset||0,c=i.byteLength||0,h=i.count,l=i.byteStride,f=new Uint8Array(o,a,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,l,f,i.mode,i.filter).then(function(u){return u.buffer}):r.ready.then(function(){let u=new ArrayBuffer(h*l);return r.decodeGltfBuffer(new Uint8Array(u),h,l,f,i.mode,i.filter),u})})}else return null}},Sh=class{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let A=this.parser.json,t=A.nodes[e];if(!t.extensions||!t.extensions[this.name]||t.mesh===void 0)return null;let i=A.meshes[t.mesh];for(let c of i.primitives)if(c.mode!==Dt.TRIANGLES&&c.mode!==Dt.TRIANGLE_STRIP&&c.mode!==Dt.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=t.extensions[this.name].attributes,o=[],a={};for(let c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(a[c]=h,a[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),l=h.isGroup?h.children:[h],f=c[0].count,u=[];for(let m of l){let g=new be,p=new E,d=new Ct,S=new E(1,1,1),y=new rr(m.geometry,m.material,f);for(let x=0;x<f;x++)a.TRANSLATION&&p.fromBufferAttribute(a.TRANSLATION,x),a.ROTATION&&d.fromBufferAttribute(a.ROTATION,x),a.SCALE&&S.fromBufferAttribute(a.SCALE,x),y.setMatrixAt(x,g.compose(p,d,S));for(let x in a)if(x==="_COLOR_0"){let R=a[x];y.instanceColor=new Jt(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,a[x]);hA.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),u.push(y)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},wd="glTF",Wr=12,vd={JSON:1313821514,BIN:5130562},wh=class{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;let A=new DataView(e,0,Wr),t=new TextDecoder;if(this.header={magic:t.decode(new Uint8Array(e.slice(0,4))),version:A.getUint32(4,!0),length:A.getUint32(8,!0)},this.header.magic!==wd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Wr,s=new DataView(e,Wr),r=0;for(;r<i;){let o=s.getUint32(r,!0);r+=4;let a=s.getUint32(r,!0);if(r+=4,a===vd.JSON){let c=new Uint8Array(e,Wr+r,o);this.content=t.decode(c)}else if(a===vd.BIN){let c=Wr+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bh=class{constructor(e,A){if(!A)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=A,this.dracoLoader.preload()}decodePrimitive(e,A){let t=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},a={},c={};for(let h in r){let l=Ch[h]||h.toLowerCase();o[l]=r[h]}for(let h in e.attributes){let l=Ch[h]||h.toLowerCase();if(r[h]!==void 0){let f=t.accessors[e.attributes[h]],u=Rs[f.componentType];c[l]=u.name,a[l]=f.normalized===!0}}return A.getDependency("bufferView",s).then(function(h){return new Promise(function(l,f){i.decodeDracoFile(h,function(u){for(let m in u.attributes){let g=u.attributes[m],p=a[m];p!==void 0&&(g.normalized=p)}l(u)},o,c,VA,f)})})}},Th=class{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,A){return(A.texCoord===void 0||A.texCoord===e.channel)&&A.offset===void 0&&A.rotation===void 0&&A.scale===void 0||(e=e.clone(),A.texCoord!==void 0&&(e.channel=A.texCoord),A.offset!==void 0&&e.offset.fromArray(A.offset),A.rotation!==void 0&&(e.rotation=A.rotation),A.scale!==void 0&&e.repeat.fromArray(A.scale),e.needsUpdate=!0),e}},Eh=class{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}},rc=class extends _n{constructor(e,A,t,i){super(e,A,t,i)}copySampleValue_(e){let A=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)A[r]=t[s+r];return A}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=o*2,c=o*3,h=i-A,l=(t-A)/h,f=l*l,u=f*l,m=e*c,g=m-c,p=-2*u+3*f,d=u-f,S=1-p,y=d-f+l;for(let x=0;x!==o;x++){let R=r[g+x+o],T=r[g+x+a]*h,C=r[m+x+o],I=r[m+x]*h;s[x]=S*R+y*T+p*C+d*I}return s}},Iv=new Ct,Rh=class extends rc{interpolate_(e,A,t,i){let s=super.interpolate_(e,A,t,i);return Iv.fromArray(s).normalize().toArray(s),s}},Dt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Rs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yd={9728:xA,9729:oA,9984:fs,9985:On,9986:wn,9987:ot},Md={33071:Tt,33648:Nn,10497:Rt},nh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ch={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Lv={CUBICSPLINE:void 0,LINEAR:ci,STEP:ai},ih={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Uv(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new IA({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ht})),n.DefaultMaterial}function Ti(n,e,A){for(let t in A.extensions)n[t]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[t]=A.extensions[t])}function Tn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Bv(n,e,A){let t=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let l=e[c];if(l.POSITION!==void 0&&(t=!0),l.NORMAL!==void 0&&(i=!0),l.COLOR_0!==void 0&&(s=!0),t&&i&&s)break}if(!t&&!i&&!s)return Promise.resolve(n);let r=[],o=[],a=[];for(let c=0,h=e.length;c<h;c++){let l=e[c];if(t){let f=l.POSITION!==void 0?A.getDependency("accessor",l.POSITION):n.attributes.position;r.push(f)}if(i){let f=l.NORMAL!==void 0?A.getDependency("accessor",l.NORMAL):n.attributes.normal;o.push(f)}if(s){let f=l.COLOR_0!==void 0?A.getDependency("accessor",l.COLOR_0):n.attributes.color;a.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a)]).then(function(c){let h=c[0],l=c[1],f=c[2];return t&&(n.morphAttributes.position=h),i&&(n.morphAttributes.normal=l),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function Nv(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let A=0,t=e.weights.length;A<t;A++)n.morphTargetInfluences[A]=e.weights[A];if(e.extras&&Array.isArray(e.extras.targetNames)){let A=e.extras.targetNames;if(n.morphTargetInfluences.length===A.length){n.morphTargetDictionary={};for(let t=0,i=A.length;t<i;t++)n.morphTargetDictionary[A[t]]=t}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fv(n){let e,A=n.extensions&&n.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(A?e="draco:"+A.bufferView+":"+A.indices+":"+sh(A.attributes):e=n.indices+":"+sh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let t=0,i=n.targets.length;t<i;t++)e+=":"+sh(n.targets[t]);return e}function sh(n){let e="",A=Object.keys(n).sort();for(let t=0,i=A.length;t<i;t++)e+=A[t]+":"+n[A[t]]+";";return e}function Ph(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ov(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Hv=new be,Dh=class{constructor(e={},A={}){this.json=e,this.extensions={},this.plugins={},this.options=A,this.cache=new Dv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let t=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){let o=navigator.userAgent;t=/^((?!chrome|android).)*safari/i.test(o)===!0;let a=o.match(/Version\/(\d+)/);i=t&&a?parseInt(a[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||t&&i<17||s&&r<98?this.textureLoader=new Sr(this.options.manager):this.textureLoader=new Rr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ls(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,A){let t=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([t.getDependencies("scene"),t.getDependencies("animation"),t.getDependencies("camera")])}).then(function(r){let o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:t,userData:{}};return Ti(s,o,i),Tn(o,i),Promise.all(t._invokeAll(function(a){return a.afterRoot&&a.afterRoot(o)})).then(function(){for(let a of o.scenes)a.updateMatrixWorld();e(o)})}).catch(A)}_markDefs(){let e=this.json.nodes||[],A=this.json.skins||[],t=this.json.meshes||[];for(let i=0,s=A.length;i<s;i++){let r=A[i].joints;for(let o=0,a=r.length;o<a;o++)e[r[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(t[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,A){A!==void 0&&(e.refs[A]===void 0&&(e.refs[A]=e.uses[A]=0),e.refs[A]++)}_getNodeRef(e,A,t){if(e.refs[A]<=1)return t;let i=t.clone(),s=(r,o)=>{let a=this.associations.get(r);a!=null&&this.associations.set(o,a);for(let[c,h]of r.children.entries())s(h,o.children[c])};return s(t,i),i.name+="_instance_"+e.uses[A]++,i}_invokeOne(e){let A=Object.values(this.plugins);A.push(this);for(let t=0;t<A.length;t++){let i=e(A[t]);if(i)return i}return null}_invokeAll(e){let A=Object.values(this.plugins);A.unshift(this);let t=[];for(let i=0;i<A.length;i++){let s=e(A[i]);s&&t.push(s)}return t}getDependency(e,A){let t=e+":"+A,i=this.cache.get(t);if(!i){switch(e){case"scene":i=this.loadScene(A);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(A)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(A)});break;case"accessor":i=this.loadAccessor(A);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(A)});break;case"buffer":i=this.loadBuffer(A);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(A)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(A)});break;case"skin":i=this.loadSkin(A);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(A)});break;case"camera":i=this.loadCamera(A);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,A)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(t,i)}return i}getDependencies(e){let A=this.cache.get(e);if(!A){let t=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];A=Promise.all(i.map(function(s,r){return t.getDependency(e,r)})),this.cache.add(e,A)}return A}loadBuffer(e){let A=this.json.buffers[e],t=this.fileLoader;if(A.type&&A.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+A.type+" buffer type is not supported.");if(A.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){t.load(Mn.resolveURL(A.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+A.uri+'".'))})})}loadBufferView(e){let A=this.json.bufferViews[e];return this.getDependency("buffer",A.buffer).then(function(t){let i=A.byteLength||0,s=A.byteOffset||0;return t.slice(s,s+i)})}loadAccessor(e){let A=this,t=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=nh[i.type],o=Rs[i.componentType],a=i.normalized===!0,c=new o(i.count*r);return Promise.resolve(new eA(c,r,a))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],a=nh[i.type],c=Rs[i.componentType],h=c.BYTES_PER_ELEMENT,l=h*a,f=i.byteOffset||0,u=i.bufferView!==void 0?t.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,g,p;if(u&&u!==l){let d=Math.floor(f/u),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,y=A.cache.get(S);y||(g=new c(o,d*u,i.count*u/h),y=new ui(g,u/h),A.cache.add(S,y)),p=new Fn(y,a,f%u/h,m)}else o===null?g=new c(i.count*a):g=new c(o,f,i.count*a),p=new eA(g,a,m);if(i.sparse!==void 0){let d=nh.SCALAR,S=Rs[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,R=new S(r[1],y,i.sparse.count*d),T=new c(r[2],x,i.sparse.count*a);o!==null&&(p=new eA(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let C=0,I=R.length;C<I;C++){let w=R[C];if(p.setX(w,T[C*a]),a>=2&&p.setY(w,T[C*a+1]),a>=3&&p.setZ(w,T[C*a+2]),a>=4&&p.setW(w,T[C*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let A=this.json,t=this.options,s=A.textures[e].source,r=A.images[s],o=this.textureLoader;if(r.uri){let a=t.manager.getHandler(r.uri);a!==null&&(o=a)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,A,t){let i=this,s=this.json,r=s.textures[e],o=s.images[A],a=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(A,t).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(s.samplers||{})[r.sampler]||{};return h.magFilter=yd[f.magFilter]||oA,h.minFilter=yd[f.minFilter]||ot,h.wrapS=Md[f.wrapS]||Rt,h.wrapT=Md[f.wrapT]||Rt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==xA&&h.minFilter!==oA,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,A){let t=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(l=>l.clone());let r=i.images[e],o=self.URL||self.webkitURL,a=r.uri||"",c=!1;if(r.bufferView!==void 0)a=t.getDependency("bufferView",r.bufferView).then(function(l){c=!0;let f=new Blob([l],{type:r.mimeType});return a=o.createObjectURL(f),a});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(a).then(function(l){return new Promise(function(f,u){let m=f;A.isImageBitmapLoader===!0&&(m=function(g){let p=new dA(g);p.needsUpdate=!0,f(p)}),A.load(Mn.resolveURL(l,s.path),m,void 0,u)})}).then(function(l){return c===!0&&o.revokeObjectURL(a),Tn(l,r),l.userData.mimeType=r.mimeType||Ov(r.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),l});return this.sourceCache[e]=h,h}assignTexture(e,A,t,i){let s=this;return this.getDependency("texture",t.index).then(function(r){if(!r)return null;if(t.texCoord!==void 0&&t.texCoord>0&&(r=r.clone(),r.channel=t.texCoord),s.extensions[Ve.KHR_TEXTURE_TRANSFORM]){let o=t.extensions!==void 0?t.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let a=s.associations.get(r);r=s.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,a)}}return i!==void 0&&(r.colorSpace=i),e[A]=r,r})}assignFinalMaterial(e){let A=e.geometry,t=e.material,i=A.attributes.tangent===void 0,s=A.attributes.color!==void 0,r=A.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+t.uuid,a=this.cache.get(o);a||(a=new ss,it.prototype.copy.call(a,t),a.color.copy(t.color),a.map=t.map,a.sizeAttenuation=!1,this.cache.add(o,a)),t=a}else if(e.isLine){let o="LineBasicMaterial:"+t.uuid,a=this.cache.get(o);a||(a=new is,it.prototype.copy.call(a,t),a.color.copy(t.color),a.map=t.map,this.cache.add(o,a)),t=a}if(i||s||r){let o="ClonedMaterial:"+t.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let a=this.cache.get(o);a||(a=t.clone(),s&&(a.vertexColors=!0),r&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(o,a),this.associations.set(a,this.associations.get(t))),t=a}e.material=t}getMaterialType(){return IA}loadMaterial(e){let A=this,t=this.json,i=this.extensions,s=t.materials[e],r,o={},a=s.extensions||{},c=[];if(a[Ve.KHR_MATERIALS_UNLIT]){let l=i[Ve.KHR_MATERIALS_UNLIT];r=l.getMaterialType(),c.push(l.extendParams(o,s,A))}else{let l=s.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(l.baseColorFactor)){let f=l.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],VA),o.opacity=f[3]}l.baseColorTexture!==void 0&&c.push(A.assignTexture(o,"map",l.baseColorTexture,fA)),o.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,o.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(c.push(A.assignTexture(o,"metalnessMap",l.metallicRoughnessTexture)),c.push(A.assignTexture(o,"roughnessMap",l.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=_A);let h=s.alphaMode||ih.OPAQUE;if(h===ih.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ih.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==st&&(c.push(A.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ne(1,1),s.normalTexture.scale!==void 0)){let l=s.normalTexture.scale;o.normalScale.set(l,l)}if(s.occlusionTexture!==void 0&&r!==st&&(c.push(A.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==st){let l=s.emissiveFactor;o.emissive=new Me().setRGB(l[0],l[1],l[2],VA)}return s.emissiveTexture!==void 0&&r!==st&&c.push(A.assignTexture(o,"emissiveMap",s.emissiveTexture,fA)),Promise.all(c).then(function(){let l=new r(o);return s.name&&(l.name=s.name),Tn(l,s),A.associations.set(l,{materials:e}),s.extensions&&Ti(i,l,s),l})}createUniqueName(e){let A=aA.sanitizeNodeName(e||"");return A in this.nodeNamesUsed?A+"_"+ ++this.nodeNamesUsed[A]:(this.nodeNamesUsed[A]=0,A)}loadGeometries(e){let A=this,t=this.extensions,i=this.primitiveCache;function s(o){return t[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,A).then(function(a){return Sd(a,o,A)})}let r=[];for(let o=0,a=e.length;o<a;o++){let c=e[o],h=Fv(c),l=i[h];if(l)r.push(l.promise);else{let f;c.extensions&&c.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Sd(new PA,c,A),i[h]={primitive:c,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){let A=this,t=this.json,i=this.extensions,s=t.meshes[e],r=s.primitives,o=[];for(let a=0,c=r.length;a<c;a++){let h=r[a].material===void 0?Uv(this.cache):this.getDependency("material",r[a].material);o.push(h)}return o.push(A.loadGeometries(r)),Promise.all(o).then(function(a){let c=a.slice(0,a.length-1),h=a[a.length-1],l=[];for(let u=0,m=h.length;u<m;u++){let g=h[u],p=r[u],d,S=c[u];if(p.mode===Dt.TRIANGLES||p.mode===Dt.TRIANGLE_STRIP||p.mode===Dt.TRIANGLE_FAN||p.mode===void 0)d=s.isSkinnedMesh===!0?new ir(g,S):new ke(g,S),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),p.mode===Dt.TRIANGLE_STRIP?d.geometry=eh(d.geometry,Fr):p.mode===Dt.TRIANGLE_FAN&&(d.geometry=eh(d.geometry,gs));else if(p.mode===Dt.LINES)d=new or(g,S);else if(p.mode===Dt.LINE_STRIP)d=new fi(g,S);else if(p.mode===Dt.LINE_LOOP)d=new ar(g,S);else if(p.mode===Dt.POINTS)d=new cr(g,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&Nv(d,s),d.name=A.createUniqueName(s.name||"mesh_"+e),Tn(d,s),p.extensions&&Ti(i,d,p),A.assignFinalMaterial(d),l.push(d)}for(let u=0,m=l.length;u<m;u++)A.associations.set(l[u],{meshes:e,primitives:u});if(l.length===1)return s.extensions&&Ti(i,l[0],s),l[0];let f=new kA;s.extensions&&Ti(i,f,s),A.associations.set(f,{meshes:e});for(let u=0,m=l.length;u<m;u++)f.add(l[u]);return f})}loadCamera(e){let A,t=this.json.cameras[e],i=t[t.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return t.type==="perspective"?A=new MA(Or.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):t.type==="orthographic"&&(A=new pt(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),t.name&&(A.name=this.createUniqueName(t.name)),Tn(A,t),Promise.resolve(A)}loadSkin(e){let A=this.json.skins[e],t=[];for(let i=0,s=A.joints.length;i<s;i++)t.push(this._loadNodeShallow(A.joints[i]));return A.inverseBindMatrices!==void 0?t.push(this.getDependency("accessor",A.inverseBindMatrices)):t.push(null),Promise.all(t).then(function(i){let s=i.pop(),r=i,o=[],a=[];for(let c=0,h=r.length;c<h;c++){let l=r[c];if(l){o.push(l);let f=new be;s!==null&&f.fromArray(s.array,c*16),a.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',A.joints[c])}return new sr(o,a)})}loadAnimation(e){let A=this.json,t=this,i=A.animations[e],s=i.name?i.name:"animation_"+e,r=[],o=[],a=[],c=[],h=[];for(let l=0,f=i.channels.length;l<f;l++){let u=i.channels[l],m=i.samplers[u.sampler],g=u.target,p=g.node,d=i.parameters!==void 0?i.parameters[m.input]:m.input,S=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(r.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",d)),a.push(this.getDependency("accessor",S)),c.push(m),h.push(g))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(h)]).then(function(l){let f=l[0],u=l[1],m=l[2],g=l[3],p=l[4],d=[];for(let S=0,y=f.length;S<y;S++){let x=f[S],R=u[S],T=m[S],C=g[S],I=p[S];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let w=t._createAnimationTracks(x,R,T,C,I);if(w)for(let v=0;v<w.length;v++)d.push(w[v])}return new Mr(s,void 0,d)})}createNodeMesh(e){let A=this.json,t=this,i=A.nodes[e];return i.mesh===void 0?null:t.getDependency("mesh",i.mesh).then(function(s){let r=t._getNodeRef(t.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let a=0,c=i.weights.length;a<c;a++)o.morphTargetInfluences[a]=i.weights[a]}),r})}loadNode(e){let A=this.json,t=this,i=A.nodes[e],s=t._loadNodeShallow(e),r=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)r.push(t.getDependency("node",o[c]));let a=i.skin===void 0?Promise.resolve(null):t.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),a]).then(function(c){let h=c[0],l=c[1],f=c[2];f!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(f,Hv)});for(let u=0,m=l.length;u<m;u++)h.add(l[u]);return h})}_loadNodeShallow(e){let A=this.json,t=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=A.nodes[e],r=s.name?i.createUniqueName(s.name):"",o=[],a=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&o.push(a),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new ts:c.length>1?h=new kA:c.length===1?h=c[0]:h=new hA,h!==c[0])for(let l=0,f=c.length;l<f;l++)h.add(c[l]);if(s.name&&(h.userData.name=s.name,h.name=r),Tn(h,s),s.extensions&&Ti(t,h,s),s.matrix!==void 0){let l=new be;l.fromArray(s.matrix),h.applyMatrix4(l)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let A=this.extensions,t=this.json.scenes[e],i=this,s=new kA;t.name&&(s.name=i.createUniqueName(t.name)),Tn(s,t),t.extensions&&Ti(A,s,t);let r=t.nodes||[],o=[];for(let a=0,c=r.length;a<c;a++)o.push(i.getDependency("node",r[a]));return Promise.all(o).then(function(a){for(let h=0,l=a.length;h<l;h++)s.add(a[h]);let c=h=>{let l=new Map;for(let[f,u]of i.associations)(f instanceof it||f instanceof dA)&&l.set(f,u);return h.traverse(f=>{let u=i.associations.get(f);u!=null&&l.set(f,u)}),l};return i.associations=c(s),s})}_createAnimationTracks(e,A,t,i,s){let r=[],o=e.name?e.name:e.uuid,a=[];Gn[s.path]===Gn.weights?e.traverse(function(f){f.morphTargetInfluences&&a.push(f.name?f.name:f.uuid)}):a.push(o);let c;switch(Gn[s.path]){case Gn.weights:c=jt;break;case Gn.rotation:c=Qt;break;case Gn.translation:case Gn.scale:c=en;break;default:switch(t.itemSize){case 1:c=jt;break;case 2:case 3:default:c=en;break}break}let h=i.interpolation!==void 0?Lv[i.interpolation]:ci,l=this._getArrayFromAccessor(t);for(let f=0,u=a.length;f<u;f++){let m=new c(a[f]+"."+Gn[s.path],A.array,l,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let A=e.array;if(e.normalized){let t=Ph(A.constructor),i=new Float32Array(A.length);for(let s=0,r=A.length;s<r;s++)i[s]=A[s]*t;A=i}return A}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(t){let i=this instanceof Qt?Rh:rc;return new i(this.times,this.values,this.getValueSize()/3,t)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zv(n,e,A){let t=e.attributes,i=new et;if(t.POSITION!==void 0){let o=A.json.accessors[t.POSITION],a=o.min,c=o.max;if(a!==void 0&&c!==void 0){if(i.set(new E(a[0],a[1],a[2]),new E(c[0],c[1],c[2])),o.normalized){let h=Ph(Rs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new E,a=new E;for(let c=0,h=s.length;c<h;c++){let l=s[c];if(l.POSITION!==void 0){let f=A.json.accessors[l.POSITION],u=f.min,m=f.max;if(u!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(u[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(u[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(u[2]),Math.abs(m[2]))),f.normalized){let g=Ph(Rs[f.componentType]);a.multiplyScalar(g)}o.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}n.boundingBox=i;let r=new nt;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,n.boundingSphere=r}function Sd(n,e,A){let t=e.attributes,i=[];function s(r,o){return A.getDependency("accessor",r).then(function(a){n.setAttribute(o,a)})}for(let r in t){let o=Ch[r]||r.toLowerCase();o in n.attributes||i.push(s(t[r],o))}if(e.indices!==void 0&&!n.index){let r=A.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});i.push(r)}return Ge.workingColorSpace!==VA&&"COLOR_0"in t&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ge.workingColorSpace}" not supported.`),Tn(n,e),zv(n,e,A),Promise.all(i).then(function(){return e.targets!==void 0?Bv(n,e.targets,A):n})}var ze=n=>document.getElementById(n),NA=ze("screen"),Yn=ze("menu"),kv=ze("places"),Vv=ze("status"),bd=ze("bar"),Td=ze("pct"),Ih=ze("action"),qr=new Set,Bd=[],Nd=[],AA=window.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in window&&navigator.maxTouchPoints>0,vt=AA;vt&&document.body.classList.add("touch");var It=()=>new Promise(n=>requestAnimationFrame(()=>setTimeout(n,0))),ct=new kt,bA=new MA(innerWidth>innerHeight?84:96,1,.026,120);bA.rotation.order="YXZ";var Ie={x:0,y:0,yaw:0,pitch:0,height:1.56},on=Or.clamp,sA,Rn,Zn,rA,_t=-1,Yt=-1,Ei=!1,qn,pA=!0,qt=!AA,oc=0,Xr=!1,Fd=0,xt=1.56,Uh=!1,Bh=0,Qr="",eo=0,TA,hc,Kn,Pi=!0,ac=!0,pc=new Set,Ed=!1,JA=0,Rd=0,Xt=innerWidth>innerHeight?84:96,Is=Xt,Wn=0,Yr=!1,Di=!1,wA={id:null,cx:0,cy:0,x:0,y:0,max:48},At=new Map,Ri=0,Jn=new Array(28).fill(!0),Kr=new Float32Array(28).fill(1),$r=!0,Cd=new E,Pd=new E,Us=new Set,Od=[[3,2],[3,2],[1,2],[1,8],[8,12],[1,7],[1,6],[1,4],[1,5],[1,0],[5,9],[9,10],[10,11],[15,16],[16,17],[13,18],[5,9]],$n=[],Hd=()=>!1,Jr=[],En=null;function zd(){try{En??=new(window.AudioContext||window.webkitAudioContext)}catch{}}function kd(n){try{if(En||zd(),!En)return;En.state==="suspended"&&En.resume();let e=En.currentTime,A=En.createOscillator(),t=En.createGain();A.type="triangle",A.frequency.setValueAtTime(n?920:640,e),A.frequency.exponentialRampToValueAtTime(n?220:150,e+.028),t.gain.setValueAtTime(.14,e),t.gain.exponentialRampToValueAtTime(1e-4,e+.032),A.connect(t),t.connect(En.destination),A.start(e),A.stop(e+.035)}catch{}}var Gv=[.03,.034,.04],Zr,Vd=new kt,Wv=new pt(-1,1,1,-1,0,2);function rn(n,e){Vv.textContent=n,bd&&e!=null&&(bd.style.width=Math.round(on(e,0,1)*100)+"%"),Td&&e!=null&&(Td.textContent=Math.round(on(e,0,1)*100)+"%")}function gc(n){ze("loader").hidden=!1,rn(n,1)}window.addEventListener("error",n=>{ze("loader").hidden||gc("Error: "+(n.message||"unexpected script error"))});window.addEventListener("unhandledrejection",n=>{ze("loader").hidden||gc("Load error: "+(n.reason?.message||String(n.reason||"unknown")))});function Xv(){sA=new $a({canvas:NA,antialias:!1,alpha:!1,powerPreference:AA?"default":"high-performance"}),NA.addEventListener("webglcontextlost",s=>{s.preventDefault(),gc("Graphics memory ran low on this device. Tap reload to reopen the house.")},!1),sA.shadowMap.enabled=!0,sA.shadowMap.type=ta,sA.shadowMap.autoUpdate=!1,sA.shadowMap.needsUpdate=!1,sA.toneMapping=Vt,sA.outputColorSpace=fA;let n=sA.capabilities.maxTextureSize;n<8192&&console.warn("GPU maxTextureSize is",n,"(< 8192); baked light maps may downscale.");let e=sA.extensions.has("EXT_color_buffer_float"),A=sA.extensions.has("EXT_color_buffer_half_float");e&&sA.extensions.get("EXT_color_buffer_float"),A&&sA.extensions.get("EXT_color_buffer_half_float");let t=e||A;Rn=new DA(1,1,{type:t?WA:mt,depthTexture:new di(1,1),depthBuffer:!0});let i=new $t(Uint16Array.from(Vn.curve,Qs.toHalfFloat),Vn.curve.length,1,zn,WA);i.minFilter=i.magFilter=oA,i.needsUpdate=!0,Zn=new OA({depthTest:!1,depthWrite:!1,uniforms:{img:{value:Rn.texture},depth:{value:Rn.depthTexture},pixel:{value:new ne},projection:{value:new ne},hq:{value:1},aa:{value:0},glow:{value:null},glare:{value:new E},curve:{value:i},look:{value:new Le(...Vn.white,Vn.colour)}},defines:{CURVE_FROM:Vn.from.toFixed(1),CURVE_TO:Vn.to.toFixed(1),CURVE_SIZE:Vn.curve.length.toFixed(1)},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`}),Zr=new nc(AA),Vd.add(new ke(new dt(2,2),Zn)),Nh()}function Nh(){let n=window.innerWidth,e=window.innerHeight,t=Math.min(devicePixelRatio,qt?AA?2:1.2:AA?1.65:.85,(qt?1920:AA?1400:1250)/Math.max(1,n));Rn.samples=qt?Math.min(4,sA.capabilities.maxSamples):0,sA.setPixelRatio(t),sA.setSize(n,e,!1),Rn.setSize(NA.width,NA.height),Rn.dispose(),bA.aspect=n/Math.max(1,e),Fh(),Zn.uniforms.pixel.value.set(1/NA.width,1/NA.height),Zn.uniforms.hq.value=qt?1:0,Zn.uniforms.aa.value=Rn.samples===0?1:0,Zr.resize(NA.width,NA.height),Zn.uniforms.glow.value=Zr.texture,Zn.uniforms.glare.value.fromArray(Gv).divideScalar(Zr.small.length),pA=!0}function Fh(){bA.fov=Is,bA.updateProjectionMatrix();let n=2*Math.tan(bA.fov*Math.PI/360);Zn.uniforms.projection.value.set(n*bA.aspect,n),pA=!0}function qv(n){Kn=new ke(new vr(56,48,24),new st({map:n,side:GA,depthWrite:!1,fog:!1,toneMapped:!1})),Kn.renderOrder=10,Kn.frustumCulled=!1,ct.add(Kn)}function Yv(){ct.environment=rA.environment,TA=new gi(16775920,0,15,Math.PI/7.2,.42,1.6),TA.castShadow=!0,TA.shadow.mapSize.set(AA?512:1024,AA?512:1024),TA.shadow.bias=-4e-4,TA.shadow.normalBias=.02,TA.shadow.camera.near=.08,TA.shadow.camera.far=16,hc=new hA,ct.add(TA),ct.add(hc),TA.target=hc}function Zv(){!$r||!TA.intensity&&TA.shadow.map||(Cd.set(0,0,-1).applyQuaternion(bA.quaternion),Pd.set(1,0,0).applyQuaternion(bA.quaternion),TA.position.copy(bA.position).addScaledVector(Pd,.09),TA.position.y-=.08,hc.position.copy(bA.position).addScaledVector(Cd,5),sA.shadowMap.needsUpdate=!0,$r=!1)}function Gd(){rA.update(Kr,gt);for(let n of $n){let e=Kr[n.roomId];n.mat.emissiveIntensity=n.baseEmissive*e,n.mark.value=n.glow*e,n.baseColor&&n.mat.color.copy(n.baseColor).multiplyScalar(n.offDim+(1-n.offDim)*e)}}function xc(n){for(let{pane:e}of Ls)e.visible=!1;for(let e of $n)e.point&&(e.mesh.layers.mask=2);xc.flash=TA.intensity,TA.intensity=0,Kn&&Kn.position.copy(n)}function Wd(){for(let n of $n)n.point&&(n.mesh.layers.mask=1);TA.intensity=xc.flash}var Kv={14:4,19:15,20:15,18:17,21:10};function jn(n){return Kv[n]??n}var jr=n=>jl(jn(n)).some(e=>Jn[e]);function zh(){Nd.forEach((n,e)=>{if(!n)return;let A=jr(e);n.hidden=!Us.has(jn(e)),n.setAttribute("aria-pressed",String(A)),n.textContent=A?"\u{1F4A1}":"\u25CB",n.title=(A?"Turn OFF ":"Turn ON ")+Gt[e][0]+" light"});for(let n of Jr){let e=Jn[n.roomId];n.targetRot=e?.15:-.15;let A=n.bx-Ie.x,t=n.by-Ie.y;(AA||Math.hypot(A,t)>2.45||A*Math.sin(Ie.yaw)+t*Math.cos(Ie.yaw)<=0)&&(n.rocker.rotation.x=n.targetRot),n.ledMat.emissive.setHex(e?16767886:6035470),n.ledMat.emissiveIntensity=e?.95:.35}Ao()}function Ao(){let n=jn(Yt>=0?Yt:_t>=0?_t:3),e=ze("m-light"),A=ze("m-flash"),t=ze("m-crouch");e&&e.classList.toggle("active",jr(n)&&Us.has(n)),A&&A.classList.toggle("active",!!(TA&&TA.intensity>0)),t&&t.classList.toggle("active",Di)}function Oh(n,e){let A=jn(n);if(!Us.has(A)){Qr=Gt[n][0]+" has no lamp",eo=performance.now()+1200;return}Xd(jl(A),e,Gt[A][0]+" light")}function Xd(n,e,A){for(let t of n)Jn[t]=e,Kr[t]=+e;Pi=!0,JA=performance.now(),zh(),kd(e),Qr=A+"  \xB7  "+(e?"ON":"OFF"),eo=JA+1200}function Lh(n){for(let e of Us)Jn[e]=n,Kr[e]=+n;Kr[22]=+n,Pi=!0,JA=performance.now(),kd(n),n||(TA.intensity=16),Qr=n?"All room lights  \xB7  ON":"All room lights  \xB7  OFF (Flashlight ON)",eo=JA+1500,zh()}function qd(){TA.intensity=TA.intensity>0?0:16,JA=performance.now(),Qr="Flashlight  \xB7  "+(TA.intensity>0?"ON":"OFF"),eo=JA+1200,Ao(),pA=!0}var Ls=[],mc=new tc;function $v(n){gd(n,(e,A)=>rA.roomAt(e,A),new Set([...gt.map(e=>e.obj),Ci?.mesh,...$n.map(e=>e.mesh)]))}function Jv(n){let e=new Set([...gt.map(A=>A.obj),Ci?.mesh]);mc.add(ct,A=>{for(let t=A;t;t=t.parent)if(e.has(t))return 1.1;return 0}),ct.onBeforeRender=(A,t,i)=>mc.apply(i)}function Xn(n,e,A,t,i,s,r,o=0,a=!1){let c=new Es(a?new pi(i/2,48):new dt(i,s),{textureWidth:AA?512:1024,textureHeight:AA?360:720,color:13291728,clipBias:0,multisample:AA?0:4});c.material.fragmentShader=c.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","blendOverlay( base.rgb, color ), max(1.,.8*base.a)"),c.position.set(e,t,-A),c.rotation.y=r*Math.PI/180,c.rotation.x=o*Math.PI/180,c.visible=!1,Ls.push({pane:c,room:n}),ct.add(c)}var jv=new Set(["3,13","2,15","17,18","10,21","0,21","9,10","10,11","11,21","5,9","15,16","16,17","13,17","13,18","3,18"]);function Qv(n,e,A,t){return n>e&&([n,e]=[e,n]),jv.has(n+","+e)?!0:gt.some((i,s)=>{let[r,o]=Od[s];if(i.t<.01||Math.min(r,o)!==n||Math.max(r,o)!==e)return!1;let[a,c]=Vr(i,A,t,0);return Math.hypot(A-a,t-c)<.16})}function ey(n){let e=bA.position;if(!n.points){n.pane.updateWorldMatrix(!0,!1),n.pane.geometry.computeBoundingBox();let{min:t,max:i}=n.pane.geometry.boundingBox;n.points=[0,.17,.33,.5,.67,.83,1].map(s=>new E(t.x+(i.x-t.x)*s,(t.y+i.y)/2,.05))}let A=new E;return n.points.some(t=>{A.copy(t).applyMatrix4(n.pane.matrixWorld);let i=Math.ceil(Math.hypot(A.x-e.x,A.z-e.z)/.05),s=rA.roomAt(e.x,e.z);for(let r=1;r<=i;r++){let o=e.x+(A.x-e.x)*r/i,a=e.z+(A.z-e.z)*r/i,c=rA.roomAt(o,a);if(c===s||c===255||s===255){s=c;continue}if(!Qv(s,c,o,-a))return!1;s=c}return!0})}function Yd(){if(Ed)return;Ed=!0,Xn(2,1.218,-.124,1.327,.53,.905,0),Xn(6,1.28,6.8705,1.5675,.486,.781,0),Xn(6,.6915,6.42,.68,.688,1.188,90),Xn(8,2.017,1.11,1.519,.697,.815,-90),Xn(0,1.744,10.11,1.18,.35,.776,0),Xn(0,1.166,9.814,1.096,.337,.337,0,-6,!0),Xn(4,-2.386,1.485,.947,1.304,.368,180),Xn(5,-.801,6.9,1.24,1.002,.868,-90);let n=new dt(.394,2.225),e=new Es(ec([n,n.clone().translate(1.353,0,0)]),{textureWidth:AA?512:1024,textureHeight:AA?360:720,color:11383731,multisample:AA?0:4});e.position.set(-2.915,1.171,3.281),ct.add(e),Ls.push({room:13,pane:e});for(let{pane:A}of Ls){A.visible=!1;let t=A.onBeforeRender;A.onBeforeRender=function(...i){let s=Ls.filter(r=>r.pane.visible&&r.pane!==A);for(let r of s)r.pane.visible=!1;mc.pane=A;try{t.apply(this,i)}finally{mc.pane=null;for(let r of s)r.pane.visible=!0}}}}function Ay(){let n=new Pt(.082,.082,.0055),e=new Pt(.072,.072,.0045),A=new Pt(.053,.053,.002),t=new Pt(.049,.049,.0055),i=new Pt(.012,.0018,.0015);th.forEach(({room:s,label:r,at:[o,a,c],face:[h,l],size:f=[1,1]},u)=>{let m=new kA;m.position.set(o+h*.002,c,-(a+l*.002)),m.rotation.y=Math.atan2(h,-l),m.scale.set(...f,1);let g=new IA({color:2368031,roughness:.75,metalness:.02}),p=new IA({color:15460061,roughness:.36,metalness:.03}),d=new IA({color:15920870,roughness:.3,metalness:.03}),S=new IA({color:16184300,roughness:.26,metalness:.03}),y=new ke(n,p);y.position.z=.0025;let x=new ke(e,d);x.position.z=.0052;let R=new ke(A,g);R.position.z=.007;let T=new kA;T.position.z=.0082,T.rotation.x=.15;let C=new ke(t,S),I=new IA({color:2630946,emissive:16767886,emissiveIntensity:.95,roughness:.35}),w=new ke(i,I);w.position.set(0,-.017,.0028),T.add(C,w),m.add(y,x,R,T),ct.add(m);for(let v of[g,p,d,S,I])rA.hook(v,rA.spots[u]);Jr.push({roomId:s,label:r,bx:o,by:a,bz:c,nx:h,ny:l,group:m,rocker:T,targetRot:.15,rimMat:d,ledMat:I})});for(let{group:s,name:r,at:[o,a,c],face:[h,l],reach:f}of cd){let u=new IA;Jr.push({roomId:s,label:r,screen:!0,reach:f,bx:o,by:a,bz:c,nx:h,ny:l,group:null,rocker:new kA,targetRot:0,rimMat:u,ledMat:u})}}var Cs=null;function Zd(){let{x:n,y:e,height:A,yaw:t,pitch:i}=Ie,s=Math.cos(i),r=Math.sin(i),o=Math.sin(t)*s,a=Math.cos(t)*s,c=r,h=null,l=9;for(let g of Jr){let p=g.bx-n,d=g.by-e,S=g.bz-A,y=Math.hypot(p,d,S);if(y>2.45||y<.1)continue;let x=(p*o+d*a+S*c)/y,R=y*Math.sqrt(Math.max(0,1-x*x)),T=-(p*g.nx+d*g.ny)/Math.max(.001,Math.hypot(p,d));if(x<(vt||g.reach?.88:.92)||R>(g.reach??(vt?.24:.18))||T<.08)continue;let C=R+.15*y;C<l&&(l=C,h=g)}if(h)return{type:"switch",sw:h};let f=null,u=3,m=[[9],[2,3,5,6,7,8,9],[0,1,2],[0,1,15],[7],[8,10,16],[6],[5],[3,4],[10,11,16],[11,12],[12],[4],[0,1,15],[],[13],[13,14],[14],[15],[],[],[]];for(let g of m[Yt]||[]){let p=gt[g],d=p.x+.5*p.dx-n,S=p.y+.5*p.dy-e,[y,x]=Vr(p,n,e),R=Math.max(.001,Math.hypot(d,S)),T=(d*Math.sin(t)+S*Math.cos(t))/R,C=((y-n)*Math.sin(t)+(x-e)*Math.cos(t))/Math.max(.001,Math.hypot(n-y,e-x));if(Math.max(T,C)<.73||R>1.67)continue;let I=Math.min(R,Math.hypot(n-y,e-x))+.82*(1-Math.max(T,C));I<1.61&&I<u&&(f=p,u=I)}return f?{type:"door",door:f}:null}var Kd=n=>n.label+(/(lights|chandelier|strip|lamp|screen)$/.test(n.label)?"":" light");function uc(){let n=Zd();if(!n)return!1;if(n.type==="switch"){let{roomId:e}=n.sw;return Xd(ad(e),!Jn[e],Kd(n.sw)),!0}return n.door.on=!n.door.on,pA=!0,!0}function ty(n){for(let e of gt){if(e.t===+e.on)continue;let A=e.t+on(+e.on-e.t,-n*1.61,n*1.61),[t,i]=Vr(e,Ie.x,Ie.y,A);Math.hypot(Ie.x-t,Ie.y-i)<Zl+.019?(e.on=!e.on,Fd=performance.now()+1300):(e.t=A,e.obj.rotation.y=(e.t-e.init)*e.angle,Pi=!0,$r=!0,pc.add(e)),pA=!0}}var Ci;function ny(n){n.scene.updateMatrixWorld(!0);let e=new Map,A=[],t=new IA({name:"hammered door glass",color:9083030,roughness:.16,metalness:0,side:_A});t.userData.thick=!0;let i=new KA({name:"window glass",color:0,roughness:.04,metalness:0,ior:1.8,transparent:!0,blending:Pr,depthWrite:!1,side:_A}),s=(a,c)=>{a.geometry.computeBoundingBox();let h=new E;a.geometry.boundingBox.getCenter(h).applyMatrix4(a.matrixWorld);let l=h.x,f=-h.z;return/dining bulb/i.test(c)?$l:/Foyer shafts/i.test(c)?Jl:/\.001/i.test(c)&&f>-6.6&&f<-2.4&&l<0||l<-.55&&l>-4&&f>-6.5&&f<-2.54?13:jn(Yl(l,f))},r=a=>{let c=a.attributes.position,h=a.index,l=new E,f=new E,u=new E,m=0;for(let g=0;g<(h?h.count:c.count);g+=3)l.fromBufferAttribute(c,h?h.getX(g):g),f.fromBufferAttribute(c,h?h.getX(g+1):g+1).sub(l),u.fromBufferAttribute(c,h?h.getX(g+2):g+2).sub(l),m+=f.cross(u).length()/2;return m},o=(a,c,h,l=.22)=>{let f=a.material,u=f.userData.mark={value:0};$n.push({mesh:a,mat:f,mark:u,flux:r(a.geometry)*h*(.2126*f.emissive.r+.7152*f.emissive.g+.0722*f.emissive.b),roomId:c,baseEmissive:h,point:!/Cove|led/i.test(a.material.name),baseColor:a.material.color?a.material.color.clone():null,offDim:l})};n.scene.traverse(a=>{if(a.isLight){A.push(a);return}let c=n.parser.associations.get(a)?.nodes,h=n.parser.json.nodes[c]?.name||a.userData.name||a.parent?.userData.name||"";if(h&&!e.has(h)&&e.set(h,a),h==="Silk / balcony sliding net"&&(Ci={mesh:a,center:a.position.x}),!a.isMesh)return;let l=a.material,f=l.name==="TerraceSpeckle";l.map&&(l.map.anisotropy=Math.min(f?2:AA?4:6,sA.capabilities.getMaxAnisotropy())),l.normalMap&&(l.normalMap.anisotropy=Math.min(f?1:AA?2:3,sA.capabilities.getMaxAnisotropy()));let u=l.color;if("transmission"in l&&l.transmission>0&&Math.min(u.r,u.g,u.b)>.88&&l.roughness<.1&&l.name!=="living_walls_bead"&&(Object.assign(l,{transmission:0,transparent:!0,opacity:.04,roughness:.03,ior:1.8,depthWrite:!1}),u.setRGB(0,0,0),l.userData.glass=!0),"transmission"in l&&l.transmission>0&&(l.transmission=0,l.transparent=!0,l.opacity=l.name==="k7JugPET"?.45:l.name==="living_walls_drop"?.58:l.name.includes("Smoke")||l.name==="Hammered"||l.name==="Wash6Ripple"||l.name==="frost"?.56:.16,l.depthWrite=!1,l.envMapIntensity=1.55,a.castShadow=!1),(l.name==="living_walls_goldplate"||l.name==="living_walls_goldrim"||l.name==="chrome"||l.name==="bathChrome"||l.name==="foyerChrome"||l.name==="silverFrame"||l.name==="Brushed"||l.name==="screen"||l.name==="Oak"||l.name==="Stone"||l.name==="BathTile"||l.name==="Kitchen6Marble")&&(l.envMapIntensity=l.name==="living_walls_goldplate"||l.name==="screen"?1.5:1.15),a.castShadow=!["light","Sky","blue","glass","frost","chrome","living_walls_goldplate","living_walls_goldrim","living_walls_rose","living_walls_drop","living_walls_bead","living_walls_goldcap"].includes(l.name)&&!/pendant|chandelier|ceiling rose|stepped plaster medallion/i.test(h),a.receiveShadow=!0,l.name==="Void"||/^Light switches/i.test(h)||/^Light switches/i.test(a.parent?.name||"")){a.visible=!1;return}if(["Hammered","frost","Wash6Ripple"].includes(l.name)&&/ leaf$/.test(h)){a.material=t,a.castShadow=!1;return}if(l.name==="night"){a.material=i,a.castShadow=!1,a.receiveShadow=!1;return}if(l.name==="Sky"&&(a.castShadow=!1,a.receiveShadow=!1,l.side=_A,l.map&&(a.material=new st({map:l.map,side:_A}))),(l.name==="Lace"||l.name==="v7_living_sheer"||l.name==="v7_foyer_voile"||l.name==="v7_kitchen_sheer_leaf"||l.name==="living_walls_voile"||l.name==="living_walls_satin"||l.name==="parlour_folding_lace")&&(l.emissive&&(l.emissive.setHex(0),l.emissiveIntensity=0),(l.name==="Lace"||l.name==="v7_living_sheer"||l.name==="v7_foyer_voile"||l.name==="v7_kitchen_sheer_leaf")&&(l.transparent=!0,l.opacity=l.name==="v7_foyer_voile"?.86:l.name==="v7_kitchen_sheer_leaf"?.66:l.name==="Lace"?.84:.95,l.depthWrite=l.opacity>.9,l.side=_A,l.forceSinglePass=!0,a.castShadow=!1)),l.name==="Hammered"&&(l.transparent=!0,l.opacity=.72,l.roughness=.2,l.depthWrite=!1,l.side=_A,a.castShadow=!1),l.transparent&&l.opacity<.85&&(l.depthWrite=!1,a.castShadow=!1),l.name==="Souvenirs"&&(l.roughness=.43),["GiltDial","MapleKeys","MaroonUnit","DoorInsert","CameraWood","LogSlice"].includes(l.name)&&(l.roughness=.56,"clearcoat"in l&&(l.clearcoat=.04)),l.name==="ice"&&/fluted blue glass/.test(h)){a.material=new IA({name:"ice",color:7314872,emissive:9819391,roughness:.2,side:_A}),a.material.userData.extra={key:"flutes",apply(g){g.vertexShader=`varying vec2 vLocalXZ;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLocalXZ=position.xz;`),g.fragmentShader=`varying vec2 vLocalXZ;
`+g.fragmentShader.replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          totalEmissiveRadiance*=.79+.79*smoothstep(.13,.238,length(vLocalXZ))+.13*cos(36.*atan(vLocalXZ.y,vLocalXZ.x));
        `)}},o(a,2,1,1);return}if(/^desk_screen_/.test(l.name)){let g=l.clone();a.material=g,g.emissiveMap=g.map,g.map=null,g.emissive.set(16777215),g.color.setRGB(.012,.012,.014),g.roughness=.22,g.emissiveIntensity=1.15,o(a,ld(l.name),1.15,1),Object.assign($n.at(-1),{screen:!0,point:!1});return}let m=/Pendant|Bedroom light|opal ceiling|Gallery ceiling|surface lamp|exterior oval lamp|lamp holder|Foyer shafts/i.test(h);if((["light","living_walls_led","lightCove","milkGlass","sconce","fluoro","opal","honeyGlass","living_walls_drop","living_walls_plate"].includes(l.name)||l.name==="white"&&m)&&!/Television|Cable management/i.test(h)){let g=l.clone();a.material=g;let p=g.emissiveIntensity||0,d=.25;l.name==="light"?(g.emissive.set(16774622),p=5.1,d=.18):l.name==="living_walls_led"?(g.emissive.set(16774885),p=Math.max(p,2.4),d=.16):l.name==="white"&&/Pendant|dining bulb/i.test(h)?(g.emissive.set(16773078),p=.49,d=.28):l.name==="honeyGlass"?(g.emissive.set(16761429),p=.49,d=.35):l.name==="living_walls_drop"?(g.envMapIntensity=1.58,g.roughness=.12,p=.36,d=.45):l.name==="living_walls_plate"?(g.emissive.set(16760652),p=.28,d=.65):l.name==="lightCove"?(p=Math.max(p,3.4),d=.18):l.name==="opal"||l.name==="milkGlass"||l.name==="fluoro"?(p=Math.max(p,1.6),d=.22):d=.32,g.emissiveIntensity=p,o(a,s(a,h),p,d)}if(l.name==="mirror"&&(l.roughness=.18,l.envMapIntensity=1.52),(l.name==="study_arm_grey"||l.name==="study_arm_side")&&(l.envMapIntensity=1.55),l.name==="study_notes"&&l.color.setRGB(.96,.927,.81),l.name==="parlour_folding_lace"&&(l.alphaTest=.17,l.depthWrite=!0,l.side=_A,l.forceSinglePass=!0),l.name==="blue"||l.name==="v7_foyer_zapper"){let g=l.clone();a.material=g,l.name==="blue"?g.emissive.set(15615):(g.emissive.set(16777215),g.emissiveMap||(g.emissiveMap=g.map)),g.emissiveIntensity=l.name==="blue"?2:5,o(a,22,g.emissiveIntensity,.3)}});for(let a of A)a.parent?.remove(a);for(let a of $n){let c=rA.lampPower(a.roomId),h=$n.reduce((l,f)=>l+(f.roomId===a.roomId?f.flux:0),0);a.glow=a.mat.transparent||!h?0:a.roomId===22?5:2+Math.min(150,4*Math.PI*c/h),a.screen&&(a.glow=.5)}gt.forEach((a,c)=>{if(a.obj=e.get(a.label+" / "+(c===1?"paired":"hinged")+" leaf"),!a.obj)throw Error("Missing door "+a.label)}),ct.add(n.scene)}function iy(n){let e=new Set,A=t=>{!t||e.has(t)||(e.add(t),t.onUpload(function(){this.array=null}))};n.traverse(t=>{if(!t.isMesh||!t.geometry)return;let i=t.geometry;i.boundingSphere||i.computeBoundingSphere(),i.boundingBox||i.computeBoundingBox();for(let s in i.attributes)A(i.attributes[s]);A(i.index)})}function cc(n){kh(),$r=!0,JA=performance.now();let[,e,A,t,i,s]=Gt[n];for(let r of gt){let o=(n===17||n===18)&&r===gt[14]?1:r.init;r.t!==o&&(Pi=!0,pc.add(r)),r.on=!!o,r.t=o,r.obj.rotation.y=(o-r.init)*r.angle}if(Object.assign(Ie,{x:e,y:A,yaw:Math.atan2(t-e,i-A),pitch:s,height:Uh?xt:n===7?1.29:xt}),_t=n,Yt=-1,pA=!0,Bh=0,Di=!1,Ds(!1),ze("room").textContent=Gt[n][0],Ao(),NA.focus(),rA&&rA.queue.length){let r=jn(n),o=rA.queue.indexOf(r);o>0&&(rA.queue.splice(o,1),rA.queue.unshift(r),rA.step=0)}}function Ds(n){Yn.hidden=!n,n&&(document.exitPointerLock?.(),kh()),Bd.forEach((e,A)=>e.setAttribute("aria-current",String(A===_t)))}function kh(){qr.clear(),qn=null,Yr=!1,At.clear(),Ri=0,wA.id=null,wA.x=wA.y=0,Hh()}function lc(n,e){if(!n&&!e)return;JA=performance.now();let A=Is/Math.max(30,Xt);Ie.yaw+=n*.0022*A,Ie.pitch=on(Ie.pitch-e*.0022*A,-1.47,1.47),pA=!0}function Hh(){let n=ze("joy-knob");n&&(n.style.transform=`translate(${wA.x*wA.max}px, ${wA.y*wA.max}px)`)}function sy(){let n=ze("joy-pad");if(n){let t=s=>{let r=n.getBoundingClientRect(),o=r.left+r.width/2,a=r.top+r.height/2,c=s.clientX-o,h=s.clientY-a,l=Math.hypot(c,h);l>wA.max&&(c=c/l*wA.max,h=h/l*wA.max),wA.x=c/wA.max,wA.y=h/wA.max,Hh()};n.addEventListener("pointerdown",s=>{if(Yn.hidden){s.preventDefault(),s.stopPropagation(),JA=performance.now(),wA.id=s.pointerId;try{n.setPointerCapture(s.pointerId)}catch{}t(s)}}),n.addEventListener("pointermove",s=>{s.pointerId===wA.id&&(s.preventDefault(),s.stopPropagation(),JA=performance.now(),t(s))});let i=s=>{s.pointerId===wA.id&&(wA.id=null,wA.x=wA.y=0,Hh())};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i)}ze("m-use")?.addEventListener("click",t=>{t.stopPropagation(),uc()}),ze("m-flash")?.addEventListener("click",t=>{t.stopPropagation(),qd()}),ze("m-light")?.addEventListener("click",t=>{t.stopPropagation();let i=jn(Yt>=0?Yt:_t>=0?_t:3);Oh(i,!jr(i))}),ze("m-crouch")?.addEventListener("click",t=>{t.stopPropagation(),Di=!Di,Ao(),pA=!0});let e=ze("fullscreen");e&&(document.documentElement.requestFullscreen?(e.onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.().catch(()=>{})},document.addEventListener("fullscreenchange",()=>{e.textContent=document.fullscreenElement?"Exit Full":"Fullscreen"})):e.hidden=!0);let A=ze("touch-toggle");A&&(A.textContent=vt?"Touch HUD: ON":"Touch HUD: OFF",A.onclick=()=>{vt=!vt,document.body.classList.toggle("touch",vt),A.textContent=vt?"Touch HUD: ON":"Touch HUD: OFF"})}function ry(){let n=[7,9,1,2,4,6,5,3,10,11,8,12,13,14,15,16,17,18,19,20,21,22],e=["07","09","01","02","04","06","05","03","10","11","08","12","13","14","15","16","17","18","19","20","21","22"];Gt.forEach(([u],m)=>{let g=document.createElement("div");g.className="place-row",g.style.order=n[m];let p=document.createElement("button");p.className="jump",p.innerHTML="<span>"+e[m]+"</span>"+u,p.onclick=()=>cc(m);let d=document.createElement("button");d.className="sw",d.setAttribute("aria-pressed","true"),d.textContent="\u{1F4A1}",d.title="Toggle "+u+" light",d.onclick=S=>{S.stopPropagation(),Oh(m,!jr(m))},g.appendChild(p),g.appendChild(d),Bd.push(p),Nd.push(d),kv.appendChild(g)});let A=ze("fov");A.value=String(Math.round(Xt));let t=()=>{Xt=Number(A.value),Is=on(Xt-(Xt-34)*(Yr?Math.max(Wn,.72):Wn),32,Xt),ze("degrees").textContent=Xt+"\xB0",Fh()};A.oninput=t,t(),ze("all-on").onclick=()=>Lh(!0),ze("all-off").onclick=()=>Lh(!1);let i=ze("eye"),s=ze("heightval"),r=(u,m=!0)=>{xt=on(Number(u),.5,2.35),m&&(Uh=!0),i&&(i.value=xt.toFixed(2)),s&&(s.textContent=xt.toFixed(2)+" m"),pA=!0};i&&(i.value=xt.toFixed(2),s&&(s.textContent=xt.toFixed(2)+" m"),i.oninput=()=>{r(i.value,!0),Ie.height=xt}),ze("rooms").onclick=()=>Ds(!0),ze("close").onclick=()=>Ds(!1);let o=ze("quality");o.textContent=qt?"High detail":"Performance",o.onclick=()=>{qt=!qt,qt&&Yd(),o.textContent=qt?"High detail":"Performance",Nh()},ze("reset").onclick=()=>cc(_t),sy(),window.addEventListener("resize",Nh),window.addEventListener("blur",kh),window.addEventListener("keydown",u=>{if(!(u.ctrlKey||u.metaKey||u.altKey)){if(u.code==="Escape"){Ds(!1);return}if(u.code==="KeyM"&&!u.repeat){Ds(Yn.hidden);return}if(Yn.hidden){if(u.code==="KeyR"){cc(3);return}if(u.code==="KeyH"&&!u.repeat){Xr=!Xr,pA=!0;return}if(u.code==="KeyE"&&!u.repeat&&uc(),u.code==="KeyF"&&!u.repeat){qd();return}if(u.code==="KeyL"&&!u.repeat){let m=jn(Yt>=0?Yt:_t>=0?_t:3);Oh(m,!jr(m));return}if(u.code==="KeyK"&&!u.repeat){let m=[...Us].some(g=>Jn[g]);Lh(!m);return}(u.code.startsWith("Arrow")||u.code==="PageUp"||u.code==="PageDown")&&u.preventDefault(),qr.add(u.code)}}}),window.addEventListener("keyup",u=>qr.delete(u.code)),document.addEventListener("pointerlockchange",()=>{Ei=document.pointerLockElement===NA,qn=null,document.body.classList.toggle("playing",Ei),ze("start").textContent=Ei?"Mouse to look":"Click to look around",Ei||(qr.clear(),Xr=!1),oc=performance.now()}),NA.addEventListener("contextmenu",u=>u.preventDefault()),NA.addEventListener("pointerdown",u=>{if(!Yn.hidden){Ds(!1);return}if(u.pointerType==="touch"){vt||(vt=!0,document.body.classList.add("touch")),u.preventDefault(),JA=performance.now();try{NA.setPointerCapture(u.pointerId)}catch{}if(At.set(u.pointerId,{x:u.clientX,y:u.clientY,t:JA,moved:0,tap:!0}),At.size>=2){for(let p of At.values())p.tap=!1;let[m,g]=[...At.values()];Ri=Math.hypot(m.x-g.x,m.y-g.y)}return}if(u.button===2){Yr=!0,pA=!0;return}if(Ei){u.button===0&&uc();return}if(qn={x:u.clientX,y:u.clientY},u.pointerType==="mouse")try{NA.requestPointerLock?.()?.catch(()=>{})}catch{}}),NA.addEventListener("pointermove",u=>{if(u.pointerType==="touch"){let m=At.get(u.pointerId);if(!m)return;u.preventDefault(),JA=performance.now();let g=u.clientX-m.x,p=u.clientY-m.y;if(m.moved+=Math.hypot(g,p),m.x=u.clientX,m.y=u.clientY,At.size===2){let[d,S]=[...At.values()],y=Math.hypot(d.x-S.x,d.y-S.y);Ri>0&&(Wn=on(Wn+(y-Ri)*.004,0,1),pA=!0),Ri=y}else At.size===1&&lc(g*1.55,p*1.45);return}});let a=u=>{let m=At.get(u.pointerId);if(m){if(At.delete(u.pointerId),JA=performance.now(),At.size<2&&(Ri=0),At.size===2){let[g,p]=[...At.values()];Ri=Math.hypot(g.x-p.x,g.y-p.y)}u.type==="pointerup"&&m.tap&&m.moved<8&&JA-m.t<260&&Yn.hidden&&uc()}};NA.addEventListener("pointerup",a),NA.addEventListener("pointercancel",a),NA.addEventListener("lostpointercapture",a),window.addEventListener("pointerup",u=>{u.button===2&&(Yr=!1,pA=!0),qn=null}),NA.addEventListener("wheel",u=>{Yn.hidden&&(u.preventDefault(),Wn=on(Wn+(u.deltaY<0?.14:-.14),0,1),pA=!0)},{passive:!1}),document.addEventListener("pointermove",u=>{u.pointerType!=="touch"&&(Ei?lc(u.movementX,u.movementY):qn&&(lc(u.clientX-qn.x,u.clientY-qn.y),qn={x:u.clientX,y:u.clientY}))}),cc(3),Pi=!1,ac=!1,AA&&rA.stale({x:Ie.x,y:Ie.height,z:-Ie.y},[...Array(22).keys()].filter(u=>u!==3));let c=performance.now(),h=!0,l=null;function f(u){let m=on((u-c)*.001,.001,.084);c=u;let g=X=>Number(qr.has(X)),p=g("KeyW")-g("KeyS"),d=g("KeyD")-g("KeyA"),S=g("ArrowRight")-g("ArrowLeft"),y=g("ArrowDown")-g("ArrowUp");(S||y)&&lc(S*m*715,y*m*509);let x=-wA.y,R=wA.x,T=Math.hypot(x,R);if(p||d){let X=m*(g("ShiftLeft")?2.74:g("KeyC")||Di?.838:1.565)/Math.hypot(p,d),L=Math.sin(Ie.yaw),Y=Math.cos(Ie.yaw);Kl(Ie,(p*L+d*Y)*X,(p*Y-d*L)*X),pA=!0}else if(T>.08){let X=Di?.95:(T>.86?2.45:1.65)*Math.min(1,T),L=m*X/T,Y=Math.sin(Ie.yaw),Ae=Math.cos(Ie.yaw);Kl(Ie,(x*Y+R*Ae)*L,(x*Ae-R*Y)*L),pA=!0}let C=(g("KeyQ")||g("PageUp")||g("BracketRight")||g("Equal"))-(g("KeyZ")||g("PageDown")||g("BracketLeft")||g("Minus"));C&&(r(xt+C*m*.85,!0),Ie.height=xt,Bh=u+1100,oc=u);let I=g("KeyC")||Di?Math.max(.42,xt-.53):_t===7&&!p&&!d&&T<=.08&&!Uh?1.29:xt;Math.abs(I-Ie.height)>.002&&(Ie.height+=(I-Ie.height)*Math.min(1,m*12),pA=!0);let w=Yr||g("KeyV")?Math.max(Wn,.72):Wn,v=on(Xt-(Xt-34)*w,32,Xt);Math.abs(v-Is)>.03&&(Is+=(v-Is)*Math.min(1,m*10),Fh());for(let X of Jr){let L=X.targetRot-X.rocker.rotation.x;Math.abs(L)>.002&&(X.rocker.rotation.x+=L*Math.min(1,m*20),pA=!0)}ty(m),Hd(bA.position)&&(pA=!0),Pi?(Gd(),Pi=!1,ac=!0,pA=!0):ac&&(rA.stale({x:Ie.x,y:Ie.height,z:-Ie.y},[...pc].flatMap(X=>Od[gt.indexOf(X)])),pc.clear(),ac=!1);let D=pA||At.size>0||T>.08||u-JA<350;if(rA.queue.length&&!D&&(!AA||u-Rd>90)&&(Rd=u,rA.capture(ct,xc,Wd)&&(pA=!0)),pA){if(Ci){let Y=Math.min(1,gt[15].t*2.6);Ci.mesh.position.x=Ci.center-.618*Y,Ci.mesh.scale.x=1-.85*Y}(bA.position.x!==Ie.x||bA.position.y!==Ie.height||bA.position.z!==-Ie.y||bA.rotation.x!==Ie.pitch||bA.rotation.y!==-Ie.yaw)&&($r=!0),bA.position.set(Ie.x,Ie.height,-Ie.y),bA.rotation.set(Ie.pitch,-Ie.yaw,0,"YXZ"),Kn&&Kn.position.copy(bA.position),Zv();let X=Yl(Ie.x,Ie.y);_t===7&&X===1&&Ie.x>-.1&&Math.abs(Ie.y-3.56)<.28&&(X=7),X!==Yt&&(Yt>=0&&(_t=X),Yt=X,ze("room").textContent=Gt[_t][0],Ao(),oc=u),l=Zd();let L=l?.type==="switch"?l.sw:null;L!==Cs&&(Cs&&(Cs.rimMat.emissive.setHex(0),Cs.rimMat.emissiveIntensity=0),L&&(L.rimMat.emissive.setHex(15910509),L.rimMat.emissiveIntensity=.32),Cs=L);for(let Y of Ls)Y.pane.visible=qt&&ey(Y);sA.setRenderTarget(Rn),sA.render(ct,bA),Zr.render(sA,Rn),sA.setRenderTarget(null),sA.render(Vd,Wv),pA=!1,h&&(ze("loader").hidden=!0,ze("cover").hidden=!0,ze("ui").hidden=!1,h=!1)}let k=Cs,H=ze("point");H&&(H.classList.toggle("hover-sw",!!k),H.classList.toggle("hover-door",l?.type==="door"));let G=ze("m-use");if(G){G.classList.toggle("ready-sw",!!k),G.classList.toggle("ready-door",l?.type==="door");let X=k?(k.screen?"Screen ":"Light ")+(Jn[k.roomId]?"OFF":"ON"):l?.type==="door"?l.door.on?"Close":"Open":"Use";G.textContent!==X&&(G.textContent=X)}let $="";if(u<Fd)$="Step back to swing the door";else if(u<eo)$=Qr;else if(u<Bh)$="Eye height  \xB7  "+xt.toFixed(2)+" m";else if(l)if(l.type==="switch"){let X=Jn[l.sw.roomId];$=(vt?"Tap \xB7 ":"E / Click \xB7 ")+Kd(l.sw)+" ("+(X?"ON \u2192 OFF":"OFF \u2192 ON")+")"}else{let X=l.door;$=(vt?"Tap \xB7 ":"E \xB7 ")+(X.on?"Close ":"Open ")+(X.label.toLowerCase()+(X.label==="Living doors"||X.label==="Laundry shutter"?"":" door")).replace("door door","door")}(Xr||!Yn.hidden)&&($=""),Ih.textContent!==$&&(Ih.textContent=$,Ih.hidden=!$);let W=Xr||!vt&&Ei&&u-oc>4050;document.body.classList.toggle("quiet",W),requestAnimationFrame(f)}f(performance.now())}async function Ps(n,e){let A=await fetch(n);if(!A.ok)throw Error(`HTTP ${A.status} loading ${n}`);if(!A.body){let a=new Uint8Array(await A.arrayBuffer());return e(a.byteLength),a}let t=A.body.getReader(),i=[],s=0;for(;;){let{done:a,value:c}=await t.read();if(a)break;i.push(c),s+=c.byteLength,e(c.byteLength)}let r=new Uint8Array(s),o=0;for(let a of i)r.set(a,o),o+=a.byteLength;return r}async function Dd(n){let e=new Blob(n).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(e).arrayBuffer()}async function fc(n,e="image/webp"){let A=new Blob([n],{type:e});if(typeof createImageBitmap=="function")try{return await createImageBitmap(A)}catch{}let t=URL.createObjectURL(A),i=new Image;i.decoding="async",i.src=t;try{await i.decode()}finally{URL.revokeObjectURL(t)}return i}function dc(n){if(n)if(typeof n.close=="function")try{n.close()}catch{}else typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement&&(n.src="")}var Id={9728:xA,9729:oA,9984:fs,9985:On,9986:wn,9987:ot},Ld={33071:Tt,33648:Nn,10497:Rt};function oy(){return n=>({name:"WEB_TEXTURE_PACK",loadTexture(e){let A=n.json,t=A.textures[e],i=t.source;if(i===void 0)return null;let s=A.images[i]||{},r=(A.samplers||[])[t.sampler]||{},o=new dA;return o.flipY=!1,o.name=t.name||s.name||"",o.magFilter=Id[r.magFilter]||oA,o.minFilter=Id[r.minFilter]||ot,o.wrapS=Ld[r.wrapS]||Rt,o.wrapT=Ld[r.wrapT]||Rt,o.generateMipmaps=o.minFilter!==xA&&o.minFilter!==oA,o.userData.imgIdx=i,n.associations.set(o,{textures:e}),Promise.resolve(o)}})}async function ay(n,e,A){let i=new DataView(n.buffer,n.byteOffset,n.byteLength).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),r=4+i,o=new Map,a=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","clearcoatMap","clearcoatNormalMap","clearcoatRoughnessMap","specularColorMap","specularIntensityMap","transmissionMap","thicknessMap","sheenColorMap","sheenRoughnessMap"];e.traverse(l=>{if(!l.isMesh||!l.material)return;let f=Array.isArray(l.material)?l.material:[l.material];for(let u of f)for(let m of a){let g=u[m];if(g&&g.userData&&g.userData.imgIdx!==void 0){let p=g.userData.imgIdx,d=o.get(p);d||(d=new Set,o.set(p,d)),d.add(g)}}});let c=[...o.keys()],h=AA?6:16;for(let l=0;l<c.length;l+=h){let f=c.slice(l,l+h),u=await Promise.all(f.map(async m=>{let[g,p,d]=s[m],S=await fc(n.subarray(r+g,r+g+p),d);return[m,S]}));for(let[m,g]of u){let p=[...o.get(m)];for(let d of p)d.image=g,d.needsUpdate=!0;for(let d of p)sA.initTexture(d);dc(g)}A(Math.min(c.length,l+f.length),c.length),await It()}}async function cy(){Xv(),rn("Loading manifest\u2026",.01);let n=await(await fetch("assets/manifest.json")).json(),e=AA&&Array.isArray(n.modelMobileParts)&&n.modelMobileParts.length>0&&!!n.lightMobile,A=e?n.modelMobileParts:n.modelParts,t=e?n.lightMobile:n.light,i=AA?n.skyMobile:n.skyDesktop,s=AA?n.texturesMobile:n.texturesDesktop,r=A.reduce((v,D)=>v+D.bytes,0)+s.bytes+t.bytes+n.flat.bytes+n.corner.bytes+i.bytes,o=0,a=v=>{o+=v;let D=(o/1e6).toFixed(1),k=(r/1e6).toFixed(1);rn(`Downloading house\u2026 ${D} / ${k} MB`,.02+.66*(o/Math.max(1,r)))},[c,h,l,f,u,m]=await Promise.all([Promise.all(A.map(v=>Ps(v.file,a))),Ps(s.file,a),Ps(t.file,a),Ps(n.flat.file,a),Ps(n.corner.file,a),Ps(i.file,a)]);rn("Uploading baked light maps\u2026",.7),await It();let g=await fc(f,"image/webp");f=null;let p=Gr(g);sA.initTexture(p),dc(g),g=null,await It(),g=await fc(u,"image/webp"),u=null;let d=Gr(g);sA.initTexture(d),dc(g),g=null,await It(),g=await fc(m,"image/webp"),m=null;let S=new dA(g);S.colorSpace=fA,S.mapping=us,S.minFilter=oA,S.magFilter=oA,S.generateMipmaps=!1,S.anisotropy=Math.min(AA?2:8,sA.capabilities.getMaxAnisotropy()),S.needsUpdate=!0,sA.initTexture(S),dc(g),g=null,qv(S),rn("Decompressing 3D geometry\u2026",.75),await It();let y=await Dd(c);c.length=0,c=null,rn("Building 3D rooms\u2026",.8),await It();let x=new sc;x.register(oy());let R=await x.parseAsync(y,"");y=null,await It(),rn("Preparing room lighting\u2026",.83),await It();let T=await Dd([l]);l=null,rA=new Qa(sA,T,0,p,d,{probeSize:AA?128:256,flatScale:AA?.75:1,fast:AA}),Us=new Set(rA.head.lamps.map(v=>v.group).filter(v=>v!==22)),ny(R),e?rA.attachBaked(R):rA.attach(R),T=null,R.parser?.cache?.removeAll(),R.parser=null;let C=R.scene;R=null,e||$v(C),iy(C),await It(),Yv(),qt&&Yd(),Ay(),Hd=_d(ct,rA,th.length),zh(),Jv(C),Gd(),rn("Loading textures\u2026 0%",.86),await It(),await ay(h,C,(v,D)=>{rn(`Loading textures\u2026 ${v} / ${D}`,.86+.09*(v/Math.max(1,D)))}),h=null,await It(),zd(),AA?(rA.queue=[3],rA.step=0):rA.stale(bA.position,[...Array(22).keys()]);let I=rA.queue.length*6,w=0;for(;rA.queue.length;)rA.capture(ct,xc,Wd),w++,rn(`Warming up lighting\u2026 ${Math.round(100*w/Math.max(1,I))}%`,.95+.05*Math.min(1,w/Math.max(1,I))),(AA||w%3===0)&&await It();ry()}cy().catch(n=>{console.error(n),gc("Could not open the house. Use current Chrome, Safari or Edge with WebGL2 enabled. "+(n?.message||n))});})();
