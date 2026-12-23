(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var mo="176";var Rh=0,fc=1,Ph=2;var dc=1,go=2,Kt=3,It=0,OA=1,vA=2,pn=0,$n=1,Qs=2,pc=3,mc=4,_o=5,Gt=100,Ch=101,Dh=102,Ih=103,Lh=104,Uh=200,er=201,Bh=202,Nh=203,jr=204,Qr=205,Fh=206,Oh=207,Hh=208,zh=209,kh=210,Vh=211,Gh=212,Wh=213,Xh=214,xo=0,vo=1,yo=2,Jn=3,Mo=4,So=5,wo=6,bo=7,gc=0,qh=1,Yh=2,Bt=0,Zh=1,Kh=2,$h=3,Jh=4,jh=5,Qh=6,eu=7,tc="attached",Au="detached",_c=300,ri=301,oi=302,Qi=303,To=304,Ar=306,Pn=1e3,kt=1001,Oi=1002,bA=1003,Eo=1004;var ai=1005;var aA=1006,es=1007;var Nt=1008;var lt=1009,xc=1010,vc=1011,As=1012,Ro=1013,In=1014,nt=1015,HA=1016,Po=1017,Co=1018,ts=1020,yc=35902,Mc=1021,Sc=1022,UA=1023,Hi=1026,ns=1027,mn=1028,Do=1029,wc=1030,Io=1031;var Lo=1033,tr=33776,nr=33777,ir=33778,sr=33779,Uo=35840,Bo=35841,No=35842,Fo=35843,Oo=36196,Ho=37492,zo=37496,ko=37808,Vo=37809,Go=37810,Wo=37811,Xo=37812,qo=37813,Yo=37814,Zo=37815,Ko=37816,$o=37817,Jo=37818,jo=37819,Qo=37820,ea=37821,rr=36492,Aa=36494,ta=36495,bc=36283,na=36284,ia=36285,sa=36286;var jn=2300,Qn=2301,Jr=2302,nc=2400,ic=2401,sc=2402,tu=2500;var Tc=0,or=1,is=2,nu=3200,iu=3201;var Ec=0,su=1,gn="",gA="srgb",NA="srgb-linear",Es="linear",AA="srgb";var Kn=7680;var rc=519,ru=512,ou=513,au=514,Rc=515,cu=516,lu=517,hu=518,uu=519,eo=35044;var ss="300 es",Vt=2e3,Rs=2001;var ln=class{addEventListener(e,A){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[e]===void 0&&(t[e]=[]),t[e].indexOf(A)===-1&&t[e].push(A)}hasEventListener(e,A){let t=this._listeners;return t===void 0?!1:t[e]!==void 0&&t[e].indexOf(A)!==-1}removeEventListener(e,A){let t=this._listeners;if(t===void 0)return;let i=t[e];if(i!==void 0){let s=i.indexOf(A);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let A=this._listeners;if(A===void 0)return;let t=A[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},GA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ql=1234567,bs=Math.PI/180,ei=180/Math.PI;function Dt(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(GA[n&255]+GA[n>>8&255]+GA[n>>16&255]+GA[n>>24&255]+"-"+GA[e&255]+GA[e>>8&255]+"-"+GA[e>>16&15|64]+GA[e>>24&255]+"-"+GA[A&63|128]+GA[A>>8&255]+"-"+GA[A>>16&255]+GA[A>>24&255]+GA[t&255]+GA[t>>8&255]+GA[t>>16&255]+GA[t>>24&255]).toLowerCase()}function Fe(n,e,A){return Math.max(e,Math.min(A,n))}function Pc(n,e){return(n%e+e)%e}function Pf(n,e,A,t,i){return t+(n-e)*(i-t)/(A-e)}function Cf(n,e,A){return n!==e?(A-n)/(e-n):0}function Ts(n,e,A){return(1-A)*n+A*e}function Df(n,e,A,t){return Ts(n,e,1-Math.exp(-A*t))}function If(n,e=1){return e-Math.abs(Pc(n,e*2)-e)}function Lf(n,e,A){return n<=e?0:n>=A?1:(n=(n-e)/(A-e),n*n*(3-2*n))}function Uf(n,e,A){return n<=e?0:n>=A?1:(n=(n-e)/(A-e),n*n*n*(n*(n*6-15)+10))}function Bf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Nf(n,e){return n+Math.random()*(e-n)}function Ff(n){return n*(.5-Math.random())}function Of(n){n!==void 0&&(ql=n);let e=ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hf(n){return n*bs}function zf(n){return n*ei}function kf(n){return(n&n-1)===0&&n!==0}function Vf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wf(n,e,A,t,i){let s=Math.cos,r=Math.sin,o=s(A/2),a=r(A/2),c=s((e+t)/2),l=r((e+t)/2),h=s((e-t)/2),u=r((e-t)/2),f=s((t-e)/2),m=r((t-e)/2);switch(i){case"XYX":n.set(o*l,a*h,a*u,o*c);break;case"YZY":n.set(a*u,o*l,a*h,o*c);break;case"ZXZ":n.set(a*h,a*u,o*l,o*c);break;case"XZX":n.set(o*l,a*m,a*f,o*c);break;case"YXY":n.set(a*f,o*l,a*m,o*c);break;case"ZYZ":n.set(a*m,a*f,o*l,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ct(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function eA(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ar={DEG2RAD:bs,RAD2DEG:ei,generateUUID:Dt,clamp:Fe,euclideanModulo:Pc,mapLinear:Pf,inverseLerp:Cf,lerp:Ts,damp:Df,pingpong:If,smoothstep:Lf,smootherstep:Uf,randInt:Bf,randFloat:Nf,randFloatSpread:Ff,seededRandom:Of,degToRad:Hf,radToDeg:zf,isPowerOfTwo:kf,ceilPowerOfTwo:Vf,floorPowerOfTwo:Gf,setQuaternionFromProperEuler:Wf,normalize:eA,denormalize:Ct},Ce=class n{constructor(e=0,A=0){n.prototype.isVector2=!0,this.x=e,this.y=A}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,A){return this.x=e,this.y=A,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let A=this.x,t=this.y,i=e.elements;return this.x=i[0]*A+i[3]*t+i[6],this.y=i[1]*A+i[4]*t+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,A){return this.x=Fe(this.x,e.x,A.x),this.y=Fe(this.y,e.y,A.y),this}clampScalar(e,A){return this.x=Fe(this.x,e,A),this.y=Fe(this.y,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Fe(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let A=Math.sqrt(this.lengthSq()*e.lengthSq());if(A===0)return Math.PI/2;let t=this.dot(e)/A;return Math.acos(Fe(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let A=this.x-e.x,t=this.y-e.y;return A*A+t*t}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this}rotateAround(e,A){let t=Math.cos(A),i=Math.sin(A),s=this.x-e.x,r=this.y-e.y;return this.x=s*t-r*i+e.x,this.y=s*i+r*t+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class n{constructor(e,A,t,i,s,r,o,a,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,A,t,i,s,r,o,a,c)}set(e,A,t,i,s,r,o,a,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=o,l[3]=A,l[4]=s,l[5]=a,l[6]=t,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let A=this.elements,t=e.elements;return A[0]=t[0],A[1]=t[1],A[2]=t[2],A[3]=t[3],A[4]=t[4],A[5]=t[5],A[6]=t[6],A[7]=t[7],A[8]=t[8],this}extractBasis(e,A,t){return e.setFromMatrix3Column(this,0),A.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let A=e.elements;return this.set(A[0],A[4],A[8],A[1],A[5],A[9],A[2],A[6],A[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,A){let t=e.elements,i=A.elements,s=this.elements,r=t[0],o=t[3],a=t[6],c=t[1],l=t[4],h=t[7],u=t[2],f=t[5],m=t[8],g=i[0],p=i[3],d=i[6],w=i[1],M=i[4],x=i[7],E=i[2],R=i[5],b=i[8];return s[0]=r*g+o*w+a*E,s[3]=r*p+o*M+a*R,s[6]=r*d+o*x+a*b,s[1]=c*g+l*w+h*E,s[4]=c*p+l*M+h*R,s[7]=c*d+l*x+h*b,s[2]=u*g+f*w+m*E,s[5]=u*p+f*M+m*R,s[8]=u*d+f*x+m*b,this}multiplyScalar(e){let A=this.elements;return A[0]*=e,A[3]*=e,A[6]*=e,A[1]*=e,A[4]*=e,A[7]*=e,A[2]*=e,A[5]*=e,A[8]*=e,this}determinant(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8];return A*r*l-A*o*c-t*s*l+t*o*a+i*s*c-i*r*a}invert(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],h=l*r-o*c,u=o*a-l*s,f=c*s-r*a,m=A*h+t*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(i*c-l*t)*g,e[2]=(o*t-i*r)*g,e[3]=u*g,e[4]=(l*A-i*a)*g,e[5]=(i*s-o*A)*g,e[6]=f*g,e[7]=(t*a-c*A)*g,e[8]=(r*A-t*s)*g,this}transpose(){let e,A=this.elements;return e=A[1],A[1]=A[3],A[3]=e,e=A[2],A[2]=A[6],A[6]=e,e=A[5],A[5]=A[7],A[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let A=this.elements;return e[0]=A[0],e[1]=A[3],e[2]=A[6],e[3]=A[1],e[4]=A[4],e[5]=A[7],e[6]=A[2],e[7]=A[5],e[8]=A[8],this}setUvTransform(e,A,t,i,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(t*a,t*c,-t*(a*r+c*o)+r+e,-i*c,i*a,-i*(-c*r+a*o)+o+A,0,0,1),this}scale(e,A){return this.premultiply(Da.makeScale(e,A)),this}rotate(e){return this.premultiply(Da.makeRotation(-e)),this}translate(e,A){return this.premultiply(Da.makeTranslation(e,A)),this}makeTranslation(e,A){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,A,0,0,1),this}makeRotation(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,-t,0,t,A,0,0,0,1),this}makeScale(e,A){return this.set(e,0,0,0,A,0,0,0,1),this}equals(e){let A=this.elements,t=e.elements;for(let i=0;i<9;i++)if(A[i]!==t[i])return!1;return!0}fromArray(e,A=0){for(let t=0;t<9;t++)this.elements[t]=e[t+A];return this}toArray(e=[],A=0){let t=this.elements;return e[A]=t[0],e[A+1]=t[1],e[A+2]=t[2],e[A+3]=t[3],e[A+4]=t[4],e[A+5]=t[5],e[A+6]=t[6],e[A+7]=t[7],e[A+8]=t[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Da=new Le;function Cc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zi(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fu(){let n=zi("canvas");return n.style.display="block",n}var Yl={};function cr(n){n in Yl||(Yl[n]=!0,console.warn(n))}function du(n,e,A){return new Promise(function(t,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,A);break;default:t()}}setTimeout(s,A)})}function pu(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mu(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Zl=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let n={enabled:!0,workingColorSpace:NA,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===AA&&(i.r=cn(i.r),i.g=cn(i.g),i.b=cn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===AA&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gn?Es:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],A=[.2126,.7152,.0722],t=[.3127,.329];return n.define({[NA]:{primaries:e,whitePoint:t,transfer:Es,toXYZ:Zl,fromXYZ:Kl,luminanceCoefficients:A,workingColorSpaceConfig:{unpackColorSpace:gA},outputColorSpaceConfig:{drawingBufferColorSpace:gA}},[gA]:{primaries:e,whitePoint:t,transfer:AA,toXYZ:Zl,fromXYZ:Kl,luminanceCoefficients:A,outputColorSpaceConfig:{drawingBufferColorSpace:gA}}}),n}var ze=Xf();function cn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wi,Ao=class{static getDataURL(e,A="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=zi("canvas")),wi.width=e.width,wi.height=e.height;let i=wi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=wi}return t.toDataURL(A)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let A=zi("canvas");A.width=e.width,A.height=e.height;let t=A.getContext("2d");t.drawImage(e,0,0,e.width,e.height);let i=t.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=cn(s[r]/255)*255;return t.putImageData(i,0,0),A}else if(e.data){let A=e.data.slice(0);for(let t=0;t<A.length;t++)A instanceof Uint8Array||A instanceof Uint8ClampedArray?A[t]=Math.floor(cn(A[t]/255)*255):A[t]=cn(A[t]);return{data:A,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qf=0,ki=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Dt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let A=e===void 0||typeof e=="string";if(!A&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Ia(i[r].image)):s.push(Ia(i[r]))}else s=Ia(i);t.url=s}return A||(e.images[this.uuid]=t),t}};function Ia(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yf=0,xA=class n extends ln{constructor(e=n.DEFAULT_IMAGE,A=n.DEFAULT_MAPPING,t=kt,i=kt,s=aA,r=Nt,o=UA,a=lt,c=n.DEFAULT_ANISOTROPY,l=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Dt(),this.name="",this.source=new ki(e),this.mipmaps=[],this.mapping=A,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let A=e===void 0||typeof e=="string";if(!A&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),A||(e.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case kt:e.x=e.x<0?0:1;break;case Oi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case kt:e.y=e.y<0?0:1;break;case Oi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xA.DEFAULT_IMAGE=null;xA.DEFAULT_MAPPING=_c;xA.DEFAULT_ANISOTROPY=1;var Ie=class n{constructor(e=0,A=0,t=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=A,this.z=t,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,A,t,i){return this.x=e,this.y=A,this.z=t,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;case 2:this.z=A;break;case 3:this.w=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this.z=e.z+A.z,this.w=e.w+A.w,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this.z+=e.z*A,this.w+=e.w*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this.z=e.z-A.z,this.w=e.w-A.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let A=this.x,t=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*A+r[4]*t+r[8]*i+r[12]*s,this.y=r[1]*A+r[5]*t+r[9]*i+r[13]*s,this.z=r[2]*A+r[6]*t+r[10]*i+r[14]*s,this.w=r[3]*A+r[7]*t+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let A=Math.sqrt(1-e.w*e.w);return A<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/A,this.y=e.y/A,this.z=e.z/A),this}setAxisAngleFromRotationMatrix(e){let A,t,i,s,a=e.elements,c=a[0],l=a[4],h=a[8],u=a[1],f=a[5],m=a[9],g=a[2],p=a[6],d=a[10];if(Math.abs(l-u)<.01&&Math.abs(h-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;A=Math.PI;let M=(c+1)/2,x=(f+1)/2,E=(d+1)/2,R=(l+u)/4,b=(h+g)/4,P=(m+p)/4;return M>x&&M>E?M<.01?(t=0,i=.707106781,s=.707106781):(t=Math.sqrt(M),i=R/t,s=b/t):x>E?x<.01?(t=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),t=R/i,s=P/i):E<.01?(t=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),t=b/s,i=P/s),this.set(t,i,s,A),this}let w=Math.sqrt((p-m)*(p-m)+(h-g)*(h-g)+(u-l)*(u-l));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(h-g)/w,this.z=(u-l)/w,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let A=e.elements;return this.x=A[12],this.y=A[13],this.z=A[14],this.w=A[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,A){return this.x=Fe(this.x,e.x,A.x),this.y=Fe(this.y,e.y,A.y),this.z=Fe(this.z,e.z,A.z),this.w=Fe(this.w,e.w,A.w),this}clampScalar(e,A){return this.x=Fe(this.x,e,A),this.y=Fe(this.y,e,A),this.z=Fe(this.z,e,A),this.w=Fe(this.w,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Fe(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this.z+=(e.z-this.z)*A,this.w+=(e.w-this.w)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this.z=e.z+(A.z-e.z)*t,this.w=e.w+(A.w-e.w)*t,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this.z=e[A+2],this.w=e[A+3],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e[A+2]=this.z,e[A+3]=this.w,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this.z=e.getZ(A),this.w=e.getW(A),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends ln{constructor(e=1,A=1,t={}){super(),this.isRenderTarget=!0,this.width=e,this.height=A,this.depth=t.depth?t.depth:1,this.scissor=new Ie(0,0,e,A),this.scissorTest=!1,this.viewport=new Ie(0,0,e,A);let i={width:e,height:A,depth:this.depth};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:aA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},t);let s=new xA(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);s.flipY=!1,s.generateMipmaps=t.generateMipmaps,s.internalFormat=t.internalFormat,this.textures=[];let r=t.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,A,t=1){if(this.width!==e||this.height!==A||this.depth!==t){this.width=e,this.height=A,this.depth=t;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=A,this.textures[i].image.depth=t;this.dispose()}this.viewport.set(0,0,e,A),this.scissor.set(0,0,e,A)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let A=0,t=e.textures.length;A<t;A++){this.textures[A]=e.textures[A].clone(),this.textures[A].isRenderTargetTexture=!0,this.textures[A].renderTarget=this;let i=Object.assign({},e.textures[A].image);this.textures[A].source=new ki(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},RA=class extends to{constructor(e=1,A=1,t={}){super(e,A,t),this.isWebGLRenderTarget=!0}},Vi=class extends xA{constructor(e=null,A=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:A,height:t,depth:i},this.magFilter=bA,this.minFilter=bA,this.wrapR=kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ps=class extends RA{constructor(e=1,A=1,t=1,i={}){super(e,A,i),this.isWebGLArrayRenderTarget=!0,this.depth=t,this.texture=new Vi(null,e,A,t),this.texture.isRenderTargetTexture=!0}},no=class extends xA{constructor(e=null,A=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:A,height:t,depth:i},this.magFilter=bA,this.minFilter=bA,this.wrapR=kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xt=class{constructor(e=0,A=0,t=0,i=1){this.isQuaternion=!0,this._x=e,this._y=A,this._z=t,this._w=i}static slerpFlat(e,A,t,i,s,r,o){let a=t[i+0],c=t[i+1],l=t[i+2],h=t[i+3],u=s[r+0],f=s[r+1],m=s[r+2],g=s[r+3];if(o===0){e[A+0]=a,e[A+1]=c,e[A+2]=l,e[A+3]=h;return}if(o===1){e[A+0]=u,e[A+1]=f,e[A+2]=m,e[A+3]=g;return}if(h!==g||a!==u||c!==f||l!==m){let p=1-o,d=a*u+c*f+l*m+h*g,w=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let E=Math.sqrt(M),R=Math.atan2(E,d*w);p=Math.sin(p*R)/E,o=Math.sin(o*R)/E}let x=o*w;if(a=a*p+u*x,c=c*p+f*x,l=l*p+m*x,h=h*p+g*x,p===1-o){let E=1/Math.sqrt(a*a+c*c+l*l+h*h);a*=E,c*=E,l*=E,h*=E}}e[A]=a,e[A+1]=c,e[A+2]=l,e[A+3]=h}static multiplyQuaternionsFlat(e,A,t,i,s,r){let o=t[i],a=t[i+1],c=t[i+2],l=t[i+3],h=s[r],u=s[r+1],f=s[r+2],m=s[r+3];return e[A]=o*m+l*h+a*f-c*u,e[A+1]=a*m+l*u+c*h-o*f,e[A+2]=c*m+l*f+o*u-a*h,e[A+3]=l*m-o*h-a*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,A,t,i){return this._x=e,this._y=A,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,A=!0){let t=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,c=o(t/2),l=o(i/2),h=o(s/2),u=a(t/2),f=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=u*l*h+c*f*m,this._y=c*f*h-u*l*m,this._z=c*l*m+u*f*h,this._w=c*l*h-u*f*m;break;case"YXZ":this._x=u*l*h+c*f*m,this._y=c*f*h-u*l*m,this._z=c*l*m-u*f*h,this._w=c*l*h+u*f*m;break;case"ZXY":this._x=u*l*h-c*f*m,this._y=c*f*h+u*l*m,this._z=c*l*m+u*f*h,this._w=c*l*h-u*f*m;break;case"ZYX":this._x=u*l*h-c*f*m,this._y=c*f*h+u*l*m,this._z=c*l*m-u*f*h,this._w=c*l*h+u*f*m;break;case"YZX":this._x=u*l*h+c*f*m,this._y=c*f*h+u*l*m,this._z=c*l*m-u*f*h,this._w=c*l*h-u*f*m;break;case"XZY":this._x=u*l*h-c*f*m,this._y=c*f*h-u*l*m,this._z=c*l*m+u*f*h,this._w=c*l*h+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return A===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,A){let t=A/2,i=Math.sin(t);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(e){let A=e.elements,t=A[0],i=A[4],s=A[8],r=A[1],o=A[5],a=A[9],c=A[2],l=A[6],h=A[10],u=t+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-a)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(t>o&&t>h){let f=2*Math.sqrt(1+t-o-h);this._w=(l-a)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-t-h);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(a+l)/f}else{let f=2*Math.sqrt(1+h-t-o);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(a+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,A){let t=e.dot(A)+1;return t<Number.EPSILON?(t=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=t):(this._x=0,this._y=-e.z,this._z=e.y,this._w=t)):(this._x=e.y*A.z-e.z*A.y,this._y=e.z*A.x-e.x*A.z,this._z=e.x*A.y-e.y*A.x,this._w=t),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,A){let t=this.angleTo(e);if(t===0)return this;let i=Math.min(1,A/t);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,A){let t=e._x,i=e._y,s=e._z,r=e._w,o=A._x,a=A._y,c=A._z,l=A._w;return this._x=t*l+r*o+i*c-s*a,this._y=i*l+r*a+s*o-t*c,this._z=s*l+r*c+t*a-i*o,this._w=r*l-t*o-i*a-s*c,this._onChangeCallback(),this}slerp(e,A){if(A===0)return this;if(A===1)return this.copy(e);let t=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+t*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=t,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let f=1-A;return this._w=f*r+A*this._w,this._x=f*t+A*this._x,this._y=f*i+A*this._y,this._z=f*s+A*this._z,this.normalize(),this}let c=Math.sqrt(a),l=Math.atan2(c,o),h=Math.sin((1-A)*l)/c,u=Math.sin(A*l)/c;return this._w=r*h+this._w*u,this._x=t*h+this._x*u,this._y=i*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,A,t){return this.copy(e).slerp(A,t)}random(){let e=2*Math.PI*Math.random(),A=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(A),s*Math.cos(A))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,A=0){return this._x=e[A],this._y=e[A+1],this._z=e[A+2],this._w=e[A+3],this._onChangeCallback(),this}toArray(e=[],A=0){return e[A]=this._x,e[A+1]=this._y,e[A+2]=this._z,e[A+3]=this._w,e}fromBufferAttribute(e,A){return this._x=e.getX(A),this._y=e.getY(A),this._z=e.getZ(A),this._w=e.getW(A),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,A=0,t=0){n.prototype.isVector3=!0,this.x=e,this.y=A,this.z=t}set(e,A,t){return t===void 0&&(t=this.z),this.x=e,this.y=A,this.z=t,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;case 2:this.z=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this.z=e.z+A.z,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this.z+=e.z*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this.z=e.z-A.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,A){return this.x=e.x*A.x,this.y=e.y*A.y,this.z=e.z*A.z,this}applyEuler(e){return this.applyQuaternion($l.setFromEuler(e))}applyAxisAngle(e,A){return this.applyQuaternion($l.setFromAxisAngle(e,A))}applyMatrix3(e){let A=this.x,t=this.y,i=this.z,s=e.elements;return this.x=s[0]*A+s[3]*t+s[6]*i,this.y=s[1]*A+s[4]*t+s[7]*i,this.z=s[2]*A+s[5]*t+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let A=this.x,t=this.y,i=this.z,s=e.elements,r=1/(s[3]*A+s[7]*t+s[11]*i+s[15]);return this.x=(s[0]*A+s[4]*t+s[8]*i+s[12])*r,this.y=(s[1]*A+s[5]*t+s[9]*i+s[13])*r,this.z=(s[2]*A+s[6]*t+s[10]*i+s[14])*r,this}applyQuaternion(e){let A=this.x,t=this.y,i=this.z,s=e.x,r=e.y,o=e.z,a=e.w,c=2*(r*i-o*t),l=2*(o*A-s*i),h=2*(s*t-r*A);return this.x=A+a*c+r*h-o*l,this.y=t+a*l+o*c-s*h,this.z=i+a*h+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let A=this.x,t=this.y,i=this.z,s=e.elements;return this.x=s[0]*A+s[4]*t+s[8]*i,this.y=s[1]*A+s[5]*t+s[9]*i,this.z=s[2]*A+s[6]*t+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,A){return this.x=Fe(this.x,e.x,A.x),this.y=Fe(this.y,e.y,A.y),this.z=Fe(this.z,e.z,A.z),this}clampScalar(e,A){return this.x=Fe(this.x,e,A),this.y=Fe(this.y,e,A),this.z=Fe(this.z,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Fe(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this.z+=(e.z-this.z)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this.z=e.z+(A.z-e.z)*t,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,A){let t=e.x,i=e.y,s=e.z,r=A.x,o=A.y,a=A.z;return this.x=i*a-s*o,this.y=s*r-t*a,this.z=t*o-i*r,this}projectOnVector(e){let A=e.lengthSq();if(A===0)return this.set(0,0,0);let t=e.dot(this)/A;return this.copy(e).multiplyScalar(t)}projectOnPlane(e){return La.copy(this).projectOnVector(e),this.sub(La)}reflect(e){return this.sub(La.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let A=Math.sqrt(this.lengthSq()*e.lengthSq());if(A===0)return Math.PI/2;let t=this.dot(e)/A;return Math.acos(Fe(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let A=this.x-e.x,t=this.y-e.y,i=this.z-e.z;return A*A+t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,A,t){let i=Math.sin(A)*e;return this.x=i*Math.sin(t),this.y=Math.cos(A)*e,this.z=i*Math.cos(t),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,A,t){return this.x=e*Math.sin(A),this.y=t,this.z=e*Math.cos(A),this}setFromMatrixPosition(e){let A=e.elements;return this.x=A[12],this.y=A[13],this.z=A[14],this}setFromMatrixScale(e){let A=this.setFromMatrixColumn(e,0).length(),t=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=A,this.y=t,this.z=i,this}setFromMatrixColumn(e,A){return this.fromArray(e.elements,A*4)}setFromMatrix3Column(e,A){return this.fromArray(e.elements,A*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this.z=e[A+2],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e[A+2]=this.z,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this.z=e.getZ(A),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,A=Math.random()*2-1,t=Math.sqrt(1-A*A);return this.x=t*Math.cos(e),this.y=A,this.z=t*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},La=new D,$l=new xt,at=class{constructor(e=new D(1/0,1/0,1/0),A=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=A}set(e,A){return this.min.copy(e),this.max.copy(A),this}setFromArray(e){this.makeEmpty();for(let A=0,t=e.length;A<t;A+=3)this.expandByPoint(Et.fromArray(e,A));return this}setFromBufferAttribute(e){this.makeEmpty();for(let A=0,t=e.count;A<t;A++)this.expandByPoint(Et.fromBufferAttribute(e,A));return this}setFromPoints(e){this.makeEmpty();for(let A=0,t=e.length;A<t;A++)this.expandByPoint(e[A]);return this}setFromCenterAndSize(e,A){let t=Et.copy(A).multiplyScalar(.5);return this.min.copy(e).sub(t),this.max.copy(e).add(t),this}setFromObject(e,A=!1){return this.makeEmpty(),this.expandByObject(e,A)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,A=!1){e.updateWorldMatrix(!1,!1);let t=e.geometry;if(t!==void 0){let s=t.getAttribute("position");if(A===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Et):Et.fromBufferAttribute(s,r),Et.applyMatrix4(e.matrixWorld),this.expandByPoint(Et);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],A);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,A){return A.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Et),Et.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let A,t;return e.normal.x>0?(A=e.normal.x*this.min.x,t=e.normal.x*this.max.x):(A=e.normal.x*this.max.x,t=e.normal.x*this.min.x),e.normal.y>0?(A+=e.normal.y*this.min.y,t+=e.normal.y*this.max.y):(A+=e.normal.y*this.max.y,t+=e.normal.y*this.min.y),e.normal.z>0?(A+=e.normal.z*this.min.z,t+=e.normal.z*this.max.z):(A+=e.normal.z*this.max.z,t+=e.normal.z*this.min.z),A<=-e.constant&&t>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),Rr.subVectors(this.max,gs),bi.subVectors(e.a,gs),Ti.subVectors(e.b,gs),Ei.subVectors(e.c,gs),Mn.subVectors(Ti,bi),Sn.subVectors(Ei,Ti),Xn.subVectors(bi,Ei);let A=[0,-Mn.z,Mn.y,0,-Sn.z,Sn.y,0,-Xn.z,Xn.y,Mn.z,0,-Mn.x,Sn.z,0,-Sn.x,Xn.z,0,-Xn.x,-Mn.y,Mn.x,0,-Sn.y,Sn.x,0,-Xn.y,Xn.x,0];return!Ua(A,bi,Ti,Ei,Rr)||(A=[1,0,0,0,1,0,0,0,1],!Ua(A,bi,Ti,Ei,Rr))?!1:(Pr.crossVectors(Mn,Sn),A=[Pr.x,Pr.y,Pr.z],Ua(A,bi,Ti,Ei,Rr))}clampPoint(e,A){return A.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Et).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Et).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(en),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},en=[new D,new D,new D,new D,new D,new D,new D,new D],Et=new D,Er=new at,bi=new D,Ti=new D,Ei=new D,Mn=new D,Sn=new D,Xn=new D,gs=new D,Rr=new D,Pr=new D,qn=new D;function Ua(n,e,A,t,i){for(let s=0,r=n.length-3;s<=r;s+=3){qn.fromArray(n,s);let o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),a=e.dot(qn),c=A.dot(qn),l=t.dot(qn);if(Math.max(-Math.max(a,c,l),Math.min(a,c,l))>o)return!1}return!0}var Zf=new at,_s=new D,Ba=new D,jA=class{constructor(e=new D,A=-1){this.isSphere=!0,this.center=e,this.radius=A}set(e,A){return this.center.copy(e),this.radius=A,this}setFromPoints(e,A){let t=this.center;A!==void 0?t.copy(A):Zf.setFromPoints(e).getCenter(t);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,t.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let A=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=A*A}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,A){let t=this.center.distanceToSquared(e);return A.copy(e),t>this.radius*this.radius&&(A.sub(this.center).normalize(),A.multiplyScalar(this.radius).add(this.center)),A}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let A=_s.lengthSq();if(A>this.radius*this.radius){let t=Math.sqrt(A),i=(t-this.radius)*.5;this.center.addScaledVector(_s,i/t),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Ba)),this.expandByPoint(_s.copy(e.center).sub(Ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},An=new D,Na=new D,Cr=new D,wn=new D,Fa=new D,Dr=new D,Oa=new D,Ai=class{constructor(e=new D,A=new D(0,0,-1)){this.origin=e,this.direction=A}set(e,A){return this.origin.copy(e),this.direction.copy(A),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,A){return A.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,A){A.subVectors(e,this.origin);let t=A.dot(this.direction);return t<0?A.copy(this.origin):A.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let A=An.subVectors(e,this.origin).dot(this.direction);return A<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,A),An.distanceToSquared(e))}distanceSqToSegment(e,A,t,i){Na.copy(e).add(A).multiplyScalar(.5),Cr.copy(A).sub(e).normalize(),wn.copy(this.origin).sub(Na);let s=e.distanceTo(A)*.5,r=-this.direction.dot(Cr),o=wn.dot(this.direction),a=-wn.dot(Cr),c=wn.lengthSq(),l=Math.abs(1-r*r),h,u,f,m;if(l>0)if(h=r*a-o,u=r*o-a,m=s*l,h>=0)if(u>=-m)if(u<=m){let g=1/l;h*=g,u*=g,f=h*(h+r*u+2*o)+u*(r*h+u+2*a)+c}else u=s,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*a)+c;else u=-s,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*a)+c;else u<=-m?(h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),f=-h*h+u*(u+2*a)+c):u<=m?(h=0,u=Math.min(Math.max(-s,-a),s),f=u*(u+2*a)+c):(h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),f=-h*h+u*(u+2*a)+c);else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*a)+c;return t&&t.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Na).addScaledVector(Cr,u),f}intersectSphere(e,A){An.subVectors(e.center,this.origin);let t=An.dot(this.direction),i=An.dot(An)-t*t,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=t-r,a=t+r;return a<0?null:o<0?this.at(a,A):this.at(o,A)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let A=e.normal.dot(this.direction);if(A===0)return e.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(e.normal)+e.constant)/A;return t>=0?t:null}intersectPlane(e,A){let t=this.distanceToPlane(e);return t===null?null:this.at(t,A)}intersectsPlane(e){let A=e.distanceToPoint(this.origin);return A===0||e.normal.dot(this.direction)*A<0}intersectBox(e,A){let t,i,s,r,o,a,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(t=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(t=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),l>=0?(s=(e.min.y-u.y)*l,r=(e.max.y-u.y)*l):(s=(e.max.y-u.y)*l,r=(e.min.y-u.y)*l),t>r||s>i||((s>t||isNaN(t))&&(t=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-u.z)*h,a=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,a=(e.min.z-u.z)*h),t>a||o>i)||((o>t||t!==t)&&(t=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(t>=0?t:i,A)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,A,t,i,s){Fa.subVectors(A,e),Dr.subVectors(t,e),Oa.crossVectors(Fa,Dr);let r=this.direction.dot(Oa),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;wn.subVectors(this.origin,e);let a=o*this.direction.dot(Dr.crossVectors(wn,Dr));if(a<0)return null;let c=o*this.direction.dot(Fa.cross(wn));if(c<0||a+c>r)return null;let l=-o*wn.dot(Oa);return l<0?null:this.at(l/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class n{constructor(e,A,t,i,s,r,o,a,c,l,h,u,f,m,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,A,t,i,s,r,o,a,c,l,h,u,f,m,g,p)}set(e,A,t,i,s,r,o,a,c,l,h,u,f,m,g,p){let d=this.elements;return d[0]=e,d[4]=A,d[8]=t,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=a,d[2]=c,d[6]=l,d[10]=h,d[14]=u,d[3]=f,d[7]=m,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let A=this.elements,t=e.elements;return A[0]=t[0],A[1]=t[1],A[2]=t[2],A[3]=t[3],A[4]=t[4],A[5]=t[5],A[6]=t[6],A[7]=t[7],A[8]=t[8],A[9]=t[9],A[10]=t[10],A[11]=t[11],A[12]=t[12],A[13]=t[13],A[14]=t[14],A[15]=t[15],this}copyPosition(e){let A=this.elements,t=e.elements;return A[12]=t[12],A[13]=t[13],A[14]=t[14],this}setFromMatrix3(e){let A=e.elements;return this.set(A[0],A[3],A[6],0,A[1],A[4],A[7],0,A[2],A[5],A[8],0,0,0,0,1),this}extractBasis(e,A,t){return e.setFromMatrixColumn(this,0),A.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(e,A,t){return this.set(e.x,A.x,t.x,0,e.y,A.y,t.y,0,e.z,A.z,t.z,0,0,0,0,1),this}extractRotation(e){let A=this.elements,t=e.elements,i=1/Ri.setFromMatrixColumn(e,0).length(),s=1/Ri.setFromMatrixColumn(e,1).length(),r=1/Ri.setFromMatrixColumn(e,2).length();return A[0]=t[0]*i,A[1]=t[1]*i,A[2]=t[2]*i,A[3]=0,A[4]=t[4]*s,A[5]=t[5]*s,A[6]=t[6]*s,A[7]=0,A[8]=t[8]*r,A[9]=t[9]*r,A[10]=t[10]*r,A[11]=0,A[12]=0,A[13]=0,A[14]=0,A[15]=1,this}makeRotationFromEuler(e){let A=this.elements,t=e.x,i=e.y,s=e.z,r=Math.cos(t),o=Math.sin(t),a=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*l,f=r*h,m=o*l,g=o*h;A[0]=a*l,A[4]=-a*h,A[8]=c,A[1]=f+m*c,A[5]=u-g*c,A[9]=-o*a,A[2]=g-u*c,A[6]=m+f*c,A[10]=r*a}else if(e.order==="YXZ"){let u=a*l,f=a*h,m=c*l,g=c*h;A[0]=u+g*o,A[4]=m*o-f,A[8]=r*c,A[1]=r*h,A[5]=r*l,A[9]=-o,A[2]=f*o-m,A[6]=g+u*o,A[10]=r*a}else if(e.order==="ZXY"){let u=a*l,f=a*h,m=c*l,g=c*h;A[0]=u-g*o,A[4]=-r*h,A[8]=m+f*o,A[1]=f+m*o,A[5]=r*l,A[9]=g-u*o,A[2]=-r*c,A[6]=o,A[10]=r*a}else if(e.order==="ZYX"){let u=r*l,f=r*h,m=o*l,g=o*h;A[0]=a*l,A[4]=m*c-f,A[8]=u*c+g,A[1]=a*h,A[5]=g*c+u,A[9]=f*c-m,A[2]=-c,A[6]=o*a,A[10]=r*a}else if(e.order==="YZX"){let u=r*a,f=r*c,m=o*a,g=o*c;A[0]=a*l,A[4]=g-u*h,A[8]=m*h+f,A[1]=h,A[5]=r*l,A[9]=-o*l,A[2]=-c*l,A[6]=f*h+m,A[10]=u-g*h}else if(e.order==="XZY"){let u=r*a,f=r*c,m=o*a,g=o*c;A[0]=a*l,A[4]=-h,A[8]=c*l,A[1]=u*h+g,A[5]=r*l,A[9]=f*h-m,A[2]=m*h-f,A[6]=o*l,A[10]=g*h+u}return A[3]=0,A[7]=0,A[11]=0,A[12]=0,A[13]=0,A[14]=0,A[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kf,e,$f)}lookAt(e,A,t){let i=this.elements;return rt.subVectors(e,A),rt.lengthSq()===0&&(rt.z=1),rt.normalize(),bn.crossVectors(t,rt),bn.lengthSq()===0&&(Math.abs(t.z)===1?rt.x+=1e-4:rt.z+=1e-4,rt.normalize(),bn.crossVectors(t,rt)),bn.normalize(),Ir.crossVectors(rt,bn),i[0]=bn.x,i[4]=Ir.x,i[8]=rt.x,i[1]=bn.y,i[5]=Ir.y,i[9]=rt.y,i[2]=bn.z,i[6]=Ir.z,i[10]=rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,A){let t=e.elements,i=A.elements,s=this.elements,r=t[0],o=t[4],a=t[8],c=t[12],l=t[1],h=t[5],u=t[9],f=t[13],m=t[2],g=t[6],p=t[10],d=t[14],w=t[3],M=t[7],x=t[11],E=t[15],R=i[0],b=i[4],P=i[8],S=i[12],v=i[1],I=i[5],V=i[9],z=i[13],W=i[2],$=i[6],N=i[10],K=i[14],k=i[3],te=i[7],le=i[11],ge=i[15];return s[0]=r*R+o*v+a*W+c*k,s[4]=r*b+o*I+a*$+c*te,s[8]=r*P+o*V+a*N+c*le,s[12]=r*S+o*z+a*K+c*ge,s[1]=l*R+h*v+u*W+f*k,s[5]=l*b+h*I+u*$+f*te,s[9]=l*P+h*V+u*N+f*le,s[13]=l*S+h*z+u*K+f*ge,s[2]=m*R+g*v+p*W+d*k,s[6]=m*b+g*I+p*$+d*te,s[10]=m*P+g*V+p*N+d*le,s[14]=m*S+g*z+p*K+d*ge,s[3]=w*R+M*v+x*W+E*k,s[7]=w*b+M*I+x*$+E*te,s[11]=w*P+M*V+x*N+E*le,s[15]=w*S+M*z+x*K+E*ge,this}multiplyScalar(e){let A=this.elements;return A[0]*=e,A[4]*=e,A[8]*=e,A[12]*=e,A[1]*=e,A[5]*=e,A[9]*=e,A[13]*=e,A[2]*=e,A[6]*=e,A[10]*=e,A[14]*=e,A[3]*=e,A[7]*=e,A[11]*=e,A[15]*=e,this}determinant(){let e=this.elements,A=e[0],t=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],c=e[13],l=e[2],h=e[6],u=e[10],f=e[14],m=e[3],g=e[7],p=e[11],d=e[15];return m*(+s*a*h-i*c*h-s*o*u+t*c*u+i*o*f-t*a*f)+g*(+A*a*f-A*c*u+s*r*u-i*r*f+i*c*l-s*a*l)+p*(+A*c*h-A*o*f-s*r*h+t*r*f+s*o*l-t*c*l)+d*(-i*o*l-A*a*h+A*o*u+i*r*h-t*r*u+t*a*l)}transpose(){let e=this.elements,A;return A=e[1],e[1]=e[4],e[4]=A,A=e[2],e[2]=e[8],e[8]=A,A=e[6],e[6]=e[9],e[9]=A,A=e[3],e[3]=e[12],e[12]=A,A=e[7],e[7]=e[13],e[13]=A,A=e[11],e[11]=e[14],e[14]=A,this}setPosition(e,A,t){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=A,i[14]=t),this}invert(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],h=e[9],u=e[10],f=e[11],m=e[12],g=e[13],p=e[14],d=e[15],w=h*p*c-g*u*c+g*a*f-o*p*f-h*a*d+o*u*d,M=m*u*c-l*p*c-m*a*f+r*p*f+l*a*d-r*u*d,x=l*g*c-m*h*c+m*o*f-r*g*f-l*o*d+r*h*d,E=m*h*a-l*g*a-m*o*u+r*g*u+l*o*p-r*h*p,R=A*w+t*M+i*x+s*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/R;return e[0]=w*b,e[1]=(g*u*s-h*p*s-g*i*f+t*p*f+h*i*d-t*u*d)*b,e[2]=(o*p*s-g*a*s+g*i*c-t*p*c-o*i*d+t*a*d)*b,e[3]=(h*a*s-o*u*s-h*i*c+t*u*c+o*i*f-t*a*f)*b,e[4]=M*b,e[5]=(l*p*s-m*u*s+m*i*f-A*p*f-l*i*d+A*u*d)*b,e[6]=(m*a*s-r*p*s-m*i*c+A*p*c+r*i*d-A*a*d)*b,e[7]=(r*u*s-l*a*s+l*i*c-A*u*c-r*i*f+A*a*f)*b,e[8]=x*b,e[9]=(m*h*s-l*g*s-m*t*f+A*g*f+l*t*d-A*h*d)*b,e[10]=(r*g*s-m*o*s+m*t*c-A*g*c-r*t*d+A*o*d)*b,e[11]=(l*o*s-r*h*s-l*t*c+A*h*c+r*t*f-A*o*f)*b,e[12]=E*b,e[13]=(l*g*i-m*h*i+m*t*u-A*g*u-l*t*p+A*h*p)*b,e[14]=(m*o*i-r*g*i-m*t*a+A*g*a+r*t*p-A*o*p)*b,e[15]=(r*h*i-l*o*i+l*t*a-A*h*a-r*t*u+A*o*u)*b,this}scale(e){let A=this.elements,t=e.x,i=e.y,s=e.z;return A[0]*=t,A[4]*=i,A[8]*=s,A[1]*=t,A[5]*=i,A[9]*=s,A[2]*=t,A[6]*=i,A[10]*=s,A[3]*=t,A[7]*=i,A[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,A=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],t=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(A,t,i))}makeTranslation(e,A,t){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,A,0,0,1,t,0,0,0,1),this}makeRotationX(e){let A=Math.cos(e),t=Math.sin(e);return this.set(1,0,0,0,0,A,-t,0,0,t,A,0,0,0,0,1),this}makeRotationY(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,0,t,0,0,1,0,0,-t,0,A,0,0,0,0,1),this}makeRotationZ(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,-t,0,0,t,A,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,A){let t=Math.cos(A),i=Math.sin(A),s=1-t,r=e.x,o=e.y,a=e.z,c=s*r,l=s*o;return this.set(c*r+t,c*o-i*a,c*a+i*o,0,c*o+i*a,l*o+t,l*a-i*r,0,c*a-i*o,l*a+i*r,s*a*a+t,0,0,0,0,1),this}makeScale(e,A,t){return this.set(e,0,0,0,0,A,0,0,0,0,t,0,0,0,0,1),this}makeShear(e,A,t,i,s,r){return this.set(1,t,s,0,e,1,r,0,A,i,1,0,0,0,0,1),this}compose(e,A,t){let i=this.elements,s=A._x,r=A._y,o=A._z,a=A._w,c=s+s,l=r+r,h=o+o,u=s*c,f=s*l,m=s*h,g=r*l,p=r*h,d=o*h,w=a*c,M=a*l,x=a*h,E=t.x,R=t.y,b=t.z;return i[0]=(1-(g+d))*E,i[1]=(f+x)*E,i[2]=(m-M)*E,i[3]=0,i[4]=(f-x)*R,i[5]=(1-(u+d))*R,i[6]=(p+w)*R,i[7]=0,i[8]=(m+M)*b,i[9]=(p-w)*b,i[10]=(1-(u+g))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,A,t){let i=this.elements,s=Ri.set(i[0],i[1],i[2]).length(),r=Ri.set(i[4],i[5],i[6]).length(),o=Ri.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Rt.copy(this);let c=1/s,l=1/r,h=1/o;return Rt.elements[0]*=c,Rt.elements[1]*=c,Rt.elements[2]*=c,Rt.elements[4]*=l,Rt.elements[5]*=l,Rt.elements[6]*=l,Rt.elements[8]*=h,Rt.elements[9]*=h,Rt.elements[10]*=h,A.setFromRotationMatrix(Rt),t.x=s,t.y=r,t.z=o,this}makePerspective(e,A,t,i,s,r,o=Vt){let a=this.elements,c=2*s/(A-e),l=2*s/(t-i),h=(A+e)/(A-e),u=(t+i)/(t-i),f,m;if(o===Vt)f=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===Rs)f=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=l,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,A,t,i,s,r,o=Vt){let a=this.elements,c=1/(A-e),l=1/(t-i),h=1/(r-s),u=(A+e)*c,f=(t+i)*l,m,g;if(o===Vt)m=(r+s)*h,g=-2*h;else if(o===Rs)m=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-u,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=g,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let A=this.elements,t=e.elements;for(let i=0;i<16;i++)if(A[i]!==t[i])return!1;return!0}fromArray(e,A=0){for(let t=0;t<16;t++)this.elements[t]=e[t+A];return this}toArray(e=[],A=0){let t=this.elements;return e[A]=t[0],e[A+1]=t[1],e[A+2]=t[2],e[A+3]=t[3],e[A+4]=t[4],e[A+5]=t[5],e[A+6]=t[6],e[A+7]=t[7],e[A+8]=t[8],e[A+9]=t[9],e[A+10]=t[10],e[A+11]=t[11],e[A+12]=t[12],e[A+13]=t[13],e[A+14]=t[14],e[A+15]=t[15],e}},Ri=new D,Rt=new De,Kf=new D(0,0,0),$f=new D(1,1,1),bn=new D,Ir=new D,rt=new D,Jl=new De,jl=new xt,Lt=class n{constructor(e=0,A=0,t=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=A,this._z=t,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,A,t,i=this._order){return this._x=e,this._y=A,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,A=this._order,t=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],c=i[5],l=i[9],h=i[2],u=i[6],f=i[10];switch(A){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+A)}return this._order=A,t===!0&&this._onChangeCallback(),this}setFromQuaternion(e,A,t){return Jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jl,A,t)}setFromVector3(e,A=this._order){return this.set(e.x,e.y,e.z,A)}reorder(e){return jl.setFromEuler(this),this.setFromQuaternion(jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],A=0){return e[A]=this._x,e[A+1]=this._y,e[A+2]=this._z,e[A+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lt.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jf=0,Ql=new D,Pi=new xt,tn=new De,Lr=new D,xs=new D,jf=new D,Qf=new xt,eh=new D(1,0,0),Ah=new D(0,1,0),th=new D(0,0,1),nh={type:"added"},ed={type:"removed"},Ci={type:"childadded",child:null},Ha={type:"childremoved",child:null},cA=class n extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Dt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,A=new Lt,t=new xt,i=new D(1,1,1);function s(){t.setFromEuler(A,!1)}function r(){A.setFromQuaternion(t,void 0,!1)}A._onChange(s),t._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:A},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Le}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,A){this.quaternion.setFromAxisAngle(e,A)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,A){return Pi.setFromAxisAngle(e,A),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,A){return Pi.setFromAxisAngle(e,A),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(eh,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(th,e)}translateOnAxis(e,A){return Ql.copy(e).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(A)),this}translateX(e){return this.translateOnAxis(eh,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(e,A,t){e.isVector3?Lr.copy(e):Lr.set(e,A,t);let i=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(xs,Lr,this.up):tn.lookAt(Lr,xs,this.up),this.quaternion.setFromRotationMatrix(tn),i&&(tn.extractRotation(i.matrixWorld),Pi.setFromRotationMatrix(tn),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.add(arguments[A]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nh),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let A=this.children.indexOf(e);return A!==-1&&(e.parent=null,this.children.splice(A,1),e.dispatchEvent(ed),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nh),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,A){if(this[e]===A)return this;for(let t=0,i=this.children.length;t<i;t++){let r=this.children[t].getObjectByProperty(e,A);if(r!==void 0)return r}}getObjectsByProperty(e,A,t=[]){this[e]===A&&t.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,A,t);return t}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let A=this.matrixWorld.elements;return e.set(A[8],A[9],A[10]).normalize()}raycast(){}traverse(e){e(this);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].traverseVisible(e)}traverseAncestors(e){let A=this.parent;A!==null&&(e(A),A.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].updateMatrixWorld(e)}updateWorldMatrix(e,A){let t=this.parent;if(e===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),A===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let A=e===void 0||typeof e=="string",t={};A&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,l=a.length;c<l;c++){let h=a[c];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(A){let o=r(e.geometries),a=r(e.materials),c=r(e.textures),l=r(e.images),h=r(e.shapes),u=r(e.skeletons),f=r(e.animations),m=r(e.nodes);o.length>0&&(t.geometries=o),a.length>0&&(t.materials=a),c.length>0&&(t.textures=c),l.length>0&&(t.images=l),h.length>0&&(t.shapes=h),u.length>0&&(t.skeletons=u),f.length>0&&(t.animations=f),m.length>0&&(t.nodes=m)}return t.object=i,t;function r(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,A=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),A===!0)for(let t=0;t<e.children.length;t++){let i=e.children[t];this.add(i.clone())}return this}};cA.DEFAULT_UP=new D(0,1,0);cA.DEFAULT_MATRIX_AUTO_UPDATE=!0;cA.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pt=new D,nn=new D,za=new D,sn=new D,Di=new D,Ii=new D,ih=new D,ka=new D,Va=new D,Ga=new D,Wa=new Ie,Xa=new Ie,qa=new Ie,Rn=class n{constructor(e=new D,A=new D,t=new D){this.a=e,this.b=A,this.c=t}static getNormal(e,A,t,i){i.subVectors(t,A),Pt.subVectors(e,A),i.cross(Pt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,A,t,i,s){Pt.subVectors(i,A),nn.subVectors(t,A),za.subVectors(e,A);let r=Pt.dot(Pt),o=Pt.dot(nn),a=Pt.dot(za),c=nn.dot(nn),l=nn.dot(za),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,f=(c*a-o*l)*u,m=(r*l-o*a)*u;return s.set(1-f-m,m,f)}static containsPoint(e,A,t,i){return this.getBarycoord(e,A,t,i,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(e,A,t,i,s,r,o,a){return this.getBarycoord(e,A,t,i,sn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,sn.x),a.addScaledVector(r,sn.y),a.addScaledVector(o,sn.z),a)}static getInterpolatedAttribute(e,A,t,i,s,r){return Wa.setScalar(0),Xa.setScalar(0),qa.setScalar(0),Wa.fromBufferAttribute(e,A),Xa.fromBufferAttribute(e,t),qa.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Wa,s.x),r.addScaledVector(Xa,s.y),r.addScaledVector(qa,s.z),r}static isFrontFacing(e,A,t,i){return Pt.subVectors(t,A),nn.subVectors(e,A),Pt.cross(nn).dot(i)<0}set(e,A,t){return this.a.copy(e),this.b.copy(A),this.c.copy(t),this}setFromPointsAndIndices(e,A,t,i){return this.a.copy(e[A]),this.b.copy(e[t]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,A,t,i){return this.a.fromBufferAttribute(e,A),this.b.fromBufferAttribute(e,t),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pt.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Pt.cross(nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,A){return n.getBarycoord(e,this.a,this.b,this.c,A)}getInterpolation(e,A,t,i,s){return n.getInterpolation(e,this.a,this.b,this.c,A,t,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,A){let t=this.a,i=this.b,s=this.c,r,o;Di.subVectors(i,t),Ii.subVectors(s,t),ka.subVectors(e,t);let a=Di.dot(ka),c=Ii.dot(ka);if(a<=0&&c<=0)return A.copy(t);Va.subVectors(e,i);let l=Di.dot(Va),h=Ii.dot(Va);if(l>=0&&h<=l)return A.copy(i);let u=a*h-l*c;if(u<=0&&a>=0&&l<=0)return r=a/(a-l),A.copy(t).addScaledVector(Di,r);Ga.subVectors(e,s);let f=Di.dot(Ga),m=Ii.dot(Ga);if(m>=0&&f<=m)return A.copy(s);let g=f*c-a*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),A.copy(t).addScaledVector(Ii,o);let p=l*m-f*h;if(p<=0&&h-l>=0&&f-m>=0)return ih.subVectors(s,i),o=(h-l)/(h-l+(f-m)),A.copy(i).addScaledVector(ih,o);let d=1/(p+g+u);return r=g*d,o=u*d,A.copy(t).addScaledVector(Di,r).addScaledVector(Ii,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function Ya(n,e,A){return A<0&&(A+=1),A>1&&(A-=1),A<1/6?n+(e-n)*6*A:A<1/2?e:A<2/3?n+(e-n)*6*(2/3-A):n}var ye=class{constructor(e,A,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,A,t)}set(e,A,t){if(A===void 0&&t===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,A,t);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,A=gA){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.toWorkingColorSpace(this,A),this}setRGB(e,A,t,i=ze.workingColorSpace){return this.r=e,this.g=A,this.b=t,ze.toWorkingColorSpace(this,i),this}setHSL(e,A,t,i=ze.workingColorSpace){if(e=Pc(e,1),A=Fe(A,0,1),t=Fe(t,0,1),A===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+A):t+A-t*A,r=2*t-s;this.r=Ya(r,s,e+1/3),this.g=Ya(r,s,e),this.b=Ya(r,s,e-1/3)}return ze.toWorkingColorSpace(this,i),this}setStyle(e,A=gA){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,A);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,A);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,A);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,A);if(r===6)return this.setHex(parseInt(s,16),A);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,A);return this}setColorName(e,A=gA){let t=gu[e.toLowerCase()];return t!==void 0?this.setHex(t,A):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cn(e.r),this.g=cn(e.g),this.b=cn(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gA){return ze.fromWorkingColorSpace(WA.copy(this),e),Math.round(Fe(WA.r*255,0,255))*65536+Math.round(Fe(WA.g*255,0,255))*256+Math.round(Fe(WA.b*255,0,255))}getHexString(e=gA){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,A=ze.workingColorSpace){ze.fromWorkingColorSpace(WA.copy(this),A);let t=WA.r,i=WA.g,s=WA.b,r=Math.max(t,i,s),o=Math.min(t,i,s),a,c,l=(o+r)/2;if(o===r)a=0,c=0;else{let h=r-o;switch(c=l<=.5?h/(r+o):h/(2-r-o),r){case t:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-t)/h+2;break;case s:a=(t-i)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=l,e}getRGB(e,A=ze.workingColorSpace){return ze.fromWorkingColorSpace(WA.copy(this),A),e.r=WA.r,e.g=WA.g,e.b=WA.b,e}getStyle(e=gA){ze.fromWorkingColorSpace(WA.copy(this),e);let A=WA.r,t=WA.g,i=WA.b;return e!==gA?`color(${e} ${A.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(A*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(e,A,t){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+A,Tn.l+t)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,A){return this.r=e.r+A.r,this.g=e.g+A.g,this.b=e.b+A.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,A){return this.r+=(e.r-this.r)*A,this.g+=(e.g-this.g)*A,this.b+=(e.b-this.b)*A,this}lerpColors(e,A,t){return this.r=e.r+(A.r-e.r)*t,this.g=e.g+(A.g-e.g)*t,this.b=e.b+(A.b-e.b)*t,this}lerpHSL(e,A){this.getHSL(Tn),e.getHSL(Ur);let t=Ts(Tn.h,Ur.h,A),i=Ts(Tn.s,Ur.s,A),s=Ts(Tn.l,Ur.l,A);return this.setHSL(t,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let A=this.r,t=this.g,i=this.b,s=e.elements;return this.r=s[0]*A+s[3]*t+s[6]*i,this.g=s[1]*A+s[4]*t+s[7]*i,this.b=s[2]*A+s[5]*t+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,A=0){return this.r=e[A],this.g=e[A+1],this.b=e[A+2],this}toArray(e=[],A=0){return e[A]=this.r,e[A+1]=this.g,e[A+2]=this.b,e}fromBufferAttribute(e,A){return this.r=e.getX(A),this.g=e.getY(A),this.b=e.getZ(A),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},WA=new ye;ye.NAMES=gu;var Ad=0,QA=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Dt(),this.name="",this.type="Material",this.blending=$n,this.side=It,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=Qr,this.blendEquation=Gt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let A in e){let t=e[A];if(t===void 0){console.warn(`THREE.Material: parameter '${A}' has value of undefined.`);continue}let i=this[A];if(i===void 0){console.warn(`THREE.Material: '${A}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[A]=t}}toJSON(e){let A=e===void 0||typeof e=="string";A&&(e={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(e).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(e).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(e).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(e).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(e).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==$n&&(t.blending=this.blending),this.side!==It&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==jr&&(t.blendSrc=this.blendSrc),this.blendDst!==Qr&&(t.blendDst=this.blendDst),this.blendEquation!==Gt&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==Jn&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(t.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(A){let s=i(e.textures),r=i(e.images);s.length>0&&(t.textures=s),r.length>0&&(t.images=r)}return t}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let A=e.clippingPlanes,t=null;if(A!==null){let i=A.length;t=new Array(i);for(let s=0;s!==i;++s)t[s]=A[s].clone()}return this.clippingPlanes=t,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},et=class extends QA{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},on=td();function td(){let n=new ArrayBuffer(4),e=new Float32Array(n),A=new Uint32Array(n),t=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(t[a]=0,t[a|256]=32768,i[a]=24,i[a|256]=24):c<-14?(t[a]=1024>>-c-14,t[a|256]=1024>>-c-14|32768,i[a]=-c-1,i[a|256]=-c-1):c<=15?(t[a]=c+15<<10,t[a|256]=c+15<<10|32768,i[a]=13,i[a|256]=13):c<128?(t[a]=31744,t[a|256]=64512,i[a]=24,i[a|256]=24):(t[a]=31744,t[a|256]=64512,i[a]=13,i[a|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,l=0;for(;(c&8388608)===0;)c<<=1,l-=8388608;c&=-8388609,l+=947912704,s[a]=c|l}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)r[a]=a<<23;r[31]=1199570944,r[32]=2147483648;for(let a=33;a<63;++a)r[a]=2147483648+(a-32<<23);r[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(o[a]=1024);return{floatView:e,uint32View:A,baseTable:t,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:o}}function nd(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Fe(n,-65504,65504),on.floatView[0]=n;let e=on.uint32View[0],A=e>>23&511;return on.baseTable[A]+((e&8388607)>>on.shiftTable[A])}function id(n){let e=n>>10;return on.uint32View[0]=on.mantissaTable[on.offsetTable[e]+(n&1023)]+on.exponentTable[e],on.floatView[0]}var Ds=class{static toHalfFloat(e){return nd(e)}static fromHalfFloat(e){return id(e)}},wA=new D,Br=new Ce,sd=0,tA=class{constructor(e,A,t=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sd++}),this.name="",this.array=e,this.itemSize=A,this.count=e!==void 0?e.length/A:0,this.normalized=t,this.usage=eo,this.updateRanges=[],this.gpuType=nt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,A){this.updateRanges.push({start:e,count:A})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,A,t){e*=this.itemSize,t*=A.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=A.array[t+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let A=0,t=this.count;A<t;A++)Br.fromBufferAttribute(this,A),Br.applyMatrix3(e),this.setXY(A,Br.x,Br.y);else if(this.itemSize===3)for(let A=0,t=this.count;A<t;A++)wA.fromBufferAttribute(this,A),wA.applyMatrix3(e),this.setXYZ(A,wA.x,wA.y,wA.z);return this}applyMatrix4(e){for(let A=0,t=this.count;A<t;A++)wA.fromBufferAttribute(this,A),wA.applyMatrix4(e),this.setXYZ(A,wA.x,wA.y,wA.z);return this}applyNormalMatrix(e){for(let A=0,t=this.count;A<t;A++)wA.fromBufferAttribute(this,A),wA.applyNormalMatrix(e),this.setXYZ(A,wA.x,wA.y,wA.z);return this}transformDirection(e){for(let A=0,t=this.count;A<t;A++)wA.fromBufferAttribute(this,A),wA.transformDirection(e),this.setXYZ(A,wA.x,wA.y,wA.z);return this}set(e,A=0){return this.array.set(e,A),this}getComponent(e,A){let t=this.array[e*this.itemSize+A];return this.normalized&&(t=Ct(t,this.array)),t}setComponent(e,A,t){return this.normalized&&(t=eA(t,this.array)),this.array[e*this.itemSize+A]=t,this}getX(e){let A=this.array[e*this.itemSize];return this.normalized&&(A=Ct(A,this.array)),A}setX(e,A){return this.normalized&&(A=eA(A,this.array)),this.array[e*this.itemSize]=A,this}getY(e){let A=this.array[e*this.itemSize+1];return this.normalized&&(A=Ct(A,this.array)),A}setY(e,A){return this.normalized&&(A=eA(A,this.array)),this.array[e*this.itemSize+1]=A,this}getZ(e){let A=this.array[e*this.itemSize+2];return this.normalized&&(A=Ct(A,this.array)),A}setZ(e,A){return this.normalized&&(A=eA(A,this.array)),this.array[e*this.itemSize+2]=A,this}getW(e){let A=this.array[e*this.itemSize+3];return this.normalized&&(A=Ct(A,this.array)),A}setW(e,A){return this.normalized&&(A=eA(A,this.array)),this.array[e*this.itemSize+3]=A,this}setXY(e,A,t){return e*=this.itemSize,this.normalized&&(A=eA(A,this.array),t=eA(t,this.array)),this.array[e+0]=A,this.array[e+1]=t,this}setXYZ(e,A,t,i){return e*=this.itemSize,this.normalized&&(A=eA(A,this.array),t=eA(t,this.array),i=eA(i,this.array)),this.array[e+0]=A,this.array[e+1]=t,this.array[e+2]=i,this}setXYZW(e,A,t,i,s){return e*=this.itemSize,this.normalized&&(A=eA(A,this.array),t=eA(t,this.array),i=eA(i,this.array),s=eA(s,this.array)),this.array[e+0]=A,this.array[e+1]=t,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eo&&(e.usage=this.usage),e}};var Is=class extends tA{constructor(e,A,t){super(new Uint16Array(e),A,t)}};var Ls=class extends tA{constructor(e,A,t){super(new Uint32Array(e),A,t)}};var EA=class extends tA{constructor(e,A,t){super(new Float32Array(e),A,t)}},rd=0,gt=new De,Za=new cA,Li=new D,ot=new at,vs=new at,IA=new D,PA=class n extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Dt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cc(e)?Ls:Is)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,A){return this.attributes[e]=A,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,A,t=0){this.groups.push({start:e,count:A,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(e,A){this.drawRange.start=e,this.drawRange.count=A}applyMatrix4(e){let A=this.attributes.position;A!==void 0&&(A.applyMatrix4(e),A.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new Le().getNormalMatrix(e);t.applyNormalMatrix(s),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gt.makeRotationFromQuaternion(e),this.applyMatrix4(gt),this}rotateX(e){return gt.makeRotationX(e),this.applyMatrix4(gt),this}rotateY(e){return gt.makeRotationY(e),this.applyMatrix4(gt),this}rotateZ(e){return gt.makeRotationZ(e),this.applyMatrix4(gt),this}translate(e,A,t){return gt.makeTranslation(e,A,t),this.applyMatrix4(gt),this}scale(e,A,t){return gt.makeScale(e,A,t),this.applyMatrix4(gt),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){let A=this.getAttribute("position");if(A===void 0){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}this.setAttribute("position",new EA(t,3))}else{let t=Math.min(e.length,A.count);for(let i=0;i<t;i++){let s=e[i];A.setXYZ(i,s.x,s.y,s.z||0)}e.length>A.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),A.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new at);let e=this.attributes.position,A=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),A)for(let t=0,i=A.length;t<i;t++){let s=A[t];ot.setFromBufferAttribute(s),this.morphTargetsRelative?(IA.addVectors(this.boundingBox.min,ot.min),this.boundingBox.expandByPoint(IA),IA.addVectors(this.boundingBox.max,ot.max),this.boundingBox.expandByPoint(IA)):(this.boundingBox.expandByPoint(ot.min),this.boundingBox.expandByPoint(ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jA);let e=this.attributes.position,A=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let t=this.boundingSphere.center;if(ot.setFromBufferAttribute(e),A)for(let s=0,r=A.length;s<r;s++){let o=A[s];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(IA.addVectors(ot.min,vs.min),ot.expandByPoint(IA),IA.addVectors(ot.max,vs.max),ot.expandByPoint(IA)):(ot.expandByPoint(vs.min),ot.expandByPoint(vs.max))}ot.getCenter(t);let i=0;for(let s=0,r=e.count;s<r;s++)IA.fromBufferAttribute(e,s),i=Math.max(i,t.distanceToSquared(IA));if(A)for(let s=0,r=A.length;s<r;s++){let o=A[s],a=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)IA.fromBufferAttribute(o,c),a&&(Li.fromBufferAttribute(e,c),IA.add(Li)),i=Math.max(i,t.distanceToSquared(IA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,A=this.attributes;if(e===null||A.position===void 0||A.normal===void 0||A.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=A.position,i=A.normal,s=A.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tA(new Float32Array(4*t.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let P=0;P<t.count;P++)o[P]=new D,a[P]=new D;let c=new D,l=new D,h=new D,u=new Ce,f=new Ce,m=new Ce,g=new D,p=new D;function d(P,S,v){c.fromBufferAttribute(t,P),l.fromBufferAttribute(t,S),h.fromBufferAttribute(t,v),u.fromBufferAttribute(s,P),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,v),l.sub(c),h.sub(c),f.sub(u),m.sub(u);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(I),p.copy(h).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(I),o[P].add(g),o[S].add(g),o[v].add(g),a[P].add(p),a[S].add(p),a[v].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,S=w.length;P<S;++P){let v=w[P],I=v.start,V=v.count;for(let z=I,W=I+V;z<W;z+=3)d(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new D,x=new D,E=new D,R=new D;function b(P){E.fromBufferAttribute(i,P),R.copy(E);let S=o[P];M.copy(S),M.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(R,S);let I=x.dot(a[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,S=w.length;P<S;++P){let v=w[P],I=v.start,V=v.count;for(let z=I,W=I+V;z<W;z+=3)b(e.getX(z+0)),b(e.getX(z+1)),b(e.getX(z+2))}}computeVertexNormals(){let e=this.index,A=this.getAttribute("position");if(A!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new tA(new Float32Array(A.count*3),3),this.setAttribute("normal",t);else for(let u=0,f=t.count;u<f;u++)t.setXYZ(u,0,0,0);let i=new D,s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),g=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(A,m),s.fromBufferAttribute(A,g),r.fromBufferAttribute(A,p),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),o.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),c.fromBufferAttribute(t,p),o.add(l),a.add(l),c.add(l),t.setXYZ(m,o.x,o.y,o.z),t.setXYZ(g,a.x,a.y,a.z),t.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=A.count;u<f;u+=3)i.fromBufferAttribute(A,u+0),s.fromBufferAttribute(A,u+1),r.fromBufferAttribute(A,u+2),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),t.setXYZ(u+0,l.x,l.y,l.z),t.setXYZ(u+1,l.x,l.y,l.z),t.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let A=0,t=e.count;A<t;A++)IA.fromBufferAttribute(e,A),IA.normalize(),e.setXYZ(A,IA.x,IA.y,IA.z)}toNonIndexed(){function e(o,a){let c=o.array,l=o.itemSize,h=o.normalized,u=new c.constructor(a.length*l),f=0,m=0;for(let g=0,p=a.length;g<p;g++){o.isInterleavedBufferAttribute?f=a[g]*o.data.stride+o.offset:f=a[g]*l;for(let d=0;d<l;d++)u[m++]=c[f++]}return new tA(u,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let A=new n,t=this.index.array,i=this.attributes;for(let o in i){let a=i[o],c=e(a,t);A.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let l=0,h=c.length;l<h;l++){let u=c[l],f=e(u,t);a.push(f)}A.morphAttributes[o]=a}A.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];A.addGroup(c.start,c.count,c.materialIndex)}return A}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let A=this.index;A!==null&&(e.data.index={type:A.array.constructor.name,array:Array.prototype.slice.call(A.array)});let t=this.attributes;for(let a in t){let c=t[a];e.data.attributes[a]=c.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],l=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];l.push(f.toJSON(e.data))}l.length>0&&(i[a]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let A={};this.name=e.name;let t=e.index;t!==null&&this.setIndex(t.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(A))}let s=e.morphAttributes;for(let c in s){let l=[],h=s[c];for(let u=0,f=h.length;u<f;u++)l.push(h[u].clone(A));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sh=new De,Yn=new Ai,Nr=new jA,rh=new D,Fr=new D,Or=new D,Hr=new D,Ka=new D,zr=new D,oh=new D,kr=new D,Ze=class extends cA{constructor(e=new PA,A=new et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,A){let t=this.geometry,i=t.attributes.position,s=t.morphAttributes.position,r=t.morphTargetsRelative;A.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){zr.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let l=o[a],h=s[a];l!==0&&(Ka.fromBufferAttribute(h,e),r?zr.addScaledVector(Ka,l):zr.addScaledVector(Ka.sub(A),l))}A.add(zr)}return A}raycast(e,A){let t=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere),Nr.applyMatrix4(s),Yn.copy(e.ray).recast(e.near),!(Nr.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Nr,rh)===null||Yn.origin.distanceToSquared(rh)>(e.far-e.near)**2))&&(sh.copy(s).invert(),Yn.copy(e.ray).applyMatrix4(sh),!(t.boundingBox!==null&&Yn.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(e,A,Yn)))}_computeIntersections(e,A,t){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){let p=u[m],d=r[p.materialIndex],w=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=w,E=M;x<E;x+=3){let R=o.getX(x),b=o.getX(x+1),P=o.getX(x+2);i=Vr(this,d,e,t,c,l,h,R,b,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,A.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let p=m,d=g;p<d;p+=3){let w=o.getX(p),M=o.getX(p+1),x=o.getX(p+2);i=Vr(this,r,e,t,c,l,h,w,M,x),i&&(i.faceIndex=Math.floor(p/3),A.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){let p=u[m],d=r[p.materialIndex],w=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=w,E=M;x<E;x+=3){let R=x,b=x+1,P=x+2;i=Vr(this,d,e,t,c,l,h,R,b,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,A.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=m,d=g;p<d;p+=3){let w=p,M=p+1,x=p+2;i=Vr(this,r,e,t,c,l,h,w,M,x),i&&(i.faceIndex=Math.floor(p/3),A.push(i))}}}};function od(n,e,A,t,i,s,r,o){let a;if(e.side===OA?a=t.intersectTriangle(r,s,i,!0,o):a=t.intersectTriangle(i,s,r,e.side===It,o),a===null)return null;kr.copy(o),kr.applyMatrix4(n.matrixWorld);let c=A.ray.origin.distanceTo(kr);return c<A.near||c>A.far?null:{distance:c,point:kr.clone(),object:n}}function Vr(n,e,A,t,i,s,r,o,a,c){n.getVertexPosition(o,Fr),n.getVertexPosition(a,Or),n.getVertexPosition(c,Hr);let l=od(n,e,A,t,Fr,Or,Hr,oh);if(l){let h=new D;Rn.getBarycoord(oh,Fr,Or,Hr,h),i&&(l.uv=Rn.getInterpolatedAttribute(i,o,a,c,h,new Ce)),s&&(l.uv1=Rn.getInterpolatedAttribute(s,o,a,c,h,new Ce)),r&&(l.normal=Rn.getInterpolatedAttribute(r,o,a,c,h,new D),l.normal.dot(t.direction)>0&&l.normal.multiplyScalar(-1));let u={a:o,b:a,c,normal:new D,materialIndex:0};Rn.getNormal(Fr,Or,Hr,u.normal),l.face=u,l.barycoord=h}return l}var vt=class n extends PA{constructor(e=1,A=1,t=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:A,depth:t,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],l=[],h=[],u=0,f=0;m("z","y","x",-1,-1,t,A,e,r,s,0),m("z","y","x",1,-1,t,A,-e,r,s,1),m("x","z","y",1,1,e,t,A,i,r,2),m("x","z","y",1,-1,e,t,-A,i,r,3),m("x","y","z",1,-1,e,A,t,i,s,4),m("x","y","z",-1,-1,e,A,-t,i,s,5),this.setIndex(a),this.setAttribute("position",new EA(c,3)),this.setAttribute("normal",new EA(l,3)),this.setAttribute("uv",new EA(h,2));function m(g,p,d,w,M,x,E,R,b,P,S){let v=x/b,I=E/P,V=x/2,z=E/2,W=R/2,$=b+1,N=P+1,K=0,k=0,te=new D;for(let le=0;le<N;le++){let ge=le*I-z;for(let Oe=0;Oe<$;Oe++){let nA=Oe*v-V;te[g]=nA*w,te[p]=ge*M,te[d]=W,c.push(te.x,te.y,te.z),te[g]=0,te[p]=0,te[d]=R>0?1:-1,l.push(te.x,te.y,te.z),h.push(Oe/b),h.push(1-le/P),K+=1}}for(let le=0;le<P;le++)for(let ge=0;ge<b;ge++){let Oe=u+ge+$*le,nA=u+ge+$*(le+1),q=u+(ge+1)+$*(le+1),ee=u+(ge+1)+$*le;a.push(Oe,nA,ee),a.push(nA,q,ee),k+=6}o.addGroup(f,k,S),f+=k,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ci(n){let e={};for(let A in n){e[A]={};for(let t in n[A]){let i=n[A][t];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[A][t]=null):e[A][t]=i.clone():Array.isArray(i)?e[A][t]=i.slice():e[A][t]=i}}return e}function qA(n){let e={};for(let A=0;A<n.length;A++){let t=ci(n[A]);for(let i in t)e[i]=t[i]}return e}function ad(n){let e=[];for(let A=0;A<n.length;A++)e.push(n[A].clone());return e}function Dc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}var ra={clone:ci,merge:qA},cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,LA=class extends QA{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ci(e.uniforms),this.uniformsGroups=ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let A=super.toJSON(e);A.glslVersion=this.glslVersion,A.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?A.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?A.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?A.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?A.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?A.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?A.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?A.uniforms[i]={type:"m4",value:r.toArray()}:A.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(A.defines=this.defines),A.vertexShader=this.vertexShader,A.fragmentShader=this.fragmentShader,A.lights=this.lights,A.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(A.extensions=t),A}},Us=class extends cA{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Vt}copy(e,A){return super.copy(e,A),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,A){super.updateWorldMatrix(e,A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},En=new D,ah=new Ce,ch=new Ce,_A=class extends Us{constructor(e=50,A=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=A,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,A){return super.copy(e,A),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let A=.5*this.getFilmHeight()/e;this.fov=ei*2*Math.atan(A),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ei*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,A,t){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(En.x,En.y).multiplyScalar(-e/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(En.x,En.y).multiplyScalar(-e/En.z)}getViewSize(e,A){return this.getViewBounds(e,ah,ch),A.subVectors(ch,ah)}setViewOffset(e,A,t,i,s,r){this.aspect=e/A,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=A,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,A=e*Math.tan(bs*.5*this.fov)/this.zoom,t=2*A,i=this.aspect*t,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/a,A-=r.offsetY*t/c,i*=r.width/a,t*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,A,A-t,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let A=super.toJSON(e);return A.object.fov=this.fov,A.object.zoom=this.zoom,A.object.near=this.near,A.object.far=this.far,A.object.focus=this.focus,A.object.aspect=this.aspect,this.view!==null&&(A.object.view=Object.assign({},this.view)),A.object.filmGauge=this.filmGauge,A.object.filmOffset=this.filmOffset,A}},Ui=-90,Bi=1,Gi=class extends cA{constructor(e,A,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _A(Ui,Bi,e,A);i.layers=this.layers,this.add(i);let s=new _A(Ui,Bi,e,A);s.layers=this.layers,this.add(s);let r=new _A(Ui,Bi,e,A);r.layers=this.layers,this.add(r);let o=new _A(Ui,Bi,e,A);o.layers=this.layers,this.add(o);let a=new _A(Ui,Bi,e,A);a.layers=this.layers,this.add(a);let c=new _A(Ui,Bi,e,A);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,A=this.children.concat(),[t,i,s,r,o,a]=A;for(let c of A)this.remove(c);if(e===Vt)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Rs)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of A)this.add(c),c.updateMatrixWorld()}update(e,A){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,c,l]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,e.setRenderTarget(t,0,i),e.render(A,s),e.setRenderTarget(t,1,i),e.render(A,r),e.setRenderTarget(t,2,i),e.render(A,o),e.setRenderTarget(t,3,i),e.render(A,a),e.setRenderTarget(t,4,i),e.render(A,c),t.texture.generateMipmaps=g,e.setRenderTarget(t,5,i),e.render(A,l),e.setRenderTarget(h,u,f),e.xr.enabled=m,t.texture.needsPMREMUpdate=!0}},Bs=class extends xA{constructor(e=[],A=ri,t,i,s,r,o,a,c,l){super(e,A,t,i,s,r,o,a,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wi=class extends RA{constructor(e=1,A={}){super(e,e,A),this.isWebGLCubeRenderTarget=!0;let t={width:e,height:e,depth:1},i=[t,t,t,t,t,t];this.texture=new Bs(i,A.mapping,A.wrapS,A.wrapT,A.magFilter,A.minFilter,A.format,A.type,A.anisotropy,A.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=A.generateMipmaps!==void 0?A.generateMipmaps:!1,this.texture.minFilter=A.minFilter!==void 0?A.minFilter:aA}fromEquirectangularTexture(e,A){this.texture.type=A.type,this.texture.colorSpace=A.colorSpace,this.texture.generateMipmaps=A.generateMipmaps,this.texture.minFilter=A.minFilter,this.texture.magFilter=A.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vt(5,5,5),s=new LA({name:"CubemapFromEquirect",uniforms:ci(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:OA,blending:pn});s.uniforms.tEquirect.value=A;let r=new Ze(i,s),o=A.minFilter;return A.minFilter===Nt&&(A.minFilter=aA),new Gi(1,10,this).update(e,r),A.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,A=!0,t=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(A,t,i);e.setRenderTarget(s)}},JA=class extends cA{constructor(){super(),this.isGroup=!0,this.type="Group"}},hd={type:"move"},Xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new JA,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new JA,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new JA,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let A=this._hand;if(A)for(let t of e.hand.values())this._getHandJoint(A,t)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,A,t){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,c=this._hand;if(e&&A.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let p=A.getJointPose(g,t),d=this._getHandJoint(c,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=l.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=A.getPose(e.gripSpace,t),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=A.getPose(e.targetRaySpace,t),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hd)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,A){if(e.joints[A.jointName]===void 0){let t=new JA;t.matrixAutoUpdate=!1,t.visible=!1,e.joints[A.jointName]=t,e.add(t)}return e.joints[A.jointName]}};var Ut=class extends cA{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lt,this.environmentIntensity=1,this.environmentRotation=new Lt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,A){return super.copy(e,A),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let A=super.toJSON(e);return this.fog!==null&&(A.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(A.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(A.object.backgroundIntensity=this.backgroundIntensity),A.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(A.object.environmentIntensity=this.environmentIntensity),A.object.environmentRotation=this.environmentRotation.toArray(),A}},ti=class{constructor(e,A){this.isInterleavedBuffer=!0,this.array=e,this.stride=A,this.count=e!==void 0?e.length/A:0,this.usage=eo,this.updateRanges=[],this.version=0,this.uuid=Dt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,A){this.updateRanges.push({start:e,count:A})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,A,t){e*=this.stride,t*=A.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=A.array[t+i];return this}set(e,A=0){return this.array.set(e,A),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let A=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(A,this.stride);return t.setUsage(this.usage),t}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},KA=new D,Cn=class n{constructor(e,A,t,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=A,this.offset=t,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let A=0,t=this.data.count;A<t;A++)KA.fromBufferAttribute(this,A),KA.applyMatrix4(e),this.setXYZ(A,KA.x,KA.y,KA.z);return this}applyNormalMatrix(e){for(let A=0,t=this.count;A<t;A++)KA.fromBufferAttribute(this,A),KA.applyNormalMatrix(e),this.setXYZ(A,KA.x,KA.y,KA.z);return this}transformDirection(e){for(let A=0,t=this.count;A<t;A++)KA.fromBufferAttribute(this,A),KA.transformDirection(e),this.setXYZ(A,KA.x,KA.y,KA.z);return this}getComponent(e,A){let t=this.array[e*this.data.stride+this.offset+A];return this.normalized&&(t=Ct(t,this.array)),t}setComponent(e,A,t){return this.normalized&&(t=eA(t,this.array)),this.data.array[e*this.data.stride+this.offset+A]=t,this}setX(e,A){return this.normalized&&(A=eA(A,this.array)),this.data.array[e*this.data.stride+this.offset]=A,this}setY(e,A){return this.normalized&&(A=eA(A,this.array)),this.data.array[e*this.data.stride+this.offset+1]=A,this}setZ(e,A){return this.normalized&&(A=eA(A,this.array)),this.data.array[e*this.data.stride+this.offset+2]=A,this}setW(e,A){return this.normalized&&(A=eA(A,this.array)),this.data.array[e*this.data.stride+this.offset+3]=A,this}getX(e){let A=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(A=Ct(A,this.array)),A}getY(e){let A=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(A=Ct(A,this.array)),A}getZ(e){let A=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(A=Ct(A,this.array)),A}getW(e){let A=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(A=Ct(A,this.array)),A}setXY(e,A,t){return e=e*this.data.stride+this.offset,this.normalized&&(A=eA(A,this.array),t=eA(t,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this}setXYZ(e,A,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(A=eA(A,this.array),t=eA(t,this.array),i=eA(i,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this.data.array[e+2]=i,this}setXYZW(e,A,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(A=eA(A,this.array),t=eA(t,this.array),i=eA(i,this.array),s=eA(s,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let A=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)A.push(this.data.array[i+s])}return new tA(new this.array.constructor(A),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let A=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)A.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:A,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var lh=new D,hh=new Ie,uh=new Ie,ud=new D,fh=new De,Gr=new D,$a=new jA,dh=new De,Ja=new Ai,Ns=class extends Ze{constructor(e,A){super(e,A),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tc,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new at),this.boundingBox.makeEmpty();let A=e.getAttribute("position");for(let t=0;t<A.count;t++)this.getVertexPosition(t,Gr),this.boundingBox.expandByPoint(Gr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jA),this.boundingSphere.makeEmpty();let A=e.getAttribute("position");for(let t=0;t<A.count;t++)this.getVertexPosition(t,Gr),this.boundingSphere.expandByPoint(Gr)}copy(e,A){return super.copy(e,A),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,A){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),e.ray.intersectsSphere($a)!==!1&&(dh.copy(i).invert(),Ja.copy(e.ray).applyMatrix4(dh),!(this.boundingBox!==null&&Ja.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,A,Ja)))}getVertexPosition(e,A){return super.getVertexPosition(e,A),this.applyBoneTransform(e,A),A}bind(e,A){this.skeleton=e,A===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),A=this.matrixWorld),this.bindMatrix.copy(A),this.bindMatrixInverse.copy(A).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ie,A=this.geometry.attributes.skinWeight;for(let t=0,i=A.count;t<i;t++){e.fromBufferAttribute(A,t);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),A.setXYZW(t,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===tc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Au?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,A){let t=this.skeleton,i=this.geometry;hh.fromBufferAttribute(i.attributes.skinIndex,e),uh.fromBufferAttribute(i.attributes.skinWeight,e),lh.copy(A).applyMatrix4(this.bindMatrix),A.set(0,0,0);for(let s=0;s<4;s++){let r=uh.getComponent(s);if(r!==0){let o=hh.getComponent(s);fh.multiplyMatrices(t.bones[o].matrixWorld,t.boneInverses[o]),A.addScaledVector(ud.copy(lh).applyMatrix4(fh),r)}}return A.applyMatrix4(this.bindMatrixInverse)}},qi=class extends cA{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wt=class extends xA{constructor(e=null,A=1,t=1,i,s,r,o,a,c=bA,l=bA,h,u){super(null,r,o,a,c,l,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:A,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ph=new De,fd=new De,Fs=class n{constructor(e=[],A=[]){this.uuid=Dt(),this.bones=e.slice(0),this.boneInverses=A,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,A=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),A.length===0)this.calculateInverses();else if(e.length!==A.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,A=this.bones.length;e<A;e++){let t=new De;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,A=this.bones.length;e<A;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,A=this.bones.length;e<A;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,A=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:fd;ph.multiplyMatrices(o,A[s]),ph.toArray(t,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let A=new Float32Array(e*e*4);A.set(this.boneMatrices);let t=new Wt(A,e,e,UA,nt);return t.needsUpdate=!0,this.boneMatrices=A,this.boneTexture=t,this}getBoneByName(e){for(let A=0,t=this.bones.length;A<t;A++){let i=this.bones[A];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,A){this.uuid=e.uuid;for(let t=0,i=e.bones.length;t<i;t++){let s=e.bones[t],r=A[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new qi),this.bones.push(r),this.boneInverses.push(new De().fromArray(e.boneInverses[t]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let A=this.bones,t=this.boneInverses;for(let i=0,s=A.length;i<s;i++){let r=A[i];e.bones.push(r.uuid);let o=t[i];e.boneInverses.push(o.toArray())}return e}},Dn=class extends tA{constructor(e,A,t,i=1){super(e,A,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ni=new De,mh=new De,Wr=[],gh=new at,dd=new De,ys=new Ze,Ms=new jA,Os=class extends Ze{constructor(e,A,t){super(e,A),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,dd)}computeBoundingBox(){let e=this.geometry,A=this.count;this.boundingBox===null&&(this.boundingBox=new at),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<A;t++)this.getMatrixAt(t,Ni),gh.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(gh)}computeBoundingSphere(){let e=this.geometry,A=this.count;this.boundingSphere===null&&(this.boundingSphere=new jA),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<A;t++)this.getMatrixAt(t,Ni),Ms.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(Ms)}copy(e,A){return super.copy(e,A),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,A){A.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,A){A.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,A){let t=A.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t.length+1,r=e*s+1;for(let o=0;o<t.length;o++)t[o]=i[r+o]}raycast(e,A){let t=this.matrixWorld,i=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(t),e.ray.intersectsSphere(Ms)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ni),mh.multiplyMatrices(t,Ni),ys.matrixWorld=mh,ys.raycast(e,Wr);for(let r=0,o=Wr.length;r<o;r++){let a=Wr[r];a.instanceId=s,a.object=this,A.push(a)}Wr.length=0}}setColorAt(e,A){this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),A.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,A){A.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,A){let t=A.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new Wt(new Float32Array(i*this.count),i,this.count,mn,nt));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<t.length;c++)r+=t[c];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;s[a]=o,s.set(t,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ja=new D,pd=new D,md=new Le,_t=class{constructor(e=new D(1,0,0),A=0){this.isPlane=!0,this.normal=e,this.constant=A}set(e,A){return this.normal.copy(e),this.constant=A,this}setComponents(e,A,t,i){return this.normal.set(e,A,t),this.constant=i,this}setFromNormalAndCoplanarPoint(e,A){return this.normal.copy(e),this.constant=-A.dot(this.normal),this}setFromCoplanarPoints(e,A,t){let i=ja.subVectors(t,A).cross(pd.subVectors(e,A)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,A){return A.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,A){let t=e.delta(ja),i=this.normal.dot(t);if(i===0)return this.distanceToPoint(e.start)===0?A.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:A.copy(e.start).addScaledVector(t,s)}intersectsLine(e){let A=this.distanceToPoint(e.start),t=this.distanceToPoint(e.end);return A<0&&t>0||t<0&&A>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,A){let t=A||md.getNormalMatrix(e),i=this.coplanarPoint(ja).applyMatrix4(e),s=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new jA,Xr=new D,Yi=class{constructor(e=new _t,A=new _t,t=new _t,i=new _t,s=new _t,r=new _t){this.planes=[e,A,t,i,s,r]}set(e,A,t,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(A),o[2].copy(t),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let A=this.planes;for(let t=0;t<6;t++)A[t].copy(e.planes[t]);return this}setFromProjectionMatrix(e,A=Vt){let t=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],a=i[3],c=i[4],l=i[5],h=i[6],u=i[7],f=i[8],m=i[9],g=i[10],p=i[11],d=i[12],w=i[13],M=i[14],x=i[15];if(t[0].setComponents(a-s,u-c,p-f,x-d).normalize(),t[1].setComponents(a+s,u+c,p+f,x+d).normalize(),t[2].setComponents(a+r,u+l,p+m,x+w).normalize(),t[3].setComponents(a-r,u-l,p-m,x-w).normalize(),t[4].setComponents(a-o,u-h,p-g,x-M).normalize(),A===Vt)t[5].setComponents(a+o,u+h,p+g,x+M).normalize();else if(A===Rs)t[5].setComponents(o,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+A);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let A=e.geometry;A.boundingSphere===null&&A.computeBoundingSphere(),Zn.copy(A.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(e){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(e){let A=this.planes,t=e.center,i=-e.radius;for(let s=0;s<6;s++)if(A[s].distanceToPoint(t)<i)return!1;return!0}intersectsBox(e){let A=this.planes;for(let t=0;t<6;t++){let i=A[t];if(Xr.x=i.normal.x>0?e.max.x:e.min.x,Xr.y=i.normal.y>0?e.max.y:e.min.y,Xr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let A=this.planes;for(let t=0;t<6;t++)if(A[t].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zi=class extends QA{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},io=new D,so=new D,_h=new De,Ss=new Ai,qr=new jA,Qa=new D,xh=new D,ni=class extends cA{constructor(e=new PA,A=new Zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let A=e.attributes.position,t=[0];for(let i=1,s=A.count;i<s;i++)io.fromBufferAttribute(A,i-1),so.fromBufferAttribute(A,i),t[i]=t[i-1],t[i]+=io.distanceTo(so);e.setAttribute("lineDistance",new EA(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,A){let t=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere),qr.applyMatrix4(i),qr.radius+=s,e.ray.intersectsSphere(qr)===!1)return;_h.copy(i).invert(),Ss.copy(e.ray).applyMatrix4(_h);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=this.isLineSegments?2:1,l=t.index,u=t.attributes.position;if(l!==null){let f=Math.max(0,r.start),m=Math.min(l.count,r.start+r.count);for(let g=f,p=m-1;g<p;g+=c){let d=l.getX(g),w=l.getX(g+1),M=Yr(this,e,Ss,a,d,w,g);M&&A.push(M)}if(this.isLineLoop){let g=l.getX(m-1),p=l.getX(f),d=Yr(this,e,Ss,a,g,p,m-1);d&&A.push(d)}}else{let f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let g=f,p=m-1;g<p;g+=c){let d=Yr(this,e,Ss,a,g,g+1,g);d&&A.push(d)}if(this.isLineLoop){let g=Yr(this,e,Ss,a,m-1,f,m-1);g&&A.push(g)}}}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Yr(n,e,A,t,i,s,r){let o=n.geometry.attributes.position;if(io.fromBufferAttribute(o,i),so.fromBufferAttribute(o,s),A.distanceSqToSegment(io,so,Qa,xh)>t)return;Qa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Qa);if(!(c<e.near||c>e.far))return{distance:c,point:xh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var vh=new D,yh=new D,Hs=class extends ni{constructor(e,A){super(e,A),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let A=e.attributes.position,t=[];for(let i=0,s=A.count;i<s;i+=2)vh.fromBufferAttribute(A,i),yh.fromBufferAttribute(A,i+1),t[i]=i===0?0:t[i-1],t[i+1]=t[i]+vh.distanceTo(yh);e.setAttribute("lineDistance",new EA(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zs=class extends ni{constructor(e,A){super(e,A),this.isLineLoop=!0,this.type="LineLoop"}},Ki=class extends QA{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mh=new De,oc=new Ai,Zr=new jA,Kr=new D,ks=class extends cA{constructor(e=new PA,A=new Ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,A){let t=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=s,e.ray.intersectsSphere(Zr)===!1)return;Mh.copy(i).invert(),oc.copy(e.ray).applyMatrix4(Mh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=t.index,h=t.attributes.position;if(c!==null){let u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=u,g=f;m<g;m++){let p=c.getX(m);Kr.fromBufferAttribute(h,p),Sh(Kr,p,a,i,e,A,this)}}else{let u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let m=u,g=f;m<g;m++)Kr.fromBufferAttribute(h,m),Sh(Kr,m,a,i,e,A,this)}}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Sh(n,e,A,t,i,s,r){let o=oc.distanceSqToPoint(n);if(o<A){let a=new D;oc.closestPointToPoint(n,a),a.applyMatrix4(t);let c=i.ray.origin.distanceTo(a);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var ii=class extends xA{constructor(e,A,t=In,i,s,r,o=bA,a=bA,c,l=Hi){if(l!==Hi&&l!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,s,r,o,a,l,t,c),this.isDepthTexture=!0,this.image={width:e,height:A},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ki(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let A=super.toJSON(e);return this.compareFunction!==null&&(A.compareFunction=this.compareFunction),A}};var Vs=class n extends PA{constructor(e=1,A=32,t=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:A,thetaStart:t,thetaLength:i},A=Math.max(3,A);let s=[],r=[],o=[],a=[],c=new D,l=new Ce;r.push(0,0,0),o.push(0,0,1),a.push(.5,.5);for(let h=0,u=3;h<=A;h++,u+=3){let f=t+h/A*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(r[u]/e+1)/2,l.y=(r[u+1]/e+1)/2,a.push(l.x,l.y)}for(let h=1;h<=A;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new EA(r,3)),this.setAttribute("normal",new EA(o,3)),this.setAttribute("uv",new EA(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var FA=class n extends PA{constructor(e=1,A=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:A,widthSegments:t,heightSegments:i};let s=e/2,r=A/2,o=Math.floor(t),a=Math.floor(i),c=o+1,l=a+1,h=e/o,u=A/a,f=[],m=[],g=[],p=[];for(let d=0;d<l;d++){let w=d*u-r;for(let M=0;M<c;M++){let x=M*h-s;m.push(x,-w,0),g.push(0,0,1),p.push(M/o),p.push(1-d/a)}}for(let d=0;d<a;d++)for(let w=0;w<o;w++){let M=w+c*d,x=w+c*(d+1),E=w+1+c*(d+1),R=w+1+c*d;f.push(M,x,R),f.push(x,E,R)}this.setIndex(f),this.setAttribute("position",new EA(m,3)),this.setAttribute("normal",new EA(g,3)),this.setAttribute("uv",new EA(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gs=class n extends PA{constructor(e=1,A=32,t=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:A,heightSegments:t,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},A=Math.max(3,Math.floor(A)),t=Math.max(2,Math.floor(t));let a=Math.min(r+o,Math.PI),c=0,l=[],h=new D,u=new D,f=[],m=[],g=[],p=[];for(let d=0;d<=t;d++){let w=[],M=d/t,x=0;d===0&&r===0?x=.5/A:d===t&&a===Math.PI&&(x=-.5/A);for(let E=0;E<=A;E++){let R=E/A;h.x=-e*Math.cos(i+R*s)*Math.sin(r+M*o),h.y=e*Math.cos(r+M*o),h.z=e*Math.sin(i+R*s)*Math.sin(r+M*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(R+x,1-M),w.push(c++)}l.push(w)}for(let d=0;d<t;d++)for(let w=0;w<A;w++){let M=l[d][w+1],x=l[d][w],E=l[d+1][w],R=l[d+1][w+1];(d!==0||r>0)&&f.push(M,x,R),(d!==t-1||a<Math.PI)&&f.push(x,E,R)}this.setIndex(f),this.setAttribute("position",new EA(m,3)),this.setAttribute("normal",new EA(g,3)),this.setAttribute("uv",new EA(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $i=class extends LA{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},At=class extends QA{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},XA=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(A){this.ior=(1+.4*A)/(1-.4*A)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ro=class extends QA{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oo=class extends QA{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $r(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _d(n){function e(i,s){return n[i]-n[s]}let A=n.length,t=new Array(A);for(let i=0;i!==A;++i)t[i]=i;return t.sort(e),t}function wh(n,e,A){let t=n.length,i=new n.constructor(t);for(let s=0,r=0;r!==t;++s){let o=A[s]*e;for(let a=0;a!==e;++a)i[r++]=n[o+a]}return i}function _u(n,e,A,t){let i=1,s=n[0];for(;s!==void 0&&s[t]===void 0;)s=n[i++];if(s===void 0)return;let r=s[t];if(r!==void 0)if(Array.isArray(r))do r=s[t],r!==void 0&&(e.push(s.time),A.push(...r)),s=n[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[t],r!==void 0&&(e.push(s.time),r.toArray(A,A.length)),s=n[i++];while(s!==void 0);else do r=s[t],r!==void 0&&(e.push(s.time),A.push(r)),s=n[i++];while(s!==void 0)}var hn=class{constructor(e,A,t,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new A.constructor(t),this.sampleValues=A,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(e){let A=this.parameterPositions,t=this._cachedIndex,i=A[t],s=A[t-1];t:{e:{let r;A:{n:if(!(e<i)){for(let o=t+2;;){if(i===void 0){if(e<s)break n;return t=A.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===o)break;if(s=i,i=A[++t],e<i)break e}r=A.length;break A}if(!(e>=s)){let o=A[1];e<o&&(t=2,s=o);for(let a=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===a)break;if(i=s,s=A[--t-1],e>=s)break e}r=t,t=0;break A}break t}for(;t<r;){let o=t+r>>>1;e<A[o]?r=o:t=o+1}if(i=A[t],s=A[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=A.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,i)}return this.interpolate_(t,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let A=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)A[r]=t[s+r];return A}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends hn{constructor(e,A,t,i){super(e,A,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,A,t){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case ic:s=e,o=2*A-t;break;case sc:s=i.length-2,o=A+i[s]-i[s+1];break;default:s=e,o=t}if(a===void 0)switch(this.getSettings_().endingEnd){case ic:r=e,a=2*t-A;break;case sc:r=1,a=t+i[1]-i[0];break;default:r=e-1,a=A}let c=(t-A)*.5,l=this.valueSize;this._weightPrev=c/(A-o),this._weightNext=c/(a-t),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(t-A)/(i-A),g=m*m,p=g*m,d=-u*p+2*u*g-u*m,w=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*m+1,M=(-1-f)*p+(1.5+f)*g+.5*m,x=f*p-f*g;for(let E=0;E!==o;++E)s[E]=d*r[l+E]+w*r[c+E]+M*r[a+E]+x*r[h+E];return s}},co=class extends hn{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,l=(t-A)/(i-A),h=1-l;for(let u=0;u!==o;++u)s[u]=r[c+u]*h+r[a+u]*l;return s}},lo=class extends hn{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tt=class{constructor(e,A,t,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(A===void 0||A.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$r(A,this.TimeBufferType),this.values=$r(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let A=e.constructor,t;if(A.toJSON!==this.toJSON)t=A.toJSON(e);else{t={name:e.name,times:$r(e.times,Array),values:$r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(t.interpolation=i)}return t.type=e.ValueTypeName,t}InterpolantFactoryMethodDiscrete(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let A;switch(e){case jn:A=this.InterpolantFactoryMethodDiscrete;break;case Qn:A=this.InterpolantFactoryMethodLinear;break;case Jr:A=this.InterpolantFactoryMethodSmooth;break}if(A===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=A,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jn;case this.InterpolantFactoryMethodLinear:return Qn;case this.InterpolantFactoryMethodSmooth:return Jr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let A=this.times;for(let t=0,i=A.length;t!==i;++t)A[t]+=e}return this}scale(e){if(e!==1){let A=this.times;for(let t=0,i=A.length;t!==i;++t)A[t]*=e}return this}trim(e,A){let t=this.times,i=t.length,s=0,r=i-1;for(;s!==i&&t[s]<e;)++s;for(;r!==-1&&t[r]>A;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=t.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,A=this.getValueSize();A-Math.floor(A)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let t=this.times,i=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=t[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&gd(i))for(let o=0,a=i.length;o!==a;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),A=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===Jr,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(i)a=!0;else{let h=o*t,u=h-t,f=h+t;for(let m=0;m!==t;++m){let g=A[h+m];if(g!==A[u+m]||g!==A[f+m]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let h=o*t,u=r*t;for(let f=0;f!==t;++f)A[u+f]=A[h+f]}++r}}if(s>0){e[r]=e[s];for(let o=s*t,a=r*t,c=0;c!==t;++c)A[a+c]=A[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=A.slice(0,r*t)):(this.times=e,this.values=A),this}clone(){let e=this.times.slice(),A=this.values.slice(),t=this.constructor,i=new t(this.name,e,A);return i.createInterpolant=this.createInterpolant,i}};tt.prototype.ValueTypeName="";tt.prototype.TimeBufferType=Float32Array;tt.prototype.ValueBufferType=Float32Array;tt.prototype.DefaultInterpolation=Qn;var un=class extends tt{constructor(e,A,t){super(e,A,t)}};un.prototype.ValueTypeName="bool";un.prototype.ValueBufferType=Array;un.prototype.DefaultInterpolation=jn;un.prototype.InterpolantFactoryMethodLinear=void 0;un.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends tt{constructor(e,A,t,i){super(e,A,t,i)}};Ws.prototype.ValueTypeName="color";var Xt=class extends tt{constructor(e,A,t,i){super(e,A,t,i)}};Xt.prototype.ValueTypeName="number";var ho=class extends hn{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(t-A)/(i-A),c=e*o;for(let l=c+o;c!==l;c+=4)xt.slerpFlat(s,0,r,c-o,r,c,a);return s}},qt=class extends tt{constructor(e,A,t,i){super(e,A,t,i)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}};qt.prototype.ValueTypeName="quaternion";qt.prototype.InterpolantFactoryMethodSmooth=void 0;var fn=class extends tt{constructor(e,A,t){super(e,A,t)}};fn.prototype.ValueTypeName="string";fn.prototype.ValueBufferType=Array;fn.prototype.DefaultInterpolation=jn;fn.prototype.InterpolantFactoryMethodLinear=void 0;fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yt=class extends tt{constructor(e,A,t,i){super(e,A,t,i)}};Yt.prototype.ValueTypeName="vector";var Xs=class{constructor(e="",A=-1,t=[],i=tu){this.name=e,this.tracks=t,this.duration=A,this.blendMode=i,this.uuid=Dt(),this.duration<0&&this.resetDuration()}static parse(e){let A=[],t=e.tracks,i=1/(e.fps||1);for(let r=0,o=t.length;r!==o;++r)A.push(vd(t[r]).scale(i));let s=new this(e.name,e.duration,A,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let A=[],t=e.tracks,i={name:e.name,duration:e.duration,tracks:A,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=t.length;s!==r;++s)A.push(tt.toJSON(t[s]));return i}static CreateFromMorphTargetSequence(e,A,t,i){let s=A.length,r=[];for(let o=0;o<s;o++){let a=[],c=[];a.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let l=_d(a);a=wh(a,1,l),c=wh(c,1,l),!i&&a[0]===0&&(a.push(s),c.push(c[0])),r.push(new Xt(".morphTargetInfluences["+A[o].name+"]",a,c).scale(1/t))}return new this(e,-1,r)}static findByName(e,A){let t=e;if(!Array.isArray(e)){let i=e;t=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<t.length;i++)if(t[i].name===A)return t[i];return null}static CreateClipsFromMorphTargetSequences(e,A,t){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.name.match(s);if(l&&l.length>1){let h=l[1],u=i[h];u||(i[h]=u=[]),u.push(c)}}let r=[];for(let o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],A,t));return r}static parseAnimation(e,A){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(h,u,f,m,g){if(f.length!==0){let p=[],d=[];_u(f,p,d,m),p.length!==0&&g.push(new h(u,p,d))}},i=[],s=e.name||"default",r=e.fps||30,o=e.blendMode,a=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let g=0;g<u[m].morphTargets.length;g++)f[u[m].morphTargets[g]]=-1;for(let g in f){let p=[],d=[];for(let w=0;w!==u[m].morphTargets.length;++w){let M=u[m];p.push(M.time),d.push(M.morphTarget===g?1:0)}i.push(new Xt(".morphTargetInfluence["+g+"]",p,d))}a=f.length*r}else{let f=".bones["+A[h].name+"]";t(Yt,f+".position",u,"pos",i),t(qt,f+".quaternion",u,"rot",i),t(Yt,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,a,i,o)}resetDuration(){let e=this.tracks,A=0;for(let t=0,i=e.length;t!==i;++t){let s=this.tracks[t];A=Math.max(A,s.times[s.times.length-1])}return this.duration=A,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let A=0;A<this.tracks.length;A++)e=e&&this.tracks[A].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let A=0;A<this.tracks.length;A++)e.push(this.tracks[A].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function xd(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xt;case"vector":case"vector2":case"vector3":case"vector4":return Yt;case"color":return Ws;case"quaternion":return qt;case"bool":case"boolean":return un;case"string":return fn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function vd(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xd(n.type);if(n.times===void 0){let A=[],t=[];_u(n.keys,A,t,"value"),n.times=A,n.values=t}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var an={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},uo=class{constructor(e,A,t){let i=this,s=!1,r=0,o=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=A,this.onError=t,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,o),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return a?a(l):l},this.setURLModifier=function(l){return a=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null}}},xu=new uo,Zt=class{constructor(e){this.manager=e!==void 0?e:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,A){let t=this;return new Promise(function(i,s){t.load(e,i,A,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Zt.DEFAULT_MATERIAL_NAME="__DEFAULT";var rn={},ac=class extends Error{constructor(e,A){super(e),this.response=A}},Ji=class extends Zt{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,A,t,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=an.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{A&&A(s),this.manager.itemEnd(e)},0),s;if(rn[e]!==void 0){rn[e].push({onLoad:A,onProgress:t,onError:i});return}rn[e]=[],rn[e].push({onLoad:A,onProgress:t,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,a=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=rn[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0,g=0,p=new ReadableStream({start(d){w();function w(){h.read().then(({done:M,value:x})=>{if(M)d.close();else{g+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:f});for(let R=0,b=l.length;R<b;R++){let P=l[R];P.onProgress&&P.onProgress(E)}d.enqueue(x),w()}},M=>{d.error(M)})}}});return new Response(p)}else throw new ac(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(l=>new DOMParser().parseFromString(l,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{an.add(e,c);let l=rn[e];delete rn[e];for(let h=0,u=l.length;h<u;h++){let f=l[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let l=rn[e];if(l===void 0)throw this.manager.itemError(e),c;delete rn[e];for(let h=0,u=l.length;h<u;h++){let f=l[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var fo=class extends Zt{constructor(e){super(e)}load(e,A,t,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=an.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){A&&A(r),s.manager.itemEnd(e)},0),r;let o=zi("img");function a(){l(),an.add(e,this),A&&A(this),s.manager.itemEnd(e)}function c(h){l(),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){o.removeEventListener("load",a,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var qs=class extends Zt{constructor(e){super(e)}load(e,A,t,i){let s=new xA,r=new fo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,A!==void 0&&A(s)},t,i),s}},ji=class extends cA{constructor(e,A=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=A}dispose(){}copy(e,A){return super.copy(e,A),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let A=super.toJSON(e);return A.object.color=this.color.getHex(),A.object.intensity=this.intensity,this.groundColor!==void 0&&(A.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(A.object.distance=this.distance),this.angle!==void 0&&(A.object.angle=this.angle),this.decay!==void 0&&(A.object.decay=this.decay),this.penumbra!==void 0&&(A.object.penumbra=this.penumbra),this.shadow!==void 0&&(A.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(A.object.target=this.target.uuid),A}};var ec=new De,bh=new D,Th=new D,Ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=lt,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let A=this.camera,t=this.matrix;bh.setFromMatrixPosition(e.matrixWorld),A.position.copy(bh),Th.setFromMatrixPosition(e.target.matrixWorld),A.lookAt(Th),A.updateMatrixWorld(),ec.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cc=class extends Ys{constructor(){super(new _A(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let A=this.camera,t=ei*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||A.far;(t!==A.fov||i!==A.aspect||s!==A.far)&&(A.fov=t,A.aspect=i,A.far=s,A.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},si=class extends ji{constructor(e,A,t=0,i=Math.PI/3,s=0,r=2){super(e,A),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cA.DEFAULT_UP),this.updateMatrix(),this.target=new cA,this.distance=t,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new cc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,A){return super.copy(e,A),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Eh=new De,ws=new D,Ac=new D,lc=class extends Ys{constructor(){super(new _A(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,A=0){let t=this.camera,i=this.matrix,s=e.distance||t.far;s!==t.far&&(t.far=s,t.updateProjectionMatrix()),ws.setFromMatrixPosition(e.matrixWorld),t.position.copy(ws),Ac.copy(t.position),Ac.add(this._cubeDirections[A]),t.up.copy(this._cubeUps[A]),t.lookAt(Ac),t.updateMatrixWorld(),i.makeTranslation(-ws.x,-ws.y,-ws.z),Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh)}},Zs=class extends ji{constructor(e,A,t=0,i=2){super(e,A),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=i,this.shadow=new lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,A){return super.copy(e,A),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ct=class extends Us{constructor(e=-1,A=1,t=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=A,this.top=t,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,A){return super.copy(e,A),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,A,t,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=A,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),A=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=t-e,r=t+e,o=i+A,a=i-A;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=l*this.view.offsetY,a=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let A=super.toJSON(e);return A.object.zoom=this.zoom,A.object.left=this.left,A.object.right=this.right,A.object.top=this.top,A.object.bottom=this.bottom,A.object.near=this.near,A.object.far=this.far,this.view!==null&&(A.object.view=Object.assign({},this.view)),A}},hc=class extends Ys{constructor(){super(new ct(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends ji{constructor(e,A){super(e,A),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cA.DEFAULT_UP),this.updateMatrix(),this.target=new cA,this.shadow=new hc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var dn=class{static extractUrlBase(e){let A=e.lastIndexOf("/");return A===-1?"./":e.slice(0,A+1)}static resolveURL(e,A){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(A)&&/^\//.test(e)&&(A=A.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:A+e)}},$s=class extends PA{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Js=class extends Zt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,A,t,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=an.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{A&&A(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){A&&A(r),s.manager.itemEnd(e)},0),r}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let a=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return an.add(e,c),A&&A(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),an.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});an.add(e,a),s.manager.itemStart(e)}};var po=class extends _A{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ic="\\[\\]\\.:\\/",yd=new RegExp("["+Ic+"]","g"),Lc="[^"+Ic+"]",Md="[^"+Ic.replace("\\.","")+"]",Sd=/((?:WC+[\/:])*)/.source.replace("WC",Lc),wd=/(WCOD+)?/.source.replace("WCOD",Md),bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Td=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),Ed=new RegExp("^"+Sd+wd+bd+Td+"$"),Rd=["material","materials","bones","map"],uc=class{constructor(e,A,t){let i=t||iA.parseTrackName(A);this._targetGroup=e,this._bindings=e.subscribe_(A,i)}getValue(e,A){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(e,A)}setValue(e,A){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(e,A)}bind(){let e=this._bindings;for(let A=this._targetGroup.nCachedObjects_,t=e.length;A!==t;++A)e[A].bind()}unbind(){let e=this._bindings;for(let A=this._targetGroup.nCachedObjects_,t=e.length;A!==t;++A)e[A].unbind()}},iA=class n{constructor(e,A,t){this.path=A,this.parsedPath=t||n.parseTrackName(A),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,A,t){return e&&e.isAnimationObjectGroup?new n.Composite(e,A,t):new n(e,A,t)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yd,"")}static parseTrackName(e){let A=Ed.exec(e);if(A===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let t={nodeName:A[2],objectName:A[3],objectIndex:A[4],propertyName:A[5],propertyIndex:A[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=t.nodeName.substring(i+1);Rd.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return t}static findNode(e,A){if(A===void 0||A===""||A==="."||A===-1||A===e.name||A===e.uuid)return e;if(e.skeleton){let t=e.skeleton.getBoneByName(A);if(t!==void 0)return t}if(e.children){let t=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===A||o.uuid===A)return o;let a=t(o.children);if(a)return a}return null},i=t(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,A){e[A]=this.targetObject[this.propertyName]}_getValue_array(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)e[A++]=t[i]}_getValue_arrayElement(e,A){e[A]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,A){this.resolvedProperty.toArray(e,A)}_setValue_direct(e,A){this.targetObject[this.propertyName]=e[A]}_setValue_direct_setNeedsUpdate(e,A){this.targetObject[this.propertyName]=e[A],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,A){this.targetObject[this.propertyName]=e[A],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++]}_setValue_array_setNeedsUpdate(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,A){this.resolvedProperty[this.propertyIndex]=e[A]}_setValue_arrayElement_setNeedsUpdate(e,A){this.resolvedProperty[this.propertyIndex]=e[A],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,A){this.resolvedProperty[this.propertyIndex]=e[A],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,A){this.resolvedProperty.fromArray(e,A)}_setValue_fromArray_setNeedsUpdate(e,A){this.resolvedProperty.fromArray(e,A),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,A){this.resolvedProperty.fromArray(e,A),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,A){this.bind(),this.getValue(e,A)}_setValue_unbound(e,A){this.bind(),this.setValue(e,A)}bind(){let e=this.node,A=this.parsedPath,t=A.objectName,i=A.propertyName,s=A.propertyIndex;if(e||(e=n.findNode(this.rootNode,A.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let c=A.objectIndex;switch(t){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[t]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=A.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};iA.Composite=uc;iA.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};iA.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};iA.prototype.GetterByBindingType=[iA.prototype._getValue_direct,iA.prototype._getValue_array,iA.prototype._getValue_arrayElement,iA.prototype._getValue_toArray];iA.prototype.SetterByBindingTypeAndVersioning=[[iA.prototype._setValue_direct,iA.prototype._setValue_direct_setNeedsUpdate,iA.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[iA.prototype._setValue_array,iA.prototype._setValue_array_setNeedsUpdate,iA.prototype._setValue_array_setMatrixWorldNeedsUpdate],[iA.prototype._setValue_arrayElement,iA.prototype._setValue_arrayElement_setNeedsUpdate,iA.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[iA.prototype._setValue_fromArray,iA.prototype._setValue_fromArray_setNeedsUpdate,iA.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var js=class extends ti{constructor(e,A,t=1){super(e,A),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=t}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let A=super.clone(e);return A.meshPerAttribute=this.meshPerAttribute,A}toJSON(e){let A=super.toJSON(e);return A.isInstancedInterleavedBuffer=!0,A.meshPerAttribute=this.meshPerAttribute,A}};function Uc(n,e,A,t){let i=Pd(t);switch(A){case Mc:return n*e;case mn:return n*e/i.components*i.byteLength;case Do:return n*e/i.components*i.byteLength;case wc:return n*e*2/i.components*i.byteLength;case Io:return n*e*2/i.components*i.byteLength;case Sc:return n*e*3/i.components*i.byteLength;case UA:return n*e*4/i.components*i.byteLength;case Lo:return n*e*4/i.components*i.byteLength;case tr:case nr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ir:case sr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bo:case Fo:return Math.max(n,16)*Math.max(e,8)/4;case Uo:case No:return Math.max(n,8)*Math.max(e,8)/2;case Oo:case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Go:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ea:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rr:case Aa:case ta:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bc:case na:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ia:case sa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${A} format.`)}function Pd(n){switch(n){case lt:case xc:return{byteLength:1,components:1};case As:case vc:case HA:return{byteLength:2,components:1};case Po:case Co:return{byteLength:2,components:4};case In:case Ro:case nt:return{byteLength:4,components:1};case yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gu(){let n=null,e=!1,A=null,t=null;function i(s,r){A(s,r),t=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&A!==null&&(t=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(t),e=!1},setAnimationLoop:function(s){A=s},setContext:function(s){n=s}}}function Cd(n){let e=new WeakMap;function A(o,a){let c=o.array,l=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(a,u),n.bufferData(a,c,l),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function t(o,a,c){let l=a.array,h=a.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,l);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],g=h[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,h[u]=g)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let g=h[f];n.bufferSubData(c,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,A(o,a));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(c.buffer,o,a),c.version=o.version}}return{get:i,remove:s,update:r}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hd=`#ifdef USE_BATCHING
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
#endif`,zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tp=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Pp=`struct PhysicalMaterial {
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
}`,Cp=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pm=`float getShadowMask() {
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,jm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,tg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:Dd,alphahash_pars_fragment:Id,alphamap_fragment:Ld,alphamap_pars_fragment:Ud,alphatest_fragment:Bd,alphatest_pars_fragment:Nd,aomap_fragment:Fd,aomap_pars_fragment:Od,batching_pars_vertex:Hd,batching_vertex:zd,begin_vertex:kd,beginnormal_vertex:Vd,bsdfs:Gd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:Kd,color_fragment:$d,color_pars_fragment:Jd,color_pars_vertex:jd,color_vertex:Qd,common:ep,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:tp,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:rp,colorspace_fragment:op,colorspace_pars_fragment:ap,envmap_fragment:cp,envmap_common_pars_fragment:lp,envmap_pars_fragment:hp,envmap_pars_vertex:up,envmap_physical_pars_fragment:Sp,envmap_vertex:fp,fog_vertex:dp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:xp,lights_lambert_fragment:vp,lights_lambert_pars_fragment:yp,lights_pars_begin:Mp,lights_toon_fragment:wp,lights_toon_pars_fragment:bp,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Rp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Cp,lights_fragment_maps:Dp,lights_fragment_end:Ip,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:Np,map_fragment:Fp,map_pars_fragment:Op,map_particle_fragment:Hp,map_particle_pars_fragment:zp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:Zp,normal_fragment_maps:Kp,normal_pars_fragment:$p,normal_pars_vertex:Jp,normal_vertex:jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:tm,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:om,dithering_fragment:am,dithering_pars_fragment:cm,roughnessmap_fragment:lm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:fm,shadowmap_vertex:dm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:_m,skinnormal_vertex:xm,specularmap_fragment:vm,specularmap_pars_fragment:ym,tonemapping_fragment:Mm,tonemapping_pars_fragment:Sm,transmission_fragment:wm,transmission_pars_fragment:bm,uv_pars_fragment:Tm,uv_pars_vertex:Em,uv_vertex:Rm,worldpos_vertex:Pm,background_vert:Cm,background_frag:Dm,backgroundCube_vert:Im,backgroundCube_frag:Lm,cube_vert:Um,cube_frag:Bm,depth_vert:Nm,depth_frag:Fm,distanceRGBA_vert:Om,distanceRGBA_frag:Hm,equirect_vert:zm,equirect_frag:km,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:Zm,meshmatcap_frag:Km,meshnormal_vert:$m,meshnormal_frag:Jm,meshphong_vert:jm,meshphong_frag:Qm,meshphysical_vert:eg,meshphysical_frag:Ag,meshtoon_vert:tg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:og,sprite_vert:ag,sprite_frag:cg},Ae={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},$t={basic:{uniforms:qA([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:qA([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:qA([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:qA([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:qA([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:qA([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:qA([Ae.points,Ae.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:qA([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:qA([Ae.common,Ae.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:qA([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:qA([Ae.sprite,Ae.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:qA([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:qA([Ae.lights,Ae.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};$t.physical={uniforms:qA([$t.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var oa={r:0,b:0,g:0},li=new Lt,lg=new De;function hg(n,e,A,t,i,s,r){let o=new ye(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?A:e).get(x)),x}function g(M){let x=!1,E=m(M);E===null?d(o,a):E&&E.isColor&&(d(E,1),x=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,x){let E=m(x);E&&(E.isCubeTexture||E.mapping===Ar)?(l===void 0&&(l=new Ze(new vt(1,1,1),new LA({name:"BackgroundCubeMaterial",uniforms:ci($t.backgroundCube.uniforms),vertexShader:$t.backgroundCube.vertexShader,fragmentShader:$t.backgroundCube.fragmentShader,side:OA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,b,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),li.copy(x.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),l.material.uniforms.envMap.value=E,l.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(li)),l.material.toneMapped=ze.getTransfer(E.colorSpace)!==AA,(h!==E||u!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ze(new FA(2,2),new LA({name:"BackgroundMaterial",uniforms:ci($t.background.uniforms),vertexShader:$t.background.vertexShader,fragmentShader:$t.background.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ze.getTransfer(E.colorSpace)!==AA,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,x){M.getRGB(oa,Dc(n)),t.buffers.color.setClear(oa.r,oa.g,oa.b,x,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),a=x,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,d(o,a)},render:g,addToRenderList:p,dispose:w}}function ug(n,e){let A=n.getParameter(n.MAX_VERTEX_ATTRIBS),t={},i=u(null),s=i,r=!1;function o(v,I,V,z,W){let $=!1,N=h(z,V,I);s!==N&&(s=N,c(s.object)),$=f(v,z,V,W),$&&m(v,z,V,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,x(v,I,V,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function a(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function h(v,I,V){let z=V.wireframe===!0,W=t[v.id];W===void 0&&(W={},t[v.id]=W);let $=W[I.id];$===void 0&&($={},W[I.id]=$);let N=$[z];return N===void 0&&(N=u(a()),$[z]=N),N}function u(v){let I=[],V=[],z=[];for(let W=0;W<A;W++)I[W]=0,V[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:z,object:v,attributes:{},index:null}}function f(v,I,V,z){let W=s.attributes,$=I.attributes,N=0,K=V.getAttributes();for(let k in K)if(K[k].location>=0){let le=W[k],ge=$[k];if(ge===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ge=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ge=v.instanceColor)),le===void 0||le.attribute!==ge||ge&&le.data!==ge.data)return!0;N++}return s.attributesNum!==N||s.index!==z}function m(v,I,V,z){let W={},$=I.attributes,N=0,K=V.getAttributes();for(let k in K)if(K[k].location>=0){let le=$[k];le===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(le=v.instanceColor));let ge={};ge.attribute=le,le&&le.data&&(ge.data=le.data),W[k]=ge,N++}s.attributes=W,s.attributesNum=N,s.index=z}function g(){let v=s.newAttributes;for(let I=0,V=v.length;I<V;I++)v[I]=0}function p(v){d(v,0)}function d(v,I){let V=s.newAttributes,z=s.enabledAttributes,W=s.attributeDivisors;V[v]=1,z[v]===0&&(n.enableVertexAttribArray(v),z[v]=1),W[v]!==I&&(n.vertexAttribDivisor(v,I),W[v]=I)}function w(){let v=s.newAttributes,I=s.enabledAttributes;for(let V=0,z=I.length;V<z;V++)I[V]!==v[V]&&(n.disableVertexAttribArray(V),I[V]=0)}function M(v,I,V,z,W,$,N){N===!0?n.vertexAttribIPointer(v,I,V,W,$):n.vertexAttribPointer(v,I,V,z,W,$)}function x(v,I,V,z){g();let W=z.attributes,$=V.getAttributes(),N=I.defaultAttributeValues;for(let K in $){let k=$[K];if(k.location>=0){let te=W[K];if(te===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),te!==void 0){let le=te.normalized,ge=te.itemSize,Oe=e.get(te);if(Oe===void 0)continue;let nA=Oe.buffer,q=Oe.type,ee=Oe.bytesPerElement,de=q===n.INT||q===n.UNSIGNED_INT||te.gpuType===Ro;if(te.isInterleavedBufferAttribute){let ie=te.data,Me=ie.stride,$e=te.offset;if(ie.isInstancedInterleavedBuffer){for(let Te=0;Te<k.locationSize;Te++)d(k.location+Te,ie.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Te=0;Te<k.locationSize;Te++)p(k.location+Te);n.bindBuffer(n.ARRAY_BUFFER,nA);for(let Te=0;Te<k.locationSize;Te++)M(k.location+Te,ge/k.locationSize,q,le,Me*ee,($e+ge/k.locationSize*Te)*ee,de)}else{if(te.isInstancedBufferAttribute){for(let ie=0;ie<k.locationSize;ie++)d(k.location+ie,te.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ie=0;ie<k.locationSize;ie++)p(k.location+ie);n.bindBuffer(n.ARRAY_BUFFER,nA);for(let ie=0;ie<k.locationSize;ie++)M(k.location+ie,ge/k.locationSize,q,le,ge*ee,ge/k.locationSize*ie*ee,de)}}else if(N!==void 0){let le=N[K];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(k.location,le);break;case 3:n.vertexAttrib3fv(k.location,le);break;case 4:n.vertexAttrib4fv(k.location,le);break;default:n.vertexAttrib1fv(k.location,le)}}}}w()}function E(){P();for(let v in t){let I=t[v];for(let V in I){let z=I[V];for(let W in z)l(z[W].object),delete z[W];delete I[V]}delete t[v]}}function R(v){if(t[v.id]===void 0)return;let I=t[v.id];for(let V in I){let z=I[V];for(let W in z)l(z[W].object),delete z[W];delete I[V]}delete t[v.id]}function b(v){for(let I in t){let V=t[I];if(V[v.id]===void 0)continue;let z=V[v.id];for(let W in z)l(z[W].object),delete z[W];delete V[v.id]}}function P(){S(),r=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:p,disableUnusedAttributes:w}}function fg(n,e,A){let t;function i(c){t=c}function s(c,l){n.drawArrays(t,c,l),A.update(l,t,1)}function r(c,l,h){h!==0&&(n.drawArraysInstanced(t,c,l,h),A.update(l,t,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,c,0,l,0,h);let f=0;for(let m=0;m<h;m++)f+=l[m];A.update(f,t,1)}function a(c,l,h,u){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],l[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(t,c,0,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=l[g]*u[g];A.update(m,t,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function dg(n,e,A,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(b){return!(b!==UA&&t.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let P=b===HA&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==lt&&t.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==nt&&!P)}function a(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=A.precision!==void 0?A.precision:"highp",l=a(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let h=A.logarithmicDepthBuffer===!0,u=A.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:E,maxSamples:R}}function pg(n){let e=this,A=null,t=0,i=!1,s=!1,r=new _t,o=new Le,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||t!==0||i;return i=u,t=h.length,f},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){A=l(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!i||m===null||m.length===0||s&&!p)s?l(null):c();else{let w=s?0:t,M=w*4,x=d.clippingState||null;a.value=x,x=l(m,u,M,f);for(let E=0;E!==M;++E)x[E]=A[E];d.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){a.value!==A&&(a.value=A,a.needsUpdate=t>0),e.numPlanes=t,e.numIntersection=0}function l(h,u,f,m){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=a.value,m!==!0||p===null){let d=f+g*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,x=f;M!==g;++M,x+=4)r.copy(h[M]).applyMatrix4(w,o),r.normal.toArray(p,x),p[x+3]=r.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function mg(n){let e=new WeakMap;function A(r,o){return o===Qi?r.mapping=ri:o===To&&(r.mapping=oi),r}function t(r){if(r&&r.isTexture){let o=r.mapping;if(o===Qi||o===To)if(e.has(r)){let a=e.get(r).texture;return A(a,r.mapping)}else{let a=r.image;if(a&&a.height>0){let c=new Wi(a.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",i),A(c.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function s(){e=new WeakMap}return{get:t,dispose:s}}var os=4,vu=[.125,.215,.35,.446,.526,.582],fi=20,Bc=new ct,yu=new ye,Nc=null,Fc=0,Oc=0,Hc=!1,ui=(1+Math.sqrt(5))/2,rs=1/ui,Mu=[new D(-ui,rs,0),new D(ui,rs,0),new D(-rs,0,ui),new D(rs,0,ui),new D(0,ui,-rs),new D(0,ui,rs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],gg=new D,cs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,A=0,t=.1,i=100,s={}){let{size:r=256,position:o=gg}=s;Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,t,i,a,o),A>0&&this._blur(a,0,0,A),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,A=null){return this._fromTexture(e,A)}fromCubemap(e,A=null){return this._fromTexture(e,A)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,Fc,Oc),this._renderer.xr.enabled=Hc,e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,A){e.mapping===ri||e.mapping===oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=A||this._allocateTargets();return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),A=4*this._cubeSize,t={magFilter:aA,minFilter:aA,generateMipmaps:!1,type:HA,format:UA,colorSpace:NA,depthBuffer:!1},i=Su(e,A,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==A){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(e,A,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_g(s)),this._blurMaterial=xg(s,e,A)}return i}_compileMaterial(e){let A=new Ze(this._lodPlanes[0],e);this._renderer.compile(A,Bc)}_sceneToCubeUV(e,A,t,i,s){let a=new _A(90,1,A,t),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(yu),h.toneMapping=Bt,h.autoClear=!1;let m=new et({name:"PMREM.Background",side:OA,depthWrite:!1,depthTest:!1}),g=new Ze(new vt,m),p=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,p=!0):(m.color.copy(yu),p=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(a.up.set(0,c[w],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[w],s.y,s.z)):M===1?(a.up.set(0,0,c[w]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[w],s.z)):(a.up.set(0,c[w],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[w]));let x=this._cubeSize;aa(i,M*x,w>2?x:0,x,x),h.setRenderTarget(i),p&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=d}_textureToCubeUV(e,A){let t=this._renderer,i=e.mapping===ri||e.mapping===oi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Ze(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;aa(A,0,0,3*a,2*a),t.setRenderTarget(A),t.render(r,Bc)}_applyPMREM(e){let A=this._renderer,t=A.autoClear;A.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Mu[(i-s-1)%Mu.length];this._blur(e,s-1,s,r,o)}A.autoClear=t}_blur(e,A,t,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,A,t,i,"latitudinal",s),this._halfBlur(r,e,t,t,i,"longitudinal",s)}_halfBlur(e,A,t,i,s,r,o){let a=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new Ze(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[t]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*fi-1),g=s/m,p=isFinite(s)?1+Math.floor(l*g):fi;p>fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${fi}`);let d=[],w=0;for(let b=0;b<fi;++b){let P=b/g,S=Math.exp(-P*P/2);d.push(S),b===0?w+=S:b<p&&(w+=2*S)}for(let b=0;b<d.length;b++)d[b]=d[b]/w;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-t;let x=this._sizeLods[i],E=3*x*(i>M-os?i-M+os:0),R=4*(this._cubeSize-x);aa(A,E,R,3*x,2*x),a.setRenderTarget(A),a.render(h,Bc)}};function _g(n){let e=[],A=[],t=[],i=n,s=n-os+1+vu.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);A.push(o);let a=1/o;r>n-os?a=vu[r-n+os-1]:r===0&&(a=0),t.push(a);let c=1/(o-2),l=-c,h=1+c,u=[l,l,h,l,h,h,l,l,h,h,l,h],f=6,m=6,g=3,p=2,d=1,w=new Float32Array(g*m*f),M=new Float32Array(p*m*f),x=new Float32Array(d*m*f);for(let R=0;R<f;R++){let b=R%3*2/3-1,P=R>2?0:-1,S=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];w.set(S,g*m*R),M.set(u,p*m*R);let v=[R,R,R,R,R,R];x.set(v,d*m*R)}let E=new PA;E.setAttribute("position",new tA(w,g)),E.setAttribute("uv",new tA(M,p)),E.setAttribute("faceIndex",new tA(x,d)),e.push(E),i>os&&i--}return{lodPlanes:e,sizeLods:A,sigmas:t}}function Su(n,e,A){let t=new RA(n,e,A);return t.texture.mapping=Ar,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function aa(n,e,A,t,i){n.viewport.set(e,A,t,i),n.scissor.set(e,A,t,i)}function xg(n,e,A){let t=new Float32Array(fi),i=new D(0,1,0);return new LA({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/A,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:pn,depthTest:!1,depthWrite:!1})}function wu(){return new LA({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:pn,depthTest:!1,depthWrite:!1})}function bu(){return new LA({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pn,depthTest:!1,depthWrite:!1})}function Kc(){return`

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
	`}function vg(n){let e=new WeakMap,A=null;function t(o){if(o&&o.isTexture){let a=o.mapping,c=a===Qi||a===To,l=a===ri||a===oi;if(c||l){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return A===null&&(A=new cs(n)),h=c?A.fromEquirectangular(o,h):A.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||l&&f&&i(f)?(A===null&&(A=new cs(n)),h=c?A.fromEquirectangular(o):A.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let a=0,c=6;for(let l=0;l<c;l++)o[l]!==void 0&&a++;return a===c}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap,A!==null&&(A.dispose(),A=null)}return{get:t,dispose:r}}function yg(n){let e={};function A(t){if(e[t]!==void 0)return e[t];let i;switch(t){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(t)}return e[t]=i,i}return{has:function(t){return A(t)!==null},init:function(){A("EXT_color_buffer_float"),A("WEBGL_clip_cull_distance"),A("OES_texture_float_linear"),A("EXT_color_buffer_half_float"),A("WEBGL_multisampled_render_to_texture"),A("WEBGL_render_shared_exponent")},get:function(t){let i=A(t);return i===null&&cr("THREE.WebGLRenderer: "+t+" extension not supported."),i}}}function Mg(n,e,A,t){let i={},s=new WeakMap;function r(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete i[u.id];let f=s.get(u);f&&(e.remove(f),s.delete(u)),t.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,A.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,A.memory.geometries++),u}function a(h){let u=h.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(h){let u=[],f=h.index,m=h.attributes.position,g=0;if(f!==null){let w=f.array;g=f.version;for(let M=0,x=w.length;M<x;M+=3){let E=w[M+0],R=w[M+1],b=w[M+2];u.push(E,R,R,b,b,E)}}else if(m!==void 0){let w=m.array;g=m.version;for(let M=0,x=w.length/3-1;M<x;M+=3){let E=M+0,R=M+1,b=M+2;u.push(E,R,R,b,b,E)}}else return;let p=new(Cc(u)?Ls:Is)(u,1);p.version=g;let d=s.get(h);d&&e.remove(d),s.set(h,p)}function l(h){let u=s.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:a,getWireframeAttribute:l}}function Sg(n,e,A){let t;function i(u){t=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function a(u,f){n.drawElements(t,f,s,u*r),A.update(f,t,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(t,f,s,u*r,m),A.update(f,t,m))}function l(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,f,0,s,u,0,m);let p=0;for(let d=0;d<m;d++)p+=f[d];A.update(p,t,1)}function h(u,f,m,g){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)c(u[d]/r,f[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(t,f,0,s,u,0,g,0,m);let d=0;for(let w=0;w<m;w++)d+=f[w]*g[w];A.update(d,t,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function wg(n){let e={geometries:0,textures:0},A={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,r,o){switch(A.calls++,r){case n.TRIANGLES:A.triangles+=o*(s/3);break;case n.LINES:A.lines+=o*(s/2);break;case n.LINE_STRIP:A.lines+=o*(s-1);break;case n.LINE_LOOP:A.lines+=o*s;break;case n.POINTS:A.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){A.calls=0,A.triangles=0,A.points=0,A.lines=0}return{memory:e,render:A,programs:null,autoReset:!0,reset:i,update:t}}function bg(n,e,A){let t=new WeakMap,i=new Ie;function s(r,o,a){let c=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=l!==void 0?l.length:0,u=t.get(o);if(u===void 0||u.count!==h){let S=function(){b.dispose(),t.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),g===!0&&(M=3);let x=o.attributes.position.count*M,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*E*4*h),b=new Vi(R,x,E,h);b.type=nt,b.needsUpdate=!0;let P=M*4;for(let v=0;v<h;v++){let I=p[v],V=d[v],z=w[v],W=x*E*4*v;for(let $=0;$<I.count;$++){let N=$*P;f===!0&&(i.fromBufferAttribute(I,$),R[W+N+0]=i.x,R[W+N+1]=i.y,R[W+N+2]=i.z,R[W+N+3]=0),m===!0&&(i.fromBufferAttribute(V,$),R[W+N+4]=i.x,R[W+N+5]=i.y,R[W+N+6]=i.z,R[W+N+7]=0),g===!0&&(i.fromBufferAttribute(z,$),R[W+N+8]=i.x,R[W+N+9]=i.y,R[W+N+10]=i.z,R[W+N+11]=z.itemSize===4?i.w:1)}}u={count:h,texture:b,size:new Ce(x,E)},t.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,A);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=o.morphTargetsRelative?1:1-f;a.getUniforms().setValue(n,"morphTargetBaseInfluence",m),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",u.texture,A),a.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Tg(n,e,A,t){let i=new WeakMap;function s(a){let c=t.render.frame,l=a.geometry,h=e.get(a,l);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==c&&(A.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&A.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,c))),a.isSkinnedMesh){let u=a.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function r(){i=new WeakMap}function o(a){let c=a.target;c.removeEventListener("dispose",o),A.remove(c.instanceMatrix),c.instanceColor!==null&&A.remove(c.instanceColor)}return{update:s,dispose:r}}var Wu=new xA,Tu=new ii(1,1),Xu=new Vi,qu=new no,Yu=new Bs,Eu=[],Ru=[],Pu=new Float32Array(16),Cu=new Float32Array(9),Du=new Float32Array(4);function ls(n,e,A){let t=n[0];if(t<=0||t>0)return n;let i=e*A,s=Eu[i];if(s===void 0&&(s=new Float32Array(i),Eu[i]=s),e!==0){t.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=A,n[r].toArray(s,o)}return s}function CA(n,e){if(n.length!==e.length)return!1;for(let A=0,t=n.length;A<t;A++)if(n[A]!==e[A])return!1;return!0}function DA(n,e){for(let A=0,t=e.length;A<t;A++)n[A]=e[A]}function ha(n,e){let A=Ru[e];A===void 0&&(A=new Int32Array(e),Ru[e]=A);for(let t=0;t!==e;++t)A[t]=n.allocateTextureUnit();return A}function Eg(n,e){let A=this.cache;A[0]!==e&&(n.uniform1f(this.addr,e),A[0]=e)}function Rg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(CA(A,e))return;n.uniform2fv(this.addr,e),DA(A,e)}}function Pg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else if(e.r!==void 0)(A[0]!==e.r||A[1]!==e.g||A[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),A[0]=e.r,A[1]=e.g,A[2]=e.b);else{if(CA(A,e))return;n.uniform3fv(this.addr,e),DA(A,e)}}function Cg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(CA(A,e))return;n.uniform4fv(this.addr,e),DA(A,e)}}function Dg(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(CA(A,e))return;n.uniformMatrix2fv(this.addr,!1,e),DA(A,e)}else{if(CA(A,t))return;Du.set(t),n.uniformMatrix2fv(this.addr,!1,Du),DA(A,t)}}function Ig(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(CA(A,e))return;n.uniformMatrix3fv(this.addr,!1,e),DA(A,e)}else{if(CA(A,t))return;Cu.set(t),n.uniformMatrix3fv(this.addr,!1,Cu),DA(A,t)}}function Lg(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(CA(A,e))return;n.uniformMatrix4fv(this.addr,!1,e),DA(A,e)}else{if(CA(A,t))return;Pu.set(t),n.uniformMatrix4fv(this.addr,!1,Pu),DA(A,t)}}function Ug(n,e){let A=this.cache;A[0]!==e&&(n.uniform1i(this.addr,e),A[0]=e)}function Bg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(CA(A,e))return;n.uniform2iv(this.addr,e),DA(A,e)}}function Ng(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else{if(CA(A,e))return;n.uniform3iv(this.addr,e),DA(A,e)}}function Fg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(CA(A,e))return;n.uniform4iv(this.addr,e),DA(A,e)}}function Og(n,e){let A=this.cache;A[0]!==e&&(n.uniform1ui(this.addr,e),A[0]=e)}function Hg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(CA(A,e))return;n.uniform2uiv(this.addr,e),DA(A,e)}}function zg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else{if(CA(A,e))return;n.uniform3uiv(this.addr,e),DA(A,e)}}function kg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(CA(A,e))return;n.uniform4uiv(this.addr,e),DA(A,e)}}function Vg(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(Tu.compareFunction=Rc,s=Tu):s=Wu,A.setTexture2D(e||s,i)}function Gg(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTexture3D(e||qu,i)}function Wg(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTextureCube(e||Yu,i)}function Xg(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTexture2DArray(e||Xu,i)}function qg(n){switch(n){case 5126:return Eg;case 35664:return Rg;case 35665:return Pg;case 35666:return Cg;case 35674:return Dg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Ug;case 35667:case 35671:return Bg;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Hg;case 36295:return zg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Yg(n,e){n.uniform1fv(this.addr,e)}function Zg(n,e){let A=ls(e,this.size,2);n.uniform2fv(this.addr,A)}function Kg(n,e){let A=ls(e,this.size,3);n.uniform3fv(this.addr,A)}function $g(n,e){let A=ls(e,this.size,4);n.uniform4fv(this.addr,A)}function Jg(n,e){let A=ls(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,A)}function jg(n,e){let A=ls(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,A)}function Qg(n,e){let A=ls(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,A)}function e0(n,e){n.uniform1iv(this.addr,e)}function A0(n,e){n.uniform2iv(this.addr,e)}function t0(n,e){n.uniform3iv(this.addr,e)}function n0(n,e){n.uniform4iv(this.addr,e)}function i0(n,e){n.uniform1uiv(this.addr,e)}function s0(n,e){n.uniform2uiv(this.addr,e)}function r0(n,e){n.uniform3uiv(this.addr,e)}function o0(n,e){n.uniform4uiv(this.addr,e)}function a0(n,e,A){let t=this.cache,i=e.length,s=ha(A,i);CA(t,s)||(n.uniform1iv(this.addr,s),DA(t,s));for(let r=0;r!==i;++r)A.setTexture2D(e[r]||Wu,s[r])}function c0(n,e,A){let t=this.cache,i=e.length,s=ha(A,i);CA(t,s)||(n.uniform1iv(this.addr,s),DA(t,s));for(let r=0;r!==i;++r)A.setTexture3D(e[r]||qu,s[r])}function l0(n,e,A){let t=this.cache,i=e.length,s=ha(A,i);CA(t,s)||(n.uniform1iv(this.addr,s),DA(t,s));for(let r=0;r!==i;++r)A.setTextureCube(e[r]||Yu,s[r])}function h0(n,e,A){let t=this.cache,i=e.length,s=ha(A,i);CA(t,s)||(n.uniform1iv(this.addr,s),DA(t,s));for(let r=0;r!==i;++r)A.setTexture2DArray(e[r]||Xu,s[r])}function u0(n){switch(n){case 5126:return Yg;case 35664:return Zg;case 35665:return Kg;case 35666:return $g;case 35674:return Jg;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return e0;case 35667:case 35671:return A0;case 35668:case 35672:return t0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return r0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return h0}}var kc=class{constructor(e,A,t){this.id=e,this.addr=t,this.cache=[],this.type=A.type,this.setValue=qg(A.type)}},Vc=class{constructor(e,A,t){this.id=e,this.addr=t,this.cache=[],this.type=A.type,this.size=A.size,this.setValue=u0(A.type)}},Gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,A,t){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,A[o.id],t)}}},zc=/(\w+)(\])?(\[|\.)?/g;function Iu(n,e){n.seq.push(e),n.map[e.id]=e}function f0(n,e,A){let t=n.name,i=t.length;for(zc.lastIndex=0;;){let s=zc.exec(t),r=zc.lastIndex,o=s[1],a=s[2]==="]",c=s[3];if(a&&(o=o|0),c===void 0||c==="["&&r+2===i){Iu(A,c===void 0?new kc(o,n,e):new Vc(o,n,e));break}else{let h=A.map[o];h===void 0&&(h=new Gc(o),Iu(A,h)),A=h}}}var as=class{constructor(e,A){this.seq=[],this.map={};let t=e.getProgramParameter(A,e.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let s=e.getActiveUniform(A,i),r=e.getUniformLocation(A,s.name);f0(s,r,this)}}setValue(e,A,t,i){let s=this.map[A];s!==void 0&&s.setValue(e,t,i)}setOptional(e,A,t){let i=A[t];i!==void 0&&this.setValue(e,t,i)}static upload(e,A,t,i){for(let s=0,r=A.length;s!==r;++s){let o=A[s],a=t[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,A){let t=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in A&&t.push(r)}return t}};function Lu(n,e,A){let t=n.createShader(e);return n.shaderSource(t,A),n.compileShader(t),t}var d0=37297,p0=0;function m0(n,e){let A=n.split(`
`),t=[],i=Math.max(e-6,0),s=Math.min(e+6,A.length);for(let r=i;r<s;r++){let o=r+1;t.push(`${o===e?">":" "} ${o}: ${A[r]}`)}return t.join(`
`)}var Uu=new Le;function g0(n){ze._getMatrix(Uu,ze.workingColorSpace,n);let e=`mat3( ${Uu.elements.map(A=>A.toFixed(4))} )`;switch(ze.getTransfer(n)){case Es:return[e,"LinearTransferOETF"];case AA:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bu(n,e,A){let t=n.getShaderParameter(e,n.COMPILE_STATUS),i=n.getShaderInfoLog(e).trim();if(t&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let r=parseInt(s[1]);return A.toUpperCase()+`

`+i+`

`+m0(n.getShaderSource(e),r)}else return i}function _0(n,e){let A=g0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${A[1]}( vec4( value.rgb * ${A[0]}, value.a ) );`,"}"].join(`
`)}function x0(n,e){let A;switch(e){case Zh:A="Linear";break;case Kh:A="Reinhard";break;case $h:A="Cineon";break;case Jh:A="ACESFilmic";break;case Qh:A="AgX";break;case eu:A="Neutral";break;case jh:A="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),A="Linear"}return"vec3 "+n+"( vec3 color ) { return "+A+"ToneMapping( color ); }"}var ca=new D;function v0(){ze.getLuminanceCoefficients(ca);let n=ca.x.toFixed(4),e=ca.y.toFixed(4),A=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${A} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function M0(n){let e=[];for(let A in n){let t=n[A];t!==!1&&e.push("#define "+A+" "+t)}return e.join(`
`)}function S0(n,e){let A={},t=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let s=n.getActiveAttrib(e,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),A[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return A}function lr(n){return n!==""}function Nu(n,e){let A=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,A).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace(w0,T0)}var b0=new Map;function T0(n,e){let A=Ne[e];if(A===void 0){let t=b0.get(e);if(t!==void 0)A=Ne[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t);else throw new Error("Can not resolve #include <"+e+">")}return Wc(A)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(n){return n.replace(E0,R0)}function R0(n,e,A,t){let i="";for(let s=parseInt(e);s<parseInt(A);s++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Hu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function P0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===go?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kt&&(e="SHADOWMAP_TYPE_VSM"),e}function C0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ri:case oi:e="ENVMAP_TYPE_CUBE";break;case Ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case oi:e="ENVMAP_MODE_REFRACTION";break}return e}function I0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gc:e="ENVMAP_BLENDING_MULTIPLY";break;case qh:e="ENVMAP_BLENDING_MIX";break;case Yh:e="ENVMAP_BLENDING_ADD";break}return e}function L0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let A=Math.log2(e)-2,t=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,A),7*16)),texelHeight:t,maxMip:A}}function U0(n,e,A,t){let i=n.getContext(),s=A.defines,r=A.vertexShader,o=A.fragmentShader,a=P0(A),c=C0(A),l=D0(A),h=I0(A),u=L0(A),f=y0(A),m=M0(s),g=i.createProgram(),p,d,w=A.glslVersion?"#version "+A.glslVersion+`
`:"";A.isRawShaderMaterial?(p=["#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m].filter(lr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m].filter(lr).join(`
`),d.length>0&&(d+=`
`)):(p=[Hu(A),"#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m,A.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",A.batching?"#define USE_BATCHING":"",A.batchingColor?"#define USE_BATCHING_COLOR":"",A.instancing?"#define USE_INSTANCING":"",A.instancingColor?"#define USE_INSTANCING_COLOR":"",A.instancingMorph?"#define USE_INSTANCING_MORPH":"",A.useFog&&A.fog?"#define USE_FOG":"",A.useFog&&A.fogExp2?"#define FOG_EXP2":"",A.map?"#define USE_MAP":"",A.envMap?"#define USE_ENVMAP":"",A.envMap?"#define "+l:"",A.lightMap?"#define USE_LIGHTMAP":"",A.aoMap?"#define USE_AOMAP":"",A.bumpMap?"#define USE_BUMPMAP":"",A.normalMap?"#define USE_NORMALMAP":"",A.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",A.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",A.displacementMap?"#define USE_DISPLACEMENTMAP":"",A.emissiveMap?"#define USE_EMISSIVEMAP":"",A.anisotropy?"#define USE_ANISOTROPY":"",A.anisotropyMap?"#define USE_ANISOTROPYMAP":"",A.clearcoatMap?"#define USE_CLEARCOATMAP":"",A.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",A.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",A.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",A.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",A.specularMap?"#define USE_SPECULARMAP":"",A.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",A.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",A.roughnessMap?"#define USE_ROUGHNESSMAP":"",A.metalnessMap?"#define USE_METALNESSMAP":"",A.alphaMap?"#define USE_ALPHAMAP":"",A.alphaHash?"#define USE_ALPHAHASH":"",A.transmission?"#define USE_TRANSMISSION":"",A.transmissionMap?"#define USE_TRANSMISSIONMAP":"",A.thicknessMap?"#define USE_THICKNESSMAP":"",A.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",A.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",A.mapUv?"#define MAP_UV "+A.mapUv:"",A.alphaMapUv?"#define ALPHAMAP_UV "+A.alphaMapUv:"",A.lightMapUv?"#define LIGHTMAP_UV "+A.lightMapUv:"",A.aoMapUv?"#define AOMAP_UV "+A.aoMapUv:"",A.emissiveMapUv?"#define EMISSIVEMAP_UV "+A.emissiveMapUv:"",A.bumpMapUv?"#define BUMPMAP_UV "+A.bumpMapUv:"",A.normalMapUv?"#define NORMALMAP_UV "+A.normalMapUv:"",A.displacementMapUv?"#define DISPLACEMENTMAP_UV "+A.displacementMapUv:"",A.metalnessMapUv?"#define METALNESSMAP_UV "+A.metalnessMapUv:"",A.roughnessMapUv?"#define ROUGHNESSMAP_UV "+A.roughnessMapUv:"",A.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+A.anisotropyMapUv:"",A.clearcoatMapUv?"#define CLEARCOATMAP_UV "+A.clearcoatMapUv:"",A.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+A.clearcoatNormalMapUv:"",A.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+A.clearcoatRoughnessMapUv:"",A.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+A.iridescenceMapUv:"",A.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+A.iridescenceThicknessMapUv:"",A.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+A.sheenColorMapUv:"",A.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+A.sheenRoughnessMapUv:"",A.specularMapUv?"#define SPECULARMAP_UV "+A.specularMapUv:"",A.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+A.specularColorMapUv:"",A.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+A.specularIntensityMapUv:"",A.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+A.transmissionMapUv:"",A.thicknessMapUv?"#define THICKNESSMAP_UV "+A.thicknessMapUv:"",A.vertexTangents&&A.flatShading===!1?"#define USE_TANGENT":"",A.vertexColors?"#define USE_COLOR":"",A.vertexAlphas?"#define USE_COLOR_ALPHA":"",A.vertexUv1s?"#define USE_UV1":"",A.vertexUv2s?"#define USE_UV2":"",A.vertexUv3s?"#define USE_UV3":"",A.pointsUvs?"#define USE_POINTS_UV":"",A.flatShading?"#define FLAT_SHADED":"",A.skinning?"#define USE_SKINNING":"",A.morphTargets?"#define USE_MORPHTARGETS":"",A.morphNormals&&A.flatShading===!1?"#define USE_MORPHNORMALS":"",A.morphColors?"#define USE_MORPHCOLORS":"",A.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+A.morphTextureStride:"",A.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+A.morphTargetsCount:"",A.doubleSided?"#define DOUBLE_SIDED":"",A.flipSided?"#define FLIP_SIDED":"",A.shadowMapEnabled?"#define USE_SHADOWMAP":"",A.shadowMapEnabled?"#define "+a:"",A.sizeAttenuation?"#define USE_SIZEATTENUATION":"",A.numLightProbes>0?"#define USE_LIGHT_PROBES":"",A.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",A.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),d=[Hu(A),"#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m,A.useFog&&A.fog?"#define USE_FOG":"",A.useFog&&A.fogExp2?"#define FOG_EXP2":"",A.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",A.map?"#define USE_MAP":"",A.matcap?"#define USE_MATCAP":"",A.envMap?"#define USE_ENVMAP":"",A.envMap?"#define "+c:"",A.envMap?"#define "+l:"",A.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",A.lightMap?"#define USE_LIGHTMAP":"",A.aoMap?"#define USE_AOMAP":"",A.bumpMap?"#define USE_BUMPMAP":"",A.normalMap?"#define USE_NORMALMAP":"",A.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",A.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",A.emissiveMap?"#define USE_EMISSIVEMAP":"",A.anisotropy?"#define USE_ANISOTROPY":"",A.anisotropyMap?"#define USE_ANISOTROPYMAP":"",A.clearcoat?"#define USE_CLEARCOAT":"",A.clearcoatMap?"#define USE_CLEARCOATMAP":"",A.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",A.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",A.dispersion?"#define USE_DISPERSION":"",A.iridescence?"#define USE_IRIDESCENCE":"",A.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",A.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",A.specularMap?"#define USE_SPECULARMAP":"",A.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",A.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",A.roughnessMap?"#define USE_ROUGHNESSMAP":"",A.metalnessMap?"#define USE_METALNESSMAP":"",A.alphaMap?"#define USE_ALPHAMAP":"",A.alphaTest?"#define USE_ALPHATEST":"",A.alphaHash?"#define USE_ALPHAHASH":"",A.sheen?"#define USE_SHEEN":"",A.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",A.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",A.transmission?"#define USE_TRANSMISSION":"",A.transmissionMap?"#define USE_TRANSMISSIONMAP":"",A.thicknessMap?"#define USE_THICKNESSMAP":"",A.vertexTangents&&A.flatShading===!1?"#define USE_TANGENT":"",A.vertexColors||A.instancingColor||A.batchingColor?"#define USE_COLOR":"",A.vertexAlphas?"#define USE_COLOR_ALPHA":"",A.vertexUv1s?"#define USE_UV1":"",A.vertexUv2s?"#define USE_UV2":"",A.vertexUv3s?"#define USE_UV3":"",A.pointsUvs?"#define USE_POINTS_UV":"",A.gradientMap?"#define USE_GRADIENTMAP":"",A.flatShading?"#define FLAT_SHADED":"",A.doubleSided?"#define DOUBLE_SIDED":"",A.flipSided?"#define FLIP_SIDED":"",A.shadowMapEnabled?"#define USE_SHADOWMAP":"",A.shadowMapEnabled?"#define "+a:"",A.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",A.numLightProbes>0?"#define USE_LIGHT_PROBES":"",A.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",A.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",A.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",A.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",A.toneMapping!==Bt?"#define TONE_MAPPING":"",A.toneMapping!==Bt?Ne.tonemapping_pars_fragment:"",A.toneMapping!==Bt?x0("toneMapping",A.toneMapping):"",A.dithering?"#define DITHERING":"",A.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,_0("linearToOutputTexel",A.outputColorSpace),v0(),A.useDepthPacking?"#define DEPTH_PACKING "+A.depthPacking:"",`
`].filter(lr).join(`
`)),r=Wc(r),r=Nu(r,A),r=Fu(r,A),o=Wc(o),o=Nu(o,A),o=Fu(o,A),r=Ou(r),o=Ou(o),A.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",A.glslVersion===ss?"":"layout(location = 0) out highp vec4 pc_fragColor;",A.glslVersion===ss?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=w+p+r,x=w+d+o,E=Lu(i,i.VERTEX_SHADER,M),R=Lu(i,i.FRAGMENT_SHADER,x);i.attachShader(g,E),i.attachShader(g,R),A.index0AttributeName!==void 0?i.bindAttribLocation(g,0,A.index0AttributeName):A.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(I){if(n.debug.checkShaderErrors){let V=i.getProgramInfoLog(g).trim(),z=i.getShaderInfoLog(E).trim(),W=i.getShaderInfoLog(R).trim(),$=!0,N=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,g,E,R);else{let K=Bu(i,E,"vertex"),k=Bu(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+K+`
`+k)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||W==="")&&(N=!1);N&&(I.diagnostics={runnable:$,programLog:V,vertexShader:{log:z,prefix:p},fragmentShader:{log:W,prefix:d}})}i.deleteShader(E),i.deleteShader(R),P=new as(i,g),S=S0(i,g)}let P;this.getUniforms=function(){return P===void 0&&b(this),P};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let v=A.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(g,d0)),v},this.destroy=function(){t.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=A.shaderType,this.name=A.shaderName,this.id=p0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=R,this}var B0=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let A=e.vertexShader,t=e.fragmentShader,i=this._getShaderStage(A),s=this._getShaderStage(t),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let A=this.materialCache.get(e);for(let t of A)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let A=this.materialCache,t=A.get(e);return t===void 0&&(t=new Set,A.set(e,t)),t}_getShaderStage(e){let A=this.shaderCache,t=A.get(e);return t===void 0&&(t=new qc(e),A.set(e,t)),t}},qc=class{constructor(e){this.id=B0++,this.code=e,this.usedTimes=0}};function N0(n,e,A,t,i,s,r){let o=new Cs,a=new Xc,c=new Set,l=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,v,I,V,z){let W=V.fog,$=z.geometry,N=S.isMeshStandardMaterial?V.environment:null,K=(S.isMeshStandardMaterial?A:e).get(S.envMap||N),k=K&&K.mapping===Ar?K.image.height:null,te=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let le=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ge=le!==void 0?le.length:0,Oe=0;$.morphAttributes.position!==void 0&&(Oe=1),$.morphAttributes.normal!==void 0&&(Oe=2),$.morphAttributes.color!==void 0&&(Oe=3);let nA,q,ee,de;if(te){let Qe=$t[te];nA=Qe.vertexShader,q=Qe.fragmentShader}else nA=S.vertexShader,q=S.fragmentShader,a.update(S),ee=a.getVertexShaderID(S),de=a.getFragmentShaderID(S);let ie=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),$e=z.isInstancedMesh===!0,Te=z.isBatchedMesh===!0,MA=!!S.map,fA=!!S.matcap,Ve=!!K,C=!!S.aoMap,dt=!!S.lightMap,Xe=!!S.bumpMap,Ge=!!S.normalMap,_e=!!S.displacementMap,oA=!!S.emissiveMap,me=!!S.metalnessMap,T=!!S.roughnessMap,_=S.anisotropy>0,F=S.clearcoat>0,Y=S.dispersion>0,J=S.iridescence>0,X=S.sheen>0,pe=S.transmission>0,se=_&&!!S.anisotropyMap,Se=F&&!!S.clearcoatMap,we=F&&!!S.clearcoatNormalMap,j=F&&!!S.clearcoatRoughnessMap,he=J&&!!S.iridescenceMap,be=J&&!!S.iridescenceThicknessMap,Re=X&&!!S.sheenColorMap,ue=X&&!!S.sheenRoughnessMap,We=!!S.specularMap,Be=!!S.specularColorMap,sA=!!S.specularIntensityMap,L=pe&&!!S.transmissionMap,re=pe&&!!S.thicknessMap,G=!!S.gradientMap,Z=!!S.alphaMap,ae=S.alphaTest>0,oe=!!S.alphaHash,Ue=!!S.extensions,pA=Bt;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(pA=n.toneMapping);let VA={shaderID:te,shaderType:S.type,shaderName:S.name,vertexShader:nA,fragmentShader:q,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:de,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Te,batchingColor:Te&&z._colorsTexture!==null,instancing:$e,instancingColor:$e&&z.instanceColor!==null,instancingMorph:$e&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:NA,alphaToCoverage:!!S.alphaToCoverage,map:MA,matcap:fA,envMap:Ve,envMapMode:Ve&&K.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:dt,bumpMap:Xe,normalMap:Ge,displacementMap:u&&_e,emissiveMap:oA,normalMapObjectSpace:Ge&&S.normalMapType===su,normalMapTangentSpace:Ge&&S.normalMapType===Ec,metalnessMap:me,roughnessMap:T,anisotropy:_,anisotropyMap:se,clearcoat:F,clearcoatMap:Se,clearcoatNormalMap:we,clearcoatRoughnessMap:j,dispersion:Y,iridescence:J,iridescenceMap:he,iridescenceThicknessMap:be,sheen:X,sheenColorMap:Re,sheenRoughnessMap:ue,specularMap:We,specularColorMap:Be,specularIntensityMap:sA,transmission:pe,transmissionMap:L,thicknessMap:re,gradientMap:G,opaque:S.transparent===!1&&S.blending===$n&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:ae,alphaHash:oe,combine:S.combine,mapUv:MA&&g(S.map.channel),aoMapUv:C&&g(S.aoMap.channel),lightMapUv:dt&&g(S.lightMap.channel),bumpMapUv:Xe&&g(S.bumpMap.channel),normalMapUv:Ge&&g(S.normalMap.channel),displacementMapUv:_e&&g(S.displacementMap.channel),emissiveMapUv:oA&&g(S.emissiveMap.channel),metalnessMapUv:me&&g(S.metalnessMap.channel),roughnessMapUv:T&&g(S.roughnessMap.channel),anisotropyMapUv:se&&g(S.anisotropyMap.channel),clearcoatMapUv:Se&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:we&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:be&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(S.sheenRoughnessMap.channel),specularMapUv:We&&g(S.specularMap.channel),specularColorMapUv:Be&&g(S.specularColorMap.channel),specularIntensityMapUv:sA&&g(S.specularIntensityMap.channel),transmissionMapUv:L&&g(S.transmissionMap.channel),thicknessMapUv:re&&g(S.thicknessMap.channel),alphaMapUv:Z&&g(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ge||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(MA||Z),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Me,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Oe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:pA,decodeVideoTexture:MA&&S.map.isVideoTexture===!0&&ze.getTransfer(S.map.colorSpace)===AA,decodeVideoTextureEmissive:oA&&S.emissiveMap.isVideoTexture===!0&&ze.getTransfer(S.emissiveMap.colorSpace)===AA,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===vA,flipSided:S.side===OA,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ue&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&S.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return VA.vertexUv1s=c.has(1),VA.vertexUv2s=c.has(2),VA.vertexUv3s=c.has(3),c.clear(),VA}function d(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(w(v,S),M(v,S),v.push(n.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function w(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let v=m[S.type],I;if(v){let V=$t[v];I=ra.clone(V.uniforms)}else I=S.uniforms;return I}function E(S,v){let I;for(let V=0,z=l.length;V<z;V++){let W=l[V];if(W.cacheKey===v){I=W,++I.usedTimes;break}}return I===void 0&&(I=new U0(n,v,S,s),l.push(I)),I}function R(S){if(--S.usedTimes===0){let v=l.indexOf(S);l[v]=l[l.length-1],l.pop(),S.destroy()}}function b(S){a.remove(S)}function P(){a.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:E,releaseProgram:R,releaseShaderCache:b,programs:l,dispose:P}}function F0(){let n=new WeakMap;function e(r){return n.has(r)}function A(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:e,get:A,remove:t,update:i,dispose:s}}function O0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function zu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ku(){let n=[],e=0,A=[],t=[],i=[];function s(){e=0,A.length=0,t.length=0,i.length=0}function r(h,u,f,m,g,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:u,material:f,groupOrder:m,renderOrder:h.renderOrder,z:g,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=f,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=g,d.group=p),e++,d}function o(h,u,f,m,g,p){let d=r(h,u,f,m,g,p);f.transmission>0?t.push(d):f.transparent===!0?i.push(d):A.push(d)}function a(h,u,f,m,g,p){let d=r(h,u,f,m,g,p);f.transmission>0?t.unshift(d):f.transparent===!0?i.unshift(d):A.unshift(d)}function c(h,u){A.length>1&&A.sort(h||O0),t.length>1&&t.sort(u||zu),i.length>1&&i.sort(u||zu)}function l(){for(let h=e,u=n.length;h<u;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:A,transmissive:t,transparent:i,init:s,push:o,unshift:a,finish:l,sort:c}}function H0(){let n=new WeakMap;function e(t,i){let s=n.get(t),r;return s===void 0?(r=new ku,n.set(t,[r])):i>=s.length?(r=new ku,s.push(r)):r=s[i],r}function A(){n=new WeakMap}return{get:e,dispose:A}}function z0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let A;switch(e.type){case"DirectionalLight":A={direction:new D,color:new ye};break;case"SpotLight":A={position:new D,direction:new D,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":A={position:new D,color:new ye,distance:0,decay:0};break;case"HemisphereLight":A={direction:new D,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":A={color:new ye,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=A,A}}}function k0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let A;switch(e.type){case"DirectionalLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=A,A}}}var V0=0;function G0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function W0(n){let e=new z0,A=k0(),t={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)t.probe.push(new D);let i=new D,s=new De,r=new De;function o(c){let l=0,h=0,u=0;for(let S=0;S<9;S++)t.probe[S].set(0,0,0);let f=0,m=0,g=0,p=0,d=0,w=0,M=0,x=0,E=0,R=0,b=0;c.sort(G0);for(let S=0,v=c.length;S<v;S++){let I=c[S],V=I.color,z=I.intensity,W=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=V.r*z,h+=V.g*z,u+=V.b*z;else if(I.isLightProbe){for(let N=0;N<9;N++)t.probe[N].addScaledVector(I.sh.coefficients[N],z);b++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,k=A.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,t.directionalShadow[f]=k,t.directionalShadowMap[f]=$,t.directionalShadowMatrix[f]=I.shadow.matrix,w++}t.directional[f]=N,f++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(V).multiplyScalar(z),N.distance=W,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,t.spot[g]=N;let K=I.shadow;if(I.map&&(t.spotLightMap[E]=I.map,E++,K.updateMatrices(I),I.castShadow&&R++),t.spotLightMatrix[g]=K.matrix,I.castShadow){let k=A.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,t.spotShadow[g]=k,t.spotShadowMap[g]=$,x++}g++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(V).multiplyScalar(z),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),t.rectArea[p]=N,p++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let K=I.shadow,k=A.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,t.pointShadow[m]=k,t.pointShadowMap[m]=$,t.pointShadowMatrix[m]=I.shadow.matrix,M++}t.point[m]=N,m++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(z),N.groundColor.copy(I.groundColor).multiplyScalar(z),t.hemi[d]=N,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(t.rectAreaLTC1=Ae.LTC_FLOAT_1,t.rectAreaLTC2=Ae.LTC_FLOAT_2):(t.rectAreaLTC1=Ae.LTC_HALF_1,t.rectAreaLTC2=Ae.LTC_HALF_2)),t.ambient[0]=l,t.ambient[1]=h,t.ambient[2]=u;let P=t.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==g||P.rectAreaLength!==p||P.hemiLength!==d||P.numDirectionalShadows!==w||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==E||P.numLightProbes!==b)&&(t.directional.length=f,t.spot.length=g,t.rectArea.length=p,t.point.length=m,t.hemi.length=d,t.directionalShadow.length=w,t.directionalShadowMap.length=w,t.pointShadow.length=M,t.pointShadowMap.length=M,t.spotShadow.length=x,t.spotShadowMap.length=x,t.directionalShadowMatrix.length=w,t.pointShadowMatrix.length=M,t.spotLightMatrix.length=x+E-R,t.spotLightMap.length=E,t.numSpotLightShadowsWithMaps=R,t.numLightProbes=b,P.directionalLength=f,P.pointLength=m,P.spotLength=g,P.rectAreaLength=p,P.hemiLength=d,P.numDirectionalShadows=w,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=E,P.numLightProbes=b,t.version=V0++)}function a(c,l){let h=0,u=0,f=0,m=0,g=0,p=l.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let M=c[d];if(M.isDirectionalLight){let x=t.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(M.isSpotLight){let x=t.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let x=t.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),r.identity(),s.copy(M.matrixWorld),s.premultiply(p),r.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){let x=t.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let x=t.hemi[g];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:o,setupView:a,state:t}}function Vu(n){let e=new W0(n),A=[],t=[];function i(l){c.camera=l,A.length=0,t.length=0}function s(l){A.push(l)}function r(l){t.push(l)}function o(){e.setup(A)}function a(l){e.setupView(A,l)}let c={lightsArray:A,shadowsArray:t,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:a,pushLight:s,pushShadow:r}}function X0(n){let e=new WeakMap;function A(i,s=0){let r=e.get(i),o;return r===void 0?(o=new Vu(n),e.set(i,[o])):s>=r.length?(o=new Vu(n),r.push(o)):o=r[s],o}function t(){e=new WeakMap}return{get:A,dispose:t}}var q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y0=`uniform sampler2D shadow_pass;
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
}`;function Z0(n,e,A){let t=new Yi,i=new Ce,s=new Ce,r=new Ie,o=new ro({depthPacking:iu}),a=new oo,c={},l=A.maxTextureSize,h={[It]:OA,[OA]:It,[vA]:vA},u=new LA({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:q0,fragmentShader:Y0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new PA;m.setAttribute("position",new tA(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ze(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let d=this.type;this.render=function(R,b,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let S=n.getRenderTarget(),v=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),V=n.state;V.setBlending(pn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=d!==Kt&&this.type===Kt,W=d===Kt&&this.type!==Kt;for(let $=0,N=R.length;$<N;$++){let K=R[$],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let te=k.getFrameExtents();if(i.multiply(te),s.copy(k.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(s.x=Math.floor(l/te.x),i.x=s.x*te.x,k.mapSize.x=s.x),i.y>l&&(s.y=Math.floor(l/te.y),i.y=s.y*te.y,k.mapSize.y=s.y)),k.map===null||z===!0||W===!0){let ge=this.type!==Kt?{minFilter:bA,magFilter:bA}:{};k.map!==null&&k.map.dispose(),k.map=new RA(i.x,i.y,ge),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let le=k.getViewportCount();for(let ge=0;ge<le;ge++){let Oe=k.getViewport(ge);r.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),V.viewport(r),k.updateMatrices(K,ge),t=k.getFrustum(),x(b,P,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===Kt&&w(k,P),k.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(S,v,I)};function w(R,b){let P=e.update(g);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new RA(i.x,i.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(b,null,P,u,g,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(b,null,P,f,g,null)}function M(R,b,P,S){let v=null,I=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)v=I;else if(v=P.isPointLight===!0?a:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let V=v.uuid,z=b.uuid,W=c[V];W===void 0&&(W={},c[V]=W);let $=W[z];$===void 0&&($=v.clone(),W[z]=$,b.addEventListener("dispose",E)),v=$}if(v.visible=b.visible,v.wireframe=b.wireframe,S===Kt?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:h[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let V=n.properties.get(v);V.light=P}return v}function x(R,b,P,S,v){if(R.visible===!1)return;if(R.layers.test(b.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===Kt)&&(!R.frustumCulled||t.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);let z=e.update(R),W=R.material;if(Array.isArray(W)){let $=z.groups;for(let N=0,K=$.length;N<K;N++){let k=$[N],te=W[k.materialIndex];if(te&&te.visible){let le=M(R,te,S,v);R.onBeforeShadow(n,R,b,P,z,le,k),n.renderBufferDirect(P,null,z,le,R,k),R.onAfterShadow(n,R,b,P,z,le,k)}}}else if(W.visible){let $=M(R,W,S,v);R.onBeforeShadow(n,R,b,P,z,$,null),n.renderBufferDirect(P,null,z,$,R,null),R.onAfterShadow(n,R,b,P,z,$,null)}}let V=R.children;for(let z=0,W=V.length;z<W;z++)x(V[z],b,P,S,v)}function E(R){R.target.removeEventListener("dispose",E);for(let P in c){let S=c[P],v=R.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var K0={[xo]:vo,[yo]:wo,[Mo]:bo,[Jn]:So,[vo]:xo,[wo]:yo,[bo]:Mo,[So]:Jn};function $0(n,e){function A(){let L=!1,re=new Ie,G=null,Z=new Ie(0,0,0,0);return{setMask:function(ae){G!==ae&&!L&&(n.colorMask(ae,ae,ae,ae),G=ae)},setLocked:function(ae){L=ae},setClear:function(ae,oe,Ue,pA,VA){VA===!0&&(ae*=pA,oe*=pA,Ue*=pA),re.set(ae,oe,Ue,pA),Z.equals(re)===!1&&(n.clearColor(ae,oe,Ue,pA),Z.copy(re))},reset:function(){L=!1,G=null,Z.set(-1,0,0,0)}}}function t(){let L=!1,re=!1,G=null,Z=null,ae=null;return{setReversed:function(oe){if(re!==oe){let Ue=e.get("EXT_clip_control");oe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),re=oe;let pA=ae;ae=null,this.setClear(pA)}},getReversed:function(){return re},setTest:function(oe){oe?ie(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(oe){G!==oe&&!L&&(n.depthMask(oe),G=oe)},setFunc:function(oe){if(re&&(oe=K0[oe]),Z!==oe){switch(oe){case xo:n.depthFunc(n.NEVER);break;case vo:n.depthFunc(n.ALWAYS);break;case yo:n.depthFunc(n.LESS);break;case Jn:n.depthFunc(n.LEQUAL);break;case Mo:n.depthFunc(n.EQUAL);break;case So:n.depthFunc(n.GEQUAL);break;case wo:n.depthFunc(n.GREATER);break;case bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=oe}},setLocked:function(oe){L=oe},setClear:function(oe){ae!==oe&&(re&&(oe=1-oe),n.clearDepth(oe),ae=oe)},reset:function(){L=!1,G=null,Z=null,ae=null,re=!1}}}function i(){let L=!1,re=null,G=null,Z=null,ae=null,oe=null,Ue=null,pA=null,VA=null;return{setTest:function(Qe){L||(Qe?ie(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(Qe){re!==Qe&&!L&&(n.stencilMask(Qe),re=Qe)},setFunc:function(Qe,bt,Qt){(G!==Qe||Z!==bt||ae!==Qt)&&(n.stencilFunc(Qe,bt,Qt),G=Qe,Z=bt,ae=Qt)},setOp:function(Qe,bt,Qt){(oe!==Qe||Ue!==bt||pA!==Qt)&&(n.stencilOp(Qe,bt,Qt),oe=Qe,Ue=bt,pA=Qt)},setLocked:function(Qe){L=Qe},setClear:function(Qe){VA!==Qe&&(n.clearStencil(Qe),VA=Qe)},reset:function(){L=!1,re=null,G=null,Z=null,ae=null,oe=null,Ue=null,pA=null,VA=null}}}let s=new A,r=new t,o=new i,a=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,f=[],m=null,g=!1,p=null,d=null,w=null,M=null,x=null,E=null,R=null,b=new ye(0,0,0),P=0,S=!1,v=null,I=null,V=null,z=null,W=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,K=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=K>=2);let te=null,le={},ge=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),nA=new Ie().fromArray(ge),q=new Ie().fromArray(Oe);function ee(L,re,G,Z){let ae=new Uint8Array(4),oe=n.createTexture();n.bindTexture(L,oe),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<G;Ue++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(re+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return oe}let de={};de[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),r.setFunc(Jn),Xe(!1),Ge(fc),ie(n.CULL_FACE),C(pn);function ie(L){l[L]!==!0&&(n.enable(L),l[L]=!0)}function Me(L){l[L]!==!1&&(n.disable(L),l[L]=!1)}function $e(L,re){return h[L]!==re?(n.bindFramebuffer(L,re),h[L]=re,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=re),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=re),!0):!1}function Te(L,re){let G=f,Z=!1;if(L){G=u.get(re),G===void 0&&(G=[],u.set(re,G));let ae=L.textures;if(G.length!==ae.length||G[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Ue=ae.length;oe<Ue;oe++)G[oe]=n.COLOR_ATTACHMENT0+oe;G.length=ae.length,Z=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,Z=!0);Z&&n.drawBuffers(G)}function MA(L){return m!==L?(n.useProgram(L),m=L,!0):!1}let fA={[Gt]:n.FUNC_ADD,[Ch]:n.FUNC_SUBTRACT,[Dh]:n.FUNC_REVERSE_SUBTRACT};fA[Ih]=n.MIN,fA[Lh]=n.MAX;let Ve={[Uh]:n.ZERO,[er]:n.ONE,[Bh]:n.SRC_COLOR,[jr]:n.SRC_ALPHA,[kh]:n.SRC_ALPHA_SATURATE,[Hh]:n.DST_COLOR,[Fh]:n.DST_ALPHA,[Nh]:n.ONE_MINUS_SRC_COLOR,[Qr]:n.ONE_MINUS_SRC_ALPHA,[zh]:n.ONE_MINUS_DST_COLOR,[Oh]:n.ONE_MINUS_DST_ALPHA,[Vh]:n.CONSTANT_COLOR,[Gh]:n.ONE_MINUS_CONSTANT_COLOR,[Wh]:n.CONSTANT_ALPHA,[Xh]:n.ONE_MINUS_CONSTANT_ALPHA};function C(L,re,G,Z,ae,oe,Ue,pA,VA,Qe){if(L===pn){g===!0&&(Me(n.BLEND),g=!1);return}if(g===!1&&(ie(n.BLEND),g=!0),L!==_o){if(L!==p||Qe!==S){if((d!==Gt||x!==Gt)&&(n.blendEquation(n.FUNC_ADD),d=Gt,x=Gt),Qe)switch(L){case $n:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qs:n.blendFunc(n.ONE,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case $n:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,M=null,E=null,R=null,b.set(0,0,0),P=0,p=L,S=Qe}return}ae=ae||re,oe=oe||G,Ue=Ue||Z,(re!==d||ae!==x)&&(n.blendEquationSeparate(fA[re],fA[ae]),d=re,x=ae),(G!==w||Z!==M||oe!==E||Ue!==R)&&(n.blendFuncSeparate(Ve[G],Ve[Z],Ve[oe],Ve[Ue]),w=G,M=Z,E=oe,R=Ue),(pA.equals(b)===!1||VA!==P)&&(n.blendColor(pA.r,pA.g,pA.b,VA),b.copy(pA),P=VA),p=L,S=!1}function dt(L,re){L.side===vA?Me(n.CULL_FACE):ie(n.CULL_FACE);let G=L.side===OA;re&&(G=!G),Xe(G),L.blending===$n&&L.transparent===!1?C(pn):C(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);let Z=L.stencilWrite;o.setTest(Z),Z&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),oA(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(L){v!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),v=L)}function Ge(L){L!==Rh?(ie(n.CULL_FACE),L!==I&&(L===fc?n.cullFace(n.BACK):L===Ph?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),I=L}function _e(L){L!==V&&(N&&n.lineWidth(L),V=L)}function oA(L,re,G){L?(ie(n.POLYGON_OFFSET_FILL),(z!==re||W!==G)&&(n.polygonOffset(re,G),z=re,W=G)):Me(n.POLYGON_OFFSET_FILL)}function me(L){L?ie(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function T(L){L===void 0&&(L=n.TEXTURE0+$-1),te!==L&&(n.activeTexture(L),te=L)}function _(L,re,G){G===void 0&&(te===null?G=n.TEXTURE0+$-1:G=te);let Z=le[G];Z===void 0&&(Z={type:void 0,texture:void 0},le[G]=Z),(Z.type!==L||Z.texture!==re)&&(te!==G&&(n.activeTexture(G),te=G),n.bindTexture(L,re||de[L]),Z.type=L,Z.texture=re)}function F(){let L=le[te];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(L){nA.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),nA.copy(L))}function ue(L){q.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function We(L,re){let G=c.get(re);G===void 0&&(G=new WeakMap,c.set(re,G));let Z=G.get(L);Z===void 0&&(Z=n.getUniformBlockIndex(re,L.name),G.set(L,Z))}function Be(L,re){let Z=c.get(re).get(L);a.get(re)!==Z&&(n.uniformBlockBinding(re,Z,L.__bindingPointIndex),a.set(re,Z))}function sA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},te=null,le={},h={},u=new WeakMap,f=[],m=null,g=!1,p=null,d=null,w=null,M=null,x=null,E=null,R=null,b=new ye(0,0,0),P=0,S=!1,v=null,I=null,V=null,z=null,W=null,nA.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ie,disable:Me,bindFramebuffer:$e,drawBuffers:Te,useProgram:MA,setBlending:C,setMaterial:dt,setFlipSided:Xe,setCullFace:Ge,setLineWidth:_e,setPolygonOffset:oA,setScissorTest:me,activeTexture:T,bindTexture:_,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:he,texImage3D:be,updateUBOMapping:We,uniformBlockBinding:Be,texStorage2D:we,texStorage3D:j,texSubImage2D:X,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:Se,scissor:Re,viewport:ue,reset:sA}}function J0(n,e,A,t,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,l=new WeakMap,h,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return f?new OffscreenCanvas(T,_):zi("canvas")}function g(T,_,F){let Y=1,J=me(T);if((J.width>F||J.height>F)&&(Y=F/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(Y*J.width),pe=Math.floor(Y*J.height);h===void 0&&(h=m(X,pe));let se=_?m(X,pe):h;return se.width=X,se.height=pe,se.getContext("2d").drawImage(T,0,0,X,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+pe+")."),se}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function p(T){return T.generateMipmaps}function d(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,_,F,Y,J=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=_;if(_===n.RED&&(F===n.FLOAT&&(X=n.R32F),F===n.HALF_FLOAT&&(X=n.R16F),F===n.UNSIGNED_BYTE&&(X=n.R8)),_===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.R8UI),F===n.UNSIGNED_SHORT&&(X=n.R16UI),F===n.UNSIGNED_INT&&(X=n.R32UI),F===n.BYTE&&(X=n.R8I),F===n.SHORT&&(X=n.R16I),F===n.INT&&(X=n.R32I)),_===n.RG&&(F===n.FLOAT&&(X=n.RG32F),F===n.HALF_FLOAT&&(X=n.RG16F),F===n.UNSIGNED_BYTE&&(X=n.RG8)),_===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RG8UI),F===n.UNSIGNED_SHORT&&(X=n.RG16UI),F===n.UNSIGNED_INT&&(X=n.RG32UI),F===n.BYTE&&(X=n.RG8I),F===n.SHORT&&(X=n.RG16I),F===n.INT&&(X=n.RG32I)),_===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGB8UI),F===n.UNSIGNED_SHORT&&(X=n.RGB16UI),F===n.UNSIGNED_INT&&(X=n.RGB32UI),F===n.BYTE&&(X=n.RGB8I),F===n.SHORT&&(X=n.RGB16I),F===n.INT&&(X=n.RGB32I)),_===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),F===n.UNSIGNED_INT&&(X=n.RGBA32UI),F===n.BYTE&&(X=n.RGBA8I),F===n.SHORT&&(X=n.RGBA16I),F===n.INT&&(X=n.RGBA32I)),_===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),_===n.RGBA){let pe=J?Es:ze.getTransfer(Y);F===n.FLOAT&&(X=n.RGBA32F),F===n.HALF_FLOAT&&(X=n.RGBA16F),F===n.UNSIGNED_BYTE&&(X=pe===AA?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(T,_){let F;return T?_===null||_===In||_===ts?F=n.DEPTH24_STENCIL8:_===nt?F=n.DEPTH32F_STENCIL8:_===As&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===In||_===ts?F=n.DEPTH_COMPONENT24:_===nt?F=n.DEPTH_COMPONENT32F:_===As&&(F=n.DEPTH_COMPONENT16),F}function E(T,_){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==bA&&T.minFilter!==aA?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function R(T){let _=T.target;_.removeEventListener("dispose",R),P(_),_.isVideoTexture&&l.delete(_)}function b(T){let _=T.target;_.removeEventListener("dispose",b),v(_)}function P(T){let _=t.get(T);if(_.__webglInit===void 0)return;let F=T.source,Y=u.get(F);if(Y){let J=Y[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(T),Object.keys(Y).length===0&&u.delete(F)}t.remove(T)}function S(T){let _=t.get(T);n.deleteTexture(_.__webglTexture);let F=T.source,Y=u.get(F);delete Y[_.__cacheKey],r.memory.textures--}function v(T){let _=t.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),t.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let J=0;J<_.__webglFramebuffer[Y].length;J++)n.deleteFramebuffer(_.__webglFramebuffer[Y][J]);else n.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)n.deleteFramebuffer(_.__webglFramebuffer[Y]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=T.textures;for(let Y=0,J=F.length;Y<J;Y++){let X=t.get(F[Y]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),r.memory.textures--),t.remove(F[Y])}t.remove(T)}let I=0;function V(){I=0}function z(){let T=I;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),I+=1,T}function W(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function $(T,_){let F=t.get(T);if(T.isVideoTexture&&_e(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){let Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,T,_);return}}A.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+_)}function N(T,_){let F=t.get(T);if(T.version>0&&F.__version!==T.version){q(F,T,_);return}A.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+_)}function K(T,_){let F=t.get(T);if(T.version>0&&F.__version!==T.version){q(F,T,_);return}A.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+_)}function k(T,_){let F=t.get(T);if(T.version>0&&F.__version!==T.version){ee(F,T,_);return}A.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+_)}let te={[Pn]:n.REPEAT,[kt]:n.CLAMP_TO_EDGE,[Oi]:n.MIRRORED_REPEAT},le={[bA]:n.NEAREST,[Eo]:n.NEAREST_MIPMAP_NEAREST,[ai]:n.NEAREST_MIPMAP_LINEAR,[aA]:n.LINEAR,[es]:n.LINEAR_MIPMAP_NEAREST,[Nt]:n.LINEAR_MIPMAP_LINEAR},ge={[ru]:n.NEVER,[uu]:n.ALWAYS,[ou]:n.LESS,[Rc]:n.LEQUAL,[au]:n.EQUAL,[hu]:n.GEQUAL,[cu]:n.GREATER,[lu]:n.NOTEQUAL};function Oe(T,_){if(_.type===nt&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===aA||_.magFilter===es||_.magFilter===ai||_.magFilter===Nt||_.minFilter===aA||_.minFilter===es||_.minFilter===ai||_.minFilter===Nt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,te[_.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,te[_.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,te[_.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,le[_.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,le[_.minFilter]),_.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ge[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===bA||_.minFilter!==ai&&_.minFilter!==Nt||_.type===nt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||t.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),t.get(_).__currentAnisotropy=_.anisotropy}}}function nA(T,_){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",R));let Y=_.source,J=u.get(Y);J===void 0&&(J={},u.set(Y,J));let X=W(_);if(X!==T.__cacheKey){J[X]===void 0&&(J[X]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,F=!0),J[X].usedTimes++;let pe=J[T.__cacheKey];pe!==void 0&&(J[T.__cacheKey].usedTimes--,pe.usedTimes===0&&S(_)),T.__cacheKey=X,T.__webglTexture=J[X].texture}return F}function q(T,_,F){let Y=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=n.TEXTURE_3D);let J=nA(T,_),X=_.source;A.bindTexture(Y,T.__webglTexture,n.TEXTURE0+F);let pe=t.get(X);if(X.version!==pe.__version||J===!0){A.activeTexture(n.TEXTURE0+F);let se=ze.getPrimaries(ze.workingColorSpace),Se=_.colorSpace===gn?null:ze.getPrimaries(_.colorSpace),we=_.colorSpace===gn||se===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let j=g(_.image,!1,i.maxTextureSize);j=oA(_,j);let he=s.convert(_.format,_.colorSpace),be=s.convert(_.type),Re=M(_.internalFormat,he,be,_.colorSpace,_.isVideoTexture);Oe(Y,_);let ue,We=_.mipmaps,Be=_.isVideoTexture!==!0,sA=pe.__version===void 0||J===!0,L=X.dataReady,re=E(_,j);if(_.isDepthTexture)Re=x(_.format===ns,_.type),sA&&(Be?A.texStorage2D(n.TEXTURE_2D,1,Re,j.width,j.height):A.texImage2D(n.TEXTURE_2D,0,Re,j.width,j.height,0,he,be,null));else if(_.isDataTexture)if(We.length>0){Be&&sA&&A.texStorage2D(n.TEXTURE_2D,re,Re,We[0].width,We[0].height);for(let G=0,Z=We.length;G<Z;G++)ue=We[G],Be?L&&A.texSubImage2D(n.TEXTURE_2D,G,0,0,ue.width,ue.height,he,be,ue.data):A.texImage2D(n.TEXTURE_2D,G,Re,ue.width,ue.height,0,he,be,ue.data);_.generateMipmaps=!1}else Be?(sA&&A.texStorage2D(n.TEXTURE_2D,re,Re,j.width,j.height),L&&A.texSubImage2D(n.TEXTURE_2D,0,0,0,j.width,j.height,he,be,j.data)):A.texImage2D(n.TEXTURE_2D,0,Re,j.width,j.height,0,he,be,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Be&&sA&&A.texStorage3D(n.TEXTURE_2D_ARRAY,re,Re,We[0].width,We[0].height,j.depth);for(let G=0,Z=We.length;G<Z;G++)if(ue=We[G],_.format!==UA)if(he!==null)if(Be){if(L)if(_.layerUpdates.size>0){let ae=Uc(ue.width,ue.height,_.format,_.type);for(let oe of _.layerUpdates){let Ue=ue.data.subarray(oe*ae/ue.data.BYTES_PER_ELEMENT,(oe+1)*ae/ue.data.BYTES_PER_ELEMENT);A.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,oe,ue.width,ue.height,1,he,Ue)}_.clearLayerUpdates()}else A.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,ue.width,ue.height,j.depth,he,ue.data)}else A.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Re,ue.width,ue.height,j.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?L&&A.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,ue.width,ue.height,j.depth,he,be,ue.data):A.texImage3D(n.TEXTURE_2D_ARRAY,G,Re,ue.width,ue.height,j.depth,0,he,be,ue.data)}else{Be&&sA&&A.texStorage2D(n.TEXTURE_2D,re,Re,We[0].width,We[0].height);for(let G=0,Z=We.length;G<Z;G++)ue=We[G],_.format!==UA?he!==null?Be?L&&A.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,ue.width,ue.height,he,ue.data):A.compressedTexImage2D(n.TEXTURE_2D,G,Re,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?L&&A.texSubImage2D(n.TEXTURE_2D,G,0,0,ue.width,ue.height,he,be,ue.data):A.texImage2D(n.TEXTURE_2D,G,Re,ue.width,ue.height,0,he,be,ue.data)}else if(_.isDataArrayTexture)if(Be){if(sA&&A.texStorage3D(n.TEXTURE_2D_ARRAY,re,Re,j.width,j.height,j.depth),L)if(_.layerUpdates.size>0){let G=Uc(j.width,j.height,_.format,_.type);for(let Z of _.layerUpdates){let ae=j.data.subarray(Z*G/j.data.BYTES_PER_ELEMENT,(Z+1)*G/j.data.BYTES_PER_ELEMENT);A.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,j.width,j.height,1,he,be,ae)}_.clearLayerUpdates()}else A.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,he,be,j.data)}else A.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,j.width,j.height,j.depth,0,he,be,j.data);else if(_.isData3DTexture)Be?(sA&&A.texStorage3D(n.TEXTURE_3D,re,Re,j.width,j.height,j.depth),L&&A.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,he,be,j.data)):A.texImage3D(n.TEXTURE_3D,0,Re,j.width,j.height,j.depth,0,he,be,j.data);else if(_.isFramebufferTexture){if(sA)if(Be)A.texStorage2D(n.TEXTURE_2D,re,Re,j.width,j.height);else{let G=j.width,Z=j.height;for(let ae=0;ae<re;ae++)A.texImage2D(n.TEXTURE_2D,ae,Re,G,Z,0,he,be,null),G>>=1,Z>>=1}}else if(We.length>0){if(Be&&sA){let G=me(We[0]);A.texStorage2D(n.TEXTURE_2D,re,Re,G.width,G.height)}for(let G=0,Z=We.length;G<Z;G++)ue=We[G],Be?L&&A.texSubImage2D(n.TEXTURE_2D,G,0,0,he,be,ue):A.texImage2D(n.TEXTURE_2D,G,Re,he,be,ue);_.generateMipmaps=!1}else if(Be){if(sA){let G=me(j);A.texStorage2D(n.TEXTURE_2D,re,Re,G.width,G.height)}L&&A.texSubImage2D(n.TEXTURE_2D,0,0,0,he,be,j)}else A.texImage2D(n.TEXTURE_2D,0,Re,he,be,j);p(_)&&d(Y),pe.__version=X.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ee(T,_,F){if(_.image.length!==6)return;let Y=nA(T,_),J=_.source;A.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+F);let X=t.get(J);if(J.version!==X.__version||Y===!0){A.activeTexture(n.TEXTURE0+F);let pe=ze.getPrimaries(ze.workingColorSpace),se=_.colorSpace===gn?null:ze.getPrimaries(_.colorSpace),Se=_.colorSpace===gn||pe===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let we=_.isCompressedTexture||_.image[0].isCompressedTexture,j=_.image[0]&&_.image[0].isDataTexture,he=[];for(let Z=0;Z<6;Z++)!we&&!j?he[Z]=g(_.image[Z],!0,i.maxCubemapSize):he[Z]=j?_.image[Z].image:_.image[Z],he[Z]=oA(_,he[Z]);let be=he[0],Re=s.convert(_.format,_.colorSpace),ue=s.convert(_.type),We=M(_.internalFormat,Re,ue,_.colorSpace),Be=_.isVideoTexture!==!0,sA=X.__version===void 0||Y===!0,L=J.dataReady,re=E(_,be);Oe(n.TEXTURE_CUBE_MAP,_);let G;if(we){Be&&sA&&A.texStorage2D(n.TEXTURE_CUBE_MAP,re,We,be.width,be.height);for(let Z=0;Z<6;Z++){G=he[Z].mipmaps;for(let ae=0;ae<G.length;ae++){let oe=G[ae];_.format!==UA?Re!==null?Be?L&&A.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae,0,0,oe.width,oe.height,Re,oe.data):A.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae,We,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae,0,0,oe.width,oe.height,Re,ue,oe.data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae,We,oe.width,oe.height,0,Re,ue,oe.data)}}}else{if(G=_.mipmaps,Be&&sA){G.length>0&&re++;let Z=me(he[0]);A.texStorage2D(n.TEXTURE_CUBE_MAP,re,We,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(j){Be?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,he[Z].width,he[Z].height,Re,ue,he[Z].data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,he[Z].width,he[Z].height,0,Re,ue,he[Z].data);for(let ae=0;ae<G.length;ae++){let Ue=G[ae].image[Z].image;Be?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae+1,0,0,Ue.width,Ue.height,Re,ue,Ue.data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae+1,We,Ue.width,Ue.height,0,Re,ue,Ue.data)}}else{Be?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Re,ue,he[Z]):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,Re,ue,he[Z]);for(let ae=0;ae<G.length;ae++){let oe=G[ae];Be?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae+1,0,0,Re,ue,oe.image[Z]):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae+1,We,Re,ue,oe.image[Z])}}}p(_)&&d(n.TEXTURE_CUBE_MAP),X.__version=J.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function de(T,_,F,Y,J,X){let pe=s.convert(F.format,F.colorSpace),se=s.convert(F.type),Se=M(F.internalFormat,pe,se,F.colorSpace),we=t.get(_),j=t.get(F);if(j.__renderTarget=_,!we.__hasExternalTextures){let he=Math.max(1,_.width>>X),be=Math.max(1,_.height>>X);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?A.texImage3D(J,X,Se,he,be,_.depth,0,pe,se,null):A.texImage2D(J,X,Se,he,be,0,pe,se,null)}A.bindFramebuffer(n.FRAMEBUFFER,T),Ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,J,j.__webglTexture,0,Xe(_)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,J,j.__webglTexture,X),A.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(T,_,F){if(n.bindRenderbuffer(n.RENDERBUFFER,T),_.depthBuffer){let Y=_.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,X=x(_.stencilBuffer,J),pe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=Xe(_);Ge(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,X,_.width,_.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,X,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,X,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,T)}else{let Y=_.textures;for(let J=0;J<Y.length;J++){let X=Y[J],pe=s.convert(X.format,X.colorSpace),se=s.convert(X.type),Se=M(X.internalFormat,pe,se,X.colorSpace),we=Xe(_);F&&Ge(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,Se,_.width,_.height):Ge(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,Se,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Se,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(A.bindFramebuffer(n.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=t.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let J=Y.__webglTexture,X=Xe(_);if(_.depthTexture.format===Hi)Ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(_.depthTexture.format===ns)Ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function $e(T){let _=t.get(T),F=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let Y=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=Y}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Y=T.texture.mipmaps;Y&&Y.length>0?Me(_.__webglFramebuffer[0],T):Me(_.__webglFramebuffer,T)}else if(F){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(A.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=n.createRenderbuffer(),ie(_.__webglDepthbuffer[Y],T,!1);else{let J=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}else{let Y=T.texture.mipmaps;if(Y&&Y.length>0?A.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):A.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ie(_.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}A.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(T,_,F){let Y=t.get(T);_!==void 0&&de(Y.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&$e(T)}function MA(T){let _=T.texture,F=t.get(T),Y=t.get(_);T.addEventListener("dispose",b);let J=T.textures,X=T.isWebGLCubeRenderTarget===!0,pe=J.length>1;if(pe||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=_.version,r.memory.textures++),X){F.__webglFramebuffer=[];for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[se]=[];for(let Se=0;Se<_.mipmaps.length;Se++)F.__webglFramebuffer[se][Se]=n.createFramebuffer()}else F.__webglFramebuffer[se]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)F.__webglFramebuffer[se]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(pe)for(let se=0,Se=J.length;se<Se;se++){let we=t.get(J[se]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),r.memory.textures++)}if(T.samples>0&&Ge(T)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],A.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){let Se=J[se];F.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[se]);let we=s.convert(Se.format,Se.colorSpace),j=s.convert(Se.type),he=M(Se.internalFormat,we,j,Se.colorSpace,T.isXRRenderTarget===!0),be=Xe(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,be,he,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,F.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(F.__webglDepthRenderbuffer,T,!0)),A.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){A.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,_);for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0)for(let Se=0;Se<_.mipmaps.length;Se++)de(F.__webglFramebuffer[se][Se],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se);else de(F.__webglFramebuffer[se],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);p(_)&&d(n.TEXTURE_CUBE_MAP),A.unbindTexture()}else if(pe){for(let se=0,Se=J.length;se<Se;se++){let we=J[se],j=t.get(we);A.bindTexture(n.TEXTURE_2D,j.__webglTexture),Oe(n.TEXTURE_2D,we),de(F.__webglFramebuffer,T,we,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,0),p(we)&&d(n.TEXTURE_2D)}A.unbindTexture()}else{let se=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),A.bindTexture(se,Y.__webglTexture),Oe(se,_),_.mipmaps&&_.mipmaps.length>0)for(let Se=0;Se<_.mipmaps.length;Se++)de(F.__webglFramebuffer[Se],T,_,n.COLOR_ATTACHMENT0,se,Se);else de(F.__webglFramebuffer,T,_,n.COLOR_ATTACHMENT0,se,0);p(_)&&d(se),A.unbindTexture()}T.depthBuffer&&$e(T)}function fA(T){let _=T.textures;for(let F=0,Y=_.length;F<Y;F++){let J=_[F];if(p(J)){let X=w(T),pe=t.get(J).__webglTexture;A.bindTexture(X,pe),d(X),A.unbindTexture()}}}let Ve=[],C=[];function dt(T){if(T.samples>0){if(Ge(T)===!1){let _=T.textures,F=T.width,Y=T.height,J=n.COLOR_BUFFER_BIT,X=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=t.get(T),se=_.length>1;if(se)for(let we=0;we<_.length;we++)A.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),A.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);A.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let Se=T.texture.mipmaps;Se&&Se.length>0?A.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):A.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let we=0;we<_.length;we++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[we]);let j=t.get(_[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,F,Y,0,0,F,Y,J,n.NEAREST),a===!0&&(Ve.length=0,C.length=0,Ve.push(n.COLOR_ATTACHMENT0+we),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ve.push(X),C.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(A.bindFramebuffer(n.READ_FRAMEBUFFER,null),A.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let we=0;we<_.length;we++){A.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,pe.__webglColorRenderbuffer[we]);let j=t.get(_[we]).__webglTexture;A.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,j,0)}A.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&a){let _=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Xe(T){return Math.min(i.maxSamples,T.samples)}function Ge(T){let _=t.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function _e(T){let _=r.render.frame;l.get(T)!==_&&(l.set(T,_),T.update())}function oA(T,_){let F=T.colorSpace,Y=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==NA&&F!==gn&&(ze.getTransfer(F)===AA?(Y!==UA||J!==lt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function me(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=$,this.setTexture2DArray=N,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=Te,this.setupRenderTarget=MA,this.updateRenderTargetMipmap=fA,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ge}function j0(n,e){function A(t,i=gn){let s,r=ze.getTransfer(i);if(t===lt)return n.UNSIGNED_BYTE;if(t===Po)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Co)return n.UNSIGNED_SHORT_5_5_5_1;if(t===yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===xc)return n.BYTE;if(t===vc)return n.SHORT;if(t===As)return n.UNSIGNED_SHORT;if(t===Ro)return n.INT;if(t===In)return n.UNSIGNED_INT;if(t===nt)return n.FLOAT;if(t===HA)return n.HALF_FLOAT;if(t===Mc)return n.ALPHA;if(t===Sc)return n.RGB;if(t===UA)return n.RGBA;if(t===Hi)return n.DEPTH_COMPONENT;if(t===ns)return n.DEPTH_STENCIL;if(t===mn)return n.RED;if(t===Do)return n.RED_INTEGER;if(t===wc)return n.RG;if(t===Io)return n.RG_INTEGER;if(t===Lo)return n.RGBA_INTEGER;if(t===tr||t===nr||t===ir||t===sr)if(r===AA)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(t===tr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(t===tr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===nr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ir)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===sr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(t===Uo||t===Bo||t===No||t===Fo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(t===Uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Bo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===No)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Fo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(t===Oo||t===Ho||t===zo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(t===Oo||t===Ho)return r===AA?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===zo)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(t===ko||t===Vo||t===Go||t===Wo||t===Xo||t===qo||t===Yo||t===Zo||t===Ko||t===$o||t===Jo||t===jo||t===Qo||t===ea)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(t===ko)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Vo)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Go)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Wo)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Xo)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===qo)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Yo)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Zo)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ko)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===$o)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Jo)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===jo)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Qo)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===ea)return r===AA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(t===rr||t===Aa||t===ta)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(t===rr)return r===AA?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Aa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ta)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(t===bc||t===na||t===ia||t===sa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(t===rr)return s.COMPRESSED_RED_RGTC1_EXT;if(t===na)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ia)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===sa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return t===ts?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}return{convert:A}}var Q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,A,t){if(this.texture===null){let i=new xA,s=e.properties.get(i);s.__webglTexture=A.texture,(A.depthNear!==t.depthNear||A.depthFar!==t.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let A=e.cameras[0].viewport,t=new LA({vertexShader:Q0,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:A.z},depthHeight:{value:A.w}}});this.mesh=new Ze(new FA(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends ln{constructor(e,A){super();let t=this,i=null,s=1,r=null,o="local-floor",a=1,c=null,l=null,h=null,u=null,f=null,m=null,g=new Yc,p=A.getContextAttributes(),d=null,w=null,M=[],x=[],E=new Ce,R=null,b=new _A;b.viewport=new Ie;let P=new _A;P.viewport=new Ie;let S=[b,P],v=new po,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=M[q];return ee===void 0&&(ee=new Xi,M[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=M[q];return ee===void 0&&(ee=new Xi,M[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=M[q];return ee===void 0&&(ee=new Xi,M[q]=ee),ee.getHandSpace()};function z(q){let ee=x.indexOf(q.inputSource);if(ee===-1)return;let de=M[ee];de!==void 0&&(de.update(q.inputSource,q.frame,c||r),de.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",$);for(let q=0;q<M.length;q++){let ee=x[q];ee!==null&&(x[q]=null,M[q].disconnect(ee))}I=null,V=null,g.reset(),e.setRenderTarget(d),f=null,u=null,h=null,i=null,w=null,nA.stop(),t.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",W),i.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await A.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ie=null,Me=null;p.depth&&(Me=p.stencil?A.DEPTH24_STENCIL8:A.DEPTH_COMPONENT24,de=p.stencil?ns:Hi,ie=p.stencil?ts:In);let $e={colorFormat:A.RGBA8,depthFormat:Me,scaleFactor:s};h=new XRWebGLBinding(i,A),u=h.createProjectionLayer($e),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new RA(u.textureWidth,u.textureHeight,{format:UA,type:lt,depthTexture:new ii(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,A,de),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new RA(f.framebufferWidth,f.framebufferHeight,{format:UA,type:lt,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),c=null,r=await i.requestReferenceSpace(o),nA.setContext(i),nA.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(q){for(let ee=0;ee<q.removed.length;ee++){let de=q.removed[ee],ie=x.indexOf(de);ie>=0&&(x[ie]=null,M[ie].disconnect(de))}for(let ee=0;ee<q.added.length;ee++){let de=q.added[ee],ie=x.indexOf(de);if(ie===-1){for(let $e=0;$e<M.length;$e++)if($e>=x.length){x.push(de),ie=$e;break}else if(x[$e]===null){x[$e]=de,ie=$e;break}if(ie===-1)break}let Me=M[ie];Me&&Me.connect(de)}}let N=new D,K=new D;function k(q,ee,de){N.setFromMatrixPosition(ee.matrixWorld),K.setFromMatrixPosition(de.matrixWorld);let ie=N.distanceTo(K),Me=ee.projectionMatrix.elements,$e=de.projectionMatrix.elements,Te=Me[14]/(Me[10]-1),MA=Me[14]/(Me[10]+1),fA=(Me[9]+1)/Me[5],Ve=(Me[9]-1)/Me[5],C=(Me[8]-1)/Me[0],dt=($e[8]+1)/$e[0],Xe=Te*C,Ge=Te*dt,_e=ie/(-C+dt),oA=_e*-C;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(oA),q.translateZ(_e),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Me[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let me=Te+_e,T=MA+_e,_=Xe-oA,F=Ge+(ie-oA),Y=fA*MA/T*me,J=Ve*MA/T*me;q.projectionMatrix.makePerspective(_,F,Y,J,me,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function te(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ee=q.near,de=q.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(de=g.depthFar)),v.near=P.near=b.near=ee,v.far=P.far=b.far=de,(I!==v.near||V!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,V=v.far),b.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,v.layers.mask=b.layers.mask|P.layers.mask;let ie=q.parent,Me=v.cameras;te(v,ie);for(let $e=0;$e<Me.length;$e++)te(Me[$e],ie);Me.length===2?k(v,b,P):v.projectionMatrix.copy(b.projectionMatrix),le(q,v,ie)};function le(q,ee,de){de===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(de.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ei*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return a},this.setFoveation=function(q){a=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let ge=null;function Oe(q,ee){if(l=ee.getViewerPose(c||r),m=ee,l!==null){let de=l.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let ie=!1;de.length!==v.cameras.length&&(v.cameras.length=0,ie=!0);for(let Te=0;Te<de.length;Te++){let MA=de[Te],fA=null;if(f!==null)fA=f.getViewport(MA);else{let C=h.getViewSubImage(u,MA);fA=C.viewport,Te===0&&(e.setRenderTargetTextures(w,C.colorTexture,C.depthStencilTexture),e.setRenderTarget(w))}let Ve=S[Te];Ve===void 0&&(Ve=new _A,Ve.layers.enable(Te),Ve.viewport=new Ie,S[Te]=Ve),Ve.matrix.fromArray(MA.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(MA.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(fA.x,fA.y,fA.width,fA.height),Te===0&&(v.matrix.copy(Ve.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ie===!0&&v.cameras.push(Ve)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let Te=h.getDepthInformation(de[0]);Te&&Te.isValid&&Te.texture&&g.init(e,Te,i.renderState)}}for(let de=0;de<M.length;de++){let ie=x[de],Me=M[de];ie!==null&&Me!==void 0&&Me.update(ie,ee,c||r)}ge&&ge(q,ee),ee.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:ee}),m=null}let nA=new Gu;nA.setAnimationLoop(Oe),this.setAnimationLoop=function(q){ge=q},this.dispose=function(){}}},hi=new Lt,A_=new De;function t_(n,e){function A(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function t(p,d){d.color.getRGB(p.fogColor.value,Dc(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,w,M,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),h(p,d)):d.isMeshPhongMaterial?(s(p,d),l(p,d)):d.isMeshStandardMaterial?(s(p,d),u(p,d),d.isMeshPhysicalMaterial&&f(p,d,x)):d.isMeshMatcapMaterial?(s(p,d),m(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),g(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?a(p,d,w,M):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,A(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,A(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,A(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===OA&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,A(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===OA&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,A(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,A(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,A(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let w=e.get(d),M=w.envMap,x=w.envMapRotation;M&&(p.envMap.value=M,hi.copy(x),hi.x*=-1,hi.y*=-1,hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),p.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(hi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,A(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,A(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,A(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function a(p,d,w,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*w,p.scale.value=M*.5,d.map&&(p.map.value=d.map,A(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,A(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,A(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,A(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,A(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,A(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,w){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,A(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,A(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,A(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,A(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,A(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===OA&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,A(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,A(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,A(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,A(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,A(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,A(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,A(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){let w=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:t,refreshMaterialUniforms:i}}function n_(n,e,A,t){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(w,M){let x=M.program;t.uniformBlockBinding(w,x)}function c(w,M){let x=i[w.id];x===void 0&&(m(w),x=l(w),i[w.id]=x,w.addEventListener("dispose",p));let E=M.program;t.updateUBOMapping(w,E);let R=e.render.frame;s[w.id]!==R&&(u(w),s[w.id]=R)}function l(w){let M=h();w.__bindingPointIndex=M;let x=n.createBuffer(),E=w.__size,R=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,E,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function h(){for(let w=0;w<o;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let M=i[w.id],x=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,b=x.length;R<b;R++){let P=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,v=P.length;S<v;S++){let I=P[S];if(f(I,R,S,E)===!0){let V=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],W=0;for(let $=0;$<z.length;$++){let N=z[$],K=g(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,V+W,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,W),W+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,M,x,E){let R=w.value,b=M+"_"+x;if(E[b]===void 0)return typeof R=="number"||typeof R=="boolean"?E[b]=R:E[b]=R.clone(),!0;{let P=E[b];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return E[b]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function m(w){let M=w.uniforms,x=0,E=16;for(let b=0,P=M.length;b<P;b++){let S=Array.isArray(M[b])?M[b]:[M[b]];for(let v=0,I=S.length;v<I;v++){let V=S[v],z=Array.isArray(V.value)?V.value:[V.value];for(let W=0,$=z.length;W<$;W++){let N=z[W],K=g(N),k=x%E,te=k%K.boundary,le=k+te;x+=te,le!==0&&E-le<K.storage&&(x+=E-le),V.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=K.storage}}}let R=x%E;return R>0&&(x+=E-R),w.__size=x,w.__cache={},this}function g(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function p(w){let M=w.target;M.removeEventListener("dispose",p);let x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function d(){for(let w in i)n.deleteBuffer(i[w]);r=[],i={},s={}}return{bind:a,update:c,dispose:d}}var la=class{constructor(e={}){let{canvas:A=fu(),context:t=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=t.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),g=new Int32Array(4),p=null,d=null,w=[],M=[];this.domElement=A,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,E=!1;this._outputColorSpace=gA;let R=0,b=0,P=null,S=-1,v=null,I=new Ie,V=new Ie,z=null,W=new ye(0),$=0,N=A.width,K=A.height,k=1,te=null,le=null,ge=new Ie(0,0,N,K),Oe=new Ie(0,0,N,K),nA=!1,q=new Yi,ee=!1,de=!1,ie=new De,Me=new De,$e=new D,Te=new Ie,MA={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fA=!1;function Ve(){return P===null?k:1}let C=t;function dt(y,U){return A.getContext(y,U)}try{let y={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in A&&A.setAttribute("data-engine",`three.js r${mo}`),A.addEventListener("webglcontextlost",Z,!1),A.addEventListener("webglcontextrestored",ae,!1),A.addEventListener("webglcontextcreationerror",oe,!1),C===null){let U="webgl2";if(C=dt(U,y),C===null)throw dt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Xe,Ge,_e,oA,me,T,_,F,Y,J,X,pe,se,Se,we,j,he,be,Re,ue,We,Be,sA,L;function re(){Xe=new yg(C),Xe.init(),Be=new j0(C,Xe),Ge=new dg(C,Xe,e,Be),_e=new $0(C,Xe),Ge.reverseDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),oA=new wg(C),me=new F0,T=new J0(C,Xe,_e,me,Ge,Be,oA),_=new mg(x),F=new vg(x),Y=new Cd(C),sA=new ug(C,Y),J=new Mg(C,Y,oA,sA),X=new Tg(C,J,Y,oA),Re=new bg(C,Ge,T),j=new pg(me),pe=new N0(x,_,F,Xe,Ge,sA,j),se=new t_(x,me),Se=new H0,we=new X0(Xe),be=new hg(x,_,F,_e,X,f,a),he=new Z0(x,X,Ge),L=new n_(C,oA,Ge,_e),ue=new fg(C,Xe,oA),We=new Sg(C,Xe,oA),oA.programs=pe.programs,x.capabilities=Ge,x.extensions=Xe,x.properties=me,x.renderLists=Se,x.shadowMap=he,x.state=_e,x.info=oA}re();let G=new Zc(x,C);this.xr=G,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=Xe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Xe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(y){y!==void 0&&(k=y,this.setSize(N,K,!1))},this.getSize=function(y){return y.set(N,K)},this.setSize=function(y,U,O=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=y,K=U,A.width=Math.floor(y*k),A.height=Math.floor(U*k),O===!0&&(A.style.width=y+"px",A.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(N*k,K*k).floor()},this.setDrawingBufferSize=function(y,U,O){N=y,K=U,k=O,A.width=Math.floor(y*O),A.height=Math.floor(U*O),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(ge)},this.setViewport=function(y,U,O,H){y.isVector4?ge.set(y.x,y.y,y.z,y.w):ge.set(y,U,O,H),_e.viewport(I.copy(ge).multiplyScalar(k).round())},this.getScissor=function(y){return y.copy(Oe)},this.setScissor=function(y,U,O,H){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,U,O,H),_e.scissor(V.copy(Oe).multiplyScalar(k).round())},this.getScissorTest=function(){return nA},this.setScissorTest=function(y){_e.setScissorTest(nA=y)},this.setOpaqueSort=function(y){te=y},this.setTransparentSort=function(y){le=y},this.getClearColor=function(y){return y.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,O=!0){let H=0;if(y){let B=!1;if(P!==null){let Q=P.texture.format;B=Q===Lo||Q===Io||Q===Do}if(B){let Q=P.texture.type,ne=Q===lt||Q===In||Q===As||Q===ts||Q===Po||Q===Co,ce=be.getClearColor(),fe=be.getClearAlpha(),Pe=ce.r,Ee=ce.g,xe=ce.b;ne?(m[0]=Pe,m[1]=Ee,m[2]=xe,m[3]=fe,C.clearBufferuiv(C.COLOR,0,m)):(g[0]=Pe,g[1]=Ee,g[2]=xe,g[3]=fe,C.clearBufferiv(C.COLOR,0,g))}else H|=C.COLOR_BUFFER_BIT}U&&(H|=C.DEPTH_BUFFER_BIT),O&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){A.removeEventListener("webglcontextlost",Z,!1),A.removeEventListener("webglcontextrestored",ae,!1),A.removeEventListener("webglcontextcreationerror",oe,!1),be.dispose(),Se.dispose(),we.dispose(),me.dispose(),_.dispose(),F.dispose(),X.dispose(),sA.dispose(),L.dispose(),pe.dispose(),G.dispose(),G.removeEventListener("sessionstart",Hl),G.removeEventListener("sessionend",zl),Gn.stop()};function Z(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let y=oA.autoReset,U=he.enabled,O=he.autoUpdate,H=he.needsUpdate,B=he.type;re(),oA.autoReset=y,he.enabled=U,he.autoUpdate=O,he.needsUpdate=H,he.type=B}function oe(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ue(y){let U=y.target;U.removeEventListener("dispose",Ue),pA(U)}function pA(y){VA(y),me.remove(y)}function VA(y){let U=me.get(y).programs;U!==void 0&&(U.forEach(function(O){pe.releaseProgram(O)}),y.isShaderMaterial&&pe.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,O,H,B,Q){U===null&&(U=MA);let ne=B.isMesh&&B.matrixWorld.determinant()<0,ce=Sf(y,U,O,H,B);_e.setMaterial(H,ne);let fe=O.index,Pe=1;if(H.wireframe===!0){if(fe=J.getWireframeAttribute(O),fe===void 0)return;Pe=2}let Ee=O.drawRange,xe=O.attributes.position,qe=Ee.start*Pe,Je=(Ee.start+Ee.count)*Pe;Q!==null&&(qe=Math.max(qe,Q.start*Pe),Je=Math.min(Je,(Q.start+Q.count)*Pe)),fe!==null?(qe=Math.max(qe,0),Je=Math.min(Je,fe.count)):xe!=null&&(qe=Math.max(qe,0),Je=Math.min(Je,xe.count));let SA=Je-qe;if(SA<0||SA===1/0)return;sA.setup(B,H,ce,O,fe);let mA,Ye=ue;if(fe!==null&&(mA=Y.get(fe),Ye=We,Ye.setIndex(mA)),B.isMesh)H.wireframe===!0?(_e.setLineWidth(H.wireframeLinewidth*Ve()),Ye.setMode(C.LINES)):Ye.setMode(C.TRIANGLES);else if(B.isLine){let ve=H.linewidth;ve===void 0&&(ve=1),_e.setLineWidth(ve*Ve()),B.isLineSegments?Ye.setMode(C.LINES):B.isLineLoop?Ye.setMode(C.LINE_LOOP):Ye.setMode(C.LINE_STRIP)}else B.isPoints?Ye.setMode(C.POINTS):B.isSprite&&Ye.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))Ye.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ve=B._multiDrawStarts,BA=B._multiDrawCounts,je=B._multiDrawCount,Tt=fe?Y.get(fe).bytesPerElement:1,Si=me.get(H).currentProgram.getUniforms();for(let st=0;st<je;st++)Si.setValue(C,"_gl_DrawID",st),Ye.render(ve[st]/Tt,BA[st])}else if(B.isInstancedMesh)Ye.renderInstances(qe,SA,B.count);else if(O.isInstancedBufferGeometry){let ve=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,BA=Math.min(O.instanceCount,ve);Ye.renderInstances(qe,SA,BA)}else Ye.render(qe,SA)};function Qe(y,U,O){y.transparent===!0&&y.side===vA&&y.forceSinglePass===!1?(y.side=OA,y.needsUpdate=!0,Tr(y,U,O),y.side=It,y.needsUpdate=!0,Tr(y,U,O),y.side=vA):Tr(y,U,O)}this.compile=function(y,U,O=null){O===null&&(O=y),d=we.get(O),d.init(U),M.push(d),O.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),y!==O&&y.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let H=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let Q=B.material;if(Q)if(Array.isArray(Q))for(let ne=0;ne<Q.length;ne++){let ce=Q[ne];Qe(ce,O,B),H.add(ce)}else Qe(Q,O,B),H.add(Q)}),d=M.pop(),H},this.compileAsync=function(y,U,O=null){let H=this.compile(y,U,O);return new Promise(B=>{function Q(){if(H.forEach(function(ne){me.get(ne).currentProgram.isReady()&&H.delete(ne)}),H.size===0){B(y);return}setTimeout(Q,10)}Xe.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let bt=null;function Qt(y){bt&&bt(y)}function Hl(){Gn.stop()}function zl(){Gn.start()}let Gn=new Gu;Gn.setAnimationLoop(Qt),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(y){bt=y,G.setAnimationLoop(y),y===null?Gn.stop():Gn.start()},G.addEventListener("sessionstart",Hl),G.addEventListener("sessionend",zl),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(U),U=G.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,U,P),d=we.get(y,M.length),d.init(U),M.push(d),Me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Me),de=this.localClippingEnabled,ee=j.init(this.clippingPlanes,de),p=Se.get(y,w.length),p.init(),w.push(p),G.enabled===!0&&G.isPresenting===!0){let Q=x.xr.getDepthSensingMesh();Q!==null&&Pa(Q,U,-1/0,x.sortObjects)}Pa(y,U,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(te,le),fA=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,fA&&be.addToRenderList(p,y),this.info.render.frame++,ee===!0&&j.beginShadows();let O=d.state.shadowsArray;he.render(O,y,U),ee===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=p.opaque,B=p.transmissive;if(d.setupLights(),U.isArrayCamera){let Q=U.cameras;if(B.length>0)for(let ne=0,ce=Q.length;ne<ce;ne++){let fe=Q[ne];Vl(H,B,y,fe)}fA&&be.render(y);for(let ne=0,ce=Q.length;ne<ce;ne++){let fe=Q[ne];kl(p,y,fe,fe.viewport)}}else B.length>0&&Vl(H,B,y,U),fA&&be.render(y),kl(p,y,U);P!==null&&b===0&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(x,y,U),sA.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(d=M[M.length-1],ee===!0&&j.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Pa(y,U,O,H){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)O=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){H&&Te.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Me);let ne=X.update(y),ce=y.material;ce.visible&&p.push(y,ne,ce,O,Te.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){let ne=X.update(y),ce=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Te.copy(y.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),Te.copy(ne.boundingSphere.center)),Te.applyMatrix4(y.matrixWorld).applyMatrix4(Me)),Array.isArray(ce)){let fe=ne.groups;for(let Pe=0,Ee=fe.length;Pe<Ee;Pe++){let xe=fe[Pe],qe=ce[xe.materialIndex];qe&&qe.visible&&p.push(y,ne,qe,O,Te.z,xe)}}else ce.visible&&p.push(y,ne,ce,O,Te.z,null)}}let Q=y.children;for(let ne=0,ce=Q.length;ne<ce;ne++)Pa(Q[ne],U,O,H)}function kl(y,U,O,H){let B=y.opaque,Q=y.transmissive,ne=y.transparent;d.setupLightsView(O),ee===!0&&j.setGlobalState(x.clippingPlanes,O),H&&_e.viewport(I.copy(H)),B.length>0&&br(B,U,O),Q.length>0&&br(Q,U,O),ne.length>0&&br(ne,U,O),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Vl(y,U,O,H){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new RA(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?HA:lt,minFilter:Nt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));let Q=d.state.transmissionRenderTarget[H.id],ne=H.viewport||I;Q.setSize(ne.z*x.transmissionResolutionScale,ne.w*x.transmissionResolutionScale);let ce=x.getRenderTarget();x.setRenderTarget(Q),x.getClearColor(W),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),fA&&be.render(O);let fe=x.toneMapping;x.toneMapping=Bt;let Pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),ee===!0&&j.setGlobalState(x.clippingPlanes,H),br(y,O,H),T.updateMultisampleRenderTarget(Q),T.updateRenderTargetMipmap(Q),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let xe=0,qe=U.length;xe<qe;xe++){let Je=U[xe],SA=Je.object,mA=Je.geometry,Ye=Je.material,ve=Je.group;if(Ye.side===vA&&SA.layers.test(H.layers)){let BA=Ye.side;Ye.side=OA,Ye.needsUpdate=!0,Gl(SA,O,H,mA,Ye,ve),Ye.side=BA,Ye.needsUpdate=!0,Ee=!0}}Ee===!0&&(T.updateMultisampleRenderTarget(Q),T.updateRenderTargetMipmap(Q))}x.setRenderTarget(ce),x.setClearColor(W,$),Pe!==void 0&&(H.viewport=Pe),x.toneMapping=fe}function br(y,U,O){let H=U.isScene===!0?U.overrideMaterial:null;for(let B=0,Q=y.length;B<Q;B++){let ne=y[B],ce=ne.object,fe=ne.geometry,Pe=ne.group,Ee=ne.material;Ee.allowOverride===!0&&H!==null&&(Ee=H),ce.layers.test(O.layers)&&Gl(ce,U,O,fe,Ee,Pe)}}function Gl(y,U,O,H,B,Q){y.onBeforeRender(x,U,O,H,B,Q),y.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(x,U,O,H,y,Q),B.transparent===!0&&B.side===vA&&B.forceSinglePass===!1?(B.side=OA,B.needsUpdate=!0,x.renderBufferDirect(O,U,H,B,y,Q),B.side=It,B.needsUpdate=!0,x.renderBufferDirect(O,U,H,B,y,Q),B.side=vA):x.renderBufferDirect(O,U,H,B,y,Q),y.onAfterRender(x,U,O,H,B,Q)}function Tr(y,U,O){U.isScene!==!0&&(U=MA);let H=me.get(y),B=d.state.lights,Q=d.state.shadowsArray,ne=B.state.version,ce=pe.getParameters(y,B.state,Q,U,O),fe=pe.getProgramCacheKey(ce),Pe=H.programs;H.environment=y.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(y.isMeshStandardMaterial?F:_).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Pe===void 0&&(y.addEventListener("dispose",Ue),Pe=new Map,H.programs=Pe);let Ee=Pe.get(fe);if(Ee!==void 0){if(H.currentProgram===Ee&&H.lightsStateVersion===ne)return Xl(y,ce),Ee}else ce.uniforms=pe.getUniforms(y),y.onBeforeCompile(ce,x),Ee=pe.acquireProgram(ce,fe),Pe.set(fe,Ee),H.uniforms=ce.uniforms;let xe=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(xe.clippingPlanes=j.uniform),Xl(y,ce),H.needsLights=bf(y),H.lightsStateVersion=ne,H.needsLights&&(xe.ambientLightColor.value=B.state.ambient,xe.lightProbe.value=B.state.probe,xe.directionalLights.value=B.state.directional,xe.directionalLightShadows.value=B.state.directionalShadow,xe.spotLights.value=B.state.spot,xe.spotLightShadows.value=B.state.spotShadow,xe.rectAreaLights.value=B.state.rectArea,xe.ltc_1.value=B.state.rectAreaLTC1,xe.ltc_2.value=B.state.rectAreaLTC2,xe.pointLights.value=B.state.point,xe.pointLightShadows.value=B.state.pointShadow,xe.hemisphereLights.value=B.state.hemi,xe.directionalShadowMap.value=B.state.directionalShadowMap,xe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,xe.spotShadowMap.value=B.state.spotShadowMap,xe.spotLightMatrix.value=B.state.spotLightMatrix,xe.spotLightMap.value=B.state.spotLightMap,xe.pointShadowMap.value=B.state.pointShadowMap,xe.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Ee,H.uniformsList=null,Ee}function Wl(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=as.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Xl(y,U){let O=me.get(y);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function Sf(y,U,O,H,B){U.isScene!==!0&&(U=MA),T.resetTextureUnits();let Q=U.fog,ne=H.isMeshStandardMaterial?U.environment:null,ce=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:NA,fe=(H.isMeshStandardMaterial?F:_).get(H.envMap||ne),Pe=H.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ee=!!O.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),xe=!!O.morphAttributes.position,qe=!!O.morphAttributes.normal,Je=!!O.morphAttributes.color,SA=Bt;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(SA=x.toneMapping);let mA=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ye=mA!==void 0?mA.length:0,ve=me.get(H),BA=d.state.lights;if(ee===!0&&(de===!0||y!==v)){let ZA=y===v&&H.id===S;j.setState(H,y,ZA)}let je=!1;H.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==BA.state.version||ve.outputColorSpace!==ce||B.isBatchedMesh&&ve.batching===!1||!B.isBatchedMesh&&ve.batching===!0||B.isBatchedMesh&&ve.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ve.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ve.instancing===!1||!B.isInstancedMesh&&ve.instancing===!0||B.isSkinnedMesh&&ve.skinning===!1||!B.isSkinnedMesh&&ve.skinning===!0||B.isInstancedMesh&&ve.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ve.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ve.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ve.instancingMorph===!1&&B.morphTexture!==null||ve.envMap!==fe||H.fog===!0&&ve.fog!==Q||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==j.numPlanes||ve.numIntersection!==j.numIntersection)||ve.vertexAlphas!==Pe||ve.vertexTangents!==Ee||ve.morphTargets!==xe||ve.morphNormals!==qe||ve.morphColors!==Je||ve.toneMapping!==SA||ve.morphTargetsCount!==Ye)&&(je=!0):(je=!0,ve.__version=H.version);let Tt=ve.currentProgram;je===!0&&(Tt=Tr(H,U,B));let Si=!1,st=!1,ms=!1,uA=Tt.getUniforms(),pt=ve.uniforms;if(_e.useProgram(Tt.program)&&(Si=!0,st=!0,ms=!0),H.id!==S&&(S=H.id,st=!0),Si||v!==y){_e.buffers.depth.getReversed()?(ie.copy(y.projectionMatrix),pu(ie),mu(ie),uA.setValue(C,"projectionMatrix",ie)):uA.setValue(C,"projectionMatrix",y.projectionMatrix),uA.setValue(C,"viewMatrix",y.matrixWorldInverse);let $A=uA.map.cameraPosition;$A!==void 0&&$A.setValue(C,$e.setFromMatrixPosition(y.matrixWorld)),Ge.logarithmicDepthBuffer&&uA.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&uA.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,st=!0,ms=!0)}if(B.isSkinnedMesh){uA.setOptional(C,B,"bindMatrix"),uA.setOptional(C,B,"bindMatrixInverse");let ZA=B.skeleton;ZA&&(ZA.boneTexture===null&&ZA.computeBoneTexture(),uA.setValue(C,"boneTexture",ZA.boneTexture,T))}B.isBatchedMesh&&(uA.setOptional(C,B,"batchingTexture"),uA.setValue(C,"batchingTexture",B._matricesTexture,T),uA.setOptional(C,B,"batchingIdTexture"),uA.setValue(C,"batchingIdTexture",B._indirectTexture,T),uA.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&uA.setValue(C,"batchingColorTexture",B._colorsTexture,T));let mt=O.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0)&&Re.update(B,O,Tt),(st||ve.receiveShadow!==B.receiveShadow)&&(ve.receiveShadow=B.receiveShadow,uA.setValue(C,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(pt.envMap.value=fe,pt.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(pt.envMapIntensity.value=U.environmentIntensity),st&&(uA.setValue(C,"toneMappingExposure",x.toneMappingExposure),ve.needsLights&&wf(pt,ms),Q&&H.fog===!0&&se.refreshFogUniforms(pt,Q),se.refreshMaterialUniforms(pt,H,k,K,d.state.transmissionRenderTarget[y.id]),as.upload(C,Wl(ve),pt,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(as.upload(C,Wl(ve),pt,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&uA.setValue(C,"center",B.center),uA.setValue(C,"modelViewMatrix",B.modelViewMatrix),uA.setValue(C,"normalMatrix",B.normalMatrix),uA.setValue(C,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let ZA=H.uniformsGroups;for(let $A=0,Ca=ZA.length;$A<Ca;$A++){let Wn=ZA[$A];L.update(Wn,Tt),L.bind(Wn,Tt)}}return Tt}function wf(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function bf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,U,O){let H=me.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),me.get(y.texture).__webglTexture=U,me.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:O,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let O=me.get(y);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0};let Tf=C.createFramebuffer();this.setRenderTarget=function(y,U=0,O=0){P=y,R=U,b=O;let H=!0,B=null,Q=!1,ne=!1;if(y){let fe=me.get(y);if(fe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(C.FRAMEBUFFER,null),H=!1;else if(fe.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(fe.__hasExternalTextures)T.rebindTextures(y,me.get(y.texture).__webglTexture,me.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let xe=y.depthTexture;if(fe.__boundDepthTexture!==xe){if(xe!==null&&me.has(xe)&&(y.width!==xe.image.width||y.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}let Pe=y.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ne=!0);let Ee=me.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ee[U])?B=Ee[U][O]:B=Ee[U],Q=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?B=me.get(y).__webglMultisampledFramebuffer:Array.isArray(Ee)?B=Ee[O]:B=Ee,I.copy(y.viewport),V.copy(y.scissor),z=y.scissorTest}else I.copy(ge).multiplyScalar(k).floor(),V.copy(Oe).multiplyScalar(k).floor(),z=nA;if(O!==0&&(B=Tf),_e.bindFramebuffer(C.FRAMEBUFFER,B)&&H&&_e.drawBuffers(y,B),_e.viewport(I),_e.scissor(V),_e.setScissorTest(z),Q){let fe=me.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,O)}else if(ne){let fe=me.get(y.texture),Pe=U;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,fe.__webglTexture,O,Pe)}else if(y!==null&&O!==0){let fe=me.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fe.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(y,U,O,H,B,Q,ne){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ce=me.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ne!==void 0&&(ce=ce[ne]),ce){_e.bindFramebuffer(C.FRAMEBUFFER,ce);try{let fe=y.texture,Pe=fe.format,Ee=fe.type;if(!Ge.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-H&&O>=0&&O<=y.height-B&&C.readPixels(U,O,H,B,Be.convert(Pe),Be.convert(Ee),Q)}finally{let fe=P!==null?me.get(P).__webglFramebuffer:null;_e.bindFramebuffer(C.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(y,U,O,H,B,Q,ne){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ce=me.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ne!==void 0&&(ce=ce[ne]),ce)if(U>=0&&U<=y.width-H&&O>=0&&O<=y.height-B){_e.bindFramebuffer(C.FRAMEBUFFER,ce);let fe=y.texture,Pe=fe.format,Ee=fe.type;if(!Ge.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,xe),C.bufferData(C.PIXEL_PACK_BUFFER,Q.byteLength,C.STREAM_READ),C.readPixels(U,O,H,B,Be.convert(Pe),Be.convert(Ee),0);let qe=P!==null?me.get(P).__webglFramebuffer:null;_e.bindFramebuffer(C.FRAMEBUFFER,qe);let Je=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await du(C,Je,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,xe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Q),C.deleteBuffer(xe),C.deleteSync(Je),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,O=0){let H=Math.pow(2,-O),B=Math.floor(y.image.width*H),Q=Math.floor(y.image.height*H),ne=U!==null?U.x:0,ce=U!==null?U.y:0;T.setTexture2D(y,0),C.copyTexSubImage2D(C.TEXTURE_2D,O,0,0,ne,ce,B,Q),_e.unbindTexture()};let Ef=C.createFramebuffer(),Rf=C.createFramebuffer();this.copyTextureToTexture=function(y,U,O=null,H=null,B=0,Q=null){Q===null&&(B!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=B,B=0):Q=0);let ne,ce,fe,Pe,Ee,xe,qe,Je,SA,mA=y.isCompressedTexture?y.mipmaps[Q]:y.image;if(O!==null)ne=O.max.x-O.min.x,ce=O.max.y-O.min.y,fe=O.isBox3?O.max.z-O.min.z:1,Pe=O.min.x,Ee=O.min.y,xe=O.isBox3?O.min.z:0;else{let mt=Math.pow(2,-B);ne=Math.floor(mA.width*mt),ce=Math.floor(mA.height*mt),y.isDataArrayTexture?fe=mA.depth:y.isData3DTexture?fe=Math.floor(mA.depth*mt):fe=1,Pe=0,Ee=0,xe=0}H!==null?(qe=H.x,Je=H.y,SA=H.z):(qe=0,Je=0,SA=0);let Ye=Be.convert(U.format),ve=Be.convert(U.type),BA;U.isData3DTexture?(T.setTexture3D(U,0),BA=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),BA=C.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),BA=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let je=C.getParameter(C.UNPACK_ROW_LENGTH),Tt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Si=C.getParameter(C.UNPACK_SKIP_PIXELS),st=C.getParameter(C.UNPACK_SKIP_ROWS),ms=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,mA.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,mA.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ee),C.pixelStorei(C.UNPACK_SKIP_IMAGES,xe);let uA=y.isDataArrayTexture||y.isData3DTexture,pt=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let mt=me.get(y),ZA=me.get(U),$A=me.get(mt.__renderTarget),Ca=me.get(ZA.__renderTarget);_e.bindFramebuffer(C.READ_FRAMEBUFFER,$A.__webglFramebuffer),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ca.__webglFramebuffer);for(let Wn=0;Wn<fe;Wn++)uA&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,me.get(y).__webglTexture,B,xe+Wn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,me.get(U).__webglTexture,Q,SA+Wn)),C.blitFramebuffer(Pe,Ee,ne,ce,qe,Je,ne,ce,C.DEPTH_BUFFER_BIT,C.NEAREST);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||me.has(y)){let mt=me.get(y),ZA=me.get(U);_e.bindFramebuffer(C.READ_FRAMEBUFFER,Ef),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,Rf);for(let $A=0;$A<fe;$A++)uA?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mt.__webglTexture,B,xe+$A):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,mt.__webglTexture,B),pt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ZA.__webglTexture,Q,SA+$A):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ZA.__webglTexture,Q),B!==0?C.blitFramebuffer(Pe,Ee,ne,ce,qe,Je,ne,ce,C.COLOR_BUFFER_BIT,C.NEAREST):pt?C.copyTexSubImage3D(BA,Q,qe,Je,SA+$A,Pe,Ee,ne,ce):C.copyTexSubImage2D(BA,Q,qe,Je,Pe,Ee,ne,ce);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else pt?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(BA,Q,qe,Je,SA,ne,ce,fe,Ye,ve,mA.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(BA,Q,qe,Je,SA,ne,ce,fe,Ye,mA.data):C.texSubImage3D(BA,Q,qe,Je,SA,ne,ce,fe,Ye,ve,mA):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Q,qe,Je,ne,ce,Ye,ve,mA.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Q,qe,Je,mA.width,mA.height,Ye,mA.data):C.texSubImage2D(C.TEXTURE_2D,Q,qe,Je,ne,ce,Ye,ve,mA);C.pixelStorei(C.UNPACK_ROW_LENGTH,je),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Si),C.pixelStorei(C.UNPACK_SKIP_ROWS,st),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ms),Q===0&&U.generateMipmaps&&C.generateMipmap(BA),_e.unbindTexture()},this.copyTextureToTexture3D=function(y,U,O=null,H=null,B=0){return cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,U,O,H,B)},this.initRenderTarget=function(y){me.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){R=0,b=0,P=null,_e.reset(),sA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let A=this.getContext();A.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),A.unpackColorSpace=ze._getUnpackColorSpace()}};var Jt={x:-6.1,y:-9.6,cell:.025,w:400,h:1148,radius:.154,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////4AAAAAAAAAAAAAPgAAAAAAAA/+AAAAAAAAAAAAAAAAAAAAD////////////////////gAAAAAAAAAAAAAfgAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAP///////////////////+AAAAAAAAAAAAAB/wAAAAAAAP/AAAAAAAAAAAAAAAAAAAAA/////////////////4H/4AAAAAAAAAAAAAH/AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAD////////////////+AH/gAAAAAAAAAAAAAf8AAAAAAAB/wAAAAAAAAAAAAAAAAAAAAP////////////////wAP+AAAAAAAAAAAAAB/wAAAAAAAH/AAAAAAAAAAAAAAAAAAAAA/////////////////AAP4AAAAAAAAAAAAAH/AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAD////////////////4AAfgAAAAAAAAAAAAA/8AAAAAAAB/4AAAAAAAAAAAAAAAAAAAAP////////////////gAAeAAAAAAAAAAAAAD/wAAAAAAAH/gAAAAAAAAAAAAAAAAAAAA////////////////8AAA4AAAAAAAAAAAAAf/AAAAAAAAf/AAAAAAAAAAAAAAAAAAAAD////////////////wAABgAAAAAAAAAAAAH/8AAAAAAAB//AAAAAAAAAAAAAAAAAAAAP///////////////+AAAAAAAAAAAAACAAD//wAAAAAAAH//gAAAAAAAAAAAAAAAAAAA////////////////wAAAAAAAAAAAAAMAAf//AAAAAAAAf/+AAAAAAAAAAAAAAAAAAAD///////////////+AAAAAAAAAAAAAA4AD//8AAAAAAAB//8AAAAAAAAAAAAAAAAAAAP///////////////4AAAAAAAAAAAAAD4A///wAAAAAAAP//wAAAAAAAAAAAAAAAAAAA////////////////AAAAAAAAAAAAAAP////+AAAAAAAA///AAAAAAAAAAAAAAAAAAAD///////////////4AAAAAAAAAAAAAA/////4AAAAAAAD//8AAAAAAAAAAAAAAAAAAAP///////////////gAAAAAAAAAAAAAD/////gAAAAAAAP//wAAAAAAAAAAAAAAAAAAA///////////////8AAAAAAAAAAAAAAP////+AAAAAAAA///AAAAAAAAAAAAAAAAAAAD///////////////gAAAAAAAAAAAAAA/////4AAAAAAAD//8AAAAAAAAAAAAAAAAAAAP//////////////+AAAAAAAAAAAAAAD/////gAAAAAAAP//wAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP////+AAAAAAAB///gAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAA//4AAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////gAAAAAAAAAAAAAA/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////+AAAABAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////8AAAAGAAAAAAAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////4AAAA+AAAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////wAAAH/////gAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////wAAA/////+AAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////gAAD/////4AAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////gAAf/////gAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////AAD//////AAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////AAf/////8AAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////+AD//////4AAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////+A///////4AAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////wAAA/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////////AAAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////8AAAf/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////wAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////////AAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////8AAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////4AAAAAAAf/////wAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////+AAAAAAAAD////8AAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAAAAAAAD////AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////wAAAAAAAAAAAAAAH///4AAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAAAAAf///gAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////+AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///gAAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP//+AAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAB///4AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAH///gAAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAf//+AAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAB///4AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAP///wAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////4AAAAAAAAAAAAAAAA////AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAH///+AAAH//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////gAAAAAAAAAAAAAAAA////+AAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAPwP/////gD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAA////////g/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///+AAAAAAAAAAAAAAD//////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAP/////////////+AAAAAAB///wAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAA//////////////4AAAAAAH///AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD//////////////gAAAAAAf//4AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////8AAAAAAD+AAAAAAB///gAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA//////AAAAAAAD4AAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////4AAAAAAAHgAAAAAAf//4AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////gAAAAAAAeAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//gAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD///+AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//gAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAAAAAA/8AAAMAAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAD/AAAAAAAAAAAABgAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAIAAAAAAAAAAAAAGAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAD///+AAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAP////gAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAB/////4AAAAAAAAAAAAAAAAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAH/////+AAAAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAB///////wAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAH///////AAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAB///////wAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAH///////AAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAD///////wAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAP///////AAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAB///////4AAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAf///////gAAAAAAAAAAAAAAAAAAP///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA///8AAAAAAAfgAAAAAAAAAAAAAAAAAAAAP/////////////4AAAAAAAAAAAAAAAAAAD///wAAAAAH/+AAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA///8AAAAAB//gAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAD///wAAAAAH/+AAAAAAAAAAAAAAAAAAAAA//////////////AAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD/////////////8AAAAAAAAAAAAAAAAAAA///8AAAAAB//gAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAD///4AAAAAD/+AAAAAAAAAAAAAAAAAAAAA//////////////AAAAAAAAAAAAAAAAAAAP///gAAAAAP/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA////AAAAAA//gAAAAAAAAAAAAAAAAAAAAP/////////////4AAAAAAAAAAAAAAAAAAD///8AAAAAD/+AAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAAAAP///4AAAAAP/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA////AAAAAB//gAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAD///8AAAAAH/+AAAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAAAAAP///gAAAAAP/4AAAAAAAAAAAAAAAAAAAAD///////////AAAAAAAAAAAAAAAAAAAAAA///+AAAAAA//gAAAAAAAAAAAAAAAAAAAAP//////////4AAAAAAAAAAAAAAAAAAAAAD///wAAAAAD/+AAAAAAAAAAAAAAAAAAAAA///////////gAAAAAAAAAAAAAAAAAAAAAP///AAAAAAP/4AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAA//gAAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAD/+AAAAAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAA//wAAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAD//AAAAAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAAP/+AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///+AAAAAA//+AAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///4AAAAAD/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAAP/////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA////AAAAAB/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///+AAAAAH/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA////AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///4AAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///gAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAD/////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///+AAAAAAD////8AAAAAAAAAAAAAAAAAf//////////wAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAH////wAAAAAAAAAAAAAAAAB///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAP////AAAAAAAAAAAAAAAAAP//////////8AAAAAAAAAAAAAAAAAAAAAA////gAAAAAA////+AAAAAAAAAAAAAAAAA///////////wAAAAAAAAAAAAAAAAAAAAAD////AAAAAAB////4AAAAAAAAAAAAAAAAD///////////AAAAAAAAAAAAAAAAAAAAAAP////AAAAAAH////wAAAAAAAAAAAAAAAAP//////////8AAAAAAAAAAAAAAAAAAAAAA/////AAAAAAf////wAAAAAAAAAAAAAAAA//////////wAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAB///////gAAAAAAAAAAAAAD/////////8AAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAD//////+AAAAAAAAAAAAAAP/////////gAAAAAAAAAAAAAAAAAAAAAAA/////8AAAAAH//////4AAAAAAAAAAAAAA/////////+AAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAAf//////wAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAA///////AAAAAAAAAAAAAAP/////////AAAAAAAAAAAAAAAAAAAAAAAA/////8AAAAAD//////+AAAAAAAAAAAAAB/////////8AAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAAP//////+AAAAAAAAAAAAAH/////////wAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAA////////8AAAAwAAAAAAA//////////AAAAAAAAAAAAAAAAAAAAAAAA/////+AAAAAD////////8AAAPwAAAAAAP/////////8AAAAAAAAAAAAAAAAAAAAAAAD/////4AAAAAP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAA///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAD//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAA//////////////////AAAP/////////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAH////////////////wAAAAAP///////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAf///////////////8AAAAAAP///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAD/g/+D/////g/+D//gAAAAAAf///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAP4A/gD////4A/gD/8AAAAAAA///////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////8AAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////+AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////4AAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////+AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////4AAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////8AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////wAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////gAAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////4AAAAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////+AAAAAAAAAAAAAAAAAAAAAAAAH/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////4AAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAB/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAH/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAAAf///8AAAAAAAAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAIAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAABgAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAOAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAAYAB4AAAAAAAAAAAAAAAAAAAAAf///////gAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AABwAfgAAAAAAAAAAAAAAAAAAAAB///////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAHwf+AAAAAAAAAAAAAAAAAAAAAP///////4AAAAAAAAAAAAAAAAAAAAAAAAAAB//+AAAf//4AAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAH//4AAB///gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAP//+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA///AAA///4AAAAAAAAAAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAH///gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AB///+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAA/gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////wAAAAAAH+AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////AAAAAAAf4AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////+AAAAAAD/gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////+AAAAAA/+AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////4AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////8AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////4AAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////wAAAAADAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////wAAAAA8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAB///4AH///////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAH///////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAH////////////////8AAB//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAB////////////////wAAH//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAB///////////////+AAAP/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAAD///////////////4AAA//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAf/+AAAAAAP///////////////gAAD//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAf//////////////+AAAP/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAAB///////////////4AAA//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA//+AAAAAAH///////////////gAAD//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//4AAAAAAP//////////////+AAAP//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAf//////////////8AAB//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAA///////////////wAAH//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAD///////////////gAA///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAH///////////////gAP/////////////AAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf//////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB///////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB///////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH///////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////4AD/////////////+AAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAH//////////4AAAAAAD/////////////4AAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAf/////////+AAAAAAAH/////////////gAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAB//////////wAAAAAAAf////////////+AAAAAAAAAAAAAAAAAAAAAAAH///AAAAAAAH/////////+AAAAAAAA/////////////4AAAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAf/////////4AAAAAAAD/////////////gAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAB//////////AAAAAAAAP////////////+AAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAH/////////8AAAAAAAA/////gAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAf/////////wAAAAAAAD////4AAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB//////////AAAAAAAAH///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH/////////8AAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf/////////wAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB//////////AAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH/////////4AAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf/////////gAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAB/////////+AAAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAH/////////4AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAf/////////gAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAB/////////+AAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///AAAAAAAH/////////4AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAf/////////gAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAABgf///gAAAAAAB/////////+AAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAH/////////8AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAf//////4AAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAB//////+AAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAH/////AAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/BB/4AAAAAAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////4AAf///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////AAP///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////8AA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////8AAAH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////wAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAYAAB/////AAAAf//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///gAAH////8AAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAf////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///4AAB/////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAH////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////AAA/////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///8AAD/////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////4AAf////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////4AH/////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAAH//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAB////gfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAA///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////8AAD//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAP//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////AAA//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////8AAD/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/4AAAAH//////////////wAAP/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAf//////////////AAA/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAB//////////////8AAD/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//4AAAAH//////////////wAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAf//////////////AAA/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAD//////////////8AAB/////gAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAP/////wAAAAP//////4AH/////wAAD////+AAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAA//////AAAAA//////+AAH/////AAAP////4AAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAD/////8AAAAD//////wAAP////8AAAf////wAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAH/////wAAAAP//////AAA/////wAAB/////AAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAf/////AAAAB//////4AAB/////AAAD////+AAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAB/////8AAAAH//////gAAH////8AAAP////+AAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAH/////4AAAAf/////+AAAf////wAAA//////AAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAf/////gAAAB//////4AAB/////AAAB/////4AAAAAAAAAAAAAAAAAAAAAAGAAAAAAAB//////AAAAP//////gAAH////8AAAHgf///gAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAH//////AAAA//////+AAAf////gAAAYAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////8AAH//////4AAB////+AAABAA///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////AA///////wAAP////wAAAAAD///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////4P///////AAA/////AAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////8AAD////8AAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////wAAP////wAAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////+AAA/////AAAAAAAH//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////4AAD////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////gAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////AAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////wAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////+AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////4AAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////8AAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////wAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////wAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////AAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAB/////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAf/////////////////wAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAD//////////////////AAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAA//////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAP//////////////////wAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAB///////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAf//////////////////8AAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAD///////////////////wAAAAAA/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AA////////////////////AAAAAAD///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AH///////////////////8AAAAAAP///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wB////////////////////wAAAAAA/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAD/wf/////////wAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP/////gAf+AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////4AAf4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD/////AAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////gAAAAAAAAAAAAAAAAAP////8AAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////+AAAAAAAAAAAAAAAAAA/////gAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAD////+AAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////gAAAAAAAAAAAAAAAAAP////4AAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////+AAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////gAAAAAAAAAAAAAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////+AAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////gAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////+AAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////4AAAAAAAAAAAAAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////8B/+AAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///4AAAHAB/4AAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAD/gAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAH+AAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAf4AAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAA/gAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAD+AAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAAAAAAP4AAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAfwAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAB/gAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAH/gf/+D/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAA////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAD////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAf///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAH////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAD//////////AAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////8AAA/////gAAP/////////8AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////wAAD////+AAA//////////wAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////AAAP////4AAB//////////AAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////8AAA/////gAAH/////////+AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////wAAD////+AAAf/////////4AAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////AAAP////4AAB//////////wAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////+AAA/////gAAH//////////AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////4AAD////+AAAf/////////+AAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////4AAB//////////8AAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////+AAAf////wAAP//////////4AAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////4AAB/////AAA///////////wAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////+AAH///////////gAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////+AAAf////+AB////////////gAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////4AAB////////////////////4AAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////////////////////4AAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////////////////////wAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////8AAD/////////////////////wAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP////4AAf////////////////////4AAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA/////4AH////////////////////8AAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD///////////////////////////+AAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP///////////////////////////gAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA///////////////////////////wAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD//////////////////////////8AAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP//////////////////////////AAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA//////////////////////////wAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP/////////////gAf///////+AAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////4AAf///////wAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/////////////AAA///////+AAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////8AAD///////4AAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////gAAH///////AAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////////////+AAAf//////4AAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////4AAB///////AAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////4AH/////gAAH//////8AAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////+AAH////+AAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////wAAP////4AAB//////+AAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////gAAH//////wAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/AAAAAAB////+AAA///////AAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAPwAAAAAAH////4AAD//////4AAAAAAAAAAAAAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAB+AAAAAAAf////AAAP//////gAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAAAAAAAAAAAAH4AAAAAAB////8AAA//////8AAAAAAAAAAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAA/AAAAAAAH////wAAD/+AD//wAAAAAAAAAAAAAAAAAAAAAAAAAP/4AAAAAAAAAAAAAAH8AAAAAAAf////AAAPwAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAA//4AAAAAAAAAAAAAB/wAAAAAAB////8AAA4AAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAD////gAAAAAAB//////AAAAAAAH////wAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP/////8AAAAAAAf////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAA//////wAAAAAAB////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAD//////AAAAAAAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAH/////8AAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAAf/////wAAAAAAB////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAB//////AAAAAAAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAH/////8AAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAAf/////wAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////AAAAAAAB//////AAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///8AAAAAAAH/////8AAAAAAAf////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////wAAAAAAA//////wAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////AAAAAAAD////+AAAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP////gAAAAAAAAf////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAA////8AAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAD////wAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP///+AAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAA////4AAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAH////gAAAAAAAAH///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////AAAAAAAf///+AAAAAAAAAP///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAD////4AAAAAAAAAf//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////+AAAAAA/////AAAAAAAAAB///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////B/////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAB///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////4AAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////gAAAAAAAAH///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////AAAAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////AAAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////4AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////8AAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////wAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4DAMAwDgGAcB////////AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAB///////8AAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAB///////wAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAD///////AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAH//////8AAAAAAA////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAf//////wAAAAAAD////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAA///////AAAAAAAP////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAD//////8AAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAP//////4AAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAA///////gAAAAAAP/////8AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAD///////AAAAAAAf///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAP///////AAAAAAA///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAA///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAB///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAH//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////8AAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////AAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////gAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////AAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////AAAAAAAAAAAAAAD///A////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////+AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOA////4AAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///wAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///4AAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAH/////AAAAAAAAAD/////wAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAf/////////////A//////wAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAB/////////////////////8AAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAH//////////////////////wAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAf//////////////////////8AAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAB///////////////////////+AAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAf////////////////////////AAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAB////////////////////////8AAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////AAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////8AAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////AAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////8AAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////AAAAAAAAAD///B////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////8AAAAAAAAAAHwAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////wAAAAAAAAAAEAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////AAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD////A//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///wA///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgf//8B///wP//+B//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////8AAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////8AAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////+Af//////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////AAAAAf/8EAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////+AAAAH///8AQAAAAAAAAAAAAAAAAAAAB///////////////////////////////////8AAAAf/////AAAAAAAAAAAAAAAAAAAAH///////////////////////////////////wAAAA/////8AAAAAAAAAAAAAAAAAAAAf////////////////////////////////AD/gAAAB/////wAAAAAAAAAAAAAAAAAAAB////////////////////////////////wAD/AAAAD/////AAAAAAAAAAAAAAAAAAAAH///////////////////////////////+AAH+AAAAH////8AAAAAAAAAAAAAAAAAAAAf///////////////////////////////AAAP8AAAAP////wAAAAAAAAAAAAAAAAAAAB///////////////////////////////gAAAP4AAAAf////AAAAAAAAAAAAAAAAAAAAH//////////////////////////////4AAAAfwAAAAf///8AAAAAAAAAAAAAAAAAAAAf/////////////////////////////+AAAAB/gAAAAf///wAAAAAAAAAAAAAAAAAAAB//////////////////////////////wAAAAD/AAAAA////gAAAAAAAAAAAAAAAAAAAH//////////////////////////////AAAAAH/AAAAB///+AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAf/wAAAD///8AAAAAAAAAAAAAAAAAAAB//////////////////////////////gAAAAA//gAAAH///wAAAAAAAAAAAAAAAAAAAH/////////////////////////////+AAAAAD//gAAAH///AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAP//AAAAH//8AAAAAAAAAAAAAAAAAAAB//////////////////////////////gAAAAA//8AAAAP//wAAAAAAAAAAAAAAAAAAAH/////////////////////////////+AAAAAD//4AAAAf//AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAP//gAAAB//8AAAAAAAAAAAAAAAAAAAB//////////////////////////////wAAAAA///AAAAD//wAAAAAAAAAAAAAAAAAAAH//////////////////////////////AAAAAD//+AAAAH//AAAAAAAAAAAAAAAAAAAAf/////////////////////////////8AAAAAP//+AAAAf/+AAAAAAAAAAAAAAAAAAAB//////////////////////////////4AAAAA////AAAA//4AAAAAAAAAAAAAAAAAAAH//////////////////////////////gAAAAD///+AAAD//wAAAAAAAAAAAAAAAAAAAf//////////////////////////////AAAAAP///+AAAH//AAAAAAAAAAAAAAAAAAAB//////////////////////////////8AAAAA////8AAAP/+AAAAAAAAAAAAAAAAAAAH//////////////////////////////wAAAAD////4AAAf/8AAAAAAAAAAAAAAAAAAAf//////////////////////////////gAAAAP////wAAA//8AAAAAAAAAAAAAAAAAAAAf////////////////////////////+AAAAB/////gAAB//8AAAAAAAAAAAAAAAAAAAAf////////////////////////////4AAAAH/////AAAD//4AAAAAAAAAAAAAAAAAAAA/////////////////////////////wAAAA/////+AAAH//AAAAAAAAAAAAAAAAAAAAB/////////////////////////////AAAAP/////8AAAP/4AAAAAAAAAAAAAAAAAAAAH////////////////////////////8AAAD//////4AAA//gAAAAAAAAAAAAAAAAAAAAP////////////////////////////4AAA///////4AAB/8AAAAAAAAAAAAAAAAAAAAAf////////////////////////////gAA////////wAAH/wAAAAAAAAAAAAAAAAAAAAA/////////////////////////////AAf////////wAAf+AAAAAAAAAAAAAAAAAAAAAB/////////////////////////////AP/////////gAB/4AAAAAAAAAAAAAAAAAAAAAD////////////////////////////////////////AAH/gAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////+AA/+AAAAAAAAAAAAAAAAAAAAAAf///////////////////////////////////////+AD/4AAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////8Af/gAAAAAAAAAAAAAAAAAAAAAB////////////////////////////////////////8H/+AAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAA///////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////8A////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////AA///////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA///////////////////4AB///////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////gAAf//////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////8AAAf/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAB///////////////////wAAAP//wP/////////////gAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////AAAAP/8AP///////8D///+AAAAAAAAAAAAAAAAAAAAAAAAD///////////////////4AAAAf/gAf///////AD///4AAAAAAAAAAAAAAAAAAAAAAAD////////////////////gAAAA/4AB///////4AD///gAAAAAAAAAAAAAAAAAAAAAAB////////////////////+AAAAD/AAD///////gAH//+AAAAAAAAAAAAAAAAAAAAAAAP////////////////////wAAAAH8AAH//////8AAP//4AAAAAAAAAAAAAAAAAAAAAAB/////////////////////AAAAAfgAAP//////wAAf//gAAAAAAAAAAAAAAAAAAAAAAP////////////////////4AAAAB+AAA///////AAB//+AAAAAAAAAAAAAAAAAAAAAAD/////////////////////gAAAAHgAAB////AB8AAD//8AAAAAAAAAAAAAAAAAAAAAAf////////////////////+AAAAAYAAAH///wABwAAD//wAAAAAAAAAAAAAAAAAAAAAD/////////////////////4AAAAAAAAAf//+AADAAAH/wAAAAAAAAAAAAAAAAAAAAAAf/////////////////////gAAAAAAAAA///wAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAH//////////////////////AAAAAAAAAD//+AAAAAAAeAAAAAAAAAAAAAAAAAAAAAAA//////////////////////8AAAAAAAAAP//wAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAH//////////////////////4AAAAAAAAA///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////wAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////gAAAAAAAAH//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////+AAAAAAAAAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////4AAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////gAAAAAAAAH//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////////+AAAAAAAAAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////4AAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////wAAAAAAAAP//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////AAAAAAAAA//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////+AAAAEAAAH//4AAAAAAAAAAAAEAAAAAAAAAAAAAAAAf////////////////////////+AAAAYAAAf//wAAAAAAAAAAAAQAAAAAAAAAAAAAAAB//////////////////////////gAADgAAD///AAAAAAAAAAAADAAAAAAAAAAAAAAAAAH/////////////////////////AAAOAAAP//+AAAAAAAAAAAA8AAAAAAAAAAAAAAAAAH////////////////////////8AAB4AAB///8AAAAAAAAAAA/wAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA//wA////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAAD//wP////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAB////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAD////////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAH/////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAH/////////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAA//////////////AAAP///////////4D//////////8AAAAAAAAAAAAAAAAAAAAAAAAH/////////////8AAA///////////+AD//////////wAAAAAAAAAAAAAAAAAAAAAAAA//////////////wAAD///////////wAH//////////AAAAAAAAAAAAAAAAAAAAAAAAH//////////////AAAP//////////8AAP/////////8AAAAAAAAAAAAAAAAAAAAAAAA//////////////8AAA///////////gAAf/////////wAAAAAAAAAAAAAAAAAAAAAAAP//////////////wAAD//////////+AAA//////////AAAAAAAAAAAAAAAAAAAAAAAB///////////////AAAP//////////wAAD/////////8AAAAAAAAAAAAAAAAAAAAAAAH//////////////8AAA///////////AAAH/////////wAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAD//////////8AAAP/////////AAAAAAAAAAAAAAAAAAAAAAAP///////////////AAAP//////////wAAAf////////8AAAAAAAAAAAAAAAAAAAAAAB///////////////8AAA///////////AAAB/////////wAAAAAAAAAAAAAAAAAAAAAAH///////////////wAAD//////////+AAAD/////////AAAAAAAAAAAAAAAAAAAAAAA////////////////AAAP//////////4AAAP////////8AAAAAAAAAAAAAAAAAAAAAAP///////////////8AAA///////////gAAA/////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////+AAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////4AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////wAAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////AAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////8AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////wAAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////gAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////+AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////4AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////wAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////+AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////4AAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////wAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////+AAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////4AAP////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////wAA/////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD////////////AAH/////4H//AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////+AB/////+AH/8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////+Af/////wAP/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////////////+AAf/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////////////wAA/8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////////////+AAD/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////////////gAAH/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////////////8AAAf8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////////////gAAA/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////8AAAD/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////////////gAAAP8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////+AAAA/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////wAAAD/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////+AAAAP+AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////wAAAB/4AAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////AAAAH/wAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////4AAAA//wAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////AAAAD//+AAAAAAAAAAAAAAAAAAAB/////////////////wAAD/////////////////8AAAAf//4AAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////gAAAB///gAAAAAAAAAAAAAAAAAAAf////////////////8AAA/////////////////+AAAAH//+AAAAAAAAAAAAAAAAAAAB/////////////////wAAH/////////////////4AAAA///4AAAAAAAAAAAAAAAAAAAH/////////////////AAAf/////////////////gAAAD///gAAAAAAAAAAAAAAAAAAAf////////////////+AAD/////////////////+AAAAf//+AAAAAAAAAAAAAAAAAAAB/////////////////4AAP/////////////////4AAAD///4AAAAAAAAAAAAAAAAAAAH/////////////////wAB//////////////////wAAAf///gAAAAAAAAAAAAAAAAAAAf/////////////////wAf//////////////////AAAD///+AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////+AAA////4AAAAAAAAAAAAAAAAAAAH//////////////////////////////////////4AAP////AAAAAAAAAAAAAAAAAAAAf//////////////////////////////////////wAD////8AAAAAAAAAAAAAAAAAAAB///////////////////////////////////////wA/////wAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////wP/////AAAAAAAAAAAAAAAAAAAAf/////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf/////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf//////4A/////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////4AAf////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH/////+AAAP////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf/////gAAAP///////////////////////////////////8AAAAAAAAAAAAAAAAAAAB/////4AAAAf///////////////////////////////////wAAAAAAAAAAAAAAAAAAAH/////AAAAB////////////////////////////////////gAAAAAAAAAAAAAAAAAAAfgf//8AAAAD///////////////////////////////////+AAAAAAAAAAAAAAAAAAAB4Af//gAAAAP///////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAA//+AAAAAf///////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAD//4AAAAB///////wAf//////////////////////////4AAAAAAAAAAAAAAAAAAAAAH//AAAAAD//////8AAf///////////////////////////AAAAAAAAAAAAAAAAAAAAAf/8AAAAAP//////gAA///////////////////////////+AEAAAAAAAAAAAAAAAAAAB//gAAAAAf/////+AAD///////////////////////////+AQAAAAAAAAAAAAAAAAAAH/+AAAAAB//////wAAH//////////////////////////wAAAAAAAAAAAAAAAAAAAAAf/4AAAAAH//////AAAf/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAf/gAAAAAf/////8AAA//////////////////////////AAAAAAAAAAAAAAAAAAAAAAAf+AAAAAB//////wAAD/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAf4AAAAAH//////AAAP/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAf/////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAD//////AAAP////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAP/////8AAA/////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAA//////wAAD/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAD//////AAAP////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAP/////8AAA/////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAD//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAP/////8AAA/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAP+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAA/4AAAAAD//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAP/////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAf+AAAAAB//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAH//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAP/wAAAAA//////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAD//AAAAAP//+A//wAAD/+Af/////////////////////gAAAAAAAAAAAAAAAAAAAAAA//+AA//////gA//AAAP/gAf/////////////////////AAAAAAAAAAAAAAAAAAAAAAP//+B//////8AB/8AAA/8AAf////////////////////8AAAAAAAAAAAAAAAAAAAAAB///////////wAA/wAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAP//////////+AAA/AAAAAAAD/////////////////////AAAAAAAAAAAAAAAAAAAAAB///////////4AAA8AAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAAAP///////////gAAAwAAAAAAAf////////////////////gAAAAAAAAAAAAAAAAAAAGD///////////+AAABAAAAAAAB////////////////////+AAAAAAAAAAAAAAAAAAAAf////////////wAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAB/////////////AAAAAAAAAAAAf////////////////////gAAAAAAAAAAAAAAAAAAAH////////////4AAAAAAAAAAAB////////////////////+AAAAAAAAAAAAAAAAAAAAf////////////gAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAAAAf////////////////////wAAAAAAAAAAAAAAAAAAAH////////////wAAAAAAAAAAAB/////////////////////AAAAAAAAAAAAAAAAAAAAeA///////////AAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAABgA//////////4AAAAAAAAAAAA/////////////////////gAAAAAAAAAAAAAAAAAAAEAB//////////gAAAAAAAAAAAD////////////////////+AAAAAAAAAAAAAAAAAAAAQAH/////////8AAAAAAAAAAAAP////////////////////4AAAAAAAAAAAAAAAAAAAAAAP/////////wAAAAAAAAAAAA/////////////////////gAAAAAAAAAAAAAAAAAAAAAAf////////+AAAAAAAAAAAAD////////////////////+AAAAAAAAAAAAAAAAAAAAAAAf////////4AAAAAAAAAAAAP////////////////////8AAAAAAAAAAAAAAAAAAAAAAA/////////AAAAAAAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAAB////////4AAAAAAAAAAAAH/////////////////////gAAAAAAAAAAAAAAAAAAAAAAD////////AAAAAAAAAAAAAf////////////////////8AAAAAAAAAAAAAAAAAAAAAAAH///////8AAAAAAAAAAAAB/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAAAAAAAH////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAf////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAf//////4AAAAAAAAAAAAB/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAH////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAD/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAB//////wAAAAAAAAAAAAP////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAH//////AAAAAAAAAAAAA/////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAAD/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAAAAAP/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAD///////AAAAAAAAAAAAwP////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAQAAAAAAAAP////////////////////gAAAAAAAAAAAAAAAAAAAAAAAA////////gAADAAAAAAAAAf////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD////////gAAcAAAAAAAAB/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAf////////gADwAAAAAAAAD////////////////////8AAAAAAAAAAAAAAAAAAAAAAAB//////////g/AAAAAAAAAP////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAAAAAAAA/////////////////////AAAAAAAAAAAAAAAAAAAAAAAD////////////wAAAAAAAAB////////////////////8AAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAAAAAAH////////////////////wAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAf////////////////////AAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="};var Ft=[["Three-bed room",-.04,7.31,1.19,9.41,-.26,[[-.62,6.96,3.1,10.18]]],["Hallway",.01,.58,0,5.2,-.11,[[-.62,0,.62,6.96]]],["Entrance hall",-.25,-.87,1.82,-1.15,-.12,[[-.62,-2.54,1.86,0]]],["Living room",.57,-2.97,.82,-7.4,-.19,[[-3.98,-6.48,2.68,-2.54],[-.87,-8.16,2.68,-6.48]]],["Computer room",-.977,2.383,-3.86,3.104,-.21,[[-5.15,1.34,-.62,4.79]]],["Mint room",-1.017,5.991,-3.487,7.019,-.21,[[-4.95,4.79,-.62,8.52]]],["Pink bathroom",.93,5.72,2.86,5.76,-.35,[[.62,4.54,3.24,6.96]]],["Utility room",.05,3.56,1.81,3.64,-.28,[[.62,3.04,1.945,4.54]]],["Washroom",.853,1.124,1.82,1.145,-.48,[[.62,.36,2.14,1.86]]],["Drying area",-1.661,9.527,-2.441,8.911,-.17,[[-4.95,8.52,-.62,9.91]]],["Terrace",-3.2,10.45,-2.6,16.5,-.12,[[-4.95,9.91,-1.81,17.98],[-1.81,9.91,-.62,10.18]]],["Storage",-1.42,15.55,2.53,15.54,-.2,[[-1.81,13.36,3.1,17.98]]],["Small WC",1.295,2.19,1.291,2.976,-1.03,[[.62,1.86,2.14,3.04]]],["Dining area",-2.853,-3.607,-2.15,-5.97,-.31,[[-3.98,-6.48,-1.25,-2.54]]],["Computer desk",-3.223,3.126,-4.112,1.664,-.36,null],["Kitchen",-1.02,-.695,-3.58,-.146,-.206,[[-3.98,-2.54,-.62,1.34]]],["Enclosed balcony",-4.573,-1.847,-4.731,.941,-.179,[[-5.37,-2.54,-3.98,1.34]]],["Outer balcony",-4.75,-2.95,-4.8,-8.5,-.16,[[-5.37,-6.48,-3.98,-2.54]]],["Balcony corner",-5,-7.76,-1.75,-6.86,-.14,[[-5.37,-8.16,-.87,-6.48]]],["Refrigerator",-1.799,-.095,-2.139,-2.229,-.226,null],["Sink and cooker",-2.105,-1.172,-2.03,1.31,-.187,null],["Plant terrace",-2.246,11.74,2.24,11.74,-.13,[[-1.81,10.18,3.1,13.36]]]],i_=[0,1,2,18,17,13,3,4,5,6,7,8,9,11,21,10,12,15,16];function Jc(n,e){for(let A of i_)for(let[t,i,s,r]of Ft[A][6])if(n>=t&&n<=s&&e>=i&&e<=r)return A;return 1}var yt=[["Living doors",1.423,-2.54,-.67,0,89,!0],["Living doors",.057,-2.54,.67,0,-89,!1],["Hall door",-.433,0,.87,0,90,!0],["Washbasin",.62,.617,0,.786,-89,!0],["Tiled WC",.892,1.86,.718,0,88,!0],["Utility",.541,3.162,0,.796,157,!0],["Pink bath",.699,5.182,0,.796,-126,!0],["Computer bedroom",-.62,1.752,0,.816,89,!0],["Mint bedroom",-.62,5.352,0,.816,88,!0],["End bedroom",-.468,6.96,.796,0,88,!0],["Drying area access",-1.507,8.52,-.846,0,84,!0],["Terrace access",-1.187,9.91,-.806,0,94,!1],["Storage access",-1.81,16.073,0,-.806,89,!1],["Kitchen balcony",-3.98,-1.977,0,.844,-93,!0],["Outside balcony",-5.118,-2.54,.824,0,-90,!1],["Living balcony",-1.961,-6.48,.864,0,88,!1],["Laundry shutter",-2.353,8.632,.846,0,96,!0]].map(([n,e,A,t,i,s,r])=>({label:n,x:e,y:A,dx:t,dy:i,angle:s*Math.PI/180,init:+r,on:r,t:+r})),s_=Uint8Array.from(atob(Jt.bits),n=>n.charCodeAt(0)),r_=Math.ceil(Jt.w/8),jc=Jt.radius;function o_(n,e){let A=Math.floor((n-Jt.x)/Jt.cell),t=Math.floor((e-Jt.y)/Jt.cell);return A<0||t<0||A>=Jt.w||t>=Jt.h?!1:(s_[t*r_+(A>>3)]>>7-(A&7)&1)===1}function hr(n,e,A,t=n.t){let i=n.angle*t,s=Math.cos(i),r=Math.sin(i),o=s*n.dx-r*n.dy,a=r*n.dx+s*n.dy,c=Math.max(0,Math.min(1,((e-n.x)*o+(A-n.y)*a)/(o*o+a*a)));return[n.x+c*o,n.y+c*a]}function Zu(n,e){if(!o_(n,e))return!1;for(let A of yt){let[t,i]=hr(A,n,e);if((n-t)**2+(e-i)**2<(jc+.019)**2)return!1}return!0}function Qc(n,e,A){let t=Math.ceil(Math.hypot(e,A)/.035);for(let i=0;i<t;i++)Zu(n.x+e/t,n.y)&&(n.x+=e/t),Zu(n.x,n.y+A/t)&&(n.y+=A/t)}var yA=22,Un=22,a_=.44,di=256,el={0:[1.24,8.4,1.45],1:[0,3.5,1.42],2:[.62,-1.27,1.4],3:[.75,-5.1,1.4],4:[-2.9,3.05,1.4],5:[-2.95,6.6,1.4],6:[1.75,5.75,1.4],7:[1.15,3.62,1.4],8:[1.3,1.1,1.4],9:[-1.5,9.25,1.55],10:[-3.2,13.5,1.5],11:[.4,15.6,1.5],12:[1.25,2.4,1.5],13:[-2.3,-4.4,1.4],15:[-2.1,-.6,1.5],16:[-4.65,-.6,1.5],17:[-4.67,-4.5,1.5],18:[-3.2,-7.3,1.5],21:[.6,11.7,1.5]},c_={3:[-3.98,-8.16,2.68,-2.54],13:[-3.98,-6.48,2.68,-2.54],10:[-4.95,9.91,-1.81,17.98],21:[-4.95,10.18,3.1,13.36],18:[-5.37,-8.16,-.87,-6.48]},l_={10:7,17:7,18:7,21:7},Ku={3:[13,0,-1.25,1],13:[3,0,-1.25,-1],21:[10,0,-1.81,1],10:[21,0,-1.81,-1],17:[18,1,-6.48,1],18:[17,1,-6.48,-1]},h_=`
centroid varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
attribute vec2 lightUv;attribute float lightAt;
uniform highp sampler2D cornerLight;
`,u_=`
#include <begin_vertex>
vLightUv=lightUv;
{int at=int(lightAt+.5);vCorner=texelFetch(cornerLight,ivec2(at%4096,at/4096),0).rgb;}
vPlace=(modelMatrix*vec4(transformed,1.)).xyz;
`,$u=`
centroid varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
uniform sampler2D flatLight;uniform sampler2D plan;uniform highp sampler2DArray probes;
uniform vec4 planAt;uniform vec3 probeAt[${yA}],boxLo[${yA}],boxHi[${yA}],probeGain[${yA}],roomMean[${yA}];
uniform vec4 border[${yA}];uniform vec2 lampsOf[${yA}];uniform float exposure;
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
  uv.y+=4.*(${di}.-size);
  return textureLod(probes,vec3(uv/vec2(${3*di}.,${4*di}.),layer),0.).rgb;
}
vec3 probeLook(int room,vec3 dir,float rough){
  vec3 lo=boxLo[room],hi=boxHi[room],p=clamp(vPlace,lo+.02,hi-.02);
  vec3 far=max((lo-p)/dir,(hi-p)/dir);
  dir=p+dir*min(min(far.x,far.y),far.z)-probeAt[room];
  float mip=clamp(roughnessToMip(rough),cubeUV_m0,${Math.log2(di)}.),whole=floor(mip);
  return mix(probeFace(float(room),dir,whole),probeFace(float(room),dir,whole+1.),mip-whole)*probeGain[room];
}
vec3 getIBLIrradiance(const in vec3 normal){return PI*baked*exposure;}
vec3 getIBLRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness){
  if(hereRoom>=${yA})return vec3(0.);
  vec3 dir=normalize(mix(reflect(-viewDir,normal),normal,roughness*roughness));
  dir=inverseTransformDirection(dir,viewMatrix)+vec3(1e-5);
  vec3 seen=probeLook(hereRoom,dir,roughness);
  vec4 b=border[hereRoom];
  if(b.x>=0.){
    float inside=b.w*((b.y>.5?-vPlace.z:vPlace.x)-b.z),share=.5-.5*smoothstep(0.,.9,inside);
    if(share>0.)seen=mix(seen,probeLook(int(b.x+.5),dir,roughness),share);
  }
  return seen*openness;
}
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
  vec3 bent=normalize(cross(cross(bitangent,viewDir),bitangent));
  return getIBLRadiance(viewDir,normalize(mix(bent,normal,pow2(pow2(1.-anisotropy*(1.-roughness))))),roughness);
}
#endif
`,f_=`
vec3 lampShine(vec3 to,float d,float r,vec3 N,vec3 V,float nv,float rough,vec3 f0,float f90){
  float a=max(rough*rough,.0025);
  vec3 R=reflect(-V,N),off=dot(to,R)*R-to,l=normalize(to+off*min(1.,r/max(1e-4,length(off))));
  float nl=dot(N,l);
  if(nl<=0.)return vec3(0.);
  vec3 h=normalize(l+V);
  float wide=min(1.,a+.5*r/d);
  return F_Schlick(f0,f90,saturate(dot(V,h)))*(PI*nl*D_GGX(a,saturate(dot(N,h)))*V_GGX_SmithCorrelated(a,nl,nv)*a*a/(wide*wide));
}
`,d_=`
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
  if(hereRoom<${yA})openness=mix(.12,1.,smoothstep(0.,.6,brightness(baked)/max(1e-6,brightness(roomMean[hereRoom]))));
  #endif
  lightHere=brightness(baked);
  #if GLASS>0
  baked=vec3(0.);
  #endif
}
`,p_=`
#include <lights_fragment_end>
if(hereRoom<${yA}){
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
  // The stored light tells whether the lamps can be seen from here, and how much of it is bounced.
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
`,m_=`
precision highp float;precision highp int;precision highp sampler2D;
in vec3 position;in vec4 dst,org,src;in vec2 kind;
uniform sampler2D weight;uniform vec2 size;
flat out vec4 vOrg,vSrc,vDst;flat out float vGain;
void main(){
  int c=int(kind.x+.5);float w=texelFetch(weight,ivec2(c%1024,c/1024),0).r,top=kind.y/65535.;
  vGain=w*top*top*64.;vOrg=org;vSrc=src;vDst=dst;
  gl_Position=w==0.?vec4(2.,2.,2.,1.):vec4(mix(dst.xy,dst.zw,position.xy)/size*2.-1.,0.,1.);
}`,g_=`
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D store;flat in vec4 vOrg,vSrc,vDst;flat in float vGain;out vec4 color;
void main(){
  vec2 t=clamp((gl_FragCoord.xy-.5-vOrg.xy)/vOrg.zw,0.,1.)*(vSrc.zw-1.);
  ivec2 o=ivec2(vSrc.xy),a=ivec2(t),b=min(a+1,ivec2(vSrc.zw)-1);vec2 f=t-vec2(a);
  vec3 c=mix(mix(texelFetch(store,o+a,0).rgb,texelFetch(store,o+ivec2(b.x,a.y),0).rgb,f.x),
             mix(texelFetch(store,o+ivec2(a.x,b.y),0).rgb,texelFetch(store,o+b,0).rgb,f.x),f.y);
  color=vec4(c*c*vGain,0.);
}`,__=`
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D store;flat in vec4 vOrg,vSrc,vDst;flat in float vGain;out vec4 color;
void main(){
  vec3 c=texelFetch(store,ivec2(int(vSrc.x)+int(gl_FragCoord.x)-int(vDst.x),int(vSrc.y)),0).rgb;
  color=vec4(c*c*vGain,0.);
}`,Ju=n=>{let e=new xA(n);return e.flipY=!1,e.generateMipmaps=!1,e.minFilter=e.magFilter=bA,e.needsUpdate=!0,e},Ln=(n,e=()=>new D)=>Array.from({length:n},e),ju=new ct(-1,1,1,-1,0,2),ua=class{constructor(e,A,t,i,s){this.renderer=e;let r=new DataView(A).getUint32(t,!0),o=this.head=JSON.parse(new TextDecoder().decode(new Uint8Array(A,t+4,r))),a=t+4+r,c=(b,P)=>{let S=new b(A,a,P);return a+=S.byteLength+3&-4,S},l=c(Uint16Array,o.flatRows*14),h=c(Uint16Array,o.cornerRows*7),u=c(Uint8Array,o.plan.w*o.plan.h);this.records=new Map;for(let b=0;b<o.pieces;b++){let[P,S,v,I,V,z,W,$]=c(Uint32Array,8),N=c($?Uint32Array:Uint16Array,W);this.records.set(P*65536+S,{count:v,base:I,sample:N,uv:c(Uint16Array,2*(v+V)),source:c(Uint32Array,V),moves:c(Uint32Array,2*z)})}this.plan=u;let f=new Wt(u,o.plan.w,o.plan.h,mn);f.needsUpdate=!0;let m=(b,P)=>new RA(o.width,b,{type:HA,format:UA,minFilter:P,magFilter:P,depthBuffer:!1,generateMipmaps:!1});this.flat=m(o.flatHeight,aA),this.corner=m(o.cornerHeight,bA);let g=Math.ceil(o.channels.length/1024);this.weights=new Wt(new Float32Array(1024*g),1024,g,mn,nt),this.jobs=[this.job(this.flat,Ju(i),g_,l,14,[["dst",4,0],["org",4,4],["src",4,8],["kind",2,12]]),this.job(this.corner,Ju(s),__,this.widen(h),14,[["dst",4,0],["org",4,4],["src",4,8],["kind",2,12]])];let p=b=>b===13?3:b===Un?1:b;this.lamps=o.lamps.filter(b=>!b.to||b.group===Un).sort((b,P)=>p(b.group)-p(P.group));let d=this.lamps.length,w=Ln(yA,()=>new Ce);for(let b=0;b<yA;b++){let P=b===21?10:p(b),S=this.lamps.findIndex(v=>p(v.group)===P);S>=0&&w[b].set(S,S+this.lamps.filter(v=>p(v.group)===P).length)}let M=b=>new D(b[0],b[2],-b[1]),x=b=>b.to?b.at.map((P,S)=>(P+b.to[S])/2):b.at,E=b=>c_[b]??Ft[b][6]?.[0]??[0,0,1,1],R=Ln(yA);this.uniforms={flatLight:{value:this.flat.texture},cornerLight:{value:this.corner.texture},plan:{value:f},exposure:{value:a_},planAt:{value:new Ie(o.plan.x,o.plan.z,1/o.plan.cell,0)},probes:{value:null},probeGain:{value:Ln(yA,()=>new D(1,1,1))},roomMean:{value:R},probeAt:{value:Ln(yA).map((b,P)=>el[P]?M(el[P]):b)},boxLo:{value:Ln(yA).map((b,P)=>b.set(E(P)[0],0,-E(P)[3]))},boxHi:{value:Ln(yA).map((b,P)=>b.set(E(P)[2],l_[P]??o.tall?.[P]??2.65,-E(P)[1]))},border:{value:Ln(yA,()=>new Ie(-1)).map((b,P)=>Ku[P]?b.set(...Ku[P]):b)},lampsOf:{value:w},lampAt:{value:this.lamps.map(b=>{let P=M(x(b));return new Ie(P.x,P.y,P.z,b.radius)})},lampTone:{value:this.lamps.map(b=>new Ie(0,0,0,b.up??1))},lampAim:{value:this.lamps.map(b=>b.aim?M(b.aim):new D)}},this.spots=(o.spots[0]?.[2]??[]).map(()=>({value:new D})),this.captured=Ln(yA),this.queue=[],this.step=0,this.setupProbes()}widen(e){let A=e.length/7,t=new Uint16Array(A*14);for(let i=0;i<A;i++){let[s,r,o,a,c,l,h]=e.subarray(i*7,i*7+7);t.set([s,r,s+o,r+1,0,0,0,0,a,c,o,1,l,h],i*14)}return t}job(e,A,t,i,s,r){let o=new $s,a=new js(i,s,1);o.setAttribute("position",new tA(new Float32Array([0,0,0,1,0,0,0,1,0,1,1,0]),3)),o.setIndex([0,1,2,2,1,3]);for(let[u,f,m]of r)o.setAttribute(u,new Cn(a,f,m));o.instanceCount=i.length/s;let c=new $i({glslVersion:ss,vertexShader:m_,fragmentShader:t,depthTest:!1,depthWrite:!1,transparent:!0,blending:_o,blendEquation:Gt,blendSrc:er,blendDst:er,side:vA,uniforms:{store:{value:A},weight:{value:this.weights},size:{value:new Ce(e.width,e.height)}}}),l=new Ze(o,c),h=new Ut;return l.frustumCulled=!1,h.add(l),{target:e,scene:h}}attach(e){let A=new Set;e.scene.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial)return;let i=e.parser.associations.get(t),s=this.records.get(i.meshes*65536+i.primitives);if(!s)throw Error("Missing surface lighting for "+t.name);this.geometry(t.geometry,s),A.has(t.material)||(A.add(t.material),this.hook(t.material,null,t.material.name==="window glass"?1:t.material.userData.glass?2:0))}),this.records.clear()}geometry(e,{count:A,base:t,sample:i,uv:s,source:r,moves:o}){if(e.attributes.position.count!==A)throw Error("The light was made for another model");if(r.length){let c=A+r.length,l=new Uint32Array(e.index.array);for(let[h,u]of Object.entries(e.attributes)){let f=u.itemSize,m=new u.array.constructor(c*f);m.set(u.array);for(let g=0;g<r.length;g++)for(let p=0;p<f;p++)m[(A+g)*f+p]=u.array[r[g]*f+p];e.setAttribute(h,new tA(m,f,u.normalized))}for(let h=0;h<o.length;h+=2)l[o[h]]=o[h+1];e.setIndex(new tA(c>65535?l:new Uint16Array(l),1))}e.setAttribute("lightUv",new tA(s.slice(),2,!0));let a=new Float32Array(A+r.length);for(let c=0;c<i.length;c++)a[c]=t+i[c];e.setAttribute("lightAt",new tA(a,1))}hook(e,A,t=0){let i=e.transparent&&e.opacity<.8&&e.roughness<.4&&!t,s=e.userData.extra;(i||t===2)&&(e.premultipliedAlpha=!0);let r=!e.transparent&&e.userData.mark;e.onBeforeCompile=o=>{s?.apply(o),Object.assign(o.uniforms,this.uniforms),A&&(o.uniforms.ownLight=A),r&&(o.uniforms.lampMark=r,o.fragmentShader=`uniform float lampMark;
`+o.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a+=lampMark;`));let a=(A?`#define OWN_LIGHT
`:"")+"#define GLASS "+t+`
#define LAMPS `+Math.max(1,this.lamps.length)+`
`;o.vertexShader=o.vertexShader.replace("#include <common>",A?`varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
#include <common>`:h_+"#include <common>").replace("#include <begin_vertex>",A?`#include <begin_vertex>
vLightUv=vec2(0.);vCorner=vec3(0.);vPlace=(modelMatrix*vec4(transformed,1.)).xyz;`:u_),o.fragmentShader=o.fragmentShader.replace("#include <envmap_physical_pars_fragment>",a+(A?$u.replace("centroid ",""):$u)).replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+f_).replace("#include <lights_physical_fragment>",d_).replace("#include <lights_fragment_end>",p_),t===2&&(o.fragmentShader=o.fragmentShader.replace("#include <premultiplied_alpha_fragment>","gl_FragColor.a=mix(diffuseColor.a,1.,.06+.94*pow(1.-saturate(abs(dot(normal,geometryViewDir))),5.));")),i&&(o.fragmentShader=o.fragmentShader.replace("#include <transmission_fragment>",`totalSpecular/=max(diffuseColor.a,.02);
#include <transmission_fragment>`))},e.customProgramCacheKey=()=>"house light"+(A?" own":"")+" glass"+t+(i?" shiny":"")+(s?" "+s.key:"")+(r?" lamp":""),e.needsUpdate=!0}lampPower(e){return this.head.lamps.reduce((A,t)=>A+(t.group===e?t.power*(.2126*t.color[0]+.7152*t.color[1]+.0722*t.color[2]):0),0)*this.uniforms.exposure.value}update(e,A){let{head:t,uniforms:i,weights:s}=this,r=a=>a<0?1:e[a];t.channels.forEach((a,c)=>{let l=a.sign*r(a.group);for(let[h,u]of a.doors)l*=u?A[h].t:1-A[h].t;s.image.data[c]=l}),s.needsUpdate=!0;for(let{target:a,scene:c}of this.jobs)this.renderer.setRenderTarget(a),this.renderer.render(c,ju);this.renderer.setRenderTarget(null);let o=(a,c)=>{for(let l of c)l.set(0,0,0);for(let[l,h,u]of a){let f=r(l)*(h<0?1:Math.abs(A[h].t-A[h].init));f&&u.forEach((m,g)=>{c[g].x+=f*m[0],c[g].y+=f*m[1],c[g].z+=f*m[2]})}for(let l of c)l.max(x_)};o(t.rooms,i.roomMean.value),o(t.spots,this.spots.map(a=>a.value)),this.lamps.forEach((a,c)=>{let l=a.power*r(a.group),h=i.lampTone.value[c];h.x=a.color[0]*l,h.y=a.color[1]*l,h.z=a.color[2]*l}),this.gains()}gains(){let e=this.uniforms;for(let A=0;A<yA;A++){let t=e.roomMean.value[A],i=this.captured[A];e.probeGain.value[A].set((t.x+1e-4)/(i.x+1e-4),(t.y+1e-4)/(i.y+1e-4),(t.z+1e-4)/(i.z+1e-4)).clampScalar(0,12)}}setupProbes(){let e=this.renderer;this.cube=new Wi(di,{type:HA,generateMipmaps:!1,minFilter:aA,magFilter:aA}),this.eye=new Gi(.04,90,this.cube),this.eye.coordinateSystem=e.coordinateSystem,this.eye.updateCoordinateSystem(),this.blur=new cs(e),this.layers=new Ps(3*di,4*di,yA,{depthBuffer:!1}),Object.assign(this.layers.texture,{type:HA,format:UA,minFilter:aA,magFilter:aA,generateMipmaps:!1}),e.setRenderTarget(this.cube),e.clear(),e.setRenderTarget(null),this.pm=this.blur.fromCubemap(this.cube.texture);let A=new $i({glslVersion:ss,depthTest:!1,depthWrite:!1,uniforms:{img:{value:this.pm.texture}},vertexShader:"in vec3 position;void main(){gl_Position=vec4(position.xy*2.-1.,0.,1.);}",fragmentShader:"precision highp float;uniform highp sampler2D img;out vec4 c;void main(){c=texelFetch(img,ivec2(gl_FragCoord.xy),0);}"}),t=new Ze(new PA().setAttribute("position",new tA(new Float32Array([0,0,0,2,0,0,0,2,0]),3)),A);t.frustumCulled=!1,this.copy=new Ut,this.copy.add(t);for(let i=0;i<yA;i++)e.setRenderTarget(this.layers,i),e.clear();e.setRenderTarget(null),this.uniforms.probes.value=this.layers.texture,this.environment=this.pm.texture}roomAt(e,A){let t=this.head.plan,i=Math.floor((e-t.x)/t.cell),s=Math.floor((A-t.z)/t.cell);return i<0||s<0||i>=t.w||s>=t.h?255:this.plan[s*t.w+i]}stale(e,A=[]){let t=this.uniforms.roomMean.value,i=o=>{let a=t[o],c=this.captured[o];return Math.max(Math.abs(a.x-c.x)/(c.x+.004),Math.abs(a.y-c.y)/(c.y+.004),Math.abs(a.z-c.z)/(c.z+.004))},s=Object.keys(el).map(Number).filter(o=>A.includes(o)||i(o)>.05),r=new D(e.x,e.y,e.z);s.sort((o,a)=>this.uniforms.probeAt.value[o].distanceTo(r)-this.uniforms.probeAt.value[a].distanceTo(r)),this.queue=s,this.step=0}capture(e,A,t){if(!this.queue.length)return!1;let i=this.queue[0],s=this.renderer;return this.eye.position.copy(this.uniforms.probeAt.value[i]),this.eye.updateMatrixWorld(),A(this.eye.position),s.setRenderTarget(this.cube,this.step),s.render(e,this.eye.children[this.step]),s.setRenderTarget(null),t(),++this.step<6?!1:(this.step=0,this.queue.shift(),this.blur.fromCubemap(this.cube.texture,this.pm),s.setRenderTarget(this.layers,i),s.render(this.copy,ju),s.setRenderTarget(null),this.captured[i].copy(this.uniforms.roomMean.value[i]),this.gains(),!0)}},x_=new D;var v_="varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",Al=n=>new LA({depthTest:!1,depthWrite:!1,vertexShader:v_,fragmentShader:n,uniforms:{img:{value:null},wide:{value:null},px:{value:new Ce}}}),fa=class{constructor(){this.first=Al(`varying vec2 at;uniform sampler2D img;uniform vec2 px;
   vec3 lamp(vec2 p){vec4 c=texture2D(img,p);return min(c.rgb,vec3(6.))*max(c.a-3.,0.);}
   void main(){gl_FragColor=vec4(.25*(lamp(at+px*vec2(-1.,-1.))+lamp(at+px*vec2(1.,-1.))+lamp(at+px*vec2(-1.,1.))+lamp(at+px*vec2(1.,1.))),1.);}`),this.down=Al(`varying vec2 at;uniform sampler2D img;uniform vec2 px;
   void main(){vec3 c=4.*texture2D(img,at).rgb;
    for(int i=0;i<4;i++)c+=texture2D(img,at+px*vec2(i<2?-1.:1.,i%2==0?-1.:1.)).rgb;
    gl_FragColor=vec4(c/8.,1.);}`),this.up=Al(`varying vec2 at;uniform sampler2D img,wide;uniform vec2 px;
   void main(){vec3 c=vec3(0.);
    for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)c+=texture2D(wide,at+px*vec2(x,y)).rgb*float((2-abs(x))*(2-abs(y)));
    gl_FragColor=vec4(texture2D(img,at).rgb+c/16.,1.);}`),this.quad=new Ze(new FA(2,2),this.first),this.quad.frustumCulled=!1,this.scene=new Ut,this.scene.add(this.quad),this.eye=new ct(-1,1,1,-1,0,2),this.small=[],this.sum=[]}resize(e,A){for(let i of[...this.small,...this.sum])i.dispose();this.small=[],this.sum=[];let t=(i,s)=>new RA(i,s,{type:HA,format:UA,depthBuffer:!1,generateMipmaps:!1});for(;A>20;)e=Math.max(1,e>>1),A=Math.max(1,A>>1),this.small.push(t(e,A)),this.sum.push(t(e,A));this.sum.pop()?.dispose()}get texture(){return(this.sum[0]??this.small[0]).texture}draw(e,A,t,i,s,r=null){this.quad.material=A,A.uniforms.img.value=i,A.uniforms.wide.value=r,A.uniforms.px.value.set(1/s.width,1/s.height),e.setRenderTarget(t),e.render(this.scene,this.eye)}render(e,A){let{small:t,sum:i}=this;this.draw(e,this.first,t[0],A.texture,A);for(let s=1;s<t.length;s++)this.draw(e,this.down,t[s],t[s-1].texture,t[s-1]);for(let s=i.length-1;s>=0;s--){let r=i[s+1]??t[s+1];this.draw(e,this.up,i[s],t[s].texture,r,r.texture)}e.setRenderTarget(null)}};var Bn={about:"Picture finishing measured from the video of the real house: brightness curve over log2(light) from -13 to 6, white balance and colour strength. Used by walk.mjs and the Godot build.",from:-13,to:6,white:[1,1,1],colour:1.15,curve:[0,1e-5,2e-5,5e-5,9e-5,14e-5,21e-5,28e-5,36e-5,46e-5,56e-5,68e-5,8e-4,94e-5,.00108,.00123,.00139,.00157,.00175,.00193,.00213,.00234,.00255,.00277,.003,.00329,.00371,.00422,.00484,.00554,.00631,.00716,.00805,.009,.00998,.01098,.012,.01305,.01414,.01531,.01655,.01787,.0193,.02084,.0225,.0243,.02624,.02834,.03061,.03307,.03587,.03951,.04393,.04902,.05465,.06071,.06725,.07506,.084,.0937,.10383,.11404,.12456,.1356,.14717,.15931,.17204,.18543,.19949,.21415,.22936,.24505,.26117,.27765,.29457,.3124,.33096,.34996,.36917,.38884,.40894,.42928,.44978,.47057,.49161,.5129,.53443,.55615,.578,.60018,.62264,.64496,.66671,.68806,.70893,.72877,.74768,.76582,.78284,.79871,.81387,.8277,.83963,.85059,.86096,.87072,.87983,.8883,.89607,.90315,.90963,.91587,.92186,.92757,.933,.9381,.94286,.94725,.95125,.95484,.958,.96088,.96365,.96632,.96888,.97132,.97365,.97586,.97795,.97992,.98176,.98347,.98505,.9865,.98781,.98898,.99,.99095,.99189,.99281,.99371,.99457,.9954,.99618,.9969,.99757,.99818,.9987,.99915,.99951,.99978,.99994,1]};var Qu=[{room:13,label:"Dining area",at:[-.357,-2.6,1.475],face:[0,-1]},{room:3,label:"Living room",at:[-.267,-2.6,1.475],face:[0,-1]},{room:2,label:"Entrance hall",at:[-.3,-2.472,1.24],face:[0,1]},{room:1,label:"Hallway",at:[.558,.3,1.15],face:[-1,0]},{room:1,label:"Hallway",at:[.56,6.246,1.12],face:[-1,0]},{room:15,label:"Kitchen",at:[-.697,.55,1.18],face:[-1,0]},{room:16,label:"Enclosed balcony",at:[-4.04,-2.2,1.18],face:[-1,0]},{room:4,label:"Computer room",at:[-.687,2.868,1.153],face:[-1,0]},{room:5,label:"Mint room",at:[-.695,5.093,1.08],face:[-1,0]},{room:0,label:"Three-bed room",at:[-.558,7.55,1.16],face:[1,0]},{room:8,label:"Washroom",at:[.688,1.62,1.16],face:[1,0]},{room:12,label:"Small WC",at:[.688,2.18,1.16],face:[1,0]},{room:12,label:"Small WC",at:[.558,2.774,1.12],face:[-1,0]},{room:7,label:"Utility room",at:[1.05,3.1,1.18],face:[0,1]},{room:7,label:"Utility room",at:[.56,4.35,1.15],face:[-1,0]},{room:6,label:"Pink bathroom",at:[.68,4.82,1.16],face:[1,0]},{room:6,label:"Pink bathroom",at:[.56,4.72,1.14],face:[-1,0]},{room:9,label:"Drying area",at:[-.68,8.95,1.16],face:[-1,0]},{room:10,label:"Terrace",at:[-.82,10.045,1.44],face:[0,1]},{room:11,label:"Storage",at:[-1.74,16.45,1.18],face:[1,0]}];function da(n,e=!1){let A=n[0].index!==null,t=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,a=new PA,c=0;for(let l=0;l<n.length;++l){let h=n[l],u=0;if(A!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!t.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),u++}if(u!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(e){let f;if(A)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,f,l),c+=f}}if(A){let l=0,h=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+l);l+=n[u].attributes.position.count}a.setIndex(h)}for(let l in s){let h=ef(s[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;a.setAttribute(l,h)}for(let l in r){let h=r[l][0].length;if(h===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[l]=[];for(let u=0;u<h;++u){let f=[];for(let g=0;g<r[l].length;++g)f.push(r[l][g][u]);let m=ef(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;a.morphAttributes[l].push(m)}}return a}function ef(n){let e,A,t,i=-1,s=0;for(let c=0;c<n.length;++c){let l=n[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(A===void 0&&(A=l.itemSize),A!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=l.normalized),t!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*A}let r=new e(s),o=new tA(r,A,t),a=0;for(let c=0;c<n.length;++c){let l=n[c];if(l.isInterleavedBufferAttribute){let h=a/A;for(let u=0,f=l.count;u<f;u++)for(let m=0;m<A;m++){let g=l.getComponent(u,m);o.setComponent(u+h,m,g)}}else r.set(l.array,a);a+=l.count*A}return i!==void 0&&(o.gpuType=i),o}function tl(n,e){if(e===Tc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===is||e===or){let A=n.getIndex();if(A===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),A=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let t=A.count-2,i=[];if(e===is)for(let r=1;r<=t;r++)i.push(A.getX(0)),i.push(A.getX(r)),i.push(A.getX(r+1));else for(let r=0;r<t;r++)r%2===0?(i.push(A.getX(r)),i.push(A.getX(r+1)),i.push(A.getX(r+2))):(i.push(A.getX(r+2)),i.push(A.getX(r+1)),i.push(A.getX(r)));i.length/3!==t&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var _n=class n extends Ze{constructor(e,A={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new _A;let t=this,i=A.color!==void 0?new ye(A.color):new ye(8355711),s=A.textureWidth||512,r=A.textureHeight||512,o=A.clipBias||0,a=A.shader||n.ReflectorShader,c=A.multisample!==void 0?A.multisample:4,l=new _t,h=new D,u=new D,f=new D,m=new De,g=new D(0,0,-1),p=new Ie,d=new D,w=new D,M=new Ie,x=new De,E=this.camera,R=new RA(s,r,{samples:c,type:HA}),b=new LA({name:a.name!==void 0?a.name:"unspecified",uniforms:ra.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});b.uniforms.tDiffuse.value=R.texture,b.uniforms.color.value=i,b.uniforms.textureMatrix.value=x,this.material=b,this.onBeforeRender=function(P,S,v){if(u.setFromMatrixPosition(t.matrixWorld),f.setFromMatrixPosition(v.matrixWorld),m.extractRotation(t.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),d.subVectors(u,f),d.dot(h)>0===!0&&this.forceUpdate===!1)return;d.reflect(h).negate(),d.add(u),m.extractRotation(v.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(f),w.subVectors(u,g),w.reflect(h).negate(),w.add(u),E.position.copy(d),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(h),E.lookAt(w),E.far=v.far,E.updateMatrixWorld(),E.projectionMatrix.copy(v.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(E.projectionMatrix),x.multiply(E.matrixWorldInverse),x.multiply(t.matrixWorld),l.setFromNormalAndCoplanarPoint(h,u),l.applyMatrix4(E.matrixWorldInverse),p.set(l.normal.x,l.normal.y,l.normal.z,l.constant);let V=E.projectionMatrix;M.x=(Math.sign(p.x)+V.elements[8])/V.elements[0],M.y=(Math.sign(p.y)+V.elements[9])/V.elements[5],M.z=-1,M.w=(1+V.elements[10])/V.elements[14],p.multiplyScalar(2/p.dot(M)),V.elements[2]=p.x,V.elements[6]=p.y,V.elements[10]=p.z+1-o,V.elements[14]=p.w,t.visible=!1;let z=P.getRenderTarget(),W=P.xr.enabled,$=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(R),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(S,E),P.xr.enabled=W,P.shadowMap.autoUpdate=$,P.setRenderTarget(z);let N=v.viewport;N!==void 0&&P.state.viewport(N),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),t.material.dispose()}}};_n.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var pa=class extends Zt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(A){return new cl(A)}),this.register(function(A){return new ll(A)}),this.register(function(A){return new xl(A)}),this.register(function(A){return new vl(A)}),this.register(function(A){return new yl(A)}),this.register(function(A){return new ul(A)}),this.register(function(A){return new fl(A)}),this.register(function(A){return new dl(A)}),this.register(function(A){return new pl(A)}),this.register(function(A){return new al(A)}),this.register(function(A){return new ml(A)}),this.register(function(A){return new hl(A)}),this.register(function(A){return new _l(A)}),this.register(function(A){return new gl(A)}),this.register(function(A){return new rl(A)}),this.register(function(A){return new Ml(A)}),this.register(function(A){return new Sl(A)})}load(e,A,t,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=dn.extractUrlBase(e);r=dn.resolveURL(c,this.path)}else r=dn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},a=new Ji(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{s.parse(c,r,function(l){A(l),s.manager.itemEnd(e)},o)}catch(l){o(l)}},t,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,A,t,i){let s,r={},o={},a=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===rf){try{r[He.KHR_BINARY_GLTF]=new wl(e)}catch(h){i&&i(h);return}s=JSON.parse(r[He.KHR_BINARY_GLTF].content)}else s=JSON.parse(a.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Dl(s,{path:A||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let h=this.pluginCallbacks[l](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let l=0;l<s.extensionsUsed.length;++l){let h=s.extensionsUsed[l],u=s.extensionsRequired||[];switch(h){case He.KHR_MATERIALS_UNLIT:r[h]=new ol;break;case He.KHR_DRACO_MESH_COMPRESSION:r[h]=new bl(s,this.dracoLoader);break;case He.KHR_TEXTURE_TRANSFORM:r[h]=new Tl;break;case He.KHR_MESH_QUANTIZATION:r[h]=new El;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(t,i)}parseAsync(e,A){let t=this;return new Promise(function(i,s){t.parse(e,A,i,s)})}};function S_(){let n={};return{get:function(e){return n[e]},add:function(e,A){n[e]=A},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var He={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},rl=class{constructor(e){this.parser=e,this.name=He.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,A=this.parser.json.nodes||[];for(let t=0,i=A.length;t<i;t++){let s=A[t];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let A=this.parser,t="light:"+e,i=A.cache.get(t);if(i)return i;let s=A.json,a=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,l=new ye(16777215);a.color!==void 0&&l.setRGB(a.color[0],a.color[1],a.color[2],NA);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new Ks(l),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zs(l),c.distance=h;break;case"spot":c=new si(l),c.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),xn(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=A.createUniqueName(a.name||"light_"+e),i=Promise.resolve(c),A.cache.add(t,i),i}getDependency(e,A){if(e==="light")return this._loadLight(A)}createNodeAttachment(e){let A=this,t=this.parser,s=t.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(a){return t._getNodeRef(A.cache,o,a)})}},ol=class{constructor(){this.name=He.KHR_MATERIALS_UNLIT}getMaterialType(){return et}extendParams(e,A,t){let i=[];e.color=new ye(1,1,1),e.opacity=1;let s=A.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],NA),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(t.assignTexture(e,"map",s.baseColorTexture,gA))}return Promise.all(i)}},al=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(A.emissiveIntensity=s),Promise.resolve()}},cl=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:XA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(A.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(t.assignTexture(A,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(A.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(t.assignTexture(A,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(t.assignTexture(A,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let o=r.clearcoatNormalTexture.scale;A.clearcoatNormalScale=new Ce(o,o)}return Promise.all(s)}},ll=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:XA}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return A.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},hl=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:XA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(A.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(t.assignTexture(A,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(A.iridescenceIOR=r.iridescenceIor),A.iridescenceThicknessRange===void 0&&(A.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(A.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(A.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(t.assignTexture(A,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}},ul=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:XA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];A.sheenColor=new ye(0,0,0),A.sheenRoughness=0,A.sheen=1;let r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){let o=r.sheenColorFactor;A.sheenColor.setRGB(o[0],o[1],o[2],NA)}return r.sheenRoughnessFactor!==void 0&&(A.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(t.assignTexture(A,"sheenColorMap",r.sheenColorTexture,gA)),r.sheenRoughnessTexture!==void 0&&s.push(t.assignTexture(A,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}},fl=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:XA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(A.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(t.assignTexture(A,"transmissionMap",r.transmissionTexture)),Promise.all(s)}},dl=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:XA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];A.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(t.assignTexture(A,"thicknessMap",r.thicknessTexture)),A.attenuationDistance=r.attenuationDistance||1/0;let o=r.attenuationColor||[1,1,1];return A.attenuationColor=new ye().setRGB(o[0],o[1],o[2],NA),Promise.all(s)}},pl=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:XA}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return A.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},ml=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:XA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];A.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(t.assignTexture(A,"specularIntensityMap",r.specularTexture));let o=r.specularColorFactor||[1,1,1];return A.specularColor=new ye().setRGB(o[0],o[1],o[2],NA),r.specularColorTexture!==void 0&&s.push(t.assignTexture(A,"specularColorMap",r.specularColorTexture,gA)),Promise.all(s)}},gl=class{constructor(e){this.parser=e,this.name=He.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:XA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return A.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(t.assignTexture(A,"bumpMap",r.bumpTexture)),Promise.all(s)}},_l=class{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:XA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(A.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(A.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(t.assignTexture(A,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}},xl=class{constructor(e){this.parser=e,this.name=He.KHR_TEXTURE_BASISU}loadTexture(e){let A=this.parser,t=A.json,i=t.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=A.options.ktx2Loader;if(!r){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return A.loadTextureImage(e,s.source,r)}},vl=class{constructor(e){this.parser=e,this.name=He.EXT_TEXTURE_WEBP}loadTexture(e){let A=this.name,t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[A])return null;let r=s.extensions[A],o=i.images[r.source],a=t.textureLoader;if(o.uri){let c=t.options.manager.getHandler(o.uri);c!==null&&(a=c)}return t.loadTextureImage(e,r.source,a)}},yl=class{constructor(e){this.parser=e,this.name=He.EXT_TEXTURE_AVIF}loadTexture(e){let A=this.name,t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[A])return null;let r=s.extensions[A],o=i.images[r.source],a=t.textureLoader;if(o.uri){let c=t.options.manager.getHandler(o.uri);c!==null&&(a=c)}return t.loadTextureImage(e,r.source,a)}},Ml=class{constructor(e){this.name=He.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let A=this.parser.json,t=A.bufferViews[e];if(t.extensions&&t.extensions[this.name]){let i=t.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(A.extensionsRequired&&A.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let a=i.byteOffset||0,c=i.byteLength||0,l=i.count,h=i.byteStride,u=new Uint8Array(o,a,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(l,h,u,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(l*h);return r.decodeGltfBuffer(new Uint8Array(f),l,h,u,i.mode,i.filter),f})})}else return null}},Sl=class{constructor(e){this.name=He.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let A=this.parser.json,t=A.nodes[e];if(!t.extensions||!t.extensions[this.name]||t.mesh===void 0)return null;let i=A.meshes[t.mesh];for(let c of i.primitives)if(c.mode!==Mt.TRIANGLES&&c.mode!==Mt.TRIANGLE_STRIP&&c.mode!==Mt.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=t.extensions[this.name].attributes,o=[],a={};for(let c in r)o.push(this.parser.getDependency("accessor",r[c]).then(l=>(a[c]=l,a[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let l=c.pop(),h=l.isGroup?l.children:[l],u=c[0].count,f=[];for(let m of h){let g=new De,p=new D,d=new xt,w=new D(1,1,1),M=new Os(m.geometry,m.material,u);for(let x=0;x<u;x++)a.TRANSLATION&&p.fromBufferAttribute(a.TRANSLATION,x),a.ROTATION&&d.fromBufferAttribute(a.ROTATION,x),a.SCALE&&w.fromBufferAttribute(a.SCALE,x),M.setMatrixAt(x,g.compose(p,d,w));for(let x in a)if(x==="_COLOR_0"){let E=a[x];M.instanceColor=new Dn(E.array,E.itemSize,E.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,a[x]);cA.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return l.isGroup?(l.clear(),l.add(...f),l):f[0]}))}},rf="glTF",ur=12,Af={JSON:1313821514,BIN:5130562},wl=class{constructor(e){this.name=He.KHR_BINARY_GLTF,this.content=null,this.body=null;let A=new DataView(e,0,ur),t=new TextDecoder;if(this.header={magic:t.decode(new Uint8Array(e.slice(0,4))),version:A.getUint32(4,!0),length:A.getUint32(8,!0)},this.header.magic!==rf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ur,s=new DataView(e,ur),r=0;for(;r<i;){let o=s.getUint32(r,!0);r+=4;let a=s.getUint32(r,!0);if(r+=4,a===Af.JSON){let c=new Uint8Array(e,ur+r,o);this.content=t.decode(c)}else if(a===Af.BIN){let c=ur+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bl=class{constructor(e,A){if(!A)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=He.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=A,this.dracoLoader.preload()}decodePrimitive(e,A){let t=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},a={},c={};for(let l in r){let h=Pl[l]||l.toLowerCase();o[h]=r[l]}for(let l in e.attributes){let h=Pl[l]||l.toLowerCase();if(r[l]!==void 0){let u=t.accessors[e.attributes[l]],f=hs[u.componentType];c[h]=f.name,a[h]=u.normalized===!0}}return A.getDependency("bufferView",s).then(function(l){return new Promise(function(h,u){i.decodeDracoFile(l,function(f){for(let m in f.attributes){let g=f.attributes[m],p=a[m];p!==void 0&&(g.normalized=p)}h(f)},o,c,NA,u)})})}},Tl=class{constructor(){this.name=He.KHR_TEXTURE_TRANSFORM}extendTexture(e,A){return(A.texCoord===void 0||A.texCoord===e.channel)&&A.offset===void 0&&A.rotation===void 0&&A.scale===void 0||(e=e.clone(),A.texCoord!==void 0&&(e.channel=A.texCoord),A.offset!==void 0&&e.offset.fromArray(A.offset),A.rotation!==void 0&&(e.rotation=A.rotation),A.scale!==void 0&&e.repeat.fromArray(A.scale),e.needsUpdate=!0),e}},El=class{constructor(){this.name=He.KHR_MESH_QUANTIZATION}},ma=class extends hn{constructor(e,A,t,i){super(e,A,t,i)}copySampleValue_(e){let A=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)A[r]=t[s+r];return A}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=o*2,c=o*3,l=i-A,h=(t-A)/l,u=h*h,f=u*h,m=e*c,g=m-c,p=-2*f+3*u,d=f-u,w=1-p,M=d-u+h;for(let x=0;x!==o;x++){let E=r[g+x+o],R=r[g+x+a]*l,b=r[m+x+o],P=r[m+x]*l;s[x]=w*E+M*R+p*b+d*P}return s}},w_=new xt,Rl=class extends ma{interpolate_(e,A,t,i){let s=super.interpolate_(e,A,t,i);return w_.fromArray(s).normalize().toArray(s),s}},Mt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},hs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tf={9728:bA,9729:aA,9984:Eo,9985:es,9986:ai,9987:Nt},nf={33071:kt,33648:Oi,10497:Pn},nl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Nn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},b_={CUBICSPLINE:void 0,LINEAR:Qn,STEP:jn},il={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function T_(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:It})),n.DefaultMaterial}function pi(n,e,A){for(let t in A.extensions)n[t]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[t]=A.extensions[t])}function xn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function E_(n,e,A){let t=!1,i=!1,s=!1;for(let c=0,l=e.length;c<l;c++){let h=e[c];if(h.POSITION!==void 0&&(t=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),t&&i&&s)break}if(!t&&!i&&!s)return Promise.resolve(n);let r=[],o=[],a=[];for(let c=0,l=e.length;c<l;c++){let h=e[c];if(t){let u=h.POSITION!==void 0?A.getDependency("accessor",h.POSITION):n.attributes.position;r.push(u)}if(i){let u=h.NORMAL!==void 0?A.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(u)}if(s){let u=h.COLOR_0!==void 0?A.getDependency("accessor",h.COLOR_0):n.attributes.color;a.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a)]).then(function(c){let l=c[0],h=c[1],u=c[2];return t&&(n.morphAttributes.position=l),i&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function R_(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let A=0,t=e.weights.length;A<t;A++)n.morphTargetInfluences[A]=e.weights[A];if(e.extras&&Array.isArray(e.extras.targetNames)){let A=e.extras.targetNames;if(n.morphTargetInfluences.length===A.length){n.morphTargetDictionary={};for(let t=0,i=A.length;t<i;t++)n.morphTargetDictionary[A[t]]=t}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function P_(n){let e,A=n.extensions&&n.extensions[He.KHR_DRACO_MESH_COMPRESSION];if(A?e="draco:"+A.bufferView+":"+A.indices+":"+sl(A.attributes):e=n.indices+":"+sl(n.attributes)+":"+n.mode,n.targets!==void 0)for(let t=0,i=n.targets.length;t<i;t++)e+=":"+sl(n.targets[t]);return e}function sl(n){let e="",A=Object.keys(n).sort();for(let t=0,i=A.length;t<i;t++)e+=A[t]+":"+n[A[t]]+";";return e}function Cl(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function C_(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var D_=new De,Dl=class{constructor(e={},A={}){this.json=e,this.extensions={},this.plugins={},this.options=A,this.cache=new S_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let t=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){let o=navigator.userAgent;t=/^((?!chrome|android).)*safari/i.test(o)===!0;let a=o.match(/Version\/(\d+)/);i=t&&a?parseInt(a[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||t&&i<17||s&&r<98?this.textureLoader=new qs(this.options.manager):this.textureLoader=new Js(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ji(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,A){let t=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([t.getDependencies("scene"),t.getDependencies("animation"),t.getDependencies("camera")])}).then(function(r){let o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:t,userData:{}};return pi(s,o,i),xn(o,i),Promise.all(t._invokeAll(function(a){return a.afterRoot&&a.afterRoot(o)})).then(function(){for(let a of o.scenes)a.updateMatrixWorld();e(o)})}).catch(A)}_markDefs(){let e=this.json.nodes||[],A=this.json.skins||[],t=this.json.meshes||[];for(let i=0,s=A.length;i<s;i++){let r=A[i].joints;for(let o=0,a=r.length;o<a;o++)e[r[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(t[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,A){A!==void 0&&(e.refs[A]===void 0&&(e.refs[A]=e.uses[A]=0),e.refs[A]++)}_getNodeRef(e,A,t){if(e.refs[A]<=1)return t;let i=t.clone(),s=(r,o)=>{let a=this.associations.get(r);a!=null&&this.associations.set(o,a);for(let[c,l]of r.children.entries())s(l,o.children[c])};return s(t,i),i.name+="_instance_"+e.uses[A]++,i}_invokeOne(e){let A=Object.values(this.plugins);A.push(this);for(let t=0;t<A.length;t++){let i=e(A[t]);if(i)return i}return null}_invokeAll(e){let A=Object.values(this.plugins);A.unshift(this);let t=[];for(let i=0;i<A.length;i++){let s=e(A[i]);s&&t.push(s)}return t}getDependency(e,A){let t=e+":"+A,i=this.cache.get(t);if(!i){switch(e){case"scene":i=this.loadScene(A);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(A)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(A)});break;case"accessor":i=this.loadAccessor(A);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(A)});break;case"buffer":i=this.loadBuffer(A);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(A)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(A)});break;case"skin":i=this.loadSkin(A);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(A)});break;case"camera":i=this.loadCamera(A);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,A)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(t,i)}return i}getDependencies(e){let A=this.cache.get(e);if(!A){let t=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];A=Promise.all(i.map(function(s,r){return t.getDependency(e,r)})),this.cache.add(e,A)}return A}loadBuffer(e){let A=this.json.buffers[e],t=this.fileLoader;if(A.type&&A.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+A.type+" buffer type is not supported.");if(A.uri===void 0&&e===0)return Promise.resolve(this.extensions[He.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){t.load(dn.resolveURL(A.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+A.uri+'".'))})})}loadBufferView(e){let A=this.json.bufferViews[e];return this.getDependency("buffer",A.buffer).then(function(t){let i=A.byteLength||0,s=A.byteOffset||0;return t.slice(s,s+i)})}loadAccessor(e){let A=this,t=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=nl[i.type],o=hs[i.componentType],a=i.normalized===!0,c=new o(i.count*r);return Promise.resolve(new tA(c,r,a))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],a=nl[i.type],c=hs[i.componentType],l=c.BYTES_PER_ELEMENT,h=l*a,u=i.byteOffset||0,f=i.bufferView!==void 0?t.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,g,p;if(f&&f!==h){let d=Math.floor(u/f),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,M=A.cache.get(w);M||(g=new c(o,d*f,i.count*f/l),M=new ti(g,f/l),A.cache.add(w,M)),p=new Cn(M,a,u%f/l,m)}else o===null?g=new c(i.count*a):g=new c(o,u,i.count*a),p=new tA(g,a,m);if(i.sparse!==void 0){let d=nl.SCALAR,w=hs[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,E=new w(r[1],M,i.sparse.count*d),R=new c(r[2],x,i.sparse.count*a);o!==null&&(p=new tA(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let b=0,P=E.length;b<P;b++){let S=E[b];if(p.setX(S,R[b*a]),a>=2&&p.setY(S,R[b*a+1]),a>=3&&p.setZ(S,R[b*a+2]),a>=4&&p.setW(S,R[b*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let A=this.json,t=this.options,s=A.textures[e].source,r=A.images[s],o=this.textureLoader;if(r.uri){let a=t.manager.getHandler(r.uri);a!==null&&(o=a)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,A,t){let i=this,s=this.json,r=s.textures[e],o=s.images[A],a=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(A,t).then(function(l){l.flipY=!1,l.name=r.name||o.name||"",l.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(l.name=o.uri);let u=(s.samplers||{})[r.sampler]||{};return l.magFilter=tf[u.magFilter]||aA,l.minFilter=tf[u.minFilter]||Nt,l.wrapS=nf[u.wrapS]||Pn,l.wrapT=nf[u.wrapT]||Pn,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==bA&&l.minFilter!==aA,i.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,A){let t=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let r=i.images[e],o=self.URL||self.webkitURL,a=r.uri||"",c=!1;if(r.bufferView!==void 0)a=t.getDependency("bufferView",r.bufferView).then(function(h){c=!0;let u=new Blob([h],{type:r.mimeType});return a=o.createObjectURL(u),a});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let l=Promise.resolve(a).then(function(h){return new Promise(function(u,f){let m=u;A.isImageBitmapLoader===!0&&(m=function(g){let p=new xA(g);p.needsUpdate=!0,u(p)}),A.load(dn.resolveURL(h,s.path),m,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(a),xn(h,r),h.userData.mimeType=r.mimeType||C_(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),h});return this.sourceCache[e]=l,l}assignTexture(e,A,t,i){let s=this;return this.getDependency("texture",t.index).then(function(r){if(!r)return null;if(t.texCoord!==void 0&&t.texCoord>0&&(r=r.clone(),r.channel=t.texCoord),s.extensions[He.KHR_TEXTURE_TRANSFORM]){let o=t.extensions!==void 0?t.extensions[He.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let a=s.associations.get(r);r=s.extensions[He.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,a)}}return i!==void 0&&(r.colorSpace=i),e[A]=r,r})}assignFinalMaterial(e){let A=e.geometry,t=e.material,i=A.attributes.tangent===void 0,s=A.attributes.color!==void 0,r=A.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+t.uuid,a=this.cache.get(o);a||(a=new Ki,QA.prototype.copy.call(a,t),a.color.copy(t.color),a.map=t.map,a.sizeAttenuation=!1,this.cache.add(o,a)),t=a}else if(e.isLine){let o="LineBasicMaterial:"+t.uuid,a=this.cache.get(o);a||(a=new Zi,QA.prototype.copy.call(a,t),a.color.copy(t.color),a.map=t.map,this.cache.add(o,a)),t=a}if(i||s||r){let o="ClonedMaterial:"+t.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let a=this.cache.get(o);a||(a=t.clone(),s&&(a.vertexColors=!0),r&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(o,a),this.associations.set(a,this.associations.get(t))),t=a}e.material=t}getMaterialType(){return At}loadMaterial(e){let A=this,t=this.json,i=this.extensions,s=t.materials[e],r,o={},a=s.extensions||{},c=[];if(a[He.KHR_MATERIALS_UNLIT]){let h=i[He.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(o,s,A))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],NA),o.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(A.assignTexture(o,"map",h.baseColorTexture,gA)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(A.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(A.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=vA);let l=s.alphaMode||il.OPAQUE;if(l===il.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===il.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==et&&(c.push(A.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ce(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==et&&(c.push(A.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==et){let h=s.emissiveFactor;o.emissive=new ye().setRGB(h[0],h[1],h[2],NA)}return s.emissiveTexture!==void 0&&r!==et&&c.push(A.assignTexture(o,"emissiveMap",s.emissiveTexture,gA)),Promise.all(c).then(function(){let h=new r(o);return s.name&&(h.name=s.name),xn(h,s),A.associations.set(h,{materials:e}),s.extensions&&pi(i,h,s),h})}createUniqueName(e){let A=iA.sanitizeNodeName(e||"");return A in this.nodeNamesUsed?A+"_"+ ++this.nodeNamesUsed[A]:(this.nodeNamesUsed[A]=0,A)}loadGeometries(e){let A=this,t=this.extensions,i=this.primitiveCache;function s(o){return t[He.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,A).then(function(a){return sf(a,o,A)})}let r=[];for(let o=0,a=e.length;o<a;o++){let c=e[o],l=P_(c),h=i[l];if(h)r.push(h.promise);else{let u;c.extensions&&c.extensions[He.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=sf(new PA,c,A),i[l]={primitive:c,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){let A=this,t=this.json,i=this.extensions,s=t.meshes[e],r=s.primitives,o=[];for(let a=0,c=r.length;a<c;a++){let l=r[a].material===void 0?T_(this.cache):this.getDependency("material",r[a].material);o.push(l)}return o.push(A.loadGeometries(r)),Promise.all(o).then(function(a){let c=a.slice(0,a.length-1),l=a[a.length-1],h=[];for(let f=0,m=l.length;f<m;f++){let g=l[f],p=r[f],d,w=c[f];if(p.mode===Mt.TRIANGLES||p.mode===Mt.TRIANGLE_STRIP||p.mode===Mt.TRIANGLE_FAN||p.mode===void 0)d=s.isSkinnedMesh===!0?new Ns(g,w):new Ze(g,w),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),p.mode===Mt.TRIANGLE_STRIP?d.geometry=tl(d.geometry,or):p.mode===Mt.TRIANGLE_FAN&&(d.geometry=tl(d.geometry,is));else if(p.mode===Mt.LINES)d=new Hs(g,w);else if(p.mode===Mt.LINE_STRIP)d=new ni(g,w);else if(p.mode===Mt.LINE_LOOP)d=new zs(g,w);else if(p.mode===Mt.POINTS)d=new ks(g,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&R_(d,s),d.name=A.createUniqueName(s.name||"mesh_"+e),xn(d,s),p.extensions&&pi(i,d,p),A.assignFinalMaterial(d),h.push(d)}for(let f=0,m=h.length;f<m;f++)A.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&pi(i,h[0],s),h[0];let u=new JA;s.extensions&&pi(i,u,s),A.associations.set(u,{meshes:e});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}loadCamera(e){let A,t=this.json.cameras[e],i=t[t.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return t.type==="perspective"?A=new _A(ar.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):t.type==="orthographic"&&(A=new ct(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),t.name&&(A.name=this.createUniqueName(t.name)),xn(A,t),Promise.resolve(A)}loadSkin(e){let A=this.json.skins[e],t=[];for(let i=0,s=A.joints.length;i<s;i++)t.push(this._loadNodeShallow(A.joints[i]));return A.inverseBindMatrices!==void 0?t.push(this.getDependency("accessor",A.inverseBindMatrices)):t.push(null),Promise.all(t).then(function(i){let s=i.pop(),r=i,o=[],a=[];for(let c=0,l=r.length;c<l;c++){let h=r[c];if(h){o.push(h);let u=new De;s!==null&&u.fromArray(s.array,c*16),a.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',A.joints[c])}return new Fs(o,a)})}loadAnimation(e){let A=this.json,t=this,i=A.animations[e],s=i.name?i.name:"animation_"+e,r=[],o=[],a=[],c=[],l=[];for(let h=0,u=i.channels.length;h<u;h++){let f=i.channels[h],m=i.samplers[f.sampler],g=f.target,p=g.node,d=i.parameters!==void 0?i.parameters[m.input]:m.input,w=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(r.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",d)),a.push(this.getDependency("accessor",w)),c.push(m),l.push(g))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l)]).then(function(h){let u=h[0],f=h[1],m=h[2],g=h[3],p=h[4],d=[];for(let w=0,M=u.length;w<M;w++){let x=u[w],E=f[w],R=m[w],b=g[w],P=p[w];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let S=t._createAnimationTracks(x,E,R,b,P);if(S)for(let v=0;v<S.length;v++)d.push(S[v])}return new Xs(s,void 0,d)})}createNodeMesh(e){let A=this.json,t=this,i=A.nodes[e];return i.mesh===void 0?null:t.getDependency("mesh",i.mesh).then(function(s){let r=t._getNodeRef(t.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let a=0,c=i.weights.length;a<c;a++)o.morphTargetInfluences[a]=i.weights[a]}),r})}loadNode(e){let A=this.json,t=this,i=A.nodes[e],s=t._loadNodeShallow(e),r=[],o=i.children||[];for(let c=0,l=o.length;c<l;c++)r.push(t.getDependency("node",o[c]));let a=i.skin===void 0?Promise.resolve(null):t.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),a]).then(function(c){let l=c[0],h=c[1],u=c[2];u!==null&&l.traverse(function(f){f.isSkinnedMesh&&f.bind(u,D_)});for(let f=0,m=h.length;f<m;f++)l.add(h[f]);return l})}_loadNodeShallow(e){let A=this.json,t=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=A.nodes[e],r=s.name?i.createUniqueName(s.name):"",o=[],a=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&o.push(a),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let l;if(s.isBone===!0?l=new qi:c.length>1?l=new JA:c.length===1?l=c[0]:l=new cA,l!==c[0])for(let h=0,u=c.length;h<u;h++)l.add(c[h]);if(s.name&&(l.userData.name=s.name,l.name=r),xn(l,s),s.extensions&&pi(t,l,s),s.matrix!==void 0){let h=new De;h.fromArray(s.matrix),l.applyMatrix4(h)}else s.translation!==void 0&&l.position.fromArray(s.translation),s.rotation!==void 0&&l.quaternion.fromArray(s.rotation),s.scale!==void 0&&l.scale.fromArray(s.scale);return i.associations.has(l)||i.associations.set(l,{}),i.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let A=this.extensions,t=this.json.scenes[e],i=this,s=new JA;t.name&&(s.name=i.createUniqueName(t.name)),xn(s,t),t.extensions&&pi(A,s,t);let r=t.nodes||[],o=[];for(let a=0,c=r.length;a<c;a++)o.push(i.getDependency("node",r[a]));return Promise.all(o).then(function(a){for(let l=0,h=a.length;l<h;l++)s.add(a[l]);let c=l=>{let h=new Map;for(let[u,f]of i.associations)(u instanceof QA||u instanceof xA)&&h.set(u,f);return l.traverse(u=>{let f=i.associations.get(u);f!=null&&h.set(u,f)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,A,t,i,s){let r=[],o=e.name?e.name:e.uuid,a=[];Nn[s.path]===Nn.weights?e.traverse(function(u){u.morphTargetInfluences&&a.push(u.name?u.name:u.uuid)}):a.push(o);let c;switch(Nn[s.path]){case Nn.weights:c=Xt;break;case Nn.rotation:c=qt;break;case Nn.translation:case Nn.scale:c=Yt;break;default:switch(t.itemSize){case 1:c=Xt;break;case 2:case 3:default:c=Yt;break}break}let l=i.interpolation!==void 0?b_[i.interpolation]:Qn,h=this._getArrayFromAccessor(t);for(let u=0,f=a.length;u<f;u++){let m=new c(a[u]+"."+Nn[s.path],A.array,h,l);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let A=e.array;if(e.normalized){let t=Cl(A.constructor),i=new Float32Array(A.length);for(let s=0,r=A.length;s<r;s++)i[s]=A[s]*t;A=i}return A}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(t){let i=this instanceof qt?Rl:ma;return new i(this.times,this.values,this.getValueSize()/3,t)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function I_(n,e,A){let t=e.attributes,i=new at;if(t.POSITION!==void 0){let o=A.json.accessors[t.POSITION],a=o.min,c=o.max;if(a!==void 0&&c!==void 0){if(i.set(new D(a[0],a[1],a[2]),new D(c[0],c[1],c[2])),o.normalized){let l=Cl(hs[o.componentType]);i.min.multiplyScalar(l),i.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new D,a=new D;for(let c=0,l=s.length;c<l;c++){let h=s[c];if(h.POSITION!==void 0){let u=A.json.accessors[h.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){let g=Cl(hs[u.componentType]);a.multiplyScalar(g)}o.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}n.boundingBox=i;let r=new jA;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,n.boundingSphere=r}function sf(n,e,A){let t=e.attributes,i=[];function s(r,o){return A.getDependency("accessor",r).then(function(a){n.setAttribute(o,a)})}for(let r in t){let o=Pl[r]||r.toLowerCase();o in n.attributes||i.push(s(t[r],o))}if(e.indices!==void 0&&!n.index){let r=A.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});i.push(r)}return ze.workingColorSpace!==NA&&"COLOR_0"in t&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ze.workingColorSpace}" not supported.`),xn(n,e),I_(n,e,A),Promise.all(i).then(function(){return e.targets!==void 0?E_(n,e.targets,A):n})}var ke=n=>document.getElementById(n),zA=ke("screen"),vi=ke("menu"),L_=ke("places"),U_=ke("status"),of=ke("bar"),af=ke("pct"),Il=ke("action"),yi=new Set,lf=[],hf=[],YA=window.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in window&&navigator.maxTouchPoints>0,ft=YA;ft&&document.body.classList.add("touch");var it=new Ut,TA=new _A(innerWidth>innerHeight?84:96,1,.026,120);TA.rotation.order="YXZ";var Ke={x:0,y:0,yaw:0,pitch:0,height:1.56},jt=ar.clamp,hA,Vn,zn,kA,ut=-1,Ht=-1,mi=!1,Fn,rA=!0,vn=!YA,ga=0,fr=!1,uf=0,ht=1.56,Fl=!1,Ol=0,Mr="",Sr=0,dA,_r,kn,xr=!0,Ll=!0,Sa=new Set,Ot=innerWidth>innerHeight?84:96,_i=Ot,On=0,_a=!1,Mi=!1,lA={id:null,cx:0,cy:0,x:0,y:0,max:48},St=new Map,dr=0,Ta=Un+1,zt=new Array(Ta).fill(!0),wa=new Float32Array(Ta).fill(1),vr=new Float32Array(Ta).fill(1),ds=new Set,ff=[[3,2],[3,2],[1,2],[1,8],[8,12],[1,7],[1,6],[1,4],[1,5],[1,0],[5,9],[9,10],[10,11],[15,16],[16,17],[13,18],[5,9]],fs=[],Ea=[],Hn=null;function df(n){try{Hn||(Hn=new(window.AudioContext||window.webkitAudioContext)),Hn.state==="suspended"&&Hn.resume();let e=Hn.currentTime,A=Hn.createOscillator(),t=Hn.createGain();A.type="triangle",A.frequency.setValueAtTime(n?920:640,e),A.frequency.exponentialRampToValueAtTime(n?220:150,e+.028),t.gain.setValueAtTime(.14,e),t.gain.exponentialRampToValueAtTime(1e-4,e+.032),A.connect(t),t.connect(Hn.destination),A.start(e),A.stop(e+.035)}catch{}}var B_=[.03,.034,.04],yr,pf=new Ut,N_=new ct(-1,1,1,-1,0,2);function xi(n,e){U_.textContent=n,of&&e!=null&&(of.style.width=Math.round(jt(e,0,1)*100)+"%"),af&&e!=null&&(af.textContent=Math.round(jt(e,0,1)*100)+"%")}function F_(){hA=new la({canvas:zA,antialias:!1,alpha:!1,powerPreference:"high-performance"}),hA.shadowMap.enabled=!0,hA.shadowMap.type=go,hA.shadowMap.autoUpdate=!1,hA.shadowMap.needsUpdate=!0,hA.toneMapping=Bt,hA.outputColorSpace=gA;let n=hA.capabilities.maxTextureSize;n<8192&&console.warn("GPU maxTextureSize is",n,"(< 8192); baked light maps may downscale.");let e=hA.extensions.has("EXT_color_buffer_float")||hA.extensions.has("EXT_color_buffer_half_float");Vn=new RA(1,1,{type:e?HA:lt,depthTexture:new ii(1,1),depthBuffer:!0});let A=new Wt(Uint16Array.from(Bn.curve,Ds.toHalfFloat),Bn.curve.length,1,mn,HA);A.minFilter=A.magFilter=aA,A.needsUpdate=!0,zn=new LA({depthTest:!1,depthWrite:!1,uniforms:{img:{value:Vn.texture},depth:{value:Vn.depthTexture},pixel:{value:new Ce},projection:{value:new Ce},hq:{value:1},glow:{value:null},glare:{value:new D},curve:{value:A},look:{value:new Ie(...Bn.white,Bn.colour)}},defines:{CURVE_FROM:Bn.from.toFixed(1),CURVE_TO:Bn.to.toFixed(1),CURVE_SIZE:Bn.curve.length.toFixed(1)},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 coord;
 uniform sampler2D img,depth,glow,curve;
 uniform vec4 look;
 uniform vec3 glare;
 uniform vec2 pixel,projection;
 uniform float hq;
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
    vec3 rgb=tone(albedo*(1.-occ)+texture2D(glow,coord).rgb*glare);
    vec2 xy=coord*2.-1.;
    rgb*=1.-.045*dot(xy,xy);
    rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
    gl_FragColor=vec4(rgb,1.);
 }`}),yr=new fa,pf.add(new Ze(new FA(2,2),zn)),ya()}function ya(){let n=window.innerWidth,e=window.innerHeight,t=Math.min(devicePixelRatio,vn?1.2:YA?1.15:.85,(vn?1920:YA?1080:1250)/Math.max(1,n));Vn.samples=vn?Math.min(4,hA.capabilities.maxSamples):0,hA.setPixelRatio(t),hA.setSize(n,e,!1),Vn.setSize(zA.width,zA.height),Vn.dispose(),TA.aspect=n/Math.max(1,e),TA.updateProjectionMatrix();let i=2*Math.tan(TA.fov*Math.PI/360);zn.uniforms.pixel.value.set(1/zA.width,1/zA.height),zn.uniforms.projection.value.set(i*TA.aspect,i),zn.uniforms.hq.value=vn?1:0,yr.resize(zA.width,zA.height),zn.uniforms.glow.value=yr.texture,zn.uniforms.glare.value.fromArray(B_).divideScalar(yr.small.length),hA.shadowMap.needsUpdate=!0,rA=!0}function O_(n){let e=new xA(n);e.colorSpace=gA,e.mapping=Qi,e.minFilter=aA,e.magFilter=aA,e.generateMipmaps=!1,e.anisotropy=Math.min(YA?2:8,hA.capabilities.getMaxAnisotropy()),e.needsUpdate=!0,kn=new Ze(new Gs(56,64,32),new et({map:e,side:OA,depthWrite:!1,fog:!1,toneMapped:!1})),kn.renderOrder=-10,kn.frustumCulled=!1,it.add(kn)}function H_(){it.environment=kA.environment,dA=new si(16775920,0,15,Math.PI/7.2,.42,1.6),dA.castShadow=!0,dA.shadow.mapSize.set(YA?512:1024,YA?512:1024),dA.shadow.bias=-4e-4,dA.shadow.normalBias=.02,dA.shadow.camera.near=.08,dA.shadow.camera.far=16,_r=new cA,it.add(dA),it.add(_r),dA.target=_r}function mf(){kA.update(vr,yt);for(let{lit:n,room:e}of vf){let A=kA.uniforms.roomMean.value[e];n.value=Math.min(1,(A.x+A.y+A.z)*kA.uniforms.exposure.value)}for(let n of fs){let e=vr[n.roomId];n.mat.emissiveIntensity=n.baseEmissive*e,n.mark.value=n.glow*e,n.baseColor&&n.mat.color.copy(n.baseColor).multiplyScalar(n.offDim+(1-n.offDim)*e)}}function Ra(n){for(let{pane:e}of yn)e.visible=!1;for(let e of fs)e.point&&(e.mesh.visible=!1);Ra.flash=dA.intensity,dA.intensity=0,kn&&kn.position.copy(n)}function gf(){for(let n of fs)n.point&&(n.mesh.visible=!0);dA.intensity=Ra.flash}var z_={14:4,19:15,20:15,18:17,21:10};function wt(n){return z_[n]??n}function _f(){hf.forEach((n,e)=>{if(!n)return;let A=zt[wt(e)];n.hidden=!ds.has(wt(e)),n.setAttribute("aria-pressed",String(A)),n.textContent=A?"\u{1F4A1}":"\u25CB",n.title=(A?"Turn OFF ":"Turn ON ")+Ft[e][0]+" light"});for(let n of Ea){let e=zt[wt(n.roomId)];n.targetRot=e?.15:-.15,n.ledMat.emissive.setHex(e?16767886:6035470),n.ledMat.emissiveIntensity=e?.95:.35}ps()}function ps(){let n=wt(Ht>=0?Ht:ut>=0?ut:3),e=ke("m-light"),A=ke("m-flash"),t=ke("m-crouch");e&&e.classList.toggle("active",!!zt[n]&&ds.has(n)),A&&A.classList.toggle("active",!!(dA&&dA.intensity>0)),t&&t.classList.toggle("active",Mi)}function wr(n,e,A=!1){let t=wt(n);if(!ds.has(t)){A||(Mr=Ft[n][0]+" has no lamp",Sr=performance.now()+1200);return}zt[t]=e,wa[t]=e?1:0,_f(),A||(df(e),Mr=Ft[t][0]+" light  \xB7  "+(e?"ON":"OFF"),Sr=performance.now()+1200),rA=!0}function Ul(n){for(let e of ds)wr(e,n,!0);wa[Un]=n?1:0,df(n),!n&&dA&&dA.intensity===0&&(dA.intensity=16),Mr=n?"All room lights  \xB7  ON":"All room lights  \xB7  OFF (Flashlight ON)",Sr=performance.now()+1500,ps(),rA=!0}function xf(){dA.intensity=dA.intensity>0?0:16,Mr="Flashlight  \xB7  "+(dA.intensity>0?"ON":"OFF"),Sr=performance.now()+1200,hA.shadowMap.needsUpdate=!0,ps(),rA=!0}var vf=[];function yf(n,e){n.uniforms.lit={value:1},n.fragmentShader=`uniform float lit;
`+n.fragmentShader,vf.push({lit:n.uniforms.lit,room:e})}var yn=[];function gi(n,e,A,t,i,s,r,o=0,a=!1){let c=new _n(a?new Vs(i/2,48):new FA(i,s),{textureWidth:YA?512:1024,textureHeight:YA?360:720,color:13291728,clipBias:0,multisample:YA?0:4});c.material.fragmentShader=c.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","blendOverlay( base.rgb, color ), max(1.,.8*base.a)"),c.position.set(e,t,-A),c.rotation.y=r*Math.PI/180,c.rotation.x=o*Math.PI/180,c.visible=!1,yn.push({pane:c,room:n}),it.add(c)}function Bl(n,e,A,t,i,s,r=it){let o=new _n(e,{textureWidth:512,textureHeight:352,multisample:0});o.position.set(A,i,-t),o.rotation.y=s;let a=o.material;a.transparent=!0,a.depthWrite=!1,o.renderOrder=2,a.vertexShader=`varying vec3 rayToEye;
`+a.vertexShader.replace("#include <logdepthbuf_vertex>",`
   rayToEye=normalize(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
   rayToEye.z=dot(rayToEye,mat3(modelMatrix)*vec3(0.,0.,1.));
   #include <logdepthbuf_vertex>
 `),a.fragmentShader=`varying vec3 rayToEye;
`+a.fragmentShader.replace("vec4( blendOverlay( base.rgb, color ), 1.0 )","vec4(vec3(.008,.012,.014)*lit+.73*base.rgb, .29+.52*pow(1.-clamp(rayToEye.z,0.,1.),3.))"),yf(a,n),r.add(o),yn.push({pane:o,room:n})}var k_=new Set(["3,13","2,15","17,18","10,21","0,21","9,10","10,11","11,21","5,9","15,16","16,17","13,17","13,18","3,18"]);function V_(n,e,A,t){return n>e&&([n,e]=[e,n]),k_.has(n+","+e)?!0:yt.some((i,s)=>{let[r,o]=ff[s];if(i.t<.01||Math.min(r,o)!==n||Math.max(r,o)!==e)return!1;let[a,c]=hr(i,A,t,0);return Math.hypot(A-a,t-c)<.16})}function G_(n){let e=TA.position;if(!n.points){n.pane.updateWorldMatrix(!0,!1),n.pane.geometry.computeBoundingBox();let{min:t,max:i}=n.pane.geometry.boundingBox;n.points=[0,.17,.33,.5,.67,.83,1].map(s=>new D(t.x+(i.x-t.x)*s,(t.y+i.y)/2,.05))}let A=new D;return n.points.some(t=>{A.copy(t).applyMatrix4(n.pane.matrixWorld);let i=Math.ceil(Math.hypot(A.x-e.x,A.z-e.z)/.05),s=kA.roomAt(e.x,e.z);for(let r=1;r<=i;r++){let o=e.x+(A.x-e.x)*r/i,a=e.z+(A.z-e.z)*r/i,c=kA.roomAt(o,a);if(c===s||c===255||s===255){s=c;continue}if(!V_(s,c,o,-a))return!1;s=c}return!0})}function W_(){gi(2,1.408,-.124,1.327,.53,.905,0),gi(6,1.307,6.83,1.536,.624,.809,0),gi(8,2.017,1.11,1.519,.697,.815,-90),gi(0,1.744,10.11,1.18,.35,.776,0),gi(0,1.166,9.814,1.096,.337,.337,0,-6,!0),gi(4,-2.386,1.485,.947,1.304,.368,180),gi(5,-.801,6.9,1.24,1.002,.868,-90);let n=new FA(.394,2.225),e=new _n(da([n,n.clone().translate(1.353,0,0)]),{textureWidth:YA?512:1024,textureHeight:YA?360:720,color:11383731,multisample:YA?0:4});e.position.set(-2.915,1.171,3.281),it.add(e),yn.push({room:13,pane:e});let A=da([-1,1].flatMap(r=>[new FA(.038,.857).translate(.428*r,0,0),new FA(.825,.037).translate(0,.411*r,0)])),t=new _n(A,{textureWidth:512,textureHeight:384,color:9606808,multisample:0});t.position.set(2.536,1.961,5.536),t.rotation.y=-Math.PI/2,yn.push({room:3,pane:t}),it.add(t);let i=new _n(new FA(1.437,.807),{textureWidth:512,textureHeight:384,multisample:0});i.material.fragmentShader=i.material.fragmentShader.replace("blendOverlay( base.rgb, color )","vec3(.006,.007,.012)*lit+.053*min(base.rgb,vec3(1.6))"),yf(i.material,3),i.position.set(2.3924,.953,5.536),i.rotation.y=-Math.PI/2,yn.push({room:3,pane:i}),it.add(i);let s=da([0,1,2,3].map(r=>{let o=r%2===1?.048:.021;return new FA(.685-.06-o*2,1.35-.061-o*2).translate((1.5-r)*.685,0,0)}));Bl(10,s,-3.42,9.926,1.485,Math.PI),Bl(10,new FA(.628,1.434),-.008,-.404,1.319,-Math.PI/2,yt[12].obj),Bl(21,new FA(.466,.969),-1.33,13.344,1.614,0);for(let{pane:r}of yn){r.visible=!1;let o=r.onBeforeRender;r.onBeforeRender=function(...a){let c=yn.filter(l=>l.pane.visible&&l.pane!==r);for(let l of c)l.pane.visible=!1;try{o.apply(this,a)}finally{for(let l of c)l.pane.visible=!0}}}}function X_(){let n=new vt(.082,.082,.0055),e=new vt(.072,.072,.0045),A=new vt(.053,.053,.002),t=new vt(.049,.049,.0055),i=new vt(.012,.0018,.0015);Qu.forEach(({room:s,label:r,at:[o,a,c],face:[l,h]},u)=>{let f=new JA;f.position.set(o+l*.002,c,-(a+h*.002)),f.rotation.y=Math.atan2(l,-h);let m=new At({color:2368031,roughness:.75,metalness:.02}),g=new At({color:15460061,roughness:.36,metalness:.03}),p=new At({color:15920870,roughness:.3,metalness:.03}),d=new At({color:16184300,roughness:.26,metalness:.03}),w=new Ze(n,g);w.position.z=.0025;let M=new Ze(e,p);M.position.z=.0052;let x=new Ze(A,m);x.position.z=.007;let E=new JA;E.position.z=.0082,E.rotation.x=.15;let R=new Ze(t,d),b=new At({color:2630946,emissive:16767886,emissiveIntensity:.95,roughness:.35}),P=new Ze(i,b);P.position.set(0,-.017,.0028),E.add(R,P),f.add(w,M,x,E),it.add(f);for(let S of[m,g,p,d,b])kA.hook(S,kA.spots[u]);Ea.push({roomId:s,label:r,bx:o,by:a,bz:c,nx:l,ny:h,group:f,rocker:E,targetRot:.15,rimMat:p,ledMat:b})})}var pr=null;function Mf(){let{x:n,y:e,height:A,yaw:t,pitch:i}=Ke,s=Math.cos(i),r=Math.sin(i),o=Math.sin(t)*s,a=Math.cos(t)*s,c=r,l=null,h=9;for(let g of Ea){let p=g.bx-n,d=g.by-e,w=g.bz-A,M=Math.hypot(p,d,w);if(M>2.45||M<.1)continue;let x=(p*o+d*a+w*c)/M,E=M*Math.sqrt(Math.max(0,1-x*x)),R=-(p*g.nx+d*g.ny)/Math.max(.001,Math.hypot(p,d));if(x<(ft?.88:.92)||E>(ft?.24:.18)||R<.08)continue;let b=E+.15*M;b<h&&(h=b,l=g)}if(l)return{type:"switch",sw:l};let u=null,f=3,m=[[9],[2,3,5,6,7,8,9],[0,1,2],[0,1,15],[7],[8,10,16],[6],[5],[3,4],[10,11,16],[11,12],[12],[4],[0,1,15],[],[13],[13,14],[14],[15],[],[],[]];for(let g of m[Ht]||[]){let p=yt[g],d=p.x+.5*p.dx-n,w=p.y+.5*p.dy-e,[M,x]=hr(p,n,e),E=Math.max(.001,Math.hypot(d,w)),R=(d*Math.sin(t)+w*Math.cos(t))/E,b=((M-n)*Math.sin(t)+(x-e)*Math.cos(t))/Math.max(.001,Math.hypot(n-M,e-x));if(Math.max(R,b)<.73||E>1.67)continue;let P=Math.min(E,Math.hypot(n-M,e-x))+.82*(1-Math.max(R,b));P<1.61&&P<f&&(u=p,f=P)}return u?{type:"door",door:u}:null}function Ma(){let n=Mf();if(!n)return!1;if(n.type==="switch"){let e=wt(n.sw.roomId);return wr(e,!zt[e]),!0}return n.door.on=!n.door.on,rA=!0,!0}function q_(n){for(let e of yt){if(e.t===+e.on)continue;let A=e.t+jt(+e.on-e.t,-n*1.61,n*1.61),[t,i]=hr(e,Ke.x,Ke.y,A);Math.hypot(Ke.x-t,Ke.y-i)<jc+.019?(e.on=!e.on,uf=performance.now()+1300):(e.t=A,e.obj.rotation.y=(e.t-e.init)*e.angle,xr=!0,Sa.add(e)),rA=!0}}var gr;function Y_(n){n.scene.updateMatrixWorld(!0);let e=new Map,A=[],t=new XA({name:"window glass",color:0,roughness:.04,metalness:0,ior:1.8,transparent:!0,blending:Qs,depthWrite:!1,side:vA}),i=(o,a)=>{o.geometry.computeBoundingBox();let c=new D;o.geometry.boundingBox.getCenter(c).applyMatrix4(o.matrixWorld);let l=c.x,h=-c.z;return/dining bulb|\.001/i.test(a)&&h>-6.6&&h<-2.4&&l<0||l<-.55&&l>-4&&h>-6.5&&h<-2.54?13:wt(Jc(l,h))},s=o=>{let a=o.attributes.position,c=o.index,l=new D,h=new D,u=new D,f=0;for(let m=0;m<(c?c.count:a.count);m+=3)l.fromBufferAttribute(a,c?c.getX(m):m),h.fromBufferAttribute(a,c?c.getX(m+1):m+1).sub(l),u.fromBufferAttribute(a,c?c.getX(m+2):m+2).sub(l),f+=h.cross(u).length()/2;return f},r=(o,a,c,l=.22)=>{let h=o.material,u=h.userData.mark={value:0};fs.push({mesh:o,mat:h,mark:u,flux:s(o.geometry)*c*(.2126*h.emissive.r+.7152*h.emissive.g+.0722*h.emissive.b),roomId:a,baseEmissive:c,point:!/Cove|led/i.test(o.material.name),baseColor:o.material.color?o.material.color.clone():null,offDim:l})};n.scene.traverse(o=>{if(o.isLight){A.push(o);return}let a=n.parser.associations.get(o)?.nodes,c=n.parser.json.nodes[a]?.name||o.userData.name||o.parent?.userData.name||"";if(c&&!e.has(c)&&e.set(c,o),c==="Silk / balcony sliding net"&&(gr={mesh:o,center:o.position.x}),!o.isMesh)return;let l=o.material,h=l.name==="TerraceSpeckle";l.map&&(l.map.anisotropy=Math.min(h?2:YA?4:6,hA.capabilities.getMaxAnisotropy())),l.normalMap&&(l.normalMap.anisotropy=Math.min(h?1:3,hA.capabilities.getMaxAnisotropy()));let u=l.color;if("transmission"in l&&l.transmission>0&&Math.min(u.r,u.g,u.b)>.88&&l.roughness<.1&&l.name!=="living_walls_bead"&&(Object.assign(l,{transmission:0,transparent:!0,opacity:.04,roughness:.03,ior:1.8,depthWrite:!1}),u.setRGB(0,0,0),l.userData.glass=!0),"transmission"in l&&l.transmission>0&&(l.transmission=0,l.transparent=!0,l.opacity=l.name==="k7JugPET"?.45:l.name==="living_walls_drop"?.58:l.name.includes("Smoke")||l.name==="Hammered"||l.name==="Wash6Ripple"||l.name==="frost"?.56:.16,l.depthWrite=!1,l.envMapIntensity=1.55,o.castShadow=!1),(l.name==="living_walls_goldplate"||l.name==="living_walls_goldrim"||l.name==="chrome"||l.name==="bathChrome"||l.name==="foyerChrome"||l.name==="silverFrame"||l.name==="Brushed"||l.name==="screen"||l.name==="Oak"||l.name==="Stone"||l.name==="BathTile"||l.name==="Kitchen6Marble")&&(l.envMapIntensity=l.name==="living_walls_goldplate"||l.name==="screen"?1.5:1.15),o.castShadow=!["light","Sky","blue","glass","frost","chrome","living_walls_goldplate","living_walls_goldrim","living_walls_rose","living_walls_drop","living_walls_bead","living_walls_goldcap"].includes(l.name)&&!/pendant|chandelier|ceiling rose|stepped plaster medallion/i.test(c),o.receiveShadow=!0,l.name==="Void"||/^Light switches/i.test(c)||/^Light switches/i.test(o.parent?.name||"")){o.visible=!1;return}if(l.name==="night"){o.material=t,o.castShadow=!1,o.receiveShadow=!1;return}if(l.name==="Sky"&&(o.castShadow=!1,o.receiveShadow=!1,l.side=vA,l.map&&(o.material=new et({map:l.map,side:vA}))),(l.name==="Lace"||l.name==="v7_living_sheer"||l.name==="v7_foyer_voile"||l.name==="v7_kitchen_sheer_leaf"||l.name==="living_walls_voile"||l.name==="living_walls_satin"||l.name==="parlour_folding_lace")&&(l.emissive&&(l.emissive.setHex(0),l.emissiveIntensity=0),(l.name==="Lace"||l.name==="v7_living_sheer"||l.name==="v7_foyer_voile"||l.name==="v7_kitchen_sheer_leaf")&&(l.transparent=!0,l.opacity=l.name==="v7_foyer_voile"?.86:l.name==="v7_kitchen_sheer_leaf"?.66:l.name==="Lace"?.84:.95,l.depthWrite=l.opacity>.9,l.side=vA,l.forceSinglePass=!0,o.castShadow=!1)),l.name==="Hammered"&&(l.transparent=!0,l.opacity=.72,l.roughness=.2,l.depthWrite=!1,l.side=vA,o.castShadow=!1),l.transparent&&l.opacity<.85&&(l.depthWrite=!1,o.castShadow=!1),l.name==="Souvenirs"&&(l.roughness=.43),["GiltDial","MapleKeys","MaroonUnit","DoorInsert","CameraWood","LogSlice"].includes(l.name)&&(l.roughness=.56,"clearcoat"in l&&(l.clearcoat=.04)),l.name==="ice"&&/fluted blue glass/.test(c)){o.material=new At({name:"ice",color:7314872,emissive:9819391,roughness:.2,side:vA}),o.material.userData.extra={key:"flutes",apply(m){m.vertexShader=`varying vec2 vLocalXZ;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLocalXZ=position.xz;`),m.fragmentShader=`varying vec2 vLocalXZ;
`+m.fragmentShader.replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          totalEmissiveRadiance*=.79+.79*smoothstep(.13,.238,length(vLocalXZ))+.13*cos(36.*atan(vLocalXZ.y,vLocalXZ.x));
        `)}},r(o,2,1,1);return}let f=/Pendant|Bedroom light|opal ceiling|Gallery ceiling|surface lamp|exterior oval lamp|lamp holder|Foyer shafts/i.test(c);if((["light","living_walls_led","lightCove","milkGlass","sconce","fluoro","opal","honeyGlass","living_walls_drop","living_walls_plate"].includes(l.name)||l.name==="white"&&f)&&!/Television|Cable management/i.test(c)){let m=l.clone();o.material=m;let g=m.emissiveIntensity||0,p=.25;l.name==="light"?(m.emissive.set(16774622),g=5.1,p=.18):l.name==="living_walls_led"?(m.emissive.set(16774885),g=Math.max(g,2.4),p=.16):l.name==="white"&&/Pendant|dining bulb/i.test(c)?(m.emissive.set(16773078),g=.49,p=.28):l.name==="honeyGlass"?(m.emissive.set(16761429),g=.49,p=.35):l.name==="living_walls_drop"?(m.envMapIntensity=1.58,m.roughness=.12,g=.36,p=.45):l.name==="living_walls_plate"?(m.emissive.set(16760652),g=.28,p=.65):l.name==="lightCove"?(g=Math.max(g,1.8),p=.18):l.name==="opal"||l.name==="milkGlass"||l.name==="fluoro"?(g=Math.max(g,1.6),p=.22):p=.32,m.emissiveIntensity=g,r(o,i(o,c),g,p)}if(l.name==="mirror"&&(l.roughness=.18,l.envMapIntensity=1.52),(l.name==="study_arm_grey"||l.name==="study_arm_side")&&(l.envMapIntensity=1.55),l.name==="study_notes"&&l.color.setRGB(.96,.927,.81),l.name==="parlour_folding_lace"&&(l.alphaTest=.17,l.depthWrite=!0,l.side=vA,l.forceSinglePass=!0),l.name==="blue"||l.name==="v7_foyer_zapper"){let m=l.clone();o.material=m,l.name==="blue"?m.emissive.set(15615):(m.emissive.set(16777215),m.emissiveMap||(m.emissiveMap=m.map)),m.emissiveIntensity=l.name==="blue"?2:5,r(o,Un,m.emissiveIntensity,.3)}});for(let o of A)o.parent?.remove(o);for(let o of fs){let a=kA.lampPower(o.roomId),c=fs.reduce((l,h)=>l+(h.roomId===o.roomId?h.flux:0),0);o.glow=o.mat.transparent||!c?0:o.roomId===Un?5:2+Math.min(150,4*Math.PI*a/c)}yt.forEach((o,a)=>{if(o.obj=e.get(o.label+" / "+(a===1?"paired":"hinged")+" leaf"),!o.obj)throw Error("Missing door "+o.label)}),it.add(n.scene)}function xa(n){let[,e,A,t,i,s]=Ft[n];for(let r of yt){let o=(n===17||n===18)&&r===yt[14]?1:r.init;r.t!==o&&(xr=!0,Sa.add(r)),r.on=!!o,r.t=o,r.obj.rotation.y=(o-r.init)*r.angle}Object.assign(Ke,{x:e,y:A,yaw:Math.atan2(t-e,i-A),pitch:s,height:Fl?ht:n===7?1.29:ht}),ut=n,Ht=-1,rA=!0,Ol=0,yi.clear(),Mi=!1,us(!1),ke("room").textContent=Ft[n][0],ps(),zA.focus()}function us(n){vi.hidden=!n,n&&(document.exitPointerLock?.(),yi.clear(),lA.id=null,lA.x=lA.y=0,ba()),lf.forEach((e,A)=>e.setAttribute("aria-current",String(A===ut)))}function va(n,e){let A=_i/Math.max(30,Ot);Ke.yaw+=n*.0022*A,Ke.pitch=jt(Ke.pitch-e*.0022*A,-1.47,1.47),rA=!0}function ba(){let n=ke("joy-knob");n&&(n.style.transform=`translate(${lA.x*lA.max}px, ${lA.y*lA.max}px)`)}function Z_(){let n=ke("joy-pad");if(n){let t=s=>{let r=n.getBoundingClientRect(),o=r.left+r.width/2,a=r.top+r.height/2,c=s.clientX-o,l=s.clientY-a,h=Math.hypot(c,l);h>lA.max&&(c=c/h*lA.max,l=l/h*lA.max),lA.x=c/lA.max,lA.y=l/lA.max,ba()};n.addEventListener("pointerdown",s=>{vi.hidden&&(s.preventDefault(),s.stopPropagation(),lA.id=s.pointerId,n.setPointerCapture(s.pointerId),t(s))}),n.addEventListener("pointermove",s=>{s.pointerId===lA.id&&(s.preventDefault(),s.stopPropagation(),t(s))});let i=s=>{s.pointerId===lA.id&&(lA.id=null,lA.x=lA.y=0,ba())};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}ke("m-use")?.addEventListener("click",t=>{t.stopPropagation(),Ma()}),ke("m-flash")?.addEventListener("click",t=>{t.stopPropagation(),xf()}),ke("m-light")?.addEventListener("click",t=>{t.stopPropagation();let i=wt(Ht>=0?Ht:ut>=0?ut:3);wr(i,!zt[i])}),ke("m-crouch")?.addEventListener("click",t=>{t.stopPropagation(),Mi=!Mi,ps(),rA=!0});let e=ke("fullscreen");e&&(document.documentElement.requestFullscreen?(e.onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.().catch(()=>{})},document.addEventListener("fullscreenchange",()=>{e.textContent=document.fullscreenElement?"Exit Full":"Fullscreen"})):e.hidden=!0);let A=ke("touch-toggle");A&&(A.textContent=ft?"Touch HUD: ON":"Touch HUD: OFF",A.onclick=()=>{ft=!ft,document.body.classList.toggle("touch",ft),A.textContent=ft?"Touch HUD: ON":"Touch HUD: OFF"})}function K_(){let n=[7,9,1,2,4,6,5,3,10,11,8,12,13,14,15,16,17,18,19,20,21,22],e=["07","09","01","02","04","06","05","03","10","11","08","12","13","14","15","16","17","18","19","20","21","22"];Ft.forEach(([u],f)=>{let m=document.createElement("div");m.className="place-row",m.style.order=n[f];let g=document.createElement("button");g.className="jump",g.innerHTML="<span>"+e[f]+"</span>"+u,g.onclick=()=>xa(f);let p=document.createElement("button");p.className="sw",p.setAttribute("aria-pressed","true"),p.textContent="\u{1F4A1}",p.title="Toggle "+u+" light",p.onclick=d=>{d.stopPropagation(),wr(f,!zt[wt(f)])},m.appendChild(g),m.appendChild(p),lf.push(g),hf.push(p),L_.appendChild(m)});let A=ke("fov");A.value=String(Math.round(Ot));let t=()=>{Ot=Number(A.value),_i=jt(Ot-(Ot-34)*(_a?Math.max(On,.72):On),32,Ot),TA.fov=_i,ke("degrees").textContent=Ot+"\xB0",ya()};A.oninput=t,t(),ke("all-on").onclick=()=>Ul(!0),ke("all-off").onclick=()=>Ul(!1);let i=ke("eye"),s=ke("heightval"),r=(u,f=!0)=>{ht=jt(Number(u),.5,2.35),f&&(Fl=!0),i&&(i.value=ht.toFixed(2)),s&&(s.textContent=ht.toFixed(2)+" m"),rA=!0};i&&(i.value=ht.toFixed(2),s&&(s.textContent=ht.toFixed(2)+" m"),i.oninput=()=>{r(i.value,!0),Ke.height=ht}),ke("rooms").onclick=()=>us(!0),ke("close").onclick=()=>us(!1);let o=ke("quality");o.textContent=vn?"High detail":"Performance",o.onclick=()=>{vn=!vn,o.textContent=vn?"High detail":"Performance",ya()},ke("reset").onclick=()=>xa(ut),Z_(),window.addEventListener("resize",ya),window.addEventListener("blur",()=>{yi.clear(),Fn=null,St.clear(),lA.id=null,lA.x=lA.y=0,ba()}),window.addEventListener("keydown",u=>{if(!(u.ctrlKey||u.metaKey||u.altKey)){if(u.code==="Escape"){us(!1);return}if(u.code==="KeyM"&&!u.repeat){us(vi.hidden);return}if(vi.hidden){if(u.code==="KeyR"){xa(3);return}if(u.code==="KeyH"&&!u.repeat){fr=!fr,rA=!0;return}if(u.code==="KeyE"&&!u.repeat&&Ma(),u.code==="KeyF"&&!u.repeat){xf();return}if(u.code==="KeyL"&&!u.repeat){let f=wt(Ht>=0?Ht:ut>=0?ut:3);wr(f,!zt[f]);return}if(u.code==="KeyK"&&!u.repeat){let f=[...ds].some(m=>zt[m]);Ul(!f);return}(u.code.startsWith("Arrow")||u.code==="PageUp"||u.code==="PageDown")&&u.preventDefault(),yi.add(u.code)}}}),window.addEventListener("keyup",u=>yi.delete(u.code)),document.addEventListener("pointerlockchange",()=>{mi=document.pointerLockElement===zA,Fn=null,document.body.classList.toggle("playing",mi),ke("start").textContent=mi?"Mouse to look":"Click to look around",mi||(yi.clear(),fr=!1),ga=performance.now()}),zA.addEventListener("contextmenu",u=>u.preventDefault()),zA.addEventListener("pointerdown",u=>{if(!vi.hidden){us(!1);return}if(u.pointerType==="touch"){if(ft||(ft=!0,document.body.classList.add("touch")),u.preventDefault(),zA.setPointerCapture(u.pointerId),St.set(u.pointerId,{x:u.clientX,y:u.clientY,sx:u.clientX,sy:u.clientY,t:performance.now(),moved:0}),St.size===2){let[f,m]=[...St.values()];dr=Math.hypot(f.x-m.x,f.y-m.y)}return}if(u.button===2){_a=!0,rA=!0;return}if(mi){u.button===0&&Ma();return}if(Fn={x:u.clientX,y:u.clientY},u.pointerType==="mouse")try{zA.requestPointerLock?.()?.catch(()=>{})}catch{}}),zA.addEventListener("pointermove",u=>{if(u.pointerType==="touch"){let f=St.get(u.pointerId);if(!f)return;u.preventDefault();let m=u.clientX-f.x,g=u.clientY-f.y;if(f.moved+=Math.hypot(m,g),f.x=u.clientX,f.y=u.clientY,St.size===2){let[p,d]=[...St.values()],w=Math.hypot(p.x-d.x,p.y-d.y);dr>0&&(On=jt(On+(w-dr)*.004,0,1),rA=!0),dr=w}else St.size===1&&va(-m*1.55,-g*1.45);return}});let a=u=>{if(u.pointerType==="touch"){let f=St.get(u.pointerId);St.delete(u.pointerId),St.size<2&&(dr=0),f&&f.moved<12&&performance.now()-f.t<260&&St.size===0&&Ma()}};zA.addEventListener("pointerup",a),zA.addEventListener("pointercancel",a),window.addEventListener("pointerup",u=>{u.button===2&&(_a=!1,rA=!0),Fn=null}),zA.addEventListener("wheel",u=>{vi.hidden&&(u.preventDefault(),On=jt(On+(u.deltaY<0?.14:-.14),0,1),rA=!0)},{passive:!1}),document.addEventListener("pointermove",u=>{u.pointerType!=="touch"&&(mi?va(u.movementX,u.movementY):Fn&&(va(u.clientX-Fn.x,u.clientY-Fn.y),Fn={x:u.clientX,y:u.clientY}))}),xa(3);let c=performance.now(),l=!0;function h(u){let f=jt((u-c)*.001,.001,.084);c=u;let m=N=>Number(yi.has(N)),g=m("KeyW")-m("KeyS"),p=m("KeyD")-m("KeyA"),d=m("ArrowRight")-m("ArrowLeft"),w=m("ArrowDown")-m("ArrowUp");(d||w)&&va(d*f*715,w*f*509);let M=-lA.y,x=lA.x,E=Math.hypot(M,x);if(g||p){let N=f*(m("ShiftLeft")?2.74:m("KeyC")||Mi?.838:1.565)/Math.hypot(g,p),K=Math.sin(Ke.yaw),k=Math.cos(Ke.yaw);Qc(Ke,(g*K+p*k)*N,(g*k-p*K)*N),rA=!0}else if(E>.08){let N=Mi?.95:(E>.86?2.45:1.65)*Math.min(1,E),K=f*N/E,k=Math.sin(Ke.yaw),te=Math.cos(Ke.yaw);Qc(Ke,(M*k+x*te)*K,(M*te-x*k)*K),rA=!0}let R=(m("KeyQ")||m("PageUp")||m("BracketRight")||m("Equal"))-(m("KeyZ")||m("PageDown")||m("BracketLeft")||m("Minus"));R&&(r(ht+R*f*.85,!0),Ke.height=ht,Ol=u+1100,ga=u);let b=m("KeyC")||Mi?Math.max(.42,ht-.53):ut===7&&!g&&!p&&E<=.08&&!Fl?1.29:ht;Math.abs(b-Ke.height)>.002&&(Ke.height+=(b-Ke.height)*Math.min(1,f*12),rA=!0);let P=_a||m("KeyV")?Math.max(On,.72):On,S=jt(Ot-(Ot-34)*P,32,Ot);if(Math.abs(S-_i)>.03){_i+=(S-_i)*Math.min(1,f*10),TA.fov=_i,TA.updateProjectionMatrix();let N=2*Math.tan(TA.fov*Math.PI/360);zn.uniforms.projection.value.set(N*TA.aspect,N),rA=!0}for(let N=0;N<Ta;N++){let K=wa[N]-vr[N];K&&(vr[N]=Math.abs(K)<.01?wa[N]:vr[N]+K*Math.min(1,f*28),xr=!0)}for(let N of Ea){let K=N.targetRot-N.rocker.rotation.x;Math.abs(K)>.002&&(N.rocker.rotation.x+=K*Math.min(1,f*20),rA=!0)}if(q_(f),xr?(mf(),xr=!1,Ll=!0,rA=!0):Ll&&(kA.stale({x:Ke.x,y:Ke.height,z:-Ke.y},[...Sa].flatMap(N=>ff[yt.indexOf(N)])),Sa.clear(),Ll=!1),kA.capture(it,Ra,gf)&&(rA=!0),rA){if(gr){let K=Math.min(1,yt[15].t*2.6);gr.mesh.position.x=gr.center-.618*K,gr.mesh.scale.x=1-.85*K}if(TA.position.set(Ke.x,Ke.height,-Ke.y),TA.rotation.set(Ke.pitch,-Ke.yaw,0,"YXZ"),kn&&kn.position.copy(TA.position),dA&&dA.intensity>0){let K=new D(0,0,-1).applyEuler(TA.rotation),k=new D(1,0,0).applyEuler(TA.rotation);dA.position.copy(TA.position).addScaledVector(k,.09).add(new D(0,-.08,0)),_r.position.copy(TA.position).addScaledVector(K,5),_r.updateMatrixWorld(),hA.shadowMap.needsUpdate=!0}let N=Jc(Ke.x,Ke.y);ut===7&&N===1&&Ke.x>-.1&&Math.abs(Ke.y-3.56)<.28&&(N=7),N!==Ht&&(Ht>=0&&(ut=N),Ht=N,ke("room").textContent=Ft[ut][0],ps(),ga=u);for(let K of yn)K.pane.visible=vn&&G_(K);hA.setRenderTarget(Vn),hA.render(it,TA),yr.render(hA,Vn),hA.setRenderTarget(null),hA.render(pf,N_),rA=!1,l&&(ke("loader").hidden=!0,ke("cover").hidden=!0,ke("ui").hidden=!1,l=!1)}let v=Mf(),I=v?.type==="switch"?v.sw:null;I!==pr&&(pr&&(pr.rimMat.emissive.setHex(0),pr.rimMat.emissiveIntensity=0,rA=!0),I&&(I.rimMat.emissive.setHex(15910509),I.rimMat.emissiveIntensity=.32,rA=!0),pr=I);let V=ke("point");V&&(V.classList.toggle("hover-sw",!!I),V.classList.toggle("hover-door",v?.type==="door"));let z=ke("m-use");z&&(z.classList.toggle("ready-sw",!!I),z.classList.toggle("ready-door",v?.type==="door"),z.textContent=I?zt[wt(I.roomId)]?"Light OFF":"Light ON":v?.type==="door"?v.door.on?"Close":"Open":"Use");let W="";if(u<uf)W="Step back to swing the door";else if(u<Sr)W=Mr;else if(u<Ol)W="Eye height  \xB7  "+ht.toFixed(2)+" m";else if(v)if(v.type==="switch"){let N=zt[wt(v.sw.roomId)];W=(ft?"Tap \xB7 ":"E / Click \xB7 ")+v.sw.label+" light ("+(N?"ON \u2192 OFF":"OFF \u2192 ON")+")"}else{let N=v.door;W=(ft?"Tap \xB7 ":"E \xB7 ")+(N.on?"Close ":"Open ")+(N.label.toLowerCase()+(N.label==="Living doors"||N.label==="Laundry shutter"?"":" door")).replace("door door","door")}(fr||!vi.hidden)&&(W=""),Il.textContent!==W&&(Il.textContent=W,Il.hidden=!W);let $=fr||!ft&&mi&&u-ga>4050;document.body.classList.toggle("quiet",$),requestAnimationFrame(h)}h(performance.now())}async function mr(n,e){let A=await fetch(n);if(!A.ok)throw Error(`HTTP ${A.status} loading ${n}`);if(!A.body){let a=new Uint8Array(await A.arrayBuffer());return e(a.byteLength),a}let t=A.body.getReader(),i=[],s=0;for(;;){let{done:a,value:c}=await t.read();if(a)break;i.push(c),s+=c.byteLength,e(c.byteLength)}let r=new Uint8Array(s),o=0;for(let a of i)r.set(a,o),o+=a.byteLength;return r}async function cf(n){let e=new Blob(n).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(e).arrayBuffer()}async function Nl(n,e="image/webp"){let A=URL.createObjectURL(new Blob([n],{type:e})),t=new Image;return t.decoding="async",t.src=A,await t.decode(),URL.revokeObjectURL(A),t}async function $_(){F_(),xi("Loading manifest\u2026",.01);let n=await(await fetch("assets/manifest.json")).json(),e=YA?n.skyMobile:n.skyDesktop,A=n.modelParts.reduce((M,x)=>M+x.bytes,0)+n.light.bytes+n.flat.bytes+n.corner.bytes+e.bytes,t=0,i=M=>{t+=M;let x=(t/1e6).toFixed(1),E=(A/1e6).toFixed(1);xi(`Downloading house\u2026 ${x} / ${E} MB`,.02+.72*(t/Math.max(1,A)))},[s,r,o,a,c]=await Promise.all([Promise.all(n.modelParts.map(M=>mr(M.file,i))),mr(n.light.file,i),mr(n.flat.file,i),mr(n.corner.file,i),mr(e.file,i)]);xi("Decompressing 3D house & baked light\u2026",.78);let[l,h,u,f,m]=await Promise.all([cf(s),cf([r]),Nl(o),Nl(a),Nl(c)]);s.length=0,xi("Building rooms & materials\u2026",.86);let g=await new pa().parseAsync(l,"");kA=new ua(hA,h,0,u,f),ds=new Set(kA.head.lamps.map(M=>M.group).filter(M=>M!==Un)),Y_(g),kA.attach(g),xi("Loading NASA Gaia star sky\u2026",.91),O_(m),H_(),W_(),X_(),_f(),mf();let p=YA?1:2,d=19*p,w=0;for(let M=0;M<p;M++)for(kA.stale(TA.position,[...Array(22).keys()]);kA.queue.length;)kA.capture(it,Ra,gf)&&(w++,xi("Preparing reflections\u2026",.92+.08*Math.min(1,w/d)),w%2===0&&await new Promise(x=>requestAnimationFrame(x)));K_()}$_().catch(n=>{console.error(n),xi("Could not open the house. Use current Chrome, Safari or Edge with WebGL2 enabled. "+n.message,1)});})();
