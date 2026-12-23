(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _o="176";var Nh=0,_c=1,Fh=2;var xc=1,xo=2,Qt=3,Ht=0,kA=1,RA=2,yn=0,ii=1,ir=2,vc=3,yc=4,vo=5,Yt=100,Oh=101,Hh=102,zh=103,kh=104,Vh=200,yo=201,Gh=202,Wh=203,Ao=204,Vi=205,Xh=206,qh=207,Yh=208,Zh=209,Kh=210,$h=211,Jh=212,jh=213,Qh=214,Mo=0,So=1,wo=2,si=3,bo=4,To=5,Eo=6,Ro=7,Mc=0,eu=1,Au=2,Vt=0,tu=1,nu=2,iu=3,su=4,ru=5,ou=6,au=7,oc="attached",cu="detached",Sc=300,di=301,pi=302,ts=303,Po=304,sr=306,St=1e3,Mt=1001,Nn=1002,dA=1003,ns=1004;var Mn=1005;var rA=1006,Hn=1007;var rt=1008;var ut=1009,wc=1010,bc=1011,is=1012,Co=1013,zn=1014,Tt=1015,VA=1016,Do=1017,Io=1018,ss=1020,Tc=35902,Ec=1021,Rc=1022,FA=1023,Gi=1026,rs=1027,kn=1028,Lo=1029,Pc=1030,Uo=1031;var Bo=1033,rr=33776,or=33777,ar=33778,cr=33779,No=35840,Fo=35841,Oo=35842,Ho=35843,zo=36196,ko=37492,Vo=37496,Go=37808,Wo=37809,Xo=37810,qo=37811,Yo=37812,Zo=37813,Ko=37814,$o=37815,Jo=37816,jo=37817,Qo=37818,ea=37819,Aa=37820,ta=37821,lr=36492,na=36494,ia=36495,Cc=36283,sa=36284,ra=36285,oa=36286;var ri=2300,oi=2301,eo=2302,ac=2400,cc=2401,lc=2402,lu=2500;var Dc=0,hr=1,os=2,hu=3200,uu=3201;var Ic=0,fu=1,Sn="",vA="srgb",HA="srgb-linear",Is="linear",nA="srgb";var ni=7680;var hc=519,du=512,pu=513,mu=514,Lc=515,gu=516,_u=517,xu=518,vu=519,to=35044,aa=35048;var as="300 es",qt=2e3,Ls=2001;var pn=class{addEventListener(e,A){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[e]===void 0&&(t[e]=[]),t[e].indexOf(A)===-1&&t[e].push(A)}hasEventListener(e,A){let t=this._listeners;return t===void 0?!1:t[e]!==void 0&&t[e].indexOf(A)!==-1}removeEventListener(e,A){let t=this._listeners;if(t===void 0)return;let i=t[e];if(i!==void 0){let s=i.indexOf(A);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let A=this._listeners;if(A===void 0)return;let t=A[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},WA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=1234567,Cs=Math.PI/180,ai=180/Math.PI;function Ot(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(WA[n&255]+WA[n>>8&255]+WA[n>>16&255]+WA[n>>24&255]+"-"+WA[e&255]+WA[e>>8&255]+"-"+WA[e>>16&15|64]+WA[e>>24&255]+"-"+WA[A&63|128]+WA[A>>8&255]+"-"+WA[A>>16&255]+WA[A>>24&255]+WA[t&255]+WA[t>>8&255]+WA[t>>16&255]+WA[t>>24&255]).toLowerCase()}function He(n,e,A){return Math.max(e,Math.min(A,n))}function Uc(n,e){return(n%e+e)%e}function Xf(n,e,A,t,i){return t+(n-e)*(i-t)/(A-e)}function qf(n,e,A){return n!==e?(A-n)/(e-n):0}function Ds(n,e,A){return(1-A)*n+A*e}function Yf(n,e,A,t){return Ds(n,e,1-Math.exp(-A*t))}function Zf(n,e=1){return e-Math.abs(Uc(n,e*2)-e)}function Kf(n,e,A){return n<=e?0:n>=A?1:(n=(n-e)/(A-e),n*n*(3-2*n))}function $f(n,e,A){return n<=e?0:n>=A?1:(n=(n-e)/(A-e),n*n*n*(n*(n*6-15)+10))}function Jf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function jf(n,e){return n+Math.random()*(e-n)}function Qf(n){return n*(.5-Math.random())}function ed(n){n!==void 0&&(eh=n);let e=eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ad(n){return n*Cs}function td(n){return n*ai}function nd(n){return(n&n-1)===0&&n!==0}function id(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rd(n,e,A,t,i){let s=Math.cos,r=Math.sin,o=s(A/2),a=r(A/2),c=s((e+t)/2),l=r((e+t)/2),h=s((e-t)/2),u=r((e-t)/2),f=s((t-e)/2),m=r((t-e)/2);switch(i){case"XYX":n.set(o*l,a*h,a*u,o*c);break;case"YZY":n.set(a*u,o*l,a*h,o*c);break;case"ZXZ":n.set(a*h,a*u,o*l,o*c);break;case"XZX":n.set(o*l,a*m,a*f,o*c);break;case"YXY":n.set(a*f,o*l,a*m,o*c);break;case"ZYZ":n.set(a*m,a*f,o*l,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tA(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ur={DEG2RAD:Cs,RAD2DEG:ai,generateUUID:Ot,clamp:He,euclideanModulo:Uc,mapLinear:Xf,inverseLerp:qf,lerp:Ds,damp:Yf,pingpong:Zf,smoothstep:Kf,smootherstep:$f,randInt:Jf,randFloat:jf,randFloatSpread:Qf,seededRandom:ed,degToRad:Ad,radToDeg:td,isPowerOfTwo:nd,ceilPowerOfTwo:id,floorPowerOfTwo:sd,setQuaternionFromProperEuler:rd,normalize:tA,denormalize:Ft},we=class n{constructor(e=0,A=0){n.prototype.isVector2=!0,this.x=e,this.y=A}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,A){return this.x=e,this.y=A,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let A=this.x,t=this.y,i=e.elements;return this.x=i[0]*A+i[3]*t+i[6],this.y=i[1]*A+i[4]*t+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,A){return this.x=He(this.x,e.x,A.x),this.y=He(this.y,e.y,A.y),this}clampScalar(e,A){return this.x=He(this.x,e,A),this.y=He(this.y,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(He(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let A=Math.sqrt(this.lengthSq()*e.lengthSq());if(A===0)return Math.PI/2;let t=this.dot(e)/A;return Math.acos(He(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let A=this.x-e.x,t=this.y-e.y;return A*A+t*t}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this}rotateAround(e,A){let t=Math.cos(A),i=Math.sin(A),s=this.x-e.x,r=this.y-e.y;return this.x=s*t-r*i+e.x,this.y=s*i+r*t+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class n{constructor(e,A,t,i,s,r,o,a,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,A,t,i,s,r,o,a,c)}set(e,A,t,i,s,r,o,a,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=o,l[3]=A,l[4]=s,l[5]=a,l[6]=t,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let A=this.elements,t=e.elements;return A[0]=t[0],A[1]=t[1],A[2]=t[2],A[3]=t[3],A[4]=t[4],A[5]=t[5],A[6]=t[6],A[7]=t[7],A[8]=t[8],this}extractBasis(e,A,t){return e.setFromMatrix3Column(this,0),A.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let A=e.elements;return this.set(A[0],A[4],A[8],A[1],A[5],A[9],A[2],A[6],A[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,A){let t=e.elements,i=A.elements,s=this.elements,r=t[0],o=t[3],a=t[6],c=t[1],l=t[4],h=t[7],u=t[2],f=t[5],m=t[8],g=i[0],p=i[3],d=i[6],M=i[1],w=i[4],v=i[7],R=i[2],E=i[5],P=i[8];return s[0]=r*g+o*M+a*R,s[3]=r*p+o*w+a*E,s[6]=r*d+o*v+a*P,s[1]=c*g+l*M+h*R,s[4]=c*p+l*w+h*E,s[7]=c*d+l*v+h*P,s[2]=u*g+f*M+m*R,s[5]=u*p+f*w+m*E,s[8]=u*d+f*v+m*P,this}multiplyScalar(e){let A=this.elements;return A[0]*=e,A[3]*=e,A[6]*=e,A[1]*=e,A[4]*=e,A[7]*=e,A[2]*=e,A[5]*=e,A[8]*=e,this}determinant(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8];return A*r*l-A*o*c-t*s*l+t*o*a+i*s*c-i*r*a}invert(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],h=l*r-o*c,u=o*a-l*s,f=c*s-r*a,m=A*h+t*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(i*c-l*t)*g,e[2]=(o*t-i*r)*g,e[3]=u*g,e[4]=(l*A-i*a)*g,e[5]=(i*s-o*A)*g,e[6]=f*g,e[7]=(t*a-c*A)*g,e[8]=(r*A-t*s)*g,this}transpose(){let e,A=this.elements;return e=A[1],A[1]=A[3],A[3]=e,e=A[2],A[2]=A[6],A[6]=e,e=A[5],A[5]=A[7],A[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let A=this.elements;return e[0]=A[0],e[1]=A[3],e[2]=A[6],e[3]=A[1],e[4]=A[4],e[5]=A[7],e[6]=A[2],e[7]=A[5],e[8]=A[8],this}setUvTransform(e,A,t,i,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(t*a,t*c,-t*(a*r+c*o)+r+e,-i*c,i*a,-i*(-c*r+a*o)+o+A,0,0,1),this}scale(e,A){return this.premultiply(Na.makeScale(e,A)),this}rotate(e){return this.premultiply(Na.makeRotation(-e)),this}translate(e,A){return this.premultiply(Na.makeTranslation(e,A)),this}makeTranslation(e,A){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,A,0,0,1),this}makeRotation(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,-t,0,t,A,0,0,0,1),this}makeScale(e,A){return this.set(e,0,0,0,A,0,0,0,1),this}equals(e){let A=this.elements,t=e.elements;for(let i=0;i<9;i++)if(A[i]!==t[i])return!1;return!0}fromArray(e,A=0){for(let t=0;t<9;t++)this.elements[t]=e[t+A];return this}toArray(e=[],A=0){let t=this.elements;return e[A]=t[0],e[A+1]=t[1],e[A+2]=t[2],e[A+3]=t[3],e[A+4]=t[4],e[A+5]=t[5],e[A+6]=t[6],e[A+7]=t[7],e[A+8]=t[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Na=new Ue;function Bc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wi(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yu(){let n=Wi("canvas");return n.style.display="block",n}var Ah={};function fr(n){n in Ah||(Ah[n]=!0,console.warn(n))}function Mu(n,e,A){return new Promise(function(t,i){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,A);break;default:t()}}setTimeout(s,A)})}function Su(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wu(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var th=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let n={enabled:!0,workingColorSpace:HA,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===nA&&(i.r=dn(i.r),i.g=dn(i.g),i.b=dn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===nA&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Sn?Is:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],A=[.2126,.7152,.0722],t=[.3127,.329];return n.define({[HA]:{primaries:e,whitePoint:t,transfer:Is,toXYZ:th,fromXYZ:nh,luminanceCoefficients:A,workingColorSpaceConfig:{unpackColorSpace:vA},outputColorSpaceConfig:{drawingBufferColorSpace:vA}},[vA]:{primaries:e,whitePoint:t,transfer:nA,toXYZ:th,fromXYZ:nh,luminanceCoefficients:A,outputColorSpaceConfig:{drawingBufferColorSpace:vA}}}),n}var Ve=od();function dn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ki(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ri,no=class{static getDataURL(e,A="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ri===void 0&&(Ri=Wi("canvas")),Ri.width=e.width,Ri.height=e.height;let i=Ri.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ri}return t.toDataURL(A)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let A=Wi("canvas");A.width=e.width,A.height=e.height;let t=A.getContext("2d");t.drawImage(e,0,0,e.width,e.height);let i=t.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=dn(s[r]/255)*255;return t.putImageData(i,0,0),A}else if(e.data){let A=e.data.slice(0);for(let t=0;t<A.length;t++)A instanceof Uint8Array||A instanceof Uint8ClampedArray?A[t]=Math.floor(dn(A[t]/255)*255):A[t]=dn(A[t]);return{data:A,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ad=0,Xi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Ot(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let A=e===void 0||typeof e=="string";if(!A&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Fa(i[r].image)):s.push(Fa(i[r]))}else s=Fa(i);t.url=s}return A||(e.images[this.uuid]=t),t}};function Fa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?no.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cd=0,pA=class n extends pn{constructor(e=n.DEFAULT_IMAGE,A=n.DEFAULT_MAPPING,t=Mt,i=Mt,s=rA,r=rt,o=FA,a=ut,c=n.DEFAULT_ANISOTROPY,l=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Ot(),this.name="",this.source=new Xi(e),this.mipmaps=[],this.mapping=A,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let A=e===void 0||typeof e=="string";if(!A&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),A||(e.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case St:e.x=e.x-Math.floor(e.x);break;case Mt:e.x=e.x<0?0:1;break;case Nn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case St:e.y=e.y-Math.floor(e.y);break;case Mt:e.y=e.y<0?0:1;break;case Nn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pA.DEFAULT_IMAGE=null;pA.DEFAULT_MAPPING=Sc;pA.DEFAULT_ANISOTROPY=1;var Le=class n{constructor(e=0,A=0,t=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=A,this.z=t,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,A,t,i){return this.x=e,this.y=A,this.z=t,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;case 2:this.z=A;break;case 3:this.w=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this.z=e.z+A.z,this.w=e.w+A.w,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this.z+=e.z*A,this.w+=e.w*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this.z=e.z-A.z,this.w=e.w-A.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let A=this.x,t=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*A+r[4]*t+r[8]*i+r[12]*s,this.y=r[1]*A+r[5]*t+r[9]*i+r[13]*s,this.z=r[2]*A+r[6]*t+r[10]*i+r[14]*s,this.w=r[3]*A+r[7]*t+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let A=Math.sqrt(1-e.w*e.w);return A<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/A,this.y=e.y/A,this.z=e.z/A),this}setAxisAngleFromRotationMatrix(e){let A,t,i,s,a=e.elements,c=a[0],l=a[4],h=a[8],u=a[1],f=a[5],m=a[9],g=a[2],p=a[6],d=a[10];if(Math.abs(l-u)<.01&&Math.abs(h-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;A=Math.PI;let w=(c+1)/2,v=(f+1)/2,R=(d+1)/2,E=(l+u)/4,P=(h+g)/4,I=(m+p)/4;return w>v&&w>R?w<.01?(t=0,i=.707106781,s=.707106781):(t=Math.sqrt(w),i=E/t,s=P/t):v>R?v<.01?(t=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),t=E/i,s=I/i):R<.01?(t=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),t=P/s,i=I/s),this.set(t,i,s,A),this}let M=Math.sqrt((p-m)*(p-m)+(h-g)*(h-g)+(u-l)*(u-l));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(h-g)/M,this.z=(u-l)/M,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let A=e.elements;return this.x=A[12],this.y=A[13],this.z=A[14],this.w=A[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,A){return this.x=He(this.x,e.x,A.x),this.y=He(this.y,e.y,A.y),this.z=He(this.z,e.z,A.z),this.w=He(this.w,e.w,A.w),this}clampScalar(e,A){return this.x=He(this.x,e,A),this.y=He(this.y,e,A),this.z=He(this.z,e,A),this.w=He(this.w,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(He(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this.z+=(e.z-this.z)*A,this.w+=(e.w-this.w)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this.z=e.z+(A.z-e.z)*t,this.w=e.w+(A.w-e.w)*t,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this.z=e[A+2],this.w=e[A+3],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e[A+2]=this.z,e[A+3]=this.w,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this.z=e.getZ(A),this.w=e.getW(A),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends pn{constructor(e=1,A=1,t={}){super(),this.isRenderTarget=!0,this.width=e,this.height=A,this.depth=t.depth?t.depth:1,this.scissor=new Le(0,0,e,A),this.scissorTest=!1,this.viewport=new Le(0,0,e,A);let i={width:e,height:A,depth:this.depth};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},t);let s=new pA(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);s.flipY=!1,s.generateMipmaps=t.generateMipmaps,s.internalFormat=t.internalFormat,this.textures=[];let r=t.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,A,t=1){if(this.width!==e||this.height!==A||this.depth!==t){this.width=e,this.height=A,this.depth=t;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=A,this.textures[i].image.depth=t;this.dispose()}this.viewport.set(0,0,e,A),this.scissor.set(0,0,e,A)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let A=0,t=e.textures.length;A<t;A++){this.textures[A]=e.textures[A].clone(),this.textures[A].isRenderTargetTexture=!0,this.textures[A].renderTarget=this;let i=Object.assign({},e.textures[A].image);this.textures[A].source=new Xi(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},CA=class extends io{constructor(e=1,A=1,t={}){super(e,A,t),this.isWebGLRenderTarget=!0}},qi=class extends pA{constructor(e=null,A=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:A,height:t,depth:i},this.magFilter=dA,this.minFilter=dA,this.wrapR=Mt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Us=class extends CA{constructor(e=1,A=1,t=1,i={}){super(e,A,i),this.isWebGLArrayRenderTarget=!0,this.depth=t,this.texture=new qi(null,e,A,t),this.texture.isRenderTargetTexture=!0}},so=class extends pA{constructor(e=null,A=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:A,height:t,depth:i},this.magFilter=dA,this.minFilter=dA,this.wrapR=Mt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wt=class{constructor(e=0,A=0,t=0,i=1){this.isQuaternion=!0,this._x=e,this._y=A,this._z=t,this._w=i}static slerpFlat(e,A,t,i,s,r,o){let a=t[i+0],c=t[i+1],l=t[i+2],h=t[i+3],u=s[r+0],f=s[r+1],m=s[r+2],g=s[r+3];if(o===0){e[A+0]=a,e[A+1]=c,e[A+2]=l,e[A+3]=h;return}if(o===1){e[A+0]=u,e[A+1]=f,e[A+2]=m,e[A+3]=g;return}if(h!==g||a!==u||c!==f||l!==m){let p=1-o,d=a*u+c*f+l*m+h*g,M=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let R=Math.sqrt(w),E=Math.atan2(R,d*M);p=Math.sin(p*E)/R,o=Math.sin(o*E)/R}let v=o*M;if(a=a*p+u*v,c=c*p+f*v,l=l*p+m*v,h=h*p+g*v,p===1-o){let R=1/Math.sqrt(a*a+c*c+l*l+h*h);a*=R,c*=R,l*=R,h*=R}}e[A]=a,e[A+1]=c,e[A+2]=l,e[A+3]=h}static multiplyQuaternionsFlat(e,A,t,i,s,r){let o=t[i],a=t[i+1],c=t[i+2],l=t[i+3],h=s[r],u=s[r+1],f=s[r+2],m=s[r+3];return e[A]=o*m+l*h+a*f-c*u,e[A+1]=a*m+l*u+c*h-o*f,e[A+2]=c*m+l*f+o*u-a*h,e[A+3]=l*m-o*h-a*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,A,t,i){return this._x=e,this._y=A,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,A=!0){let t=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,c=o(t/2),l=o(i/2),h=o(s/2),u=a(t/2),f=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=u*l*h+c*f*m,this._y=c*f*h-u*l*m,this._z=c*l*m+u*f*h,this._w=c*l*h-u*f*m;break;case"YXZ":this._x=u*l*h+c*f*m,this._y=c*f*h-u*l*m,this._z=c*l*m-u*f*h,this._w=c*l*h+u*f*m;break;case"ZXY":this._x=u*l*h-c*f*m,this._y=c*f*h+u*l*m,this._z=c*l*m+u*f*h,this._w=c*l*h-u*f*m;break;case"ZYX":this._x=u*l*h-c*f*m,this._y=c*f*h+u*l*m,this._z=c*l*m-u*f*h,this._w=c*l*h+u*f*m;break;case"YZX":this._x=u*l*h+c*f*m,this._y=c*f*h+u*l*m,this._z=c*l*m-u*f*h,this._w=c*l*h-u*f*m;break;case"XZY":this._x=u*l*h-c*f*m,this._y=c*f*h-u*l*m,this._z=c*l*m+u*f*h,this._w=c*l*h+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return A===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,A){let t=A/2,i=Math.sin(t);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(e){let A=e.elements,t=A[0],i=A[4],s=A[8],r=A[1],o=A[5],a=A[9],c=A[2],l=A[6],h=A[10],u=t+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-a)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(t>o&&t>h){let f=2*Math.sqrt(1+t-o-h);this._w=(l-a)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-t-h);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(a+l)/f}else{let f=2*Math.sqrt(1+h-t-o);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(a+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,A){let t=e.dot(A)+1;return t<Number.EPSILON?(t=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=t):(this._x=0,this._y=-e.z,this._z=e.y,this._w=t)):(this._x=e.y*A.z-e.z*A.y,this._y=e.z*A.x-e.x*A.z,this._z=e.x*A.y-e.y*A.x,this._w=t),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,A){let t=this.angleTo(e);if(t===0)return this;let i=Math.min(1,A/t);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,A){let t=e._x,i=e._y,s=e._z,r=e._w,o=A._x,a=A._y,c=A._z,l=A._w;return this._x=t*l+r*o+i*c-s*a,this._y=i*l+r*a+s*o-t*c,this._z=s*l+r*c+t*a-i*o,this._w=r*l-t*o-i*a-s*c,this._onChangeCallback(),this}slerp(e,A){if(A===0)return this;if(A===1)return this.copy(e);let t=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+t*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=t,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let f=1-A;return this._w=f*r+A*this._w,this._x=f*t+A*this._x,this._y=f*i+A*this._y,this._z=f*s+A*this._z,this.normalize(),this}let c=Math.sqrt(a),l=Math.atan2(c,o),h=Math.sin((1-A)*l)/c,u=Math.sin(A*l)/c;return this._w=r*h+this._w*u,this._x=t*h+this._x*u,this._y=i*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,A,t){return this.copy(e).slerp(A,t)}random(){let e=2*Math.PI*Math.random(),A=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(A),s*Math.cos(A))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,A=0){return this._x=e[A],this._y=e[A+1],this._z=e[A+2],this._w=e[A+3],this._onChangeCallback(),this}toArray(e=[],A=0){return e[A]=this._x,e[A+1]=this._y,e[A+2]=this._z,e[A+3]=this._w,e}fromBufferAttribute(e,A){return this._x=e.getX(A),this._y=e.getY(A),this._z=e.getZ(A),this._w=e.getW(A),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{constructor(e=0,A=0,t=0){n.prototype.isVector3=!0,this.x=e,this.y=A,this.z=t}set(e,A,t){return t===void 0&&(t=this.z),this.x=e,this.y=A,this.z=t,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,A){switch(e){case 0:this.x=A;break;case 1:this.y=A;break;case 2:this.z=A;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,A){return this.x=e.x+A.x,this.y=e.y+A.y,this.z=e.z+A.z,this}addScaledVector(e,A){return this.x+=e.x*A,this.y+=e.y*A,this.z+=e.z*A,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,A){return this.x=e.x-A.x,this.y=e.y-A.y,this.z=e.z-A.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,A){return this.x=e.x*A.x,this.y=e.y*A.y,this.z=e.z*A.z,this}applyEuler(e){return this.applyQuaternion(ih.setFromEuler(e))}applyAxisAngle(e,A){return this.applyQuaternion(ih.setFromAxisAngle(e,A))}applyMatrix3(e){let A=this.x,t=this.y,i=this.z,s=e.elements;return this.x=s[0]*A+s[3]*t+s[6]*i,this.y=s[1]*A+s[4]*t+s[7]*i,this.z=s[2]*A+s[5]*t+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let A=this.x,t=this.y,i=this.z,s=e.elements,r=1/(s[3]*A+s[7]*t+s[11]*i+s[15]);return this.x=(s[0]*A+s[4]*t+s[8]*i+s[12])*r,this.y=(s[1]*A+s[5]*t+s[9]*i+s[13])*r,this.z=(s[2]*A+s[6]*t+s[10]*i+s[14])*r,this}applyQuaternion(e){let A=this.x,t=this.y,i=this.z,s=e.x,r=e.y,o=e.z,a=e.w,c=2*(r*i-o*t),l=2*(o*A-s*i),h=2*(s*t-r*A);return this.x=A+a*c+r*h-o*l,this.y=t+a*l+o*c-s*h,this.z=i+a*h+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let A=this.x,t=this.y,i=this.z,s=e.elements;return this.x=s[0]*A+s[4]*t+s[8]*i,this.y=s[1]*A+s[5]*t+s[9]*i,this.z=s[2]*A+s[6]*t+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,A){return this.x=He(this.x,e.x,A.x),this.y=He(this.y,e.y,A.y),this.z=He(this.z,e.z,A.z),this}clampScalar(e,A){return this.x=He(this.x,e,A),this.y=He(this.y,e,A),this.z=He(this.z,e,A),this}clampLength(e,A){let t=this.length();return this.divideScalar(t||1).multiplyScalar(He(t,e,A))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,A){return this.x+=(e.x-this.x)*A,this.y+=(e.y-this.y)*A,this.z+=(e.z-this.z)*A,this}lerpVectors(e,A,t){return this.x=e.x+(A.x-e.x)*t,this.y=e.y+(A.y-e.y)*t,this.z=e.z+(A.z-e.z)*t,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,A){let t=e.x,i=e.y,s=e.z,r=A.x,o=A.y,a=A.z;return this.x=i*a-s*o,this.y=s*r-t*a,this.z=t*o-i*r,this}projectOnVector(e){let A=e.lengthSq();if(A===0)return this.set(0,0,0);let t=e.dot(this)/A;return this.copy(e).multiplyScalar(t)}projectOnPlane(e){return Oa.copy(this).projectOnVector(e),this.sub(Oa)}reflect(e){return this.sub(Oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let A=Math.sqrt(this.lengthSq()*e.lengthSq());if(A===0)return Math.PI/2;let t=this.dot(e)/A;return Math.acos(He(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let A=this.x-e.x,t=this.y-e.y,i=this.z-e.z;return A*A+t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,A,t){let i=Math.sin(A)*e;return this.x=i*Math.sin(t),this.y=Math.cos(A)*e,this.z=i*Math.cos(t),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,A,t){return this.x=e*Math.sin(A),this.y=t,this.z=e*Math.cos(A),this}setFromMatrixPosition(e){let A=e.elements;return this.x=A[12],this.y=A[13],this.z=A[14],this}setFromMatrixScale(e){let A=this.setFromMatrixColumn(e,0).length(),t=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=A,this.y=t,this.z=i,this}setFromMatrixColumn(e,A){return this.fromArray(e.elements,A*4)}setFromMatrix3Column(e,A){return this.fromArray(e.elements,A*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,A=0){return this.x=e[A],this.y=e[A+1],this.z=e[A+2],this}toArray(e=[],A=0){return e[A]=this.x,e[A+1]=this.y,e[A+2]=this.z,e}fromBufferAttribute(e,A){return this.x=e.getX(A),this.y=e.getY(A),this.z=e.getZ(A),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,A=Math.random()*2-1,t=Math.sqrt(1-A*A);return this.x=t*Math.cos(e),this.y=A,this.z=t*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new C,ih=new wt,lt=class{constructor(e=new C(1/0,1/0,1/0),A=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=A}set(e,A){return this.min.copy(e),this.max.copy(A),this}setFromArray(e){this.makeEmpty();for(let A=0,t=e.length;A<t;A+=3)this.expandByPoint(Ut.fromArray(e,A));return this}setFromBufferAttribute(e){this.makeEmpty();for(let A=0,t=e.count;A<t;A++)this.expandByPoint(Ut.fromBufferAttribute(e,A));return this}setFromPoints(e){this.makeEmpty();for(let A=0,t=e.length;A<t;A++)this.expandByPoint(e[A]);return this}setFromCenterAndSize(e,A){let t=Ut.copy(A).multiplyScalar(.5);return this.min.copy(e).sub(t),this.max.copy(e).add(t),this}setFromObject(e,A=!1){return this.makeEmpty(),this.expandByObject(e,A)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,A=!1){e.updateWorldMatrix(!1,!1);let t=e.geometry;if(t!==void 0){let s=t.getAttribute("position");if(A===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Ut):Ut.fromBufferAttribute(s,r),Ut.applyMatrix4(e.matrixWorld),this.expandByPoint(Ut);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cr.copy(e.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)),Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],A);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,A){return A.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ut),Ut.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let A,t;return e.normal.x>0?(A=e.normal.x*this.min.x,t=e.normal.x*this.max.x):(A=e.normal.x*this.max.x,t=e.normal.x*this.min.x),e.normal.y>0?(A+=e.normal.y*this.min.y,t+=e.normal.y*this.max.y):(A+=e.normal.y*this.max.y,t+=e.normal.y*this.min.y),e.normal.z>0?(A+=e.normal.z*this.min.z,t+=e.normal.z*this.max.z):(A+=e.normal.z*this.max.z,t+=e.normal.z*this.min.z),A<=-e.constant&&t>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ms),Dr.subVectors(this.max,Ms),Pi.subVectors(e.a,Ms),Ci.subVectors(e.b,Ms),Di.subVectors(e.c,Ms),Pn.subVectors(Ci,Pi),Cn.subVectors(Di,Ci),Qn.subVectors(Pi,Di);let A=[0,-Pn.z,Pn.y,0,-Cn.z,Cn.y,0,-Qn.z,Qn.y,Pn.z,0,-Pn.x,Cn.z,0,-Cn.x,Qn.z,0,-Qn.x,-Pn.y,Pn.x,0,-Cn.y,Cn.x,0,-Qn.y,Qn.x,0];return!Ha(A,Pi,Ci,Di,Dr)||(A=[1,0,0,0,1,0,0,0,1],!Ha(A,Pi,Ci,Di,Dr))?!1:(Ir.crossVectors(Pn,Cn),A=[Ir.x,Ir.y,Ir.z],Ha(A,Pi,Ci,Di,Dr))}clampPoint(e,A){return A.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ut).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ut).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},rn=[new C,new C,new C,new C,new C,new C,new C,new C],Ut=new C,Cr=new lt,Pi=new C,Ci=new C,Di=new C,Pn=new C,Cn=new C,Qn=new C,Ms=new C,Dr=new C,Ir=new C,ei=new C;function Ha(n,e,A,t,i){for(let s=0,r=n.length-3;s<=r;s+=3){ei.fromArray(n,s);let o=i.x*Math.abs(ei.x)+i.y*Math.abs(ei.y)+i.z*Math.abs(ei.z),a=e.dot(ei),c=A.dot(ei),l=t.dot(ei);if(Math.max(-Math.max(a,c,l),Math.min(a,c,l))>o)return!1}return!0}var ld=new lt,Ss=new C,za=new C,At=class{constructor(e=new C,A=-1){this.isSphere=!0,this.center=e,this.radius=A}set(e,A){return this.center.copy(e),this.radius=A,this}setFromPoints(e,A){let t=this.center;A!==void 0?t.copy(A):ld.setFromPoints(e).getCenter(t);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,t.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let A=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=A*A}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,A){let t=this.center.distanceToSquared(e);return A.copy(e),t>this.radius*this.radius&&(A.sub(this.center).normalize(),A.multiplyScalar(this.radius).add(this.center)),A}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let A=Ss.lengthSq();if(A>this.radius*this.radius){let t=Math.sqrt(A),i=(t-this.radius)*.5;this.center.addScaledVector(Ss,i/t),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(za)),this.expandByPoint(Ss.copy(e.center).sub(za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},on=new C,ka=new C,Lr=new C,Dn=new C,Va=new C,Ur=new C,Ga=new C,ci=class{constructor(e=new C,A=new C(0,0,-1)){this.origin=e,this.direction=A}set(e,A){return this.origin.copy(e),this.direction.copy(A),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,A){return A.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,on)),this}closestPointToPoint(e,A){A.subVectors(e,this.origin);let t=A.dot(this.direction);return t<0?A.copy(this.origin):A.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let A=on.subVectors(e,this.origin).dot(this.direction);return A<0?this.origin.distanceToSquared(e):(on.copy(this.origin).addScaledVector(this.direction,A),on.distanceToSquared(e))}distanceSqToSegment(e,A,t,i){ka.copy(e).add(A).multiplyScalar(.5),Lr.copy(A).sub(e).normalize(),Dn.copy(this.origin).sub(ka);let s=e.distanceTo(A)*.5,r=-this.direction.dot(Lr),o=Dn.dot(this.direction),a=-Dn.dot(Lr),c=Dn.lengthSq(),l=Math.abs(1-r*r),h,u,f,m;if(l>0)if(h=r*a-o,u=r*o-a,m=s*l,h>=0)if(u>=-m)if(u<=m){let g=1/l;h*=g,u*=g,f=h*(h+r*u+2*o)+u*(r*h+u+2*a)+c}else u=s,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*a)+c;else u=-s,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*a)+c;else u<=-m?(h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),f=-h*h+u*(u+2*a)+c):u<=m?(h=0,u=Math.min(Math.max(-s,-a),s),f=u*(u+2*a)+c):(h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),f=-h*h+u*(u+2*a)+c);else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*a)+c;return t&&t.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ka).addScaledVector(Lr,u),f}intersectSphere(e,A){on.subVectors(e.center,this.origin);let t=on.dot(this.direction),i=on.dot(on)-t*t,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=t-r,a=t+r;return a<0?null:o<0?this.at(a,A):this.at(o,A)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let A=e.normal.dot(this.direction);if(A===0)return e.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(e.normal)+e.constant)/A;return t>=0?t:null}intersectPlane(e,A){let t=this.distanceToPlane(e);return t===null?null:this.at(t,A)}intersectsPlane(e){let A=e.distanceToPoint(this.origin);return A===0||e.normal.dot(this.direction)*A<0}intersectBox(e,A){let t,i,s,r,o,a,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(t=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(t=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),l>=0?(s=(e.min.y-u.y)*l,r=(e.max.y-u.y)*l):(s=(e.max.y-u.y)*l,r=(e.min.y-u.y)*l),t>r||s>i||((s>t||isNaN(t))&&(t=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-u.z)*h,a=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,a=(e.min.z-u.z)*h),t>a||o>i)||((o>t||t!==t)&&(t=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(t>=0?t:i,A)}intersectsBox(e){return this.intersectBox(e,on)!==null}intersectTriangle(e,A,t,i,s){Va.subVectors(A,e),Ur.subVectors(t,e),Ga.crossVectors(Va,Ur);let r=this.direction.dot(Ga),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Dn.subVectors(this.origin,e);let a=o*this.direction.dot(Ur.crossVectors(Dn,Ur));if(a<0)return null;let c=o*this.direction.dot(Va.cross(Dn));if(c<0||a+c>r)return null;let l=-o*Dn.dot(Ga);return l<0?null:this.at(l/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class n{constructor(e,A,t,i,s,r,o,a,c,l,h,u,f,m,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,A,t,i,s,r,o,a,c,l,h,u,f,m,g,p)}set(e,A,t,i,s,r,o,a,c,l,h,u,f,m,g,p){let d=this.elements;return d[0]=e,d[4]=A,d[8]=t,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=a,d[2]=c,d[6]=l,d[10]=h,d[14]=u,d[3]=f,d[7]=m,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let A=this.elements,t=e.elements;return A[0]=t[0],A[1]=t[1],A[2]=t[2],A[3]=t[3],A[4]=t[4],A[5]=t[5],A[6]=t[6],A[7]=t[7],A[8]=t[8],A[9]=t[9],A[10]=t[10],A[11]=t[11],A[12]=t[12],A[13]=t[13],A[14]=t[14],A[15]=t[15],this}copyPosition(e){let A=this.elements,t=e.elements;return A[12]=t[12],A[13]=t[13],A[14]=t[14],this}setFromMatrix3(e){let A=e.elements;return this.set(A[0],A[3],A[6],0,A[1],A[4],A[7],0,A[2],A[5],A[8],0,0,0,0,1),this}extractBasis(e,A,t){return e.setFromMatrixColumn(this,0),A.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(e,A,t){return this.set(e.x,A.x,t.x,0,e.y,A.y,t.y,0,e.z,A.z,t.z,0,0,0,0,1),this}extractRotation(e){let A=this.elements,t=e.elements,i=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),r=1/Ii.setFromMatrixColumn(e,2).length();return A[0]=t[0]*i,A[1]=t[1]*i,A[2]=t[2]*i,A[3]=0,A[4]=t[4]*s,A[5]=t[5]*s,A[6]=t[6]*s,A[7]=0,A[8]=t[8]*r,A[9]=t[9]*r,A[10]=t[10]*r,A[11]=0,A[12]=0,A[13]=0,A[14]=0,A[15]=1,this}makeRotationFromEuler(e){let A=this.elements,t=e.x,i=e.y,s=e.z,r=Math.cos(t),o=Math.sin(t),a=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*l,f=r*h,m=o*l,g=o*h;A[0]=a*l,A[4]=-a*h,A[8]=c,A[1]=f+m*c,A[5]=u-g*c,A[9]=-o*a,A[2]=g-u*c,A[6]=m+f*c,A[10]=r*a}else if(e.order==="YXZ"){let u=a*l,f=a*h,m=c*l,g=c*h;A[0]=u+g*o,A[4]=m*o-f,A[8]=r*c,A[1]=r*h,A[5]=r*l,A[9]=-o,A[2]=f*o-m,A[6]=g+u*o,A[10]=r*a}else if(e.order==="ZXY"){let u=a*l,f=a*h,m=c*l,g=c*h;A[0]=u-g*o,A[4]=-r*h,A[8]=m+f*o,A[1]=f+m*o,A[5]=r*l,A[9]=g-u*o,A[2]=-r*c,A[6]=o,A[10]=r*a}else if(e.order==="ZYX"){let u=r*l,f=r*h,m=o*l,g=o*h;A[0]=a*l,A[4]=m*c-f,A[8]=u*c+g,A[1]=a*h,A[5]=g*c+u,A[9]=f*c-m,A[2]=-c,A[6]=o*a,A[10]=r*a}else if(e.order==="YZX"){let u=r*a,f=r*c,m=o*a,g=o*c;A[0]=a*l,A[4]=g-u*h,A[8]=m*h+f,A[1]=h,A[5]=r*l,A[9]=-o*l,A[2]=-c*l,A[6]=f*h+m,A[10]=u-g*h}else if(e.order==="XZY"){let u=r*a,f=r*c,m=o*a,g=o*c;A[0]=a*l,A[4]=-h,A[8]=c*l,A[1]=u*h+g,A[5]=r*l,A[9]=f*h-m,A[2]=m*h-f,A[6]=o*l,A[10]=g*h+u}return A[3]=0,A[7]=0,A[11]=0,A[12]=0,A[13]=0,A[14]=0,A[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hd,e,ud)}lookAt(e,A,t){let i=this.elements;return at.subVectors(e,A),at.lengthSq()===0&&(at.z=1),at.normalize(),In.crossVectors(t,at),In.lengthSq()===0&&(Math.abs(t.z)===1?at.x+=1e-4:at.z+=1e-4,at.normalize(),In.crossVectors(t,at)),In.normalize(),Br.crossVectors(at,In),i[0]=In.x,i[4]=Br.x,i[8]=at.x,i[1]=In.y,i[5]=Br.y,i[9]=at.y,i[2]=In.z,i[6]=Br.z,i[10]=at.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,A){let t=e.elements,i=A.elements,s=this.elements,r=t[0],o=t[4],a=t[8],c=t[12],l=t[1],h=t[5],u=t[9],f=t[13],m=t[2],g=t[6],p=t[10],d=t[14],M=t[3],w=t[7],v=t[11],R=t[15],E=i[0],P=i[4],I=i[8],S=i[12],x=i[1],T=i[5],N=i[9],F=i[13],V=i[2],K=i[6],W=i[10],q=i[14],z=i[3],ee=i[7],ae=i[11],ge=i[15];return s[0]=r*E+o*x+a*V+c*z,s[4]=r*P+o*T+a*K+c*ee,s[8]=r*I+o*N+a*W+c*ae,s[12]=r*S+o*F+a*q+c*ge,s[1]=l*E+h*x+u*V+f*z,s[5]=l*P+h*T+u*K+f*ee,s[9]=l*I+h*N+u*W+f*ae,s[13]=l*S+h*F+u*q+f*ge,s[2]=m*E+g*x+p*V+d*z,s[6]=m*P+g*T+p*K+d*ee,s[10]=m*I+g*N+p*W+d*ae,s[14]=m*S+g*F+p*q+d*ge,s[3]=M*E+w*x+v*V+R*z,s[7]=M*P+w*T+v*K+R*ee,s[11]=M*I+w*N+v*W+R*ae,s[15]=M*S+w*F+v*q+R*ge,this}multiplyScalar(e){let A=this.elements;return A[0]*=e,A[4]*=e,A[8]*=e,A[12]*=e,A[1]*=e,A[5]*=e,A[9]*=e,A[13]*=e,A[2]*=e,A[6]*=e,A[10]*=e,A[14]*=e,A[3]*=e,A[7]*=e,A[11]*=e,A[15]*=e,this}determinant(){let e=this.elements,A=e[0],t=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],c=e[13],l=e[2],h=e[6],u=e[10],f=e[14],m=e[3],g=e[7],p=e[11],d=e[15];return m*(+s*a*h-i*c*h-s*o*u+t*c*u+i*o*f-t*a*f)+g*(+A*a*f-A*c*u+s*r*u-i*r*f+i*c*l-s*a*l)+p*(+A*c*h-A*o*f-s*r*h+t*r*f+s*o*l-t*c*l)+d*(-i*o*l-A*a*h+A*o*u+i*r*h-t*r*u+t*a*l)}transpose(){let e=this.elements,A;return A=e[1],e[1]=e[4],e[4]=A,A=e[2],e[2]=e[8],e[8]=A,A=e[6],e[6]=e[9],e[9]=A,A=e[3],e[3]=e[12],e[12]=A,A=e[7],e[7]=e[13],e[13]=A,A=e[11],e[11]=e[14],e[14]=A,this}setPosition(e,A,t){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=A,i[14]=t),this}invert(){let e=this.elements,A=e[0],t=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],h=e[9],u=e[10],f=e[11],m=e[12],g=e[13],p=e[14],d=e[15],M=h*p*c-g*u*c+g*a*f-o*p*f-h*a*d+o*u*d,w=m*u*c-l*p*c-m*a*f+r*p*f+l*a*d-r*u*d,v=l*g*c-m*h*c+m*o*f-r*g*f-l*o*d+r*h*d,R=m*h*a-l*g*a-m*o*u+r*g*u+l*o*p-r*h*p,E=A*M+t*w+i*v+s*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=M*P,e[1]=(g*u*s-h*p*s-g*i*f+t*p*f+h*i*d-t*u*d)*P,e[2]=(o*p*s-g*a*s+g*i*c-t*p*c-o*i*d+t*a*d)*P,e[3]=(h*a*s-o*u*s-h*i*c+t*u*c+o*i*f-t*a*f)*P,e[4]=w*P,e[5]=(l*p*s-m*u*s+m*i*f-A*p*f-l*i*d+A*u*d)*P,e[6]=(m*a*s-r*p*s-m*i*c+A*p*c+r*i*d-A*a*d)*P,e[7]=(r*u*s-l*a*s+l*i*c-A*u*c-r*i*f+A*a*f)*P,e[8]=v*P,e[9]=(m*h*s-l*g*s-m*t*f+A*g*f+l*t*d-A*h*d)*P,e[10]=(r*g*s-m*o*s+m*t*c-A*g*c-r*t*d+A*o*d)*P,e[11]=(l*o*s-r*h*s-l*t*c+A*h*c+r*t*f-A*o*f)*P,e[12]=R*P,e[13]=(l*g*i-m*h*i+m*t*u-A*g*u-l*t*p+A*h*p)*P,e[14]=(m*o*i-r*g*i-m*t*a+A*g*a+r*t*p-A*o*p)*P,e[15]=(r*h*i-l*o*i+l*t*a-A*h*a-r*t*u+A*o*u)*P,this}scale(e){let A=this.elements,t=e.x,i=e.y,s=e.z;return A[0]*=t,A[4]*=i,A[8]*=s,A[1]*=t,A[5]*=i,A[9]*=s,A[2]*=t,A[6]*=i,A[10]*=s,A[3]*=t,A[7]*=i,A[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,A=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],t=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(A,t,i))}makeTranslation(e,A,t){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,A,0,0,1,t,0,0,0,1),this}makeRotationX(e){let A=Math.cos(e),t=Math.sin(e);return this.set(1,0,0,0,0,A,-t,0,0,t,A,0,0,0,0,1),this}makeRotationY(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,0,t,0,0,1,0,0,-t,0,A,0,0,0,0,1),this}makeRotationZ(e){let A=Math.cos(e),t=Math.sin(e);return this.set(A,-t,0,0,t,A,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,A){let t=Math.cos(A),i=Math.sin(A),s=1-t,r=e.x,o=e.y,a=e.z,c=s*r,l=s*o;return this.set(c*r+t,c*o-i*a,c*a+i*o,0,c*o+i*a,l*o+t,l*a-i*r,0,c*a-i*o,l*a+i*r,s*a*a+t,0,0,0,0,1),this}makeScale(e,A,t){return this.set(e,0,0,0,0,A,0,0,0,0,t,0,0,0,0,1),this}makeShear(e,A,t,i,s,r){return this.set(1,t,s,0,e,1,r,0,A,i,1,0,0,0,0,1),this}compose(e,A,t){let i=this.elements,s=A._x,r=A._y,o=A._z,a=A._w,c=s+s,l=r+r,h=o+o,u=s*c,f=s*l,m=s*h,g=r*l,p=r*h,d=o*h,M=a*c,w=a*l,v=a*h,R=t.x,E=t.y,P=t.z;return i[0]=(1-(g+d))*R,i[1]=(f+v)*R,i[2]=(m-w)*R,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(u+d))*E,i[6]=(p+M)*E,i[7]=0,i[8]=(m+w)*P,i[9]=(p-M)*P,i[10]=(1-(u+g))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,A,t){let i=this.elements,s=Ii.set(i[0],i[1],i[2]).length(),r=Ii.set(i[4],i[5],i[6]).length(),o=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Bt.copy(this);let c=1/s,l=1/r,h=1/o;return Bt.elements[0]*=c,Bt.elements[1]*=c,Bt.elements[2]*=c,Bt.elements[4]*=l,Bt.elements[5]*=l,Bt.elements[6]*=l,Bt.elements[8]*=h,Bt.elements[9]*=h,Bt.elements[10]*=h,A.setFromRotationMatrix(Bt),t.x=s,t.y=r,t.z=o,this}makePerspective(e,A,t,i,s,r,o=qt){let a=this.elements,c=2*s/(A-e),l=2*s/(t-i),h=(A+e)/(A-e),u=(t+i)/(t-i),f,m;if(o===qt)f=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===Ls)f=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=l,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,A,t,i,s,r,o=qt){let a=this.elements,c=1/(A-e),l=1/(t-i),h=1/(r-s),u=(A+e)*c,f=(t+i)*l,m,g;if(o===qt)m=(r+s)*h,g=-2*h;else if(o===Ls)m=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-u,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=g,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let A=this.elements,t=e.elements;for(let i=0;i<16;i++)if(A[i]!==t[i])return!1;return!0}fromArray(e,A=0){for(let t=0;t<16;t++)this.elements[t]=e[t+A];return this}toArray(e=[],A=0){let t=this.elements;return e[A]=t[0],e[A+1]=t[1],e[A+2]=t[2],e[A+3]=t[3],e[A+4]=t[4],e[A+5]=t[5],e[A+6]=t[6],e[A+7]=t[7],e[A+8]=t[8],e[A+9]=t[9],e[A+10]=t[10],e[A+11]=t[11],e[A+12]=t[12],e[A+13]=t[13],e[A+14]=t[14],e[A+15]=t[15],e}},Ii=new C,Bt=new Ee,hd=new C(0,0,0),ud=new C(1,1,1),In=new C,Br=new C,at=new C,sh=new Ee,rh=new wt,zt=class n{constructor(e=0,A=0,t=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=A,this._z=t,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,A,t,i=this._order){return this._x=e,this._y=A,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,A=this._order,t=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],c=i[5],l=i[9],h=i[2],u=i[6],f=i[10];switch(A){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-He(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+A)}return this._order=A,t===!0&&this._onChangeCallback(),this}setFromQuaternion(e,A,t){return sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sh,A,t)}setFromVector3(e,A=this._order){return this.set(e.x,e.y,e.z,A)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],A=0){return e[A]=this._x,e[A+1]=this._y,e[A+2]=this._z,e[A+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zt.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,oh=new C,Li=new wt,an=new Ee,Nr=new C,ws=new C,dd=new C,pd=new wt,ah=new C(1,0,0),ch=new C(0,1,0),lh=new C(0,0,1),hh={type:"added"},md={type:"removed"},Ui={type:"childadded",child:null},Wa={type:"childremoved",child:null},hA=class n extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Ot(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,A=new zt,t=new wt,i=new C(1,1,1);function s(){t.setFromEuler(A,!1)}function r(){A.setFromQuaternion(t,void 0,!1)}A._onChange(s),t._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:A},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ue}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,A){this.quaternion.setFromAxisAngle(e,A)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,A){return Li.setFromAxisAngle(e,A),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,A){return Li.setFromAxisAngle(e,A),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(ah,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(lh,e)}translateOnAxis(e,A){return oh.copy(e).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(A)),this}translateX(e){return this.translateOnAxis(ah,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,A,t){e.isVector3?Nr.copy(e):Nr.set(e,A,t);let i=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(ws,Nr,this.up):an.lookAt(Nr,ws,this.up),this.quaternion.setFromRotationMatrix(an),i&&(an.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(an),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.add(arguments[A]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let A=this.children.indexOf(e);return A!==-1&&(e.parent=null,this.children.splice(A,1),e.dispatchEvent(md),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,A){if(this[e]===A)return this;for(let t=0,i=this.children.length;t<i;t++){let r=this.children[t].getObjectByProperty(e,A);if(r!==void 0)return r}}getObjectsByProperty(e,A,t=[]){this[e]===A&&t.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,A,t);return t}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let A=this.matrixWorld.elements;return e.set(A[8],A[9],A[10]).normalize()}raycast(){}traverse(e){e(this);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].traverseVisible(e)}traverseAncestors(e){let A=this.parent;A!==null&&(e(A),A.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let A=this.children;for(let t=0,i=A.length;t<i;t++)A[t].updateMatrixWorld(e)}updateWorldMatrix(e,A){let t=this.parent;if(e===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),A===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let A=e===void 0||typeof e=="string",t={};A&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,l=a.length;c<l;c++){let h=a[c];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(A){let o=r(e.geometries),a=r(e.materials),c=r(e.textures),l=r(e.images),h=r(e.shapes),u=r(e.skeletons),f=r(e.animations),m=r(e.nodes);o.length>0&&(t.geometries=o),a.length>0&&(t.materials=a),c.length>0&&(t.textures=c),l.length>0&&(t.images=l),h.length>0&&(t.shapes=h),u.length>0&&(t.skeletons=u),f.length>0&&(t.animations=f),m.length>0&&(t.nodes=m)}return t.object=i,t;function r(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,A=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),A===!0)for(let t=0;t<e.children.length;t++){let i=e.children[t];this.add(i.clone())}return this}};hA.DEFAULT_UP=new C(0,1,0);hA.DEFAULT_MATRIX_AUTO_UPDATE=!0;hA.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=new C,cn=new C,Xa=new C,ln=new C,Bi=new C,Ni=new C,uh=new C,qa=new C,Ya=new C,Za=new C,Ka=new Le,$a=new Le,Ja=new Le,Bn=class n{constructor(e=new C,A=new C,t=new C){this.a=e,this.b=A,this.c=t}static getNormal(e,A,t,i){i.subVectors(t,A),Nt.subVectors(e,A),i.cross(Nt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,A,t,i,s){Nt.subVectors(i,A),cn.subVectors(t,A),Xa.subVectors(e,A);let r=Nt.dot(Nt),o=Nt.dot(cn),a=Nt.dot(Xa),c=cn.dot(cn),l=cn.dot(Xa),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,f=(c*a-o*l)*u,m=(r*l-o*a)*u;return s.set(1-f-m,m,f)}static containsPoint(e,A,t,i){return this.getBarycoord(e,A,t,i,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(e,A,t,i,s,r,o,a){return this.getBarycoord(e,A,t,i,ln)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ln.x),a.addScaledVector(r,ln.y),a.addScaledVector(o,ln.z),a)}static getInterpolatedAttribute(e,A,t,i,s,r){return Ka.setScalar(0),$a.setScalar(0),Ja.setScalar(0),Ka.fromBufferAttribute(e,A),$a.fromBufferAttribute(e,t),Ja.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ka,s.x),r.addScaledVector($a,s.y),r.addScaledVector(Ja,s.z),r}static isFrontFacing(e,A,t,i){return Nt.subVectors(t,A),cn.subVectors(e,A),Nt.cross(cn).dot(i)<0}set(e,A,t){return this.a.copy(e),this.b.copy(A),this.c.copy(t),this}setFromPointsAndIndices(e,A,t,i){return this.a.copy(e[A]),this.b.copy(e[t]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,A,t,i){return this.a.fromBufferAttribute(e,A),this.b.fromBufferAttribute(e,t),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nt.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Nt.cross(cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,A){return n.getBarycoord(e,this.a,this.b,this.c,A)}getInterpolation(e,A,t,i,s){return n.getInterpolation(e,this.a,this.b,this.c,A,t,i,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,A){let t=this.a,i=this.b,s=this.c,r,o;Bi.subVectors(i,t),Ni.subVectors(s,t),qa.subVectors(e,t);let a=Bi.dot(qa),c=Ni.dot(qa);if(a<=0&&c<=0)return A.copy(t);Ya.subVectors(e,i);let l=Bi.dot(Ya),h=Ni.dot(Ya);if(l>=0&&h<=l)return A.copy(i);let u=a*h-l*c;if(u<=0&&a>=0&&l<=0)return r=a/(a-l),A.copy(t).addScaledVector(Bi,r);Za.subVectors(e,s);let f=Bi.dot(Za),m=Ni.dot(Za);if(m>=0&&f<=m)return A.copy(s);let g=f*c-a*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),A.copy(t).addScaledVector(Ni,o);let p=l*m-f*h;if(p<=0&&h-l>=0&&f-m>=0)return uh.subVectors(s,i),o=(h-l)/(h-l+(f-m)),A.copy(i).addScaledVector(uh,o);let d=1/(p+g+u);return r=g*d,o=u*d,A.copy(t).addScaledVector(Bi,r).addScaledVector(Ni,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function ja(n,e,A){return A<0&&(A+=1),A>1&&(A-=1),A<1/6?n+(e-n)*6*A:A<1/2?e:A<2/3?n+(e-n)*6*(2/3-A):n}var ye=class{constructor(e,A,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,A,t)}set(e,A,t){if(A===void 0&&t===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,A,t);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,A=vA){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.toWorkingColorSpace(this,A),this}setRGB(e,A,t,i=Ve.workingColorSpace){return this.r=e,this.g=A,this.b=t,Ve.toWorkingColorSpace(this,i),this}setHSL(e,A,t,i=Ve.workingColorSpace){if(e=Uc(e,1),A=He(A,0,1),t=He(t,0,1),A===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+A):t+A-t*A,r=2*t-s;this.r=ja(r,s,e+1/3),this.g=ja(r,s,e),this.b=ja(r,s,e-1/3)}return Ve.toWorkingColorSpace(this,i),this}setStyle(e,A=vA){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,A);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,A);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,A);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,A);if(r===6)return this.setHex(parseInt(s,16),A);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,A);return this}setColorName(e,A=vA){let t=bu[e.toLowerCase()];return t!==void 0?this.setHex(t,A):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vA){return Ve.fromWorkingColorSpace(XA.copy(this),e),Math.round(He(XA.r*255,0,255))*65536+Math.round(He(XA.g*255,0,255))*256+Math.round(He(XA.b*255,0,255))}getHexString(e=vA){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,A=Ve.workingColorSpace){Ve.fromWorkingColorSpace(XA.copy(this),A);let t=XA.r,i=XA.g,s=XA.b,r=Math.max(t,i,s),o=Math.min(t,i,s),a,c,l=(o+r)/2;if(o===r)a=0,c=0;else{let h=r-o;switch(c=l<=.5?h/(r+o):h/(2-r-o),r){case t:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-t)/h+2;break;case s:a=(t-i)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=l,e}getRGB(e,A=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(XA.copy(this),A),e.r=XA.r,e.g=XA.g,e.b=XA.b,e}getStyle(e=vA){Ve.fromWorkingColorSpace(XA.copy(this),e);let A=XA.r,t=XA.g,i=XA.b;return e!==vA?`color(${e} ${A.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(A*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(e,A,t){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+A,Ln.l+t)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,A){return this.r=e.r+A.r,this.g=e.g+A.g,this.b=e.b+A.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,A){return this.r+=(e.r-this.r)*A,this.g+=(e.g-this.g)*A,this.b+=(e.b-this.b)*A,this}lerpColors(e,A,t){return this.r=e.r+(A.r-e.r)*t,this.g=e.g+(A.g-e.g)*t,this.b=e.b+(A.b-e.b)*t,this}lerpHSL(e,A){this.getHSL(Ln),e.getHSL(Fr);let t=Ds(Ln.h,Fr.h,A),i=Ds(Ln.s,Fr.s,A),s=Ds(Ln.l,Fr.l,A);return this.setHSL(t,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let A=this.r,t=this.g,i=this.b,s=e.elements;return this.r=s[0]*A+s[3]*t+s[6]*i,this.g=s[1]*A+s[4]*t+s[7]*i,this.b=s[2]*A+s[5]*t+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,A=0){return this.r=e[A],this.g=e[A+1],this.b=e[A+2],this}toArray(e=[],A=0){return e[A]=this.r,e[A+1]=this.g,e[A+2]=this.b,e}fromBufferAttribute(e,A){return this.r=e.getX(A),this.g=e.getY(A),this.b=e.getZ(A),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},XA=new ye;ye.NAMES=bu;var gd=0,tt=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ot(),this.name="",this.type="Material",this.blending=ii,this.side=Ht,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Vi,this.blendEquation=Yt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ni,this.stencilZFail=ni,this.stencilZPass=ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let A in e){let t=e[A];if(t===void 0){console.warn(`THREE.Material: parameter '${A}' has value of undefined.`);continue}let i=this[A];if(i===void 0){console.warn(`THREE.Material: '${A}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[A]=t}}toJSON(e){let A=e===void 0||typeof e=="string";A&&(e={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(e).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(e).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(e).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(e).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(e).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==ii&&(t.blending=this.blending),this.side!==Ht&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==Ao&&(t.blendSrc=this.blendSrc),this.blendDst!==Vi&&(t.blendDst=this.blendDst),this.blendEquation!==Yt&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ni&&(t.stencilFail=this.stencilFail),this.stencilZFail!==ni&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==ni&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(A){let s=i(e.textures),r=i(e.images);s.length>0&&(t.textures=s),r.length>0&&(t.images=r)}return t}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let A=e.clippingPlanes,t=null;if(A!==null){let i=A.length;t=new Array(i);for(let s=0;s!==i;++s)t[s]=A[s].clone()}return this.clippingPlanes=t,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nt=class extends tt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},un=_d();function _d(){let n=new ArrayBuffer(4),e=new Float32Array(n),A=new Uint32Array(n),t=new Uint32Array(512),i=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(t[a]=0,t[a|256]=32768,i[a]=24,i[a|256]=24):c<-14?(t[a]=1024>>-c-14,t[a|256]=1024>>-c-14|32768,i[a]=-c-1,i[a|256]=-c-1):c<=15?(t[a]=c+15<<10,t[a|256]=c+15<<10|32768,i[a]=13,i[a|256]=13):c<128?(t[a]=31744,t[a|256]=64512,i[a]=24,i[a|256]=24):(t[a]=31744,t[a|256]=64512,i[a]=13,i[a|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,l=0;for(;(c&8388608)===0;)c<<=1,l-=8388608;c&=-8388609,l+=947912704,s[a]=c|l}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)r[a]=a<<23;r[31]=1199570944,r[32]=2147483648;for(let a=33;a<63;++a)r[a]=2147483648+(a-32<<23);r[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(o[a]=1024);return{floatView:e,uint32View:A,baseTable:t,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:o}}function xd(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=He(n,-65504,65504),un.floatView[0]=n;let e=un.uint32View[0],A=e>>23&511;return un.baseTable[A]+((e&8388607)>>un.shiftTable[A])}function vd(n){let e=n>>10;return un.uint32View[0]=un.mantissaTable[un.offsetTable[e]+(n&1023)]+un.exponentTable[e],un.floatView[0]}var Ns=class{static toHalfFloat(e){return xd(e)}static fromHalfFloat(e){return vd(e)}},EA=new C,Or=new we,yd=0,sA=class{constructor(e,A,t=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=e,this.itemSize=A,this.count=e!==void 0?e.length/A:0,this.normalized=t,this.usage=to,this.updateRanges=[],this.gpuType=Tt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,A){this.updateRanges.push({start:e,count:A})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,A,t){e*=this.itemSize,t*=A.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=A.array[t+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let A=0,t=this.count;A<t;A++)Or.fromBufferAttribute(this,A),Or.applyMatrix3(e),this.setXY(A,Or.x,Or.y);else if(this.itemSize===3)for(let A=0,t=this.count;A<t;A++)EA.fromBufferAttribute(this,A),EA.applyMatrix3(e),this.setXYZ(A,EA.x,EA.y,EA.z);return this}applyMatrix4(e){for(let A=0,t=this.count;A<t;A++)EA.fromBufferAttribute(this,A),EA.applyMatrix4(e),this.setXYZ(A,EA.x,EA.y,EA.z);return this}applyNormalMatrix(e){for(let A=0,t=this.count;A<t;A++)EA.fromBufferAttribute(this,A),EA.applyNormalMatrix(e),this.setXYZ(A,EA.x,EA.y,EA.z);return this}transformDirection(e){for(let A=0,t=this.count;A<t;A++)EA.fromBufferAttribute(this,A),EA.transformDirection(e),this.setXYZ(A,EA.x,EA.y,EA.z);return this}set(e,A=0){return this.array.set(e,A),this}getComponent(e,A){let t=this.array[e*this.itemSize+A];return this.normalized&&(t=Ft(t,this.array)),t}setComponent(e,A,t){return this.normalized&&(t=tA(t,this.array)),this.array[e*this.itemSize+A]=t,this}getX(e){let A=this.array[e*this.itemSize];return this.normalized&&(A=Ft(A,this.array)),A}setX(e,A){return this.normalized&&(A=tA(A,this.array)),this.array[e*this.itemSize]=A,this}getY(e){let A=this.array[e*this.itemSize+1];return this.normalized&&(A=Ft(A,this.array)),A}setY(e,A){return this.normalized&&(A=tA(A,this.array)),this.array[e*this.itemSize+1]=A,this}getZ(e){let A=this.array[e*this.itemSize+2];return this.normalized&&(A=Ft(A,this.array)),A}setZ(e,A){return this.normalized&&(A=tA(A,this.array)),this.array[e*this.itemSize+2]=A,this}getW(e){let A=this.array[e*this.itemSize+3];return this.normalized&&(A=Ft(A,this.array)),A}setW(e,A){return this.normalized&&(A=tA(A,this.array)),this.array[e*this.itemSize+3]=A,this}setXY(e,A,t){return e*=this.itemSize,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array)),this.array[e+0]=A,this.array[e+1]=t,this}setXYZ(e,A,t,i){return e*=this.itemSize,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array),i=tA(i,this.array)),this.array[e+0]=A,this.array[e+1]=t,this.array[e+2]=i,this}setXYZW(e,A,t,i,s){return e*=this.itemSize,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array),i=tA(i,this.array),s=tA(s,this.array)),this.array[e+0]=A,this.array[e+1]=t,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==to&&(e.usage=this.usage),e}};var Fs=class extends sA{constructor(e,A,t){super(new Uint16Array(e),A,t)}};var Os=class extends sA{constructor(e,A,t){super(new Uint32Array(e),A,t)}};var PA=class extends sA{constructor(e,A,t){super(new Float32Array(e),A,t)}},Md=0,vt=new Ee,Qa=new hA,Fi=new C,ct=new lt,bs=new lt,BA=new C,DA=class n extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Ot(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bc(e)?Os:Fs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,A){return this.attributes[e]=A,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,A,t=0){this.groups.push({start:e,count:A,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(e,A){this.drawRange.start=e,this.drawRange.count=A}applyMatrix4(e){let A=this.attributes.position;A!==void 0&&(A.applyMatrix4(e),A.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new Ue().getNormalMatrix(e);t.applyNormalMatrix(s),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vt.makeRotationFromQuaternion(e),this.applyMatrix4(vt),this}rotateX(e){return vt.makeRotationX(e),this.applyMatrix4(vt),this}rotateY(e){return vt.makeRotationY(e),this.applyMatrix4(vt),this}rotateZ(e){return vt.makeRotationZ(e),this.applyMatrix4(vt),this}translate(e,A,t){return vt.makeTranslation(e,A,t),this.applyMatrix4(vt),this}scale(e,A,t){return vt.makeScale(e,A,t),this.applyMatrix4(vt),this}lookAt(e){return Qa.lookAt(e),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){let A=this.getAttribute("position");if(A===void 0){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}this.setAttribute("position",new PA(t,3))}else{let t=Math.min(e.length,A.count);for(let i=0;i<t;i++){let s=e[i];A.setXYZ(i,s.x,s.y,s.z||0)}e.length>A.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),A.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lt);let e=this.attributes.position,A=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),A)for(let t=0,i=A.length;t<i;t++){let s=A[t];ct.setFromBufferAttribute(s),this.morphTargetsRelative?(BA.addVectors(this.boundingBox.min,ct.min),this.boundingBox.expandByPoint(BA),BA.addVectors(this.boundingBox.max,ct.max),this.boundingBox.expandByPoint(BA)):(this.boundingBox.expandByPoint(ct.min),this.boundingBox.expandByPoint(ct.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new At);let e=this.attributes.position,A=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let t=this.boundingSphere.center;if(ct.setFromBufferAttribute(e),A)for(let s=0,r=A.length;s<r;s++){let o=A[s];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(BA.addVectors(ct.min,bs.min),ct.expandByPoint(BA),BA.addVectors(ct.max,bs.max),ct.expandByPoint(BA)):(ct.expandByPoint(bs.min),ct.expandByPoint(bs.max))}ct.getCenter(t);let i=0;for(let s=0,r=e.count;s<r;s++)BA.fromBufferAttribute(e,s),i=Math.max(i,t.distanceToSquared(BA));if(A)for(let s=0,r=A.length;s<r;s++){let o=A[s],a=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)BA.fromBufferAttribute(o,c),a&&(Fi.fromBufferAttribute(e,c),BA.add(Fi)),i=Math.max(i,t.distanceToSquared(BA))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,A=this.attributes;if(e===null||A.position===void 0||A.normal===void 0||A.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=A.position,i=A.normal,s=A.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sA(new Float32Array(4*t.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let I=0;I<t.count;I++)o[I]=new C,a[I]=new C;let c=new C,l=new C,h=new C,u=new we,f=new we,m=new we,g=new C,p=new C;function d(I,S,x){c.fromBufferAttribute(t,I),l.fromBufferAttribute(t,S),h.fromBufferAttribute(t,x),u.fromBufferAttribute(s,I),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,x),l.sub(c),h.sub(c),f.sub(u),m.sub(u);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(T),p.copy(h).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(T),o[I].add(g),o[S].add(g),o[x].add(g),a[I].add(p),a[S].add(p),a[x].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,S=M.length;I<S;++I){let x=M[I],T=x.start,N=x.count;for(let F=T,V=T+N;F<V;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let w=new C,v=new C,R=new C,E=new C;function P(I){R.fromBufferAttribute(i,I),E.copy(R);let S=o[I];w.copy(S),w.sub(R.multiplyScalar(R.dot(S))).normalize(),v.crossVectors(E,S);let T=v.dot(a[I])<0?-1:1;r.setXYZW(I,w.x,w.y,w.z,T)}for(let I=0,S=M.length;I<S;++I){let x=M[I],T=x.start,N=x.count;for(let F=T,V=T+N;F<V;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){let e=this.index,A=this.getAttribute("position");if(A!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new sA(new Float32Array(A.count*3),3),this.setAttribute("normal",t);else for(let u=0,f=t.count;u<f;u++)t.setXYZ(u,0,0,0);let i=new C,s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),g=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(A,m),s.fromBufferAttribute(A,g),r.fromBufferAttribute(A,p),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),o.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),c.fromBufferAttribute(t,p),o.add(l),a.add(l),c.add(l),t.setXYZ(m,o.x,o.y,o.z),t.setXYZ(g,a.x,a.y,a.z),t.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=A.count;u<f;u+=3)i.fromBufferAttribute(A,u+0),s.fromBufferAttribute(A,u+1),r.fromBufferAttribute(A,u+2),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),t.setXYZ(u+0,l.x,l.y,l.z),t.setXYZ(u+1,l.x,l.y,l.z),t.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let A=0,t=e.count;A<t;A++)BA.fromBufferAttribute(e,A),BA.normalize(),e.setXYZ(A,BA.x,BA.y,BA.z)}toNonIndexed(){function e(o,a){let c=o.array,l=o.itemSize,h=o.normalized,u=new c.constructor(a.length*l),f=0,m=0;for(let g=0,p=a.length;g<p;g++){o.isInterleavedBufferAttribute?f=a[g]*o.data.stride+o.offset:f=a[g]*l;for(let d=0;d<l;d++)u[m++]=c[f++]}return new sA(u,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let A=new n,t=this.index.array,i=this.attributes;for(let o in i){let a=i[o],c=e(a,t);A.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let l=0,h=c.length;l<h;l++){let u=c[l],f=e(u,t);a.push(f)}A.morphAttributes[o]=a}A.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];A.addGroup(c.start,c.count,c.materialIndex)}return A}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let A=this.index;A!==null&&(e.data.index={type:A.array.constructor.name,array:Array.prototype.slice.call(A.array)});let t=this.attributes;for(let a in t){let c=t[a];e.data.attributes[a]=c.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],l=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];l.push(f.toJSON(e.data))}l.length>0&&(i[a]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let A={};this.name=e.name;let t=e.index;t!==null&&this.setIndex(t.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(A))}let s=e.morphAttributes;for(let c in s){let l=[],h=s[c];for(let u=0,f=h.length;u<f;u++)l.push(h[u].clone(A));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fh=new Ee,Ai=new ci,Hr=new At,dh=new C,zr=new C,kr=new C,Vr=new C,ec=new C,Gr=new C,ph=new C,Wr=new C,Ke=class extends hA{constructor(e=new DA,A=new nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,A){let t=this.geometry,i=t.attributes.position,s=t.morphAttributes.position,r=t.morphTargetsRelative;A.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Gr.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let l=o[a],h=s[a];l!==0&&(ec.fromBufferAttribute(h,e),r?Gr.addScaledVector(ec,l):Gr.addScaledVector(ec.sub(A),l))}A.add(Gr)}return A}raycast(e,A){let t=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere),Hr.applyMatrix4(s),Ai.copy(e.ray).recast(e.near),!(Hr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Hr,dh)===null||Ai.origin.distanceToSquared(dh)>(e.far-e.near)**2))&&(fh.copy(s).invert(),Ai.copy(e.ray).applyMatrix4(fh),!(t.boundingBox!==null&&Ai.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(e,A,Ai)))}_computeIntersections(e,A,t){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){let p=u[m],d=r[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,R=w;v<R;v+=3){let E=o.getX(v),P=o.getX(v+1),I=o.getX(v+2);i=Xr(this,d,e,t,c,l,h,E,P,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,A.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let p=m,d=g;p<d;p+=3){let M=o.getX(p),w=o.getX(p+1),v=o.getX(p+2);i=Xr(this,r,e,t,c,l,h,M,w,v),i&&(i.faceIndex=Math.floor(p/3),A.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){let p=u[m],d=r[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,R=w;v<R;v+=3){let E=v,P=v+1,I=v+2;i=Xr(this,d,e,t,c,l,h,E,P,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,A.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=m,d=g;p<d;p+=3){let M=p,w=p+1,v=p+2;i=Xr(this,r,e,t,c,l,h,M,w,v),i&&(i.faceIndex=Math.floor(p/3),A.push(i))}}}};function Sd(n,e,A,t,i,s,r,o){let a;if(e.side===kA?a=t.intersectTriangle(r,s,i,!0,o):a=t.intersectTriangle(i,s,r,e.side===Ht,o),a===null)return null;Wr.copy(o),Wr.applyMatrix4(n.matrixWorld);let c=A.ray.origin.distanceTo(Wr);return c<A.near||c>A.far?null:{distance:c,point:Wr.clone(),object:n}}function Xr(n,e,A,t,i,s,r,o,a,c){n.getVertexPosition(o,zr),n.getVertexPosition(a,kr),n.getVertexPosition(c,Vr);let l=Sd(n,e,A,t,zr,kr,Vr,ph);if(l){let h=new C;Bn.getBarycoord(ph,zr,kr,Vr,h),i&&(l.uv=Bn.getInterpolatedAttribute(i,o,a,c,h,new we)),s&&(l.uv1=Bn.getInterpolatedAttribute(s,o,a,c,h,new we)),r&&(l.normal=Bn.getInterpolatedAttribute(r,o,a,c,h,new C),l.normal.dot(t.direction)>0&&l.normal.multiplyScalar(-1));let u={a:o,b:a,c,normal:new C,materialIndex:0};Bn.getNormal(zr,kr,Vr,u.normal),l.face=u,l.barycoord=h}return l}var bt=class n extends DA{constructor(e=1,A=1,t=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:A,depth:t,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],l=[],h=[],u=0,f=0;m("z","y","x",-1,-1,t,A,e,r,s,0),m("z","y","x",1,-1,t,A,-e,r,s,1),m("x","z","y",1,1,e,t,A,i,r,2),m("x","z","y",1,-1,e,t,-A,i,r,3),m("x","y","z",1,-1,e,A,t,i,s,4),m("x","y","z",-1,-1,e,A,-t,i,s,5),this.setIndex(a),this.setAttribute("position",new PA(c,3)),this.setAttribute("normal",new PA(l,3)),this.setAttribute("uv",new PA(h,2));function m(g,p,d,M,w,v,R,E,P,I,S){let x=v/P,T=R/I,N=v/2,F=R/2,V=E/2,K=P+1,W=I+1,q=0,z=0,ee=new C;for(let ae=0;ae<W;ae++){let ge=ae*T-F;for(let ze=0;ze<K;ze++){let oA=ze*x-N;ee[g]=oA*M,ee[p]=ge*w,ee[d]=V,c.push(ee.x,ee.y,ee.z),ee[g]=0,ee[p]=0,ee[d]=E>0?1:-1,l.push(ee.x,ee.y,ee.z),h.push(ze/P),h.push(1-ae/I),q+=1}}for(let ae=0;ae<I;ae++)for(let ge=0;ge<P;ge++){let ze=u+ge+K*ae,oA=u+ge+K*(ae+1),Y=u+(ge+1)+K*(ae+1),Ae=u+(ge+1)+K*ae;a.push(ze,oA,Ae),a.push(oA,Y,Ae),z+=6}o.addGroup(f,z,S),f+=z,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mi(n){let e={};for(let A in n){e[A]={};for(let t in n[A]){let i=n[A][t];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[A][t]=null):e[A][t]=i.clone():Array.isArray(i)?e[A][t]=i.slice():e[A][t]=i}}return e}function YA(n){let e={};for(let A=0;A<n.length;A++){let t=mi(n[A]);for(let i in t)e[i]=t[i]}return e}function wd(n){let e=[];for(let A=0;A<n.length;A++)e.push(n[A].clone());return e}function Nc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var ca={clone:mi,merge:YA},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,NA=class extends tt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mi(e.uniforms),this.uniformsGroups=wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let A=super.toJSON(e);A.glslVersion=this.glslVersion,A.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?A.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?A.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?A.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?A.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?A.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?A.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?A.uniforms[i]={type:"m4",value:r.toArray()}:A.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(A.defines=this.defines),A.vertexShader=this.vertexShader,A.fragmentShader=this.fragmentShader,A.lights=this.lights,A.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(A.extensions=t),A}},Hs=class extends hA{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=qt}copy(e,A){return super.copy(e,A),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,A){super.updateWorldMatrix(e,A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new C,mh=new we,gh=new we,yA=class extends Hs{constructor(e=50,A=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=A,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,A){return super.copy(e,A),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let A=.5*this.getFilmHeight()/e;this.fov=ai*2*Math.atan(A),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ai*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,A,t){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,A){return this.getViewBounds(e,mh,gh),A.subVectors(gh,mh)}setViewOffset(e,A,t,i,s,r){this.aspect=e/A,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=A,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,A=e*Math.tan(Cs*.5*this.fov)/this.zoom,t=2*A,i=this.aspect*t,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/a,A-=r.offsetY*t/c,i*=r.width/a,t*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,A,A-t,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let A=super.toJSON(e);return A.object.fov=this.fov,A.object.zoom=this.zoom,A.object.near=this.near,A.object.far=this.far,A.object.focus=this.focus,A.object.aspect=this.aspect,this.view!==null&&(A.object.view=Object.assign({},this.view)),A.object.filmGauge=this.filmGauge,A.object.filmOffset=this.filmOffset,A}},Oi=-90,Hi=1,Yi=class extends hA{constructor(e,A,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yA(Oi,Hi,e,A);i.layers=this.layers,this.add(i);let s=new yA(Oi,Hi,e,A);s.layers=this.layers,this.add(s);let r=new yA(Oi,Hi,e,A);r.layers=this.layers,this.add(r);let o=new yA(Oi,Hi,e,A);o.layers=this.layers,this.add(o);let a=new yA(Oi,Hi,e,A);a.layers=this.layers,this.add(a);let c=new yA(Oi,Hi,e,A);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,A=this.children.concat(),[t,i,s,r,o,a]=A;for(let c of A)this.remove(c);if(e===qt)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Ls)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of A)this.add(c),c.updateMatrixWorld()}update(e,A){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,c,l]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,e.setRenderTarget(t,0,i),e.render(A,s),e.setRenderTarget(t,1,i),e.render(A,r),e.setRenderTarget(t,2,i),e.render(A,o),e.setRenderTarget(t,3,i),e.render(A,a),e.setRenderTarget(t,4,i),e.render(A,c),t.texture.generateMipmaps=g,e.setRenderTarget(t,5,i),e.render(A,l),e.setRenderTarget(h,u,f),e.xr.enabled=m,t.texture.needsPMREMUpdate=!0}},zs=class extends pA{constructor(e=[],A=di,t,i,s,r,o,a,c,l){super(e,A,t,i,s,r,o,a,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zi=class extends CA{constructor(e=1,A={}){super(e,e,A),this.isWebGLCubeRenderTarget=!0;let t={width:e,height:e,depth:1},i=[t,t,t,t,t,t];this.texture=new zs(i,A.mapping,A.wrapS,A.wrapT,A.magFilter,A.minFilter,A.format,A.type,A.anisotropy,A.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=A.generateMipmaps!==void 0?A.generateMipmaps:!1,this.texture.minFilter=A.minFilter!==void 0?A.minFilter:rA}fromEquirectangularTexture(e,A){this.texture.type=A.type,this.texture.colorSpace=A.colorSpace,this.texture.generateMipmaps=A.generateMipmaps,this.texture.minFilter=A.minFilter,this.texture.magFilter=A.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bt(5,5,5),s=new NA({name:"CubemapFromEquirect",uniforms:mi(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:kA,blending:yn});s.uniforms.tEquirect.value=A;let r=new Ke(i,s),o=A.minFilter;return A.minFilter===rt&&(A.minFilter=rA),new Yi(1,10,this).update(e,r),A.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,A=!0,t=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(A,t,i);e.setRenderTarget(s)}},et=class extends hA{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ed={type:"move"},Ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let A=this._hand;if(A)for(let t of e.hand.values())this._getHandJoint(A,t)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,A,t){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,c=this._hand;if(e&&A.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let p=A.getJointPose(g,t),d=this._getHandJoint(c,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=l.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=A.getPose(e.gripSpace,t),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=A.getPose(e.targetRaySpace,t),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,A){if(e.joints[A.jointName]===void 0){let t=new et;t.matrixAutoUpdate=!1,t.visible=!1,e.joints[A.jointName]=t,e.add(t)}return e.joints[A.jointName]}};var kt=class extends hA{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zt,this.environmentIntensity=1,this.environmentRotation=new zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,A){return super.copy(e,A),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let A=super.toJSON(e);return this.fog!==null&&(A.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(A.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(A.object.backgroundIntensity=this.backgroundIntensity),A.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(A.object.environmentIntensity=this.environmentIntensity),A.object.environmentRotation=this.environmentRotation.toArray(),A}},li=class{constructor(e,A){this.isInterleavedBuffer=!0,this.array=e,this.stride=A,this.count=e!==void 0?e.length/A:0,this.usage=to,this.updateRanges=[],this.version=0,this.uuid=Ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,A){this.updateRanges.push({start:e,count:A})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,A,t){e*=this.stride,t*=A.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=A.array[t+i];return this}set(e,A=0){return this.array.set(e,A),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ot()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let A=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(A,this.stride);return t.setUsage(this.usage),t}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ot()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$A=new C,Fn=class n{constructor(e,A,t,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=A,this.offset=t,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let A=0,t=this.data.count;A<t;A++)$A.fromBufferAttribute(this,A),$A.applyMatrix4(e),this.setXYZ(A,$A.x,$A.y,$A.z);return this}applyNormalMatrix(e){for(let A=0,t=this.count;A<t;A++)$A.fromBufferAttribute(this,A),$A.applyNormalMatrix(e),this.setXYZ(A,$A.x,$A.y,$A.z);return this}transformDirection(e){for(let A=0,t=this.count;A<t;A++)$A.fromBufferAttribute(this,A),$A.transformDirection(e),this.setXYZ(A,$A.x,$A.y,$A.z);return this}getComponent(e,A){let t=this.array[e*this.data.stride+this.offset+A];return this.normalized&&(t=Ft(t,this.array)),t}setComponent(e,A,t){return this.normalized&&(t=tA(t,this.array)),this.data.array[e*this.data.stride+this.offset+A]=t,this}setX(e,A){return this.normalized&&(A=tA(A,this.array)),this.data.array[e*this.data.stride+this.offset]=A,this}setY(e,A){return this.normalized&&(A=tA(A,this.array)),this.data.array[e*this.data.stride+this.offset+1]=A,this}setZ(e,A){return this.normalized&&(A=tA(A,this.array)),this.data.array[e*this.data.stride+this.offset+2]=A,this}setW(e,A){return this.normalized&&(A=tA(A,this.array)),this.data.array[e*this.data.stride+this.offset+3]=A,this}getX(e){let A=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(A=Ft(A,this.array)),A}getY(e){let A=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(A=Ft(A,this.array)),A}getZ(e){let A=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(A=Ft(A,this.array)),A}getW(e){let A=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(A=Ft(A,this.array)),A}setXY(e,A,t){return e=e*this.data.stride+this.offset,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this}setXYZ(e,A,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array),i=tA(i,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this.data.array[e+2]=i,this}setXYZW(e,A,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(A=tA(A,this.array),t=tA(t,this.array),i=tA(i,this.array),s=tA(s,this.array)),this.data.array[e+0]=A,this.data.array[e+1]=t,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let A=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)A.push(this.data.array[i+s])}return new sA(new this.array.constructor(A),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let A=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)A.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:A,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var _h=new C,xh=new Le,vh=new Le,Rd=new C,yh=new Ee,qr=new C,Ac=new At,Mh=new Ee,tc=new ci,ks=class extends Ke{constructor(e,A){super(e,A),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oc,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new lt),this.boundingBox.makeEmpty();let A=e.getAttribute("position");for(let t=0;t<A.count;t++)this.getVertexPosition(t,qr),this.boundingBox.expandByPoint(qr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new At),this.boundingSphere.makeEmpty();let A=e.getAttribute("position");for(let t=0;t<A.count;t++)this.getVertexPosition(t,qr),this.boundingSphere.expandByPoint(qr)}copy(e,A){return super.copy(e,A),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,A){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ac.copy(this.boundingSphere),Ac.applyMatrix4(i),e.ray.intersectsSphere(Ac)!==!1&&(Mh.copy(i).invert(),tc.copy(e.ray).applyMatrix4(Mh),!(this.boundingBox!==null&&tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,A,tc)))}getVertexPosition(e,A){return super.getVertexPosition(e,A),this.applyBoneTransform(e,A),A}bind(e,A){this.skeleton=e,A===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),A=this.matrixWorld),this.bindMatrix.copy(A),this.bindMatrixInverse.copy(A).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Le,A=this.geometry.attributes.skinWeight;for(let t=0,i=A.count;t<i;t++){e.fromBufferAttribute(A,t);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),A.setXYZW(t,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===oc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,A){let t=this.skeleton,i=this.geometry;xh.fromBufferAttribute(i.attributes.skinIndex,e),vh.fromBufferAttribute(i.attributes.skinWeight,e),_h.copy(A).applyMatrix4(this.bindMatrix),A.set(0,0,0);for(let s=0;s<4;s++){let r=vh.getComponent(s);if(r!==0){let o=xh.getComponent(s);yh.multiplyMatrices(t.bones[o].matrixWorld,t.boneInverses[o]),A.addScaledVector(Rd.copy(_h).applyMatrix4(yh),r)}}return A.applyMatrix4(this.bindMatrixInverse)}},$i=class extends hA{constructor(){super(),this.isBone=!0,this.type="Bone"}},mn=class extends pA{constructor(e=null,A=1,t=1,i,s,r,o,a,c=dA,l=dA,h,u){super(null,r,o,a,c,l,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:A,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sh=new Ee,Pd=new Ee,Vs=class n{constructor(e=[],A=[]){this.uuid=Ot(),this.bones=e.slice(0),this.boneInverses=A,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,A=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),A.length===0)this.calculateInverses();else if(e.length!==A.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,A=this.bones.length;e<A;e++){let t=new Ee;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,A=this.bones.length;e<A;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,A=this.bones.length;e<A;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,A=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:Pd;Sh.multiplyMatrices(o,A[s]),Sh.toArray(t,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let A=new Float32Array(e*e*4);A.set(this.boneMatrices);let t=new mn(A,e,e,FA,Tt);return t.needsUpdate=!0,this.boneMatrices=A,this.boneTexture=t,this}getBoneByName(e){for(let A=0,t=this.bones.length;A<t;A++){let i=this.bones[A];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,A){this.uuid=e.uuid;for(let t=0,i=e.bones.length;t<i;t++){let s=e.bones[t],r=A[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new $i),this.bones.push(r),this.boneInverses.push(new Ee().fromArray(e.boneInverses[t]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let A=this.bones,t=this.boneInverses;for(let i=0,s=A.length;i<s;i++){let r=A[i];e.bones.push(r.uuid);let o=t[i];e.boneInverses.push(o.toArray())}return e}},Zt=class extends sA{constructor(e,A,t,i=1){super(e,A,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zi=new Ee,wh=new Ee,Yr=[],bh=new lt,Cd=new Ee,Ts=new Ke,Es=new At,Gs=class extends Ke{constructor(e,A,t){super(e,A),this.isInstancedMesh=!0,this.instanceMatrix=new Zt(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,Cd)}computeBoundingBox(){let e=this.geometry,A=this.count;this.boundingBox===null&&(this.boundingBox=new lt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<A;t++)this.getMatrixAt(t,zi),bh.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,A=this.count;this.boundingSphere===null&&(this.boundingSphere=new At),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<A;t++)this.getMatrixAt(t,zi),Es.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(Es)}copy(e,A){return super.copy(e,A),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,A){A.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,A){A.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,A){let t=A.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t.length+1,r=e*s+1;for(let o=0;o<t.length;o++)t[o]=i[r+o]}raycast(e,A){let t=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(t),e.ray.intersectsSphere(Es)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,zi),wh.multiplyMatrices(t,zi),Ts.matrixWorld=wh,Ts.raycast(e,Yr);for(let r=0,o=Yr.length;r<o;r++){let a=Yr[r];a.instanceId=s,a.object=this,A.push(a)}Yr.length=0}}setColorAt(e,A){this.instanceColor===null&&(this.instanceColor=new Zt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),A.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,A){A.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,A){let t=A.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new mn(new Float32Array(i*this.count),i,this.count,kn,Tt));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<t.length;c++)r+=t[c];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;s[a]=o,s.set(t,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nc=new C,Dd=new C,Id=new Ue,yt=class{constructor(e=new C(1,0,0),A=0){this.isPlane=!0,this.normal=e,this.constant=A}set(e,A){return this.normal.copy(e),this.constant=A,this}setComponents(e,A,t,i){return this.normal.set(e,A,t),this.constant=i,this}setFromNormalAndCoplanarPoint(e,A){return this.normal.copy(e),this.constant=-A.dot(this.normal),this}setFromCoplanarPoints(e,A,t){let i=nc.subVectors(t,A).cross(Dd.subVectors(e,A)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,A){return A.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,A){let t=e.delta(nc),i=this.normal.dot(t);if(i===0)return this.distanceToPoint(e.start)===0?A.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:A.copy(e.start).addScaledVector(t,s)}intersectsLine(e){let A=this.distanceToPoint(e.start),t=this.distanceToPoint(e.end);return A<0&&t>0||t<0&&A>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,A){let t=A||Id.getNormalMatrix(e),i=this.coplanarPoint(nc).applyMatrix4(e),s=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ti=new At,Zr=new C,On=class{constructor(e=new yt,A=new yt,t=new yt,i=new yt,s=new yt,r=new yt){this.planes=[e,A,t,i,s,r]}set(e,A,t,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(A),o[2].copy(t),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let A=this.planes;for(let t=0;t<6;t++)A[t].copy(e.planes[t]);return this}setFromProjectionMatrix(e,A=qt){let t=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],a=i[3],c=i[4],l=i[5],h=i[6],u=i[7],f=i[8],m=i[9],g=i[10],p=i[11],d=i[12],M=i[13],w=i[14],v=i[15];if(t[0].setComponents(a-s,u-c,p-f,v-d).normalize(),t[1].setComponents(a+s,u+c,p+f,v+d).normalize(),t[2].setComponents(a+r,u+l,p+m,v+M).normalize(),t[3].setComponents(a-r,u-l,p-m,v-M).normalize(),t[4].setComponents(a-o,u-h,p-g,v-w).normalize(),A===qt)t[5].setComponents(a+o,u+h,p+g,v+w).normalize();else if(A===Ls)t[5].setComponents(o,h,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+A);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let A=e.geometry;A.boundingSphere===null&&A.computeBoundingSphere(),ti.copy(A.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(e){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(e){let A=this.planes,t=e.center,i=-e.radius;for(let s=0;s<6;s++)if(A[s].distanceToPoint(t)<i)return!1;return!0}intersectsBox(e){let A=this.planes;for(let t=0;t<6;t++){let i=A[t];if(Zr.x=i.normal.x>0?e.max.x:e.min.x,Zr.y=i.normal.y>0?e.max.y:e.min.y,Zr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let A=this.planes;for(let t=0;t<6;t++)if(A[t].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ji=class extends tt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ro=new C,oo=new C,Th=new Ee,Rs=new ci,Kr=new At,ic=new C,Eh=new C,hi=class extends hA{constructor(e=new DA,A=new Ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let A=e.attributes.position,t=[0];for(let i=1,s=A.count;i<s;i++)ro.fromBufferAttribute(A,i-1),oo.fromBufferAttribute(A,i),t[i]=t[i-1],t[i]+=ro.distanceTo(oo);e.setAttribute("lineDistance",new PA(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,A){let t=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=s,e.ray.intersectsSphere(Kr)===!1)return;Th.copy(i).invert(),Rs.copy(e.ray).applyMatrix4(Th);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=this.isLineSegments?2:1,l=t.index,u=t.attributes.position;if(l!==null){let f=Math.max(0,r.start),m=Math.min(l.count,r.start+r.count);for(let g=f,p=m-1;g<p;g+=c){let d=l.getX(g),M=l.getX(g+1),w=$r(this,e,Rs,a,d,M,g);w&&A.push(w)}if(this.isLineLoop){let g=l.getX(m-1),p=l.getX(f),d=$r(this,e,Rs,a,g,p,m-1);d&&A.push(d)}}else{let f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let g=f,p=m-1;g<p;g+=c){let d=$r(this,e,Rs,a,g,g+1,g);d&&A.push(d)}if(this.isLineLoop){let g=$r(this,e,Rs,a,m-1,f,m-1);g&&A.push(g)}}}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function $r(n,e,A,t,i,s,r){let o=n.geometry.attributes.position;if(ro.fromBufferAttribute(o,i),oo.fromBufferAttribute(o,s),A.distanceSqToSegment(ro,oo,ic,Eh)>t)return;ic.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ic);if(!(c<e.near||c>e.far))return{distance:c,point:Eh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Rh=new C,Ph=new C,Ws=class extends hi{constructor(e,A){super(e,A),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let A=e.attributes.position,t=[];for(let i=0,s=A.count;i<s;i+=2)Rh.fromBufferAttribute(A,i),Ph.fromBufferAttribute(A,i+1),t[i]=i===0?0:t[i-1],t[i+1]=t[i]+Rh.distanceTo(Ph);e.setAttribute("lineDistance",new PA(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xs=class extends hi{constructor(e,A){super(e,A),this.isLineLoop=!0,this.type="LineLoop"}},ji=class extends tt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ch=new Ee,uc=new ci,Jr=new At,jr=new C,qs=class extends hA{constructor(e=new DA,A=new ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=A,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,A){return super.copy(e,A),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,A){let t=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere),Jr.applyMatrix4(i),Jr.radius+=s,e.ray.intersectsSphere(Jr)===!1)return;Ch.copy(i).invert(),uc.copy(e.ray).applyMatrix4(Ch);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=t.index,h=t.attributes.position;if(c!==null){let u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=u,g=f;m<g;m++){let p=c.getX(m);jr.fromBufferAttribute(h,p),Dh(jr,p,a,i,e,A,this)}}else{let u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let m=u,g=f;m<g;m++)jr.fromBufferAttribute(h,m),Dh(jr,m,a,i,e,A,this)}}updateMorphTargets(){let A=this.geometry.morphAttributes,t=Object.keys(A);if(t.length>0){let i=A[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Dh(n,e,A,t,i,s,r){let o=uc.distanceSqToPoint(n);if(o<A){let a=new C;uc.closestPointToPoint(n,a),a.applyMatrix4(t);let c=i.ray.origin.distanceTo(a);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var ui=class extends pA{constructor(e,A,t=zn,i,s,r,o=dA,a=dA,c,l=Gi){if(l!==Gi&&l!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,s,r,o,a,l,t,c),this.isDepthTexture=!0,this.image={width:e,height:A},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let A=super.toJSON(e);return this.compareFunction!==null&&(A.compareFunction=this.compareFunction),A}};var Ys=class n extends DA{constructor(e=1,A=32,t=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:A,thetaStart:t,thetaLength:i},A=Math.max(3,A);let s=[],r=[],o=[],a=[],c=new C,l=new we;r.push(0,0,0),o.push(0,0,1),a.push(.5,.5);for(let h=0,u=3;h<=A;h++,u+=3){let f=t+h/A*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(r[u]/e+1)/2,l.y=(r[u+1]/e+1)/2,a.push(l.x,l.y)}for(let h=1;h<=A;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new PA(r,3)),this.setAttribute("normal",new PA(o,3)),this.setAttribute("uv",new PA(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var zA=class n extends DA{constructor(e=1,A=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:A,widthSegments:t,heightSegments:i};let s=e/2,r=A/2,o=Math.floor(t),a=Math.floor(i),c=o+1,l=a+1,h=e/o,u=A/a,f=[],m=[],g=[],p=[];for(let d=0;d<l;d++){let M=d*u-r;for(let w=0;w<c;w++){let v=w*h-s;m.push(v,-M,0),g.push(0,0,1),p.push(w/o),p.push(1-d/a)}}for(let d=0;d<a;d++)for(let M=0;M<o;M++){let w=M+c*d,v=M+c*(d+1),R=M+1+c*(d+1),E=M+1+c*d;f.push(w,v,E),f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new PA(m,3)),this.setAttribute("normal",new PA(g,3)),this.setAttribute("uv",new PA(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zs=class n extends DA{constructor(e=1,A=32,t=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:A,heightSegments:t,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},A=Math.max(3,Math.floor(A)),t=Math.max(2,Math.floor(t));let a=Math.min(r+o,Math.PI),c=0,l=[],h=new C,u=new C,f=[],m=[],g=[],p=[];for(let d=0;d<=t;d++){let M=[],w=d/t,v=0;d===0&&r===0?v=.5/A:d===t&&a===Math.PI&&(v=-.5/A);for(let R=0;R<=A;R++){let E=R/A;h.x=-e*Math.cos(i+E*s)*Math.sin(r+w*o),h.y=e*Math.cos(r+w*o),h.z=e*Math.sin(i+E*s)*Math.sin(r+w*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(E+v,1-w),M.push(c++)}l.push(M)}for(let d=0;d<t;d++)for(let M=0;M<A;M++){let w=l[d][M+1],v=l[d][M],R=l[d+1][M],E=l[d+1][M+1];(d!==0||r>0)&&f.push(w,v,E),(d!==t-1||a<Math.PI)&&f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new PA(m,3)),this.setAttribute("normal",new PA(g,3)),this.setAttribute("uv",new PA(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qi=class extends NA{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},it=class extends tt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qA=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(A){this.ior=(1+.4*A)/(1-.4*A)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ao=class extends tt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends tt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ld(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ud(n){function e(i,s){return n[i]-n[s]}let A=n.length,t=new Array(A);for(let i=0;i!==A;++i)t[i]=i;return t.sort(e),t}function Ih(n,e,A){let t=n.length,i=new n.constructor(t);for(let s=0,r=0;r!==t;++s){let o=A[s]*e;for(let a=0;a!==e;++a)i[r++]=n[o+a]}return i}function Tu(n,e,A,t){let i=1,s=n[0];for(;s!==void 0&&s[t]===void 0;)s=n[i++];if(s===void 0)return;let r=s[t];if(r!==void 0)if(Array.isArray(r))do r=s[t],r!==void 0&&(e.push(s.time),A.push(...r)),s=n[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[t],r!==void 0&&(e.push(s.time),r.toArray(A,A.length)),s=n[i++];while(s!==void 0);else do r=s[t],r!==void 0&&(e.push(s.time),A.push(r)),s=n[i++];while(s!==void 0)}var gn=class{constructor(e,A,t,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new A.constructor(t),this.sampleValues=A,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(e){let A=this.parameterPositions,t=this._cachedIndex,i=A[t],s=A[t-1];t:{e:{let r;A:{n:if(!(e<i)){for(let o=t+2;;){if(i===void 0){if(e<s)break n;return t=A.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===o)break;if(s=i,i=A[++t],e<i)break e}r=A.length;break A}if(!(e>=s)){let o=A[1];e<o&&(t=2,s=o);for(let a=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===a)break;if(i=s,s=A[--t-1],e>=s)break e}r=t,t=0;break A}break t}for(;t<r;){let o=t+r>>>1;e<A[o]?r=o:t=o+1}if(i=A[t],s=A[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=A.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,i)}return this.interpolate_(t,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let A=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)A[r]=t[s+r];return A}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lo=class extends gn{constructor(e,A,t,i){super(e,A,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,A,t){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case cc:s=e,o=2*A-t;break;case lc:s=i.length-2,o=A+i[s]-i[s+1];break;default:s=e,o=t}if(a===void 0)switch(this.getSettings_().endingEnd){case cc:r=e,a=2*t-A;break;case lc:r=1,a=t+i[1]-i[0];break;default:r=e-1,a=A}let c=(t-A)*.5,l=this.valueSize;this._weightPrev=c/(A-o),this._weightNext=c/(a-t),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(t-A)/(i-A),g=m*m,p=g*m,d=-u*p+2*u*g-u*m,M=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*m+1,w=(-1-f)*p+(1.5+f)*g+.5*m,v=f*p-f*g;for(let R=0;R!==o;++R)s[R]=d*r[l+R]+M*r[c+R]+w*r[a+R]+v*r[h+R];return s}},ho=class extends gn{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,l=(t-A)/(i-A),h=1-l;for(let u=0;u!==o;++u)s[u]=r[c+u]*h+r[a+u]*l;return s}},uo=class extends gn{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e){return this.copySampleValue_(e-1)}},st=class{constructor(e,A,t,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(A===void 0||A.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qr(A,this.TimeBufferType),this.values=Qr(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let A=e.constructor,t;if(A.toJSON!==this.toJSON)t=A.toJSON(e);else{t={name:e.name,times:Qr(e.times,Array),values:Qr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(t.interpolation=i)}return t.type=e.ValueTypeName,t}InterpolantFactoryMethodDiscrete(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let A;switch(e){case ri:A=this.InterpolantFactoryMethodDiscrete;break;case oi:A=this.InterpolantFactoryMethodLinear;break;case eo:A=this.InterpolantFactoryMethodSmooth;break}if(A===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=A,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ri;case this.InterpolantFactoryMethodLinear:return oi;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let A=this.times;for(let t=0,i=A.length;t!==i;++t)A[t]+=e}return this}scale(e){if(e!==1){let A=this.times;for(let t=0,i=A.length;t!==i;++t)A[t]*=e}return this}trim(e,A){let t=this.times,i=t.length,s=0,r=i-1;for(;s!==i&&t[s]<e;)++s;for(;r!==-1&&t[r]>A;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=t.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,A=this.getValueSize();A-Math.floor(A)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let t=this.times,i=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=t[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&Ld(i))for(let o=0,a=i.length;o!==a;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),A=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===eo,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(i)a=!0;else{let h=o*t,u=h-t,f=h+t;for(let m=0;m!==t;++m){let g=A[h+m];if(g!==A[u+m]||g!==A[f+m]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let h=o*t,u=r*t;for(let f=0;f!==t;++f)A[u+f]=A[h+f]}++r}}if(s>0){e[r]=e[s];for(let o=s*t,a=r*t,c=0;c!==t;++c)A[a+c]=A[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=A.slice(0,r*t)):(this.times=e,this.values=A),this}clone(){let e=this.times.slice(),A=this.values.slice(),t=this.constructor,i=new t(this.name,e,A);return i.createInterpolant=this.createInterpolant,i}};st.prototype.ValueTypeName="";st.prototype.TimeBufferType=Float32Array;st.prototype.ValueBufferType=Float32Array;st.prototype.DefaultInterpolation=oi;var _n=class extends st{constructor(e,A,t){super(e,A,t)}};_n.prototype.ValueTypeName="bool";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=ri;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends st{constructor(e,A,t,i){super(e,A,t,i)}};Ks.prototype.ValueTypeName="color";var Kt=class extends st{constructor(e,A,t,i){super(e,A,t,i)}};Kt.prototype.ValueTypeName="number";var fo=class extends gn{constructor(e,A,t,i){super(e,A,t,i)}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(t-A)/(i-A),c=e*o;for(let l=c+o;c!==l;c+=4)wt.slerpFlat(s,0,r,c-o,r,c,a);return s}},$t=class extends st{constructor(e,A,t,i){super(e,A,t,i)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}};$t.prototype.ValueTypeName="quaternion";$t.prototype.InterpolantFactoryMethodSmooth=void 0;var xn=class extends st{constructor(e,A,t){super(e,A,t)}};xn.prototype.ValueTypeName="string";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=ri;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jt=class extends st{constructor(e,A,t,i){super(e,A,t,i)}};Jt.prototype.ValueTypeName="vector";var $s=class{constructor(e="",A=-1,t=[],i=lu){this.name=e,this.tracks=t,this.duration=A,this.blendMode=i,this.uuid=Ot(),this.duration<0&&this.resetDuration()}static parse(e){let A=[],t=e.tracks,i=1/(e.fps||1);for(let r=0,o=t.length;r!==o;++r)A.push(Nd(t[r]).scale(i));let s=new this(e.name,e.duration,A,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let A=[],t=e.tracks,i={name:e.name,duration:e.duration,tracks:A,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=t.length;s!==r;++s)A.push(st.toJSON(t[s]));return i}static CreateFromMorphTargetSequence(e,A,t,i){let s=A.length,r=[];for(let o=0;o<s;o++){let a=[],c=[];a.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let l=Ud(a);a=Ih(a,1,l),c=Ih(c,1,l),!i&&a[0]===0&&(a.push(s),c.push(c[0])),r.push(new Kt(".morphTargetInfluences["+A[o].name+"]",a,c).scale(1/t))}return new this(e,-1,r)}static findByName(e,A){let t=e;if(!Array.isArray(e)){let i=e;t=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<t.length;i++)if(t[i].name===A)return t[i];return null}static CreateClipsFromMorphTargetSequences(e,A,t){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.name.match(s);if(l&&l.length>1){let h=l[1],u=i[h];u||(i[h]=u=[]),u.push(c)}}let r=[];for(let o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],A,t));return r}static parseAnimation(e,A){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(h,u,f,m,g){if(f.length!==0){let p=[],d=[];Tu(f,p,d,m),p.length!==0&&g.push(new h(u,p,d))}},i=[],s=e.name||"default",r=e.fps||30,o=e.blendMode,a=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let g=0;g<u[m].morphTargets.length;g++)f[u[m].morphTargets[g]]=-1;for(let g in f){let p=[],d=[];for(let M=0;M!==u[m].morphTargets.length;++M){let w=u[m];p.push(w.time),d.push(w.morphTarget===g?1:0)}i.push(new Kt(".morphTargetInfluence["+g+"]",p,d))}a=f.length*r}else{let f=".bones["+A[h].name+"]";t(Jt,f+".position",u,"pos",i),t($t,f+".quaternion",u,"rot",i),t(Jt,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,a,i,o)}resetDuration(){let e=this.tracks,A=0;for(let t=0,i=e.length;t!==i;++t){let s=this.tracks[t];A=Math.max(A,s.times[s.times.length-1])}return this.duration=A,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let A=0;A<this.tracks.length;A++)e=e&&this.tracks[A].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let A=0;A<this.tracks.length;A++)e.push(this.tracks[A].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Bd(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Kt;case"vector":case"vector2":case"vector3":case"vector4":return Jt;case"color":return Ks;case"quaternion":return $t;case"bool":case"boolean":return _n;case"string":return xn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Nd(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Bd(n.type);if(n.times===void 0){let A=[],t=[];Tu(n.keys,A,t,"value"),n.times=A,n.values=t}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var fn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},po=class{constructor(e,A,t){let i=this,s=!1,r=0,o=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=A,this.onError=t,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,o),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return a?a(l):l},this.setURLModifier=function(l){return a=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null}}},Eu=new po,jt=class{constructor(e){this.manager=e!==void 0?e:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,A){let t=this;return new Promise(function(i,s){t.load(e,i,A,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};jt.DEFAULT_MATERIAL_NAME="__DEFAULT";var hn={},fc=class extends Error{constructor(e,A){super(e),this.response=A}},es=class extends jt{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,A,t,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=fn.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{A&&A(s),this.manager.itemEnd(e)},0),s;if(hn[e]!==void 0){hn[e].push({onLoad:A,onProgress:t,onError:i});return}hn[e]=[],hn[e].push({onLoad:A,onProgress:t,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,a=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=hn[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0,g=0,p=new ReadableStream({start(d){M();function M(){h.read().then(({done:w,value:v})=>{if(w)d.close();else{g+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:f});for(let E=0,P=l.length;E<P;E++){let I=l[E];I.onProgress&&I.onProgress(R)}d.enqueue(v),M()}},w=>{d.error(w)})}}});return new Response(p)}else throw new fc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(l=>new DOMParser().parseFromString(l,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{fn.add(e,c);let l=hn[e];delete hn[e];for(let h=0,u=l.length;h<u;h++){let f=l[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let l=hn[e];if(l===void 0)throw this.manager.itemError(e),c;delete hn[e];for(let h=0,u=l.length;h<u;h++){let f=l[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var mo=class extends jt{constructor(e){super(e)}load(e,A,t,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=fn.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){A&&A(r),s.manager.itemEnd(e)},0),r;let o=Wi("img");function a(){l(),fn.add(e,this),A&&A(this),s.manager.itemEnd(e)}function c(h){l(),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}function l(){o.removeEventListener("load",a,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Js=class extends jt{constructor(e){super(e)}load(e,A,t,i){let s=new pA,r=new mo(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,A!==void 0&&A(s)},t,i),s}},As=class extends hA{constructor(e,A=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=A}dispose(){}copy(e,A){return super.copy(e,A),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let A=super.toJSON(e);return A.object.color=this.color.getHex(),A.object.intensity=this.intensity,this.groundColor!==void 0&&(A.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(A.object.distance=this.distance),this.angle!==void 0&&(A.object.angle=this.angle),this.decay!==void 0&&(A.object.decay=this.decay),this.penumbra!==void 0&&(A.object.penumbra=this.penumbra),this.shadow!==void 0&&(A.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(A.object.target=this.target.uuid),A}};var sc=new Ee,Lh=new C,Uh=new C,js=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=ut,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new On,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let A=this.camera,t=this.matrix;Lh.setFromMatrixPosition(e.matrixWorld),A.position.copy(Lh),Uh.setFromMatrixPosition(e.target.matrixWorld),A.lookAt(Uh),A.updateMatrixWorld(),sc.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dc=class extends js{constructor(){super(new yA(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let A=this.camera,t=ai*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||A.far;(t!==A.fov||i!==A.aspect||s!==A.far)&&(A.fov=t,A.aspect=i,A.far=s,A.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fi=class extends As{constructor(e,A,t=0,i=Math.PI/3,s=0,r=2){super(e,A),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hA.DEFAULT_UP),this.updateMatrix(),this.target=new hA,this.distance=t,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new dc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,A){return super.copy(e,A),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bh=new Ee,Ps=new C,rc=new C,pc=class extends js{constructor(){super(new yA(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,A=0){let t=this.camera,i=this.matrix,s=e.distance||t.far;s!==t.far&&(t.far=s,t.updateProjectionMatrix()),Ps.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ps),rc.copy(t.position),rc.add(this._cubeDirections[A]),t.up.copy(this._cubeUps[A]),t.lookAt(rc),t.updateMatrixWorld(),i.makeTranslation(-Ps.x,-Ps.y,-Ps.z),Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh)}},Qs=class extends As{constructor(e,A,t=0,i=2){super(e,A),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=i,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,A){return super.copy(e,A),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ht=class extends Hs{constructor(e=-1,A=1,t=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=A,this.top=t,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,A){return super.copy(e,A),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,A,t,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=A,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),A=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=t-e,r=t+e,o=i+A,a=i-A;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=l*this.view.offsetY,a=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let A=super.toJSON(e);return A.object.zoom=this.zoom,A.object.left=this.left,A.object.right=this.right,A.object.top=this.top,A.object.bottom=this.bottom,A.object.near=this.near,A.object.far=this.far,this.view!==null&&(A.object.view=Object.assign({},this.view)),A}},mc=class extends js{constructor(){super(new ht(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends As{constructor(e,A){super(e,A),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hA.DEFAULT_UP),this.updateMatrix(),this.target=new hA,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vn=class{static extractUrlBase(e){let A=e.lastIndexOf("/");return A===-1?"./":e.slice(0,A+1)}static resolveURL(e,A){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(A)&&/^\//.test(e)&&(A=A.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:A+e)}},Ar=class extends DA{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var tr=class extends jt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,A,t,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=fn.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{A&&A(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){A&&A(r),s.manager.itemEnd(e)},0),r}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let a=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return fn.add(e,c),A&&A(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),fn.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});fn.add(e,a),s.manager.itemStart(e)}};var go=class extends yA{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fc="\\[\\]\\.:\\/",Fd=new RegExp("["+Fc+"]","g"),Oc="[^"+Fc+"]",Od="[^"+Fc.replace("\\.","")+"]",Hd=/((?:WC+[\/:])*)/.source.replace("WC",Oc),zd=/(WCOD+)?/.source.replace("WCOD",Od),kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),Vd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),Gd=new RegExp("^"+Hd+zd+kd+Vd+"$"),Wd=["material","materials","bones","map"],gc=class{constructor(e,A,t){let i=t||aA.parseTrackName(A);this._targetGroup=e,this._bindings=e.subscribe_(A,i)}getValue(e,A){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(e,A)}setValue(e,A){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(e,A)}bind(){let e=this._bindings;for(let A=this._targetGroup.nCachedObjects_,t=e.length;A!==t;++A)e[A].bind()}unbind(){let e=this._bindings;for(let A=this._targetGroup.nCachedObjects_,t=e.length;A!==t;++A)e[A].unbind()}},aA=class n{constructor(e,A,t){this.path=A,this.parsedPath=t||n.parseTrackName(A),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,A,t){return e&&e.isAnimationObjectGroup?new n.Composite(e,A,t):new n(e,A,t)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fd,"")}static parseTrackName(e){let A=Gd.exec(e);if(A===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let t={nodeName:A[2],objectName:A[3],objectIndex:A[4],propertyName:A[5],propertyIndex:A[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=t.nodeName.substring(i+1);Wd.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return t}static findNode(e,A){if(A===void 0||A===""||A==="."||A===-1||A===e.name||A===e.uuid)return e;if(e.skeleton){let t=e.skeleton.getBoneByName(A);if(t!==void 0)return t}if(e.children){let t=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===A||o.uuid===A)return o;let a=t(o.children);if(a)return a}return null},i=t(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,A){e[A]=this.targetObject[this.propertyName]}_getValue_array(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)e[A++]=t[i]}_getValue_arrayElement(e,A){e[A]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,A){this.resolvedProperty.toArray(e,A)}_setValue_direct(e,A){this.targetObject[this.propertyName]=e[A]}_setValue_direct_setNeedsUpdate(e,A){this.targetObject[this.propertyName]=e[A],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,A){this.targetObject[this.propertyName]=e[A],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++]}_setValue_array_setNeedsUpdate(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,A){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=e[A++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,A){this.resolvedProperty[this.propertyIndex]=e[A]}_setValue_arrayElement_setNeedsUpdate(e,A){this.resolvedProperty[this.propertyIndex]=e[A],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,A){this.resolvedProperty[this.propertyIndex]=e[A],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,A){this.resolvedProperty.fromArray(e,A)}_setValue_fromArray_setNeedsUpdate(e,A){this.resolvedProperty.fromArray(e,A),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,A){this.resolvedProperty.fromArray(e,A),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,A){this.bind(),this.getValue(e,A)}_setValue_unbound(e,A){this.bind(),this.setValue(e,A)}bind(){let e=this.node,A=this.parsedPath,t=A.objectName,i=A.propertyName,s=A.propertyIndex;if(e||(e=n.findNode(this.rootNode,A.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let c=A.objectIndex;switch(t){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[t]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=A.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};aA.Composite=gc;aA.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};aA.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};aA.prototype.GetterByBindingType=[aA.prototype._getValue_direct,aA.prototype._getValue_array,aA.prototype._getValue_arrayElement,aA.prototype._getValue_toArray];aA.prototype.SetterByBindingTypeAndVersioning=[[aA.prototype._setValue_direct,aA.prototype._setValue_direct_setNeedsUpdate,aA.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[aA.prototype._setValue_array,aA.prototype._setValue_array_setNeedsUpdate,aA.prototype._setValue_array_setMatrixWorldNeedsUpdate],[aA.prototype._setValue_arrayElement,aA.prototype._setValue_arrayElement_setNeedsUpdate,aA.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[aA.prototype._setValue_fromArray,aA.prototype._setValue_fromArray_setNeedsUpdate,aA.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yx=new Float32Array(1);var nr=class extends li{constructor(e,A,t=1){super(e,A),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=t}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let A=super.clone(e);return A.meshPerAttribute=this.meshPerAttribute,A}toJSON(e){let A=super.toJSON(e);return A.isInstancedInterleavedBuffer=!0,A.meshPerAttribute=this.meshPerAttribute,A}};function Hc(n,e,A,t){let i=Xd(t);switch(A){case Ec:return n*e;case kn:return n*e/i.components*i.byteLength;case Lo:return n*e/i.components*i.byteLength;case Pc:return n*e*2/i.components*i.byteLength;case Uo:return n*e*2/i.components*i.byteLength;case Rc:return n*e*3/i.components*i.byteLength;case FA:return n*e*4/i.components*i.byteLength;case Bo:return n*e*4/i.components*i.byteLength;case rr:case or:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ar:case cr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fo:case Ho:return Math.max(n,16)*Math.max(e,8)/4;case No:case Oo:return Math.max(n,8)*Math.max(e,8)/2;case zo:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ea:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Aa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ta:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lr:case na:case ia:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cc:case sa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ra:case oa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${A} format.`)}function Xd(n){switch(n){case ut:case wc:return{byteLength:1,components:1};case is:case bc:case VA:return{byteLength:2,components:1};case Do:case Io:return{byteLength:2,components:4};case zn:case Co:case Tt:return{byteLength:4,components:1};case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_o);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ju(){let n=null,e=!1,A=null,t=null;function i(s,r){A(s,r),t=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&A!==null&&(t=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(t),e=!1},setAnimationLoop:function(s){A=s},setContext:function(s){n=s}}}function qd(n){let e=new WeakMap;function A(o,a){let c=o.array,l=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(a,u),n.bufferData(a,c,l),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function t(o,a,c){let l=a.array,h=a.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,l);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],g=h[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,h[u]=g)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let g=h[f];n.bufferSubData(c,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,A(o,a));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(c.buffer,o,a),c.version=o.version}}return{get:i,remove:s,update:r}}var Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mp=`#define PI 3.141592653589793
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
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
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`struct PhysicalMaterial {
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
}`,qp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
}`,eg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,fg=`#define NORMAL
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
}`,dg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
}`,_g=`#define TOON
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
}`,xg=`#define TOON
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
}`,vg=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,wg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Yd,alphahash_pars_fragment:Zd,alphamap_fragment:Kd,alphamap_pars_fragment:$d,alphatest_fragment:Jd,alphatest_pars_fragment:jd,aomap_fragment:Qd,aomap_pars_fragment:ep,batching_pars_vertex:Ap,batching_vertex:tp,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:op,clipping_planes_fragment:ap,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:lp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:fp,color_pars_vertex:dp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:_p,displacementmap_pars_vertex:xp,displacementmap_vertex:vp,emissivemap_fragment:yp,emissivemap_pars_fragment:Mp,colorspace_fragment:Sp,colorspace_pars_fragment:wp,envmap_fragment:bp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ep,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:Hp,envmap_vertex:Pp,fog_vertex:Cp,fog_pars_vertex:Dp,fog_fragment:Ip,fog_pars_fragment:Lp,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Bp,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Fp,lights_pars_begin:Op,lights_toon_fragment:zp,lights_toon_pars_fragment:kp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:Yp,lights_fragment_end:Zp,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:Jp,logdepthbuf_vertex:jp,map_fragment:Qp,map_pars_fragment:em,map_particle_fragment:Am,map_particle_pars_fragment:tm,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:rm,morphnormal_vertex:om,morphtarget_pars_vertex:am,morphtarget_vertex:cm,normal_fragment_begin:lm,normal_fragment_maps:hm,normal_pars_fragment:um,normal_pars_vertex:fm,normal_vertex:dm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:xm,opaque_fragment:vm,packing:ym,premultiplied_alpha_fragment:Mm,project_vertex:Sm,dithering_fragment:wm,dithering_pars_fragment:bm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Pm,shadowmap_vertex:Cm,shadowmask_pars_fragment:Dm,skinbase_vertex:Im,skinning_pars_vertex:Lm,skinning_vertex:Um,skinnormal_vertex:Bm,specularmap_fragment:Nm,specularmap_pars_fragment:Fm,tonemapping_fragment:Om,tonemapping_pars_fragment:Hm,transmission_fragment:zm,transmission_pars_fragment:km,uv_pars_fragment:Vm,uv_pars_vertex:Gm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:qm,background_frag:Ym,backgroundCube_vert:Zm,backgroundCube_frag:Km,cube_vert:$m,cube_frag:Jm,depth_vert:jm,depth_frag:Qm,distanceRGBA_vert:eg,distanceRGBA_frag:Ag,equirect_vert:tg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:cg,meshmatcap_vert:lg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:fg,meshphong_vert:dg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:_g,meshtoon_frag:xg,points_vert:vg,points_frag:yg,shadow_vert:Mg,shadow_frag:Sg,sprite_vert:wg,sprite_frag:bg},te={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},en={basic:{uniforms:YA([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:YA([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ye(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:YA([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:YA([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:YA([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new ye(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:YA([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:YA([te.points,te.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:YA([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:YA([te.common,te.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:YA([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:YA([te.sprite,te.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:YA([te.common,te.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:YA([te.lights,te.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};en.physical={uniforms:YA([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var la={r:0,b:0,g:0},gi=new zt,Tg=new Ee;function Eg(n,e,A,t,i,s,r){let o=new ye(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function m(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?A:e).get(v)),v}function g(w){let v=!1,R=m(w);R===null?d(o,a):R&&R.isColor&&(d(R,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,v){let R=m(v);R&&(R.isCubeTexture||R.mapping===sr)?(l===void 0&&(l=new Ke(new bt(1,1,1),new NA({name:"BackgroundCubeMaterial",uniforms:mi(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:kA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),gi.copy(v.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),l.material.uniforms.envMap.value=R,l.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(gi)),l.material.toneMapped=Ve.getTransfer(R.colorSpace)!==nA,(h!==R||u!==R.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=R,u=R.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Ke(new zA(2,2),new NA({name:"BackgroundMaterial",uniforms:mi(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(R.colorSpace)!==nA,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||u!==R.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=R,u=R.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,v){w.getRGB(la,Nc(n)),t.buffers.color.setClear(la.r,la.g,la.b,v,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),a=v,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,d(o,a)},render:g,addToRenderList:p,dispose:M}}function Rg(n,e){let A=n.getParameter(n.MAX_VERTEX_ATTRIBS),t={},i=u(null),s=i,r=!1;function o(x,T,N,F,V){let K=!1,W=h(F,N,T);s!==W&&(s=W,c(s.object)),K=f(x,F,N,V),K&&m(x,F,N,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,v(x,T,N,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function a(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function l(x){return n.deleteVertexArray(x)}function h(x,T,N){let F=N.wireframe===!0,V=t[x.id];V===void 0&&(V={},t[x.id]=V);let K=V[T.id];K===void 0&&(K={},V[T.id]=K);let W=K[F];return W===void 0&&(W=u(a()),K[F]=W),W}function u(x){let T=[],N=[],F=[];for(let V=0;V<A;V++)T[V]=0,N[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:F,object:x,attributes:{},index:null}}function f(x,T,N,F){let V=s.attributes,K=T.attributes,W=0,q=N.getAttributes();for(let z in q)if(q[z].location>=0){let ae=V[z],ge=K[z];if(ge===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(ge=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(ge=x.instanceColor)),ae===void 0||ae.attribute!==ge||ge&&ae.data!==ge.data)return!0;W++}return s.attributesNum!==W||s.index!==F}function m(x,T,N,F){let V={},K=T.attributes,W=0,q=N.getAttributes();for(let z in q)if(q[z].location>=0){let ae=K[z];ae===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor));let ge={};ge.attribute=ae,ae&&ae.data&&(ge.data=ae.data),V[z]=ge,W++}s.attributes=V,s.attributesNum=W,s.index=F}function g(){let x=s.newAttributes;for(let T=0,N=x.length;T<N;T++)x[T]=0}function p(x){d(x,0)}function d(x,T){let N=s.newAttributes,F=s.enabledAttributes,V=s.attributeDivisors;N[x]=1,F[x]===0&&(n.enableVertexAttribArray(x),F[x]=1),V[x]!==T&&(n.vertexAttribDivisor(x,T),V[x]=T)}function M(){let x=s.newAttributes,T=s.enabledAttributes;for(let N=0,F=T.length;N<F;N++)T[N]!==x[N]&&(n.disableVertexAttribArray(N),T[N]=0)}function w(x,T,N,F,V,K,W){W===!0?n.vertexAttribIPointer(x,T,N,V,K):n.vertexAttribPointer(x,T,N,F,V,K)}function v(x,T,N,F){g();let V=F.attributes,K=N.getAttributes(),W=T.defaultAttributeValues;for(let q in K){let z=K[q];if(z.location>=0){let ee=V[q];if(ee===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(ee=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(ee=x.instanceColor)),ee!==void 0){let ae=ee.normalized,ge=ee.itemSize,ze=e.get(ee);if(ze===void 0)continue;let oA=ze.buffer,Y=ze.type,Ae=ze.bytesPerElement,de=Y===n.INT||Y===n.UNSIGNED_INT||ee.gpuType===Co;if(ee.isInterleavedBufferAttribute){let ie=ee.data,Me=ie.stride,Je=ee.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<z.locationSize;Re++)d(z.location+Re,ie.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<z.locationSize;Re++)p(z.location+Re);n.bindBuffer(n.ARRAY_BUFFER,oA);for(let Re=0;Re<z.locationSize;Re++)w(z.location+Re,ge/z.locationSize,Y,ae,Me*Ae,(Je+ge/z.locationSize*Re)*Ae,de)}else{if(ee.isInstancedBufferAttribute){for(let ie=0;ie<z.locationSize;ie++)d(z.location+ie,ee.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ie=0;ie<z.locationSize;ie++)p(z.location+ie);n.bindBuffer(n.ARRAY_BUFFER,oA);for(let ie=0;ie<z.locationSize;ie++)w(z.location+ie,ge/z.locationSize,Y,ae,ge*Ae,ge/z.locationSize*ie*Ae,de)}}else if(W!==void 0){let ae=W[q];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(z.location,ae);break;case 3:n.vertexAttrib3fv(z.location,ae);break;case 4:n.vertexAttrib4fv(z.location,ae);break;default:n.vertexAttrib1fv(z.location,ae)}}}}M()}function R(){I();for(let x in t){let T=t[x];for(let N in T){let F=T[N];for(let V in F)l(F[V].object),delete F[V];delete T[N]}delete t[x]}}function E(x){if(t[x.id]===void 0)return;let T=t[x.id];for(let N in T){let F=T[N];for(let V in F)l(F[V].object),delete F[V];delete T[N]}delete t[x.id]}function P(x){for(let T in t){let N=t[T];if(N[x.id]===void 0)continue;let F=N[x.id];for(let V in F)l(F[V].object),delete F[V];delete N[x.id]}}function I(){S(),r=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function Pg(n,e,A){let t;function i(c){t=c}function s(c,l){n.drawArrays(t,c,l),A.update(l,t,1)}function r(c,l,h){h!==0&&(n.drawArraysInstanced(t,c,l,h),A.update(l,t,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,c,0,l,0,h);let f=0;for(let m=0;m<h;m++)f+=l[m];A.update(f,t,1)}function a(c,l,h,u){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],l[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(t,c,0,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=l[g]*u[g];A.update(m,t,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function Cg(n,e,A,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){return!(P!==FA&&t.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let I=P===VA&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ut&&t.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Tt&&!I)}function a(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=A.precision!==void 0?A.precision:"highp",l=a(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let h=A.logarithmicDepthBuffer===!0,u=A.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:R,maxSamples:E}}function Dg(n){let e=this,A=null,t=0,i=!1,s=!1,r=new yt,o=new Ue,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||t!==0||i;return i=u,t=h.length,f},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){A=l(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!i||m===null||m.length===0||s&&!p)s?l(null):c();else{let M=s?0:t,w=M*4,v=d.clippingState||null;a.value=v,v=l(m,u,w,f);for(let R=0;R!==w;++R)v[R]=A[R];d.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){a.value!==A&&(a.value=A,a.needsUpdate=t>0),e.numPlanes=t,e.numIntersection=0}function l(h,u,f,m){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=a.value,m!==!0||p===null){let d=f+g*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let w=0,v=f;w!==g;++w,v+=4)r.copy(h[w]).applyMatrix4(M,o),r.normal.toArray(p,v),p[v+3]=r.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Ig(n){let e=new WeakMap;function A(r,o){return o===ts?r.mapping=di:o===Po&&(r.mapping=pi),r}function t(r){if(r&&r.isTexture){let o=r.mapping;if(o===ts||o===Po)if(e.has(r)){let a=e.get(r).texture;return A(a,r.mapping)}else{let a=r.image;if(a&&a.height>0){let c=new Zi(a.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",i),A(c.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function s(){e=new WeakMap}return{get:t,dispose:s}}var ls=4,Ru=[.125,.215,.35,.446,.526,.582],vi=20,zc=new ht,Pu=new ye,kc=null,Vc=0,Gc=0,Wc=!1,xi=(1+Math.sqrt(5))/2,cs=1/xi,Cu=[new C(-xi,cs,0),new C(xi,cs,0),new C(-cs,0,xi),new C(cs,0,xi),new C(0,xi,-cs),new C(0,xi,cs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Lg=new C,us=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,A=0,t=.1,i=100,s={}){let{size:r=256,position:o=Lg}=s;kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,t,i,a,o),A>0&&this._blur(a,0,0,A),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,A=null){return this._fromTexture(e,A)}fromCubemap(e,A=null){return this._fromTexture(e,A)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kc,Vc,Gc),this._renderer.xr.enabled=Wc,e.scissorTest=!1,ha(e,0,0,e.width,e.height)}_fromTexture(e,A){e.mapping===di||e.mapping===pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=A||this._allocateTargets();return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),A=4*this._cubeSize,t={magFilter:rA,minFilter:rA,generateMipmaps:!1,type:VA,format:FA,colorSpace:HA,depthBuffer:!1},i=Du(e,A,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==A){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(e,A,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ug(s)),this._blurMaterial=Bg(s,e,A)}return i}_compileMaterial(e){let A=new Ke(this._lodPlanes[0],e);this._renderer.compile(A,zc)}_sceneToCubeUV(e,A,t,i,s){let a=new yA(90,1,A,t),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Pu),h.toneMapping=Vt,h.autoClear=!1;let m=new nt({name:"PMREM.Background",side:kA,depthWrite:!1,depthTest:!1}),g=new Ke(new bt,m),p=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,p=!0):(m.color.copy(Pu),p=!0);for(let M=0;M<6;M++){let w=M%3;w===0?(a.up.set(0,c[M],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[M],s.y,s.z)):w===1?(a.up.set(0,0,c[M]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[M],s.z)):(a.up.set(0,c[M],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[M]));let v=this._cubeSize;ha(i,w*v,M>2?v:0,v,v),h.setRenderTarget(i),p&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=d}_textureToCubeUV(e,A){let t=this._renderer,i=e.mapping===di||e.mapping===pi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Ke(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;ha(A,0,0,3*a,2*a),t.setRenderTarget(A),t.render(r,zc)}_applyPMREM(e){let A=this._renderer,t=A.autoClear;A.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cu[(i-s-1)%Cu.length];this._blur(e,s-1,s,r,o)}A.autoClear=t}_blur(e,A,t,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,A,t,i,"latitudinal",s),this._halfBlur(r,e,t,t,i,"longitudinal",s)}_halfBlur(e,A,t,i,s,r,o){let a=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new Ke(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[t]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*vi-1),g=s/m,p=isFinite(s)?1+Math.floor(l*g):vi;p>vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${vi}`);let d=[],M=0;for(let P=0;P<vi;++P){let I=P/g,S=Math.exp(-I*I/2);d.push(S),P===0?M+=S:P<p&&(M+=2*S)}for(let P=0;P<d.length;P++)d[P]=d[P]/M;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:w}=this;u.dTheta.value=m,u.mipInt.value=w-t;let v=this._sizeLods[i],R=3*v*(i>w-ls?i-w+ls:0),E=4*(this._cubeSize-v);ha(A,R,E,3*v,2*v),a.setRenderTarget(A),a.render(h,zc)}};function Ug(n){let e=[],A=[],t=[],i=n,s=n-ls+1+Ru.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);A.push(o);let a=1/o;r>n-ls?a=Ru[r-n+ls-1]:r===0&&(a=0),t.push(a);let c=1/(o-2),l=-c,h=1+c,u=[l,l,h,l,h,h,l,l,h,h,l,h],f=6,m=6,g=3,p=2,d=1,M=new Float32Array(g*m*f),w=new Float32Array(p*m*f),v=new Float32Array(d*m*f);for(let E=0;E<f;E++){let P=E%3*2/3-1,I=E>2?0:-1,S=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];M.set(S,g*m*E),w.set(u,p*m*E);let x=[E,E,E,E,E,E];v.set(x,d*m*E)}let R=new DA;R.setAttribute("position",new sA(M,g)),R.setAttribute("uv",new sA(w,p)),R.setAttribute("faceIndex",new sA(v,d)),e.push(R),i>ls&&i--}return{lodPlanes:e,sizeLods:A,sigmas:t}}function Du(n,e,A){let t=new CA(n,e,A);return t.texture.mapping=sr,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function ha(n,e,A,t,i){n.viewport.set(e,A,t,i),n.scissor.set(e,A,t,i)}function Bg(n,e,A){let t=new Float32Array(vi),i=new C(0,1,0);return new NA({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/A,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:el(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Iu(){return new NA({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Lu(){return new NA({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function Ng(n){let e=new WeakMap,A=null;function t(o){if(o&&o.isTexture){let a=o.mapping,c=a===ts||a===Po,l=a===di||a===pi;if(c||l){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return A===null&&(A=new us(n)),h=c?A.fromEquirectangular(o,h):A.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||l&&f&&i(f)?(A===null&&(A=new us(n)),h=c?A.fromEquirectangular(o):A.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let a=0,c=6;for(let l=0;l<c;l++)o[l]!==void 0&&a++;return a===c}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap,A!==null&&(A.dispose(),A=null)}return{get:t,dispose:r}}function Fg(n){let e={};function A(t){if(e[t]!==void 0)return e[t];let i;switch(t){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(t)}return e[t]=i,i}return{has:function(t){return A(t)!==null},init:function(){A("EXT_color_buffer_float"),A("WEBGL_clip_cull_distance"),A("OES_texture_float_linear"),A("EXT_color_buffer_half_float"),A("WEBGL_multisampled_render_to_texture"),A("WEBGL_render_shared_exponent")},get:function(t){let i=A(t);return i===null&&fr("THREE.WebGLRenderer: "+t+" extension not supported."),i}}}function Og(n,e,A,t){let i={},s=new WeakMap;function r(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete i[u.id];let f=s.get(u);f&&(e.remove(f),s.delete(u)),t.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,A.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,A.memory.geometries++),u}function a(h){let u=h.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(h){let u=[],f=h.index,m=h.attributes.position,g=0;if(f!==null){let M=f.array;g=f.version;for(let w=0,v=M.length;w<v;w+=3){let R=M[w+0],E=M[w+1],P=M[w+2];u.push(R,E,E,P,P,R)}}else if(m!==void 0){let M=m.array;g=m.version;for(let w=0,v=M.length/3-1;w<v;w+=3){let R=w+0,E=w+1,P=w+2;u.push(R,E,E,P,P,R)}}else return;let p=new(Bc(u)?Os:Fs)(u,1);p.version=g;let d=s.get(h);d&&e.remove(d),s.set(h,p)}function l(h){let u=s.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:a,getWireframeAttribute:l}}function Hg(n,e,A){let t;function i(u){t=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function a(u,f){n.drawElements(t,f,s,u*r),A.update(f,t,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(t,f,s,u*r,m),A.update(f,t,m))}function l(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,f,0,s,u,0,m);let p=0;for(let d=0;d<m;d++)p+=f[d];A.update(p,t,1)}function h(u,f,m,g){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)c(u[d]/r,f[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(t,f,0,s,u,0,g,0,m);let d=0;for(let M=0;M<m;M++)d+=f[M]*g[M];A.update(d,t,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function zg(n){let e={geometries:0,textures:0},A={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,r,o){switch(A.calls++,r){case n.TRIANGLES:A.triangles+=o*(s/3);break;case n.LINES:A.lines+=o*(s/2);break;case n.LINE_STRIP:A.lines+=o*(s-1);break;case n.LINE_LOOP:A.lines+=o*s;break;case n.POINTS:A.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){A.calls=0,A.triangles=0,A.points=0,A.lines=0}return{memory:e,render:A,programs:null,autoReset:!0,reset:i,update:t}}function kg(n,e,A){let t=new WeakMap,i=new Le;function s(r,o,a){let c=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=l!==void 0?l.length:0,u=t.get(o);if(u===void 0||u.count!==h){let S=function(){P.dispose(),t.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),g===!0&&(w=3);let v=o.attributes.position.count*w,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*R*4*h),P=new qi(E,v,R,h);P.type=Tt,P.needsUpdate=!0;let I=w*4;for(let x=0;x<h;x++){let T=p[x],N=d[x],F=M[x],V=v*R*4*x;for(let K=0;K<T.count;K++){let W=K*I;f===!0&&(i.fromBufferAttribute(T,K),E[V+W+0]=i.x,E[V+W+1]=i.y,E[V+W+2]=i.z,E[V+W+3]=0),m===!0&&(i.fromBufferAttribute(N,K),E[V+W+4]=i.x,E[V+W+5]=i.y,E[V+W+6]=i.z,E[V+W+7]=0),g===!0&&(i.fromBufferAttribute(F,K),E[V+W+8]=i.x,E[V+W+9]=i.y,E[V+W+10]=i.z,E[V+W+11]=F.itemSize===4?i.w:1)}}u={count:h,texture:P,size:new we(v,R)},t.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,A);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=o.morphTargetsRelative?1:1-f;a.getUniforms().setValue(n,"morphTargetBaseInfluence",m),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",u.texture,A),a.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Vg(n,e,A,t){let i=new WeakMap;function s(a){let c=t.render.frame,l=a.geometry,h=e.get(a,l);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==c&&(A.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&A.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,c))),a.isSkinnedMesh){let u=a.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function r(){i=new WeakMap}function o(a){let c=a.target;c.removeEventListener("dispose",o),A.remove(c.instanceMatrix),c.instanceColor!==null&&A.remove(c.instanceColor)}return{update:s,dispose:r}}var ju=new pA,Uu=new ui(1,1),Qu=new qi,ef=new so,Af=new zs,Bu=[],Nu=[],Fu=new Float32Array(16),Ou=new Float32Array(9),Hu=new Float32Array(4);function fs(n,e,A){let t=n[0];if(t<=0||t>0)return n;let i=e*A,s=Bu[i];if(s===void 0&&(s=new Float32Array(i),Bu[i]=s),e!==0){t.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=A,n[r].toArray(s,o)}return s}function IA(n,e){if(n.length!==e.length)return!1;for(let A=0,t=n.length;A<t;A++)if(n[A]!==e[A])return!1;return!0}function LA(n,e){for(let A=0,t=e.length;A<t;A++)n[A]=e[A]}function da(n,e){let A=Nu[e];A===void 0&&(A=new Int32Array(e),Nu[e]=A);for(let t=0;t!==e;++t)A[t]=n.allocateTextureUnit();return A}function Gg(n,e){let A=this.cache;A[0]!==e&&(n.uniform1f(this.addr,e),A[0]=e)}function Wg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(IA(A,e))return;n.uniform2fv(this.addr,e),LA(A,e)}}function Xg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else if(e.r!==void 0)(A[0]!==e.r||A[1]!==e.g||A[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),A[0]=e.r,A[1]=e.g,A[2]=e.b);else{if(IA(A,e))return;n.uniform3fv(this.addr,e),LA(A,e)}}function qg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(IA(A,e))return;n.uniform4fv(this.addr,e),LA(A,e)}}function Yg(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(IA(A,e))return;n.uniformMatrix2fv(this.addr,!1,e),LA(A,e)}else{if(IA(A,t))return;Hu.set(t),n.uniformMatrix2fv(this.addr,!1,Hu),LA(A,t)}}function Zg(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(IA(A,e))return;n.uniformMatrix3fv(this.addr,!1,e),LA(A,e)}else{if(IA(A,t))return;Ou.set(t),n.uniformMatrix3fv(this.addr,!1,Ou),LA(A,t)}}function Kg(n,e){let A=this.cache,t=e.elements;if(t===void 0){if(IA(A,e))return;n.uniformMatrix4fv(this.addr,!1,e),LA(A,e)}else{if(IA(A,t))return;Fu.set(t),n.uniformMatrix4fv(this.addr,!1,Fu),LA(A,t)}}function $g(n,e){let A=this.cache;A[0]!==e&&(n.uniform1i(this.addr,e),A[0]=e)}function Jg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(IA(A,e))return;n.uniform2iv(this.addr,e),LA(A,e)}}function jg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else{if(IA(A,e))return;n.uniform3iv(this.addr,e),LA(A,e)}}function Qg(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(IA(A,e))return;n.uniform4iv(this.addr,e),LA(A,e)}}function e0(n,e){let A=this.cache;A[0]!==e&&(n.uniform1ui(this.addr,e),A[0]=e)}function A0(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),A[0]=e.x,A[1]=e.y);else{if(IA(A,e))return;n.uniform2uiv(this.addr,e),LA(A,e)}}function t0(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),A[0]=e.x,A[1]=e.y,A[2]=e.z);else{if(IA(A,e))return;n.uniform3uiv(this.addr,e),LA(A,e)}}function n0(n,e){let A=this.cache;if(e.x!==void 0)(A[0]!==e.x||A[1]!==e.y||A[2]!==e.z||A[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),A[0]=e.x,A[1]=e.y,A[2]=e.z,A[3]=e.w);else{if(IA(A,e))return;n.uniform4uiv(this.addr,e),LA(A,e)}}function i0(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(Uu.compareFunction=Lc,s=Uu):s=ju,A.setTexture2D(e||s,i)}function s0(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTexture3D(e||ef,i)}function r0(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTextureCube(e||Af,i)}function o0(n,e,A){let t=this.cache,i=A.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),A.setTexture2DArray(e||Qu,i)}function a0(n){switch(n){case 5126:return Gg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return Zg;case 35676:return Kg;case 5124:case 35670:return $g;case 35667:case 35671:return Jg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return e0;case 36294:return A0;case 36295:return t0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return o0}}function c0(n,e){n.uniform1fv(this.addr,e)}function l0(n,e){let A=fs(e,this.size,2);n.uniform2fv(this.addr,A)}function h0(n,e){let A=fs(e,this.size,3);n.uniform3fv(this.addr,A)}function u0(n,e){let A=fs(e,this.size,4);n.uniform4fv(this.addr,A)}function f0(n,e){let A=fs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,A)}function d0(n,e){let A=fs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,A)}function p0(n,e){let A=fs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,A)}function m0(n,e){n.uniform1iv(this.addr,e)}function g0(n,e){n.uniform2iv(this.addr,e)}function _0(n,e){n.uniform3iv(this.addr,e)}function x0(n,e){n.uniform4iv(this.addr,e)}function v0(n,e){n.uniform1uiv(this.addr,e)}function y0(n,e){n.uniform2uiv(this.addr,e)}function M0(n,e){n.uniform3uiv(this.addr,e)}function S0(n,e){n.uniform4uiv(this.addr,e)}function w0(n,e,A){let t=this.cache,i=e.length,s=da(A,i);IA(t,s)||(n.uniform1iv(this.addr,s),LA(t,s));for(let r=0;r!==i;++r)A.setTexture2D(e[r]||ju,s[r])}function b0(n,e,A){let t=this.cache,i=e.length,s=da(A,i);IA(t,s)||(n.uniform1iv(this.addr,s),LA(t,s));for(let r=0;r!==i;++r)A.setTexture3D(e[r]||ef,s[r])}function T0(n,e,A){let t=this.cache,i=e.length,s=da(A,i);IA(t,s)||(n.uniform1iv(this.addr,s),LA(t,s));for(let r=0;r!==i;++r)A.setTextureCube(e[r]||Af,s[r])}function E0(n,e,A){let t=this.cache,i=e.length,s=da(A,i);IA(t,s)||(n.uniform1iv(this.addr,s),LA(t,s));for(let r=0;r!==i;++r)A.setTexture2DArray(e[r]||Qu,s[r])}function R0(n){switch(n){case 5126:return c0;case 35664:return l0;case 35665:return h0;case 35666:return u0;case 35674:return f0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return _0;case 35669:case 35673:return x0;case 5125:return v0;case 36294:return y0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return E0}}var qc=class{constructor(e,A,t){this.id=e,this.addr=t,this.cache=[],this.type=A.type,this.setValue=a0(A.type)}},Yc=class{constructor(e,A,t){this.id=e,this.addr=t,this.cache=[],this.type=A.type,this.size=A.size,this.setValue=R0(A.type)}},Zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,A,t){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,A[o.id],t)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function zu(n,e){n.seq.push(e),n.map[e.id]=e}function P0(n,e,A){let t=n.name,i=t.length;for(Xc.lastIndex=0;;){let s=Xc.exec(t),r=Xc.lastIndex,o=s[1],a=s[2]==="]",c=s[3];if(a&&(o=o|0),c===void 0||c==="["&&r+2===i){zu(A,c===void 0?new qc(o,n,e):new Yc(o,n,e));break}else{let h=A.map[o];h===void 0&&(h=new Zc(o),zu(A,h)),A=h}}}var hs=class{constructor(e,A){this.seq=[],this.map={};let t=e.getProgramParameter(A,e.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let s=e.getActiveUniform(A,i),r=e.getUniformLocation(A,s.name);P0(s,r,this)}}setValue(e,A,t,i){let s=this.map[A];s!==void 0&&s.setValue(e,t,i)}setOptional(e,A,t){let i=A[t];i!==void 0&&this.setValue(e,t,i)}static upload(e,A,t,i){for(let s=0,r=A.length;s!==r;++s){let o=A[s],a=t[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,A){let t=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in A&&t.push(r)}return t}};function ku(n,e,A){let t=n.createShader(e);return n.shaderSource(t,A),n.compileShader(t),t}var C0=37297,D0=0;function I0(n,e){let A=n.split(`
`),t=[],i=Math.max(e-6,0),s=Math.min(e+6,A.length);for(let r=i;r<s;r++){let o=r+1;t.push(`${o===e?">":" "} ${o}: ${A[r]}`)}return t.join(`
`)}var Vu=new Ue;function L0(n){Ve._getMatrix(Vu,Ve.workingColorSpace,n);let e=`mat3( ${Vu.elements.map(A=>A.toFixed(4))} )`;switch(Ve.getTransfer(n)){case Is:return[e,"LinearTransferOETF"];case nA:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gu(n,e,A){let t=n.getShaderParameter(e,n.COMPILE_STATUS),i=n.getShaderInfoLog(e).trim();if(t&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let r=parseInt(s[1]);return A.toUpperCase()+`

`+i+`

`+I0(n.getShaderSource(e),r)}else return i}function U0(n,e){let A=L0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${A[1]}( vec4( value.rgb * ${A[0]}, value.a ) );`,"}"].join(`
`)}function B0(n,e){let A;switch(e){case tu:A="Linear";break;case nu:A="Reinhard";break;case iu:A="Cineon";break;case su:A="ACESFilmic";break;case ou:A="AgX";break;case au:A="Neutral";break;case ru:A="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),A="Linear"}return"vec3 "+n+"( vec3 color ) { return "+A+"ToneMapping( color ); }"}var ua=new C;function N0(){Ve.getLuminanceCoefficients(ua);let n=ua.x.toFixed(4),e=ua.y.toFixed(4),A=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${A} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function O0(n){let e=[];for(let A in n){let t=n[A];t!==!1&&e.push("#define "+A+" "+t)}return e.join(`
`)}function H0(n,e){let A={},t=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let s=n.getActiveAttrib(e,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),A[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return A}function dr(n){return n!==""}function Wu(n,e){let A=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,A).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(n){return n.replace(z0,V0)}var k0=new Map;function V0(n,e){let A=Be[e];if(A===void 0){let t=k0.get(e);if(t!==void 0)A=Be[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t);else throw new Error("Can not resolve #include <"+e+">")}return Kc(A)}var G0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(n){return n.replace(G0,W0)}function W0(n,e,A,t){let i="";for(let s=parseInt(e);s<parseInt(A);s++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Yu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function X0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qt&&(e="SHADOWMAP_TYPE_VSM"),e}function q0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case di:case pi:e="ENVMAP_TYPE_CUBE";break;case sr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case pi:e="ENVMAP_MODE_REFRACTION";break}return e}function Z0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mc:e="ENVMAP_BLENDING_MULTIPLY";break;case eu:e="ENVMAP_BLENDING_MIX";break;case Au:e="ENVMAP_BLENDING_ADD";break}return e}function K0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let A=Math.log2(e)-2,t=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,A),7*16)),texelHeight:t,maxMip:A}}function $0(n,e,A,t){let i=n.getContext(),s=A.defines,r=A.vertexShader,o=A.fragmentShader,a=X0(A),c=q0(A),l=Y0(A),h=Z0(A),u=K0(A),f=F0(A),m=O0(s),g=i.createProgram(),p,d,M=A.glslVersion?"#version "+A.glslVersion+`
`:"";A.isRawShaderMaterial?(p=["#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m].filter(dr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m].filter(dr).join(`
`),d.length>0&&(d+=`
`)):(p=[Yu(A),"#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m,A.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",A.batching?"#define USE_BATCHING":"",A.batchingColor?"#define USE_BATCHING_COLOR":"",A.instancing?"#define USE_INSTANCING":"",A.instancingColor?"#define USE_INSTANCING_COLOR":"",A.instancingMorph?"#define USE_INSTANCING_MORPH":"",A.useFog&&A.fog?"#define USE_FOG":"",A.useFog&&A.fogExp2?"#define FOG_EXP2":"",A.map?"#define USE_MAP":"",A.envMap?"#define USE_ENVMAP":"",A.envMap?"#define "+l:"",A.lightMap?"#define USE_LIGHTMAP":"",A.aoMap?"#define USE_AOMAP":"",A.bumpMap?"#define USE_BUMPMAP":"",A.normalMap?"#define USE_NORMALMAP":"",A.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",A.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",A.displacementMap?"#define USE_DISPLACEMENTMAP":"",A.emissiveMap?"#define USE_EMISSIVEMAP":"",A.anisotropy?"#define USE_ANISOTROPY":"",A.anisotropyMap?"#define USE_ANISOTROPYMAP":"",A.clearcoatMap?"#define USE_CLEARCOATMAP":"",A.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",A.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",A.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",A.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",A.specularMap?"#define USE_SPECULARMAP":"",A.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",A.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",A.roughnessMap?"#define USE_ROUGHNESSMAP":"",A.metalnessMap?"#define USE_METALNESSMAP":"",A.alphaMap?"#define USE_ALPHAMAP":"",A.alphaHash?"#define USE_ALPHAHASH":"",A.transmission?"#define USE_TRANSMISSION":"",A.transmissionMap?"#define USE_TRANSMISSIONMAP":"",A.thicknessMap?"#define USE_THICKNESSMAP":"",A.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",A.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",A.mapUv?"#define MAP_UV "+A.mapUv:"",A.alphaMapUv?"#define ALPHAMAP_UV "+A.alphaMapUv:"",A.lightMapUv?"#define LIGHTMAP_UV "+A.lightMapUv:"",A.aoMapUv?"#define AOMAP_UV "+A.aoMapUv:"",A.emissiveMapUv?"#define EMISSIVEMAP_UV "+A.emissiveMapUv:"",A.bumpMapUv?"#define BUMPMAP_UV "+A.bumpMapUv:"",A.normalMapUv?"#define NORMALMAP_UV "+A.normalMapUv:"",A.displacementMapUv?"#define DISPLACEMENTMAP_UV "+A.displacementMapUv:"",A.metalnessMapUv?"#define METALNESSMAP_UV "+A.metalnessMapUv:"",A.roughnessMapUv?"#define ROUGHNESSMAP_UV "+A.roughnessMapUv:"",A.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+A.anisotropyMapUv:"",A.clearcoatMapUv?"#define CLEARCOATMAP_UV "+A.clearcoatMapUv:"",A.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+A.clearcoatNormalMapUv:"",A.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+A.clearcoatRoughnessMapUv:"",A.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+A.iridescenceMapUv:"",A.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+A.iridescenceThicknessMapUv:"",A.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+A.sheenColorMapUv:"",A.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+A.sheenRoughnessMapUv:"",A.specularMapUv?"#define SPECULARMAP_UV "+A.specularMapUv:"",A.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+A.specularColorMapUv:"",A.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+A.specularIntensityMapUv:"",A.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+A.transmissionMapUv:"",A.thicknessMapUv?"#define THICKNESSMAP_UV "+A.thicknessMapUv:"",A.vertexTangents&&A.flatShading===!1?"#define USE_TANGENT":"",A.vertexColors?"#define USE_COLOR":"",A.vertexAlphas?"#define USE_COLOR_ALPHA":"",A.vertexUv1s?"#define USE_UV1":"",A.vertexUv2s?"#define USE_UV2":"",A.vertexUv3s?"#define USE_UV3":"",A.pointsUvs?"#define USE_POINTS_UV":"",A.flatShading?"#define FLAT_SHADED":"",A.skinning?"#define USE_SKINNING":"",A.morphTargets?"#define USE_MORPHTARGETS":"",A.morphNormals&&A.flatShading===!1?"#define USE_MORPHNORMALS":"",A.morphColors?"#define USE_MORPHCOLORS":"",A.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+A.morphTextureStride:"",A.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+A.morphTargetsCount:"",A.doubleSided?"#define DOUBLE_SIDED":"",A.flipSided?"#define FLIP_SIDED":"",A.shadowMapEnabled?"#define USE_SHADOWMAP":"",A.shadowMapEnabled?"#define "+a:"",A.sizeAttenuation?"#define USE_SIZEATTENUATION":"",A.numLightProbes>0?"#define USE_LIGHT_PROBES":"",A.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",A.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),d=[Yu(A),"#define SHADER_TYPE "+A.shaderType,"#define SHADER_NAME "+A.shaderName,m,A.useFog&&A.fog?"#define USE_FOG":"",A.useFog&&A.fogExp2?"#define FOG_EXP2":"",A.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",A.map?"#define USE_MAP":"",A.matcap?"#define USE_MATCAP":"",A.envMap?"#define USE_ENVMAP":"",A.envMap?"#define "+c:"",A.envMap?"#define "+l:"",A.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",A.lightMap?"#define USE_LIGHTMAP":"",A.aoMap?"#define USE_AOMAP":"",A.bumpMap?"#define USE_BUMPMAP":"",A.normalMap?"#define USE_NORMALMAP":"",A.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",A.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",A.emissiveMap?"#define USE_EMISSIVEMAP":"",A.anisotropy?"#define USE_ANISOTROPY":"",A.anisotropyMap?"#define USE_ANISOTROPYMAP":"",A.clearcoat?"#define USE_CLEARCOAT":"",A.clearcoatMap?"#define USE_CLEARCOATMAP":"",A.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",A.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",A.dispersion?"#define USE_DISPERSION":"",A.iridescence?"#define USE_IRIDESCENCE":"",A.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",A.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",A.specularMap?"#define USE_SPECULARMAP":"",A.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",A.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",A.roughnessMap?"#define USE_ROUGHNESSMAP":"",A.metalnessMap?"#define USE_METALNESSMAP":"",A.alphaMap?"#define USE_ALPHAMAP":"",A.alphaTest?"#define USE_ALPHATEST":"",A.alphaHash?"#define USE_ALPHAHASH":"",A.sheen?"#define USE_SHEEN":"",A.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",A.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",A.transmission?"#define USE_TRANSMISSION":"",A.transmissionMap?"#define USE_TRANSMISSIONMAP":"",A.thicknessMap?"#define USE_THICKNESSMAP":"",A.vertexTangents&&A.flatShading===!1?"#define USE_TANGENT":"",A.vertexColors||A.instancingColor||A.batchingColor?"#define USE_COLOR":"",A.vertexAlphas?"#define USE_COLOR_ALPHA":"",A.vertexUv1s?"#define USE_UV1":"",A.vertexUv2s?"#define USE_UV2":"",A.vertexUv3s?"#define USE_UV3":"",A.pointsUvs?"#define USE_POINTS_UV":"",A.gradientMap?"#define USE_GRADIENTMAP":"",A.flatShading?"#define FLAT_SHADED":"",A.doubleSided?"#define DOUBLE_SIDED":"",A.flipSided?"#define FLIP_SIDED":"",A.shadowMapEnabled?"#define USE_SHADOWMAP":"",A.shadowMapEnabled?"#define "+a:"",A.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",A.numLightProbes>0?"#define USE_LIGHT_PROBES":"",A.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",A.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",A.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",A.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",A.toneMapping!==Vt?"#define TONE_MAPPING":"",A.toneMapping!==Vt?Be.tonemapping_pars_fragment:"",A.toneMapping!==Vt?B0("toneMapping",A.toneMapping):"",A.dithering?"#define DITHERING":"",A.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,U0("linearToOutputTexel",A.outputColorSpace),N0(),A.useDepthPacking?"#define DEPTH_PACKING "+A.depthPacking:"",`
`].filter(dr).join(`
`)),r=Kc(r),r=Wu(r,A),r=Xu(r,A),o=Kc(o),o=Wu(o,A),o=Xu(o,A),r=qu(r),o=qu(o),A.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",A.glslVersion===as?"":"layout(location = 0) out highp vec4 pc_fragColor;",A.glslVersion===as?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=M+p+r,v=M+d+o,R=ku(i,i.VERTEX_SHADER,w),E=ku(i,i.FRAGMENT_SHADER,v);i.attachShader(g,R),i.attachShader(g,E),A.index0AttributeName!==void 0?i.bindAttribLocation(g,0,A.index0AttributeName):A.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function P(T){if(n.debug.checkShaderErrors){let N=i.getProgramInfoLog(g).trim(),F=i.getShaderInfoLog(R).trim(),V=i.getShaderInfoLog(E).trim(),K=!0,W=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,g,R,E);else{let q=Gu(i,R,"vertex"),z=Gu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+q+`
`+z)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||V==="")&&(W=!1);W&&(T.diagnostics={runnable:K,programLog:N,vertexShader:{log:F,prefix:p},fragmentShader:{log:V,prefix:d}})}i.deleteShader(R),i.deleteShader(E),I=new hs(i,g),S=H0(i,g)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let x=A.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(g,C0)),x},this.destroy=function(){t.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=A.shaderType,this.name=A.shaderName,this.id=D0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=E,this}var J0=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let A=e.vertexShader,t=e.fragmentShader,i=this._getShaderStage(A),s=this._getShaderStage(t),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let A=this.materialCache.get(e);for(let t of A)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let A=this.materialCache,t=A.get(e);return t===void 0&&(t=new Set,A.set(e,t)),t}_getShaderStage(e){let A=this.shaderCache,t=A.get(e);return t===void 0&&(t=new Jc(e),A.set(e,t)),t}},Jc=class{constructor(e){this.id=J0++,this.code=e,this.usedTimes=0}};function j0(n,e,A,t,i,s,r){let o=new Bs,a=new $c,c=new Set,l=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,x,T,N,F){let V=N.fog,K=F.geometry,W=S.isMeshStandardMaterial?N.environment:null,q=(S.isMeshStandardMaterial?A:e).get(S.envMap||W),z=q&&q.mapping===sr?q.image.height:null,ee=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ae=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ge=ae!==void 0?ae.length:0,ze=0;K.morphAttributes.position!==void 0&&(ze=1),K.morphAttributes.normal!==void 0&&(ze=2),K.morphAttributes.color!==void 0&&(ze=3);let oA,Y,Ae,de;if(ee){let AA=en[ee];oA=AA.vertexShader,Y=AA.fragmentShader}else oA=S.vertexShader,Y=S.fragmentShader,a.update(S),Ae=a.getVertexShaderID(S),de=a.getFragmentShaderID(S);let ie=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Je=F.isInstancedMesh===!0,Re=F.isBatchedMesh===!0,wA=!!S.map,fA=!!S.matcap,Ge=!!q,D=!!S.aoMap,gt=!!S.lightMap,qe=!!S.bumpMap,We=!!S.normalMap,_e=!!S.displacementMap,lA=!!S.emissiveMap,me=!!S.metalnessMap,b=!!S.roughnessMap,_=S.anisotropy>0,O=S.clearcoat>0,Z=S.dispersion>0,J=S.iridescence>0,X=S.sheen>0,pe=S.transmission>0,se=_&&!!S.anisotropyMap,Se=O&&!!S.clearcoatMap,be=O&&!!S.clearcoatNormalMap,j=O&&!!S.clearcoatRoughnessMap,he=J&&!!S.iridescenceMap,Te=J&&!!S.iridescenceThicknessMap,Ce=X&&!!S.sheenColorMap,ue=X&&!!S.sheenRoughnessMap,Xe=!!S.specularMap,Fe=!!S.specularColorMap,cA=!!S.specularIntensityMap,L=pe&&!!S.transmissionMap,re=pe&&!!S.thicknessMap,G=!!S.gradientMap,$=!!S.alphaMap,ce=S.alphaTest>0,oe=!!S.alphaHash,Ne=!!S.extensions,_A=Vt;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(_A=n.toneMapping);let GA={shaderID:ee,shaderType:S.type,shaderName:S.name,vertexShader:oA,fragmentShader:Y,defines:S.defines,customVertexShaderID:Ae,customFragmentShaderID:de,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Re,batchingColor:Re&&F._colorsTexture!==null,instancing:Je,instancingColor:Je&&F.instanceColor!==null,instancingMorph:Je&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:HA,alphaToCoverage:!!S.alphaToCoverage,map:wA,matcap:fA,envMap:Ge,envMapMode:Ge&&q.mapping,envMapCubeUVHeight:z,aoMap:D,lightMap:gt,bumpMap:qe,normalMap:We,displacementMap:u&&_e,emissiveMap:lA,normalMapObjectSpace:We&&S.normalMapType===fu,normalMapTangentSpace:We&&S.normalMapType===Ic,metalnessMap:me,roughnessMap:b,anisotropy:_,anisotropyMap:se,clearcoat:O,clearcoatMap:Se,clearcoatNormalMap:be,clearcoatRoughnessMap:j,dispersion:Z,iridescence:J,iridescenceMap:he,iridescenceThicknessMap:Te,sheen:X,sheenColorMap:Ce,sheenRoughnessMap:ue,specularMap:Xe,specularColorMap:Fe,specularIntensityMap:cA,transmission:pe,transmissionMap:L,thicknessMap:re,gradientMap:G,opaque:S.transparent===!1&&S.blending===ii&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:ce,alphaHash:oe,combine:S.combine,mapUv:wA&&g(S.map.channel),aoMapUv:D&&g(S.aoMap.channel),lightMapUv:gt&&g(S.lightMap.channel),bumpMapUv:qe&&g(S.bumpMap.channel),normalMapUv:We&&g(S.normalMap.channel),displacementMapUv:_e&&g(S.displacementMap.channel),emissiveMapUv:lA&&g(S.emissiveMap.channel),metalnessMapUv:me&&g(S.metalnessMap.channel),roughnessMapUv:b&&g(S.roughnessMap.channel),anisotropyMapUv:se&&g(S.anisotropyMap.channel),clearcoatMapUv:Se&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:be&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(S.sheenRoughnessMap.channel),specularMapUv:Xe&&g(S.specularMap.channel),specularColorMapUv:Fe&&g(S.specularColorMap.channel),specularIntensityMapUv:cA&&g(S.specularIntensityMap.channel),transmissionMapUv:L&&g(S.transmissionMap.channel),thicknessMapUv:re&&g(S.thicknessMap.channel),alphaMapUv:$&&g(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(We||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!K.attributes.uv&&(wA||$),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Me,skinning:F.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:ze,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:_A,decodeVideoTexture:wA&&S.map.isVideoTexture===!0&&Ve.getTransfer(S.map.colorSpace)===nA,decodeVideoTextureEmissive:lA&&S.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(S.emissiveMap.colorSpace)===nA,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===RA,flipSided:S.side===kA,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return GA.vertexUv1s=c.has(1),GA.vertexUv2s=c.has(2),GA.vertexUv3s=c.has(3),c.clear(),GA}function d(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let T in S.defines)x.push(T),x.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(M(x,S),w(x,S),x.push(n.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function w(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let x=m[S.type],T;if(x){let N=en[x];T=ca.clone(N.uniforms)}else T=S.uniforms;return T}function R(S,x){let T;for(let N=0,F=l.length;N<F;N++){let V=l[N];if(V.cacheKey===x){T=V,++T.usedTimes;break}}return T===void 0&&(T=new $0(n,x,S,s),l.push(T)),T}function E(S){if(--S.usedTimes===0){let x=l.indexOf(S);l[x]=l[l.length-1],l.pop(),S.destroy()}}function P(S){a.remove(S)}function I(){a.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:v,acquireProgram:R,releaseProgram:E,releaseShaderCache:P,programs:l,dispose:I}}function Q0(){let n=new WeakMap;function e(r){return n.has(r)}function A(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:e,get:A,remove:t,update:i,dispose:s}}function e_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Zu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ku(){let n=[],e=0,A=[],t=[],i=[];function s(){e=0,A.length=0,t.length=0,i.length=0}function r(h,u,f,m,g,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:u,material:f,groupOrder:m,renderOrder:h.renderOrder,z:g,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=f,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=g,d.group=p),e++,d}function o(h,u,f,m,g,p){let d=r(h,u,f,m,g,p);f.transmission>0?t.push(d):f.transparent===!0?i.push(d):A.push(d)}function a(h,u,f,m,g,p){let d=r(h,u,f,m,g,p);f.transmission>0?t.unshift(d):f.transparent===!0?i.unshift(d):A.unshift(d)}function c(h,u){A.length>1&&A.sort(h||e_),t.length>1&&t.sort(u||Zu),i.length>1&&i.sort(u||Zu)}function l(){for(let h=e,u=n.length;h<u;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:A,transmissive:t,transparent:i,init:s,push:o,unshift:a,finish:l,sort:c}}function A_(){let n=new WeakMap;function e(t,i){let s=n.get(t),r;return s===void 0?(r=new Ku,n.set(t,[r])):i>=s.length?(r=new Ku,s.push(r)):r=s[i],r}function A(){n=new WeakMap}return{get:e,dispose:A}}function t_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let A;switch(e.type){case"DirectionalLight":A={direction:new C,color:new ye};break;case"SpotLight":A={position:new C,direction:new C,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":A={position:new C,color:new ye,distance:0,decay:0};break;case"HemisphereLight":A={direction:new C,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":A={color:new ye,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=A,A}}}function n_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let A;switch(e.type){case"DirectionalLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":A={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=A,A}}}var i_=0;function s_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r_(n){let e=new t_,A=n_(),t={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)t.probe.push(new C);let i=new C,s=new Ee,r=new Ee;function o(c){let l=0,h=0,u=0;for(let S=0;S<9;S++)t.probe[S].set(0,0,0);let f=0,m=0,g=0,p=0,d=0,M=0,w=0,v=0,R=0,E=0,P=0;c.sort(s_);for(let S=0,x=c.length;S<x;S++){let T=c[S],N=T.color,F=T.intensity,V=T.distance,K=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)l+=N.r*F,h+=N.g*F,u+=N.b*F;else if(T.isLightProbe){for(let W=0;W<9;W++)t.probe[W].addScaledVector(T.sh.coefficients[W],F);P++}else if(T.isDirectionalLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,z=A.get(T);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,t.directionalShadow[f]=z,t.directionalShadowMap[f]=K,t.directionalShadowMatrix[f]=T.shadow.matrix,M++}t.directional[f]=W,f++}else if(T.isSpotLight){let W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(N).multiplyScalar(F),W.distance=V,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,t.spot[g]=W;let q=T.shadow;if(T.map&&(t.spotLightMap[R]=T.map,R++,q.updateMatrices(T),T.castShadow&&E++),t.spotLightMatrix[g]=q.matrix,T.castShadow){let z=A.get(T);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,t.spotShadow[g]=z,t.spotShadowMap[g]=K,v++}g++}else if(T.isRectAreaLight){let W=e.get(T);W.color.copy(N).multiplyScalar(F),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),t.rectArea[p]=W,p++}else if(T.isPointLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let q=T.shadow,z=A.get(T);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,t.pointShadow[m]=z,t.pointShadowMap[m]=K,t.pointShadowMatrix[m]=T.shadow.matrix,w++}t.point[m]=W,m++}else if(T.isHemisphereLight){let W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(F),W.groundColor.copy(T.groundColor).multiplyScalar(F),t.hemi[d]=W,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(t.rectAreaLTC1=te.LTC_FLOAT_1,t.rectAreaLTC2=te.LTC_FLOAT_2):(t.rectAreaLTC1=te.LTC_HALF_1,t.rectAreaLTC2=te.LTC_HALF_2)),t.ambient[0]=l,t.ambient[1]=h,t.ambient[2]=u;let I=t.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==g||I.rectAreaLength!==p||I.hemiLength!==d||I.numDirectionalShadows!==M||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==P)&&(t.directional.length=f,t.spot.length=g,t.rectArea.length=p,t.point.length=m,t.hemi.length=d,t.directionalShadow.length=M,t.directionalShadowMap.length=M,t.pointShadow.length=w,t.pointShadowMap.length=w,t.spotShadow.length=v,t.spotShadowMap.length=v,t.directionalShadowMatrix.length=M,t.pointShadowMatrix.length=w,t.spotLightMatrix.length=v+R-E,t.spotLightMap.length=R,t.numSpotLightShadowsWithMaps=E,t.numLightProbes=P,I.directionalLength=f,I.pointLength=m,I.spotLength=g,I.rectAreaLength=p,I.hemiLength=d,I.numDirectionalShadows=M,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=P,t.version=i_++)}function a(c,l){let h=0,u=0,f=0,m=0,g=0,p=l.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let w=c[d];if(w.isDirectionalLight){let v=t.directional[h];v.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),h++}else if(w.isSpotLight){let v=t.spot[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),f++}else if(w.isRectAreaLight){let v=t.rectArea[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),r.identity(),s.copy(w.matrixWorld),s.premultiply(p),r.extractRotation(s),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),m++}else if(w.isPointLight){let v=t.point[u];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),u++}else if(w.isHemisphereLight){let v=t.hemi[g];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:o,setupView:a,state:t}}function $u(n){let e=new r_(n),A=[],t=[];function i(l){c.camera=l,A.length=0,t.length=0}function s(l){A.push(l)}function r(l){t.push(l)}function o(){e.setup(A)}function a(l){e.setupView(A,l)}let c={lightsArray:A,shadowsArray:t,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:a,pushLight:s,pushShadow:r}}function o_(n){let e=new WeakMap;function A(i,s=0){let r=e.get(i),o;return r===void 0?(o=new $u(n),e.set(i,[o])):s>=r.length?(o=new $u(n),r.push(o)):o=r[s],o}function t(){e=new WeakMap}return{get:A,dispose:t}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`;function l_(n,e,A){let t=new On,i=new we,s=new we,r=new Le,o=new ao({depthPacking:uu}),a=new co,c={},l=A.maxTextureSize,h={[Ht]:kA,[kA]:Ht,[RA]:RA},u=new NA({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:a_,fragmentShader:c_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new DA;m.setAttribute("position",new sA(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ke(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let d=this.type;this.render=function(E,P,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),x=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),N=n.state;N.setBlending(yn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=d!==Qt&&this.type===Qt,V=d===Qt&&this.type!==Qt;for(let K=0,W=E.length;K<W;K++){let q=E[K],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let ee=z.getFrameExtents();if(i.multiply(ee),s.copy(z.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(s.x=Math.floor(l/ee.x),i.x=s.x*ee.x,z.mapSize.x=s.x),i.y>l&&(s.y=Math.floor(l/ee.y),i.y=s.y*ee.y,z.mapSize.y=s.y)),z.map===null||F===!0||V===!0){let ge=this.type!==Qt?{minFilter:dA,magFilter:dA}:{};z.map!==null&&z.map.dispose(),z.map=new CA(i.x,i.y,ge),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ae=z.getViewportCount();for(let ge=0;ge<ae;ge++){let ze=z.getViewport(ge);r.set(s.x*ze.x,s.y*ze.y,s.x*ze.z,s.y*ze.w),N.viewport(r),z.updateMatrices(q,ge),t=z.getFrustum(),v(P,I,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===Qt&&M(z,I),z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(S,x,T)};function M(E,P){let I=e.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new CA(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(P,null,I,u,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(P,null,I,f,g,null)}function w(E,P,I,S){let x=null,T=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)x=T;else if(x=I.isPointLight===!0?a:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let N=x.uuid,F=P.uuid,V=c[N];V===void 0&&(V={},c[N]=V);let K=V[F];K===void 0&&(K=x.clone(),V[F]=K,P.addEventListener("dispose",R)),x=K}if(x.visible=P.visible,x.wireframe=P.wireframe,S===Qt?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:h[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=n.properties.get(x);N.light=I}return x}function v(E,P,I,S,x){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Qt)&&(!E.frustumCulled||t.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let F=e.update(E),V=E.material;if(Array.isArray(V)){let K=F.groups;for(let W=0,q=K.length;W<q;W++){let z=K[W],ee=V[z.materialIndex];if(ee&&ee.visible){let ae=w(E,ee,S,x);E.onBeforeShadow(n,E,P,I,F,ae,z),n.renderBufferDirect(I,null,F,ae,E,z),E.onAfterShadow(n,E,P,I,F,ae,z)}}}else if(V.visible){let K=w(E,V,S,x);E.onBeforeShadow(n,E,P,I,F,K,null),n.renderBufferDirect(I,null,F,K,E,null),E.onAfterShadow(n,E,P,I,F,K,null)}}let N=E.children;for(let F=0,V=N.length;F<V;F++)v(N[F],P,I,S,x)}function R(E){E.target.removeEventListener("dispose",R);for(let I in c){let S=c[I],x=E.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}var h_={[Mo]:So,[wo]:Eo,[bo]:Ro,[si]:To,[So]:Mo,[Eo]:wo,[Ro]:bo,[To]:si};function u_(n,e){function A(){let L=!1,re=new Le,G=null,$=new Le(0,0,0,0);return{setMask:function(ce){G!==ce&&!L&&(n.colorMask(ce,ce,ce,ce),G=ce)},setLocked:function(ce){L=ce},setClear:function(ce,oe,Ne,_A,GA){GA===!0&&(ce*=_A,oe*=_A,Ne*=_A),re.set(ce,oe,Ne,_A),$.equals(re)===!1&&(n.clearColor(ce,oe,Ne,_A),$.copy(re))},reset:function(){L=!1,G=null,$.set(-1,0,0,0)}}}function t(){let L=!1,re=!1,G=null,$=null,ce=null;return{setReversed:function(oe){if(re!==oe){let Ne=e.get("EXT_clip_control");oe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),re=oe;let _A=ce;ce=null,this.setClear(_A)}},getReversed:function(){return re},setTest:function(oe){oe?ie(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(oe){G!==oe&&!L&&(n.depthMask(oe),G=oe)},setFunc:function(oe){if(re&&(oe=h_[oe]),$!==oe){switch(oe){case Mo:n.depthFunc(n.NEVER);break;case So:n.depthFunc(n.ALWAYS);break;case wo:n.depthFunc(n.LESS);break;case si:n.depthFunc(n.LEQUAL);break;case bo:n.depthFunc(n.EQUAL);break;case To:n.depthFunc(n.GEQUAL);break;case Eo:n.depthFunc(n.GREATER);break;case Ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=oe}},setLocked:function(oe){L=oe},setClear:function(oe){ce!==oe&&(re&&(oe=1-oe),n.clearDepth(oe),ce=oe)},reset:function(){L=!1,G=null,$=null,ce=null,re=!1}}}function i(){let L=!1,re=null,G=null,$=null,ce=null,oe=null,Ne=null,_A=null,GA=null;return{setTest:function(AA){L||(AA?ie(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(AA){re!==AA&&!L&&(n.stencilMask(AA),re=AA)},setFunc:function(AA,It,sn){(G!==AA||$!==It||ce!==sn)&&(n.stencilFunc(AA,It,sn),G=AA,$=It,ce=sn)},setOp:function(AA,It,sn){(oe!==AA||Ne!==It||_A!==sn)&&(n.stencilOp(AA,It,sn),oe=AA,Ne=It,_A=sn)},setLocked:function(AA){L=AA},setClear:function(AA){GA!==AA&&(n.clearStencil(AA),GA=AA)},reset:function(){L=!1,re=null,G=null,$=null,ce=null,oe=null,Ne=null,_A=null,GA=null}}}let s=new A,r=new t,o=new i,a=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,f=[],m=null,g=!1,p=null,d=null,M=null,w=null,v=null,R=null,E=null,P=new ye(0,0,0),I=0,S=!1,x=null,T=null,N=null,F=null,V=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,q=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=q>=2);let ee=null,ae={},ge=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),oA=new Le().fromArray(ge),Y=new Le().fromArray(ze);function Ae(L,re,G,$){let ce=new Uint8Array(4),oe=n.createTexture();n.bindTexture(L,oe),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<G;Ne++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(re+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return oe}let de={};de[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),r.setFunc(si),qe(!1),We(_c),ie(n.CULL_FACE),D(yn);function ie(L){l[L]!==!0&&(n.enable(L),l[L]=!0)}function Me(L){l[L]!==!1&&(n.disable(L),l[L]=!1)}function Je(L,re){return h[L]!==re?(n.bindFramebuffer(L,re),h[L]=re,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=re),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=re),!0):!1}function Re(L,re){let G=f,$=!1;if(L){G=u.get(re),G===void 0&&(G=[],u.set(re,G));let ce=L.textures;if(G.length!==ce.length||G[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Ne=ce.length;oe<Ne;oe++)G[oe]=n.COLOR_ATTACHMENT0+oe;G.length=ce.length,$=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,$=!0);$&&n.drawBuffers(G)}function wA(L){return m!==L?(n.useProgram(L),m=L,!0):!1}let fA={[Yt]:n.FUNC_ADD,[Oh]:n.FUNC_SUBTRACT,[Hh]:n.FUNC_REVERSE_SUBTRACT};fA[zh]=n.MIN,fA[kh]=n.MAX;let Ge={[Vh]:n.ZERO,[yo]:n.ONE,[Gh]:n.SRC_COLOR,[Ao]:n.SRC_ALPHA,[Kh]:n.SRC_ALPHA_SATURATE,[Yh]:n.DST_COLOR,[Xh]:n.DST_ALPHA,[Wh]:n.ONE_MINUS_SRC_COLOR,[Vi]:n.ONE_MINUS_SRC_ALPHA,[Zh]:n.ONE_MINUS_DST_COLOR,[qh]:n.ONE_MINUS_DST_ALPHA,[$h]:n.CONSTANT_COLOR,[Jh]:n.ONE_MINUS_CONSTANT_COLOR,[jh]:n.CONSTANT_ALPHA,[Qh]:n.ONE_MINUS_CONSTANT_ALPHA};function D(L,re,G,$,ce,oe,Ne,_A,GA,AA){if(L===yn){g===!0&&(Me(n.BLEND),g=!1);return}if(g===!1&&(ie(n.BLEND),g=!0),L!==vo){if(L!==p||AA!==S){if((d!==Yt||v!==Yt)&&(n.blendEquation(n.FUNC_ADD),d=Yt,v=Yt),AA)switch(L){case ii:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ir:n.blendFunc(n.ONE,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ii:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ir:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,w=null,R=null,E=null,P.set(0,0,0),I=0,p=L,S=AA}return}ce=ce||re,oe=oe||G,Ne=Ne||$,(re!==d||ce!==v)&&(n.blendEquationSeparate(fA[re],fA[ce]),d=re,v=ce),(G!==M||$!==w||oe!==R||Ne!==E)&&(n.blendFuncSeparate(Ge[G],Ge[$],Ge[oe],Ge[Ne]),M=G,w=$,R=oe,E=Ne),(_A.equals(P)===!1||GA!==I)&&(n.blendColor(_A.r,_A.g,_A.b,GA),P.copy(_A),I=GA),p=L,S=!1}function gt(L,re){L.side===RA?Me(n.CULL_FACE):ie(n.CULL_FACE);let G=L.side===kA;re&&(G=!G),qe(G),L.blending===ii&&L.transparent===!1?D(yn):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);let $=L.stencilWrite;o.setTest($),$&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),lA(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(L){x!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),x=L)}function We(L){L!==Nh?(ie(n.CULL_FACE),L!==T&&(L===_c?n.cullFace(n.BACK):L===Fh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),T=L}function _e(L){L!==N&&(W&&n.lineWidth(L),N=L)}function lA(L,re,G){L?(ie(n.POLYGON_OFFSET_FILL),(F!==re||V!==G)&&(n.polygonOffset(re,G),F=re,V=G)):Me(n.POLYGON_OFFSET_FILL)}function me(L){L?ie(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function b(L){L===void 0&&(L=n.TEXTURE0+K-1),ee!==L&&(n.activeTexture(L),ee=L)}function _(L,re,G){G===void 0&&(ee===null?G=n.TEXTURE0+K-1:G=ee);let $=ae[G];$===void 0&&($={type:void 0,texture:void 0},ae[G]=$),($.type!==L||$.texture!==re)&&(ee!==G&&(n.activeTexture(G),ee=G),n.bindTexture(L,re||de[L]),$.type=L,$.texture=re)}function O(){let L=ae[ee];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(L){oA.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),oA.copy(L))}function ue(L){Y.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Xe(L,re){let G=c.get(re);G===void 0&&(G=new WeakMap,c.set(re,G));let $=G.get(L);$===void 0&&($=n.getUniformBlockIndex(re,L.name),G.set(L,$))}function Fe(L,re){let $=c.get(re).get(L);a.get(re)!==$&&(n.uniformBlockBinding(re,$,L.__bindingPointIndex),a.set(re,$))}function cA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},ee=null,ae={},h={},u=new WeakMap,f=[],m=null,g=!1,p=null,d=null,M=null,w=null,v=null,R=null,E=null,P=new ye(0,0,0),I=0,S=!1,x=null,T=null,N=null,F=null,V=null,oA.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ie,disable:Me,bindFramebuffer:Je,drawBuffers:Re,useProgram:wA,setBlending:D,setMaterial:gt,setFlipSided:qe,setCullFace:We,setLineWidth:_e,setPolygonOffset:lA,setScissorTest:me,activeTexture:b,bindTexture:_,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:he,texImage3D:Te,updateUBOMapping:Xe,uniformBlockBinding:Fe,texStorage2D:be,texStorage3D:j,texSubImage2D:X,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:Se,scissor:Ce,viewport:ue,reset:cA}}function f_(n,e,A,t,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,l=new WeakMap,h,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,_){return f?new OffscreenCanvas(b,_):Wi("canvas")}function g(b,_,O){let Z=1,J=me(b);if((J.width>O||J.height>O)&&(Z=O/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let X=Math.floor(Z*J.width),pe=Math.floor(Z*J.height);h===void 0&&(h=m(X,pe));let se=_?m(X,pe):h;return se.width=X,se.height=pe,se.getContext("2d").drawImage(b,0,0,X,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+pe+")."),se}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function p(b){return b.generateMipmaps}function d(b){n.generateMipmap(b)}function M(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(b,_,O,Z,J=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let X=_;if(_===n.RED&&(O===n.FLOAT&&(X=n.R32F),O===n.HALF_FLOAT&&(X=n.R16F),O===n.UNSIGNED_BYTE&&(X=n.R8)),_===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.R8UI),O===n.UNSIGNED_SHORT&&(X=n.R16UI),O===n.UNSIGNED_INT&&(X=n.R32UI),O===n.BYTE&&(X=n.R8I),O===n.SHORT&&(X=n.R16I),O===n.INT&&(X=n.R32I)),_===n.RG&&(O===n.FLOAT&&(X=n.RG32F),O===n.HALF_FLOAT&&(X=n.RG16F),O===n.UNSIGNED_BYTE&&(X=n.RG8)),_===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RG8UI),O===n.UNSIGNED_SHORT&&(X=n.RG16UI),O===n.UNSIGNED_INT&&(X=n.RG32UI),O===n.BYTE&&(X=n.RG8I),O===n.SHORT&&(X=n.RG16I),O===n.INT&&(X=n.RG32I)),_===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RGB8UI),O===n.UNSIGNED_SHORT&&(X=n.RGB16UI),O===n.UNSIGNED_INT&&(X=n.RGB32UI),O===n.BYTE&&(X=n.RGB8I),O===n.SHORT&&(X=n.RGB16I),O===n.INT&&(X=n.RGB32I)),_===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),O===n.UNSIGNED_INT&&(X=n.RGBA32UI),O===n.BYTE&&(X=n.RGBA8I),O===n.SHORT&&(X=n.RGBA16I),O===n.INT&&(X=n.RGBA32I)),_===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),_===n.RGBA){let pe=J?Is:Ve.getTransfer(Z);O===n.FLOAT&&(X=n.RGBA32F),O===n.HALF_FLOAT&&(X=n.RGBA16F),O===n.UNSIGNED_BYTE&&(X=pe===nA?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(b,_){let O;return b?_===null||_===zn||_===ss?O=n.DEPTH24_STENCIL8:_===Tt?O=n.DEPTH32F_STENCIL8:_===is&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===zn||_===ss?O=n.DEPTH_COMPONENT24:_===Tt?O=n.DEPTH_COMPONENT32F:_===is&&(O=n.DEPTH_COMPONENT16),O}function R(b,_){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==dA&&b.minFilter!==rA?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function E(b){let _=b.target;_.removeEventListener("dispose",E),I(_),_.isVideoTexture&&l.delete(_)}function P(b){let _=b.target;_.removeEventListener("dispose",P),x(_)}function I(b){let _=t.get(b);if(_.__webglInit===void 0)return;let O=b.source,Z=u.get(O);if(Z){let J=Z[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(b),Object.keys(Z).length===0&&u.delete(O)}t.remove(b)}function S(b){let _=t.get(b);n.deleteTexture(_.__webglTexture);let O=b.source,Z=u.get(O);delete Z[_.__cacheKey],r.memory.textures--}function x(b){let _=t.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),t.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let J=0;J<_.__webglFramebuffer[Z].length;J++)n.deleteFramebuffer(_.__webglFramebuffer[Z][J]);else n.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[Z]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=b.textures;for(let Z=0,J=O.length;Z<J;Z++){let X=t.get(O[Z]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),r.memory.textures--),t.remove(O[Z])}t.remove(b)}let T=0;function N(){T=0}function F(){let b=T;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),T+=1,b}function V(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function K(b,_){let O=t.get(b);if(b.isVideoTexture&&_e(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){let Z=b.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,b,_);return}}A.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+_)}function W(b,_){let O=t.get(b);if(b.version>0&&O.__version!==b.version){Y(O,b,_);return}A.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+_)}function q(b,_){let O=t.get(b);if(b.version>0&&O.__version!==b.version){Y(O,b,_);return}A.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+_)}function z(b,_){let O=t.get(b);if(b.version>0&&O.__version!==b.version){Ae(O,b,_);return}A.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+_)}let ee={[St]:n.REPEAT,[Mt]:n.CLAMP_TO_EDGE,[Nn]:n.MIRRORED_REPEAT},ae={[dA]:n.NEAREST,[ns]:n.NEAREST_MIPMAP_NEAREST,[Mn]:n.NEAREST_MIPMAP_LINEAR,[rA]:n.LINEAR,[Hn]:n.LINEAR_MIPMAP_NEAREST,[rt]:n.LINEAR_MIPMAP_LINEAR},ge={[du]:n.NEVER,[vu]:n.ALWAYS,[pu]:n.LESS,[Lc]:n.LEQUAL,[mu]:n.EQUAL,[xu]:n.GEQUAL,[gu]:n.GREATER,[_u]:n.NOTEQUAL};function ze(b,_){if(_.type===Tt&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===rA||_.magFilter===Hn||_.magFilter===Mn||_.magFilter===rt||_.minFilter===rA||_.minFilter===Hn||_.minFilter===Mn||_.minFilter===rt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,ee[_.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,ee[_.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,ee[_.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,ae[_.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,ae[_.minFilter]),_.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ge[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===dA||_.minFilter!==Mn&&_.minFilter!==rt||_.type===Tt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||t.get(_).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),t.get(_).__currentAnisotropy=_.anisotropy}}}function oA(b,_){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",E));let Z=_.source,J=u.get(Z);J===void 0&&(J={},u.set(Z,J));let X=V(_);if(X!==b.__cacheKey){J[X]===void 0&&(J[X]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),J[X].usedTimes++;let pe=J[b.__cacheKey];pe!==void 0&&(J[b.__cacheKey].usedTimes--,pe.usedTimes===0&&S(_)),b.__cacheKey=X,b.__webglTexture=J[X].texture}return O}function Y(b,_,O){let Z=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=n.TEXTURE_3D);let J=oA(b,_),X=_.source;A.bindTexture(Z,b.__webglTexture,n.TEXTURE0+O);let pe=t.get(X);if(X.version!==pe.__version||J===!0){A.activeTexture(n.TEXTURE0+O);let se=Ve.getPrimaries(Ve.workingColorSpace),Se=_.colorSpace===Sn?null:Ve.getPrimaries(_.colorSpace),be=_.colorSpace===Sn||se===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let j=g(_.image,!1,i.maxTextureSize);j=lA(_,j);let he=s.convert(_.format,_.colorSpace),Te=s.convert(_.type),Ce=w(_.internalFormat,he,Te,_.colorSpace,_.isVideoTexture);ze(Z,_);let ue,Xe=_.mipmaps,Fe=_.isVideoTexture!==!0,cA=pe.__version===void 0||J===!0,L=X.dataReady,re=R(_,j);if(_.isDepthTexture)Ce=v(_.format===rs,_.type),cA&&(Fe?A.texStorage2D(n.TEXTURE_2D,1,Ce,j.width,j.height):A.texImage2D(n.TEXTURE_2D,0,Ce,j.width,j.height,0,he,Te,null));else if(_.isDataTexture)if(Xe.length>0){Fe&&cA&&A.texStorage2D(n.TEXTURE_2D,re,Ce,Xe[0].width,Xe[0].height);for(let G=0,$=Xe.length;G<$;G++)ue=Xe[G],Fe?L&&A.texSubImage2D(n.TEXTURE_2D,G,0,0,ue.width,ue.height,he,Te,ue.data):A.texImage2D(n.TEXTURE_2D,G,Ce,ue.width,ue.height,0,he,Te,ue.data);_.generateMipmaps=!1}else Fe?(cA&&A.texStorage2D(n.TEXTURE_2D,re,Ce,j.width,j.height),L&&A.texSubImage2D(n.TEXTURE_2D,0,0,0,j.width,j.height,he,Te,j.data)):A.texImage2D(n.TEXTURE_2D,0,Ce,j.width,j.height,0,he,Te,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Fe&&cA&&A.texStorage3D(n.TEXTURE_2D_ARRAY,re,Ce,Xe[0].width,Xe[0].height,j.depth);for(let G=0,$=Xe.length;G<$;G++)if(ue=Xe[G],_.format!==FA)if(he!==null)if(Fe){if(L)if(_.layerUpdates.size>0){let ce=Hc(ue.width,ue.height,_.format,_.type);for(let oe of _.layerUpdates){let Ne=ue.data.subarray(oe*ce/ue.data.BYTES_PER_ELEMENT,(oe+1)*ce/ue.data.BYTES_PER_ELEMENT);A.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,oe,ue.width,ue.height,1,he,Ne)}_.clearLayerUpdates()}else A.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,ue.width,ue.height,j.depth,he,ue.data)}else A.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Ce,ue.width,ue.height,j.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?L&&A.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,ue.width,ue.height,j.depth,he,Te,ue.data):A.texImage3D(n.TEXTURE_2D_ARRAY,G,Ce,ue.width,ue.height,j.depth,0,he,Te,ue.data)}else{Fe&&cA&&A.texStorage2D(n.TEXTURE_2D,re,Ce,Xe[0].width,Xe[0].height);for(let G=0,$=Xe.length;G<$;G++)ue=Xe[G],_.format!==FA?he!==null?Fe?L&&A.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,ue.width,ue.height,he,ue.data):A.compressedTexImage2D(n.TEXTURE_2D,G,Ce,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?L&&A.texSubImage2D(n.TEXTURE_2D,G,0,0,ue.width,ue.height,he,Te,ue.data):A.texImage2D(n.TEXTURE_2D,G,Ce,ue.width,ue.height,0,he,Te,ue.data)}else if(_.isDataArrayTexture)if(Fe){if(cA&&A.texStorage3D(n.TEXTURE_2D_ARRAY,re,Ce,j.width,j.height,j.depth),L)if(_.layerUpdates.size>0){let G=Hc(j.width,j.height,_.format,_.type);for(let $ of _.layerUpdates){let ce=j.data.subarray($*G/j.data.BYTES_PER_ELEMENT,($+1)*G/j.data.BYTES_PER_ELEMENT);A.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,j.width,j.height,1,he,Te,ce)}_.clearLayerUpdates()}else A.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,he,Te,j.data)}else A.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,j.width,j.height,j.depth,0,he,Te,j.data);else if(_.isData3DTexture)Fe?(cA&&A.texStorage3D(n.TEXTURE_3D,re,Ce,j.width,j.height,j.depth),L&&A.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,he,Te,j.data)):A.texImage3D(n.TEXTURE_3D,0,Ce,j.width,j.height,j.depth,0,he,Te,j.data);else if(_.isFramebufferTexture){if(cA)if(Fe)A.texStorage2D(n.TEXTURE_2D,re,Ce,j.width,j.height);else{let G=j.width,$=j.height;for(let ce=0;ce<re;ce++)A.texImage2D(n.TEXTURE_2D,ce,Ce,G,$,0,he,Te,null),G>>=1,$>>=1}}else if(Xe.length>0){if(Fe&&cA){let G=me(Xe[0]);A.texStorage2D(n.TEXTURE_2D,re,Ce,G.width,G.height)}for(let G=0,$=Xe.length;G<$;G++)ue=Xe[G],Fe?L&&A.texSubImage2D(n.TEXTURE_2D,G,0,0,he,Te,ue):A.texImage2D(n.TEXTURE_2D,G,Ce,he,Te,ue);_.generateMipmaps=!1}else if(Fe){if(cA){let G=me(j);A.texStorage2D(n.TEXTURE_2D,re,Ce,G.width,G.height)}L&&A.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Te,j)}else A.texImage2D(n.TEXTURE_2D,0,Ce,he,Te,j);p(_)&&d(Z),pe.__version=X.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Ae(b,_,O){if(_.image.length!==6)return;let Z=oA(b,_),J=_.source;A.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+O);let X=t.get(J);if(J.version!==X.__version||Z===!0){A.activeTexture(n.TEXTURE0+O);let pe=Ve.getPrimaries(Ve.workingColorSpace),se=_.colorSpace===Sn?null:Ve.getPrimaries(_.colorSpace),Se=_.colorSpace===Sn||pe===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let be=_.isCompressedTexture||_.image[0].isCompressedTexture,j=_.image[0]&&_.image[0].isDataTexture,he=[];for(let $=0;$<6;$++)!be&&!j?he[$]=g(_.image[$],!0,i.maxCubemapSize):he[$]=j?_.image[$].image:_.image[$],he[$]=lA(_,he[$]);let Te=he[0],Ce=s.convert(_.format,_.colorSpace),ue=s.convert(_.type),Xe=w(_.internalFormat,Ce,ue,_.colorSpace),Fe=_.isVideoTexture!==!0,cA=X.__version===void 0||Z===!0,L=J.dataReady,re=R(_,Te);ze(n.TEXTURE_CUBE_MAP,_);let G;if(be){Fe&&cA&&A.texStorage2D(n.TEXTURE_CUBE_MAP,re,Xe,Te.width,Te.height);for(let $=0;$<6;$++){G=he[$].mipmaps;for(let ce=0;ce<G.length;ce++){let oe=G[ce];_.format!==FA?Ce!==null?Fe?L&&A.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,0,0,oe.width,oe.height,Ce,oe.data):A.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,Xe,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,0,0,oe.width,oe.height,Ce,ue,oe.data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,Xe,oe.width,oe.height,0,Ce,ue,oe.data)}}}else{if(G=_.mipmaps,Fe&&cA){G.length>0&&re++;let $=me(he[0]);A.texStorage2D(n.TEXTURE_CUBE_MAP,re,Xe,$.width,$.height)}for(let $=0;$<6;$++)if(j){Fe?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,he[$].width,he[$].height,Ce,ue,he[$].data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xe,he[$].width,he[$].height,0,Ce,ue,he[$].data);for(let ce=0;ce<G.length;ce++){let Ne=G[ce].image[$].image;Fe?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,0,0,Ne.width,Ne.height,Ce,ue,Ne.data):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,Xe,Ne.width,Ne.height,0,Ce,ue,Ne.data)}}else{Fe?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ce,ue,he[$]):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xe,Ce,ue,he[$]);for(let ce=0;ce<G.length;ce++){let oe=G[ce];Fe?L&&A.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,0,0,Ce,ue,oe.image[$]):A.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,Xe,Ce,ue,oe.image[$])}}}p(_)&&d(n.TEXTURE_CUBE_MAP),X.__version=J.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function de(b,_,O,Z,J,X){let pe=s.convert(O.format,O.colorSpace),se=s.convert(O.type),Se=w(O.internalFormat,pe,se,O.colorSpace),be=t.get(_),j=t.get(O);if(j.__renderTarget=_,!be.__hasExternalTextures){let he=Math.max(1,_.width>>X),Te=Math.max(1,_.height>>X);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?A.texImage3D(J,X,Se,he,Te,_.depth,0,pe,se,null):A.texImage2D(J,X,Se,he,Te,0,pe,se,null)}A.bindFramebuffer(n.FRAMEBUFFER,b),We(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,J,j.__webglTexture,0,qe(_)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,J,j.__webglTexture,X),A.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(b,_,O){if(n.bindRenderbuffer(n.RENDERBUFFER,b),_.depthBuffer){let Z=_.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,X=v(_.stencilBuffer,J),pe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=qe(_);We(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,X,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,X,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,X,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,b)}else{let Z=_.textures;for(let J=0;J<Z.length;J++){let X=Z[J],pe=s.convert(X.format,X.colorSpace),se=s.convert(X.type),Se=w(X.internalFormat,pe,se,X.colorSpace),be=qe(_);O&&We(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,Se,_.width,_.height):We(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,Se,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Se,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(A.bindFramebuffer(n.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=t.get(_.depthTexture);Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);let J=Z.__webglTexture,X=qe(_);if(_.depthTexture.format===Gi)We(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(_.depthTexture.format===rs)We(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Je(b){let _=t.get(b),O=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let Z=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=Z}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let Z=b.texture.mipmaps;Z&&Z.length>0?Me(_.__webglFramebuffer[0],b):Me(_.__webglFramebuffer,b)}else if(O){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(A.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=n.createRenderbuffer(),ie(_.__webglDepthbuffer[Z],b,!1);else{let J=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}else{let Z=b.texture.mipmaps;if(Z&&Z.length>0?A.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):A.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ie(_.__webglDepthbuffer,b,!1);else{let J=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}A.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(b,_,O){let Z=t.get(b);_!==void 0&&de(Z.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Je(b)}function wA(b){let _=b.texture,O=t.get(b),Z=t.get(_);b.addEventListener("dispose",P);let J=b.textures,X=b.isWebGLCubeRenderTarget===!0,pe=J.length>1;if(pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=_.version,r.memory.textures++),X){O.__webglFramebuffer=[];for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[se]=[];for(let Se=0;Se<_.mipmaps.length;Se++)O.__webglFramebuffer[se][Se]=n.createFramebuffer()}else O.__webglFramebuffer[se]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)O.__webglFramebuffer[se]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(pe)for(let se=0,Se=J.length;se<Se;se++){let be=t.get(J[se]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),r.memory.textures++)}if(b.samples>0&&We(b)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],A.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){let Se=J[se];O.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[se]);let be=s.convert(Se.format,Se.colorSpace),j=s.convert(Se.type),he=w(Se.internalFormat,be,j,Se.colorSpace,b.isXRRenderTarget===!0),Te=qe(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,he,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,O.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(O.__webglDepthRenderbuffer,b,!0)),A.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){A.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ze(n.TEXTURE_CUBE_MAP,_);for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0)for(let Se=0;Se<_.mipmaps.length;Se++)de(O.__webglFramebuffer[se][Se],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se);else de(O.__webglFramebuffer[se],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);p(_)&&d(n.TEXTURE_CUBE_MAP),A.unbindTexture()}else if(pe){for(let se=0,Se=J.length;se<Se;se++){let be=J[se],j=t.get(be);A.bindTexture(n.TEXTURE_2D,j.__webglTexture),ze(n.TEXTURE_2D,be),de(O.__webglFramebuffer,b,be,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,0),p(be)&&d(n.TEXTURE_2D)}A.unbindTexture()}else{let se=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),A.bindTexture(se,Z.__webglTexture),ze(se,_),_.mipmaps&&_.mipmaps.length>0)for(let Se=0;Se<_.mipmaps.length;Se++)de(O.__webglFramebuffer[Se],b,_,n.COLOR_ATTACHMENT0,se,Se);else de(O.__webglFramebuffer,b,_,n.COLOR_ATTACHMENT0,se,0);p(_)&&d(se),A.unbindTexture()}b.depthBuffer&&Je(b)}function fA(b){let _=b.textures;for(let O=0,Z=_.length;O<Z;O++){let J=_[O];if(p(J)){let X=M(b),pe=t.get(J).__webglTexture;A.bindTexture(X,pe),d(X),A.unbindTexture()}}}let Ge=[],D=[];function gt(b){if(b.samples>0){if(We(b)===!1){let _=b.textures,O=b.width,Z=b.height,J=n.COLOR_BUFFER_BIT,X=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=t.get(b),se=_.length>1;if(se)for(let be=0;be<_.length;be++)A.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),A.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);A.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let Se=b.texture.mipmaps;Se&&Se.length>0?A.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):A.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let be=0;be<_.length;be++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[be]);let j=t.get(_[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,O,Z,0,0,O,Z,J,n.NEAREST),a===!0&&(Ge.length=0,D.length=0,Ge.push(n.COLOR_ATTACHMENT0+be),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Ge.push(X),D.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(A.bindFramebuffer(n.READ_FRAMEBUFFER,null),A.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let be=0;be<_.length;be++){A.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,pe.__webglColorRenderbuffer[be]);let j=t.get(_[be]).__webglTexture;A.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,j,0)}A.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&a){let _=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function qe(b){return Math.min(i.maxSamples,b.samples)}function We(b){let _=t.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function _e(b){let _=r.render.frame;l.get(b)!==_&&(l.set(b,_),b.update())}function lA(b,_){let O=b.colorSpace,Z=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==HA&&O!==Sn&&(Ve.getTransfer(O)===nA?(Z!==FA||J!==ut)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function me(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=Re,this.setupRenderTarget=wA,this.updateRenderTargetMipmap=fA,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=de,this.useMultisampledRTT=We}function d_(n,e){function A(t,i=Sn){let s,r=Ve.getTransfer(i);if(t===ut)return n.UNSIGNED_BYTE;if(t===Do)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Io)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Tc)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===wc)return n.BYTE;if(t===bc)return n.SHORT;if(t===is)return n.UNSIGNED_SHORT;if(t===Co)return n.INT;if(t===zn)return n.UNSIGNED_INT;if(t===Tt)return n.FLOAT;if(t===VA)return n.HALF_FLOAT;if(t===Ec)return n.ALPHA;if(t===Rc)return n.RGB;if(t===FA)return n.RGBA;if(t===Gi)return n.DEPTH_COMPONENT;if(t===rs)return n.DEPTH_STENCIL;if(t===kn)return n.RED;if(t===Lo)return n.RED_INTEGER;if(t===Pc)return n.RG;if(t===Uo)return n.RG_INTEGER;if(t===Bo)return n.RGBA_INTEGER;if(t===rr||t===or||t===ar||t===cr)if(r===nA)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(t===rr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(t===rr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===or)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ar)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===cr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(t===No||t===Fo||t===Oo||t===Ho)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(t===No)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Fo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Oo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ho)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(t===zo||t===ko||t===Vo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(t===zo||t===ko)return r===nA?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===Vo)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(t===Go||t===Wo||t===Xo||t===qo||t===Yo||t===Zo||t===Ko||t===$o||t===Jo||t===jo||t===Qo||t===ea||t===Aa||t===ta)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(t===Go)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Wo)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Xo)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===qo)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Yo)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Zo)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ko)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===$o)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Jo)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===jo)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Qo)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ea)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Aa)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===ta)return r===nA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(t===lr||t===na||t===ia)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(t===lr)return r===nA?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===na)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ia)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(t===Cc||t===sa||t===ra||t===oa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(t===lr)return s.COMPRESSED_RED_RGTC1_EXT;if(t===sa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ra)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===oa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return t===ss?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}return{convert:A}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,A,t){if(this.texture===null){let i=new pA,s=e.properties.get(i);s.__webglTexture=A.texture,(A.depthNear!==t.depthNear||A.depthFar!==t.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let A=e.cameras[0].viewport,t=new NA({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:A.z},depthHeight:{value:A.w}}});this.mesh=new Ke(new zA(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends pn{constructor(e,A){super();let t=this,i=null,s=1,r=null,o="local-floor",a=1,c=null,l=null,h=null,u=null,f=null,m=null,g=new jc,p=A.getContextAttributes(),d=null,M=null,w=[],v=[],R=new we,E=null,P=new yA;P.viewport=new Le;let I=new yA;I.viewport=new Le;let S=[P,I],x=new go,T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Ae=w[Y];return Ae===void 0&&(Ae=new Ki,w[Y]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let Ae=w[Y];return Ae===void 0&&(Ae=new Ki,w[Y]=Ae),Ae.getGripSpace()},this.getHand=function(Y){let Ae=w[Y];return Ae===void 0&&(Ae=new Ki,w[Y]=Ae),Ae.getHandSpace()};function F(Y){let Ae=v.indexOf(Y.inputSource);if(Ae===-1)return;let de=w[Ae];de!==void 0&&(de.update(Y.inputSource,Y.frame,c||r),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",K);for(let Y=0;Y<w.length;Y++){let Ae=v[Y];Ae!==null&&(v[Y]=null,w[Y].disconnect(Ae))}T=null,N=null,g.reset(),e.setRenderTarget(d),f=null,u=null,h=null,i=null,M=null,oA.stop(),t.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",V),i.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await A.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ie=null,Me=null;p.depth&&(Me=p.stencil?A.DEPTH24_STENCIL8:A.DEPTH_COMPONENT24,de=p.stencil?rs:Gi,ie=p.stencil?ss:zn);let Je={colorFormat:A.RGBA8,depthFormat:Me,scaleFactor:s};h=new XRWebGLBinding(i,A),u=h.createProjectionLayer(Je),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new CA(u.textureWidth,u.textureHeight,{format:FA,type:ut,depthTexture:new ui(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,A,de),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new CA(f.framebufferWidth,f.framebufferHeight,{format:FA,type:ut,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),c=null,r=await i.requestReferenceSpace(o),oA.setContext(i),oA.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Y){for(let Ae=0;Ae<Y.removed.length;Ae++){let de=Y.removed[Ae],ie=v.indexOf(de);ie>=0&&(v[ie]=null,w[ie].disconnect(de))}for(let Ae=0;Ae<Y.added.length;Ae++){let de=Y.added[Ae],ie=v.indexOf(de);if(ie===-1){for(let Je=0;Je<w.length;Je++)if(Je>=v.length){v.push(de),ie=Je;break}else if(v[Je]===null){v[Je]=de,ie=Je;break}if(ie===-1)break}let Me=w[ie];Me&&Me.connect(de)}}let W=new C,q=new C;function z(Y,Ae,de){W.setFromMatrixPosition(Ae.matrixWorld),q.setFromMatrixPosition(de.matrixWorld);let ie=W.distanceTo(q),Me=Ae.projectionMatrix.elements,Je=de.projectionMatrix.elements,Re=Me[14]/(Me[10]-1),wA=Me[14]/(Me[10]+1),fA=(Me[9]+1)/Me[5],Ge=(Me[9]-1)/Me[5],D=(Me[8]-1)/Me[0],gt=(Je[8]+1)/Je[0],qe=Re*D,We=Re*gt,_e=ie/(-D+gt),lA=_e*-D;if(Ae.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(lA),Y.translateZ(_e),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Me[10]===-1)Y.projectionMatrix.copy(Ae.projectionMatrix),Y.projectionMatrixInverse.copy(Ae.projectionMatrixInverse);else{let me=Re+_e,b=wA+_e,_=qe-lA,O=We+(ie-lA),Z=fA*wA/b*me,J=Ge*wA/b*me;Y.projectionMatrix.makePerspective(_,O,Z,J,me,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ee(Y,Ae){Ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Ae=Y.near,de=Y.far;g.texture!==null&&(g.depthNear>0&&(Ae=g.depthNear),g.depthFar>0&&(de=g.depthFar)),x.near=I.near=P.near=Ae,x.far=I.far=P.far=de,(T!==x.near||N!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,N=x.far),P.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,x.layers.mask=P.layers.mask|I.layers.mask;let ie=Y.parent,Me=x.cameras;ee(x,ie);for(let Je=0;Je<Me.length;Je++)ee(Me[Je],ie);Me.length===2?z(x,P,I):x.projectionMatrix.copy(P.projectionMatrix),ae(Y,x,ie)};function ae(Y,Ae,de){de===null?Y.matrix.copy(Ae.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Ae.projectionMatrix),Y.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ai*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return a},this.setFoveation=function(Y){a=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let ge=null;function ze(Y,Ae){if(l=Ae.getViewerPose(c||r),m=Ae,l!==null){let de=l.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ie=!1;de.length!==x.cameras.length&&(x.cameras.length=0,ie=!0);for(let Re=0;Re<de.length;Re++){let wA=de[Re],fA=null;if(f!==null)fA=f.getViewport(wA);else{let D=h.getViewSubImage(u,wA);fA=D.viewport,Re===0&&(e.setRenderTargetTextures(M,D.colorTexture,D.depthStencilTexture),e.setRenderTarget(M))}let Ge=S[Re];Ge===void 0&&(Ge=new yA,Ge.layers.enable(Re),Ge.viewport=new Le,S[Re]=Ge),Ge.matrix.fromArray(wA.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(wA.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(fA.x,fA.y,fA.width,fA.height),Re===0&&(x.matrix.copy(Ge.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ie===!0&&x.cameras.push(Ge)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let Re=h.getDepthInformation(de[0]);Re&&Re.isValid&&Re.texture&&g.init(e,Re,i.renderState)}}for(let de=0;de<w.length;de++){let ie=v[de],Me=w[de];ie!==null&&Me!==void 0&&Me.update(ie,Ae,c||r)}ge&&ge(Y,Ae),Ae.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:Ae}),m=null}let oA=new Ju;oA.setAnimationLoop(ze),this.setAnimationLoop=function(Y){ge=Y},this.dispose=function(){}}},_i=new zt,g_=new Ee;function __(n,e){function A(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function t(p,d){d.color.getRGB(p.fogColor.value,Nc(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,M,w,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),h(p,d)):d.isMeshPhongMaterial?(s(p,d),l(p,d)):d.isMeshStandardMaterial?(s(p,d),u(p,d),d.isMeshPhysicalMaterial&&f(p,d,v)):d.isMeshMatcapMaterial?(s(p,d),m(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),g(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?a(p,d,M,w):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,A(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,A(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,A(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===kA&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,A(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===kA&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,A(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,A(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,A(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let M=e.get(d),w=M.envMap,v=M.envMapRotation;w&&(p.envMap.value=w,_i.copy(v),_i.x*=-1,_i.y*=-1,_i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),p.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(_i)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,A(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,A(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,A(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function a(p,d,M,w){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=w*.5,d.map&&(p.map.value=d.map,A(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,A(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,A(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,A(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,A(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,A(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,A(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,A(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,A(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,A(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,A(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===kA&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,A(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,A(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,A(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,A(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,A(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,A(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,A(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){let M=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:t,refreshMaterialUniforms:i}}function x_(n,e,A,t){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(M,w){let v=w.program;t.uniformBlockBinding(M,v)}function c(M,w){let v=i[M.id];v===void 0&&(m(M),v=l(M),i[M.id]=v,M.addEventListener("dispose",p));let R=w.program;t.updateUBOMapping(M,R);let E=e.render.frame;s[M.id]!==E&&(u(M),s[M.id]=E)}function l(M){let w=h();M.__bindingPointIndex=w;let v=n.createBuffer(),R=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,v),v}function h(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let w=i[M.id],v=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,P=v.length;E<P;E++){let I=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,x=I.length;S<x;S++){let T=I[S];if(f(T,E,S,R)===!0){let N=T.__offset,F=Array.isArray(T.value)?T.value:[T.value],V=0;for(let K=0;K<F.length;K++){let W=F[K],q=g(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,N+V,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,w,v,R){let E=M.value,P=w+"_"+v;if(R[P]===void 0)return typeof E=="number"||typeof E=="boolean"?R[P]=E:R[P]=E.clone(),!0;{let I=R[P];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return R[P]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function m(M){let w=M.uniforms,v=0,R=16;for(let P=0,I=w.length;P<I;P++){let S=Array.isArray(w[P])?w[P]:[w[P]];for(let x=0,T=S.length;x<T;x++){let N=S[x],F=Array.isArray(N.value)?N.value:[N.value];for(let V=0,K=F.length;V<K;V++){let W=F[V],q=g(W),z=v%R,ee=z%q.boundary,ae=z+ee;v+=ee,ae!==0&&R-ae<q.storage&&(v+=R-ae),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=q.storage}}}let E=v%R;return E>0&&(v+=R-E),M.__size=v,M.__cache={},this}function g(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function p(M){let w=M.target;w.removeEventListener("dispose",p);let v=r.indexOf(w.__bindingPointIndex);r.splice(v,1),n.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function d(){for(let M in i)n.deleteBuffer(i[M]);r=[],i={},s={}}return{bind:a,update:c,dispose:d}}var fa=class{constructor(e={}){let{canvas:A=yu(),context:t=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=t.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),g=new Int32Array(4),p=null,d=null,M=[],w=[];this.domElement=A,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1;this._outputColorSpace=vA;let E=0,P=0,I=null,S=-1,x=null,T=new Le,N=new Le,F=null,V=new ye(0),K=0,W=A.width,q=A.height,z=1,ee=null,ae=null,ge=new Le(0,0,W,q),ze=new Le(0,0,W,q),oA=!1,Y=new On,Ae=!1,de=!1,ie=new Ee,Me=new Ee,Je=new C,Re=new Le,wA={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fA=!1;function Ge(){return I===null?z:1}let D=t;function gt(y,U){return A.getContext(y,U)}try{let y={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in A&&A.setAttribute("data-engine",`three.js r${_o}`),A.addEventListener("webglcontextlost",$,!1),A.addEventListener("webglcontextrestored",ce,!1),A.addEventListener("webglcontextcreationerror",oe,!1),D===null){let U="webgl2";if(D=gt(U,y),D===null)throw gt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let qe,We,_e,lA,me,b,_,O,Z,J,X,pe,se,Se,be,j,he,Te,Ce,ue,Xe,Fe,cA,L;function re(){qe=new Fg(D),qe.init(),Fe=new d_(D,qe),We=new Cg(D,qe,e,Fe),_e=new u_(D,qe),We.reverseDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),lA=new zg(D),me=new Q0,b=new f_(D,qe,_e,me,We,Fe,lA),_=new Ig(v),O=new Ng(v),Z=new qd(D),cA=new Rg(D,Z),J=new Og(D,Z,lA,cA),X=new Vg(D,J,Z,lA),Ce=new kg(D,We,b),j=new Dg(me),pe=new j0(v,_,O,qe,We,cA,j),se=new __(v,me),Se=new A_,be=new o_(qe),Te=new Eg(v,_,O,_e,X,f,a),he=new l_(v,X,We),L=new x_(D,lA,We,_e),ue=new Pg(D,qe,lA),Xe=new Hg(D,qe,lA),lA.programs=pe.programs,v.capabilities=We,v.extensions=qe,v.properties=me,v.renderLists=Se,v.shadowMap=he,v.state=_e,v.info=lA}re();let G=new Qc(v,D);this.xr=G,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=qe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=qe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(y){y!==void 0&&(z=y,this.setSize(W,q,!1))},this.getSize=function(y){return y.set(W,q)},this.setSize=function(y,U,H=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=y,q=U,A.width=Math.floor(y*z),A.height=Math.floor(U*z),H===!0&&(A.style.width=y+"px",A.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(W*z,q*z).floor()},this.setDrawingBufferSize=function(y,U,H){W=y,q=U,z=H,A.width=Math.floor(y*H),A.height=Math.floor(U*H),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(T)},this.getViewport=function(y){return y.copy(ge)},this.setViewport=function(y,U,H,k){y.isVector4?ge.set(y.x,y.y,y.z,y.w):ge.set(y,U,H,k),_e.viewport(T.copy(ge).multiplyScalar(z).round())},this.getScissor=function(y){return y.copy(ze)},this.setScissor=function(y,U,H,k){y.isVector4?ze.set(y.x,y.y,y.z,y.w):ze.set(y,U,H,k),_e.scissor(N.copy(ze).multiplyScalar(z).round())},this.getScissorTest=function(){return oA},this.setScissorTest=function(y){_e.setScissorTest(oA=y)},this.setOpaqueSort=function(y){ee=y},this.setTransparentSort=function(y){ae=y},this.getClearColor=function(y){return y.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,H=!0){let k=0;if(y){let B=!1;if(I!==null){let Q=I.texture.format;B=Q===Bo||Q===Uo||Q===Lo}if(B){let Q=I.texture.type,ne=Q===ut||Q===zn||Q===is||Q===ss||Q===Do||Q===Io,le=Te.getClearColor(),fe=Te.getClearAlpha(),De=le.r,Pe=le.g,xe=le.b;ne?(m[0]=De,m[1]=Pe,m[2]=xe,m[3]=fe,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=De,g[1]=Pe,g[2]=xe,g[3]=fe,D.clearBufferiv(D.COLOR,0,g))}else k|=D.COLOR_BUFFER_BIT}U&&(k|=D.DEPTH_BUFFER_BIT),H&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){A.removeEventListener("webglcontextlost",$,!1),A.removeEventListener("webglcontextrestored",ce,!1),A.removeEventListener("webglcontextcreationerror",oe,!1),Te.dispose(),Se.dispose(),be.dispose(),me.dispose(),_.dispose(),O.dispose(),X.dispose(),cA.dispose(),L.dispose(),pe.dispose(),G.dispose(),G.removeEventListener("sessionstart",Yl),G.removeEventListener("sessionend",Zl),Jn.stop()};function $(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let y=lA.autoReset,U=he.enabled,H=he.autoUpdate,k=he.needsUpdate,B=he.type;re(),lA.autoReset=y,he.enabled=U,he.autoUpdate=H,he.needsUpdate=k,he.type=B}function oe(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ne(y){let U=y.target;U.removeEventListener("dispose",Ne),_A(U)}function _A(y){GA(y),me.remove(y)}function GA(y){let U=me.get(y).programs;U!==void 0&&(U.forEach(function(H){pe.releaseProgram(H)}),y.isShaderMaterial&&pe.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,H,k,B,Q){U===null&&(U=wA);let ne=B.isMesh&&B.matrixWorld.determinant()<0,le=Hf(y,U,H,k,B);_e.setMaterial(k,ne);let fe=H.index,De=1;if(k.wireframe===!0){if(fe=J.getWireframeAttribute(H),fe===void 0)return;De=2}let Pe=H.drawRange,xe=H.attributes.position,Ye=Pe.start*De,je=(Pe.start+Pe.count)*De;Q!==null&&(Ye=Math.max(Ye,Q.start*De),je=Math.min(je,(Q.start+Q.count)*De)),fe!==null?(Ye=Math.max(Ye,0),je=Math.min(je,fe.count)):xe!=null&&(Ye=Math.max(Ye,0),je=Math.min(je,xe.count));let TA=je-Ye;if(TA<0||TA===1/0)return;cA.setup(B,k,le,H,fe);let xA,Ze=ue;if(fe!==null&&(xA=Z.get(fe),Ze=Xe,Ze.setIndex(xA)),B.isMesh)k.wireframe===!0?(_e.setLineWidth(k.wireframeLinewidth*Ge()),Ze.setMode(D.LINES)):Ze.setMode(D.TRIANGLES);else if(B.isLine){let ve=k.linewidth;ve===void 0&&(ve=1),_e.setLineWidth(ve*Ge()),B.isLineSegments?Ze.setMode(D.LINES):B.isLineLoop?Ze.setMode(D.LINE_LOOP):Ze.setMode(D.LINE_STRIP)}else B.isPoints?Ze.setMode(D.POINTS):B.isSprite&&Ze.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ze.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))Ze.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ve=B._multiDrawStarts,OA=B._multiDrawCounts,Qe=B._multiDrawCount,Lt=fe?Z.get(fe).bytesPerElement:1,Ei=me.get(k).currentProgram.getUniforms();for(let ot=0;ot<Qe;ot++)Ei.setValue(D,"_gl_DrawID",ot),Ze.render(ve[ot]/Lt,OA[ot])}else if(B.isInstancedMesh)Ze.renderInstances(Ye,TA,B.count);else if(H.isInstancedBufferGeometry){let ve=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,OA=Math.min(H.instanceCount,ve);Ze.renderInstances(Ye,TA,OA)}else Ze.render(Ye,TA)};function AA(y,U,H){y.transparent===!0&&y.side===RA&&y.forceSinglePass===!1?(y.side=kA,y.needsUpdate=!0,Pr(y,U,H),y.side=Ht,y.needsUpdate=!0,Pr(y,U,H),y.side=RA):Pr(y,U,H)}this.compile=function(y,U,H=null){H===null&&(H=y),d=be.get(H),d.init(U),w.push(d),H.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),y!==H&&y.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let k=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let Q=B.material;if(Q)if(Array.isArray(Q))for(let ne=0;ne<Q.length;ne++){let le=Q[ne];AA(le,H,B),k.add(le)}else AA(Q,H,B),k.add(Q)}),d=w.pop(),k},this.compileAsync=function(y,U,H=null){let k=this.compile(y,U,H);return new Promise(B=>{function Q(){if(k.forEach(function(ne){me.get(ne).currentProgram.isReady()&&k.delete(ne)}),k.size===0){B(y);return}setTimeout(Q,10)}qe.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let It=null;function sn(y){It&&It(y)}function Yl(){Jn.stop()}function Zl(){Jn.start()}let Jn=new Ju;Jn.setAnimationLoop(sn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(y){It=y,G.setAnimationLoop(y),y===null?Jn.stop():Jn.start()},G.addEventListener("sessionstart",Yl),G.addEventListener("sessionend",Zl),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(U),U=G.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,U,I),d=be.get(y,w.length),d.init(U),w.push(d),Me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Me),de=this.localClippingEnabled,Ae=j.init(this.clippingPlanes,de),p=Se.get(y,M.length),p.init(),M.push(p),G.enabled===!0&&G.isPresenting===!0){let Q=v.xr.getDepthSensingMesh();Q!==null&&Ua(Q,U,-1/0,v.sortObjects)}Ua(y,U,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(ee,ae),fA=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,fA&&Te.addToRenderList(p,y),this.info.render.frame++,Ae===!0&&j.beginShadows();let H=d.state.shadowsArray;he.render(H,y,U),Ae===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=p.opaque,B=p.transmissive;if(d.setupLights(),U.isArrayCamera){let Q=U.cameras;if(B.length>0)for(let ne=0,le=Q.length;ne<le;ne++){let fe=Q[ne];$l(k,B,y,fe)}fA&&Te.render(y);for(let ne=0,le=Q.length;ne<le;ne++){let fe=Q[ne];Kl(p,y,fe,fe.viewport)}}else B.length>0&&$l(k,B,y,U),fA&&Te.render(y),Kl(p,y,U);I!==null&&P===0&&(b.updateMultisampleRenderTarget(I),b.updateRenderTargetMipmap(I)),y.isScene===!0&&y.onAfterRender(v,y,U),cA.resetDefaultState(),S=-1,x=null,w.pop(),w.length>0?(d=w[w.length-1],Ae===!0&&j.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Ua(y,U,H,k){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Y.intersectsSprite(y)){k&&Re.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Me);let ne=X.update(y),le=y.material;le.visible&&p.push(y,ne,le,H,Re.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Y.intersectsObject(y))){let ne=X.update(y),le=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Re.copy(y.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),Re.copy(ne.boundingSphere.center)),Re.applyMatrix4(y.matrixWorld).applyMatrix4(Me)),Array.isArray(le)){let fe=ne.groups;for(let De=0,Pe=fe.length;De<Pe;De++){let xe=fe[De],Ye=le[xe.materialIndex];Ye&&Ye.visible&&p.push(y,ne,Ye,H,Re.z,xe)}}else le.visible&&p.push(y,ne,le,H,Re.z,null)}}let Q=y.children;for(let ne=0,le=Q.length;ne<le;ne++)Ua(Q[ne],U,H,k)}function Kl(y,U,H,k){let B=y.opaque,Q=y.transmissive,ne=y.transparent;d.setupLightsView(H),Ae===!0&&j.setGlobalState(v.clippingPlanes,H),k&&_e.viewport(T.copy(k)),B.length>0&&Rr(B,U,H),Q.length>0&&Rr(Q,U,H),ne.length>0&&Rr(ne,U,H),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function $l(y,U,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[k.id]===void 0&&(d.state.transmissionRenderTarget[k.id]=new CA(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?VA:ut,minFilter:rt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let Q=d.state.transmissionRenderTarget[k.id],ne=k.viewport||T;Q.setSize(ne.z*v.transmissionResolutionScale,ne.w*v.transmissionResolutionScale);let le=v.getRenderTarget();v.setRenderTarget(Q),v.getClearColor(V),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),fA&&Te.render(H);let fe=v.toneMapping;v.toneMapping=Vt;let De=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),d.setupLightsView(k),Ae===!0&&j.setGlobalState(v.clippingPlanes,k),Rr(y,H,k),b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let xe=0,Ye=U.length;xe<Ye;xe++){let je=U[xe],TA=je.object,xA=je.geometry,Ze=je.material,ve=je.group;if(Ze.side===RA&&TA.layers.test(k.layers)){let OA=Ze.side;Ze.side=kA,Ze.needsUpdate=!0,Jl(TA,H,k,xA,Ze,ve),Ze.side=OA,Ze.needsUpdate=!0,Pe=!0}}Pe===!0&&(b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q))}v.setRenderTarget(le),v.setClearColor(V,K),De!==void 0&&(k.viewport=De),v.toneMapping=fe}function Rr(y,U,H){let k=U.isScene===!0?U.overrideMaterial:null;for(let B=0,Q=y.length;B<Q;B++){let ne=y[B],le=ne.object,fe=ne.geometry,De=ne.group,Pe=ne.material;Pe.allowOverride===!0&&k!==null&&(Pe=k),le.layers.test(H.layers)&&Jl(le,U,H,fe,Pe,De)}}function Jl(y,U,H,k,B,Q){y.onBeforeRender(v,U,H,k,B,Q),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(v,U,H,k,y,Q),B.transparent===!0&&B.side===RA&&B.forceSinglePass===!1?(B.side=kA,B.needsUpdate=!0,v.renderBufferDirect(H,U,k,B,y,Q),B.side=Ht,B.needsUpdate=!0,v.renderBufferDirect(H,U,k,B,y,Q),B.side=RA):v.renderBufferDirect(H,U,k,B,y,Q),y.onAfterRender(v,U,H,k,B,Q)}function Pr(y,U,H){U.isScene!==!0&&(U=wA);let k=me.get(y),B=d.state.lights,Q=d.state.shadowsArray,ne=B.state.version,le=pe.getParameters(y,B.state,Q,U,H),fe=pe.getProgramCacheKey(le),De=k.programs;k.environment=y.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(y.isMeshStandardMaterial?O:_).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",Ne),De=new Map,k.programs=De);let Pe=De.get(fe);if(Pe!==void 0){if(k.currentProgram===Pe&&k.lightsStateVersion===ne)return Ql(y,le),Pe}else le.uniforms=pe.getUniforms(y),y.onBeforeCompile(le,v),Pe=pe.acquireProgram(le,fe),De.set(fe,Pe),k.uniforms=le.uniforms;let xe=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(xe.clippingPlanes=j.uniform),Ql(y,le),k.needsLights=kf(y),k.lightsStateVersion=ne,k.needsLights&&(xe.ambientLightColor.value=B.state.ambient,xe.lightProbe.value=B.state.probe,xe.directionalLights.value=B.state.directional,xe.directionalLightShadows.value=B.state.directionalShadow,xe.spotLights.value=B.state.spot,xe.spotLightShadows.value=B.state.spotShadow,xe.rectAreaLights.value=B.state.rectArea,xe.ltc_1.value=B.state.rectAreaLTC1,xe.ltc_2.value=B.state.rectAreaLTC2,xe.pointLights.value=B.state.point,xe.pointLightShadows.value=B.state.pointShadow,xe.hemisphereLights.value=B.state.hemi,xe.directionalShadowMap.value=B.state.directionalShadowMap,xe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,xe.spotShadowMap.value=B.state.spotShadowMap,xe.spotLightMatrix.value=B.state.spotLightMatrix,xe.spotLightMap.value=B.state.spotLightMap,xe.pointShadowMap.value=B.state.pointShadowMap,xe.pointShadowMatrix.value=B.state.pointShadowMatrix),k.currentProgram=Pe,k.uniformsList=null,Pe}function jl(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=hs.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Ql(y,U){let H=me.get(y);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Hf(y,U,H,k,B){U.isScene!==!0&&(U=wA),b.resetTextureUnits();let Q=U.fog,ne=k.isMeshStandardMaterial?U.environment:null,le=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:HA,fe=(k.isMeshStandardMaterial?O:_).get(k.envMap||ne),De=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Pe=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),xe=!!H.morphAttributes.position,Ye=!!H.morphAttributes.normal,je=!!H.morphAttributes.color,TA=Vt;k.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(TA=v.toneMapping);let xA=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ze=xA!==void 0?xA.length:0,ve=me.get(k),OA=d.state.lights;if(Ae===!0&&(de===!0||y!==x)){let KA=y===x&&k.id===S;j.setState(k,y,KA)}let Qe=!1;k.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==OA.state.version||ve.outputColorSpace!==le||B.isBatchedMesh&&ve.batching===!1||!B.isBatchedMesh&&ve.batching===!0||B.isBatchedMesh&&ve.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ve.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ve.instancing===!1||!B.isInstancedMesh&&ve.instancing===!0||B.isSkinnedMesh&&ve.skinning===!1||!B.isSkinnedMesh&&ve.skinning===!0||B.isInstancedMesh&&ve.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ve.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ve.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ve.instancingMorph===!1&&B.morphTexture!==null||ve.envMap!==fe||k.fog===!0&&ve.fog!==Q||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==j.numPlanes||ve.numIntersection!==j.numIntersection)||ve.vertexAlphas!==De||ve.vertexTangents!==Pe||ve.morphTargets!==xe||ve.morphNormals!==Ye||ve.morphColors!==je||ve.toneMapping!==TA||ve.morphTargetsCount!==Ze)&&(Qe=!0):(Qe=!0,ve.__version=k.version);let Lt=ve.currentProgram;Qe===!0&&(Lt=Pr(k,U,B));let Ei=!1,ot=!1,ys=!1,uA=Lt.getUniforms(),_t=ve.uniforms;if(_e.useProgram(Lt.program)&&(Ei=!0,ot=!0,ys=!0),k.id!==S&&(S=k.id,ot=!0),Ei||x!==y){_e.buffers.depth.getReversed()?(ie.copy(y.projectionMatrix),Su(ie),wu(ie),uA.setValue(D,"projectionMatrix",ie)):uA.setValue(D,"projectionMatrix",y.projectionMatrix),uA.setValue(D,"viewMatrix",y.matrixWorldInverse);let QA=uA.map.cameraPosition;QA!==void 0&&QA.setValue(D,Je.setFromMatrixPosition(y.matrixWorld)),We.logarithmicDepthBuffer&&uA.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&uA.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,ot=!0,ys=!0)}if(B.isSkinnedMesh){uA.setOptional(D,B,"bindMatrix"),uA.setOptional(D,B,"bindMatrixInverse");let KA=B.skeleton;KA&&(KA.boneTexture===null&&KA.computeBoneTexture(),uA.setValue(D,"boneTexture",KA.boneTexture,b))}B.isBatchedMesh&&(uA.setOptional(D,B,"batchingTexture"),uA.setValue(D,"batchingTexture",B._matricesTexture,b),uA.setOptional(D,B,"batchingIdTexture"),uA.setValue(D,"batchingIdTexture",B._indirectTexture,b),uA.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&uA.setValue(D,"batchingColorTexture",B._colorsTexture,b));let xt=H.morphAttributes;if((xt.position!==void 0||xt.normal!==void 0||xt.color!==void 0)&&Ce.update(B,H,Lt),(ot||ve.receiveShadow!==B.receiveShadow)&&(ve.receiveShadow=B.receiveShadow,uA.setValue(D,"receiveShadow",B.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(_t.envMap.value=fe,_t.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(_t.envMapIntensity.value=U.environmentIntensity),ot&&(uA.setValue(D,"toneMappingExposure",v.toneMappingExposure),ve.needsLights&&zf(_t,ys),Q&&k.fog===!0&&se.refreshFogUniforms(_t,Q),se.refreshMaterialUniforms(_t,k,z,q,d.state.transmissionRenderTarget[y.id]),hs.upload(D,jl(ve),_t,b)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(hs.upload(D,jl(ve),_t,b),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&uA.setValue(D,"center",B.center),uA.setValue(D,"modelViewMatrix",B.modelViewMatrix),uA.setValue(D,"normalMatrix",B.normalMatrix),uA.setValue(D,"modelMatrix",B.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let KA=k.uniformsGroups;for(let QA=0,Ba=KA.length;QA<Ba;QA++){let jn=KA[QA];L.update(jn,Lt),L.bind(jn,Lt)}}return Lt}function zf(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function kf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(y,U,H){let k=me.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),me.get(y.texture).__webglTexture=U,me.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let H=me.get(y);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};let Vf=D.createFramebuffer();this.setRenderTarget=function(y,U=0,H=0){I=y,E=U,P=H;let k=!0,B=null,Q=!1,ne=!1;if(y){let fe=me.get(y);if(fe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(D.FRAMEBUFFER,null),k=!1;else if(fe.__webglFramebuffer===void 0)b.setupRenderTarget(y);else if(fe.__hasExternalTextures)b.rebindTextures(y,me.get(y.texture).__webglTexture,me.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let xe=y.depthTexture;if(fe.__boundDepthTexture!==xe){if(xe!==null&&me.has(xe)&&(y.width!==xe.image.width||y.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(y)}}let De=y.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ne=!0);let Pe=me.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?B=Pe[U][H]:B=Pe[U],Q=!0):y.samples>0&&b.useMultisampledRTT(y)===!1?B=me.get(y).__webglMultisampledFramebuffer:Array.isArray(Pe)?B=Pe[H]:B=Pe,T.copy(y.viewport),N.copy(y.scissor),F=y.scissorTest}else T.copy(ge).multiplyScalar(z).floor(),N.copy(ze).multiplyScalar(z).floor(),F=oA;if(H!==0&&(B=Vf),_e.bindFramebuffer(D.FRAMEBUFFER,B)&&k&&_e.drawBuffers(y,B),_e.viewport(T),_e.scissor(N),_e.setScissorTest(F),Q){let fe=me.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,H)}else if(ne){let fe=me.get(y.texture),De=U;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,fe.__webglTexture,H,De)}else if(y!==null&&H!==0){let fe=me.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fe.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(y,U,H,k,B,Q,ne){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=me.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ne!==void 0&&(le=le[ne]),le){_e.bindFramebuffer(D.FRAMEBUFFER,le);try{let fe=y.texture,De=fe.format,Pe=fe.type;if(!We.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-k&&H>=0&&H<=y.height-B&&D.readPixels(U,H,k,B,Fe.convert(De),Fe.convert(Pe),Q)}finally{let fe=I!==null?me.get(I).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(y,U,H,k,B,Q,ne){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=me.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ne!==void 0&&(le=le[ne]),le)if(U>=0&&U<=y.width-k&&H>=0&&H<=y.height-B){_e.bindFramebuffer(D.FRAMEBUFFER,le);let fe=y.texture,De=fe.format,Pe=fe.type;if(!We.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,xe),D.bufferData(D.PIXEL_PACK_BUFFER,Q.byteLength,D.STREAM_READ),D.readPixels(U,H,k,B,Fe.convert(De),Fe.convert(Pe),0);let Ye=I!==null?me.get(I).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,Ye);let je=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Mu(D,je,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,xe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Q),D.deleteBuffer(xe),D.deleteSync(je),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,H=0){let k=Math.pow(2,-H),B=Math.floor(y.image.width*k),Q=Math.floor(y.image.height*k),ne=U!==null?U.x:0,le=U!==null?U.y:0;b.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,ne,le,B,Q),_e.unbindTexture()};let Gf=D.createFramebuffer(),Wf=D.createFramebuffer();this.copyTextureToTexture=function(y,U,H=null,k=null,B=0,Q=null){Q===null&&(B!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=B,B=0):Q=0);let ne,le,fe,De,Pe,xe,Ye,je,TA,xA=y.isCompressedTexture?y.mipmaps[Q]:y.image;if(H!==null)ne=H.max.x-H.min.x,le=H.max.y-H.min.y,fe=H.isBox3?H.max.z-H.min.z:1,De=H.min.x,Pe=H.min.y,xe=H.isBox3?H.min.z:0;else{let xt=Math.pow(2,-B);ne=Math.floor(xA.width*xt),le=Math.floor(xA.height*xt),y.isDataArrayTexture?fe=xA.depth:y.isData3DTexture?fe=Math.floor(xA.depth*xt):fe=1,De=0,Pe=0,xe=0}k!==null?(Ye=k.x,je=k.y,TA=k.z):(Ye=0,je=0,TA=0);let Ze=Fe.convert(U.format),ve=Fe.convert(U.type),OA;U.isData3DTexture?(b.setTexture3D(U,0),OA=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(b.setTexture2DArray(U,0),OA=D.TEXTURE_2D_ARRAY):(b.setTexture2D(U,0),OA=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let Qe=D.getParameter(D.UNPACK_ROW_LENGTH),Lt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ei=D.getParameter(D.UNPACK_SKIP_PIXELS),ot=D.getParameter(D.UNPACK_SKIP_ROWS),ys=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xA.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xA.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,De),D.pixelStorei(D.UNPACK_SKIP_ROWS,Pe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,xe);let uA=y.isDataArrayTexture||y.isData3DTexture,_t=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let xt=me.get(y),KA=me.get(U),QA=me.get(xt.__renderTarget),Ba=me.get(KA.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,QA.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ba.__webglFramebuffer);for(let jn=0;jn<fe;jn++)uA&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(y).__webglTexture,B,xe+jn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(U).__webglTexture,Q,TA+jn)),D.blitFramebuffer(De,Pe,ne,le,Ye,je,ne,le,D.DEPTH_BUFFER_BIT,D.NEAREST);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||me.has(y)){let xt=me.get(y),KA=me.get(U);_e.bindFramebuffer(D.READ_FRAMEBUFFER,Gf),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wf);for(let QA=0;QA<fe;QA++)uA?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xt.__webglTexture,B,xe+QA):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xt.__webglTexture,B),_t?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,KA.__webglTexture,Q,TA+QA):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,KA.__webglTexture,Q),B!==0?D.blitFramebuffer(De,Pe,ne,le,Ye,je,ne,le,D.COLOR_BUFFER_BIT,D.NEAREST):_t?D.copyTexSubImage3D(OA,Q,Ye,je,TA+QA,De,Pe,ne,le):D.copyTexSubImage2D(OA,Q,Ye,je,De,Pe,ne,le);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _t?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(OA,Q,Ye,je,TA,ne,le,fe,Ze,ve,xA.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(OA,Q,Ye,je,TA,ne,le,fe,Ze,xA.data):D.texSubImage3D(OA,Q,Ye,je,TA,ne,le,fe,Ze,ve,xA):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Q,Ye,je,ne,le,Ze,ve,xA.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Q,Ye,je,xA.width,xA.height,Ze,xA.data):D.texSubImage2D(D.TEXTURE_2D,Q,Ye,je,ne,le,Ze,ve,xA);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Lt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ei),D.pixelStorei(D.UNPACK_SKIP_ROWS,ot),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ys),Q===0&&U.generateMipmaps&&D.generateMipmap(OA),_e.unbindTexture()},this.copyTextureToTexture3D=function(y,U,H=null,k=null,B=0){return fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,U,H,k,B)},this.initRenderTarget=function(y){me.get(y).__webglFramebuffer===void 0&&b.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?b.setTextureCube(y,0):y.isData3DTexture?b.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?b.setTexture2DArray(y,0):b.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){E=0,P=0,I=null,_e.reset(),cA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let A=this.getContext();A.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),A.unpackColorSpace=Ve._getUnpackColorSpace()}};var An={x:-6.1,y:-9.6,cell:.025,w:400,h:1148,radius:.154,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////4AAAAAAAAAAAAAPgAAAAAAAA/+AAAAAAAAAAAAAAAAAAAAD////////////////////gAAAAAAAAAAAAAfgAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAP///////////////////+AAAAAAAAAAAAAB/wAAAAAAAP/AAAAAAAAAAAAAAAAAAAAA/////////////////4H/4AAAAAAAAAAAAAH/AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAD////////////////+AH/gAAAAAAAAAAAAAf8AAAAAAAB/wAAAAAAAAAAAAAAAAAAAAP////////////////wAP+AAAAAAAAAAAAAB/wAAAAAAAH/AAAAAAAAAAAAAAAAAAAAA/////////////////AAP4AAAAAAAAAAAAAH/AAAAAAAAf8AAAAAAAAAAAAAAAAAAAAD////////////////4AAfgAAAAAAAAAAAAA/8AAAAAAAB/4AAAAAAAAAAAAAAAAAAAAP////////////////gAAeAAAAAAAAAAAAAD/wAAAAAAAH/gAAAAAAAAAAAAAAAAAAAA////////////////8AAA4AAAAAAAAAAAAAf/AAAAAAAAf/AAAAAAAAAAAAAAAAAAAAD////////////////wAABgAAAAAAAAAAAAH/8AAAAAAAB//AAAAAAAAAAAAAAAAAAAAP///////////////+AAAAAAAAAAAAACAAD//wAAAAAAAH//gAAAAAAAAAAAAAAAAAAA////////////////wAAAAAAAAAAAAAMAAf//AAAAAAAAf/+AAAAAAAAAAAAAAAAAAAD///////////////+AAAAAAAAAAAAAA4AD//8AAAAAAAB//8AAAAAAAAAAAAAAAAAAAP///////////////4AAAAAAAAAAAAAD4A///wAAAAAAAP//wAAAAAAAAAAAAAAAAAAA////////////////AAAAAAAAAAAAAAP////+AAAAAAAA///AAAAAAAAAAAAAAAAAAAD///////////////4AAAAAAAAAAAAAA/////4AAAAAAAD//8AAAAAAAAAAAAAAAAAAAP///////////////gAAAAAAAAAAAAAD/////gAAAAAAAP//wAAAAAAAAAAAAAAAAAAA///////////////8AAAAAAAAAAAAAAP////+AAAAAAAA///AAAAAAAAAAAAAAAAAAAD///////////////gAAAAAAAAAAAAAA/////4AAAAAAAD//8AAAAAAAAAAAAAAAAAAAP//////////////+AAAAAAAAAAAAAAD/////gAAAAAAAP//wAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP////+AAAAAAAB///gAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAA//4AAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////8AAAAAAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////gAAAAAAAAAAAAAA/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////+AAAABAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////8AAAAGAAAAAAAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////4AAAA+AAAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////wAAAH/////gAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////wAAA/////+AAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////gAAD/////4AAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////gAAf/////gAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////AAD//////AAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////AAf/////8AAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////+AD//////4AAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////+A///////4AAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////wAAA/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////////AAAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////8AAAf/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////wAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////////AAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////8AAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////4AAAAAAAf/////wAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////+AAAAAAAAD////8AAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAAAAAAAD////AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////wAAAAAAAAAAAAAAH///4AAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAAAAAf///gAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////+AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///wAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP///AAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAA///8AAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAD///gAAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAP//+AAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAB///4AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAH///gAAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAf//+AAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAB///4AAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAP///wAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////4AAAAAAAAAAAAAAAA////AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAH///+AAAH//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////gAAAAAAAAAAAAAAAA////+AAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAPwP/////gD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAA////////g/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///+AAAAAAAAAAAAAAD//////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAP/////////////+AAAAAAB///wAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAA//////////////4AAAAAAH///AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD//////////////gAAAAAAf//4AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////8AAAAAAD+AAAAAAB///gAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA//////AAAAAAAD4AAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////4AAAAAAAHgAAAAAAf//4AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////gAAAAAAAeAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAP///gAAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//gAAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAA/////8AAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD///+AAAAAAAAAAAAAAD/////wAAAAAAADgAAAAAAf//gAAAAAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAP/////AAAAAAAAOAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAAAAAA/8AAAMAAAAAAAA4AAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAD/AAAAAAAAAAAABgAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAIAAAAAAAAAAAAAGAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAD///+AAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAP////gAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAB/////4AAAAAAAAAAAAAAAAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAH/////+AAAAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAB///////wAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAH///////AAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAB///////wAAAAAAAAAAAAAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAH///////AAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAf//////8AAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAD///////wAAAAAAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAP///////AAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAB///////4AAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAf///////gAAAAAAAAAAAAAAAAAAP///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA///8AAAAAAAfgAAAAAAAAAAAAAAAAAAAAP/////////////4AAAAAAAAAAAAAAAAAAD///wAAAAAH/+AAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA///8AAAAAB//gAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAD///wAAAAAH/+AAAAAAAAAAAAAAAAAAAAA//////////////AAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD/////////////8AAAAAAAAAAAAAAAAAAA///8AAAAAB//gAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAD///4AAAAAD/+AAAAAAAAAAAAAAAAAAAAA//////////////AAAAAAAAAAAAAAAAAAAP///gAAAAAP/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA////AAAAAA//gAAAAAAAAAAAAAAAAAAAAP/////////////4AAAAAAAAAAAAAAAAAAD///8AAAAAD/+AAAAAAAAAAAAAAAAAAAAA//////////////gAAAAAAAAAAAAAAAAAAP///4AAAAAP/4AAAAAAAAAAAAAAAAAAAAD/////////////+AAAAAAAAAAAAAAAAAAA////AAAAAB//gAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAD///8AAAAAH/+AAAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAAAAAP///gAAAAAP/4AAAAAAAAAAAAAAAAAAAAD///////////AAAAAAAAAAAAAAAAAAAAAA///+AAAAAA//gAAAAAAAAAAAAAAAAAAAAP//////////4AAAAAAAAAAAAAAAAAAAAAD///wAAAAAD/+AAAAAAAAAAAAAAAAAAAAA///////////gAAAAAAAAAAAAAAAAAAAAAP///AAAAAAP/4AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAA//gAAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAD/+AAAAAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAAf/4AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAA//wAAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAD//AAAAAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAAP/+AAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///+AAAAAA//+AAAAAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///4AAAAAD/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAAP/////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA////AAAAAB/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///+AAAAAH/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA////AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///4AAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///gAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///AAAAAA//////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAD/////8AAAAAAAAAAAAAAAAAP//////////wAAAAAAAAAAAAAAAAAAAAAD///wAAAAAP/////wAAAAAAAAAAAAAAAAA///////////AAAAAAAAAAAAAAAAAAAAAAP///gAAAAAD/////AAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAA///+AAAAAAD////8AAAAAAAAAAAAAAAAAf//////////wAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAH////wAAAAAAAAAAAAAAAAB///////////AAAAAAAAAAAAAAAAAAAAAAP///wAAAAAAP////AAAAAAAAAAAAAAAAAP//////////8AAAAAAAAAAAAAAAAAAAAAA////gAAAAAA////+AAAAAAAAAAAAAAAAA///////////wAAAAAAAAAAAAAAAAAAAAAD////AAAAAAB////4AAAAAAAAAAAAAAAAD///////////AAAAAAAAAAAAAAAAAAAAAAP////AAAAAAH////wAAAAAAAAAAAAAAAAP//////////8AAAAAAAAAAAAAAAAAAAAAA/////AAAAAAf////wAAAAAAAAAAAAAAAA//////////wAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAB///////gAAAAAAAAAAAAAD/////////8AAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAD//////+AAAAAAAAAAAAAAP/////////gAAAAAAAAAAAAAAAAAAAAAAA/////8AAAAAH//////4AAAAAAAAAAAAAA/////////+AAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAAf//////wAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAA///////AAAAAAAAAAAAAAP/////////AAAAAAAAAAAAAAAAAAAAAAAA/////8AAAAAD//////+AAAAAAAAAAAAAB/////////8AAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAAP//////+AAAAAAAAAAAAAH/////////wAAAAAAAAAAAAAAAAAAAAAAAP/////AAAAAA////////8AAAAwAAAAAAA//////////AAAAAAAAAAAAAAAAAAAAAAAA/////+AAAAAD////////8AAAPwAAAAAAP/////////8AAAAAAAAAAAAAAAAAAAAAAAD/////4AAAAAP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAA///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAD//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAA//////////////////AAAP/////////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAH////////////////wAAAAAP///////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAf///////////////8AAAAAAP///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAD/g/+D/////g/+D//gAAAAAAf///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAP4A/gD////4A/gD/8AAAAAAA///////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////8AAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////+AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////4AAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////+AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////4AAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////8AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////wAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////gAAAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////4AAAAAAAAAAAAAAAAAAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////+AAAAAAAAAAAAAAAAAAAAAAAAH/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////4AAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAB/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAH/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAAAf///8AAAAAAAAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAAA////AAAAAAIAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAABgAAAAAAAAAAAAAAAAAAAAA///////+AAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAOAAAAAAAAAAAAAAAAAAAAAD///////4AAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAAYAB4AAAAAAAAAAAAAAAAAAAAAf///////gAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AABwAfgAAAAAAAAAAAAAAAAAAAAB///////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAHwf+AAAAAAAAAAAAAAAAAAAAAP///////4AAAAAAAAAAAAAAAAAAAAAAAAAAB//+AAAf//4AAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAH//4AAB///gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAP//+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA///AAA///4AAAAAAAAAAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAH///gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AB///+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAA/gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////wAAAAAAH+AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////AAAAAAAf4AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////+AAAAAAD/gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////+AAAAAA/+AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////4AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////gAAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////AAAAAAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////8AAAAAAAAAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////4AAAAAAAAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////wAAAAADAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////wAAAAA8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////8AAD//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAB///4AH///////////////////wAAP//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAH///////////////////AAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAH////////////////8AAB//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAB////////////////wAAH//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAB///////////////+AAAP/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAAD///////////////4AAA//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAf/+AAAAAAP///////////////gAAD//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAf//////////////+AAAP/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAAB///////////////4AAA//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAA//+AAAAAAH///////////////gAAD//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAD//4AAAAAAP//////////////+AAAP//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAf//////////////8AAB//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAA///////////////wAAH//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAD///////////////gAA///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAH///////////////gAP/////////////AAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAf//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH///////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf//////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB///////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH///////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB///////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH///////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf///////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB///////////////4AD/////////////+AAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAH//////////4AAAAAAD/////////////4AAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAf/////////+AAAAAAAH/////////////gAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAB//////////wAAAAAAAf////////////+AAAAAAAAAAAAAAAAAAAAAAAH///AAAAAAAH/////////+AAAAAAAA/////////////4AAAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAf/////////4AAAAAAAD/////////////gAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAB//////////AAAAAAAAP////////////+AAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAH/////////8AAAAAAAA/////gAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAP//8AAAAAAAf/////////wAAAAAAAD////4AAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAB//////////AAAAAAAAH///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//AAAAAAAH/////////8AAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf/////////wAAAAAAAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAB//////////AAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAH/////////8AAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAAAAf/////////wAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAB//////////AAAAAAAAD///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAH/////////4AAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAf/////////gAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAB/////////+AAAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAH/////////4AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAf/////////gAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAB/////////+AAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///AAAAAAAH/////////4AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAf/////////gAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAABgf///gAAAAAAB/////////+AAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAH/////////8AAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAf//////4AAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAB//////+AAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAH/////AAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////gAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/BB/4AAAAAAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////4AAf///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////AAP///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////AD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////wA////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////8AA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////gAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////8AAAH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////wAAAP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAYAAB/////AAAAf//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///gAAH////8AAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//+AAAf////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///4AAB/////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAH////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////AAA/////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///8AAD/////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////4AAf////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////4AH/////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAAH//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAAA///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////wAAB////gfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////AAA///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////8AAD//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAP//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////AAA//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////8AAD/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/4AAAAH//////////////wAAP/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAAAAf//////////////AAA/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAB//////////////8AAD/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//4AAAAH//////////////wAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAf//////////////AAA/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAD//////////////8AAB/////gAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAP/////wAAAAP//////4AH/////wAAD////+AAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAA//////AAAAA//////+AAH/////AAAP////4AAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAD/////8AAAAD//////wAAP////8AAAf////wAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAH/////wAAAAP//////AAA/////wAAB/////AAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAf/////AAAAB//////4AAB/////AAAD////+AAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAB/////8AAAAH//////gAAH////8AAAP////+AAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAH/////4AAAAf/////+AAAf////wAAA//////AAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAf/////gAAAB//////4AAB/////AAAB/////4AAAAAAAAAAAAAAAAAAAAAAGAAAAAAAB//////AAAAP//////gAAH////8AAAHgf///gAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAH//////AAAA//////+AAAf////gAAAYAf//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////8AAH//////4AAB////+AAABAA///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////AA///////wAAP////wAAAAAD///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////4P///////AAA/////AAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////8AAD////8AAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////wAAP////wAAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////+AAA/////AAAAAAAH//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////4AAD////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////gAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////AAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////wAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////+AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////4AAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////8AAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////wAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////wAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////AAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAB/////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAf/////////////////wAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAD//////////////////AAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAA//////////////////8AAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAP//////////////////wAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAB///////////////////AAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAf//////////////////8AAAAAAP////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAD///////////////////wAAAAAA/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AA////////////////////AAAAAAD///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AH///////////////////8AAAAAAP///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wB////////////////////wAAAAAA/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAD/wf/////////wAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP/////gAf+AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////4AAf4AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD/////AAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////gAAAAAAAAAAAAAAAAAP////8AAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////+AAAAAAAAAAAAAAAAAA/////gAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAD////+AAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////gAAAAAAAAAAAAAAAAAP////4AAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////+AAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////gAAAAAAAAAAAAAAAAAP////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////+AAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////4AAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////gAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////+AAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////4AAAAAAAAAAAAAAAAAD////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////+AAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////4AAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////8B/+AAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///4AAAHAB/4AAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAD/gAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAH+AAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAf4AAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAA/gAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAD+AAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//+AAAAAAAP4AAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAfwAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAB/gAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAH/gf/+D/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAA////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAD////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAf///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAH////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////wAAD//////////AAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////8AAA/////gAAP/////////8AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////wAAD////+AAA//////////wAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////AAAP////4AAB//////////AAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////8AAA/////gAAH/////////+AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////wAAD////+AAAf/////////4AAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////AAAP////4AAB//////////wAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////+AAA/////gAAH//////////AAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////4AAD////+AAAf/////////+AAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////4AAB//////////8AAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////+AAAf////wAAP//////////4AAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////4AAB/////AAA///////////wAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////+AAH///////////gAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////+AAAf////+AB////////////gAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////4AAB////////////////////4AAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////gAAH////////////////////4AAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////////////////////wAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////8AAD/////////////////////wAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP////4AAf////////////////////4AAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA/////4AH////////////////////8AAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD///////////////////////////+AAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP///////////////////////////gAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA///////////////////////////wAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD//////////////////////////8AAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP//////////////////////////AAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAA//////////////////////////wAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAD/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAP/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP/////////////gAf///////+AAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////4AAf///////wAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/////////////AAA///////+AAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////8AAD///////4AAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////////////gAAH///////AAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////////////+AAAf//////4AAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////////////4AAB///////AAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////4AH/////gAAH//////8AAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD////+AAH////+AAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAP////wAAP////4AAB//////+AAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAA/////AAA/////gAAH//////wAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAD/AAAAAAB////+AAA///////AAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAPwAAAAAAH////4AAD//////4AAAAAAAAAAAAAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAB+AAAAAAAf////AAAP//////gAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAAAAAAAAAAAAH4AAAAAAB////8AAA//////8AAAAAAAAAAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAA/AAAAAAAH////wAAD/+AD//wAAAAAAAAAAAAAAAAAAAAAAAAAP/4AAAAAAAAAAAAAAH8AAAAAAAf////AAAPwAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAA//4AAAAAAAAAAAAAB/wAAAAAAB////8AAA4AAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAD////gAAAAAAB//////AAAAAAAH////wAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP/////8AAAAAAAf////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAA//////wAAAAAAB////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAD//////AAAAAAAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAH/////8AAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAAf/////wAAAAAAB////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAB//////AAAAAAAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAH/////8AAAAAAAf////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAAf/////wAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////AAAAAAAB//////AAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///8AAAAAAAH/////8AAAAAAAf////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////wAAAAAAA//////wAAAAAAB/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////AAAAAAAD////+AAAAAAAAH////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP////gAAAAAAAAf////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAA////8AAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAD////wAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAP///+AAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAA////4AAAAAAAAD////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAH////gAAAAAAAAH///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////AAAAAAAf///+AAAAAAAAAP///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAD////4AAAAAAAAAf//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////+AAAAAA/////AAAAAAAAAB///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////B/////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAD//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAB///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////4AAAAAAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////gAAAAAAAAH///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////AAAAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////AAAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////4AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////8AAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////wAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4DAMAwDgGAcB////////AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAB///////8AAAAAAA////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAB///////wAAAAAAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAD///////AAAAAAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAH//////8AAAAAAA////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAf//////wAAAAAAD////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAA///////AAAAAAAP////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAD//////8AAAAAAA/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAP//////4AAAAAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAA///////gAAAAAAP/////8AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAD///////AAAAAAAf///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAP///////AAAAAAA///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAA///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAB///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAH//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////gAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////8AAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////AAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////gAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////AAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////AAAAAAAAAAAAAAD///A////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////wAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////+AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOA////4AAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///wAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///4AAAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////+AAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAH/////AAAAAAAAAD/////wAAAAAAAAAAAAAf///////4AAAAAAAAAAAAAAAAAAAAAAAf/////////////A//////wAAAAAAAAAAAAB////////gAAAAAAAAAAAAAAAAAAAAAAB/////////////////////8AAAAAAAAAAAAH///////+AAAAAAAAAAAAAAAAAAAAAAAH//////////////////////wAAAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAf//////////////////////8AAAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAB///////////////////////+AAAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAf////////////////////////AAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAB////////////////////////8AAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////AAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////8AAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////AAAAAAAAAD////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////8AAAAAAAAAP///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////wAAAAAAAAA////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////AAAAAAAAAD///B////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////8AAAAAAAAAAHwAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////wAAAAAAAAAAEAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////AAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD////A//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///wA///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgf//8B///wP//+B//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////8AAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////8AAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////+Af//////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////AAAAAf/8EAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////+AAAAH///8AQAAAAAAAAAAAAAAAAAAAB///////////////////////////////////8AAAAf/////AAAAAAAAAAAAAAAAAAAAH///////////////////////////////////wAAAA/////8AAAAAAAAAAAAAAAAAAAAf////////////////////////////////AD/gAAAB/////wAAAAAAAAAAAAAAAAAAAB////////////////////////////////wAD/AAAAD/////AAAAAAAAAAAAAAAAAAAAH///////////////////////////////+AAH+AAAAH////8AAAAAAAAAAAAAAAAAAAAf///////////////////////////////AAAP8AAAAP////wAAAAAAAAAAAAAAAAAAAB///////////////////////////////gAAAP4AAAAf////AAAAAAAAAAAAAAAAAAAAH//////////////////////////////4AAAAfwAAAAf///8AAAAAAAAAAAAAAAAAAAAf/////////////////////////////+AAAAB/gAAAAf///wAAAAAAAAAAAAAAAAAAAB//////////////////////////////wAAAAD/AAAAA////gAAAAAAAAAAAAAAAAAAAH//////////////////////////////AAAAAH/AAAAB///+AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAf/wAAAD///8AAAAAAAAAAAAAAAAAAAB//////////////////////////////gAAAAA//gAAAH///wAAAAAAAAAAAAAAAAAAAH/////////////////////////////+AAAAAD//gAAAH///AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAP//AAAAH//8AAAAAAAAAAAAAAAAAAAB//////////////////////////////gAAAAA//8AAAAP//wAAAAAAAAAAAAAAAAAAAH/////////////////////////////+AAAAAD//4AAAAf//AAAAAAAAAAAAAAAAAAAAf/////////////////////////////4AAAAAP//gAAAB//8AAAAAAAAAAAAAAAAAAAB//////////////////////////////wAAAAA///AAAAD//wAAAAAAAAAAAAAAAAAAAH//////////////////////////////AAAAAD//+AAAAH//AAAAAAAAAAAAAAAAAAAAf/////////////////////////////8AAAAAP//+AAAAf/+AAAAAAAAAAAAAAAAAAAB//////////////////////////////4AAAAA////AAAA//4AAAAAAAAAAAAAAAAAAAH//////////////////////////////gAAAAD///+AAAD//wAAAAAAAAAAAAAAAAAAAf//////////////////////////////AAAAAP///+AAAH//AAAAAAAAAAAAAAAAAAAB//////////////////////////////8AAAAA////8AAAP/+AAAAAAAAAAAAAAAAAAAH//////////////////////////////wAAAAD////4AAAf/8AAAAAAAAAAAAAAAAAAAf//////////////////////////////gAAAAP////wAAA//8AAAAAAAAAAAAAAAAAAAAf////////////////////////////+AAAAB/////gAAB//8AAAAAAAAAAAAAAAAAAAAf////////////////////////////4AAAAH/////AAAD//4AAAAAAAAAAAAAAAAAAAA/////////////////////////////wAAAA/////+AAAH//AAAAAAAAAAAAAAAAAAAAB/////////////////////////////AAAAP/////8AAAP/4AAAAAAAAAAAAAAAAAAAAH////////////////////////////8AAAD//////4AAA//gAAAAAAAAAAAAAAAAAAAAP////////////////////////////4AAA///////4AAB/8AAAAAAAAAAAAAAAAAAAAAf////////////////////////////gAA////////wAAH/wAAAAAAAAAAAAAAAAAAAAA/////////////////////////////AAf////////wAAf+AAAAAAAAAAAAAAAAAAAAAB/////////////////////////////AP/////////gAB/4AAAAAAAAAAAAAAAAAAAAAD////////////////////////////////////////AAH/gAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////+AA/+AAAAAAAAAAAAAAAAAAAAAAf///////////////////////////////////////+AD/4AAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////8Af/gAAAAAAAAAAAAAAAAAAAAAB////////////////////////////////////////8H/+AAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAA///////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////8A////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////AA///////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA///////////////////4AB///////////////////wAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////gAAf//////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////8AAAf/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAB///////////////////wAAAP//wP/////////////gAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////AAAAP/8AP///////8D///+AAAAAAAAAAAAAAAAAAAAAAAAD///////////////////4AAAAf/gAf///////AD///4AAAAAAAAAAAAAAAAAAAAAAAD////////////////////gAAAA/4AB///////4AD///gAAAAAAAAAAAAAAAAAAAAAAB////////////////////+AAAAD/AAD///////gAH//+AAAAAAAAAAAAAAAAAAAAAAAP////////////////////wAAAAH8AAH//////8AAP//4AAAAAAAAAAAAAAAAAAAAAAB/////////////////////AAAAAfgAAP//////wAAf//gAAAAAAAAAAAAAAAAAAAAAAP////////////////////4AAAAB+AAA///////AAB//+AAAAAAAAAAAAAAAAAAAAAAD/////////////////////gAAAAHgAAB////AB8AAD//8AAAAAAAAAAAAAAAAAAAAAAf////////////////////+AAAAAYAAAH///wABwAAD//wAAAAAAAAAAAAAAAAAAAAAD/////////////////////4AAAAAAAAAf//+AADAAAH/wAAAAAAAAAAAAAAAAAAAAAAf/////////////////////gAAAAAAAAA///wAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAH//////////////////////AAAAAAAAAD//+AAAAAAAeAAAAAAAAAAAAAAAAAAAAAAA//////////////////////8AAAAAAAAAP//wAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAH//////////////////////4AAAAAAAAA///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////wAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////////////////gAAAAAAAAH//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////+AAAAAAAAAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////4AAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////gAAAAAAAAH//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////////+AAAAAAAAAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////4AAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////wAAAAAAAAP//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////AAAAAAAAA//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////+AAAAEAAAH//4AAAAAAAAAAAAEAAAAAAAAAAAAAAAAf////////////////////////+AAAAYAAAf//wAAAAAAAAAAAAQAAAAAAAAAAAAAAAB//////////////////////////gAADgAAD///AAAAAAAAAAAADAAAAAAAAAAAAAAAAAH/////////////////////////AAAOAAAP//+AAAAAAAAAAAA8AAAAAAAAAAAAAAAAAH////////////////////////8AAB4AAB///8AAAAAAAAAAA/wAAAAAAAAAAAAAAAAAP////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA//wA////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAAD//wP////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAA////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAB////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAD////////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAH/////////////AAAP///////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAA/////////////8AAA////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAH/////////////wAAD////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAA//////////////AAAP///////////4D//////////8AAAAAAAAAAAAAAAAAAAAAAAAH/////////////8AAA///////////+AD//////////wAAAAAAAAAAAAAAAAAAAAAAAA//////////////wAAD///////////wAH//////////AAAAAAAAAAAAAAAAAAAAAAAAH//////////////AAAP//////////8AAP/////////8AAAAAAAAAAAAAAAAAAAAAAAA//////////////8AAA///////////gAAf/////////wAAAAAAAAAAAAAAAAAAAAAAAP//////////////wAAD//////////+AAA//////////AAAAAAAAAAAAAAAAAAAAAAAB///////////////AAAP//////////wAAD/////////8AAAAAAAAAAAAAAAAAAAAAAAH//////////////8AAA///////////AAAH/////////wAAAAAAAAAAAAAAAAAAAAAAA///////////////wAAD//////////8AAAP/////////AAAAAAAAAAAAAAAAAAAAAAAP///////////////AAAP//////////wAAAf////////8AAAAAAAAAAAAAAAAAAAAAAB///////////////8AAA///////////AAAB/////////wAAAAAAAAAAAAAAAAAAAAAAH///////////////wAAD//////////+AAAD/////////AAAAAAAAAAAAAAAAAAAAAAA////////////////AAAP//////////4AAAP////////8AAAAAAAAAAAAAAAAAAAAAAP///////////////8AAA///////////gAAA/////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////+AAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////4AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////wAAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////AAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////8AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////wAAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////gAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////+AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////4AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////wAAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////AAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////+AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////4AAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////wAAH////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////AAAf////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////+AAB/////////AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////4AAP////////8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////wAA/////////wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD////////////AAH/////4H//AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////+AB/////+AH/8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA////////////+Af/////wAP/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////////////+AAf/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP///////////////////wAA/8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////////////+AAD/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD///////////////////gAAH/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////////////8AAAf8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA///////////////////gAAA/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////8AAAD/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP//////////////////gAAAP8AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////+AAAA/wAAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////wAAAD/AAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////+AAAAP+AAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////wAAAB/4AAAAAAAAAAAAAAAAAAAAB/////////////////wAAD//////////////////AAAAH/wAAAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////4AAAA//wAAAAAAAAAAAAAAAAAAAAf////////////////8AAA//////////////////AAAAD//+AAAAAAAAAAAAAAAAAAAB/////////////////wAAD/////////////////8AAAAf//4AAAAAAAAAAAAAAAAAAAH/////////////////AAAP/////////////////gAAAB///gAAAAAAAAAAAAAAAAAAAf////////////////8AAA/////////////////+AAAAH//+AAAAAAAAAAAAAAAAAAAB/////////////////wAAH/////////////////4AAAA///4AAAAAAAAAAAAAAAAAAAH/////////////////AAAf/////////////////gAAAD///gAAAAAAAAAAAAAAAAAAAf////////////////+AAD/////////////////+AAAAf//+AAAAAAAAAAAAAAAAAAAB/////////////////4AAP/////////////////4AAAD///4AAAAAAAAAAAAAAAAAAAH/////////////////wAB//////////////////wAAAf///gAAAAAAAAAAAAAAAAAAAf/////////////////wAf//////////////////AAAD///+AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////+AAA////4AAAAAAAAAAAAAAAAAAAH//////////////////////////////////////4AAP////AAAAAAAAAAAAAAAAAAAAf//////////////////////////////////////wAD////8AAAAAAAAAAAAAAAAAAAB///////////////////////////////////////wA/////wAAAAAAAAAAAAAAAAAAAH///////////////////////////////////////wP/////AAAAAAAAAAAAAAAAAAAAf/////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf/////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf//////4A/////////////////////////////////////8AAAAAAAAAAAAAAAAAAAB//////4AAf////////////////////////////////////wAAAAAAAAAAAAAAAAAAAH/////+AAAP////////////////////////////////////AAAAAAAAAAAAAAAAAAAAf/////gAAAP///////////////////////////////////8AAAAAAAAAAAAAAAAAAAB/////4AAAAf///////////////////////////////////wAAAAAAAAAAAAAAAAAAAH/////AAAAB////////////////////////////////////gAAAAAAAAAAAAAAAAAAAfgf//8AAAAD///////////////////////////////////+AAAAAAAAAAAAAAAAAAAB4Af//gAAAAP///////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAA//+AAAAAf///////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAD//4AAAAB///////wAf//////////////////////////4AAAAAAAAAAAAAAAAAAAAAH//AAAAAD//////8AAf///////////////////////////AAAAAAAAAAAAAAAAAAAAAf/8AAAAAP//////gAA///////////////////////////+AEAAAAAAAAAAAAAAAAAAB//gAAAAAf/////+AAD///////////////////////////+AQAAAAAAAAAAAAAAAAAAH/+AAAAAB//////wAAH//////////////////////////wAAAAAAAAAAAAAAAAAAAAAf/4AAAAAH//////AAAf/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAf/gAAAAAf/////8AAA//////////////////////////AAAAAAAAAAAAAAAAAAAAAAAf+AAAAAB//////wAAD/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAf4AAAAAH//////AAAP/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAf/////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAD//////AAAP////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAP/////8AAA/////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAA//////wAAD/////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAD//////AAAP////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAP/////8AAA/////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAD//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAP/////8AAA/////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAP+AAAAAA//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAA/4AAAAAD//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAP/////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAf+AAAAAB//////wAAD/////////////////////////gAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAH//////AAAP////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAP/wAAAAA//////8AAA/////////////////////////4AAAAAAAAAAAAAAAAAAAAAAD//AAAAAP//+A//wAAD/+Af/////////////////////gAAAAAAAAAAAAAAAAAAAAAA//+AA//////gA//AAAP/gAf/////////////////////AAAAAAAAAAAAAAAAAAAAAAP//+B//////8AB/8AAA/8AAf////////////////////8AAAAAAAAAAAAAAAAAAAAAB///////////wAA/wAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAP//////////+AAA/AAAAAAAD/////////////////////AAAAAAAAAAAAAAAAAAAAAB///////////4AAA8AAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAAAP///////////gAAAwAAAAAAAf////////////////////gAAAAAAAAAAAAAAAAAAAGD///////////+AAABAAAAAAAB////////////////////+AAAAAAAAAAAAAAAAAAAAf////////////wAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAB/////////////AAAAAAAAAAAAf////////////////////gAAAAAAAAAAAAAAAAAAAH////////////4AAAAAAAAAAAB////////////////////+AAAAAAAAAAAAAAAAAAAAf////////////gAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAAAAf////////////////////wAAAAAAAAAAAAAAAAAAAH////////////wAAAAAAAAAAAB/////////////////////AAAAAAAAAAAAAAAAAAAAeA///////////AAAAAAAAAAAAH////////////////////4AAAAAAAAAAAAAAAAAAABgA//////////4AAAAAAAAAAAA/////////////////////gAAAAAAAAAAAAAAAAAAAEAB//////////gAAAAAAAAAAAD////////////////////+AAAAAAAAAAAAAAAAAAAAQAH/////////8AAAAAAAAAAAAP////////////////////4AAAAAAAAAAAAAAAAAAAAAAP/////////wAAAAAAAAAAAA/////////////////////gAAAAAAAAAAAAAAAAAAAAAAf////////+AAAAAAAAAAAAD////////////////////+AAAAAAAAAAAAAAAAAAAAAAAf////////4AAAAAAAAAAAAP////////////////////8AAAAAAAAAAAAAAAAAAAAAAA/////////AAAAAAAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAAB////////4AAAAAAAAAAAAH/////////////////////gAAAAAAAAAAAAAAAAAAAAAAD////////AAAAAAAAAAAAAf////////////////////8AAAAAAAAAAAAAAAAAAAAAAAH///////8AAAAAAAAAAAAB/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAAAAAAAH////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAf////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAf//////4AAAAAAAAAAAAB/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAH////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAA/////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAA//////4AAAAAAAAAAAAD/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAB//////wAAAAAAAAAAAAP////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAH//////AAAAAAAAAAAAA/////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAAD/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAAAAAP/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAD///////AAAAAAAAAAAAwP////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAQAAAAAAAAP////////////////////gAAAAAAAAAAAAAAAAAAAAAAAA////////gAADAAAAAAAAAf////////////////////4AAAAAAAAAAAAAAAAAAAAAAAD////////gAAcAAAAAAAAB/////////////////////gAAAAAAAAAAAAAAAAAAAAAAAf////////gADwAAAAAAAAD////////////////////8AAAAAAAAAAAAAAAAAAAAAAAB//////////g/AAAAAAAAAP////////////////////wAAAAAAAAAAAAAAAAAAAAAAAP///////////8AAAAAAAAA/////////////////////AAAAAAAAAAAAAAAAAAAAAAAD////////////wAAAAAAAAB////////////////////8AAAAAAAAAAAAAAAAAAAAAAAf////////////AAAAAAAAAH////////////////////wAAAAAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAf////////////////////AAAAAAAAAAAAAAAAAAAAAAAP////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="};var Gt=[["Three-bed room",-.04,7.31,1.19,9.41,-.26,[[-.62,6.96,3.1,10.18]]],["Hallway",.01,.58,0,5.2,-.11,[[-.62,0,.62,6.96]]],["Entrance hall",-.25,-.87,1.82,-1.15,-.12,[[-.62,-2.54,1.86,0]]],["Living room",.57,-2.97,.82,-7.4,-.19,[[-3.98,-6.48,2.68,-2.54],[-.87,-8.16,2.68,-6.48]]],["Computer room",-.977,2.383,-3.86,3.104,-.21,[[-5.15,1.34,-.62,4.79]]],["Mint room",-1.017,5.991,-3.487,7.019,-.21,[[-4.95,4.79,-.62,8.52]]],["Pink bathroom",.93,5.72,2.86,5.76,-.35,[[.62,4.54,3.24,6.96]]],["Utility room",.05,3.56,1.81,3.64,-.28,[[.62,3.04,1.945,4.54]]],["Washroom",.853,1.124,1.82,1.145,-.48,[[.62,.36,2.14,1.86]]],["Drying area",-1.661,9.527,-2.441,8.911,-.17,[[-4.95,8.52,-.62,9.91]]],["Terrace",-3.2,10.45,-2.6,16.5,-.12,[[-4.95,9.91,-1.81,17.98],[-1.81,9.91,-.62,10.18]]],["Storage",-1.42,15.55,2.53,15.54,-.2,[[-1.81,13.36,3.1,17.98]]],["Small WC",1.295,2.19,1.291,2.976,-1.03,[[.62,1.86,2.14,3.04]]],["Dining area",-2.853,-3.607,-2.15,-5.97,-.31,[[-3.98,-6.48,-1.25,-2.54]]],["Computer desk",-3.223,3.126,-4.112,1.664,-.36,null],["Kitchen",-1.02,-.695,-3.58,-.146,-.206,[[-3.98,-2.54,-.62,1.34]]],["Enclosed balcony",-4.573,-1.847,-4.731,.941,-.179,[[-5.37,-2.54,-3.98,1.34]]],["Outer balcony",-4.75,-2.95,-4.8,-8.5,-.16,[[-5.37,-6.48,-3.98,-2.54]]],["Balcony corner",-5,-7.76,-1.75,-6.86,-.14,[[-5.37,-8.16,-.87,-6.48]]],["Refrigerator",-1.799,-.095,-2.139,-2.229,-.226,null],["Sink and cooker",-2.105,-1.172,-2.03,1.31,-.187,null],["Plant terrace",-2.246,11.74,2.24,11.74,-.13,[[-1.81,10.18,3.1,13.36]]]],v_=[0,1,2,18,17,13,3,4,5,6,7,8,9,11,21,10,12,15,16];function Al(n,e){for(let A of v_)for(let[t,i,s,r]of Gt[A][6])if(n>=t&&n<=s&&e>=i&&e<=r)return A;return 1}var Et=[["Living doors",1.423,-2.54,-.67,0,89,!0],["Living doors",.057,-2.54,.67,0,-89,!1],["Hall door",-.433,0,.87,0,90,!0],["Washbasin",.62,.617,0,.786,-89,!0],["Tiled WC",.892,1.86,.718,0,88,!0],["Utility",.541,3.162,0,.796,157,!0],["Pink bath",.699,5.182,0,.796,-126,!0],["Computer bedroom",-.62,1.752,0,.816,89,!0],["Mint bedroom",-.62,5.352,0,.816,88,!0],["End bedroom",-.468,6.96,.796,0,88,!0],["Drying area access",-1.507,8.52,-.846,0,84,!0],["Terrace access",-1.187,9.91,-.806,0,94,!1],["Storage access",-1.81,16.073,0,-.806,89,!1],["Kitchen balcony",-3.98,-1.977,0,.844,-93,!0],["Outside balcony",-5.118,-2.54,.824,0,-90,!1],["Living balcony",-1.961,-6.48,.864,0,88,!1],["Laundry shutter",-2.353,8.632,.846,0,96,!0]].map(([n,e,A,t,i,s,r])=>({label:n,x:e,y:A,dx:t,dy:i,angle:s*Math.PI/180,init:+r,on:r,t:+r})),y_=Uint8Array.from(atob(An.bits),n=>n.charCodeAt(0)),M_=Math.ceil(An.w/8),tl=An.radius;function S_(n,e){let A=Math.floor((n-An.x)/An.cell),t=Math.floor((e-An.y)/An.cell);return A<0||t<0||A>=An.w||t>=An.h?!1:(y_[t*M_+(A>>3)]>>7-(A&7)&1)===1}function pr(n,e,A,t=n.t){let i=n.angle*t,s=Math.cos(i),r=Math.sin(i),o=s*n.dx-r*n.dy,a=r*n.dx+s*n.dy,c=Math.max(0,Math.min(1,((e-n.x)*o+(A-n.y)*a)/(o*o+a*a)));return[n.x+c*o,n.y+c*a]}function tf(n,e){if(!S_(n,e))return!1;for(let A of Et){let[t,i]=pr(A,n,e);if((n-t)**2+(e-i)**2<(tl+.019)**2)return!1}return!0}function nl(n,e,A){let t=Math.ceil(Math.hypot(e,A)/.035);for(let i=0;i<t;i++)tf(n.x+e/t,n.y)&&(n.x+=e/t),tf(n.x,n.y+A/t)&&(n.y+=A/t)}var MA=22,Gn=22,w_=.44,il={0:[1.24,8.4,1.45],1:[0,3.5,1.42],2:[.62,-1.27,1.4],3:[.75,-5.1,1.4],4:[-2.9,3.05,1.4],5:[-2.95,6.6,1.4],6:[1.75,5.75,1.4],7:[1.15,3.62,1.4],8:[1.3,1.1,1.4],9:[-1.5,9.25,1.55],10:[-3.2,13.5,1.5],11:[.4,15.6,1.5],12:[1.25,2.4,1.5],13:[-2.3,-4.4,1.4],15:[-2.1,-.6,1.5],16:[-4.65,-.6,1.5],17:[-4.67,-4.5,1.5],18:[-3.2,-7.3,1.5],21:[.6,11.7,1.5]},b_={3:[-3.98,-8.16,2.68,-2.54],13:[-3.98,-6.48,2.68,-2.54],10:[-4.95,9.91,-1.81,17.98],21:[-4.95,10.18,3.1,13.36],18:[-5.37,-8.16,-.87,-6.48]},T_={10:7,17:7,18:7,21:7},nf={3:[13,0,-1.25,1],13:[3,0,-1.25,-1],21:[10,0,-1.81,1],10:[21,0,-1.81,-1],17:[18,1,-6.48,1],18:[17,1,-6.48,-1]},E_=`
centroid varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
attribute vec2 lightUv;attribute float lightAt;
uniform highp sampler2D cornerLight;
`,R_=`
#include <begin_vertex>
vLightUv=lightUv;
{int at=int(lightAt+.5);vCorner=texelFetch(cornerLight,ivec2(at%4096,at/4096),0).rgb;}
vPlace=(modelMatrix*vec4(transformed,1.)).xyz;
`,P_=(n,e)=>`
centroid varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
uniform sampler2D flatLight;uniform sampler2D plan;uniform highp sampler2DArray probes;
uniform vec4 planAt;uniform vec3 probeAt[${MA}],boxLo[${MA}],boxHi[${MA}],probeGain[${MA}],roomMean[${MA}];
uniform vec4 border[${MA}];uniform vec2 lampsOf[${MA}];uniform float exposure;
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
  if(hereRoom>=${MA}${e?"||roughness>.74":""})return vec3(0.);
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
`,C_=`
vec3 lampShine(vec3 to,float d,float r,vec3 N,vec3 V,float nv,float rough,vec3 f0,float f90){
  float a=max(rough*rough,.0025);
  vec3 R=reflect(-V,N),off=dot(to,R)*R-to,l=normalize(to+off*min(1.,r/max(1e-4,length(off))));
  float nl=dot(N,l);
  if(nl<=0.)return vec3(0.);
  vec3 h=normalize(l+V);
  float wide=min(1.,a+.5*r/d);
  return F_Schlick(f0,f90,saturate(dot(V,h)))*(PI*nl*D_GGX(a,saturate(dot(N,h)))*V_GGX_SmithCorrelated(a,nl,nv)*a*a/(wide*wide));
}
`,D_=`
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
  if(hereRoom<${MA})openness=mix(.12,1.,smoothstep(0.,.6,brightness(baked)/max(1e-6,brightness(roomMean[hereRoom]))));
  #endif
  lightHere=brightness(baked);
  #if GLASS>0
  baked=vec3(0.);
  #endif
}
`,I_=Be.lights_fragment_begin.replace(/#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_SPOT_LIGHTS; i \+\+ \) \{[\s\S]*?#pragma unroll_loop_end/,n=>`if(spotLights[0].color.r>0.){
`+n.replace("RE_Direct( directLight,","if(directLight.visible) RE_Direct( directLight,")+`
}`),L_=`
#include <lights_fragment_end>
if(hereRoom<${MA}){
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
`,U_=`
precision highp float;precision highp int;precision highp sampler2D;
in vec3 position;in vec4 dst,org,src;in vec2 gain;
uniform vec2 size;
flat out vec4 vOrg,vSrc,vDst;flat out vec2 vGain;
void main(){
  vGain=gain;vOrg=org;vSrc=src;vDst=dst;
  gl_Position=vec4(mix(dst.xy,dst.zw,position.xy)/size*2.-1.,0.,1.);
}`,B_=`
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D store;uniform vec2 scale;flat in vec4 vOrg,vSrc,vDst;flat in vec2 vGain;out vec4 color;
void main(){
  if(vGain.x==0.){color=vec4(0.,0.,0.,1.);return;}
  vec2 t=clamp((gl_FragCoord.xy/scale-.5-vOrg.xy)/vOrg.zw,0.,1.)*(vSrc.zw-1.);
  ivec2 o=ivec2(vSrc.xy),a=ivec2(t),b=min(a+1,ivec2(vSrc.zw)-1);vec2 f=t-vec2(a);
  vec3 c=mix(mix(texelFetch(store,o+a,0).rgb,texelFetch(store,o+ivec2(b.x,a.y),0).rgb,f.x),
             mix(texelFetch(store,o+ivec2(a.x,b.y),0).rgb,texelFetch(store,o+b,0).rgb,f.x),f.y);
  color=vec4(c*c*vGain.x,vGain.y);
}`,N_=`
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D store;flat in vec4 vOrg,vSrc,vDst;flat in vec2 vGain;out vec4 color;
void main(){
  vec3 c=texelFetch(store,ivec2(int(vSrc.x)+int(gl_FragCoord.x)-int(vDst.x),int(vSrc.y)),0).rgb;
  color=vec4(c*c*vGain.x,vGain.y);
}`;function F_(n,e,A){let t=e.length/14,i=new Map,s=new Uint32Array(t);for(let c=0,l=0;c<t;c++,l+=14){let h=e[l]+A*e[l+1];i.has(h)||i.set(h,i.size),s[c]=i.get(h)}let r=new Uint8Array(i.size),o=new nr(new Uint16Array(t*12),12).setUsage(aa),a=new Zt(new Float32Array(t*2),2).setUsage(aa);for(let[c,l]of[["dst",0],["org",4],["src",8]])n.setAttribute(c,new Fn(o,4,l));return n.setAttribute("gain",a),(c,l)=>{r.fill(0);for(let u=0,f=12;u<t;u++,f+=14)l[e[f]]&&(r[s[u]]=1);let h=0;for(let u=0,f=0;u<t;u++,f+=14){let m=s[u];if(!r[m])continue;let g=c[e[f+12]],p=r[m]===1;if(!(!g&&!p)){r[m]=2;for(let d=0;d<12;d++)o.array[h*12+d]=e[f+d];a.array[h*2]=g*(e[f+13]/65535)**2*64,a.array[h*2+1]=+p,h++}}if(n.instanceCount=h,h)for(let u of[o,a])u.clearUpdateRanges(),u.addUpdateRange(0,h*(u.stride??u.itemSize)),u.needsUpdate=!0;return h}}function mr(n){let e=new pA(n);return e.flipY=!1,e.generateMipmaps=!1,e.minFilter=e.magFilter=dA,e.needsUpdate=!0,e}var Vn=(n,e=()=>new C)=>Array.from({length:n},e),sf=new ht(-1,1,1,-1,0,2),ma=class{constructor(e,A,t,i,s,r={}){this.renderer=e,this.probeSize=r.probeSize??256,this.fast=!!r.fast;let o=r.flatScale??1;this.fragmentHead=P_(this.probeSize,this.fast);let a=new DataView(A).getUint32(t,!0),c=this.head=JSON.parse(new TextDecoder().decode(new Uint8Array(A,t+4,a))),l=t+4+a,h=(T,N)=>{let F=new T(A,l,N);return l+=F.byteLength+3&-4,F},u=h(Uint16Array,c.flatRows*14).slice(),f=h(Uint16Array,c.cornerRows*7),m=h(Uint8Array,c.plan.w*c.plan.h).slice();this.records=new Map;for(let T=0;T<c.pieces;T++){let[N,F,V,K,W,q,z,ee]=h(Uint32Array,8),ae=h(ee?Uint32Array:Uint16Array,z);this.records.set(N*65536+F,{count:V,base:K,sample:ae,uv:h(Uint16Array,2*(V+W)),source:h(Uint32Array,W),moves:h(Uint32Array,2*q)})}this.plan=m;let g=new mn(m,c.plan.w,c.plan.h,kn);g.needsUpdate=!0;let p=Math.max(1,Math.round(c.width*o)),d=Math.max(1,Math.round(c.flatHeight*o)),M=(T,N,F)=>new CA(T,N,{type:VA,format:FA,minFilter:F,magFilter:F,depthBuffer:!1,generateMipmaps:!1});this.flat=M(p,d,rA),this.corner=M(c.width,c.cornerHeight,dA),this.weights=new Float32Array(c.channels.length),this.changed=new Uint8Array(c.channels.length),this.initial=!0;let w=i.isTexture?i:mr(i),v=s.isTexture?s:mr(s);this.jobs=[this.job(this.flat,w,B_,u,new we(c.width,c.flatHeight),new we(p/c.width,d/c.flatHeight)),this.job(this.corner,v,N_,this.widen(f),new we(c.width,c.cornerHeight),new we(1,1))];let R=T=>T===13?3:T===Gn?1:T;this.lamps=c.lamps.filter(T=>!T.to||T.group===Gn).sort((T,N)=>R(T.group)-R(N.group));let E=Vn(MA,()=>new we);for(let T=0;T<MA;T++){let N=T===21?10:R(T),F=this.lamps.findIndex(V=>R(V.group)===N);F>=0&&E[T].set(F,F+this.lamps.filter(V=>R(V.group)===N).length)}let P=T=>new C(T[0],T[2],-T[1]),I=T=>T.to?T.at.map((N,F)=>(N+T.to[F])/2):T.at,S=T=>b_[T]??Gt[T][6]?.[0]??[0,0,1,1],x=Vn(MA);this.uniforms={flatLight:{value:this.flat.texture},cornerLight:{value:this.corner.texture},plan:{value:g},exposure:{value:w_},planAt:{value:new Le(c.plan.x,c.plan.z,1/c.plan.cell,0)},probes:{value:null},probeGain:{value:Vn(MA,()=>new C(1,1,1))},roomMean:{value:x},probeAt:{value:Vn(MA).map((T,N)=>il[N]?P(il[N]):T)},boxLo:{value:Vn(MA).map((T,N)=>T.set(S(N)[0],0,-S(N)[3]))},boxHi:{value:Vn(MA).map((T,N)=>T.set(S(N)[2],T_[N]??c.tall?.[N]??2.65,-S(N)[1]))},border:{value:Vn(MA,()=>new Le(-1)).map((T,N)=>nf[N]?T.set(...nf[N]):T)},lampsOf:{value:E},lampAt:{value:this.lamps.map(T=>{let N=P(I(T));return new Le(N.x,N.y,N.z,T.radius)})},lampTone:{value:this.lamps.map(T=>new Le(0,0,0,T.up??1))},lampAim:{value:this.lamps.map(T=>T.aim?P(T.aim):new C)}},this.spots=(c.spots[0]?.[2]??[]).map(()=>({value:new C})),this.captured=Vn(MA),this.queue=[],this.step=0,this.setupProbes()}widen(e){let A=e.length/7,t=new Uint16Array(A*14);for(let i=0;i<A;i++){let[s,r,o,a,c,l,h]=e.subarray(i*7,i*7+7);t.set([s,r,s+o,r+1,0,0,0,0,a,c,o,1,l,h],i*14)}return t}job(e,A,t,i,s,r){let o=new Ar;o.setAttribute("position",new sA(new Float32Array([0,0,0,1,0,0,0,1,0,1,1,0]),3)),o.setIndex([0,1,2,2,1,3]);let a=F_(o,i,s.x),c=new Qi({glslVersion:as,vertexShader:U_,fragmentShader:t,depthTest:!1,depthWrite:!1,transparent:!0,blending:vo,blendEquation:Yt,blendSrc:yo,blendDst:Vi,uniforms:{store:{value:A},size:{value:s},scale:{value:r}}}),l=new Ke(o,c),h=new kt;return l.frustumCulled=!1,h.add(l),{target:e,scene:h,prepare:a}}attach(e){let A=new Set;e.scene.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial)return;let i=e.parser.associations.get(t),s=this.records.get(i.meshes*65536+i.primitives);if(!s)throw Error("Missing surface lighting for "+t.name);this.geometry(t.geometry,s),A.has(t.material)||(A.add(t.material),this.hook(t.material,null,t.material.name==="window glass"?1:t.material.userData.glass?2:0))}),this.records.clear()}attachBaked(e){let A=new Set;e.scene.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial)return;let i=t.geometry;i.attributes._light_uv&&(i.setAttribute("lightUv",i.attributes._light_uv),i.deleteAttribute("_light_uv")),i.attributes._light_at&&(i.setAttribute("lightAt",i.attributes._light_at),i.deleteAttribute("_light_at")),A.has(t.material)||(A.add(t.material),this.hook(t.material,null,t.material.name==="window glass"?1:t.material.userData.glass?2:0))})}geometry(e,{count:A,base:t,sample:i,uv:s,source:r,moves:o}){if(e.attributes.position.count!==A)throw Error("The light was made for another model");if(r.length){let c=A+r.length,l=new Uint32Array(e.index.array);for(let[h,u]of Object.entries(e.attributes)){let f=u.itemSize,m=new u.array.constructor(c*f);m.set(u.array);for(let g=0;g<r.length;g++)for(let p=0;p<f;p++)m[(A+g)*f+p]=u.array[r[g]*f+p];e.setAttribute(h,new sA(m,f,u.normalized))}for(let h=0;h<o.length;h+=2)l[o[h]]=o[h+1];e.setIndex(new sA(c>65535?l:new Uint16Array(l),1))}e.setAttribute("lightUv",new sA(s.slice(),2,!0));let a=new Float32Array(A+r.length);for(let c=0;c<i.length;c++)a[c]=t+i[c];e.setAttribute("lightAt",new sA(a,1))}hook(e,A,t=0){let i=e.transparent&&e.opacity<.8&&e.roughness<.4&&!t,s=e.userData.extra;(i||t===2)&&(e.premultipliedAlpha=!0);let r=!e.transparent&&e.userData.mark,o=this.fragmentHead;e.onBeforeCompile=a=>{s?.apply(a),Object.assign(a.uniforms,this.uniforms),A&&(a.uniforms.ownLight=A),r&&(a.uniforms.lampMark=r,a.fragmentShader=`uniform float lampMark;
`+a.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a+=lampMark;`));let c=(A?`#define OWN_LIGHT
`:"")+"#define GLASS "+t+`
#define LAMPS `+Math.max(1,this.lamps.length)+`
`;a.vertexShader=a.vertexShader.replace("#include <common>",A?`varying vec2 vLightUv;varying vec3 vCorner;varying vec3 vPlace;
#include <common>`:E_+"#include <common>").replace("#include <begin_vertex>",A?`#include <begin_vertex>
vLightUv=vec2(0.);vCorner=vec3(0.);vPlace=(modelMatrix*vec4(transformed,1.)).xyz;`:R_),a.fragmentShader=a.fragmentShader.replace("#include <envmap_physical_pars_fragment>",c+(A?o.replace("centroid ",""):o)).replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+C_).replace("#include <lights_physical_fragment>",D_).replace("#include <lights_fragment_begin>",I_).replace("#include <lights_fragment_end>",L_),t===2&&(a.fragmentShader=a.fragmentShader.replace("#include <premultiplied_alpha_fragment>","gl_FragColor.a=mix(diffuseColor.a,1.,.06+.94*pow(1.-saturate(abs(dot(normal,geometryViewDir))),5.));")),i&&(a.fragmentShader=a.fragmentShader.replace("#include <transmission_fragment>",`totalSpecular/=max(diffuseColor.a,.02);
#include <transmission_fragment>`))},e.customProgramCacheKey=()=>"house light p"+this.probeSize+(this.fast?" f":"")+(A?" own":"")+" glass"+t+(i?" shiny":"")+(s?" "+s.key:"")+(r?" lamp":""),e.needsUpdate=!0}lampPower(e){return this.head.lamps.reduce((A,t)=>A+(t.group===e?t.power*(.2126*t.color[0]+.7152*t.color[1]+.0722*t.color[2]):0),0)*this.uniforms.exposure.value}update(e,A){let{head:t,uniforms:i,weights:s,changed:r,renderer:o}=this,a=h=>h<0?1:e[h];t.channels.forEach((h,u)=>{let f=h.sign*a(h.group);for(let[m,g]of h.doors)f*=g?A[m].t:1-A[m].t;r[u]=this.initial||s[u]!==Math.fround(f),s[u]=f});let c=o.autoClear;try{o.autoClear=this.initial;for(let{target:h,scene:u,prepare:f}of this.jobs)f(s,r)&&(o.setRenderTarget(h),o.render(u,sf));this.initial=!1}finally{o.autoClear=c,o.setRenderTarget(null)}let l=(h,u)=>{for(let f of u)f.set(0,0,0);for(let[f,m,g]of h){let p=a(f)*(m<0?1:Math.abs(A[m].t-A[m].init));p&&g.forEach((d,M)=>{u[M].x+=p*d[0],u[M].y+=p*d[1],u[M].z+=p*d[2]})}for(let f of u)f.max(O_)};l(t.rooms,i.roomMean.value),l(t.spots,this.spots.map(h=>h.value)),this.lamps.forEach((h,u)=>{let f=h.power*a(h.group),m=i.lampTone.value[u];m.x=h.color[0]*f,m.y=h.color[1]*f,m.z=h.color[2]*f}),this.gains()}gains(){let e=this.uniforms;for(let A=0;A<MA;A++){let t=e.roomMean.value[A],i=this.captured[A];e.probeGain.value[A].set((t.x+1e-4)/(i.x+1e-4),(t.y+1e-4)/(i.y+1e-4),(t.z+1e-4)/(i.z+1e-4)).clampScalar(0,12)}}setupProbes(){let e=this.renderer,A=this.probeSize;this.cube=new Zi(A,{type:VA,generateMipmaps:!1,minFilter:rA,magFilter:rA}),this.eye=new Yi(.04,90,this.cube),this.eye.coordinateSystem=e.coordinateSystem,this.eye.updateCoordinateSystem(),this.blur=new us(e),this.layers=new Us(3*A,4*A,MA,{depthBuffer:!1}),Object.assign(this.layers.texture,{type:VA,format:FA,minFilter:rA,magFilter:rA,generateMipmaps:!1}),e.setRenderTarget(this.cube),e.clear(),e.setRenderTarget(null),this.pm=this.blur.fromCubemap(this.cube.texture);let t=new Qi({glslVersion:as,depthTest:!1,depthWrite:!1,uniforms:{img:{value:this.pm.texture}},vertexShader:"in vec3 position;void main(){gl_Position=vec4(position.xy*2.-1.,0.,1.);}",fragmentShader:"precision highp float;uniform highp sampler2D img;out vec4 c;void main(){c=texelFetch(img,ivec2(gl_FragCoord.xy),0);}"}),i=new Ke(new DA().setAttribute("position",new sA(new Float32Array([0,0,0,2,0,0,0,2,0]),3)),t);i.frustumCulled=!1,this.copy=new kt,this.copy.add(i);for(let s=0;s<MA;s++)e.setRenderTarget(this.layers,s),e.clear();e.setRenderTarget(null),this.uniforms.probes.value=this.layers.texture,this.environment=this.pm.texture}roomAt(e,A){let t=this.head.plan,i=Math.floor((e-t.x)/t.cell),s=Math.floor((A-t.z)/t.cell);return i<0||s<0||i>=t.w||s>=t.h?255:this.plan[s*t.w+i]}stale(e,A=[]){let t=this.uniforms.roomMean.value,i=o=>{let a=t[o],c=this.captured[o];return Math.max(Math.abs(a.x-c.x)/(c.x+.004),Math.abs(a.y-c.y)/(c.y+.004),Math.abs(a.z-c.z)/(c.z+.004))},s=Object.keys(il).map(Number).filter(o=>A.includes(o)||i(o)>.05),r=new C(e.x,e.y,e.z);s.sort((o,a)=>this.uniforms.probeAt.value[o].distanceTo(r)-this.uniforms.probeAt.value[a].distanceTo(r)),this.queue=s,this.step=0}capture(e,A,t){if(!this.queue.length)return!1;let i=this.queue[0],s=this.renderer;return this.eye.position.copy(this.uniforms.probeAt.value[i]),this.eye.updateMatrixWorld(),A(this.eye.position),s.setRenderTarget(this.cube,this.step),s.render(e,this.eye.children[this.step]),s.setRenderTarget(null),t(),++this.step<6?!1:(this.step=0,this.queue.shift(),this.blur.fromCubemap(this.cube.texture,this.pm),s.setRenderTarget(this.layers,i),s.render(this.copy,sf),s.setRenderTarget(null),this.captured[i].copy(this.uniforms.roomMean.value[i]),this.gains(),!0)}},O_=new C;var H_=[[-2.54,-3.95,.02],[-2.54,1.46,2.65],[0,.47,1.83],[.36,.65,2.11],[1.34,-5.12,-.65],[3.04,.65,2.11],[4.54,.65,3.21],[4.79,-5.12,-.65],[6.96,.37,3.21],[8.52,-4.92,-2.39],[8.52,-1.47,-.65],[10.18,1.17,3.07],[13.36,-.99,3.07]],z_=[[-.62,-2.5,-1.12],[-.62,.03,1.71],[-.62,2.61,5.31],[-.62,6.21,6.93],[-.62,6.99,8.49],[-.62,8.55,10.15],[.62,.03,.58],[.62,1.44,3.12],[.62,4,5.14],[.62,6.02,6.93],[2.14,.39,3.01],[3.24,4.57,6.93]];function rf(n,e,A,t,i,s,r,o,a,c){for(let l=0;l<n.length;l++){let h=n[l],u=h[0];if(!(e<u&&i>u||e>u&&s<u))continue;let f=(u-e)/(i-e),m=(u-e)/(s-e),g=Math.max(f,m),p=Math.min(f,m);if(!(A+(r-A)*(r<A?g:p)<=h[1])&&!(A+(o-A)*(o>A?g:p)>=h[2])&&t+(a-t)*g>.01&&t+(c-t)*g<2.61)return!0}return!1}function of(n,e,A){if(!A.intersectsBox(n))return!1;let{min:t,max:i}=n;return!rf(H_,-e.z,e.x,e.y,-i.z,-t.z,t.x,i.x,t.y,i.y)&&!rf(z_,e.x,-e.z,e.y,t.x,i.x,-i.z,-t.z,t.y,i.y)}function af(n,e,A){let t=[],i=new On,s=new Ee,r=new C;n.traverse(a=>{a.visible&&a.isMesh&&a.name.includes("batch_")&&t.push({mesh:a,box:a.geometry.boundingBox.clone().applyMatrix4(a.matrixWorld).expandByScalar(.01)})});let o=!1;return(a,c,l)=>{if(!A()){if(o)for(let u of t)u.mesh.visible=!0;o=!1;return}o=!0,i.setFromProjectionMatrix(s.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)),r.setFromMatrixPosition(l.matrixWorld);let h=a.shadowMap.needsUpdate?e.shadow:null;h&&h.updateMatrices(e);for(let{mesh:u,box:f}of t)u.visible=of(f,r,i)||!!(h&&u.castShadow&&of(f,e.position,h.getFrustum()))}}var k_="varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",sl=n=>new NA({depthTest:!1,depthWrite:!1,vertexShader:k_,fragmentShader:n,uniforms:{img:{value:null},wide:{value:null},px:{value:new we}}}),ga=class{constructor(e=!1){this.mobile=e,this.first=sl(`varying vec2 at;uniform sampler2D img;uniform vec2 px;
   vec3 lamp(vec2 p){vec4 c=texture2D(img,p);return min(c.rgb,vec3(6.))*max(c.a-3.,0.);}
   void main(){gl_FragColor=vec4(.25*(lamp(at+px*vec2(-1.,-1.))+lamp(at+px*vec2(1.,-1.))+lamp(at+px*vec2(-1.,1.))+lamp(at+px*vec2(1.,1.))),1.);}`),this.down=sl(`varying vec2 at;uniform sampler2D img;uniform vec2 px;
   void main(){vec3 c=4.*texture2D(img,at).rgb;
    for(int i=0;i<4;i++)c+=texture2D(img,at+px*vec2(i<2?-1.:1.,i%2==0?-1.:1.)).rgb;
    gl_FragColor=vec4(c/8.,1.);}`),this.up=sl(`varying vec2 at;uniform sampler2D img,wide;uniform vec2 px;
   void main(){vec3 c=vec3(0.);
    for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)c+=texture2D(wide,at+px*vec2(x,y)).rgb*float((2-abs(x))*(2-abs(y)));
    gl_FragColor=vec4(texture2D(img,at).rgb+c/16.,1.);}`),this.quad=new Ke(new zA(2,2),this.first),this.quad.frustumCulled=!1,this.scene=new kt,this.scene.add(this.quad),this.eye=new ht(-1,1,1,-1,0,2),this.small=[],this.sum=[]}resize(e,A){for(let i of[...this.small,...this.sum])i.dispose();this.small=[],this.sum=[];let t=(i,s)=>new CA(i,s,{type:VA,format:FA,depthBuffer:!1,generateMipmaps:!1});if(this.mobile){e=Math.max(1,e>>2),A=Math.max(1,A>>2);for(let i=0;i<3&&A>=12;i++)this.small.push(t(e,A)),this.sum.push(t(e,A)),e=Math.max(1,e>>1),A=Math.max(1,A>>1)}else for(;A>20;)e=Math.max(1,e>>1),A=Math.max(1,A>>1),this.small.push(t(e,A)),this.sum.push(t(e,A));this.sum.pop()?.dispose()}get texture(){return(this.sum[0]??this.small[0]).texture}draw(e,A,t,i,s,r=null){this.quad.material=A,A.uniforms.img.value=i,A.uniforms.wide.value=r,A.uniforms.px.value.set(1/s.width,1/s.height),e.setRenderTarget(t),e.render(this.scene,this.eye)}render(e,A){let{small:t,sum:i}=this;this.draw(e,this.first,t[0],A.texture,A);for(let s=1;s<t.length;s++)this.draw(e,this.down,t[s],t[s-1].texture,t[s-1]);for(let s=i.length-1;s>=0;s--){let r=i[s+1]??t[s+1];this.draw(e,this.up,i[s],t[s].texture,r,r.texture)}e.setRenderTarget(null)}};var Wn={about:"Picture finishing measured from the video of the real house: brightness curve over log2(light) from -13 to 6, white balance and colour strength. Used by walk.mjs and the Godot build.",from:-13,to:6,white:[1,1,1],colour:1.15,curve:[0,1e-5,2e-5,5e-5,9e-5,14e-5,21e-5,28e-5,36e-5,46e-5,56e-5,68e-5,8e-4,94e-5,.00108,.00123,.00139,.00157,.00175,.00193,.00213,.00234,.00255,.00277,.003,.00329,.00371,.00422,.00484,.00554,.00631,.00716,.00805,.009,.00998,.01098,.012,.01305,.01414,.01531,.01655,.01787,.0193,.02084,.0225,.0243,.02624,.02834,.03061,.03307,.03587,.03951,.04393,.04902,.05465,.06071,.06725,.07506,.084,.0937,.10383,.11404,.12456,.1356,.14717,.15931,.17204,.18543,.19949,.21415,.22936,.24505,.26117,.27765,.29457,.3124,.33096,.34996,.36917,.38884,.40894,.42928,.44978,.47057,.49161,.5129,.53443,.55615,.578,.60018,.62264,.64496,.66671,.68806,.70893,.72877,.74768,.76582,.78284,.79871,.81387,.8277,.83963,.85059,.86096,.87072,.87983,.8883,.89607,.90315,.90963,.91587,.92186,.92757,.933,.9381,.94286,.94725,.95125,.95484,.958,.96088,.96365,.96632,.96888,.97132,.97365,.97586,.97795,.97992,.98176,.98347,.98505,.9865,.98781,.98898,.99,.99095,.99189,.99281,.99371,.99457,.9954,.99618,.9969,.99757,.99818,.9987,.99915,.99951,.99978,.99994,1]};var cf=[{room:13,label:"Dining area",at:[-.357,-2.6,1.475],face:[0,-1]},{room:3,label:"Living room",at:[-.267,-2.6,1.475],face:[0,-1]},{room:2,label:"Entrance hall",at:[-.3,-2.472,1.24],face:[0,1]},{room:1,label:"Hallway",at:[.558,.3,1.15],face:[-1,0]},{room:1,label:"Hallway",at:[.56,6.246,1.12],face:[-1,0]},{room:15,label:"Kitchen",at:[-.697,.55,1.18],face:[-1,0]},{room:16,label:"Enclosed balcony",at:[-4.04,-2.2,1.18],face:[-1,0]},{room:4,label:"Computer room",at:[-.687,2.868,1.153],face:[-1,0]},{room:5,label:"Mint room",at:[-.695,5.093,1.08],face:[-1,0]},{room:0,label:"Three-bed room",at:[-.558,7.55,1.16],face:[1,0]},{room:8,label:"Washroom",at:[.688,1.62,1.16],face:[1,0]},{room:12,label:"Small WC",at:[.688,2.18,1.16],face:[1,0]},{room:12,label:"Small WC",at:[.558,2.774,1.12],face:[-1,0]},{room:7,label:"Utility room",at:[1.05,3.1,1.18],face:[0,1]},{room:7,label:"Utility room",at:[.56,4.35,1.15],face:[-1,0]},{room:6,label:"Pink bathroom",at:[.68,4.82,1.16],face:[1,0]},{room:6,label:"Pink bathroom",at:[.56,4.72,1.14],face:[-1,0]},{room:9,label:"Drying area",at:[-.68,8.95,1.16],face:[-1,0]},{room:10,label:"Terrace",at:[-.82,10.045,1.44],face:[0,1]},{room:11,label:"Storage",at:[-1.74,16.45,1.18],face:[1,0]}];function _a(n,e=!1){let A=n[0].index!==null,t=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,a=new DA,c=0;for(let l=0;l<n.length;++l){let h=n[l],u=0;if(A!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!t.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),u++}if(u!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(e){let f;if(A)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,f,l),c+=f}}if(A){let l=0,h=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+l);l+=n[u].attributes.position.count}a.setIndex(h)}for(let l in s){let h=lf(s[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;a.setAttribute(l,h)}for(let l in r){let h=r[l][0].length;if(h===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[l]=[];for(let u=0;u<h;++u){let f=[];for(let g=0;g<r[l].length;++g)f.push(r[l][g][u]);let m=lf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;a.morphAttributes[l].push(m)}}return a}function lf(n){let e,A,t,i=-1,s=0;for(let c=0;c<n.length;++c){let l=n[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(A===void 0&&(A=l.itemSize),A!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=l.normalized),t!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*A}let r=new e(s),o=new sA(r,A,t),a=0;for(let c=0;c<n.length;++c){let l=n[c];if(l.isInterleavedBufferAttribute){let h=a/A;for(let u=0,f=l.count;u<f;u++)for(let m=0;m<A;m++){let g=l.getComponent(u,m);o.setComponent(u+h,m,g)}}else r.set(l.array,a);a+=l.count*A}return i!==void 0&&(o.gpuType=i),o}function rl(n,e){if(e===Dc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===os||e===hr){let A=n.getIndex();if(A===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),A=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let t=A.count-2,i=[];if(e===os)for(let r=1;r<=t;r++)i.push(A.getX(0)),i.push(A.getX(r)),i.push(A.getX(r+1));else for(let r=0;r<t;r++)r%2===0?(i.push(A.getX(r)),i.push(A.getX(r+1)),i.push(A.getX(r+2))):(i.push(A.getX(r+2)),i.push(A.getX(r+1)),i.push(A.getX(r)));i.length/3!==t&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var wn=class n extends Ke{constructor(e,A={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new yA;let t=this,i=A.color!==void 0?new ye(A.color):new ye(8355711),s=A.textureWidth||512,r=A.textureHeight||512,o=A.clipBias||0,a=A.shader||n.ReflectorShader,c=A.multisample!==void 0?A.multisample:4,l=new yt,h=new C,u=new C,f=new C,m=new Ee,g=new C(0,0,-1),p=new Le,d=new C,M=new C,w=new Le,v=new Ee,R=this.camera,E=new CA(s,r,{samples:c,type:VA}),P=new NA({name:a.name!==void 0?a.name:"unspecified",uniforms:ca.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});P.uniforms.tDiffuse.value=E.texture,P.uniforms.color.value=i,P.uniforms.textureMatrix.value=v,this.material=P,this.onBeforeRender=function(I,S,x){if(u.setFromMatrixPosition(t.matrixWorld),f.setFromMatrixPosition(x.matrixWorld),m.extractRotation(t.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),d.subVectors(u,f),d.dot(h)>0===!0&&this.forceUpdate===!1)return;d.reflect(h).negate(),d.add(u),m.extractRotation(x.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(f),M.subVectors(u,g),M.reflect(h).negate(),M.add(u),R.position.copy(d),R.up.set(0,1,0),R.up.applyMatrix4(m),R.up.reflect(h),R.lookAt(M),R.far=x.far,R.updateMatrixWorld(),R.projectionMatrix.copy(x.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(R.projectionMatrix),v.multiply(R.matrixWorldInverse),v.multiply(t.matrixWorld),l.setFromNormalAndCoplanarPoint(h,u),l.applyMatrix4(R.matrixWorldInverse),p.set(l.normal.x,l.normal.y,l.normal.z,l.constant);let N=R.projectionMatrix;w.x=(Math.sign(p.x)+N.elements[8])/N.elements[0],w.y=(Math.sign(p.y)+N.elements[9])/N.elements[5],w.z=-1,w.w=(1+N.elements[10])/N.elements[14],p.multiplyScalar(2/p.dot(w)),N.elements[2]=p.x,N.elements[6]=p.y,N.elements[10]=p.z+1-o,N.elements[14]=p.w,t.visible=!1;let F=I.getRenderTarget(),V=I.xr.enabled,K=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(E),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(S,R),I.xr.enabled=V,I.shadowMap.autoUpdate=K,I.setRenderTarget(F);let W=x.viewport;W!==void 0&&I.state.viewport(W),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),t.material.dispose()}}};wn.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var xa=class extends jt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(A){return new fl(A)}),this.register(function(A){return new dl(A)}),this.register(function(A){return new Sl(A)}),this.register(function(A){return new wl(A)}),this.register(function(A){return new bl(A)}),this.register(function(A){return new ml(A)}),this.register(function(A){return new gl(A)}),this.register(function(A){return new _l(A)}),this.register(function(A){return new xl(A)}),this.register(function(A){return new ul(A)}),this.register(function(A){return new vl(A)}),this.register(function(A){return new pl(A)}),this.register(function(A){return new Ml(A)}),this.register(function(A){return new yl(A)}),this.register(function(A){return new ll(A)}),this.register(function(A){return new Tl(A)}),this.register(function(A){return new El(A)})}load(e,A,t,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=vn.extractUrlBase(e);r=vn.resolveURL(c,this.path)}else r=vn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},a=new es(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{s.parse(c,r,function(l){A(l),s.manager.itemEnd(e)},o)}catch(l){o(l)}},t,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,A,t,i){let s,r={},o={},a=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===pf){try{r[ke.KHR_BINARY_GLTF]=new Rl(e)}catch(h){i&&i(h);return}s=JSON.parse(r[ke.KHR_BINARY_GLTF].content)}else s=JSON.parse(a.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Bl(s,{path:A||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let h=this.pluginCallbacks[l](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let l=0;l<s.extensionsUsed.length;++l){let h=s.extensionsUsed[l],u=s.extensionsRequired||[];switch(h){case ke.KHR_MATERIALS_UNLIT:r[h]=new hl;break;case ke.KHR_DRACO_MESH_COMPRESSION:r[h]=new Pl(s,this.dracoLoader);break;case ke.KHR_TEXTURE_TRANSFORM:r[h]=new Cl;break;case ke.KHR_MESH_QUANTIZATION:r[h]=new Dl;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(t,i)}parseAsync(e,A){let t=this;return new Promise(function(i,s){t.parse(e,A,i,s)})}};function W_(){let n={};return{get:function(e){return n[e]},add:function(e,A){n[e]=A},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ll=class{constructor(e){this.parser=e,this.name=ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,A=this.parser.json.nodes||[];for(let t=0,i=A.length;t<i;t++){let s=A[t];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let A=this.parser,t="light:"+e,i=A.cache.get(t);if(i)return i;let s=A.json,a=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,l=new ye(16777215);a.color!==void 0&&l.setRGB(a.color[0],a.color[1],a.color[2],HA);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new er(l),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Qs(l),c.distance=h;break;case"spot":c=new fi(l),c.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),bn(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=A.createUniqueName(a.name||"light_"+e),i=Promise.resolve(c),A.cache.add(t,i),i}getDependency(e,A){if(e==="light")return this._loadLight(A)}createNodeAttachment(e){let A=this,t=this.parser,s=t.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(a){return t._getNodeRef(A.cache,o,a)})}},hl=class{constructor(){this.name=ke.KHR_MATERIALS_UNLIT}getMaterialType(){return nt}extendParams(e,A,t){let i=[];e.color=new ye(1,1,1),e.opacity=1;let s=A.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],HA),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(t.assignTexture(e,"map",s.baseColorTexture,vA))}return Promise.all(i)}},ul=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(A.emissiveIntensity=s),Promise.resolve()}},fl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:qA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(A.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(t.assignTexture(A,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(A.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(t.assignTexture(A,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(t.assignTexture(A,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let o=r.clearcoatNormalTexture.scale;A.clearcoatNormalScale=new we(o,o)}return Promise.all(s)}},dl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:qA}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return A.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},pl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:qA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(A.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(t.assignTexture(A,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(A.iridescenceIOR=r.iridescenceIor),A.iridescenceThicknessRange===void 0&&(A.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(A.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(A.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(t.assignTexture(A,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}},ml=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:qA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];A.sheenColor=new ye(0,0,0),A.sheenRoughness=0,A.sheen=1;let r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){let o=r.sheenColorFactor;A.sheenColor.setRGB(o[0],o[1],o[2],HA)}return r.sheenRoughnessFactor!==void 0&&(A.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(t.assignTexture(A,"sheenColorMap",r.sheenColorTexture,vA)),r.sheenRoughnessTexture!==void 0&&s.push(t.assignTexture(A,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}},gl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:qA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(A.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(t.assignTexture(A,"transmissionMap",r.transmissionTexture)),Promise.all(s)}},_l=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:qA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];A.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(t.assignTexture(A,"thicknessMap",r.thicknessTexture)),A.attenuationDistance=r.attenuationDistance||1/0;let o=r.attenuationColor||[1,1,1];return A.attenuationColor=new ye().setRGB(o[0],o[1],o[2],HA),Promise.all(s)}},xl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:qA}extendMaterialParams(e,A){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return A.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},vl=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:qA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];A.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(t.assignTexture(A,"specularIntensityMap",r.specularTexture));let o=r.specularColorFactor||[1,1,1];return A.specularColor=new ye().setRGB(o[0],o[1],o[2],HA),r.specularColorTexture!==void 0&&s.push(t.assignTexture(A,"specularColorMap",r.specularColorTexture,vA)),Promise.all(s)}},yl=class{constructor(e){this.parser=e,this.name=ke.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:qA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return A.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(t.assignTexture(A,"bumpMap",r.bumpTexture)),Promise.all(s)}},Ml=class{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:qA}extendMaterialParams(e,A){let t=this.parser,i=t.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(A.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(A.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(t.assignTexture(A,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}},Sl=class{constructor(e){this.parser=e,this.name=ke.KHR_TEXTURE_BASISU}loadTexture(e){let A=this.parser,t=A.json,i=t.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=A.options.ktx2Loader;if(!r){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return A.loadTextureImage(e,s.source,r)}},wl=class{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_WEBP}loadTexture(e){let A=this.name,t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[A])return null;let r=s.extensions[A],o=i.images[r.source],a=t.textureLoader;if(o.uri){let c=t.options.manager.getHandler(o.uri);c!==null&&(a=c)}return t.loadTextureImage(e,r.source,a)}},bl=class{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_AVIF}loadTexture(e){let A=this.name,t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[A])return null;let r=s.extensions[A],o=i.images[r.source],a=t.textureLoader;if(o.uri){let c=t.options.manager.getHandler(o.uri);c!==null&&(a=c)}return t.loadTextureImage(e,r.source,a)}},Tl=class{constructor(e){this.name=ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let A=this.parser.json,t=A.bufferViews[e];if(t.extensions&&t.extensions[this.name]){let i=t.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(A.extensionsRequired&&A.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let a=i.byteOffset||0,c=i.byteLength||0,l=i.count,h=i.byteStride,u=new Uint8Array(o,a,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(l,h,u,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(l*h);return r.decodeGltfBuffer(new Uint8Array(f),l,h,u,i.mode,i.filter),f})})}else return null}},El=class{constructor(e){this.name=ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let A=this.parser.json,t=A.nodes[e];if(!t.extensions||!t.extensions[this.name]||t.mesh===void 0)return null;let i=A.meshes[t.mesh];for(let c of i.primitives)if(c.mode!==Rt.TRIANGLES&&c.mode!==Rt.TRIANGLE_STRIP&&c.mode!==Rt.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=t.extensions[this.name].attributes,o=[],a={};for(let c in r)o.push(this.parser.getDependency("accessor",r[c]).then(l=>(a[c]=l,a[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let l=c.pop(),h=l.isGroup?l.children:[l],u=c[0].count,f=[];for(let m of h){let g=new Ee,p=new C,d=new wt,M=new C(1,1,1),w=new Gs(m.geometry,m.material,u);for(let v=0;v<u;v++)a.TRANSLATION&&p.fromBufferAttribute(a.TRANSLATION,v),a.ROTATION&&d.fromBufferAttribute(a.ROTATION,v),a.SCALE&&M.fromBufferAttribute(a.SCALE,v),w.setMatrixAt(v,g.compose(p,d,M));for(let v in a)if(v==="_COLOR_0"){let R=a[v];w.instanceColor=new Zt(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,a[v]);hA.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),f.push(w)}return l.isGroup?(l.clear(),l.add(...f),l):f[0]}))}},pf="glTF",gr=12,hf={JSON:1313821514,BIN:5130562},Rl=class{constructor(e){this.name=ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let A=new DataView(e,0,gr),t=new TextDecoder;if(this.header={magic:t.decode(new Uint8Array(e.slice(0,4))),version:A.getUint32(4,!0),length:A.getUint32(8,!0)},this.header.magic!==pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-gr,s=new DataView(e,gr),r=0;for(;r<i;){let o=s.getUint32(r,!0);r+=4;let a=s.getUint32(r,!0);if(r+=4,a===hf.JSON){let c=new Uint8Array(e,gr+r,o);this.content=t.decode(c)}else if(a===hf.BIN){let c=gr+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pl=class{constructor(e,A){if(!A)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=A,this.dracoLoader.preload()}decodePrimitive(e,A){let t=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},a={},c={};for(let l in r){let h=Ll[l]||l.toLowerCase();o[h]=r[l]}for(let l in e.attributes){let h=Ll[l]||l.toLowerCase();if(r[l]!==void 0){let u=t.accessors[e.attributes[l]],f=ds[u.componentType];c[h]=f.name,a[h]=u.normalized===!0}}return A.getDependency("bufferView",s).then(function(l){return new Promise(function(h,u){i.decodeDracoFile(l,function(f){for(let m in f.attributes){let g=f.attributes[m],p=a[m];p!==void 0&&(g.normalized=p)}h(f)},o,c,HA,u)})})}},Cl=class{constructor(){this.name=ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,A){return(A.texCoord===void 0||A.texCoord===e.channel)&&A.offset===void 0&&A.rotation===void 0&&A.scale===void 0||(e=e.clone(),A.texCoord!==void 0&&(e.channel=A.texCoord),A.offset!==void 0&&e.offset.fromArray(A.offset),A.rotation!==void 0&&(e.rotation=A.rotation),A.scale!==void 0&&e.repeat.fromArray(A.scale),e.needsUpdate=!0),e}},Dl=class{constructor(){this.name=ke.KHR_MESH_QUANTIZATION}},va=class extends gn{constructor(e,A,t,i){super(e,A,t,i)}copySampleValue_(e){let A=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)A[r]=t[s+r];return A}interpolate_(e,A,t,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=o*2,c=o*3,l=i-A,h=(t-A)/l,u=h*h,f=u*h,m=e*c,g=m-c,p=-2*f+3*u,d=f-u,M=1-p,w=d-u+h;for(let v=0;v!==o;v++){let R=r[g+v+o],E=r[g+v+a]*l,P=r[m+v+o],I=r[m+v]*l;s[v]=M*R+w*E+p*P+d*I}return s}},X_=new wt,Il=class extends va{interpolate_(e,A,t,i){let s=super.interpolate_(e,A,t,i);return X_.fromArray(s).normalize().toArray(s),s}},Rt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uf={9728:dA,9729:rA,9984:ns,9985:Hn,9986:Mn,9987:rt},ff={33071:Mt,33648:Nn,10497:St},ol={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ll={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},q_={CUBICSPLINE:void 0,LINEAR:oi,STEP:ri},al={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Y_(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new it({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ht})),n.DefaultMaterial}function yi(n,e,A){for(let t in A.extensions)n[t]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[t]=A.extensions[t])}function bn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Z_(n,e,A){let t=!1,i=!1,s=!1;for(let c=0,l=e.length;c<l;c++){let h=e[c];if(h.POSITION!==void 0&&(t=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),t&&i&&s)break}if(!t&&!i&&!s)return Promise.resolve(n);let r=[],o=[],a=[];for(let c=0,l=e.length;c<l;c++){let h=e[c];if(t){let u=h.POSITION!==void 0?A.getDependency("accessor",h.POSITION):n.attributes.position;r.push(u)}if(i){let u=h.NORMAL!==void 0?A.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(u)}if(s){let u=h.COLOR_0!==void 0?A.getDependency("accessor",h.COLOR_0):n.attributes.color;a.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a)]).then(function(c){let l=c[0],h=c[1],u=c[2];return t&&(n.morphAttributes.position=l),i&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function K_(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let A=0,t=e.weights.length;A<t;A++)n.morphTargetInfluences[A]=e.weights[A];if(e.extras&&Array.isArray(e.extras.targetNames)){let A=e.extras.targetNames;if(n.morphTargetInfluences.length===A.length){n.morphTargetDictionary={};for(let t=0,i=A.length;t<i;t++)n.morphTargetDictionary[A[t]]=t}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $_(n){let e,A=n.extensions&&n.extensions[ke.KHR_DRACO_MESH_COMPRESSION];if(A?e="draco:"+A.bufferView+":"+A.indices+":"+cl(A.attributes):e=n.indices+":"+cl(n.attributes)+":"+n.mode,n.targets!==void 0)for(let t=0,i=n.targets.length;t<i;t++)e+=":"+cl(n.targets[t]);return e}function cl(n){let e="",A=Object.keys(n).sort();for(let t=0,i=A.length;t<i;t++)e+=A[t]+":"+n[A[t]]+";";return e}function Ul(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function J_(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var j_=new Ee,Bl=class{constructor(e={},A={}){this.json=e,this.extensions={},this.plugins={},this.options=A,this.cache=new W_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let t=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){let o=navigator.userAgent;t=/^((?!chrome|android).)*safari/i.test(o)===!0;let a=o.match(/Version\/(\d+)/);i=t&&a?parseInt(a[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||t&&i<17||s&&r<98?this.textureLoader=new Js(this.options.manager):this.textureLoader=new tr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new es(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,A){let t=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([t.getDependencies("scene"),t.getDependencies("animation"),t.getDependencies("camera")])}).then(function(r){let o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:t,userData:{}};return yi(s,o,i),bn(o,i),Promise.all(t._invokeAll(function(a){return a.afterRoot&&a.afterRoot(o)})).then(function(){for(let a of o.scenes)a.updateMatrixWorld();e(o)})}).catch(A)}_markDefs(){let e=this.json.nodes||[],A=this.json.skins||[],t=this.json.meshes||[];for(let i=0,s=A.length;i<s;i++){let r=A[i].joints;for(let o=0,a=r.length;o<a;o++)e[r[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(t[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,A){A!==void 0&&(e.refs[A]===void 0&&(e.refs[A]=e.uses[A]=0),e.refs[A]++)}_getNodeRef(e,A,t){if(e.refs[A]<=1)return t;let i=t.clone(),s=(r,o)=>{let a=this.associations.get(r);a!=null&&this.associations.set(o,a);for(let[c,l]of r.children.entries())s(l,o.children[c])};return s(t,i),i.name+="_instance_"+e.uses[A]++,i}_invokeOne(e){let A=Object.values(this.plugins);A.push(this);for(let t=0;t<A.length;t++){let i=e(A[t]);if(i)return i}return null}_invokeAll(e){let A=Object.values(this.plugins);A.unshift(this);let t=[];for(let i=0;i<A.length;i++){let s=e(A[i]);s&&t.push(s)}return t}getDependency(e,A){let t=e+":"+A,i=this.cache.get(t);if(!i){switch(e){case"scene":i=this.loadScene(A);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(A)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(A)});break;case"accessor":i=this.loadAccessor(A);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(A)});break;case"buffer":i=this.loadBuffer(A);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(A)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(A)});break;case"skin":i=this.loadSkin(A);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(A)});break;case"camera":i=this.loadCamera(A);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,A)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(t,i)}return i}getDependencies(e){let A=this.cache.get(e);if(!A){let t=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];A=Promise.all(i.map(function(s,r){return t.getDependency(e,r)})),this.cache.add(e,A)}return A}loadBuffer(e){let A=this.json.buffers[e],t=this.fileLoader;if(A.type&&A.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+A.type+" buffer type is not supported.");if(A.uri===void 0&&e===0)return Promise.resolve(this.extensions[ke.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){t.load(vn.resolveURL(A.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+A.uri+'".'))})})}loadBufferView(e){let A=this.json.bufferViews[e];return this.getDependency("buffer",A.buffer).then(function(t){let i=A.byteLength||0,s=A.byteOffset||0;return t.slice(s,s+i)})}loadAccessor(e){let A=this,t=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=ol[i.type],o=ds[i.componentType],a=i.normalized===!0,c=new o(i.count*r);return Promise.resolve(new sA(c,r,a))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],a=ol[i.type],c=ds[i.componentType],l=c.BYTES_PER_ELEMENT,h=l*a,u=i.byteOffset||0,f=i.bufferView!==void 0?t.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,g,p;if(f&&f!==h){let d=Math.floor(u/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,w=A.cache.get(M);w||(g=new c(o,d*f,i.count*f/l),w=new li(g,f/l),A.cache.add(M,w)),p=new Fn(w,a,u%f/l,m)}else o===null?g=new c(i.count*a):g=new c(o,u,i.count*a),p=new sA(g,a,m);if(i.sparse!==void 0){let d=ol.SCALAR,M=ds[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,R=new M(r[1],w,i.sparse.count*d),E=new c(r[2],v,i.sparse.count*a);o!==null&&(p=new sA(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let P=0,I=R.length;P<I;P++){let S=R[P];if(p.setX(S,E[P*a]),a>=2&&p.setY(S,E[P*a+1]),a>=3&&p.setZ(S,E[P*a+2]),a>=4&&p.setW(S,E[P*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let A=this.json,t=this.options,s=A.textures[e].source,r=A.images[s],o=this.textureLoader;if(r.uri){let a=t.manager.getHandler(r.uri);a!==null&&(o=a)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,A,t){let i=this,s=this.json,r=s.textures[e],o=s.images[A],a=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(A,t).then(function(l){l.flipY=!1,l.name=r.name||o.name||"",l.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(l.name=o.uri);let u=(s.samplers||{})[r.sampler]||{};return l.magFilter=uf[u.magFilter]||rA,l.minFilter=uf[u.minFilter]||rt,l.wrapS=ff[u.wrapS]||St,l.wrapT=ff[u.wrapT]||St,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==dA&&l.minFilter!==rA,i.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,A){let t=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let r=i.images[e],o=self.URL||self.webkitURL,a=r.uri||"",c=!1;if(r.bufferView!==void 0)a=t.getDependency("bufferView",r.bufferView).then(function(h){c=!0;let u=new Blob([h],{type:r.mimeType});return a=o.createObjectURL(u),a});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let l=Promise.resolve(a).then(function(h){return new Promise(function(u,f){let m=u;A.isImageBitmapLoader===!0&&(m=function(g){let p=new pA(g);p.needsUpdate=!0,u(p)}),A.load(vn.resolveURL(h,s.path),m,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(a),bn(h,r),h.userData.mimeType=r.mimeType||J_(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),h});return this.sourceCache[e]=l,l}assignTexture(e,A,t,i){let s=this;return this.getDependency("texture",t.index).then(function(r){if(!r)return null;if(t.texCoord!==void 0&&t.texCoord>0&&(r=r.clone(),r.channel=t.texCoord),s.extensions[ke.KHR_TEXTURE_TRANSFORM]){let o=t.extensions!==void 0?t.extensions[ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let a=s.associations.get(r);r=s.extensions[ke.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,a)}}return i!==void 0&&(r.colorSpace=i),e[A]=r,r})}assignFinalMaterial(e){let A=e.geometry,t=e.material,i=A.attributes.tangent===void 0,s=A.attributes.color!==void 0,r=A.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+t.uuid,a=this.cache.get(o);a||(a=new ji,tt.prototype.copy.call(a,t),a.color.copy(t.color),a.map=t.map,a.sizeAttenuation=!1,this.cache.add(o,a)),t=a}else if(e.isLine){let o="LineBasicMaterial:"+t.uuid,a=this.cache.get(o);a||(a=new Ji,tt.prototype.copy.call(a,t),a.color.copy(t.color),a.map=t.map,this.cache.add(o,a)),t=a}if(i||s||r){let o="ClonedMaterial:"+t.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let a=this.cache.get(o);a||(a=t.clone(),s&&(a.vertexColors=!0),r&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(o,a),this.associations.set(a,this.associations.get(t))),t=a}e.material=t}getMaterialType(){return it}loadMaterial(e){let A=this,t=this.json,i=this.extensions,s=t.materials[e],r,o={},a=s.extensions||{},c=[];if(a[ke.KHR_MATERIALS_UNLIT]){let h=i[ke.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(o,s,A))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],HA),o.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(A.assignTexture(o,"map",h.baseColorTexture,vA)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(A.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(A.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=RA);let l=s.alphaMode||al.OPAQUE;if(l===al.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===al.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==nt&&(c.push(A.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new we(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==nt&&(c.push(A.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==nt){let h=s.emissiveFactor;o.emissive=new ye().setRGB(h[0],h[1],h[2],HA)}return s.emissiveTexture!==void 0&&r!==nt&&c.push(A.assignTexture(o,"emissiveMap",s.emissiveTexture,vA)),Promise.all(c).then(function(){let h=new r(o);return s.name&&(h.name=s.name),bn(h,s),A.associations.set(h,{materials:e}),s.extensions&&yi(i,h,s),h})}createUniqueName(e){let A=aA.sanitizeNodeName(e||"");return A in this.nodeNamesUsed?A+"_"+ ++this.nodeNamesUsed[A]:(this.nodeNamesUsed[A]=0,A)}loadGeometries(e){let A=this,t=this.extensions,i=this.primitiveCache;function s(o){return t[ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,A).then(function(a){return df(a,o,A)})}let r=[];for(let o=0,a=e.length;o<a;o++){let c=e[o],l=$_(c),h=i[l];if(h)r.push(h.promise);else{let u;c.extensions&&c.extensions[ke.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=df(new DA,c,A),i[l]={primitive:c,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){let A=this,t=this.json,i=this.extensions,s=t.meshes[e],r=s.primitives,o=[];for(let a=0,c=r.length;a<c;a++){let l=r[a].material===void 0?Y_(this.cache):this.getDependency("material",r[a].material);o.push(l)}return o.push(A.loadGeometries(r)),Promise.all(o).then(function(a){let c=a.slice(0,a.length-1),l=a[a.length-1],h=[];for(let f=0,m=l.length;f<m;f++){let g=l[f],p=r[f],d,M=c[f];if(p.mode===Rt.TRIANGLES||p.mode===Rt.TRIANGLE_STRIP||p.mode===Rt.TRIANGLE_FAN||p.mode===void 0)d=s.isSkinnedMesh===!0?new ks(g,M):new Ke(g,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),p.mode===Rt.TRIANGLE_STRIP?d.geometry=rl(d.geometry,hr):p.mode===Rt.TRIANGLE_FAN&&(d.geometry=rl(d.geometry,os));else if(p.mode===Rt.LINES)d=new Ws(g,M);else if(p.mode===Rt.LINE_STRIP)d=new hi(g,M);else if(p.mode===Rt.LINE_LOOP)d=new Xs(g,M);else if(p.mode===Rt.POINTS)d=new qs(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&K_(d,s),d.name=A.createUniqueName(s.name||"mesh_"+e),bn(d,s),p.extensions&&yi(i,d,p),A.assignFinalMaterial(d),h.push(d)}for(let f=0,m=h.length;f<m;f++)A.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&yi(i,h[0],s),h[0];let u=new et;s.extensions&&yi(i,u,s),A.associations.set(u,{meshes:e});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}loadCamera(e){let A,t=this.json.cameras[e],i=t[t.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return t.type==="perspective"?A=new yA(ur.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):t.type==="orthographic"&&(A=new ht(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),t.name&&(A.name=this.createUniqueName(t.name)),bn(A,t),Promise.resolve(A)}loadSkin(e){let A=this.json.skins[e],t=[];for(let i=0,s=A.joints.length;i<s;i++)t.push(this._loadNodeShallow(A.joints[i]));return A.inverseBindMatrices!==void 0?t.push(this.getDependency("accessor",A.inverseBindMatrices)):t.push(null),Promise.all(t).then(function(i){let s=i.pop(),r=i,o=[],a=[];for(let c=0,l=r.length;c<l;c++){let h=r[c];if(h){o.push(h);let u=new Ee;s!==null&&u.fromArray(s.array,c*16),a.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',A.joints[c])}return new Vs(o,a)})}loadAnimation(e){let A=this.json,t=this,i=A.animations[e],s=i.name?i.name:"animation_"+e,r=[],o=[],a=[],c=[],l=[];for(let h=0,u=i.channels.length;h<u;h++){let f=i.channels[h],m=i.samplers[f.sampler],g=f.target,p=g.node,d=i.parameters!==void 0?i.parameters[m.input]:m.input,M=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(r.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",d)),a.push(this.getDependency("accessor",M)),c.push(m),l.push(g))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l)]).then(function(h){let u=h[0],f=h[1],m=h[2],g=h[3],p=h[4],d=[];for(let M=0,w=u.length;M<w;M++){let v=u[M],R=f[M],E=m[M],P=g[M],I=p[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let S=t._createAnimationTracks(v,R,E,P,I);if(S)for(let x=0;x<S.length;x++)d.push(S[x])}return new $s(s,void 0,d)})}createNodeMesh(e){let A=this.json,t=this,i=A.nodes[e];return i.mesh===void 0?null:t.getDependency("mesh",i.mesh).then(function(s){let r=t._getNodeRef(t.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let a=0,c=i.weights.length;a<c;a++)o.morphTargetInfluences[a]=i.weights[a]}),r})}loadNode(e){let A=this.json,t=this,i=A.nodes[e],s=t._loadNodeShallow(e),r=[],o=i.children||[];for(let c=0,l=o.length;c<l;c++)r.push(t.getDependency("node",o[c]));let a=i.skin===void 0?Promise.resolve(null):t.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),a]).then(function(c){let l=c[0],h=c[1],u=c[2];u!==null&&l.traverse(function(f){f.isSkinnedMesh&&f.bind(u,j_)});for(let f=0,m=h.length;f<m;f++)l.add(h[f]);return l})}_loadNodeShallow(e){let A=this.json,t=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=A.nodes[e],r=s.name?i.createUniqueName(s.name):"",o=[],a=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&o.push(a),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let l;if(s.isBone===!0?l=new $i:c.length>1?l=new et:c.length===1?l=c[0]:l=new hA,l!==c[0])for(let h=0,u=c.length;h<u;h++)l.add(c[h]);if(s.name&&(l.userData.name=s.name,l.name=r),bn(l,s),s.extensions&&yi(t,l,s),s.matrix!==void 0){let h=new Ee;h.fromArray(s.matrix),l.applyMatrix4(h)}else s.translation!==void 0&&l.position.fromArray(s.translation),s.rotation!==void 0&&l.quaternion.fromArray(s.rotation),s.scale!==void 0&&l.scale.fromArray(s.scale);return i.associations.has(l)||i.associations.set(l,{}),i.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let A=this.extensions,t=this.json.scenes[e],i=this,s=new et;t.name&&(s.name=i.createUniqueName(t.name)),bn(s,t),t.extensions&&yi(A,s,t);let r=t.nodes||[],o=[];for(let a=0,c=r.length;a<c;a++)o.push(i.getDependency("node",r[a]));return Promise.all(o).then(function(a){for(let l=0,h=a.length;l<h;l++)s.add(a[l]);let c=l=>{let h=new Map;for(let[u,f]of i.associations)(u instanceof tt||u instanceof pA)&&h.set(u,f);return l.traverse(u=>{let f=i.associations.get(u);f!=null&&h.set(u,f)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,A,t,i,s){let r=[],o=e.name?e.name:e.uuid,a=[];Xn[s.path]===Xn.weights?e.traverse(function(u){u.morphTargetInfluences&&a.push(u.name?u.name:u.uuid)}):a.push(o);let c;switch(Xn[s.path]){case Xn.weights:c=Kt;break;case Xn.rotation:c=$t;break;case Xn.translation:case Xn.scale:c=Jt;break;default:switch(t.itemSize){case 1:c=Kt;break;case 2:case 3:default:c=Jt;break}break}let l=i.interpolation!==void 0?q_[i.interpolation]:oi,h=this._getArrayFromAccessor(t);for(let u=0,f=a.length;u<f;u++){let m=new c(a[u]+"."+Xn[s.path],A.array,h,l);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let A=e.array;if(e.normalized){let t=Ul(A.constructor),i=new Float32Array(A.length);for(let s=0,r=A.length;s<r;s++)i[s]=A[s]*t;A=i}return A}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(t){let i=this instanceof $t?Il:va;return new i(this.times,this.values,this.getValueSize()/3,t)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Q_(n,e,A){let t=e.attributes,i=new lt;if(t.POSITION!==void 0){let o=A.json.accessors[t.POSITION],a=o.min,c=o.max;if(a!==void 0&&c!==void 0){if(i.set(new C(a[0],a[1],a[2]),new C(c[0],c[1],c[2])),o.normalized){let l=Ul(ds[o.componentType]);i.min.multiplyScalar(l),i.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new C,a=new C;for(let c=0,l=s.length;c<l;c++){let h=s[c];if(h.POSITION!==void 0){let u=A.json.accessors[h.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){let g=Ul(ds[u.componentType]);a.multiplyScalar(g)}o.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}n.boundingBox=i;let r=new At;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,n.boundingSphere=r}function df(n,e,A){let t=e.attributes,i=[];function s(r,o){return A.getDependency("accessor",r).then(function(a){n.setAttribute(o,a)})}for(let r in t){let o=Ll[r]||r.toLowerCase();o in n.attributes||i.push(s(t[r],o))}if(e.indices!==void 0&&!n.index){let r=A.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});i.push(r)}return Ve.workingColorSpace!==HA&&"COLOR_0"in t&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ve.workingColorSpace}" not supported.`),bn(n,e),Q_(n,e,A),Promise.all(i).then(function(){return e.targets!==void 0?Z_(n,e.targets,A):n})}var Oe=n=>document.getElementById(n),UA=Oe("screen"),Zn=Oe("menu"),ex=Oe("places"),Ax=Oe("status"),mf=Oe("bar"),gf=Oe("pct"),Nl=Oe("action"),xr=new Set,bf=[],Tf=[],eA=window.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in window&&navigator.maxTouchPoints>0,pt=eA;pt&&document.body.classList.add("touch");var Pt=()=>new Promise(n=>requestAnimationFrame(()=>setTimeout(n,0))),jA=new kt,bA=new yA(innerWidth>innerHeight?84:96,1,.026,120);bA.rotation.order="YXZ";var Ie={x:0,y:0,yaw:0,pitch:0,height:1.56},nn=ur.clamp,iA,Rn,Kn,$e,dt=-1,Xt=-1,Mi=!1,Yn,mA=!0,Ct=!eA,ya=0,_r=!1,Ef=0,ft=1.56,Hl=!1,zl=0,Sr="",wr=0,gA,ba,$n,bi=!0,Ma=!0,Pa=new Set,_f=!1,ZA=0,xf=0,Wt=innerWidth>innerHeight?84:96,_s=Wt,qn=0,vr=!1,Ti=!1,SA={id:null,cx:0,cy:0,x:0,y:0,max:48},JA=new Map,wi=0,Rf=Gn+1,Dt=new Array(Rf).fill(!0),br=new Float32Array(Rf).fill(1),Tr=!0,vf=new C,yf=new C,vs=new Set,Pf=[[3,2],[3,2],[1,2],[1,8],[8,12],[1,7],[1,6],[1,4],[1,5],[1,0],[5,9],[9,10],[10,11],[15,16],[16,17],[13,18],[5,9]],xs=[],Da=[],Tn=null;function Cf(){try{Tn??=new(window.AudioContext||window.webkitAudioContext)}catch{}}function Df(n){try{if(Tn||Cf(),!Tn)return;Tn.state==="suspended"&&Tn.resume();let e=Tn.currentTime,A=Tn.createOscillator(),t=Tn.createGain();A.type="triangle",A.frequency.setValueAtTime(n?920:640,e),A.frequency.exponentialRampToValueAtTime(n?220:150,e+.028),t.gain.setValueAtTime(.14,e),t.gain.exponentialRampToValueAtTime(1e-4,e+.032),A.connect(t),t.connect(Tn.destination),A.start(e),A.stop(e+.035)}catch{}}var tx=[.03,.034,.04],Mr,If=new kt,nx=new ht(-1,1,1,-1,0,2);function tn(n,e){Ax.textContent=n,mf&&e!=null&&(mf.style.width=Math.round(nn(e,0,1)*100)+"%"),gf&&e!=null&&(gf.textContent=Math.round(nn(e,0,1)*100)+"%")}function Ia(n){Oe("loader").hidden=!1,tn(n,1)}window.addEventListener("error",n=>{Oe("loader").hidden||Ia("Error: "+(n.message||"unexpected script error"))});window.addEventListener("unhandledrejection",n=>{Oe("loader").hidden||Ia("Load error: "+(n.reason?.message||String(n.reason||"unknown")))});function ix(){iA=new fa({canvas:UA,antialias:!1,alpha:!1,powerPreference:eA?"default":"high-performance"}),UA.addEventListener("webglcontextlost",s=>{s.preventDefault(),Ia("Graphics memory ran low on this device. Tap reload to reopen the house.")},!1),iA.shadowMap.enabled=!0,iA.shadowMap.type=xo,iA.shadowMap.autoUpdate=!1,iA.shadowMap.needsUpdate=!1,iA.toneMapping=Vt,iA.outputColorSpace=vA;let n=iA.capabilities.maxTextureSize;n<8192&&console.warn("GPU maxTextureSize is",n,"(< 8192); baked light maps may downscale.");let e=iA.extensions.has("EXT_color_buffer_float"),A=iA.extensions.has("EXT_color_buffer_half_float");e&&iA.extensions.get("EXT_color_buffer_float"),A&&iA.extensions.get("EXT_color_buffer_half_float");let t=e||A;Rn=new CA(1,1,{type:t?VA:ut,depthTexture:new ui(1,1),depthBuffer:!0});let i=new mn(Uint16Array.from(Wn.curve,Ns.toHalfFloat),Wn.curve.length,1,kn,VA);i.minFilter=i.magFilter=rA,i.needsUpdate=!0,Kn=new NA({depthTest:!1,depthWrite:!1,uniforms:{img:{value:Rn.texture},depth:{value:Rn.depthTexture},pixel:{value:new we},projection:{value:new we},hq:{value:1},aa:{value:0},glow:{value:null},glare:{value:new C},curve:{value:i},look:{value:new Le(...Wn.white,Wn.colour)}},defines:{CURVE_FROM:Wn.from.toFixed(1),CURVE_TO:Wn.to.toFixed(1),CURVE_SIZE:Wn.curve.length.toFixed(1)},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`}),Mr=new ga(eA),If.add(new Ke(new zA(2,2),Kn)),kl()}function kl(){let n=window.innerWidth,e=window.innerHeight,t=Math.min(devicePixelRatio,Ct?eA?2:1.2:eA?1.65:.85,(Ct?1920:eA?1400:1250)/Math.max(1,n));Rn.samples=Ct?Math.min(4,iA.capabilities.maxSamples):0,iA.setPixelRatio(t),iA.setSize(n,e,!1),Rn.setSize(UA.width,UA.height),Rn.dispose(),bA.aspect=n/Math.max(1,e),Vl(),Kn.uniforms.pixel.value.set(1/UA.width,1/UA.height),Kn.uniforms.hq.value=Ct?1:0,Kn.uniforms.aa.value=Rn.samples===0?1:0,Mr.resize(UA.width,UA.height),Kn.uniforms.glow.value=Mr.texture,Kn.uniforms.glare.value.fromArray(tx).divideScalar(Mr.small.length),mA=!0}function Vl(){bA.fov=_s,bA.updateProjectionMatrix();let n=2*Math.tan(bA.fov*Math.PI/360);Kn.uniforms.projection.value.set(n*bA.aspect,n),mA=!0}function sx(n){$n=new Ke(new Zs(56,48,24),new nt({map:n,side:kA,depthWrite:!1,fog:!1,toneMapped:!1})),$n.renderOrder=10,$n.frustumCulled=!1,jA.add($n)}function rx(){jA.environment=$e.environment,gA=new fi(16775920,0,15,Math.PI/7.2,.42,1.6),gA.castShadow=!0,gA.shadow.mapSize.set(eA?512:1024,eA?512:1024),gA.shadow.bias=-4e-4,gA.shadow.normalBias=.02,gA.shadow.camera.near=.08,gA.shadow.camera.far=16,ba=new hA,jA.add(gA),jA.add(ba),gA.target=ba}function ox(){!Tr||!gA.intensity&&gA.shadow.map||(vf.set(0,0,-1).applyQuaternion(bA.quaternion),yf.set(1,0,0).applyQuaternion(bA.quaternion),gA.position.copy(bA.position).addScaledVector(yf,.09),gA.position.y-=.08,ba.position.copy(bA.position).addScaledVector(vf,5),iA.shadowMap.needsUpdate=!0,Tr=!1)}function Lf(){$e.update(br,Et);for(let{lit:n,room:e}of Xl){let A=$e.uniforms.roomMean.value[e];n.value=Math.min(1,(A.x+A.y+A.z)*$e.uniforms.exposure.value)}for(let n of xs){let e=br[n.roomId];n.mat.emissiveIntensity=n.baseEmissive*e,n.mark.value=n.glow*e,n.baseColor&&n.mat.color.copy(n.baseColor).multiplyScalar(n.offDim+(1-n.offDim)*e)}}function La(n){for(let{pane:e}of En)e.visible=!1;for(let e of xs)e.point&&(e.mesh.visible=!1);La.flash=gA.intensity,gA.intensity=0,$n&&$n.position.copy(n)}function Uf(){for(let n of xs)n.point&&(n.mesh.visible=!0);gA.intensity=La.flash}var ax={14:4,19:15,20:15,18:17,21:10};function mt(n){return ax[n]??n}function Wl(){Tf.forEach((n,e)=>{if(!n)return;let A=Dt[mt(e)];n.hidden=!vs.has(mt(e)),n.setAttribute("aria-pressed",String(A)),n.textContent=A?"\u{1F4A1}":"\u25CB",n.title=(A?"Turn OFF ":"Turn ON ")+Gt[e][0]+" light"});for(let n of Da){let e=Dt[mt(n.roomId)];n.targetRot=e?.15:-.15;let A=n.bx-Ie.x,t=n.by-Ie.y;(eA||Math.hypot(A,t)>2.45||A*Math.sin(Ie.yaw)+t*Math.cos(Ie.yaw)<=0)&&(n.rocker.rotation.x=n.targetRot),n.ledMat.emissive.setHex(e?16767886:6035470),n.ledMat.emissiveIntensity=e?.95:.35}Er()}function Er(){let n=mt(Xt>=0?Xt:dt>=0?dt:3),e=Oe("m-light"),A=Oe("m-flash"),t=Oe("m-crouch");e&&e.classList.toggle("active",!!Dt[n]&&vs.has(n)),A&&A.classList.toggle("active",!!(gA&&gA.intensity>0)),t&&t.classList.toggle("active",Ti)}function Ca(n,e){let A=mt(n);if(!vs.has(A)){Sr=Gt[n][0]+" has no lamp",wr=performance.now()+1200;return}Dt[A]=e,br[A]=+e,bi=!0,ZA=performance.now(),Wl(),Df(e),Sr=Gt[A][0]+" light  \xB7  "+(e?"ON":"OFF"),wr=ZA+1200}function Fl(n){for(let e of vs)Dt[e]=n,br[e]=+n;br[Gn]=+n,bi=!0,ZA=performance.now(),Df(n),n||(gA.intensity=16),Sr=n?"All room lights  \xB7  ON":"All room lights  \xB7  OFF (Flashlight ON)",wr=ZA+1500,Wl()}function Bf(){gA.intensity=gA.intensity>0?0:16,ZA=performance.now(),Sr="Flashlight  \xB7  "+(gA.intensity>0?"ON":"OFF"),wr=ZA+1200,Er(),mA=!0}var Xl=[];function Nf(n,e){n.uniforms.lit={value:1},n.fragmentShader=`uniform float lit;
`+n.fragmentShader,Xl.push({lit:n.uniforms.lit,room:e})}var En=[];function Si(n,e,A,t,i,s,r,o=0,a=!1){let c=new wn(a?new Ys(i/2,48):new zA(i,s),{textureWidth:eA?512:1024,textureHeight:eA?360:720,color:13291728,clipBias:0,multisample:eA?0:4});c.material.fragmentShader=c.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","blendOverlay( base.rgb, color ), max(1.,.8*base.a)"),c.position.set(e,t,-A),c.rotation.y=r*Math.PI/180,c.rotation.x=o*Math.PI/180,c.visible=!1,En.push({pane:c,room:n}),jA.add(c)}function Ol(n,e,A,t,i,s,r=jA){let o=new wn(e,{textureWidth:512,textureHeight:352,multisample:0});o.position.set(A,i,-t),o.rotation.y=s;let a=o.material;a.transparent=!0,a.depthWrite=!1,o.renderOrder=2,a.vertexShader=`varying vec3 rayToEye;
`+a.vertexShader.replace("#include <logdepthbuf_vertex>",`
   rayToEye=normalize(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
   rayToEye.z=dot(rayToEye,mat3(modelMatrix)*vec3(0.,0.,1.));
   #include <logdepthbuf_vertex>
 `),a.fragmentShader=`varying vec3 rayToEye;
`+a.fragmentShader.replace("vec4( blendOverlay( base.rgb, color ), 1.0 )","vec4(vec3(.008,.012,.014)*lit+.73*base.rgb, .29+.52*pow(1.-clamp(rayToEye.z,0.,1.),3.))"),Nf(a,n),r.add(o),En.push({pane:o,room:n})}var cx=new Set(["3,13","2,15","17,18","10,21","0,21","9,10","10,11","11,21","5,9","15,16","16,17","13,17","13,18","3,18"]);function lx(n,e,A,t){return n>e&&([n,e]=[e,n]),cx.has(n+","+e)?!0:Et.some((i,s)=>{let[r,o]=Pf[s];if(i.t<.01||Math.min(r,o)!==n||Math.max(r,o)!==e)return!1;let[a,c]=pr(i,A,t,0);return Math.hypot(A-a,t-c)<.16})}function hx(n){let e=bA.position;if(!n.points){n.pane.updateWorldMatrix(!0,!1),n.pane.geometry.computeBoundingBox();let{min:t,max:i}=n.pane.geometry.boundingBox;n.points=[0,.17,.33,.5,.67,.83,1].map(s=>new C(t.x+(i.x-t.x)*s,(t.y+i.y)/2,.05))}let A=new C;return n.points.some(t=>{A.copy(t).applyMatrix4(n.pane.matrixWorld);let i=Math.ceil(Math.hypot(A.x-e.x,A.z-e.z)/.05),s=$e.roomAt(e.x,e.z);for(let r=1;r<=i;r++){let o=e.x+(A.x-e.x)*r/i,a=e.z+(A.z-e.z)*r/i,c=$e.roomAt(o,a);if(c===s||c===255||s===255){s=c;continue}if(!lx(s,c,o,-a))return!1;s=c}return!0})}function Ff(){if(_f)return;_f=!0,Si(2,1.408,-.124,1.327,.53,.905,0),Si(6,1.307,6.83,1.536,.624,.809,0),Si(8,2.017,1.11,1.519,.697,.815,-90),Si(0,1.744,10.11,1.18,.35,.776,0),Si(0,1.166,9.814,1.096,.337,.337,0,-6,!0),Si(4,-2.386,1.485,.947,1.304,.368,180),Si(5,-.801,6.9,1.24,1.002,.868,-90);let n=new zA(.394,2.225),e=new wn(_a([n,n.clone().translate(1.353,0,0)]),{textureWidth:eA?512:1024,textureHeight:eA?360:720,color:11383731,multisample:eA?0:4});e.position.set(-2.915,1.171,3.281),jA.add(e),En.push({room:13,pane:e});let A=_a([-1,1].flatMap(r=>[new zA(.038,.857).translate(.428*r,0,0),new zA(.825,.037).translate(0,.411*r,0)])),t=new wn(A,{textureWidth:512,textureHeight:384,color:9606808,multisample:0});t.position.set(2.536,1.961,5.536),t.rotation.y=-Math.PI/2,En.push({room:3,pane:t}),jA.add(t);let i=new wn(new zA(1.437,.807),{textureWidth:512,textureHeight:384,multisample:0});i.material.fragmentShader=i.material.fragmentShader.replace("blendOverlay( base.rgb, color )","vec3(.006,.007,.012)*lit+.053*min(base.rgb,vec3(1.6))"),Nf(i.material,3),i.position.set(2.3924,.953,5.536),i.rotation.y=-Math.PI/2,En.push({room:3,pane:i}),jA.add(i);let s=_a([0,1,2,3].map(r=>{let o=r%2===1?.048:.021;return new zA(.685-.06-o*2,1.35-.061-o*2).translate((1.5-r)*.685,0,0)}));Ol(10,s,-3.42,9.926,1.485,Math.PI),Ol(10,new zA(.628,1.434),-.008,-.404,1.319,-Math.PI/2,Et[12].obj),Ol(21,new zA(.466,.969),-1.33,13.344,1.614,0);for(let{pane:r}of En){r.visible=!1;let o=r.onBeforeRender;r.onBeforeRender=function(...a){let c=En.filter(l=>l.pane.visible&&l.pane!==r);for(let l of c)l.pane.visible=!1;try{o.apply(this,a)}finally{for(let l of c)l.pane.visible=!0}}}if($e)for(let{lit:r,room:o}of Xl){let a=$e.uniforms.roomMean.value[o];r.value=Math.min(1,(a.x+a.y+a.z)*$e.uniforms.exposure.value)}}function ux(){let n=new bt(.082,.082,.0055),e=new bt(.072,.072,.0045),A=new bt(.053,.053,.002),t=new bt(.049,.049,.0055),i=new bt(.012,.0018,.0015);cf.forEach(({room:s,label:r,at:[o,a,c],face:[l,h]},u)=>{let f=new et;f.position.set(o+l*.002,c,-(a+h*.002)),f.rotation.y=Math.atan2(l,-h);let m=new it({color:2368031,roughness:.75,metalness:.02}),g=new it({color:15460061,roughness:.36,metalness:.03}),p=new it({color:15920870,roughness:.3,metalness:.03}),d=new it({color:16184300,roughness:.26,metalness:.03}),M=new Ke(n,g);M.position.z=.0025;let w=new Ke(e,p);w.position.z=.0052;let v=new Ke(A,m);v.position.z=.007;let R=new et;R.position.z=.0082,R.rotation.x=.15;let E=new Ke(t,d),P=new it({color:2630946,emissive:16767886,emissiveIntensity:.95,roughness:.35}),I=new Ke(i,P);I.position.set(0,-.017,.0028),R.add(E,I),f.add(M,w,v,R),jA.add(f);for(let S of[m,g,p,d,P])$e.hook(S,$e.spots[u]);Da.push({roomId:s,label:r,bx:o,by:a,bz:c,nx:l,ny:h,group:f,rocker:R,targetRot:.15,rimMat:p,ledMat:P})})}var ps=null;function Of(){let{x:n,y:e,height:A,yaw:t,pitch:i}=Ie,s=Math.cos(i),r=Math.sin(i),o=Math.sin(t)*s,a=Math.cos(t)*s,c=r,l=null,h=9;for(let g of Da){let p=g.bx-n,d=g.by-e,M=g.bz-A,w=Math.hypot(p,d,M);if(w>2.45||w<.1)continue;let v=(p*o+d*a+M*c)/w,R=w*Math.sqrt(Math.max(0,1-v*v)),E=-(p*g.nx+d*g.ny)/Math.max(.001,Math.hypot(p,d));if(v<(pt?.88:.92)||R>(pt?.24:.18)||E<.08)continue;let P=R+.15*w;P<h&&(h=P,l=g)}if(l)return{type:"switch",sw:l};let u=null,f=3,m=[[9],[2,3,5,6,7,8,9],[0,1,2],[0,1,15],[7],[8,10,16],[6],[5],[3,4],[10,11,16],[11,12],[12],[4],[0,1,15],[],[13],[13,14],[14],[15],[],[],[]];for(let g of m[Xt]||[]){let p=Et[g],d=p.x+.5*p.dx-n,M=p.y+.5*p.dy-e,[w,v]=pr(p,n,e),R=Math.max(.001,Math.hypot(d,M)),E=(d*Math.sin(t)+M*Math.cos(t))/R,P=((w-n)*Math.sin(t)+(v-e)*Math.cos(t))/Math.max(.001,Math.hypot(n-w,e-v));if(Math.max(E,P)<.73||R>1.67)continue;let I=Math.min(R,Math.hypot(n-w,e-v))+.82*(1-Math.max(E,P));I<1.61&&I<f&&(u=p,f=I)}return u?{type:"door",door:u}:null}function Ta(){let n=Of();if(!n)return!1;if(n.type==="switch"){let e=mt(n.sw.roomId);return Ca(e,!Dt[e]),!0}return n.door.on=!n.door.on,mA=!0,!0}function fx(n){for(let e of Et){if(e.t===+e.on)continue;let A=e.t+nn(+e.on-e.t,-n*1.61,n*1.61),[t,i]=pr(e,Ie.x,Ie.y,A);Math.hypot(Ie.x-t,Ie.y-i)<tl+.019?(e.on=!e.on,Ef=performance.now()+1300):(e.t=A,e.obj.rotation.y=(e.t-e.init)*e.angle,bi=!0,Tr=!0,Pa.add(e)),mA=!0}}var yr;function dx(n){n.scene.updateMatrixWorld(!0);let e=new Map,A=[],t=new qA({name:"window glass",color:0,roughness:.04,metalness:0,ior:1.8,transparent:!0,blending:ir,depthWrite:!1,side:RA}),i=(o,a)=>{o.geometry.computeBoundingBox();let c=new C;o.geometry.boundingBox.getCenter(c).applyMatrix4(o.matrixWorld);let l=c.x,h=-c.z;return/dining bulb|\.001/i.test(a)&&h>-6.6&&h<-2.4&&l<0||l<-.55&&l>-4&&h>-6.5&&h<-2.54?13:mt(Al(l,h))},s=o=>{let a=o.attributes.position,c=o.index,l=new C,h=new C,u=new C,f=0;for(let m=0;m<(c?c.count:a.count);m+=3)l.fromBufferAttribute(a,c?c.getX(m):m),h.fromBufferAttribute(a,c?c.getX(m+1):m+1).sub(l),u.fromBufferAttribute(a,c?c.getX(m+2):m+2).sub(l),f+=h.cross(u).length()/2;return f},r=(o,a,c,l=.22)=>{let h=o.material,u=h.userData.mark={value:0};xs.push({mesh:o,mat:h,mark:u,flux:s(o.geometry)*c*(.2126*h.emissive.r+.7152*h.emissive.g+.0722*h.emissive.b),roomId:a,baseEmissive:c,point:!/Cove|led/i.test(o.material.name),baseColor:o.material.color?o.material.color.clone():null,offDim:l})};n.scene.traverse(o=>{if(o.isLight){A.push(o);return}let a=n.parser.associations.get(o)?.nodes,c=n.parser.json.nodes[a]?.name||o.userData.name||o.parent?.userData.name||"";if(c&&!e.has(c)&&e.set(c,o),c==="Silk / balcony sliding net"&&(yr={mesh:o,center:o.position.x}),!o.isMesh)return;let l=o.material,h=l.name==="TerraceSpeckle";l.map&&(l.map.anisotropy=Math.min(h?2:eA?4:6,iA.capabilities.getMaxAnisotropy())),l.normalMap&&(l.normalMap.anisotropy=Math.min(h?1:eA?2:3,iA.capabilities.getMaxAnisotropy()));let u=l.color;if("transmission"in l&&l.transmission>0&&Math.min(u.r,u.g,u.b)>.88&&l.roughness<.1&&l.name!=="living_walls_bead"&&(Object.assign(l,{transmission:0,transparent:!0,opacity:.04,roughness:.03,ior:1.8,depthWrite:!1}),u.setRGB(0,0,0),l.userData.glass=!0),"transmission"in l&&l.transmission>0&&(l.transmission=0,l.transparent=!0,l.opacity=l.name==="k7JugPET"?.45:l.name==="living_walls_drop"?.58:l.name.includes("Smoke")||l.name==="Hammered"||l.name==="Wash6Ripple"||l.name==="frost"?.56:.16,l.depthWrite=!1,l.envMapIntensity=1.55,o.castShadow=!1),(l.name==="living_walls_goldplate"||l.name==="living_walls_goldrim"||l.name==="chrome"||l.name==="bathChrome"||l.name==="foyerChrome"||l.name==="silverFrame"||l.name==="Brushed"||l.name==="screen"||l.name==="Oak"||l.name==="Stone"||l.name==="BathTile"||l.name==="Kitchen6Marble")&&(l.envMapIntensity=l.name==="living_walls_goldplate"||l.name==="screen"?1.5:1.15),o.castShadow=!["light","Sky","blue","glass","frost","chrome","living_walls_goldplate","living_walls_goldrim","living_walls_rose","living_walls_drop","living_walls_bead","living_walls_goldcap"].includes(l.name)&&!/pendant|chandelier|ceiling rose|stepped plaster medallion/i.test(c),o.receiveShadow=!0,l.name==="Void"||/^Light switches/i.test(c)||/^Light switches/i.test(o.parent?.name||"")){o.visible=!1;return}if(l.name==="night"){o.material=t,o.castShadow=!1,o.receiveShadow=!1;return}if(l.name==="Sky"&&(o.castShadow=!1,o.receiveShadow=!1,l.side=RA,l.map&&(o.material=new nt({map:l.map,side:RA}))),(l.name==="Lace"||l.name==="v7_living_sheer"||l.name==="v7_foyer_voile"||l.name==="v7_kitchen_sheer_leaf"||l.name==="living_walls_voile"||l.name==="living_walls_satin"||l.name==="parlour_folding_lace")&&(l.emissive&&(l.emissive.setHex(0),l.emissiveIntensity=0),(l.name==="Lace"||l.name==="v7_living_sheer"||l.name==="v7_foyer_voile"||l.name==="v7_kitchen_sheer_leaf")&&(l.transparent=!0,l.opacity=l.name==="v7_foyer_voile"?.86:l.name==="v7_kitchen_sheer_leaf"?.66:l.name==="Lace"?.84:.95,l.depthWrite=l.opacity>.9,l.side=RA,l.forceSinglePass=!0,o.castShadow=!1)),l.name==="Hammered"&&(l.transparent=!0,l.opacity=.72,l.roughness=.2,l.depthWrite=!1,l.side=RA,o.castShadow=!1),l.transparent&&l.opacity<.85&&(l.depthWrite=!1,o.castShadow=!1),l.name==="Souvenirs"&&(l.roughness=.43),["GiltDial","MapleKeys","MaroonUnit","DoorInsert","CameraWood","LogSlice"].includes(l.name)&&(l.roughness=.56,"clearcoat"in l&&(l.clearcoat=.04)),l.name==="ice"&&/fluted blue glass/.test(c)){o.material=new it({name:"ice",color:7314872,emissive:9819391,roughness:.2,side:RA}),o.material.userData.extra={key:"flutes",apply(m){m.vertexShader=`varying vec2 vLocalXZ;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLocalXZ=position.xz;`),m.fragmentShader=`varying vec2 vLocalXZ;
`+m.fragmentShader.replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          totalEmissiveRadiance*=.79+.79*smoothstep(.13,.238,length(vLocalXZ))+.13*cos(36.*atan(vLocalXZ.y,vLocalXZ.x));
        `)}},r(o,2,1,1);return}let f=/Pendant|Bedroom light|opal ceiling|Gallery ceiling|surface lamp|exterior oval lamp|lamp holder|Foyer shafts/i.test(c);if((["light","living_walls_led","lightCove","milkGlass","sconce","fluoro","opal","honeyGlass","living_walls_drop","living_walls_plate"].includes(l.name)||l.name==="white"&&f)&&!/Television|Cable management/i.test(c)){let m=l.clone();o.material=m;let g=m.emissiveIntensity||0,p=.25;l.name==="light"?(m.emissive.set(16774622),g=5.1,p=.18):l.name==="living_walls_led"?(m.emissive.set(16774885),g=Math.max(g,2.4),p=.16):l.name==="white"&&/Pendant|dining bulb/i.test(c)?(m.emissive.set(16773078),g=.49,p=.28):l.name==="honeyGlass"?(m.emissive.set(16761429),g=.49,p=.35):l.name==="living_walls_drop"?(m.envMapIntensity=1.58,m.roughness=.12,g=.36,p=.45):l.name==="living_walls_plate"?(m.emissive.set(16760652),g=.28,p=.65):l.name==="lightCove"?(g=Math.max(g,1.8),p=.18):l.name==="opal"||l.name==="milkGlass"||l.name==="fluoro"?(g=Math.max(g,1.6),p=.22):p=.32,m.emissiveIntensity=g,r(o,i(o,c),g,p)}if(l.name==="mirror"&&(l.roughness=.18,l.envMapIntensity=1.52),(l.name==="study_arm_grey"||l.name==="study_arm_side")&&(l.envMapIntensity=1.55),l.name==="study_notes"&&l.color.setRGB(.96,.927,.81),l.name==="parlour_folding_lace"&&(l.alphaTest=.17,l.depthWrite=!0,l.side=RA,l.forceSinglePass=!0),l.name==="blue"||l.name==="v7_foyer_zapper"){let m=l.clone();o.material=m,l.name==="blue"?m.emissive.set(15615):(m.emissive.set(16777215),m.emissiveMap||(m.emissiveMap=m.map)),m.emissiveIntensity=l.name==="blue"?2:5,r(o,Gn,m.emissiveIntensity,.3)}});for(let o of A)o.parent?.remove(o);for(let o of xs){let a=$e.lampPower(o.roomId),c=xs.reduce((l,h)=>l+(h.roomId===o.roomId?h.flux:0),0);o.glow=o.mat.transparent||!c?0:o.roomId===Gn?5:2+Math.min(150,4*Math.PI*a/c)}Et.forEach((o,a)=>{if(o.obj=e.get(o.label+" / "+(a===1?"paired":"hinged")+" leaf"),!o.obj)throw Error("Missing door "+o.label)}),jA.add(n.scene)}function px(n){let e=new Set,A=t=>{!t||e.has(t)||(e.add(t),t.onUpload(function(){this.array=null}))};n.traverse(t=>{if(!t.isMesh||!t.geometry)return;let i=t.geometry;i.boundingSphere||i.computeBoundingSphere(),i.boundingBox||i.computeBoundingBox();for(let s in i.attributes)A(i.attributes[s]);A(i.index)})}function Sa(n){ql(),Tr=!0,ZA=performance.now();let[,e,A,t,i,s]=Gt[n];for(let r of Et){let o=(n===17||n===18)&&r===Et[14]?1:r.init;r.t!==o&&(bi=!0,Pa.add(r)),r.on=!!o,r.t=o,r.obj.rotation.y=(o-r.init)*r.angle}if(Object.assign(Ie,{x:e,y:A,yaw:Math.atan2(t-e,i-A),pitch:s,height:Hl?ft:n===7?1.29:ft}),dt=n,Xt=-1,mA=!0,zl=0,Ti=!1,gs(!1),Oe("room").textContent=Gt[n][0],Er(),UA.focus(),$e&&$e.queue.length){let r=mt(n),o=$e.queue.indexOf(r);o>0&&($e.queue.splice(o,1),$e.queue.unshift(r),$e.step=0)}}function gs(n){Zn.hidden=!n,n&&(document.exitPointerLock?.(),ql()),bf.forEach((e,A)=>e.setAttribute("aria-current",String(A===dt)))}function ql(){xr.clear(),Yn=null,vr=!1,JA.clear(),wi=0,SA.id=null,SA.x=SA.y=0,Gl()}function wa(n,e){if(!n&&!e)return;ZA=performance.now();let A=_s/Math.max(30,Wt);Ie.yaw+=n*.0022*A,Ie.pitch=nn(Ie.pitch-e*.0022*A,-1.47,1.47),mA=!0}function Gl(){let n=Oe("joy-knob");n&&(n.style.transform=`translate(${SA.x*SA.max}px, ${SA.y*SA.max}px)`)}function mx(){let n=Oe("joy-pad");if(n){let t=s=>{let r=n.getBoundingClientRect(),o=r.left+r.width/2,a=r.top+r.height/2,c=s.clientX-o,l=s.clientY-a,h=Math.hypot(c,l);h>SA.max&&(c=c/h*SA.max,l=l/h*SA.max),SA.x=c/SA.max,SA.y=l/SA.max,Gl()};n.addEventListener("pointerdown",s=>{if(Zn.hidden){s.preventDefault(),s.stopPropagation(),ZA=performance.now(),SA.id=s.pointerId;try{n.setPointerCapture(s.pointerId)}catch{}t(s)}}),n.addEventListener("pointermove",s=>{s.pointerId===SA.id&&(s.preventDefault(),s.stopPropagation(),ZA=performance.now(),t(s))});let i=s=>{s.pointerId===SA.id&&(SA.id=null,SA.x=SA.y=0,Gl())};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i)}Oe("m-use")?.addEventListener("click",t=>{t.stopPropagation(),Ta()}),Oe("m-flash")?.addEventListener("click",t=>{t.stopPropagation(),Bf()}),Oe("m-light")?.addEventListener("click",t=>{t.stopPropagation();let i=mt(Xt>=0?Xt:dt>=0?dt:3);Ca(i,!Dt[i])}),Oe("m-crouch")?.addEventListener("click",t=>{t.stopPropagation(),Ti=!Ti,Er(),mA=!0});let e=Oe("fullscreen");e&&(document.documentElement.requestFullscreen?(e.onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.().catch(()=>{})},document.addEventListener("fullscreenchange",()=>{e.textContent=document.fullscreenElement?"Exit Full":"Fullscreen"})):e.hidden=!0);let A=Oe("touch-toggle");A&&(A.textContent=pt?"Touch HUD: ON":"Touch HUD: OFF",A.onclick=()=>{pt=!pt,document.body.classList.toggle("touch",pt),A.textContent=pt?"Touch HUD: ON":"Touch HUD: OFF"})}function gx(){let n=[7,9,1,2,4,6,5,3,10,11,8,12,13,14,15,16,17,18,19,20,21,22],e=["07","09","01","02","04","06","05","03","10","11","08","12","13","14","15","16","17","18","19","20","21","22"];Gt.forEach(([f],m)=>{let g=document.createElement("div");g.className="place-row",g.style.order=n[m];let p=document.createElement("button");p.className="jump",p.innerHTML="<span>"+e[m]+"</span>"+f,p.onclick=()=>Sa(m);let d=document.createElement("button");d.className="sw",d.setAttribute("aria-pressed","true"),d.textContent="\u{1F4A1}",d.title="Toggle "+f+" light",d.onclick=M=>{M.stopPropagation(),Ca(m,!Dt[mt(m)])},g.appendChild(p),g.appendChild(d),bf.push(p),Tf.push(d),ex.appendChild(g)});let A=Oe("fov");A.value=String(Math.round(Wt));let t=()=>{Wt=Number(A.value),_s=nn(Wt-(Wt-34)*(vr?Math.max(qn,.72):qn),32,Wt),Oe("degrees").textContent=Wt+"\xB0",Vl()};A.oninput=t,t(),Oe("all-on").onclick=()=>Fl(!0),Oe("all-off").onclick=()=>Fl(!1);let i=Oe("eye"),s=Oe("heightval"),r=(f,m=!0)=>{ft=nn(Number(f),.5,2.35),m&&(Hl=!0),i&&(i.value=ft.toFixed(2)),s&&(s.textContent=ft.toFixed(2)+" m"),mA=!0};i&&(i.value=ft.toFixed(2),s&&(s.textContent=ft.toFixed(2)+" m"),i.oninput=()=>{r(i.value,!0),Ie.height=ft}),Oe("rooms").onclick=()=>gs(!0),Oe("close").onclick=()=>gs(!1);let o=Oe("quality");o.textContent=Ct?"High detail":"Performance",o.onclick=()=>{Ct=!Ct,Ct&&Ff(),o.textContent=Ct?"High detail":"Performance",kl()},Oe("reset").onclick=()=>Sa(dt),mx(),window.addEventListener("resize",kl),window.addEventListener("blur",ql),window.addEventListener("keydown",f=>{if(!(f.ctrlKey||f.metaKey||f.altKey)){if(f.code==="Escape"){gs(!1);return}if(f.code==="KeyM"&&!f.repeat){gs(Zn.hidden);return}if(Zn.hidden){if(f.code==="KeyR"){Sa(3);return}if(f.code==="KeyH"&&!f.repeat){_r=!_r,mA=!0;return}if(f.code==="KeyE"&&!f.repeat&&Ta(),f.code==="KeyF"&&!f.repeat){Bf();return}if(f.code==="KeyL"&&!f.repeat){let m=mt(Xt>=0?Xt:dt>=0?dt:3);Ca(m,!Dt[m]);return}if(f.code==="KeyK"&&!f.repeat){let m=[...vs].some(g=>Dt[g]);Fl(!m);return}(f.code.startsWith("Arrow")||f.code==="PageUp"||f.code==="PageDown")&&f.preventDefault(),xr.add(f.code)}}}),window.addEventListener("keyup",f=>xr.delete(f.code)),document.addEventListener("pointerlockchange",()=>{Mi=document.pointerLockElement===UA,Yn=null,document.body.classList.toggle("playing",Mi),Oe("start").textContent=Mi?"Mouse to look":"Click to look around",Mi||(xr.clear(),_r=!1),ya=performance.now()}),UA.addEventListener("contextmenu",f=>f.preventDefault()),UA.addEventListener("pointerdown",f=>{if(!Zn.hidden){gs(!1);return}if(f.pointerType==="touch"){pt||(pt=!0,document.body.classList.add("touch")),f.preventDefault(),ZA=performance.now();try{UA.setPointerCapture(f.pointerId)}catch{}if(JA.set(f.pointerId,{x:f.clientX,y:f.clientY,t:ZA,moved:0,tap:!0}),JA.size>=2){for(let p of JA.values())p.tap=!1;let[m,g]=[...JA.values()];wi=Math.hypot(m.x-g.x,m.y-g.y)}return}if(f.button===2){vr=!0,mA=!0;return}if(Mi){f.button===0&&Ta();return}if(Yn={x:f.clientX,y:f.clientY},f.pointerType==="mouse")try{UA.requestPointerLock?.()?.catch(()=>{})}catch{}}),UA.addEventListener("pointermove",f=>{if(f.pointerType==="touch"){let m=JA.get(f.pointerId);if(!m)return;f.preventDefault(),ZA=performance.now();let g=f.clientX-m.x,p=f.clientY-m.y;if(m.moved+=Math.hypot(g,p),m.x=f.clientX,m.y=f.clientY,JA.size===2){let[d,M]=[...JA.values()],w=Math.hypot(d.x-M.x,d.y-M.y);wi>0&&(qn=nn(qn+(w-wi)*.004,0,1),mA=!0),wi=w}else JA.size===1&&wa(g*1.55,p*1.45);return}});let a=f=>{let m=JA.get(f.pointerId);if(m){if(JA.delete(f.pointerId),ZA=performance.now(),JA.size<2&&(wi=0),JA.size===2){let[g,p]=[...JA.values()];wi=Math.hypot(g.x-p.x,g.y-p.y)}f.type==="pointerup"&&m.tap&&m.moved<8&&ZA-m.t<260&&Zn.hidden&&Ta()}};UA.addEventListener("pointerup",a),UA.addEventListener("pointercancel",a),UA.addEventListener("lostpointercapture",a),window.addEventListener("pointerup",f=>{f.button===2&&(vr=!1,mA=!0),Yn=null}),UA.addEventListener("wheel",f=>{Zn.hidden&&(f.preventDefault(),qn=nn(qn+(f.deltaY<0?.14:-.14),0,1),mA=!0)},{passive:!1}),document.addEventListener("pointermove",f=>{f.pointerType!=="touch"&&(Mi?wa(f.movementX,f.movementY):Yn&&(wa(f.clientX-Yn.x,f.clientY-Yn.y),Yn={x:f.clientX,y:f.clientY}))}),Sa(3),bi=!1,Ma=!1,eA&&$e.stale({x:Ie.x,y:Ie.height,z:-Ie.y},[...Array(22).keys()].filter(f=>f!==3));let c=performance.now(),l=!0,h=null;function u(f){let m=nn((f-c)*.001,.001,.084);c=f;let g=q=>Number(xr.has(q)),p=g("KeyW")-g("KeyS"),d=g("KeyD")-g("KeyA"),M=g("ArrowRight")-g("ArrowLeft"),w=g("ArrowDown")-g("ArrowUp");(M||w)&&wa(M*m*715,w*m*509);let v=-SA.y,R=SA.x,E=Math.hypot(v,R);if(p||d){let q=m*(g("ShiftLeft")?2.74:g("KeyC")||Ti?.838:1.565)/Math.hypot(p,d),z=Math.sin(Ie.yaw),ee=Math.cos(Ie.yaw);nl(Ie,(p*z+d*ee)*q,(p*ee-d*z)*q),mA=!0}else if(E>.08){let q=Ti?.95:(E>.86?2.45:1.65)*Math.min(1,E),z=m*q/E,ee=Math.sin(Ie.yaw),ae=Math.cos(Ie.yaw);nl(Ie,(v*ee+R*ae)*z,(v*ae-R*ee)*z),mA=!0}let P=(g("KeyQ")||g("PageUp")||g("BracketRight")||g("Equal"))-(g("KeyZ")||g("PageDown")||g("BracketLeft")||g("Minus"));P&&(r(ft+P*m*.85,!0),Ie.height=ft,zl=f+1100,ya=f);let I=g("KeyC")||Ti?Math.max(.42,ft-.53):dt===7&&!p&&!d&&E<=.08&&!Hl?1.29:ft;Math.abs(I-Ie.height)>.002&&(Ie.height+=(I-Ie.height)*Math.min(1,m*12),mA=!0);let S=vr||g("KeyV")?Math.max(qn,.72):qn,x=nn(Wt-(Wt-34)*S,32,Wt);Math.abs(x-_s)>.03&&(_s+=(x-_s)*Math.min(1,m*10),Vl());for(let q of Da){let z=q.targetRot-q.rocker.rotation.x;Math.abs(z)>.002&&(q.rocker.rotation.x+=z*Math.min(1,m*20),mA=!0)}fx(m),bi?(Lf(),bi=!1,Ma=!0,mA=!0):Ma&&($e.stale({x:Ie.x,y:Ie.height,z:-Ie.y},[...Pa].flatMap(q=>Pf[Et.indexOf(q)])),Pa.clear(),Ma=!1);let T=mA||JA.size>0||E>.08||f-ZA<350;if($e.queue.length&&!T&&(!eA||f-xf>90)&&(xf=f,$e.capture(jA,La,Uf)&&(mA=!0)),mA){if(yr){let ee=Math.min(1,Et[15].t*2.6);yr.mesh.position.x=yr.center-.618*ee,yr.mesh.scale.x=1-.85*ee}(bA.position.x!==Ie.x||bA.position.y!==Ie.height||bA.position.z!==-Ie.y||bA.rotation.x!==Ie.pitch||bA.rotation.y!==-Ie.yaw)&&(Tr=!0),bA.position.set(Ie.x,Ie.height,-Ie.y),bA.rotation.set(Ie.pitch,-Ie.yaw,0,"YXZ"),$n&&$n.position.copy(bA.position),ox();let q=Al(Ie.x,Ie.y);dt===7&&q===1&&Ie.x>-.1&&Math.abs(Ie.y-3.56)<.28&&(q=7),q!==Xt&&(Xt>=0&&(dt=q),Xt=q,Oe("room").textContent=Gt[dt][0],Er(),ya=f),h=Of();let z=h?.type==="switch"?h.sw:null;z!==ps&&(ps&&(ps.rimMat.emissive.setHex(0),ps.rimMat.emissiveIntensity=0),z&&(z.rimMat.emissive.setHex(15910509),z.rimMat.emissiveIntensity=.32),ps=z);for(let ee of En)ee.pane.visible=Ct&&hx(ee);iA.setRenderTarget(Rn),iA.render(jA,bA),Mr.render(iA,Rn),iA.setRenderTarget(null),iA.render(If,nx),mA=!1,l&&(Oe("loader").hidden=!0,Oe("cover").hidden=!0,Oe("ui").hidden=!1,l=!1)}let N=ps,F=Oe("point");F&&(F.classList.toggle("hover-sw",!!N),F.classList.toggle("hover-door",h?.type==="door"));let V=Oe("m-use");if(V){V.classList.toggle("ready-sw",!!N),V.classList.toggle("ready-door",h?.type==="door");let q=N?Dt[mt(N.roomId)]?"Light OFF":"Light ON":h?.type==="door"?h.door.on?"Close":"Open":"Use";V.textContent!==q&&(V.textContent=q)}let K="";if(f<Ef)K="Step back to swing the door";else if(f<wr)K=Sr;else if(f<zl)K="Eye height  \xB7  "+ft.toFixed(2)+" m";else if(h)if(h.type==="switch"){let q=Dt[mt(h.sw.roomId)];K=(pt?"Tap \xB7 ":"E / Click \xB7 ")+h.sw.label+" light ("+(q?"ON \u2192 OFF":"OFF \u2192 ON")+")"}else{let q=h.door;K=(pt?"Tap \xB7 ":"E \xB7 ")+(q.on?"Close ":"Open ")+(q.label.toLowerCase()+(q.label==="Living doors"||q.label==="Laundry shutter"?"":" door")).replace("door door","door")}(_r||!Zn.hidden)&&(K=""),Nl.textContent!==K&&(Nl.textContent=K,Nl.hidden=!K);let W=_r||!pt&&Mi&&f-ya>4050;document.body.classList.toggle("quiet",W),requestAnimationFrame(u)}u(performance.now())}async function ms(n,e){let A=await fetch(n);if(!A.ok)throw Error(`HTTP ${A.status} loading ${n}`);if(!A.body){let a=new Uint8Array(await A.arrayBuffer());return e(a.byteLength),a}let t=A.body.getReader(),i=[],s=0;for(;;){let{done:a,value:c}=await t.read();if(a)break;i.push(c),s+=c.byteLength,e(c.byteLength)}let r=new Uint8Array(s),o=0;for(let a of i)r.set(a,o),o+=a.byteLength;return r}async function Mf(n){let e=new Blob(n).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(e).arrayBuffer()}async function Ea(n,e="image/webp"){let A=new Blob([n],{type:e});if(typeof createImageBitmap=="function")try{return await createImageBitmap(A)}catch{}let t=URL.createObjectURL(A),i=new Image;i.decoding="async",i.src=t;try{await i.decode()}finally{URL.revokeObjectURL(t)}return i}function Ra(n){if(n)if(typeof n.close=="function")try{n.close()}catch{}else typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement&&(n.src="")}var Sf={9728:dA,9729:rA,9984:ns,9985:Hn,9986:Mn,9987:rt},wf={33071:Mt,33648:Nn,10497:St};function _x(){return n=>({name:"WEB_TEXTURE_PACK",loadTexture(e){let A=n.json,t=A.textures[e],i=t.source;if(i===void 0)return null;let s=A.images[i]||{},r=(A.samplers||[])[t.sampler]||{},o=new pA;return o.flipY=!1,o.name=t.name||s.name||"",o.magFilter=Sf[r.magFilter]||rA,o.minFilter=Sf[r.minFilter]||rt,o.wrapS=wf[r.wrapS]||St,o.wrapT=wf[r.wrapT]||St,o.generateMipmaps=o.minFilter!==dA&&o.minFilter!==rA,o.userData.imgIdx=i,n.associations.set(o,{textures:e}),Promise.resolve(o)}})}async function xx(n,e,A){let i=new DataView(n.buffer,n.byteOffset,n.byteLength).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),r=4+i,o=new Map,a=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","clearcoatMap","clearcoatNormalMap","clearcoatRoughnessMap","specularColorMap","specularIntensityMap","transmissionMap","thicknessMap","sheenColorMap","sheenRoughnessMap"];e.traverse(h=>{if(!h.isMesh||!h.material)return;let u=Array.isArray(h.material)?h.material:[h.material];for(let f of u)for(let m of a){let g=f[m];if(g&&g.userData&&g.userData.imgIdx!==void 0){let p=g.userData.imgIdx,d=o.get(p);d||(d=new Set,o.set(p,d)),d.add(g)}}});let c=[...o.keys()],l=eA?6:16;for(let h=0;h<c.length;h+=l){let u=c.slice(h,h+l),f=await Promise.all(u.map(async m=>{let[g,p,d]=s[m],M=await Ea(n.subarray(r+g,r+g+p),d);return[m,M]}));for(let[m,g]of f){let p=[...o.get(m)];for(let d of p)d.image=g,d.needsUpdate=!0;for(let d of p)iA.initTexture(d);Ra(g)}A(Math.min(c.length,h+u.length),c.length),await Pt()}}async function vx(){ix(),tn("Loading manifest\u2026",.01);let n=await(await fetch("assets/manifest.json")).json(),e=eA&&Array.isArray(n.modelMobileParts)&&n.modelMobileParts.length>0&&!!n.lightMobile,A=e?n.modelMobileParts:n.modelParts,t=e?n.lightMobile:n.light,i=eA?n.skyMobile:n.skyDesktop,s=eA?n.texturesMobile:n.texturesDesktop,r=A.reduce((x,T)=>x+T.bytes,0)+s.bytes+t.bytes+n.flat.bytes+n.corner.bytes+i.bytes,o=0,a=x=>{o+=x;let T=(o/1e6).toFixed(1),N=(r/1e6).toFixed(1);tn(`Downloading house\u2026 ${T} / ${N} MB`,.02+.66*(o/Math.max(1,r)))},[c,l,h,u,f,m]=await Promise.all([Promise.all(A.map(x=>ms(x.file,a))),ms(s.file,a),ms(t.file,a),ms(n.flat.file,a),ms(n.corner.file,a),ms(i.file,a)]);tn("Uploading baked light maps\u2026",.7),await Pt();let g=await Ea(u,"image/webp");u=null;let p=mr(g);iA.initTexture(p),Ra(g),g=null,await Pt(),g=await Ea(f,"image/webp"),f=null;let d=mr(g);iA.initTexture(d),Ra(g),g=null,await Pt(),g=await Ea(m,"image/webp"),m=null;let M=new pA(g);M.colorSpace=vA,M.mapping=ts,M.minFilter=rA,M.magFilter=rA,M.generateMipmaps=!1,M.anisotropy=Math.min(eA?2:8,iA.capabilities.getMaxAnisotropy()),M.needsUpdate=!0,iA.initTexture(M),Ra(g),g=null,sx(M),tn("Decompressing 3D geometry\u2026",.75),await Pt();let w=await Mf(c);c.length=0,c=null,tn("Building 3D rooms\u2026",.8),await Pt();let v=new xa;v.register(_x());let R=await v.parseAsync(w,"");w=null,await Pt(),tn("Preparing room lighting\u2026",.83),await Pt();let E=await Mf([h]);h=null,$e=new ma(iA,E,0,p,d,{probeSize:eA?128:256,flatScale:eA?.75:1,fast:eA}),vs=new Set($e.head.lamps.map(x=>x.group).filter(x=>x!==Gn)),dx(R),e?$e.attachBaked(R):$e.attach(R),E=null,R.parser?.cache?.removeAll(),R.parser=null;let P=R.scene;R=null,px(P),await Pt(),rx(),e&&(jA.onBeforeRender=af(P,gA,()=>!Ct)),Ct&&Ff(),ux(),Wl(),Lf(),tn("Loading textures\u2026 0%",.86),await Pt(),await xx(l,P,(x,T)=>{tn(`Loading textures\u2026 ${x} / ${T}`,.86+.09*(x/Math.max(1,T)))}),l=null,await Pt(),Cf(),eA?($e.queue=[3],$e.step=0):$e.stale(bA.position,[...Array(22).keys()]);let I=$e.queue.length*6,S=0;for(;$e.queue.length;)$e.capture(jA,La,Uf),S++,tn(`Warming up lighting\u2026 ${Math.round(100*S/Math.max(1,I))}%`,.95+.05*Math.min(1,S/Math.max(1,I))),(eA||S%3===0)&&await Pt();gx()}vx().catch(n=>{console.error(n),Ia("Could not open the house. Use current Chrome, Safari or Edge with WebGL2 enabled. "+(n?.message||n))});})();
